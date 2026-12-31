/* Star Run v3.28 — lazy-loaded game. Avatar construction reused exactly from Sajeeb's Honey_3D.html. */
(function(){
"use strict";
if(window.HoneyGame) return;
function lang(){ try{ return (typeof currentLang!=="undefined"&&currentLang==="BN")?"BN":"EN"; }catch(e){ return "EN"; } }
function T(en,bn){ return lang()==="BN"?bn:en; }
var isDesktop = window.innerWidth>900 && !/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent||"");
var overlay=null, renderer=null, scene=null, camera=null, raf=0, running=false, paused=false, over=false;
var avatarParts=null, dressGroup=null, clockLast=0, elapsed=0;
var lane=0, laneX=0, jumpY=0, jumpV=0, duckT=0, speed=14, dist=0, score=0, stars=0, combo=0, best=+(localStorage.getItem("heStarRunBest")||0), lives=1, shield=0, magnet=0, boost=0;
var objects=[], spawnT=0, soundOn=true, audioCtx=null, musicNodes=null, dress="classic", started=false;
var lanes=[-2.3,0,2.3];
function buildHoneyAvatar(){
const HEX = {
  fur: '#f2c102',         // Exact sampled fur color from Photo 1 (242,193,2)
  furHex: 0xf2c102,
  stripe: '#e59a42',      // Exact sampled orange-amber pill stripes
  stripeHex: 0xe59a42,
  white: '#ffffff',
  innerEar: '#d8a59b',    // Matched soft peach-pink inner ear
  innerEarHex: 0xd8a59b,
  collar: 0xc41c24,       // Exact crisp crimson red collar
  silver: 0xcbd2d9,       // Exact silver clasp ring
  ink: '#121212',
  inkHex: 0x121212,
  mouthDark: '#4d0506',   // Exact sampled dark maroon mouth interior (77,5,6)
  tongue: '#af3e44',      // Exact sampled coral-red tongue (175,62,68)
  pawPad: 0xdabcb4
};

// 2-step soft cel gradient so shapes feel 3D yet remain vibrant & flat-cartoon clean!
const gradTex = new THREE.DataTexture(new Uint8Array([228, 228, 228, 255, 255, 255, 255, 255]), 2, 1, THREE.RGBAFormat);
gradTex.minFilter = THREE.NearestFilter;
gradTex.magFilter = THREE.NearestFilter;
gradTex.needsUpdate = true;

const outlineMeshes = [];
const outlineMat = new THREE.MeshBasicMaterial({ color: HEX.inkHex, side: THREE.BackSide });

function addOutline(mesh, scale = 1.04, scaleVec = null) {
  if (!mesh.geometry) return null;
  const om = new THREE.Mesh(mesh.geometry, outlineMat);
  if (scaleVec) om.scale.set(scaleVec[0], scaleVec[1], scaleVec[2]);
  else om.scale.set(scale, scale, scale);
  mesh.add(om);
  outlineMeshes.push(om);
  return om;
}

// Helper for flat-vibrant cartoon materials
const matFur = new THREE.MeshBasicMaterial({ color: HEX.furHex });
const matWhite = new THREE.MeshBasicMaterial({ color: 0xffffff });
const innerEarCanvas = document.createElement('canvas');
innerEarCanvas.width = 128; innerEarCanvas.height = 128;
const ectx = innerEarCanvas.getContext('2d');
const egrad = ectx.createLinearGradient(0, 0, 128, 128);
egrad.addColorStop(0.0, '#c8a39a');
egrad.addColorStop(0.45, '#dfc0b8');
egrad.addColorStop(1.0, '#edd6cf');
ectx.fillStyle = egrad;
ectx.fillRect(0, 0, 128, 128);
// Soft dark inner ear fold shadow along inner edge
ectx.strokeStyle = 'rgba(20, 20, 20, 0.25)';
ectx.lineWidth = 10;
ectx.beginPath();
ectx.moveTo(24, 118);
ectx.quadraticCurveTo(46, 48, 92, 22);
ectx.stroke();
const innerEarTex = new THREE.CanvasTexture(innerEarCanvas);
innerEarTex.encoding = THREE.LinearEncoding;
const matInnerEar = new THREE.MeshBasicMaterial({ map: innerEarTex });
const matCollar = new THREE.MeshBasicMaterial({ color: HEX.collar });
const matSilver = new THREE.MeshBasicMaterial({ color: HEX.silver });
const matInk = new THREE.MeshBasicMaterial({ color: HEX.inkHex });
const matPawPad = new THREE.MeshBasicMaterial({ color: HEX.pawPad });

// Subtle shaded golden material for 3D depth on sides/back when rotating
const matFurShaded = new THREE.MeshToonMaterial({ color: HEX.furHex, gradientMap: gradTex });

// Helper: Draw a rounded pill-shaped orange stripe with bold black outline (EXACT match to image_633e22.png!)
function drawPillStripe(ctx, cx, cy, w, h, rot) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);
  ctx.beginPath();
  const r = h * 0.5;
  ctx.moveTo(-w * 0.5 + r, -r);
  ctx.lineTo(w * 0.5 - r, -r);
  ctx.arc(w * 0.5 - r, 0, r, -Math.PI / 2, Math.PI / 2);
  ctx.lineTo(-w * 0.5 + r, r);
  ctx.arc(-w * 0.5 + r, 0, r, Math.PI / 2, -Math.PI / 2);
  ctx.closePath();
  ctx.fillStyle = HEX.stripe;
  ctx.fill();
  ctx.lineWidth = 10;
  ctx.strokeStyle = HEX.ink;
  ctx.stroke();
  ctx.restore();
}

// ============================================================
// 3. EXACT HIGH-RES PROCEDURAL TEXTURES
// ============================================================

// --- A. HEAD FACE TEXTURE (1024x1024, mapped seamlessly onto front of wide cat head!) ---
const faceCanvas = document.createElement('canvas');
faceCanvas.width = 1024;
faceCanvas.height = 1024;
const faceCtx = faceCanvas.getContext('2d');
const faceTex = new THREE.CanvasTexture(faceCanvas);
faceTex.encoding = THREE.LinearEncoding;
faceTex.anisotropy = 4;

function renderFaceTexture(expression = 'happy', blinkAmt = 0) {
  const ctx = faceCtx;
  const W = 1024, H = 1024;
  ctx.clearRect(0, 0, W, H);

  // EXACT matching fur background (#f2c102) — zero seam with head sphere!
  ctx.fillStyle = HEX.fur;
  ctx.fillRect(0, 0, W, H);

  // 1. WIDE CHUBBY WHITE LOWER FACE (starts cleanly below the nose line, sweeping down to touch red collar!)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(512, 502);
  // Curves gently right below the nose, out toward the smiling cheeks, down seamlessly to collar!
  ctx.bezierCurveTo(598, 496, 684, 458, 774, 470);
  ctx.bezierCurveTo(884, 488, 896, 660, 818, 795);
  ctx.bezierCurveTo(735, 938, 625, 1024, 512, 1024);
  ctx.bezierCurveTo(399, 1024, 289, 938, 206, 795);
  ctx.bezierCurveTo(128, 660, 140, 488, 250, 470);
  ctx.bezierCurveTo(340, 458, 426, 496, 512, 502);
  ctx.closePath();
  ctx.fillStyle = HEX.white;
  ctx.fill();
  ctx.restore();

  // 2. EXACT PHOTO 1 EYES: small clean yellow gap between eyes + happy slightly flattened bottom curve!
  function drawHappyEye(cx, cy, rx, ry, pupilOffsetX, pupilOffsetY, pupilR, isRight) {
    ctx.save();
    // Eye shape: rounded dome top, slightly flattened gentle curve on bottom pushed up by happy cheeks!
    ctx.beginPath();
    const leftX = cx - rx;
    const rightX = cx + rx;
    const topY = cy - ry;
    const botY = cy + ry * 0.80;
    ctx.moveTo(leftX, cy + ry * 0.12);
    ctx.bezierCurveTo(leftX, topY - ry * 0.12, rightX, topY - ry * 0.12, rightX, cy + ry * 0.12);
    ctx.bezierCurveTo(rightX, botY * 0.99, cx + rx * 0.25, botY + (isRight ? 6 : 2), cx, botY - 2);
    ctx.bezierCurveTo(cx - rx * 0.25, botY + (isRight ? 2 : 6), leftX, botY * 0.99, leftX, cy + ry * 0.12);
    ctx.closePath();

    ctx.fillStyle = HEX.white;
    ctx.fill();
    ctx.lineWidth = 10;
    ctx.strokeStyle = HEX.ink;
    ctx.stroke();

    if (blinkAmt > 0.1) {
      ctx.save();
      ctx.clip();
      const lidH = ry * 2 * blinkAmt;
      ctx.fillStyle = HEX.fur;
      ctx.fillRect(cx - rx - 10, cy - ry - 15, rx * 2 + 20, lidH * 0.65);
      ctx.fillRect(cx - rx - 10, cy + ry - lidH * 0.35, rx * 2 + 20, lidH * 0.45);
      ctx.strokeStyle = HEX.ink;
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(cx - rx, cy - ry + lidH * 0.65);
      ctx.lineTo(cx + rx, cy - ry + lidH * 0.65);
      ctx.stroke();
      ctx.restore();
    } else {
      // Clip pupil inside happy eye curve
      ctx.save();
      ctx.clip();
      // Dark glossy oval pupil looking slightly inward & gently down toward nose
      ctx.beginPath();
      ctx.ellipse(cx + pupilOffsetX, cy + pupilOffsetY, pupilR * 0.94, pupilR * 1.06, 0, 0, Math.PI * 2);
      ctx.fillStyle = HEX.ink;
      ctx.fill();

      // Crisp bright white specular highlight dot (matching Photo 1!)
      ctx.beginPath();
      ctx.arc(cx + pupilOffsetX + pupilR * 0.28, cy + pupilOffsetY - pupilR * 0.30, pupilR * 0.30, 0, Math.PI * 2);
      ctx.fillStyle = HEX.white;
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  // Exact Photo 1 gap: 418 + 74 = 492, 606 - 74 = 532 => crisp 40px yellow fur gap between eyes!
  drawHappyEye(418, 368, 74, 92, 18, 12, 34, false);
  drawHappyEye(606, 368, 74, 92, -18, 12, 34, true);

  // 3. EXACT PHOTO 1 TAPERED EYEBROWS (thicker rounded inner end -> tapered pointed outer curve!)
  ctx.save();
  ctx.fillStyle = HEX.ink;
  // Left brow
  ctx.beginPath();
  ctx.moveTo(456, 232);
  ctx.quadraticCurveTo(408, 198, 350, 242);
  ctx.quadraticCurveTo(404, 218, 448, 244);
  ctx.quadraticCurveTo(462, 242, 456, 232);
  ctx.closePath();
  ctx.fill();
  // Right brow
  ctx.beginPath();
  ctx.moveTo(568, 232);
  ctx.quadraticCurveTo(616, 198, 674, 242);
  ctx.quadraticCurveTo(620, 218, 576, 244);
  ctx.quadraticCurveTo(562, 242, 568, 232);
  ctx.closePath();
  ctx.fill();

  // Delicate under-eye line tucked tightly right against the lower-outer curve of each eye
  ctx.strokeStyle = 'rgba(18, 18, 18, 0.72)';
  ctx.lineWidth = 4.0;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(346, 426);
  ctx.quadraticCurveTo(410, 452, 470, 444);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(554, 444);
  ctx.quadraticCurveTo(614, 452, 678, 426);
  ctx.stroke();
  ctx.restore();

  // 4. GLOSSY BLACK HORIZONTAL-OVAL NOSE (directly underneath touching eyes!)
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(512, 492, 60, 27, 0, 0, Math.PI * 2);
  ctx.fillStyle = HEX.ink;
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(504, 480, 20, 7, -0.08, 0, Math.PI * 2);
  ctx.fillStyle = '#e5e7eb';
  ctx.fill();
  ctx.restore();

  // 5. MOUTH EXPRESSIONS (Exact match to Photo 1 & Photo 2!)
  if (expression === 'happy') {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(294, 558);
    ctx.quadraticCurveTo(512, 632, 730, 558);
    ctx.bezierCurveTo(698, 754, 326, 754, 294, 558);
    ctx.closePath();

    ctx.fillStyle = HEX.mouthDark;
    ctx.fill();

    ctx.save();
    ctx.clip();

    // Coral-red curved tongue inside bottom mouth
    ctx.beginPath();
    ctx.ellipse(542, 742, 168, 84, -0.06, 0, Math.PI * 2);
    ctx.fillStyle = HEX.tongue;
    ctx.fill();
    ctx.lineWidth = 8;
    ctx.strokeStyle = '#2d0a0d';
    ctx.stroke();

    // Big bright white connected upper tooth arch (4 crisp teeth!)
    ctx.beginPath();
    ctx.moveTo(260, 535);
    ctx.lineTo(764, 535);
    ctx.lineTo(764, 622);
    ctx.quadraticCurveTo(512, 706, 260, 622);
    ctx.closePath();
    ctx.fillStyle = HEX.white;
    ctx.fill();
    ctx.lineWidth = 10;
    ctx.strokeStyle = HEX.ink;
    ctx.stroke();

    ctx.save();
    ctx.clip();
    [408, 512, 616].forEach((tx) => {
      ctx.beginPath();
      ctx.moveTo(tx, 545);
      ctx.lineTo(tx, 695);
      ctx.lineWidth = 9;
      ctx.strokeStyle = HEX.ink;
      ctx.stroke();
    });
    ctx.restore();

    ctx.restore(); // end mouth cavity clip

    // Re-stroke bold crisp outer smile border
    ctx.beginPath();
    ctx.moveTo(294, 558);
    ctx.quadraticCurveTo(512, 632, 730, 558);
    ctx.bezierCurveTo(698, 754, 326, 754, 294, 558);
    ctx.closePath();
    ctx.lineWidth = 11;
    ctx.strokeStyle = HEX.ink;
    ctx.lineJoin = 'round';
    ctx.stroke();

    // Tiny curved cheek smile dimple creases
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(280, 574);
    ctx.quadraticCurveTo(290, 544, 312, 536);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(744, 574);
    ctx.quadraticCurveTo(734, 544, 712, 536);
    ctx.stroke();
    ctx.restore();

  } else {
    // PHOTO 2 (image_633e22.png): Slanted Clenched White Teeth Grin!
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(318, 632);
    ctx.quadraticCurveTo(524, 538, 742, 594);
    ctx.quadraticCurveTo(552, 646, 318, 632);
    ctx.closePath();
    ctx.fillStyle = HEX.white;
    ctx.fill();

    ctx.save();
    ctx.clip();
    [[422, 555, 438, 655], [520, 540, 526, 655], [622, 548, 616, 650]].forEach(([x1, y1, x2, y2]) => {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.lineWidth = 9;
      ctx.strokeStyle = HEX.ink;
      ctx.stroke();
    });
    ctx.restore();

    ctx.lineWidth = 11;
    ctx.strokeStyle = HEX.ink;
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.restore();
  }

  faceTex.needsUpdate = true;
}

renderFaceTexture('happy', 0);

// --- B. CHUBBY PEAR TORSO & HUGE WHITE BELLY TEXTURE (Exact match to image_633e22.png!) ---
function createTorsoTexture() {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 1024;
  const ctx = c.getContext('2d');

  // Base golden yellow fur
  ctx.fillStyle = HEX.fur;
  ctx.fillRect(0, 0, c.width, c.height);

  // Rounded pill-shaped orange stripes on LEFT & RIGHT sides/ribs (UV center x=512 is FRONT +Z!)
  // Viewer's left side (~x=280-360)
  drawPillStripe(ctx, 305, 480, 118, 44, -0.16);
  drawPillStripe(ctx, 294, 620, 132, 48, -0.04);
  drawPillStripe(ctx, 308, 765, 118, 44, 0.08);
  // Viewer's right side
  drawPillStripe(ctx, 719, 480, 118, 44, 0.16);
  drawPillStripe(ctx, 730, 620, 132, 48, 0.04);
  drawPillStripe(ctx, 716, 765, 118, 44, -0.08);

  // Back stripes so it looks awesome from 360° behind too!
  drawPillStripe(ctx, 40, 460, 110, 42, 0.05);
  drawPillStripe(ctx, 984, 460, 110, 42, -0.05);
  drawPillStripe(ctx, 35, 650, 115, 44, -0.04);
  drawPillStripe(ctx, 989, 650, 115, 44, 0.04);

  // HUGE CHUBBY WHITE BELLY covering nearly the full front & curving roundly to bottom crotch!
  ctx.beginPath();
  ctx.moveTo(512, 55);
  ctx.bezierCurveTo(650, 80, 706, 355, 702, 640);
  ctx.bezierCurveTo(696, 870, 622, 962, 512, 966);
  ctx.bezierCurveTo(402, 962, 328, 870, 322, 640);
  ctx.bezierCurveTo(318, 355, 374, 80, 512, 55);
  ctx.closePath();
  ctx.fillStyle = HEX.white;
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.encoding = THREE.LinearEncoding;
  tex.anisotropy = 4;
  return tex;
}

// --- C. ARM TEXTURE (Clean rounded pill stripes on OUTER side only!) ---
function createArmTexture() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = HEX.fur;
  ctx.fillRect(0, 0, 512, 512);

  // Outer pill-shaped orange stripes wrapping naturally around arm
  drawPillStripe(ctx, 130, 175, 165, 60, 0.12);
  drawPillStripe(ctx, 385, 340, 160, 58, -0.10);

  const tex = new THREE.CanvasTexture(c);
  tex.encoding = THREE.LinearEncoding;
  return tex;
}

// --- D. LEG TEXTURE (3 horizontal rounded pill stripes on OUTER thighs/shins like image_633e22.png!) ---
function createLegTexture(side) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = HEX.fur;
  ctx.fillRect(0, 0, 512, 512);

  const cx = side < 0 ? 195 : 317;
  const rotDir = side < 0 ? 0.12 : -0.12;
  drawPillStripe(ctx, cx, 125, 165, 52, rotDir);
  drawPillStripe(ctx, cx, 260, 150, 48, rotDir * 0.6);
  drawPillStripe(ctx, cx, 395, 130, 44, 0.0);

  const tex = new THREE.CanvasTexture(c);
  tex.encoding = THREE.LinearEncoding;
  return tex;
}

// --- E. TAIL TEXTURE (User loved the tail! Golden base + zig-zag + pure white fluffy tip!) ---
function createTailTexture() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');

  ctx.fillStyle = HEX.white;
  ctx.fillRect(0, 0, 512, 512);

  ctx.beginPath();
  ctx.moveTo(0, 512);
  ctx.lineTo(0, 325);
  const spikes = 8;
  const step = 512 / spikes;
  for (let i = 0; i < spikes; i++) {
    ctx.lineTo(i * step + step * 0.5, i % 2 === 0 ? 225 : 250);
    ctx.lineTo((i + 1) * step, 330);
  }
  ctx.lineTo(512, 512);
  ctx.closePath();
  ctx.fillStyle = HEX.fur;
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.encoding = THREE.LinearEncoding;
  return tex;
}

// --- F. SHINY GOLDEN "H" LOCKET TEXTURE ---
function createLocketTexture() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 256, 256);
  g.addColorStop(0.0, '#ffdc32');
  g.addColorStop(0.40, '#f2c102');
  g.addColorStop(0.50, '#fff7a8');
  g.addColorStop(0.60, '#f0b800');
  g.addColorStop(1.0, '#d89c00');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.encoding = THREE.LinearEncoding;
  return tex;
}

const matTorso = new THREE.MeshBasicMaterial({ map: createTorsoTexture() });
const matArm = new THREE.MeshBasicMaterial({ map: createArmTexture() });
const matLegL = new THREE.MeshBasicMaterial({ map: createLegTexture(-1) });
const matLegR = new THREE.MeshBasicMaterial({ map: createLegTexture(1) });
const matTail = new THREE.MeshBasicMaterial({ map: createTailTexture() });
const matLocket = new THREE.MeshBasicMaterial({ map: createLocketTexture() });

// ============================================================
// 4. BUILD THE EXACT PROPORTIONAL 3D CHARACTER
// ============================================================
const avatar = new THREE.Group();
/* avatar added by game */

// Torso Root
const bodyGroup = new THREE.Group();
bodyGroup.position.set(0, 0.92, 0);
avatar.add(bodyGroup);

// --- CHUBBY PEAR-SHAPED TORSO (EXACT silhouette from image_633e22.png!) ---
const torsoProfile = [
  new THREE.Vector2(0.01, 0.00),
  new THREE.Vector2(0.74, 0.06),
  new THREE.Vector2(1.02, 0.36),
  new THREE.Vector2(1.12, 0.78),  // Nice big wide chubby belly!
  new THREE.Vector2(1.08, 1.24),
  new THREE.Vector2(0.95, 1.66),
  new THREE.Vector2(0.78, 1.96),
  new THREE.Vector2(0.56, 2.12),
  new THREE.Vector2(0.01, 2.16)
];
const torsoGeo = new THREE.LatheGeometry(torsoProfile, 52);
torsoGeo.scale(1.04, 1.0, 0.74);
// Orient UV center (u=0.5) dead-center straight forward (+Z)
torsoGeo.rotateY(Math.PI);
const torsoMesh = new THREE.Mesh(torsoGeo, matTorso);
addOutline(torsoMesh, 1.032);
bodyGroup.add(torsoMesh);

// --- SLIM DEEP RED COLLAR, SMALL SILVER LOOP & COMPACT GOLDEN "H" LOCKET ---
const collarGeo = new THREE.TorusGeometry(0.62, 0.068, 16, 48);
collarGeo.rotateX(Math.PI / 2 + 0.06);
collarGeo.scale(1.12, 1.0, 0.88);
const collarMesh = new THREE.Mesh(collarGeo, matCollar);
collarMesh.position.set(0, 2.08, 0.05);
addOutline(collarMesh, 1.05, [1.05, 1.22, 1.05]);
bodyGroup.add(collarMesh);

// Small compact silver clasp ring + small tilted "H" pendant (matching exact size from image_633e22.png!)
const locketGroup = new THREE.Group();
locketGroup.position.set(0.02, 2.02, 0.64);
bodyGroup.add(locketGroup);

const ringGeo = new THREE.TorusGeometry(0.048, 0.015, 12, 24);
ringGeo.rotateY(Math.PI / 2 + 0.10);
const ringMesh = new THREE.Mesh(ringGeo, matSilver);
ringMesh.position.set(0.01, 0.01, 0.04);
addOutline(ringMesh, 1.25);
locketGroup.add(ringMesh);

function buildCompactHLocket() {
  const s = new THREE.Shape();
  const w = 0.24, h = 0.30, t = 0.085;
  s.moveTo(-w, -h); s.lineTo(-w + t, -h); s.lineTo(-w + t, -t * 0.55);
  s.lineTo(w - t, -t * 0.55); s.lineTo(w - t, -h); s.lineTo(w, -h);
  s.lineTo(w, h); s.lineTo(w - t, h); s.lineTo(w - t, t * 0.55);
  s.lineTo(-w + t, t * 0.55); s.lineTo(-w + t, h); s.lineTo(-w, h);
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, {
    depth: 0.05,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.01,
    bevelSegments: 2
  });
  g.center();
  return g;
}

const hMesh = new THREE.Mesh(buildCompactHLocket(), matLocket);
// Crisp compact "H" locket hanging cleanly BELOW the silver loop!
hMesh.scale.set(0.38, 0.38, 0.38);
hMesh.position.set(0.05, -0.15, 0.05);
hMesh.rotation.z = 0.54;
addOutline(hMesh, 1.07, [1.08, 1.07, 1.22]);
locketGroup.add(hMesh);

// ============================================================
// 5. WIDE PLUMP HEAD WITH 100% PIXEL-ACCURATE PAINTED FACE!
// ============================================================
const headGroup = new THREE.Group();
headGroup.position.set(0, 2.94, 0.04); // world y ≈ 3.86
bodyGroup.add(headGroup);

// Wide rounded plump golden cat head
const headGeo = new THREE.SphereGeometry(1.06, 52, 40);
headGeo.scale(1.24, 0.90, 0.88);
const headMesh = new THREE.Mesh(headGeo, matFur);
addOutline(headMesh, 1.032);
headGroup.add(headMesh);

// Slightly raised curved front face shell carrying our razor-sharp 1024×1024 canvas texture!
// Uses planar-ish spherical UV projection centered straight at +Z for ZERO distortion!
const facePlaneGeo = new THREE.SphereGeometry(1.072, 48, 36, -Math.PI * 0.46, Math.PI * 0.92, Math.PI * 0.10, Math.PI * 0.89);
facePlaneGeo.rotateY(Math.PI / 2);
// Re-map UVs cleanly front-on so the canvas draws 1:1 with zero stretch!
const fPos = facePlaneGeo.attributes.position;
const fUv = facePlaneGeo.attributes.uv;
for (let i = 0; i < fPos.count; i++) {
  const vx = fPos.getX(i);
  const vy = fPos.getY(i);
  const u = THREE.MathUtils.clamp(0.5 + vx / 2.94, 0, 1);
  const v = THREE.MathUtils.clamp(0.50 + vy / 2.50, 0, 1);
  fUv.setXY(i, u, v);
}
fUv.needsUpdate = true;
facePlaneGeo.scale(1.24, 0.90, 0.88);
const faceMat = new THREE.MeshBasicMaterial({ map: faceTex });
const faceOverlay = new THREE.Mesh(facePlaneGeo, faceMat);
headGroup.add(faceOverlay);

// --- SMALL POINTED CAT EARS (exact match to image_633e22.png!) ---
function buildEar(side) {
  const eg = new THREE.Group();
  eg.position.set(side * 0.80, 0.72, -0.02);
  eg.rotation.z = side * -0.44;
  eg.rotation.y = side * -0.10;

  const outerShape = new THREE.Shape();
  outerShape.moveTo(-0.30, -0.16);
  outerShape.quadraticCurveTo(-0.24, 0.22, -0.01, 0.42);
  outerShape.quadraticCurveTo(0.06, 0.46, 0.14, 0.39);
  outerShape.quadraticCurveTo(0.28, 0.18, 0.30, -0.16);
  outerShape.closePath();

  const outerGeo = new THREE.ExtrudeGeometry(outerShape, {
    depth: 0.12, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.03, bevelSegments: 3
  });
  outerGeo.center();
  const outerEar = new THREE.Mesh(outerGeo, matFur);
  addOutline(outerEar, 1.075, [1.08, 1.08, 1.2]);
  eg.add(outerEar);

  const innerShape = new THREE.Shape();
  innerShape.moveTo(-0.24, -0.14);
  innerShape.quadraticCurveTo(-0.18, 0.20, 0.01, 0.36);
  innerShape.quadraticCurveTo(0.20, 0.20, 0.24, -0.14);
  innerShape.closePath();
  const innerGeo = new THREE.ExtrudeGeometry(innerShape, { depth: 0.025, bevelEnabled: false });
  innerGeo.center();
  const innerEar = new THREE.Mesh(innerGeo, matInnerEar);
  innerEar.position.set(0, -0.02, 0.096);
  addOutline(innerEar, 1.07);
  eg.add(innerEar);

  return eg;
}
headGroup.add(buildEar(-1));
headGroup.add(buildEar(1));

// --- 3 SOFT CURVED CHEEK FUR TUFTS (exact position above wide white cheeks!) ---
function buildCheekTufts(side) {
  const g = new THREE.Group();
  g.position.set(side * 1.18, 0.26, 0.06);

  const specs = [
    { y: 0.14, rotZ: side * 0.24, len: 0.32, r: 0.095 },
    { y: 0.01, rotZ: side * -0.08, len: 0.38, r: 0.10 },
    { y: -0.12, rotZ: side * -0.40, len: 0.28, r: 0.085 }
  ];
  specs.forEach((sp) => {
    const tGeo = new THREE.ConeGeometry(sp.r, sp.len, 16);
    tGeo.rotateZ(side * -Math.PI / 2);
    const tuft = new THREE.Mesh(tGeo, matFur);
    tuft.position.set(side * (sp.len * 0.30), sp.y, 0);
    tuft.rotation.z = sp.rotZ;
    tuft.scale.set(1.0, 0.85, 0.6);
    addOutline(tuft, 1.12, [1.10, 1.18, 1.25]);
    g.add(tuft);
  });
  return g;
}
headGroup.add(buildCheekTufts(-1));
headGroup.add(buildCheekTufts(1));

// ============================================================
// 6. NATURAL PROPORTIONAL ARMS & SOFT CARTOON HANDS
// ============================================================
function buildArm(side) {
  const shoulderPivot = new THREE.Group();
  shoulderPivot.position.set(side * 0.94, 1.84, 0.04);
  bodyGroup.add(shoulderPivot);

  // Seamless organic shoulder cap (no inner black ring seam!)
  const shoulderCap = new THREE.Mesh(new THREE.SphereGeometry(0.23, 24, 18), matFur);
  shoulderPivot.add(shoulderCap);

  // Upper arm
  const upperLen = 0.72;
  const upperArm = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.185, upperLen, 26),
    matArm
  );
  upperArm.position.set(0, -upperLen / 2, 0);
  addOutline(upperArm, 1.075, [1.08, 1.02, 1.08]);
  shoulderPivot.add(upperArm);

  // Elbow pivot
  const elbowPivot = new THREE.Group();
  elbowPivot.position.set(0, -upperLen, 0);
  shoulderPivot.add(elbowPivot);

  // Seamless smooth organic elbow joint (zero plastic seam!)
  const elbowBall = new THREE.Mesh(new THREE.SphereGeometry(0.182, 24, 18), matFur);
  elbowPivot.add(elbowBall);

  // Forearm
  const foreLen = 0.66;
  const forearm = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.155, foreLen, 26),
    matArm
  );
  forearm.position.set(0, -foreLen / 2, 0);
  addOutline(forearm, 1.075, [1.08, 1.02, 1.08]);
  elbowPivot.add(forearm);

  // Hand Paw matching Foot Paw 1-to-1 (soft rounded cat paw + 3 cute rounded toes + pink pad!)
  const handPivot = new THREE.Group();
  handPivot.position.set(0, -foreLen, 0);
  elbowPivot.add(handPivot);

  const palmGeo = new THREE.SphereGeometry(0.22, 24, 18);
  palmGeo.scale(0.88, 1.06, 1.24);
  const palm = new THREE.Mesh(palmGeo, matFur);
  palm.position.set(0, -0.14, 0.0);
  addOutline(palm, 1.075);
  handPivot.add(palm);

  // Soft pink paw pad on inner palm
  const pad = new THREE.Mesh(new THREE.SphereGeometry(0.10, 14, 12), matPawPad);
  pad.scale.set(0.38, 0.95, 1.08);
  pad.position.set(side * -0.165, -0.14, 0.0);
  handPivot.add(pad);

  // 3 Cute Rounded Cat-Paw Toes matching feet exactly!
  [-0.125, 0, 0.125].forEach((tz, idx) => {
    const toe = new THREE.Mesh(
      new THREE.SphereGeometry(idx === 1 ? 0.106 : 0.098, 18, 14),
      matFur
    );
    toe.scale.set(0.86, 1.18, 0.95);
    toe.position.set(0, idx === 1 ? -0.32 : -0.295, tz);
    addOutline(toe, 1.09);
    handPivot.add(toe);
  });

  return { shoulderPivot, elbowPivot, handPivot };
}

const leftArm = buildArm(-1);
const rightArm = buildArm(1);

// ============================================================
// 7. NATURAL CURVED THIGH-TO-ANKLE LEGS & COMPACT PAWS (image_633e22.png!)
// ============================================================
function buildLeg(side) {
  const legPivot = new THREE.Group();
  // Set naturally wider apart underneath the chubby pear hips!
  legPivot.position.set(side * 0.62, 1.38, 0.0);
  avatar.add(legPivot);

  // Smooth organic thigh-to-calf curved LatheGeometry (exact match to image_633e22.png!)
  const legProfile = [
    new THREE.Vector2(0.01, -1.26), // ankle bottom
    new THREE.Vector2(0.20, -1.24),
    new THREE.Vector2(0.23, -0.96), // calf
    new THREE.Vector2(0.28, -0.62), // knee
    new THREE.Vector2(0.36, -0.26), // plump thigh
    new THREE.Vector2(0.38, 0.02),  // hip blending straight into belly!
    new THREE.Vector2(0.01, 0.06)
  ];
  const legGeo = new THREE.LatheGeometry(legProfile, 32);
  // Rotate UV so outer pill stripes face cleanly outward/left-right!
  legGeo.rotateY(Math.PI);
  const legMesh = new THREE.Mesh(legGeo, side < 0 ? matLegL : matLegR);
  addOutline(legMesh, 1.055);
  legPivot.add(legMesh);

  // Compact Rounded Cat Foot / Paw sitting flat on y=0
  const footGroup = new THREE.Group();
  footGroup.position.set(side * 0.04, -1.27, 0.14);
  footGroup.rotation.y = side * 0.14;
  legPivot.add(footGroup);

  const footBaseGeo = new THREE.SphereGeometry(0.235, 24, 18);
  footBaseGeo.scale(1.12, 0.60, 1.38);
  const footBase = new THREE.Mesh(footBaseGeo, matFur);
  footBase.position.set(0, 0.0, 0.02);
  addOutline(footBase, 1.075);
  footGroup.add(footBase);

  // 3 Cute Compact Forward Toes
  [-0.125, 0, 0.125].forEach((tx, idx) => {
    const toe = new THREE.Mesh(
      new THREE.SphereGeometry(idx === 1 ? 0.108 : 0.100, 18, 14),
      matFur
    );
    toe.scale.set(0.96, 0.80, 1.28);
    toe.position.set(tx, -0.025, idx === 1 ? 0.28 : 0.25);
    addOutline(toe, 1.09);
    footGroup.add(toe);
  });

  // Pink paw pads underneath
  const mPad = new THREE.Mesh(new THREE.SphereGeometry(0.10, 14, 10), matPawPad);
  mPad.scale.set(1.15, 0.30, 1.05);
  mPad.position.set(0, -0.135, 0.02);
  footGroup.add(mPad);

  return legPivot;
}

const leftLeg = buildLeg(-1);
const rightLeg = buildLeg(1);

// ============================================================
// 8. FLUFFY CURVED TAIL (User confirmed: "লেজটাও ঠিক আছে"!)
// ============================================================
const tailPivot = new THREE.Group();
tailPivot.position.set(-0.28, 0.48, -0.58);
bodyGroup.add(tailPivot);

const tailCurve = new THREE.CatmullRomCurve3([
  new THREE.Vector3(0.0, 0.0, 0.0),
  new THREE.Vector3(-0.68, 0.10, -0.35),
  new THREE.Vector3(-1.32, 0.62, -0.40),
  new THREE.Vector3(-1.48, 1.48, -0.22),
  new THREE.Vector3(-1.36, 2.16, 0.04),
  new THREE.Vector3(-1.06, 2.54, 0.18)
]);

function buildFluffyTailGeo(curve, segs = 56, radSegs = 22) {
  const frames = curve.computeFrenetFrames(segs, false);
  const pos = [], uvs = [], idx = [];
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const pt = curve.getPointAt(t);
    const N = frames.normals[i], B = frames.binormals[i];
    const r = t < 0.25 ? THREE.MathUtils.lerp(0.22, 0.48, t / 0.25)
            : t < 0.62 ? THREE.MathUtils.lerp(0.48, 0.54, (t - 0.25) / 0.37)
            : THREE.MathUtils.lerp(0.54, 0.015, Math.pow((t - 0.62) / 0.38, 1.15));
    for (let j = 0; j <= radSegs; j++) {
      const v = (j / radSegs) * Math.PI * 2;
      pos.push(
        pt.x + r * (-Math.cos(v) * N.x + Math.sin(v) * B.x),
        pt.y + r * (-Math.cos(v) * N.y + Math.sin(v) * B.y),
        pt.z + r * (-Math.cos(v) * N.z + Math.sin(v) * B.z)
      );
      uvs.push(j / radSegs, t);
    }
  }
  const row = radSegs + 1;
  for (let i = 0; i < segs; i++) {
    for (let j = 0; j < radSegs; j++) {
      const a = i * row + j, b = (i + 1) * row + j, c = (i + 1) * row + (j + 1), d = i * row + (j + 1);
      idx.push(a, b, d, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

const tailGeo = buildFluffyTailGeo(tailCurve);
const tailMesh = new THREE.Mesh(tailGeo, matTail);
const tailOutlineGeo = tailGeo.clone();
const tp = tailOutlineGeo.attributes.position, tn = tailOutlineGeo.attributes.normal;
for (let i = 0; i < tp.count; i++) {
  tp.setXYZ(i, tp.getX(i) + tn.getX(i) * 0.044, tp.getY(i) + tn.getY(i) * 0.044, tp.getZ(i) + tn.getZ(i) * 0.044);
}
const tailOutline = new THREE.Mesh(tailOutlineGeo, outlineMat);
tailMesh.add(tailOutline);
outlineMeshes.push(tailOutline);
tailPivot.add(tailMesh);

// ============================================================
// 9. SMOOTH 360° ORBIT CONTROLS (Mouse + Touch + Pinch)
// ============================================================
const orbit = {
  theta: 0.0, phi: 1.46, radius: 11.2,
  target: new THREE.Vector3(0, 2.55, 0),
  goalTheta: 0.0, goalPhi: 1.46, goalRadius: 11.2,
  goalTarget: new THREE.Vector3(0, 2.55, 0),
  isDragging: false, lastX: 0, lastY: 0, lastPinchDist: 0, autoRotate: false
};
  return {group:avatar, bodyGroup:bodyGroup, headGroup:headGroup, leftArm:leftArm.shoulderPivot, rightArm:rightArm.shoulderPivot, leftLeg:leftLeg, rightLeg:rightLeg, tailPivot:tailPivot};
}
var CSS = "#heGameOverlay{position:fixed;inset:0;z-index:4200;background:radial-gradient(120% 90% at 50% 0%,#164e63 0%,#1e1b4b 55%,#0b0620 100%);color:#fff;font-family:inherit;overflow:hidden}"
+"#heGameCanvas{position:absolute;inset:0}"
+"#heGameCanvas canvas{display:block}"
+".hg-hud{position:absolute;top:10px;left:12px;right:12px;display:flex;justify-content:space-between;align-items:flex-start;pointer-events:none;z-index:5}"
+".hg-pill{background:rgba(10,10,35,.55);border:1px solid rgba(255,255,255,.25);border-radius:999px;padding:7px 14px;font-weight:800;font-size:15px;backdrop-filter:blur(6px)}"
+".hg-btns{display:flex;gap:8px;pointer-events:auto}"
+".hg-icon{width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,.35);background:rgba(10,10,35,.55);color:#fff;font-size:17px;cursor:pointer}"
+".hg-exit{width:34px;height:34px;font-size:14px}"
+".hg-home{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:0 16px 4vh;z-index:6;text-align:center;background:linear-gradient(180deg,rgba(5,0,25,.25),transparent 40%,rgba(5,0,25,.55))}"
+".hg-title{font-size:clamp(34px,7vw,64px);font-weight:900;letter-spacing:1px;margin:0;text-shadow:0 4px 24px rgba(0,0,0,.6)}"
+".hg-sub{opacity:.92;font-weight:600;margin:6px 0 14px}"
+".hg-play{background:linear-gradient(135deg,#14b8a6,#7c3aed);color:#fff;border:2px solid rgba(255,255,255,.7);border-radius:999px;padding:14px 52px;font-size:22px;font-weight:900;cursor:pointer;box-shadow:0 10px 34px rgba(124,58,237,.55);transition:transform .15s}"
+".hg-play:hover{transform:scale(1.06)}"
+".hg-row{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:14px}"
+".hg-chip{background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.4);color:#fff;border-radius:999px;padding:8px 16px;font-weight:700;cursor:pointer}"
+".hg-chip.on{background:#14b8a6;border-color:#fff}"
+".hg-manual{position:absolute;left:14px;bottom:14px;z-index:6;background:rgba(8,8,32,.72);border:1px solid rgba(255,255,255,.25);border-radius:16px;padding:12px 16px;font-size:13px;line-height:1.75;text-align:left;backdrop-filter:blur(8px)}"
+".hg-manual b{color:#5eead4}"
+".hg-msg{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;z-index:7;background:rgba(5,0,25,.55);text-align:center;padding:16px}"
+".hg-msg h2{font-size:clamp(28px,6vw,48px);margin:0 0 8px}"
+".hg-touch{position:absolute;bottom:18px;left:0;right:0;display:none;justify-content:space-between;padding:0 22px;z-index:5}"
+".hg-touch button{width:62px;height:62px;border-radius:50%;border:1px solid rgba(255,255,255,.4);background:rgba(10,10,35,.45);color:#fff;font-size:24px}"
+"@media(pointer:coarse){.hg-touch.playing{display:flex}}";
function el(tag, cls, html){ var e=document.createElement(tag); if(cls)e.className=cls; if(html!=null)e.innerHTML=html; return e; }
function ensureThree(cb){
  if(window.THREE) return cb();
  var s=document.createElement("script");
  s.src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
  s.onload=cb; s.onerror=function(){ alert(T("Game could not load. Check internet.","গেম লোড হয়নি। ইন্টারনেট দেখুন।")); };
  document.head.appendChild(s);
}
function buildUI(){
  if(overlay) return;
  var st=el("style"); st.textContent=CSS; document.head.appendChild(st);
  overlay=el("div"); overlay.id="heGameOverlay";
  overlay.innerHTML='<div id="heGameCanvas"></div>'
  +'<div class="hg-hud"><div class="hg-pill" id="hgScore">⭐ 0 &nbsp;🏆 0</div><div class="hg-btns">'
  +'<button class="hg-icon" id="hgSound" title="Sound (M)">🔊</button>'
  +'<button class="hg-icon" id="hgPause" title="Pause (P)">⏸</button>'
  +'<button class="hg-icon" id="hgFull" title="Fullscreen (F)">⛶</button>'
  +'<button class="hg-icon hg-exit" id="hgExit" title="Exit (ESC)">✕</button></div></div>'
  +'<div class="hg-home" id="hgHome"><h1 class="hg-title">⭐ Star Run</h1>'
  +'<div class="hg-sub" id="hgSub"></div><button class="hg-play" id="hgPlay"></button>'
  +'<div class="hg-row" id="hgDress"></div></div>'
  +'<div class="hg-msg" id="hgMsg"><h2 id="hgMsgTitle"></h2><div id="hgMsgBody" style="font-weight:700;margin-bottom:16px"></div>'
  +'<button class="hg-play" id="hgAgain"></button><div class="hg-row"><button class="hg-chip" id="hgHomeBtn"></button></div></div>'
  +'<div class="hg-touch" id="hgTouch"><button id="hgLeft">◀</button><button id="hgJump">⬆</button><button id="hgRight">▶</button></div>';
  document.body.appendChild(overlay);
  if(isDesktop){
    var man=el("div","hg-manual"); man.id="hgManual"; overlay.appendChild(man);
  }
  document.getElementById("hgExit").onclick=close;
  document.getElementById("hgPlay").onclick=start;
  document.getElementById("hgAgain").onclick=start;
  document.getElementById("hgHomeBtn").onclick=showHome;
  document.getElementById("hgPause").onclick=togglePause;
  document.getElementById("hgFull").onclick=toggleFull;
  document.getElementById("hgSound").onclick=toggleSound;
  document.getElementById("hgLeft").onclick=function(){move(-1);};
  document.getElementById("hgRight").onclick=function(){move(1);};
  document.getElementById("hgJump").onclick=jump;
  var dresses=[["classic","Classic","ক্লাসিক"],["royal","Royal Jacket","রয়্যাল জ্যাকেট"],["cape","Super Cape","সুপার কেপ"],["party","Party Hat","পার্টি টুপি"],["star","Star Glasses","স্টার চশমা"]];
  var dwrap=document.getElementById("hgDress");
  dresses.forEach(function(d){
    var b=el("button","hg-chip"+(d[0]===dress?" on":""),"👗 "+T(d[1],d[2]));
    b.onclick=function(){ dress=d[0]; dwrap.querySelectorAll(".hg-chip").forEach(function(c){c.classList.remove("on");}); b.classList.add("on"); applyDress(); };
    dwrap.appendChild(b);
  });
  refreshTexts();
  var tx=0,ty=0;
  overlay.addEventListener("touchstart",function(e){ tx=e.touches[0].clientX; ty=e.touches[0].clientY; },{passive:true});
  overlay.addEventListener("touchend",function(e){
    if(!running||paused) return;
    var dx=e.changedTouches[0].clientX-tx, dy=e.changedTouches[0].clientY-ty;
    if(Math.abs(dx)>30&&Math.abs(dx)>Math.abs(dy)) move(dx>0?1:-1);
    else if(dy<-30) jump();
    else if(dy>30) duck();
    else jump();
  },{passive:true});
}
function refreshTexts(){
  var s=document.getElementById("hgSub"); if(s)s.textContent=T("Honey is running! Collect stars, coins and gems, dodge the dangers!","Honey দৌড়াচ্ছে! তারা, কয়েন আর রত্ন জোগাড় করুন, বিপদ এড়ান!");
  var p=document.getElementById("hgPlay"); if(p)p.textContent="▶ "+T("Play","খেলুন");
  var a=document.getElementById("hgAgain"); if(a)a.textContent="↻ "+T("Play Again","আবার খেলুন");
  var h=document.getElementById("hgHomeBtn"); if(h)h.textContent="🏠 "+T("Game Home","গেম হোম");
  var m=document.getElementById("hgManual");
  if(m) m.innerHTML="<b>⌨ "+T("Keyboard Manual","কিবোর্ড ম্যানুয়াল")+"</b><br>"
    +"Space / W / ↑ — "+T("Jump","লাফ")+"<br>A D / ← → — "+T("Move","ডানে-বামে")+"<br>S / ↓ — "+T("Duck","নিচু হওয়া")
    +"<br>P — "+T("Pause","বিরতি")+" &nbsp; F — "+T("Fullscreen","ফুল স্ক্রিন")+"<br>M — "+T("Sound on/off","সাউন্ড চালু/বন্ধ")+" &nbsp; ESC — "+T("Exit","বের হওয়া")+"<br>Enter — "+T("Start / Restart","শুরু / আবার");
}
function initScene(){
  if(renderer) return;
  var wrap=document.getElementById("heGameCanvas");
  renderer=new THREE.WebGLRenderer({antialias:true});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
  renderer.setSize(window.innerWidth,window.innerHeight);
  wrap.appendChild(renderer.domElement);
  scene=new THREE.Scene();
  scene.background=new THREE.Color(0x141038); scene.fog=new THREE.Fog(0x1e1b4b,30,95);
  camera=new THREE.PerspectiveCamera(58,window.innerWidth/window.innerHeight,0.1,200);
  scene.add(new THREE.HemisphereLight(0xc4b5fd,0x134e4a,0.95));
  var dl=new THREE.DirectionalLight(0xffffff,0.55); dl.position.set(4,10,6); scene.add(dl);
  // sky stars + moon
  var starGeo=new THREE.BufferGeometry(), sp=[];
  for(var i=0;i<420;i++) sp.push((Math.random()-0.5)*160,Math.random()*45+4,-Math.random()*110-5);
  starGeo.setAttribute("position",new THREE.Float32BufferAttribute(sp,3));
  scene.add(new THREE.Points(starGeo,new THREE.PointsMaterial({color:0xffffff,size:0.16})));
  var moon=new THREE.Mesh(new THREE.SphereGeometry(2.6,24,18),new THREE.MeshBasicMaterial({color:0xfef9c3}));
  moon.position.set(-13,13,-70); scene.add(moon);
  // mountains
  for(var mI=0;mI<8;mI++){
    var mt=new THREE.Mesh(new THREE.ConeGeometry(7+Math.random()*5,9+Math.random()*7,5),
      new THREE.MeshLambertMaterial({color:mI%2?0x155e75:0x312e81}));
    mt.position.set((mI%2?1:-1)*(13+Math.random()*8),3.4,-mI*15-12); scene.add(mt);
  }
  // track
  var track=new THREE.Mesh(new THREE.PlaneGeometry(9.4,140),new THREE.MeshLambertMaterial({color:0x0f766e}));
  track.rotation.x=-Math.PI/2; track.position.z=-55; scene.add(track);
  var ground=new THREE.Mesh(new THREE.PlaneGeometry(220,160),new THREE.MeshLambertMaterial({color:0x134e4a}));
  ground.rotation.x=-Math.PI/2; ground.position.set(0,-0.03,-55); scene.add(ground);
  [-1.15,1.15].forEach(function(x){
    var line=new THREE.Mesh(new THREE.PlaneGeometry(0.12,140),new THREE.MeshBasicMaterial({color:0x99f6e4}));
    line.rotation.x=-Math.PI/2; line.position.set(x,0.01,-55); scene.add(line);
  });
  // side trees + flowers (recycled in loop via userData)
  window.__hgDecor=[];
  for(var d=0;d<26;d++){
    var side=d%2?1:-1, g=new THREE.Group();
    var trunk=new THREE.Mesh(new THREE.CylinderGeometry(0.14,0.2,1.1,8),new THREE.MeshLambertMaterial({color:0x713f12}));
    trunk.position.y=0.55; g.add(trunk);
    var top=new THREE.Mesh(new THREE.ConeGeometry(0.95,2.3,10),new THREE.MeshLambertMaterial({color:d%3?0x0d9488:0x7c3aed}));
    top.position.y=2.1; g.add(top);
    g.position.set(side*(6.2+Math.random()*2.5),0,-d*5.4);
    scene.add(g); window.__hgDecor.push(g);
  }
  avatarParts=buildHoneyAvatar();
  avatarParts.group.scale.setScalar(0.52);
  scene.add(avatarParts.group);
  dressGroup=new THREE.Group(); avatarParts.bodyGroup.add(dressGroup);
  applyDress();
  window.addEventListener("resize",function(){
    if(!renderer) return;
    camera.aspect=window.innerWidth/window.innerHeight; camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth,window.innerHeight);
  });
}
function applyDress(){
  if(!dressGroup) return;
  while(dressGroup.children.length) dressGroup.remove(dressGroup.children[0]);
  function mat(c){ return new THREE.MeshLambertMaterial({color:c}); }
  if(dress==="royal"){
    var jacket=new THREE.Mesh(new THREE.SphereGeometry(0.86,28,20),mat(0x6d28d9));
    jacket.scale.set(1,1.12,0.92); jacket.position.y=0.08; dressGroup.add(jacket);
    var trim=new THREE.Mesh(new THREE.TorusGeometry(0.62,0.07,10,32),mat(0xfacc15));
    trim.rotation.x=Math.PI/2.3; trim.position.y=0.78; dressGroup.add(trim);
    [-0.32,0.32].forEach(function(x){ var ep=new THREE.Mesh(new THREE.SphereGeometry(0.2,14,10),mat(0xfacc15)); ep.position.set(x*2.1,0.62,0); ep.scale.set(1.3,0.55,1.3); dressGroup.add(ep); });
  } else if(dress==="cape"){
    var cape=new THREE.Mesh(new THREE.ConeGeometry(1.05,2.5,24,1,true),new THREE.MeshLambertMaterial({color:0xdc2626,side:THREE.DoubleSide}));
    cape.position.set(0,-0.15,-0.62); cape.rotation.x=0.32; dressGroup.add(cape);
    var mask=new THREE.Mesh(new THREE.TorusGeometry(0.78,0.13,10,32),mat(0x1d4ed8));
    mask.position.set(0,2.62,0.28); mask.rotation.x=0.25; mask.scale.set(1.15,0.62,1); dressGroup.add(mask);
  } else if(dress==="party"){
    var hat=new THREE.Mesh(new THREE.ConeGeometry(0.52,1.25,24),mat(0xec4899));
    hat.position.set(0.28,3.95,0); hat.rotation.z=-0.18; dressGroup.add(hat);
    var pom=new THREE.Mesh(new THREE.SphereGeometry(0.17,14,10),mat(0xffffff));
    pom.position.set(0.39,4.58,0); dressGroup.add(pom);
    var scarf=new THREE.Mesh(new THREE.TorusGeometry(0.66,0.16,12,32),mat(0x14b8a6));
    scarf.rotation.x=Math.PI/2; scarf.position.y=1.28; dressGroup.add(scarf);
  } else if(dress==="star"){
    [-0.42,0.42].forEach(function(x){
      var lens=new THREE.Mesh(new THREE.TorusGeometry(0.3,0.07,10,24),mat(0xf59e0b));
      lens.position.set(x,2.72,0.98); dressGroup.add(lens);
    });
    var bridge=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.07,0.07),mat(0xf59e0b));
    bridge.position.set(0,2.76,0.98); dressGroup.add(bridge);
    var vest=new THREE.Mesh(new THREE.SphereGeometry(0.85,28,20),mat(0x0ea5e9));
    vest.scale.set(1,1.05,0.9); vest.position.y=0.02; dressGroup.add(vest);
  }
}

var bursts=[];
function burst(pos){
  if(!scene) return;
  var geo=new THREE.BufferGeometry(), pts=[], vel=[];
  for(var i=0;i<22;i++){ pts.push(pos.x,pos.y,pos.z);
    vel.push((Math.random()-0.5)*5,Math.random()*4.5,(Math.random()-0.5)*5); }
  geo.setAttribute("position",new THREE.Float32BufferAttribute(pts,3));
  var p=new THREE.Points(geo,new THREE.PointsMaterial({color:0xfde047,size:0.14,transparent:true}));
  p.userData={vel:vel,life:0.65}; scene.add(p); bursts.push(p);
}
function stepBursts(dt){
  for(var i=bursts.length-1;i>=0;i--){ var p=bursts[i]; p.userData.life-=dt;
    var arr=p.geometry.attributes.position.array, v=p.userData.vel;
    for(var j=0;j<v.length;j+=3){ arr[j]+=v[j]*dt; arr[j+1]+=v[j+1]*dt; arr[j+2]+=v[j+2]*dt; v[j+1]-=9*dt; }
    p.geometry.attributes.position.needsUpdate=true;
    p.material.opacity=Math.max(0,p.userData.life/0.65);
    if(p.userData.life<=0){ scene.remove(p); bursts.splice(i,1); } }
}

var coinFaceMat=null;
function makeCoinFaceTexture(){
  var N=256, cv=document.createElement("canvas"); cv.width=N; cv.height=N;
  var ctx=cv.getContext("2d");
  function drawBase(){
    ctx.clearRect(0,0,N,N);
    var grad=ctx.createRadialGradient(N*0.38,N*0.34,10,N/2,N/2,N/2);
    grad.addColorStop(0,"#fde68a"); grad.addColorStop(0.7,"#f59e0b"); grad.addColorStop(1,"#b45309");
    ctx.fillStyle=grad; ctx.beginPath(); ctx.arc(N/2,N/2,N/2,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle="#92400e"; ctx.lineWidth=10;
    ctx.beginPath(); ctx.arc(N/2,N/2,N/2-7,0,Math.PI*2); ctx.stroke();
    ctx.strokeStyle="rgba(255,255,255,.65)"; ctx.lineWidth=3;
    ctx.beginPath(); ctx.arc(N/2,N/2,N/2-16,0,Math.PI*2); ctx.stroke();
  }
  drawBase();
  // fallback star until logo loads
  ctx.fillStyle="#fff7ed"; ctx.font="900 110px sans-serif"; ctx.textAlign="center"; ctx.textBaseline="middle";
  ctx.fillText("★",N/2,N/2+6);
  var tex=new THREE.CanvasTexture(cv);
  var url="", crop={zoom:1.5,x:50,y:50};
  try{
    var cfg=(typeof heLiveConfig!=="undefined"&&heLiveConfig)||{};
    url=cfg.logoUrl||"";
    if(typeof normalizeHeLogoCrop==="function") crop=normalizeHeLogoCrop(cfg.logoCrop);
    else if(cfg.logoCrop) crop=cfg.logoCrop;
  }catch(e){}
  if(!url){
    var domImg=document.querySelector(".header-wrapper:not(.he-modal-brand-header) .custom-logo-placeholder img");
    if(domImg) url=domImg.src;
  }
  if(url){
    var img=new Image(); img.crossOrigin="anonymous";
    img.onload=function(){
      try{
        drawBase();
        ctx.save();
        ctx.beginPath(); ctx.arc(N/2,N/2,N/2-20,0,Math.PI*2); ctx.clip();
        /* exact admin logo crop math: object-fit cover + object-position x/y + scale(zoom) from origin x/y */
        var px=(+crop.x||50)/100, py=(+crop.y||50)/100, zoom=+crop.zoom||1.5;
        var inner=N-40, k=Math.max(inner/img.naturalWidth,inner/img.naturalHeight);
        var dw=img.naturalWidth*k, dh=img.naturalHeight*k;
        ctx.translate(20+px*inner,20+py*inner); ctx.scale(zoom,zoom); ctx.translate(-(20+px*inner),-(20+py*inner));
        ctx.drawImage(img,20+(inner-dw)*px,20+(inner-dh)*py,dw,dh);
        ctx.restore();
        ctx.strokeStyle="#92400e"; ctx.lineWidth=8;
        ctx.beginPath(); ctx.arc(N/2,N/2,N/2-7,0,Math.PI*2); ctx.stroke();
        tex.needsUpdate=true;
      }catch(e){}
    };
    img.src=url;
  }
  return tex;
}
function makeObject(type){
  var g=new THREE.Group(); var laneI=Math.floor(Math.random()*3);
  function M(c){ return new THREE.MeshLambertMaterial({color:c}); }
  if(type==="star"){
    var shape=new THREE.Shape();
    for(var si=0;si<10;si++){ var ang=si*Math.PI/5-Math.PI/2, rad=si%2?0.2:0.46;
      var px=Math.cos(ang)*rad, py=Math.sin(ang)*rad;
      if(si===0)shape.moveTo(px,py); else shape.lineTo(px,py); }
    shape.closePath();
    var star=new THREE.Mesh(new THREE.ExtrudeGeometry(shape,{depth:0.14,bevelEnabled:true,bevelSize:0.04,bevelThickness:0.04}),
      new THREE.MeshBasicMaterial({color:0xfde047}));
    star.position.z=-0.07; g.add(star); g.position.y=1.05;
  } else if(type==="coin"){
    if(!coinFaceMat) coinFaceMat=new THREE.MeshBasicMaterial({map:makeCoinFaceTexture()});
    var goldSide=new THREE.MeshBasicMaterial({color:0xd97706});
    /* golden rim + website logo (admin crop) on BOTH faces */
    var coin=new THREE.Mesh(new THREE.CylinderGeometry(0.4,0.4,0.1,36),[goldSide,coinFaceMat,coinFaceMat]);
    coin.rotation.x=Math.PI/2; g.add(coin);
    var rim=new THREE.Mesh(new THREE.TorusGeometry(0.4,0.05,10,36),new THREE.MeshBasicMaterial({color:0xf59e0b}));
    g.add(rim); g.position.y=1.0;
  } else if(type==="gem"){
    var gem=new THREE.Mesh(new THREE.OctahedronGeometry(0.42),new THREE.MeshBasicMaterial({color:0x22d3ee}));
    gem.scale.set(1,1.45,1); g.add(gem);
    var halo2=new THREE.Mesh(new THREE.TorusGeometry(0.58,0.04,8,28),new THREE.MeshBasicMaterial({color:0xa5f3fc}));
    halo2.rotation.x=Math.PI/2.4; g.add(halo2); g.position.y=1.1;
  } else if(type==="wasp"){
    var bd=new THREE.Mesh(new THREE.SphereGeometry(0.42,16,12),M(0x111827)); bd.scale.set(1,0.9,1.35); g.add(bd);
    [-0.16,0.14].forEach(function(z){ var st=new THREE.Mesh(new THREE.TorusGeometry(0.4,0.09,8,20),M(0xfacc15)); st.position.z=z; g.add(st); });
    [-1,1].forEach(function(s){ var w=new THREE.Mesh(new THREE.SphereGeometry(0.34,12,8),new THREE.MeshBasicMaterial({color:0xe0f2fe,transparent:true,opacity:0.75}));
      w.scale.set(1.5,0.16,0.8); w.position.set(s*0.55,0.4,0); w.rotation.z=s*0.5; g.add(w); });
    var sting=new THREE.Mesh(new THREE.ConeGeometry(0.13,0.45,10),M(0x111827));
    sting.rotation.x=Math.PI/2; sting.position.z=0.72; g.add(sting); g.position.y=1.45;
  } else if(type==="thorn"){
    for(var t2=0;t2<5;t2++){ var th=new THREE.Mesh(new THREE.ConeGeometry(0.24,1.15,9),M(0x365314));
      th.position.set((t2-2)*0.34,0.55,0); th.rotation.z=(t2-2)*0.16; g.add(th); }
    g.position.y=0;
  } else if(type==="web"){
    var ring=new THREE.Mesh(new THREE.TorusGeometry(0.85,0.05,8,28),new THREE.MeshBasicMaterial({color:0xe5e7eb}));
    g.add(ring);
    for(var w2=0;w2<4;w2++){ var bar=new THREE.Mesh(new THREE.BoxGeometry(1.7,0.045,0.045),new THREE.MeshBasicMaterial({color:0xe5e7eb}));
      bar.rotation.z=w2*Math.PI/4; g.add(bar); }
    g.position.y=1.15;
  } else if(type==="storm"){
    [[0,0,0,0.62],[-0.55,-0.12,0,0.45],[0.55,-0.12,0,0.48]].forEach(function(c){
      var cl=new THREE.Mesh(new THREE.SphereGeometry(c[3],16,12),M(0x475569)); cl.position.set(c[0],c[1],c[2]); g.add(cl); });
    var bolt=new THREE.Mesh(new THREE.ConeGeometry(0.2,0.85,4),new THREE.MeshBasicMaterial({color:0xfde047}));
    bolt.rotation.x=Math.PI; bolt.position.y=-0.75; g.add(bolt); g.position.y=2.05;
  } else { /* powerups */
    var colors={shield:0x38bdf8,magnet:0xf472b6,boost:0x4ade80,life:0xef4444};
    var core=new THREE.Mesh(new THREE.OctahedronGeometry(0.42),new THREE.MeshBasicMaterial({color:colors[type]||0xffffff}));
    g.add(core);
    var halo=new THREE.Mesh(new THREE.TorusGeometry(0.62,0.05,8,28),new THREE.MeshBasicMaterial({color:0xffffff}));
    halo.rotation.x=Math.PI/2.4; g.add(halo); g.position.y=1.15;
  }
  g.position.x=lanes[laneI]; g.position.z=-78;
  g.userData={type:type,lane:laneI,hit:false};
  scene.add(g); objects.push(g);
}
function tone(freq,dur,type,vol,when){
  if(!soundOn||!audioCtx) return;
  var o=audioCtx.createOscillator(), gn=audioCtx.createGain(), t=audioCtx.currentTime+(when||0);
  o.type=type||"sine"; o.frequency.setValueAtTime(freq,t);
  gn.gain.setValueAtTime(vol||0.08,t); gn.gain.exponentialRampToValueAtTime(0.001,t+dur);
  o.connect(gn); gn.connect(audioCtx.destination); o.start(t); o.stop(t+dur+0.02);
}
function sfx(name){
  if(!soundOn) return;
  try{
    if(!audioCtx) audioCtx=new (window.AudioContext||window.webkitAudioContext)();
    if(audioCtx.state==="suspended") audioCtx.resume();
  }catch(e){ return; }
  if(name==="collect"){ tone(880,0.14,"sine",0.07); tone(1318,0.18,"sine",0.06,0.07); }
  else if(name==="jump") tone(420,0.16,"triangle",0.06);
  else if(name==="power"){ [659,880,1174].forEach(function(f,i){ tone(f,0.2,"triangle",0.07,i*0.09); }); }
  else if(name==="hit") tone(160,0.32,"sawtooth",0.07);
  else if(name==="over"){ [523,440,349,261].forEach(function(f,i){ tone(f,0.3,"triangle",0.07,i*0.16); }); }
}
function startMusic(){
  if(!soundOn||musicNodes) return;
  try{ if(!audioCtx) audioCtx=new (window.AudioContext||window.webkitAudioContext)(); }catch(e){ return; }
  var gn=audioCtx.createGain(); gn.gain.value=0.028; gn.connect(audioCtx.destination);
  var notes=[261.6,329.6,392,523.3], oscs=notes.map(function(f,i){
    var o=audioCtx.createOscillator(); o.type="sine"; o.frequency.value=f;
    var g2=audioCtx.createGain(); g2.gain.value=0.25;
    var lfo=audioCtx.createOscillator(); lfo.frequency.value=0.14+i*0.05;
    var lg=audioCtx.createGain(); lg.gain.value=0.16;
    lfo.connect(lg); lg.connect(g2.gain); o.connect(g2); g2.connect(gn); o.start(); lfo.start();
    return o;
  });
  musicNodes={gn:gn,oscs:oscs};
}
function stopMusic(){ if(musicNodes){ try{musicNodes.gn.disconnect();}catch(e){} musicNodes=null; } }
function toggleSound(){
  soundOn=!soundOn;
  var b=document.getElementById("hgSound"); if(b)b.textContent=soundOn?"🔊":"🔇";
  if(soundOn){ sfx("collect"); if(running) startMusic(); } else stopMusic();
}
function toggleFull(){
  try{
    if(document.fullscreenElement) document.exitFullscreen();
    else if(overlay.requestFullscreen) overlay.requestFullscreen();
    else if(overlay.webkitRequestFullscreen) overlay.webkitRequestFullscreen();
  }catch(e){}
}
function move(d){ lane=Math.max(-1,Math.min(1,lane+d)); }
function jump(){ if(running&&!paused&&jumpY<=0.01){ jumpV=8.6; sfx("jump"); } }
function duck(){ if(running&&!paused) duckT=0.55; }
function togglePause(){
  if(!running) return;
  paused=!paused;
  var b=document.getElementById("hgPause"); if(b)b.textContent=paused?"▶":"⏸";
  if(paused) stopMusic(); else if(soundOn) startMusic();
}
function reset(){
  objects.forEach(function(o){ scene.remove(o); }); objects=[];
  lane=0; laneX=0; jumpY=0; jumpV=0; duckT=0; speed=14; dist=0; score=0; stars=0;
  lives=1; shield=0; magnet=0; boost=0; spawnT=0.6; over=false; paused=false;
  var b=document.getElementById("hgPause"); if(b)b.textContent="⏸";
  updateHud();
}
function updateHud(){
  var h=document.getElementById("hgScore");
  if(h)h.innerHTML="⭐ "+stars+" &nbsp;🏆 "+score+(combo>=3?" &nbsp;🔥x"+combo:"")+" &nbsp;❤ "+lives+(shield>0?" &nbsp;🛡":"")+(magnet>0?" &nbsp;🧲":"");
}
function start(){
  document.getElementById("hgHome").style.display="none";
  document.getElementById("hgMsg").style.display="none";
  var man=document.getElementById("hgManual"); if(man)man.style.display="none";
  document.getElementById("hgTouch").classList.add("playing");
  reset(); running=true; started=true;
  if(soundOn){ sfx("power"); startMusic(); }
  try{ if(window.heLogGamePlay) window.heLogGamePlay(0,0,"start"); }catch(e){}
}
function showHome(){
  running=false; over=false; stopMusic();
  document.getElementById("hgMsg").style.display="none";
  document.getElementById("hgHome").style.display="flex";
  document.getElementById("hgTouch").classList.remove("playing");
  var man=document.getElementById("hgManual"); if(man)man.style.display="block";
  refreshTexts();
}
function gameOver(){
  running=false; over=true; stopMusic(); sfx("over");
  document.getElementById("hgTouch").classList.remove("playing");
  document.getElementById("hgMsgTitle").textContent="🏁 "+T("Game Over","খেলা শেষ");
  if(score>best){best=score;try{localStorage.setItem("heStarRunBest",best);}catch(e){}}
  document.getElementById("hgMsgBody").innerHTML="🏆 "+T("Score","স্কোর")+": "+score+" &nbsp; ⭐ "+stars+" &nbsp; 📏 "+Math.floor(dist)+"m &nbsp; 👑 "+T("Best","সেরা")+": "+best;
  document.getElementById("hgMsg").style.display="flex";
  refreshTexts();
  try{ if(window.heLogGamePlay) window.heLogGamePlay(score,Math.floor(dist),"over"); }catch(e){}
}
function hitDanger(){ combo=0;
  if(shield>0){ shield=0; sfx("power"); updateHud(); return; }
  lives--; sfx("hit"); updateHud();
  if(lives<=0) gameOver();
}
function loop(ts){
  raf=requestAnimationFrame(loop);
  if(!overlay||overlay.style.display==="none") return;
  var dt=Math.min(0.05,(ts-clockLast)/1000||0.016); clockLast=ts; elapsed+=dt;
  var a=avatarParts;
  if(running&&!paused){
    var sp=speed+(boost>0?7:0);
    dist+=sp*dt; score=Math.floor(dist*2)+stars*25;
    speed=Math.min(30,14+dist*0.012);
    if(shield>0)shield-=dt; if(magnet>0)magnet-=dt; if(boost>0)boost-=dt;
    spawnT-=dt;
    if(spawnT<=0){
      spawnT=Math.max(0.42,1.05-speed*0.016);
      var r=Math.random();
      var type=r<0.30?"star":r<0.44?"coin":r<0.52?"gem":r<0.62?"wasp":r<0.72?"thorn":r<0.80?"web":r<0.87?"storm":
        ["shield","magnet","boost","life"][Math.floor(Math.random()*4)];
      makeObject(type);
      if(Math.random()<0.35) makeObject("star");
    }
    // avatar physics
    laneX+=(lanes[lane+1]-laneX)*Math.min(1,dt*10);
    if(jumpV!==0||jumpY>0){ jumpY+=jumpV*dt; jumpV-=24*dt; if(jumpY<=0){jumpY=0;jumpV=0;} }
    if(duckT>0)duckT-=dt;
    var run=Math.sin(elapsed*13);
    a.leftLeg.rotation.x=run*0.95; a.rightLeg.rotation.x=-run*0.95;
    a.leftArm.rotation.x=-run*0.85; a.rightArm.rotation.x=run*0.85;
    a.group.position.set(laneX,jumpY+Math.abs(Math.sin(elapsed*13))*0.09,0);
    a.group.rotation.y=Math.PI+(lanes[lane+1]-laneX)*-0.14;
    a.group.rotation.z=(lanes[lane+1]-laneX)*0.10;
    a.bodyGroup.scale.y=duckT>0?0.72:1;
    a.tailPivot.rotation.z=Math.sin(elapsed*7)*0.16;
    // decor recycle
    (window.__hgDecor||[]).forEach(function(g){ g.position.z+=sp*dt; if(g.position.z>9)g.position.z-=140; });
    // objects
    for(var i=objects.length-1;i>=0;i--){
      var o=objects[i]; o.position.z+=sp*dt; o.rotation.y+=dt*2.2;
      if(o.userData.type==="wasp") o.position.x=lanes[o.userData.lane]+Math.sin(elapsed*6+i)*0.35;
      if(magnet>0&&(o.userData.type==="star"||o.userData.type==="coin"||o.userData.type==="gem")&&o.position.z>-16){
        o.position.x+=(laneX-o.position.x)*dt*7; o.position.y+=(1.0-o.position.y)*dt*7;
      }
      if(!o.userData.hit&&o.position.z>-0.75&&o.position.z<0.75){
        var sameLane=Math.abs(o.position.x-laneX)<1.05, t=o.userData.type;
        if(sameLane){
          if(t==="star"||t==="coin"||t==="gem"){ o.userData.hit=true; combo++; stars+=t==="gem"?5:t==="star"?2:1; score+=combo>=5?15:0; burst(o.position); sfx("collect"); scene.remove(o); objects.splice(i,1); updateHud(); continue; }
          if(t==="shield"||t==="magnet"||t==="boost"||t==="life"){
            o.userData.hit=true;
            if(t==="shield")shield=8; else if(t==="magnet")magnet=8; else if(t==="boost")boost=4; else lives=Math.min(3,lives+1);
            sfx("power"); scene.remove(o); objects.splice(i,1); updateHud(); continue;
          }
          var avoided=(t==="thorn"&&jumpY>0.85)||(t==="web"&&(jumpY>0.85||duckT>0))||
                      (t==="wasp"&&duckT>0)||(t==="storm"&&duckT>0);
          if(!avoided){ o.userData.hit=true; scene.remove(o); objects.splice(i,1); hitDanger(); continue; }
        }
      }
      if(o.position.z>9){ scene.remove(o); objects.splice(i,1); }
    }
    updateHud(); stepBursts(dt);
    camera.fov+=(((boost>0)?68:58)-camera.fov)*dt*4; camera.updateProjectionMatrix();
    camera.position.set(laneX*0.55,4.6+jumpY*0.35,8.6);
    camera.lookAt(laneX*0.8,1.7,-8);
  } else {
    // home idle: avatar faces camera, gentle bounce
    a.group.position.set(0,Math.abs(Math.sin(elapsed*2.4))*0.14,-1.2);
    a.group.rotation.y=Math.sin(elapsed*0.7)*0.35;
    a.group.rotation.z=0; a.bodyGroup.scale.y=1;
    a.leftArm.rotation.x=Math.sin(elapsed*2.4)*0.25; a.rightArm.rotation.x=-Math.sin(elapsed*2.4)*0.25;
    a.leftLeg.rotation.x=0; a.rightLeg.rotation.x=0;
    a.tailPivot.rotation.z=Math.sin(elapsed*3.2)*0.2;
    camera.position.set(0,3.1,8.2); camera.lookAt(0,1.9,-1);
  }
  renderer.render(scene,camera);
}
function onKey(e){
  if(!overlay||overlay.style.display==="none") return;
  var k=e.key;
  if(k==="Escape"){ if(document.fullscreenElement){ try{document.exitFullscreen();}catch(err){} } else close(); return; }
  if(k===" "||k==="ArrowUp"||k==="w"||k==="W"){ e.preventDefault(); if(!running&&!over)start(); else jump(); }
  else if(k==="ArrowLeft"||k==="a"||k==="A") move(-1);
  else if(k==="ArrowRight"||k==="d"||k==="D") move(1);
  else if(k==="ArrowDown"||k==="s"||k==="S") duck();
  else if(k==="p"||k==="P") togglePause();
  else if(k==="f"||k==="F") toggleFull();
  else if(k==="m"||k==="M") toggleSound();
  else if(k==="Enter"){ if(!running) start(); }
}
function open(){
  ensureThree(function(){
    buildUI(); initScene(); refreshTexts();
    overlay.style.display="block";
    document.body.style.overflow="hidden";
    showHome();
    if(!raf){ clockLast=performance.now(); raf=requestAnimationFrame(loop); }
  });
}
function close(){
  running=false; stopMusic();
  if(document.fullscreenElement){ try{document.exitFullscreen();}catch(e){} }
  if(overlay) overlay.style.display="none";
  document.body.style.overflow="";
}
document.addEventListener("keydown",onKey);
window.HoneyGame={open:open,close:close};
window.openHoneyGame=open;
})();
