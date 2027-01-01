/* Run v3.36: logo home, flip over cars, fair hits (stars, no blink), knee-bend run,
   car glass/headlights, rocket sky coins+power-ups, richer surroundings, right-click/long-press off.
   v3.34: one swipe = exactly one lane (no chaining on a continuous drag; re-arms only after
   finger lift, a clear pause, or a clear reversal), keyboard repeat ignored. v3.33 instant swipe,
   fixed-duration lane/lean/camera, dizzy stars and body-fitted outfits preserved.
   v3.32 performance optimizations kept. v3.31 base: — স্যারের game file integrated, lazy-loaded.
   Fixes: sound grading, high config/smooth, realistic animation, outfit look, coin site-logo both sides,
   EN/BN, best score per device, fullscreen/ESC/back, manual laptop-only. Avatar Honey unchanged, no honey theme. */
(function(){
'use strict';
function heInjectGame(){
  if(document.getElementById('star-run-root')) return;
  var st=document.createElement('style'); st.textContent="\n    :root {\n      --glass-bg: rgba(11, 18, 44, 0.62);\n      --glass-strong: rgba(8, 13, 32, 0.86);\n      --glass-border: rgba(125, 211, 252, 0.28);\n      --glass-hi: rgba(255, 255, 255, 0.16);\n      --cyan: #38bdf8; --teal: #2dd4bf; --violet: #a78bfa; --rose: #fb7185; --amber: #f5c451;\n      --text: #f8fafc; --soft: rgba(226, 232, 240, 0.80);\n    }\n    #star-run-root *, #star-run-root { box-sizing: border-box; -webkit-tap-highlight-color: transparent; user-select: none; -webkit-user-select: none; }\n    #star-run-root { margin:0; padding:0; width:100%; height:100%; overflow:hidden; background:#070b1a; color:var(--text); font-family:'Inter',system-ui,sans-serif; overscroll-behavior:none; touch-action:none; }\n    #star-run-root { position:fixed; inset:0; z-index:4200; display:none; width:100%; height:100%; overflow:hidden; }\n    #star-run-root.pseudo-fullscreen { position:fixed!important; inset:0!important; width:100vw!important; height:100dvh!important; z-index:99999!important; }\n    #game-canvas-wrap { position:absolute; inset:0; width:100%; height:100%; z-index:1; touch-action:none; cursor:grab; }\n    #game-canvas-wrap:active { cursor:grabbing; }\n    #game-canvas-wrap canvas { display:block; width:100%!important; height:100%!important; }\n\n    #speed-lines { position:absolute; inset:0; pointer-events:none; z-index:3; opacity:0; transition:opacity 0.22s ease; background:repeating-conic-gradient(from 0deg at 50% 50%, rgba(125,211,252,0) 0deg 8deg, rgba(56,189,248,0.18) 8.4deg 9.1deg, rgba(167,139,250,0) 9.6deg 16deg); -webkit-mask-image:radial-gradient(circle at 50% 50%, transparent 36%, black 88%); mask-image:radial-gradient(circle at 50% 50%, transparent 36%, black 88%); }\n    #hit-flash { position:absolute; inset:0; pointer-events:none; z-index:4; opacity:0; transition:opacity 0.12s ease; background:radial-gradient(circle at 50% 50%, transparent 40%, rgba(251,113,133,0.62) 100%); }\n    #slow-vignette { position:absolute; inset:0; pointer-events:none; z-index:3; opacity:0; transition:opacity 0.25s ease; box-shadow:inset 0 0 90px rgba(232,121,249,0.42); }\n    #shield-vignette { position:absolute; inset:0; pointer-events:none; z-index:3; opacity:0; transition:opacity 0.25s ease; box-shadow:inset 0 0 85px rgba(45,212,191,0.34); }\n\n    .glass-panel { background:var(--glass-bg); backdrop-filter:blur(16px); -webkit-backdrop-filter:blur(16px); border:1px solid var(--glass-border); box-shadow:0 12px 36px rgba(3,7,22,0.46), inset 0 1px 0 var(--glass-hi); }\n    .glass-strong { background:var(--glass-strong); backdrop-filter:blur(24px); -webkit-backdrop-filter:blur(24px); border:1px solid var(--glass-border); box-shadow:0 22px 64px rgba(2,6,20,0.72), inset 0 1px 0 var(--glass-hi); }\n\n    .icon-btn { position:relative; width:44px; height:44px; border-radius:14px; display:inline-flex; align-items:center; justify-content:center; color:var(--text); background:linear-gradient(145deg,rgba(30,46,98,0.8),rgba(13,21,52,0.86)); border:1px solid rgba(125,211,252,0.38); box-shadow:0 6px 18px rgba(2,6,20,0.44), inset 0 1px 0 rgba(255,255,255,0.22); cursor:pointer; transition:transform 0.16s, border-color 0.16s; }\n    .icon-btn:hover { transform:translateY(-2px) scale(1.05); border-color:#67e8f9; }\n    .icon-btn:active { transform:scale(0.94); }\n    .icon-btn svg { width:20px; height:20px; }\n\n    .primary-btn { font-family:'Outfit',sans-serif; font-weight:900; letter-spacing:0.06em; text-transform:uppercase; border:none; color:#051326; background:linear-gradient(135deg,#a5f3fc 0%,#38bdf8 46%,#818cf8 100%); box-shadow:0 9px 0 rgba(14,116,144,0.58), 0 16px 36px rgba(56,189,248,0.48), inset 0 2px 0 rgba(255,255,255,0.72); border-radius:18px; padding:15px 42px; font-size:19px; display:inline-flex; align-items:center; justify-content:center; gap:10px; cursor:pointer; transition:transform 0.14s, filter 0.14s; }\n    .primary-btn:hover { transform:translateY(-2px); filter:brightness(1.06); }\n    .primary-btn:active { transform:translateY(5px); box-shadow:0 4px 0 rgba(14,116,144,0.55); }\n\n    .secondary-btn { font-family:'Outfit',sans-serif; font-weight:700; letter-spacing:0.03em; color:var(--text); background:linear-gradient(145deg,rgba(28,43,92,0.82),rgba(14,22,54,0.86)); border:1px solid rgba(125,211,252,0.34); box-shadow:0 5px 0 rgba(6,12,34,0.65), 0 10px 24px rgba(3,7,20,0.36); border-radius:15px; padding:11px 20px; font-size:14px; display:inline-flex; align-items:center; justify-content:center; gap:8px; cursor:pointer; transition:transform 0.14s, border-color 0.16s; }\n    .secondary-btn:hover { transform:translateY(-2px); border-color:#67e8f9; }\n    .secondary-btn:active { transform:translateY(3px); box-shadow:0 2px 0 rgba(6,12,34,0.65); }\n\n    .ui-layer { position:absolute; inset:0; z-index:10; pointer-events:none; transition:opacity 0.24s ease; }\n    .ui-layer.hidden { opacity:0; pointer-events:none!important; visibility:hidden; }\n    .ui-interactive { pointer-events:auto; }\n\n    .game-title { font-family:'Outfit',sans-serif; font-weight:900; font-size:clamp(2.8rem,8vw,5.1rem); line-height:0.92; letter-spacing:-0.02em; background:linear-gradient(180deg,#fff 0%,#bae6fd 44%,#818cf8 100%); -webkit-background-clip:text; background-clip:text; color:transparent; filter:drop-shadow(0 8px 26px rgba(56,189,248,0.42)); text-align:center; margin:0; }\n    .env-chip { display:inline-flex; align-items:center; gap:6px; padding:4px 12px; border-radius:999px; font-size:11px; font-weight:700; letter-spacing:0.14em; text-transform:uppercase; color:#a5f3fc; background:rgba(12,22,54,0.68); border:1px solid rgba(103,232,249,0.34); }\n\n    #screen-home { display:flex; flex-direction:column; justify-content:space-between; padding:max(14px,env(safe-area-inset-top)) max(16px,env(safe-area-inset-right)) max(22px,env(safe-area-inset-bottom)) max(16px,env(safe-area-inset-left)); }\n    .home-top { display:flex; align-items:center; justify-content:space-between; gap:10px; }\n    .home-best { display:inline-flex; align-items:center; gap:8px; padding:8px 14px; border-radius:999px; font-size:13px; font-weight:700; }\n    .home-actions { display:flex; align-items:center; gap:8px; }\n    #star-run-root, #star-run-root * { -webkit-touch-callout:none !important; }\n    #star-run-root.he-in-app335 #btn-fs-home, #star-run-root.he-in-app335 #btn-fs-hud, #star-run-root.he-in-app335 #exit-fs-btn { display:none !important; }\n    .he-run-logo335 { width:clamp(70px,16vw,102px); max-height:15vh; object-fit:contain; height:auto; display:block; pointer-events:none; filter:drop-shadow(0 10px 24px rgba(0,0,0,.45)); }\n    .home-center-title { position:absolute; top:clamp(44px,6.5vh,68px); left:50%; transform:translateX(-50%); display:flex; flex-direction:column; align-items:center; gap:4px; width:92%; pointer-events:none; }\n    .home-bottom { display:flex; flex-direction:column; align-items:center; gap:14px; margin-bottom:clamp(4px,2vh,18px); }\n    .home-secondary-row { display:flex; flex-wrap:wrap; align-items:center; justify-content:center; gap:10px; }\n\n    .desktop-only { display:inline-flex; }\n    @media (hover:none) and (pointer:coarse) { .desktop-only { display:none!important; } }\n    @media (max-width:720px) { .desktop-narrow-hide { display:none!important; } }\n\n    #screen-hud { padding:max(12px,env(safe-area-inset-top)) max(14px,env(safe-area-inset-right)) max(14px,env(safe-area-inset-bottom)) max(14px,env(safe-area-inset-left)); display:flex; flex-direction:column; justify-content:space-between; }\n    .hud-top { display:flex; align-items:flex-start; justify-content:space-between; gap:10px; }\n    .hud-left { display:flex; flex-direction:column; gap:8px; }\n    .hud-score-card { padding:8px 14px; border-radius:16px; display:flex; align-items:center; gap:14px; }\n    .hud-metric { display:flex; flex-direction:column; line-height:1.05; }\n    .hud-metric-label { font-size:9px; font-weight:700; letter-spacing:0.14em; text-transform:uppercase; color:rgba(186,230,253,0.74); }\n    .hud-metric-value { font-family:'Outfit',sans-serif; font-size:clamp(1.08rem,2.4vw,1.42rem); font-weight:800; color:#fff; }\n    .lives-row { display:inline-flex; align-items:center; gap:5px; padding:5px 10px; border-radius:999px; width:fit-content; }\n    .heart-icon { width:18px; height:18px; color:#fb7185; filter:drop-shadow(0 0 8px rgba(251,113,133,0.55)); transition:transform 0.2s, opacity 0.2s; }\n    .heart-icon.lost { opacity:0.22; color:#94a3b8; filter:none; transform:scale(0.84); }\n    .combo-pill { display:inline-flex; align-items:center; gap:5px; padding:4px 11px; border-radius:999px; font-family:'Outfit',sans-serif; font-weight:800; font-size:13px; color:#67e8f9; background:rgba(14,116,144,0.48); border:1px solid rgba(103,232,249,0.5); opacity:0; transform:translateY(-4px) scale(0.92); transition:all 0.18s ease; }\n    .combo-pill.active { opacity:1; transform:translateY(0) scale(1); }\n    .hud-right { display:flex; align-items:center; gap:8px; }\n    .powerup-bars { display:flex; flex-direction:column; gap:6px; max-width:190px; }\n    .pu-bar { display:flex; align-items:center; gap:8px; padding:5px 10px; border-radius:12px; background:rgba(12,19,48,0.80); border:1px solid rgba(148,197,255,0.28); backdrop-filter:blur(10px); width:162px; }\n    .pu-bar svg { width:17px; height:17px; flex-shrink:0; }\n    .pu-track { flex:1; height:6px; background:rgba(255,255,255,0.14); border-radius:999px; overflow:hidden; }\n    .pu-fill { height:100%; border-radius:999px; transition:width 0.08s linear; }\n\n    #hud-popup { position:absolute; top:22%; left:50%; transform:translate(-50%,0); font-family:'Outfit',sans-serif; font-weight:900; font-size:clamp(1.1rem,3vw,1.55rem); letter-spacing:0.05em; text-transform:uppercase; color:#67e8f9; text-shadow:0 4px 22px rgba(56,189,248,0.8); pointer-events:none; opacity:0; transition:opacity 0.24s ease, transform 0.45s cubic-bezier(.2,.9,.3,1); white-space:nowrap; z-index:12; }\n    #hud-popup.show { opacity:1; transform:translate(-50%,-18px); }\n\n    #touch-controls { display:none; justify-content:space-between; align-items:flex-end; width:100%; padding:0 4px 4px; pointer-events:none; }\n    @media (hover:none) and (pointer:coarse) { #touch-controls.enabled { display:flex; } }\n    .touch-pad { display:flex; gap:10px; pointer-events:auto; }\n    .touch-btn { width:54px; height:54px; border-radius:16px; background:rgba(15,23,56,0.52); border:1px solid rgba(125,211,252,0.34); backdrop-filter:blur(8px); display:flex; align-items:center; justify-content:center; color:#e0f2fe; }\n    .touch-btn:active { background:rgba(56,189,248,0.38); transform:scale(0.92); }\n\n    #screen-countdown { display:flex; flex-direction:column; align-items:center; justify-content:center; background:rgba(7,11,26,0.20); }\n    #countdown-num { font-family:'Outfit',sans-serif; font-size:clamp(5.2rem,16vw,9.2rem); font-weight:900; background:linear-gradient(180deg,#fff 0%,#38bdf8 60%,#a78bfa 100%); -webkit-background-clip:text; background-clip:text; color:transparent; filter:drop-shadow(0 12px 36px rgba(56,189,248,0.68)); animation:pulsePop 0.65s cubic-bezier(.2,.9,.3,1.3); }\n    @keyframes pulsePop { 0%{transform:scale(.45);opacity:0} 55%{transform:scale(1.12);opacity:1} 100%{transform:scale(1);opacity:1} }\n\n    #screen-dress, #screen-world { display:flex; flex-direction:column; justify-content:space-between; padding:max(14px,env(safe-area-inset-top)) max(16px,env(safe-area-inset-right)) max(16px,env(safe-area-inset-bottom)) max(16px,env(safe-area-inset-left)); pointer-events:none; }\n    .tray-header { display:flex; align-items:center; justify-content:space-between; gap:10px; }\n    .tray-title-badge { padding:8px 16px; border-radius:16px; font-family:'Outfit',sans-serif; font-weight:800; font-size:15px; letter-spacing:0.05em; text-transform:uppercase; }\n    .tray-hint { font-size:12px; font-weight:600; color:rgba(224,242,254,0.92); text-align:center; margin-bottom:8px; text-shadow:0 2px 10px rgba(0,0,0,0.75); pointer-events:none; }\n    .tray-scroll { width:100%; max-width:920px; margin:0 auto; padding:12px; border-radius:22px; display:flex; gap:10px; overflow-x:auto; scrollbar-width:thin; scrollbar-color:rgba(125,211,252,0.4) transparent; }\n    .tray-card { flex:0 0 116px; padding:11px 9px; border-radius:16px; background:rgba(18,28,66,0.72); border:1.5px solid rgba(148,197,255,0.22); display:flex; flex-direction:column; align-items:center; gap:7px; cursor:pointer; transition:transform 0.16s, border-color 0.18s; }\n    .tray-card:hover { transform:translateY(-2px); border-color:rgba(125,211,252,0.68); }\n    .tray-card.active { border-color:#38bdf8; background:linear-gradient(180deg,rgba(14,116,144,0.62),rgba(49,46,129,0.75)); box-shadow:0 8px 24px rgba(56,189,248,0.34); }\n    .tray-swatch { width:42px; height:42px; border-radius:13px; display:flex; align-items:center; justify-content:center; border:1px solid rgba(255,255,255,0.24); }\n    .tray-name { font-size:12px; font-weight:700; text-align:center; color:#f8fafc; line-height:1.15; }\n    .tray-tag { font-size:9px; font-weight:700; text-transform:uppercase; letter-spacing:0.1em; padding:2px 7px; border-radius:999px; background:rgba(255,255,255,0.12); color:#cbd5e1; }\n    .tray-card.active .tray-tag { background:rgba(56,189,248,0.30); color:#e0f2fe; }\n\n    .rot-btn-row { display:flex; justify-content:center; gap:10px; margin-bottom:6px; }\n    .rot-pill { padding:6px 14px; border-radius:999px; font-size:12px; font-weight:700; color:#e0f2fe; background:rgba(12,20,52,0.72); border:1px solid rgba(125,211,252,0.34); cursor:pointer; }\n\n    .modal-backdrop { display:flex; align-items:center; justify-content:center; padding:18px; background:rgba(5,9,24,0.62); backdrop-filter:blur(8px); }\n    .modal-card { width:100%; max-width:440px; border-radius:26px; padding:24px 22px; display:flex; flex-direction:column; align-items:center; gap:16px; max-height:92vh; overflow-y:auto; }\n    .modal-title { font-family:'Outfit',sans-serif; font-size:1.72rem; font-weight:900; text-align:center; margin:0; }\n    .stats-grid { width:100%; display:grid; grid-template-columns:repeat(2,1fr); gap:10px; }\n    .stat-tile { padding:12px; border-radius:16px; background:rgba(255,255,255,0.05); border:1px solid rgba(148,197,255,0.18); text-align:center; }\n    .stat-label { font-size:10px; font-weight:700; letter-spacing:0.14em; text-transform:uppercase; color:rgba(186,230,253,0.72); }\n    .stat-value { font-family:'Outfit',sans-serif; font-size:1.5rem; font-weight:800; margin-top:2px; }\n    .new-best-badge { padding:4px 12px; border-radius:999px; font-size:11px; font-weight:800; letter-spacing:0.14em; text-transform:uppercase; background:linear-gradient(135deg,#2dd4bf,#38bdf8,#a78bfa); color:#051326; }\n    .modal-btn-col { width:100%; display:flex; flex-direction:column; gap:10px; }\n    .modal-btn-row { width:100%; display:grid; grid-template-columns:1fr 1fr; gap:10px; }\n\n    .kb-grid { width:100%; display:grid; grid-template-columns:1fr 1fr; gap:12px; }\n    .kb-card { padding:12px; border-radius:16px; background:linear-gradient(160deg,rgba(30,41,82,0.55),rgba(15,23,54,0.68)); border:1px solid rgba(125,211,252,0.22); display:flex; flex-direction:column; align-items:center; gap:8px; text-align:center; }\n    .kb-card-title { font-size:11px; font-weight:700; letter-spacing:0.1em; text-transform:uppercase; color:#93c5fd; }\n    .kb-keys { display:flex; flex-wrap:wrap; justify-content:center; gap:5px; }\n    kbd { font-family:'Outfit',monospace; font-size:12px; font-weight:800; min-width:30px; padding:5px 9px; border-radius:9px; color:#f0f9ff; background:linear-gradient(180deg,rgba(56,189,248,0.28),rgba(30,41,82,0.85)); border:1px solid rgba(125,211,252,0.52); box-shadow:0 3px 0 rgba(7,13,38,0.9); }\n\n    #coin-logo-preview { width:140px; height:140px; border-radius:50%; border:4px solid #f5c451; background:#0f172a; }\n    .crop-controls { width:100%; display:flex; flex-direction:column; gap:10px; }\n    .crop-row { display:flex; align-items:center; justify-content:space-between; gap:12px; font-size:12px; }\n    .crop-row input[type=\"range\"] { flex:1; accent-color:#38bdf8; }\n    #toast { position:absolute; bottom:86px; left:50%; transform:translate(-50%,16px); z-index:40; padding:9px 18px; border-radius:999px; font-size:13px; font-weight:600; opacity:0; pointer-events:none; transition:opacity 0.22s, transform 0.22s; }\n    #toast.show { opacity:1; transform:translate(-50%,0); }\n    #exit-fs-btn { position:absolute; top:max(12px,env(safe-area-inset-top)); left:50%; transform:translateX(-50%); z-index:30; padding:5px 12px; border-radius:999px; font-size:11px; font-weight:700; display:none; align-items:center; gap:6px; cursor:pointer; color:#e0f2fe; background:rgba(12,18,44,0.78); border:1px solid rgba(125,211,252,0.38); }\n    #exit-fs-btn.visible { display:inline-flex; }\n  \n#star-run-root.he-open{display:block}\n#star-run-root .desktop-only{display:inline-flex}\n@media (hover:none) and (pointer:coarse){#star-run-root .desktop-only{display:none!important}}\n#btn-dress-play{padding:16px 44px!important;font-size:19px!important;animation:heRunDip 1.6s ease-in-out infinite}\n@keyframes heRunDip{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}\n#wardrobe-tabs{gap:8px;justify-content:center}\n#wardrobe-tabs button{padding:10px 18px;font-size:13px;font-weight:800;border-radius:999px}\n.tray-swatch{width:64px;height:64px;border-radius:16px}\n#he-game-close{position:absolute;top:max(12px,env(safe-area-inset-top));left:50%;transform:translateX(-50%);z-index:60;padding:7px 18px;border-radius:999px;border:1px solid rgba(125,211,252,.55);background:rgba(12,18,44,.88);color:#e0f2fe;font-size:14px;font-weight:800;cursor:pointer;white-space:nowrap;box-shadow:0 8px 24px rgba(2,6,20,.5)}\n#he-game-close:hover{transform:translateX(-50%) scale(1.06);border-color:#67e8f9}\n#exit-fs-btn{top:calc(max(12px,env(safe-area-inset-top)) + 48px)!important}\n#star-run-root *:not(kbd){font-family:var(--he-game-font,'Inter','Hind Siliguri','Noto Sans Bengali',system-ui,sans-serif)!important}\n#wardrobe-tabs{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center}\n#wardrobe-tabs button{padding:10px 18px;font-size:13px;font-weight:800;border-radius:999px;transition:transform .16s,background .16s,border-color .16s}\n#wardrobe-tabs button:hover{transform:translateY(-2px)}\n@media(max-width:600px){#he-game-close{padding:5px 12px;font-size:12px}.hud-top{padding-top:42px}.home-top{padding-top:40px}#wardrobe-tabs button{padding:8px 12px;font-size:12px}}\n#btn-lang-home{min-width:44px;font-weight:900;font-size:13px}\n.icon-btn[title]:hover::after,.secondary-btn[title]:hover::after,.rot-pill[title]:hover::after{content:attr(title);position:absolute;top:calc(100% + 8px);left:50%;transform:translateX(-50%);background:rgba(8,13,32,.94);color:#e0f2fe;padding:5px 10px;border-radius:8px;font-size:11px;font-weight:700;white-space:nowrap;pointer-events:none;z-index:50}\n.secondary-btn,.rot-pill{position:relative}\n\n@media (hover:none) and (pointer:coarse){#star-run-root .glass-panel,#star-run-root .glass-strong,#star-run-root .pu-bar,#star-run-root .touch-btn,#star-run-root .modal-backdrop{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}#star-run-root .glass-panel{background:rgba(11,18,44,.90)}#star-run-root .glass-strong{background:rgba(8,13,32,.95)}#star-run-root .game-title{filter:none}#star-run-root .heart-icon{filter:none}#star-run-root .pu-fill{transition:none}}\n"; document.head.appendChild(st);
  var holder=document.createElement('div'); holder.innerHTML="\n  <div id=\"star-run-root\">\n    <div id=\"game-canvas-wrap\"></div>\n    <div id=\"speed-lines\"></div>\n    <div id=\"shield-vignette\"></div>\n    <div id=\"slow-vignette\"></div>\n    <div id=\"hit-flash\"></div>\n    <div id=\"hud-popup\"></div>\n\n    <button id=\"he-game-close\" type=\"button\" title=\"Exit\"><span>\u2715 Exit</span></button>\n    <button id=\"exit-fs-btn\" type=\"button\"><span>Exit Fullscreen</span></button>\n\n    <!-- HOME -->\n    <section id=\"screen-home\" class=\"ui-layer\">\n      <div class=\"home-top\">\n        <div class=\"home-best glass-panel ui-interactive\">\n          <svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#f5c451\" stroke-width=\"2.3\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v10M9 10h6M9 14h6\"/></svg>\n          <span style=\"color:var(--soft);font-size:11px;letter-spacing:0.1em;text-transform:uppercase;\">Best</span>\n          <span id=\"home-best-score\" style=\"font-family:'Outfit',sans-serif;font-size:15px;\">0</span>\n        </div>\n        <div class=\"home-actions ui-interactive\">\n          <button id=\"btn-lang-home\" class=\"icon-btn\" type=\"button\" title=\"Language / \u09ad\u09be\u09b7\u09be\">EN</button>\n          <button id=\"btn-manual-open\" class=\"icon-btn desktop-only\" type=\"button\" title=\"Controls\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\"><rect x=\"2\" y=\"6\" width=\"20\" height=\"12\" rx=\"2\"/><path d=\"M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8\"/></svg></button>\n          <button id=\"btn-sound-home\" class=\"icon-btn\" type=\"button\" title=\"Sound\"><svg class=\"snd-on\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\"><polygon points=\"11 5 6 9 2 9 2 15 6 15 11 19 11 5\"/><path d=\"M15.54 8.46a5 5 0 0 1 0 7.07\"/></svg><svg class=\"snd-off\" style=\"display:none\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\"><polygon points=\"11 5 6 9 2 9 2 15 6 15 11 19 11 5\"/><line x1=\"23\" y1=\"9\" x2=\"17\" y2=\"15\"/><line x1=\"17\" y1=\"9\" x2=\"23\" y2=\"15\"/></svg></button>\n          <button id=\"btn-fs-home\" class=\"icon-btn\" type=\"button\" title=\"Fullscreen\"><svg class=\"fs-enter\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\"><path d=\"M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3\"/></svg><svg class=\"fs-exit\" style=\"display:none\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\"><path d=\"M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3\"/></svg></button>\n        </div>\n      </div>\n\n      <div class=\"home-center-title\">\n        <span id=\"home-env-chip\" class=\"env-chip\">Seasonal \u00b7 City Day</span>\n        <img class=\"he-run-logo335\" id=\"heRunLogo335\" alt=\"Run\" draggable=\"false\">\n      </div>\n\n      <div class=\"home-bottom ui-interactive\">\n        <button id=\"btn-play\" title=\"Play\" class=\"primary-btn\" type=\"button\">\n          <svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"currentColor\"><polygon points=\"6 4 20 12 6 20 6 4\"/></svg>\n          <span>Play Now</span>\n        </button>\n        <div class=\"home-secondary-row\">\n          <button id=\"btn-world\" title=\"Worlds\" class=\"secondary-btn\" type=\"button\"><span>Worlds</span></button>\n          <button id=\"btn-dress\" title=\"Outfits\" class=\"secondary-btn\" type=\"button\"><span>Outfits</span></button>\n        </div>\n      </div>\n    </section>\n\n    <!-- HUD -->\n    <section id=\"screen-hud\" class=\"ui-layer hidden\">\n      <div class=\"hud-top\">\n        <div class=\"hud-left\">\n          <div class=\"hud-score-card glass-panel\">\n            <div class=\"hud-metric\"><span class=\"hud-metric-label\">Coins</span><span id=\"hud-coins\" class=\"hud-metric-value\" style=\"color:#f5c451;\">0</span></div>\n            <div class=\"hud-metric\"><span class=\"hud-metric-label\">Level</span><span id=\"hud-level\" class=\"hud-metric-value\" style=\"color:#67e8f9;\">1</span></div>\n            <div class=\"hud-metric desktop-narrow-hide\"><span class=\"hud-metric-label\">Dist</span><span id=\"hud-dist\" class=\"hud-metric-value\" style=\"color:#c4b5fd;\">0m</span></div>\n          </div>\n          <div style=\"display:flex;align-items:center;gap:8px;flex-wrap:wrap;\">\n            <div id=\"hud-lives\" class=\"lives-row glass-panel\"></div>\n            <div id=\"hud-env-badge\" class=\"env-chip\" style=\"font-size:10px;padding:3px 9px;\">City Day</div>\n            <div id=\"hud-combo\" class=\"combo-pill\"><span id=\"hud-combo-val\">x2</span></div>\n          </div>\n          <div id=\"powerup-bars\" class=\"powerup-bars\"></div>\n        </div>\n        <div class=\"hud-right ui-interactive\">\n          <button id=\"btn-sound-hud\" class=\"icon-btn\" type=\"button\" title=\"Sound\"><svg class=\"snd-on\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\"><polygon points=\"11 5 6 9 2 9 2 15 6 15 11 19 11 5\"/><path d=\"M15.54 8.46a5 5 0 0 1 0 7.07\"/></svg><svg class=\"snd-off\" style=\"display:none\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\"><polygon points=\"11 5 6 9 2 9 2 15 6 15 11 19 11 5\"/><line x1=\"23\" y1=\"9\" x2=\"17\" y2=\"15\"/><line x1=\"17\" y1=\"9\" x2=\"23\" y2=\"15\"/></svg></button>\n          <button id=\"btn-fs-hud\" class=\"icon-btn\" type=\"button\" title=\"Fullscreen\"><svg class=\"fs-enter\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\"><path d=\"M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3\"/></svg><svg class=\"fs-exit\" style=\"display:none\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\"><path d=\"M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3\"/></svg></button>\n          <button id=\"btn-pause\" title=\"Pause\" class=\"icon-btn\" type=\"button\"><svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><rect x=\"6\" y=\"4\" width=\"4\" height=\"16\" rx=\"1\"/><rect x=\"14\" y=\"4\" width=\"4\" height=\"16\" rx=\"1\"/></svg></button>\n        </div>\n      </div>\n      <div id=\"touch-controls\">\n        <div class=\"touch-pad\">\n          <button id=\"t-left\" title=\"Left Lane\" class=\"touch-btn\" type=\"button\"><svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"><polyline points=\"15 18 9 12 15 6\"/></svg></button>\n          <button id=\"t-right\" title=\"Right Lane\" class=\"touch-btn\" type=\"button\"><svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"><polyline points=\"9 18 15 12 9 6\"/></svg></button>\n        </div>\n        <div class=\"touch-pad\">\n          <button id=\"t-duck\" title=\"Duck / Fast Drop\" class=\"touch-btn\" type=\"button\"><svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"><polyline points=\"6 9 12 15 18 9\"/></svg></button>\n          <button id=\"t-jump\" title=\"Jump / Double Jump\" class=\"touch-btn\" type=\"button\"><svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"><polyline points=\"18 15 12 9 6 15\"/></svg></button>\n        </div>\n      </div>\n    </section>\n\n    <!-- COUNTDOWN -->\n    <section id=\"screen-countdown\" class=\"ui-layer hidden\"><div id=\"countdown-num\">3</div></section>\n\n    <!-- WORLDS -->\n    <section id=\"screen-world\" class=\"ui-layer hidden\">\n      <div class=\"tray-header ui-interactive\">\n        <button id=\"btn-world-back\" title=\"Back\" class=\"secondary-btn\" type=\"button\" style=\"padding:10px 16px;\">Back</button>\n        <div class=\"tray-title-badge glass-panel\">Environments (7)</div>\n        <button id=\"btn-world-play\" title=\"Run\" class=\"primary-btn\" type=\"button\" style=\"padding:10px 20px;font-size:14px;\">Run</button>\n      </div>\n      <div class=\"ui-interactive\">\n        <div class=\"tray-hint\">Each world has its own unique hazards &amp; automatic themed gear!</div>\n        <div id=\"world-tray\" class=\"tray-scroll glass-strong\"></div>\n      </div>\n    </section>\n\n    <!-- WARDROBE -->\n    <section id=\"screen-dress\" class=\"ui-layer hidden\">\n      <div class=\"tray-header ui-interactive\">\n        <button id=\"btn-dress-back\" title=\"Back\" class=\"secondary-btn\" type=\"button\" style=\"padding:10px 16px;\">Back</button>\n        <div class=\"tray-title-badge glass-panel\">Wardrobe (11)</div>\n        <button id=\"btn-dress-play\" title=\"Run\" class=\"primary-btn\" type=\"button\">\u25b6 Run</button>\n      </div>\n      <div class=\"ui-interactive\">\n                <div class=\"rot-btn-row\" style=\"flex-wrap:wrap;\" id=\"wardrobe-tabs\">\n          <button data-tab=\"outfits\" class=\"rot-pill tab-active\" type=\"button\" title=\"Outfits\" style=\"border-color:#38bdf8;background:rgba(56,189,248,0.28);\">Outfits</button>\n          <button data-tab=\"shoes\" class=\"rot-pill\" type=\"button\" title=\"Shoes\">Shoes</button>\n          <button data-tab=\"gloves\" class=\"rot-pill\" type=\"button\" title=\"Gloves\">Gloves</button>\n          <button data-tab=\"glasses\" class=\"rot-pill\" type=\"button\" title=\"Glasses\">Glasses</button>\n          <button id=\"btn-auto-outfit\" class=\"rot-pill\" type=\"button\" title=\"Auto\">Auto: OFF</button>\n        </div>\n        <div class=\"rot-btn-row\" style=\"flex-wrap:wrap;\">\n          <button id=\"btn-rot-left\" title=\"Left\" class=\"rot-pill\" type=\"button\">\u27f2 Left</button>\n          <button id=\"btn-rot-auto\" class=\"rot-pill\" type=\"button\" title=\"Auto Spin: ON\">Auto Spin: ON</button>\n          <button id=\"btn-rot-right\" title=\"Right\" class=\"rot-pill\" type=\"button\">Right \u27f3</button>\n        </div>\n        <div class=\"tray-hint\">Drag anywhere on Honey or use buttons above to inspect 360\u00b0</div>\n        <div id=\"dress-tray\" class=\"tray-scroll glass-strong\"></div>\n      </div>\n    </section>\n\n    <!-- PAUSE -->\n    <section id=\"screen-pause\" class=\"ui-layer modal-backdrop hidden ui-interactive\">\n      <div class=\"modal-card glass-strong\">\n        <h2 class=\"modal-title\">Paused</h2>\n        <div class=\"modal-btn-col\">\n          <button id=\"btn-resume\" title=\"Resume\" class=\"primary-btn\" type=\"button\" style=\"width:100%;\">Resume</button>\n          <div class=\"modal-btn-row\"><button id=\"btn-pause-restart\" title=\"Restart\" class=\"secondary-btn\" type=\"button\">Restart</button><button id=\"btn-pause-dress\" title=\"Outfits\" class=\"secondary-btn\" type=\"button\">Outfits</button></div>\n          <div class=\"modal-btn-row\"><button id=\"btn-pause-world\" title=\"Worlds\" class=\"secondary-btn\" type=\"button\">Worlds</button><button id=\"btn-pause-home\" title=\"Home\" class=\"secondary-btn\" type=\"button\">Home</button></div><button id=\"btn-pause-exit\" title=\"Exit\" class=\"secondary-btn\" type=\"button\" style=\"width:100%;\">Exit</button>\n        </div>\n      </div>\n    </section>\n\n    <!-- GAME OVER -->\n    <section id=\"screen-gameover\" class=\"ui-layer modal-backdrop hidden ui-interactive\">\n      <div class=\"modal-card glass-strong\">\n        <div id=\"new-best-badge\" class=\"new-best-badge\" style=\"display:none;\">New Best Coins</div>\n        <h2 class=\"modal-title\">Run Complete</h2>\n        <div class=\"stats-grid\">\n          <div class=\"stat-tile\"><div class=\"stat-label\">Coins</div><div id=\"go-coins\" class=\"stat-value\" style=\"color:#f5c451;\">0</div></div>\n          <div class=\"stat-tile\"><div class=\"stat-label\">Best Coins</div><div id=\"go-best\" class=\"stat-value\" style=\"color:#c4b5fd;\">0</div></div>\n          <div class=\"stat-tile\"><div class=\"stat-label\">Level</div><div id=\"go-level\" class=\"stat-value\" style=\"color:#67e8f9;\">1</div></div>\n          <div class=\"stat-tile\"><div class=\"stat-label\">Distance</div><div id=\"go-dist\" class=\"stat-value\">0m</div></div>\n        </div>\n        <div class=\"modal-btn-col\">\n          <button id=\"btn-restart\" title=\"Play Again\" class=\"primary-btn\" type=\"button\" style=\"width:100%;\">Play Again</button>\n          <div class=\"modal-btn-row\"><button id=\"btn-go-dress\" title=\"Outfits\" class=\"secondary-btn\" type=\"button\">Outfits</button><button id=\"btn-go-home\" title=\"Home\" class=\"secondary-btn\" type=\"button\">Home</button></div><button id=\"btn-go-exit\" title=\"Exit\" class=\"secondary-btn\" type=\"button\" style=\"width:100%;\">Exit</button>\n        </div>\n      </div>\n    </section>\n\n    <!-- MANUAL -->\n    <section id=\"screen-manual\" class=\"ui-layer modal-backdrop hidden ui-interactive\">\n      <div class=\"modal-card glass-strong\" style=\"max-width:480px;\">\n        <h2 class=\"modal-title\" style=\"font-size:1.55rem;\">Keyboard Shortcuts</h2>\n        <div class=\"kb-grid\">\n          <div class=\"kb-card\"><span class=\"kb-card-title\">Jump / Double Jump</span><div class=\"kb-keys\"><kbd>Space</kbd><kbd>W</kbd><kbd>\u2191</kbd></div></div>\n          <div class=\"kb-card\"><span class=\"kb-card-title\">Duck / Fast Drop</span><div class=\"kb-keys\"><kbd>S</kbd><kbd>\u2193</kbd></div></div>\n          <div class=\"kb-card\"><span class=\"kb-card-title\">Left Lane</span><div class=\"kb-keys\"><kbd>A</kbd><kbd>\u2190</kbd></div></div>\n          <div class=\"kb-card\"><span class=\"kb-card-title\">Right Lane</span><div class=\"kb-keys\"><kbd>D</kbd><kbd>\u2192</kbd></div></div>\n          <div class=\"kb-card\"><span class=\"kb-card-title\">Pause</span><div class=\"kb-keys\"><kbd>P</kbd></div></div><div class=\"kb-card\"><span class=\"kb-card-title\">Exit</span><div class=\"kb-keys\"><kbd>Esc</kbd></div></div><div class=\"kb-card\"><span class=\"kb-card-title\">Start / Resume</span><div class=\"kb-keys\"><kbd>Enter</kbd></div></div>\n          <div class=\"kb-card\"><span class=\"kb-card-title\">Sound</span><div class=\"kb-keys\"><kbd>M</kbd></div></div><div class=\"kb-card\"><span class=\"kb-card-title\">Fullscreen</span><div class=\"kb-keys\"><kbd>F</kbd></div></div>\n        </div>\n        <button id=\"btn-manual-close\" title=\"Launch\" class=\"primary-btn\" type=\"button\" style=\"width:100%;padding:12px 24px;font-size:15px;\">Launch</button>\n      </div>\n    </section>\n\n    <!-- COIN LOGO -->\n    <section id=\"screen-logo\" class=\"ui-layer modal-backdrop hidden ui-interactive\">\n      <div class=\"modal-card glass-strong\" style=\"max-width:420px;\">\n        <h2 class=\"modal-title\" style=\"font-size:1.45rem;\">Coin Logo Setup</h2>\n        <canvas id=\"coin-logo-preview\" width=\"256\" height=\"256\"></canvas>\n        <div class=\"crop-controls\">\n          <label class=\"secondary-btn\" style=\"width:100%;padding:9px 14px;font-size:13px;cursor:pointer;\"><span>Upload Logo Image</span><input id=\"logo-file-input\" type=\"file\" accept=\"image/*\" style=\"display:none;\" /></label>\n          <div class=\"crop-row\"><span>Zoom</span><input id=\"crop-zoom\" type=\"range\" min=\"0.6\" max=\"2.6\" step=\"0.02\" value=\"1\" /></div>\n          <div class=\"crop-row\"><span>Offset X</span><input id=\"crop-x\" type=\"range\" min=\"-0.5\" max=\"0.5\" step=\"0.01\" value=\"0\" /></div>\n          <div class=\"crop-row\"><span>Offset Y</span><input id=\"crop-y\" type=\"range\" min=\"-0.5\" max=\"0.5\" step=\"0.01\" value=\"0\" /></div>\n        </div>\n        <div class=\"modal-btn-row\"><button id=\"btn-logo-reset\" title=\"Reset Default\" class=\"secondary-btn\" type=\"button\">Reset Default</button><button id=\"btn-logo-save\" title=\"Apply\" class=\"primary-btn\" type=\"button\" style=\"padding:11px 18px;font-size:14px;\">Apply</button></div>\n      </div>\n    </section>\n\n    <div id=\"toast\" class=\"glass-strong\"></div>\n  </div>\n\n  "; document.body.appendChild(holder.firstElementChild);
  // site logo + admin crop for coin (exact portion admin set)
  try{var cfg=(typeof heLiveConfig!=='undefined'&&heLiveConfig)||{};var crop=(typeof normalizeHeLogoCrop==='function')?normalizeHeLogoCrop(cfg.logoCrop):{zoom:1.5,x:50,y:50};
  var url=cfg.logoUrl||''; if(!url){var di=document.querySelector('.custom-logo-placeholder img'); if(di)url=di.src;}
  window.__heGameLogo={url:url,crop:crop};}catch(e){window.__heGameLogo={url:'',crop:{zoom:1.5,x:50,y:50}};}
  var _heRunLogo335=document.getElementById('heRunLogo335'); var _heCustomLogo336=''; try{_heCustomLogo336=(window.heLiveConfig&&heLiveConfig.customTitles&&heLiveConfig.customTitles.gameLogo)||'';}catch(e){} if(_heRunLogo335&&_heCustomLogo336)_heRunLogo335.src=_heCustomLogo336; else if(_heRunLogo335)_heRunLogo335.src='data:image/webp;base64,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';
  /* v3.35: right-click + long-press disabled everywhere inside the game (no site cover menu, no toast) */
  var _heRoot335=document.getElementById('star-run-root');
  var _heInApp335=/HoneyEntertainmentApp/.test(navigator.userAgent)||!!window.HoneyApp;
  if(_heRoot335&&_heInApp335)_heRoot335.classList.add('he-in-app335'); /* v3.35 app: no fullscreen button; browser keeps it */
  if(_heRoot335){['contextmenu','selectstart','dragstart'].forEach(function(ev){_heRoot335.addEventListener(ev,function(e){e.preventDefault();e.stopPropagation();},true);});}
  function start(){ (function () {
      'use strict';

      const STORAGE_KEY = 'he_star_run_v330';
      const GLOVE_STYLES = [
        { id:'none', name:'None', tag:'Bare', color:null, grad:'linear-gradient(135deg,#334155,#0f172a)' },
        { id:'cyan', name:'Cyber Cyan', tag:'Fitted', color:0x0284c7, grad:'linear-gradient(135deg,#38bdf8,#0369a1)' },
        { id:'crimson', name:'Crimson Pro', tag:'Sport', color:0xbe123c, grad:'linear-gradient(135deg,#fb7185,#9f1239)' },
        { id:'snow', name:'Snow Mitts', tag:'Winter', color:0xf8fafc, grad:'linear-gradient(135deg,#f8fafc,#94a3b8)' },
        { id:'gold', name:'Royal Gold', tag:'VIP', color:0xd97706, grad:'linear-gradient(135deg,#fde047,#b45309)' }
      ];
      const SHOE_STYLES = [
        { id:'none', name:'None', tag:'Bare', color:null, grad:'linear-gradient(135deg,#334155,#0f172a)' },
        { id:'sky', name:'Sky Runners', tag:'Sport', color:0x0ea5e9, grad:'linear-gradient(135deg,#38bdf8,#0284c7)' },
        { id:'neon', name:'Neon Boots', tag:'Cyber', color:0x8b5cf6, grad:'linear-gradient(135deg,#a78bfa,#6d28d9)' },
        { id:'red', name:'Classic Red', tag:'Hero', color:0xc41c24, grad:'linear-gradient(135deg,#f43f5e,#9f1239)' },
        { id:'snow', name:'Snow Boots', tag:'Winter', color:0xe0f2fe, grad:'linear-gradient(135deg,#e0f2fe,#64748b)' }
      ];
      const GLASS_STYLES = [
        { id:'none', name:'None', tag:'Clear', color:null, grad:'linear-gradient(135deg,#334155,#0f172a)' },
        { id:'star', name:'Star Blue', tag:'Star', color:0x38bdf8, grad:'linear-gradient(135deg,#67e8f9,#0284c7)' },
        { id:'violet', name:'Violet Shade', tag:'Cool', color:0xa855f7, grad:'linear-gradient(135deg,#c084fc,#6b21a8)' },
        { id:'rose', name:'Rose Tint', tag:'Pop', color:0xf43f5e, grad:'linear-gradient(135deg,#fda4af,#be123c)' }
      ];
      const defaultSave = { bestCoins:0, bestScore:0, lang:'EN', outfit:'classic', glove:'none', shoe:'none', glass:'none', worldMode:'seasonal', soundOn:true, autoOutfit:false, logoCrop:{zoom:1,ox:0,oy:0} };
      function loadSave(){try{const r=localStorage.getItem(STORAGE_KEY);return r?Object.assign({},defaultSave,JSON.parse(r)):Object.assign({},defaultSave);}catch(e){return Object.assign({},defaultSave);}}
      const saveData = loadSave();
      function persistSave(){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(saveData));}catch(e){}}

      const rootEl = document.getElementById('star-run-root');
      const wrapEl = document.getElementById('game-canvas-wrap');
      const isTouchDevice = window.matchMedia && window.matchMedia('(hover: none) and (pointer: coarse)').matches;

      const HE_I18N={EN:{"Run": "Run", "✕ Exit": "✕ Exit", "Exit": "Exit", "Home": "Home", "Best": "Best", "Play Now": "Play Now", "Play": "Play", "Worlds": "Worlds", "Outfits": "Outfits", "Coins": "Coins", "Level": "Level", "Dist": "Dist", "Distance": "Distance", "Environments (7)": "Environments (7)", "Each world has its own unique hazards & automatic themed gear!": "Each world has its own unique hazards & automatic themed gear!", "Back": "Back", "▶ Run": "▶ Run", "Wardrobe (11)": "Wardrobe (11)", "⟲ Left": "⟲ Left", "Right ⟳": "Right ⟳", "Left": "Left", "Right": "Right", "Auto Spin: ON": "Auto Spin: ON", "Auto Spin: OFF": "Auto Spin: OFF", "Auto": "Auto", "Auto: ON": "Auto: ON", "Auto: OFF": "Auto: OFF", "World Auto-Gear: ON": "World Auto-Gear: ON", "World Auto-Gear: OFF": "World Auto-Gear: OFF", "Shoes": "Shoes", "Gloves": "Gloves", "Glasses": "Glasses", "Drag anywhere on Honey or use buttons above to inspect 360°": "Drag anywhere on Honey or use buttons above to inspect 360°", "Paused": "Paused", "Resume": "Resume", "Restart": "Restart", "Run Complete": "Run Complete", "New Best Coins": "New Best Coins", "Best Coins": "Best Coins", "Play Again": "Play Again", "Keyboard Shortcuts": "Keyboard Shortcuts", "Jump / Double Jump": "Jump / Double Jump", "Duck / Fast Drop": "Duck / Fast Drop", "Left Lane": "Left Lane", "Right Lane": "Right Lane", "Pause": "Pause", "Start / Resume": "Start / Resume", "Sound": "Sound", "Fullscreen": "Fullscreen", "Exit Fullscreen": "Exit Fullscreen", "Launch": "Launch", "Controls": "Controls", "Language / ভাষা": "Language / ভাষা", "Coin Logo Setup": "Coin Logo Setup", "Upload Logo Image": "Upload Logo Image", "Zoom": "Zoom", "Offset X": "Offset X", "Offset Y": "Offset Y", "Reset Default": "Reset Default", "Apply": "Apply", "GO!": "GO!", "Equipped": "Equipped", "Selected": "Selected", "Seasonal": "Seasonal", "Solar System": "Solar System", "City Day": "City Day", "City Night": "City Night", "Village Day": "Village Day", "Village Night": "Village Night", "Snow Alpine": "Snow Alpine", "Auto Cycle": "Auto Cycle", "Auto Visor": "Auto Visor", "Traffic": "Traffic", "Night Cars": "Night Cars", "Farm+Rail": "Farm+Rail", "Lanterns": "Lanterns", "Auto Scarf": "Auto Scarf", "Classic": "Classic", "Default": "Default", "Royal Jacket": "Royal Jacket", "Fitted": "Fitted", "Super Cape": "Super Cape", "Flowing": "Flowing", "Winter Scarf": "Winter Scarf", "Snow Auto": "Snow Auto", "Star Hoodie": "Star Hoodie", "Sporty": "Sporty", "Cyber Vest": "Cyber Vest", "Sci-Fi": "Sci-Fi", "Party Hat": "Party Hat", "Festive": "Festive", "Star Glasses": "Star Glasses", "Sleek": "Sleek", "Royal Crown": "Royal Crown", "Crown": "Crown", "Astral Hat": "Astral Hat", "Mystic": "Mystic", "Space Visor": "Space Visor", "Solar Auto": "Solar Auto", "None": "None", "Bare": "Bare", "Clear": "Clear", "Cyber Cyan": "Cyber Cyan", "Crimson Pro": "Crimson Pro", "Sport": "Sport", "Snow Mitts": "Snow Mitts", "Winter": "Winter", "Royal Gold": "Royal Gold", "VIP": "VIP", "Sky Runners": "Sky Runners", "Neon Boots": "Neon Boots", "Cyber": "Cyber", "Classic Red": "Classic Red", "Hero": "Hero", "Snow Boots": "Snow Boots", "Star Blue": "Star Blue", "Star": "Star", "Violet Shade": "Violet Shade", "Cool": "Cool", "Rose Tint": "Rose Tint", "Pop": "Pop", "Extra Life": "Extra Life", "Shield": "Shield", "Magnet": "Magnet", "Hover Skate": "Hover Skate", "Rocket Fly": "Rocket Fly", "2x Coins": "2x Coins", "Slow Curse!": "Slow Curse!", "Skate Saved You!": "Skate Saved You!", "Shield Saved!": "Shield Saved!", "Logo loaded": "Logo loaded", "Default logo restored": "Default logo restored", "Logo applied": "Logo applied"},BN:{"Run": "Run", "✕ Exit": "✕ বের হোন", "Exit": "বের হোন", "Home": "হোম", "Best": "সেরা", "Play Now": "এখনই খেলুন", "Play": "খেলুন", "Worlds": "ওয়ার্ল্ড", "Outfits": "পোশাক", "Coins": "কয়েন", "Level": "লেভেল", "Dist": "দূরত্ব", "Distance": "দূরত্ব", "Environments (7)": "পরিবেশ (৭)", "Each world has its own unique hazards & automatic themed gear!": "প্রতিটি ওয়ার্ল্ডের নিজস্ব বিপদ আর অটো পোশাক আছে!", "Back": "ফিরে যান", "▶ Run": "▶ দৌড়ান", "Wardrobe (11)": "পোশাক (১১)", "⟲ Left": "⟲ বামে", "Right ⟳": "ডানে ⟳", "Left": "বামে", "Right": "ডানে", "Auto Spin: ON": "অটো ঘূর্ণন: চালু", "Auto Spin: OFF": "অটো ঘূর্ণন: বন্ধ", "Auto": "অটো", "Auto: ON": "অটো: চালু", "Auto: OFF": "অটো: বন্ধ", "World Auto-Gear: ON": "ওয়ার্ল্ড অটো পোশাক: চালু", "World Auto-Gear: OFF": "ওয়ার্ল্ড অটো পোশাক: বন্ধ", "Shoes": "জুতা", "Gloves": "গ্লাভস", "Glasses": "চশমা", "Drag anywhere on Honey or use buttons above to inspect 360°": "Honey-কে টেনে বা উপরের বাটনে ৩৬০° ঘুরিয়ে দেখুন", "Paused": "বিরতি", "Resume": "চালিয়ে যান", "Restart": "আবার শুরু", "Run Complete": "দৌড় শেষ", "New Best Coins": "নতুন সেরা স্কোর", "Best Coins": "সেরা কয়েন", "Play Again": "আবার খেলুন", "Keyboard Shortcuts": "কীবোর্ড শর্টকাট", "Jump / Double Jump": "লাফ / দ্বিগুণ লাফ", "Duck / Fast Drop": "নিচু হওয়া / দ্রুত নামা", "Left Lane": "বাম লেন", "Right Lane": "ডান লেন", "Pause": "বিরতি", "Start / Resume": "শুরু / চালিয়ে যান", "Sound": "সাউন্ড", "Fullscreen": "ফুল স্ক্রিন", "Exit Fullscreen": "ফুল স্ক্রিন বন্ধ", "Launch": "শুরু করুন", "Controls": "কন্ট্রোল", "Language / ভাষা": "Language / ভাষা", "Coin Logo Setup": "কয়েন লোগো সেটআপ", "Upload Logo Image": "লোগো ছবি আপলোড করুন", "Zoom": "জুম", "Offset X": "ডানে-বামে", "Offset Y": "উপরে-নিচে", "Reset Default": "ডিফল্টে ফেরান", "Apply": "বসান", "GO!": "শুরু!", "Equipped": "পরা আছে", "Selected": "বেছে নেওয়া", "Seasonal": "ঋতুচক্র", "Solar System": "সৌরজগৎ", "City Day": "দিনের শহর", "City Night": "রাতের শহর", "Village Day": "দিনের গ্রাম", "Village Night": "রাতের গ্রাম", "Snow Alpine": "বরফের পাহাড়", "Auto Cycle": "অটো চক্র", "Auto Visor": "অটো ভাইজর", "Traffic": "যানবাহন", "Night Cars": "রাতের গাড়ি", "Farm+Rail": "খামার+রেল", "Lanterns": "লণ্ঠন", "Auto Scarf": "অটো স্কার্ফ", "Classic": "ক্লাসিক", "Default": "ডিফল্ট", "Royal Jacket": "রাজকীয় জ্যাকেট", "Fitted": "ফিটেড", "Super Cape": "সুপার কেপ", "Flowing": "উড়ন্ত", "Winter Scarf": "শীতের স্কার্ফ", "Snow Auto": "বরফে অটো", "Star Hoodie": "স্টার হুডি", "Sporty": "স্পোর্টি", "Cyber Vest": "সাইবার ভেস্ট", "Sci-Fi": "সাই-ফাই", "Party Hat": "পার্টি টুপি", "Festive": "উৎসবের", "Star Glasses": "স্টার চশমা", "Sleek": "ঝকঝকে", "Royal Crown": "রাজমুকুট", "Crown": "মুকুট", "Astral Hat": "জাদুর টুপি", "Mystic": "রহস্যময়", "Space Visor": "মহাকাশ ভাইজর", "Solar Auto": "সৌরজগতে অটো", "None": "কিছু না", "Bare": "খালি", "Clear": "পরিষ্কার", "Cyber Cyan": "সাইবার সায়ান", "Crimson Pro": "ক্রিমসন প্রো", "Sport": "স্পোর্ট", "Snow Mitts": "বরফের গ্লাভস", "Winter": "শীত", "Royal Gold": "রাজকীয় সোনালি", "VIP": "ভিআইপি", "Sky Runners": "স্কাই রানার্স", "Neon Boots": "নিয়ন বুট", "Cyber": "সাইবার", "Classic Red": "ক্লাসিক লাল", "Hero": "হিরো", "Snow Boots": "বরফের বুট", "Star Blue": "স্টার নীল", "Star": "স্টার", "Violet Shade": "বেগুনি শেড", "Cool": "কুল", "Rose Tint": "গোলাপি আভা", "Pop": "পপ", "Extra Life": "বাড়তি জীবন", "Shield": "ঢাল", "Magnet": "চুম্বক", "Hover Skate": "হোভার স্কেট", "Rocket Fly": "রকেট উড়ান", "2x Coins": "দ্বিগুণ কয়েন", "Slow Curse!": "ধীর অভিশাপ!", "Skate Saved You!": "স্কেট বাঁচিয়ে দিল!", "Shield Saved!": "ঢাল বাঁচিয়ে দিল!", "Logo loaded": "লোগো বসেছে", "Default logo restored": "ডিফল্ট লোগো ফিরেছে", "Logo applied": "লোগো বসানো হয়েছে"}};
      function tr(t){return (saveData.lang==='BN'&&HE_I18N.BN[t])?HE_I18N.BN[t]:t;}
      let toastTimer=null;
      function showToast(m){const e=document.getElementById('toast');e.textContent=tr(m);e.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>e.classList.remove('show'),1800);}
      function showPopup(m,c){const e=document.getElementById('hud-popup');e.textContent=tr(m);e.style.color=c||'#67e8f9';e.classList.remove('show');void e.offsetWidth;e.classList.add('show');clearTimeout(window.__srPop);window.__srPop=setTimeout(()=>e.classList.remove('show'),900);}
      function makeTex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.encoding=THREE.LinearEncoding;return t;}

      // Audio
      const AudioEngine = {
        ctx:null, master:null, musicGain:null, sfxGain:null, enabled:saveData.soundOn!==false, unlocked:false, musicTimer:null, stepIdx:0,
        init(){if(this.ctx)return;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;this.ctx=new AC();this.master=this.ctx.createGain();this.master.gain.value=this.enabled?0.8:0;const lp=this.ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=8500;lp.Q.value=0.4;const comp=this.ctx.createDynamicsCompressor();comp.threshold.value=-16;comp.knee.value=24;comp.ratio.value=8;comp.attack.value=0.004;comp.release.value=0.18;const lim=this.ctx.createDynamicsCompressor();lim.threshold.value=-2.5;lim.knee.value=0;lim.ratio.value=20;lim.attack.value=0.001;lim.release.value=0.08;this.master.connect(lp);lp.connect(comp);comp.connect(lim);lim.connect(this.ctx.destination);this.musicGain=this.ctx.createGain();this.musicGain.gain.value=0.5;this.musicGain.connect(this.master);this.sfxGain=this.ctx.createGain();this.sfxGain.gain.value=0.45;this.sfxGain.connect(this.master);},
        unlock(){this.init();if(!this.ctx)return;if(this.ctx.state==='suspended')this.ctx.resume().catch(()=>{});if(!this.unlocked){this.unlocked=true;this.startMusic();}},
        setEnabled(on){this.enabled=!!on;saveData.soundOn=this.enabled;persistSave();if(this.master&&this.ctx)this.master.gain.setTargetAtTime(this.enabled?0.8:0,this.ctx.currentTime,0.04);syncSoundIcons();},
        toggle(){this.unlock();this.setEnabled(!this.enabled);if(this.enabled)this.playButton();},
        tone(f,d,t='sine',v=0.22,s=null,dest=null){if(!this.ctx||!this.enabled)return;const n=this.ctx.currentTime,o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type=t;o.frequency.setValueAtTime(f,n);if(s)o.frequency.exponentialRampToValueAtTime(Math.max(40,s),n+d);g.gain.setValueAtTime(0.0001,n);g.gain.exponentialRampToValueAtTime(Math.max(0.0002,v),n+0.02);g.gain.exponentialRampToValueAtTime(0.0001,n+d);o.connect(g);g.connect(dest||this.sfxGain);o.start(n);o.stop(n+d+0.03);},
        vocal(sHz,eHz,f1s,f1e,f2s,f2e,d,v=0.20){if(!this.ctx||!this.enabled)return;const n=this.ctx.currentTime,src=this.ctx.createOscillator();src.type='sawtooth';src.frequency.setValueAtTime(sHz,n);src.frequency.exponentialRampToValueAtTime(Math.max(90,eHz),n+d);const f1=this.ctx.createBiquadFilter();f1.type='bandpass';f1.Q.value=3.5;f1.frequency.setValueAtTime(f1s,n);f1.frequency.exponentialRampToValueAtTime(f1e,n+d);const f2=this.ctx.createBiquadFilter();f2.type='bandpass';f2.Q.value=4;f2.frequency.setValueAtTime(f2s,n);f2.frequency.exponentialRampToValueAtTime(f2e,n+d);const g=this.ctx.createGain();g.gain.setValueAtTime(0.0001,n);g.gain.exponentialRampToValueAtTime(v*0.55,n+0.035);g.gain.exponentialRampToValueAtTime(0.0001,n+d);src.connect(f1);src.connect(f2);f1.connect(g);f2.connect(g);g.connect(this.sfxGain);src.start(n);src.stop(n+d+0.04);},
        playPain(k){if(k==='car'||k==='truck'||k==='bus'){this.vocal(460,160,820,320,1450,620,0.38,0.34);this.tone(110,0.22,'triangle',0.14,42);}else if(k==='log'||k==='hay'){this.vocal(380,190,740,360,1220,720,0.32,0.4);}else if(k==='skate_break'){this.vocal(440,260,620,350,1450,720,0.28,0.3);}else{this.vocal(540,240,860,360,1620,720,0.34,0.4);}},
        startMusic(){if(this.musicTimer)return;const notes=[261.63,329.63,392,493.88,392,329.63,493.88,523.25,220,261.63,329.63,392,329.63,261.63,392,440,174.61,220,261.63,329.63,261.63,220,329.63,392,196,246.94,293.66,392,329.63,293.66,246.94,329.63];const bass=[130.81,110,87.31,98];this.musicTimer=setInterval(()=>{if(!this.ctx||!this.enabled||this.ctx.state!=='running')return;const i=this.stepIdx%notes.length,vol=gameState==='playing'?0.14:0.09;this.tone(notes[i],0.42,'triangle',vol,null,this.musicGain);if(i%8===0)this.tone(bass[(i/8)|0],1.4,'sine',vol*0.8,null,this.musicGain);this.stepIdx++;},240);},
        playButton(){this.tone(540,0.075,'triangle',0.16,740);}, playLane(){this.tone(360,0.06,'sine',0.12,490);},
        playJump(){this.tone(260,0.16,'triangle',0.2,560);this.vocal(330,520,620,740,1100,1380,0.12,0.16);},
        playDoubleJump(){this.tone(440,0.14,'triangle',0.22,860);this.vocal(450,710,760,880,1350,1800,0.14,0.18);},
        playDuck(){this.tone(280,0.11,'sine',0.16,140);},
        playCoin(c=1){const b=760+Math.min(c,14)*28;this.tone(b,0.1,'sine',0.22,b*1.18);setTimeout(()=>this.tone(b*1.5,0.12,'triangle',0.14),38);},
        playPowerUp(){[523.25,659.25,783.99,1046.5].forEach((n,i)=>setTimeout(()=>this.tone(n,0.19,'triangle',0.2),i*52));},
        playSlowTrap(){this.vocal(340,150,420,260,800,540,0.34,0.28);},
        playShieldBreak(){this.tone(640,0.18,'triangle',0.1,180);},
        playNearMiss(){this.tone(720,0.09,'sine',0.11,980);},
        playCountdown(go){this.tone(go?880:520,go?0.24:0.11,'triangle',0.2);},
        playEquip(){this.tone(587.33,0.11,'triangle',0.18);setTimeout(()=>this.tone(880,0.16,'sine',0.18),60);},
        playLevelUp(){[440,554.37,659.25,880].forEach((n,i)=>setTimeout(()=>this.tone(n,0.22,'triangle',0.16),i*65));},
        playGameOver(){[392,349.23,293.66,220].forEach((n,i)=>setTimeout(()=>this.tone(n,0.28,'triangle',0.18),i*115));}
      };
      function syncSoundIcons(){document.querySelectorAll('.snd-on').forEach(e=>e.style.display=AudioEngine.enabled?'':'none');document.querySelectorAll('.snd-off').forEach(e=>e.style.display=AudioEngine.enabled?'none':'');}
      syncSoundIcons();

      // ============================================================
      // SCENE & 7 DISTINCT REALISTIC ENVIRONMENTS
      // ============================================================
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(48, window.innerWidth/window.innerHeight, 0.1, 280);
      const hePR=[Math.min(window.devicePixelRatio||1,2),1.25,1,0.8];
      let heQuality=isTouchDevice?1:0; const heQualityBase=heQuality;
      const renderer = new THREE.WebGLRenderer({ antialias:!isTouchDevice, stencil:false, powerPreference:'high-performance' });
      renderer.setPixelRatio(hePR[heQuality]);
      renderer.setSize(wrapEl.clientWidth||window.innerWidth, wrapEl.clientHeight||window.innerHeight);
      renderer.outputEncoding = THREE.LinearEncoding;
      wrapEl.appendChild(renderer.domElement);

      const _geoC={},_matC={};
      function CG(k,f){return _geoC[k]||(_geoC[k]=f());}
      function CM(k,f){return _matC[k]||(_matC[k]=f());}
      const hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0x312e81, 0.90); scene.add(hemiLight);
      const keyLight = new THREE.DirectionalLight(0xffffff, 0.78); keyLight.position.set(12,24,16); scene.add(keyLight);
      const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.45); rimLight.position.set(-12,10,-14); scene.add(rimLight);

      const ENVIRONMENTS = [
        { id:'city_day', name:'City Day', tag:'Traffic', grad:'linear-gradient(135deg,#38bdf8,#0284c7)', icon:'<rect x="4" y="8" width="6" height="13" stroke="#fff" stroke-width="2" fill="none"/><rect x="12" y="4" width="8" height="17" stroke="#fff" stroke-width="2" fill="none"/>' },
        { id:'city_night', name:'City Night', tag:'Night Cars', grad:'linear-gradient(135deg,#1e1b4b,#0284c7)', icon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" stroke="#67e8f9" stroke-width="2" fill="none"/>' },
        { id:'seasonal', name:'Seasonal', tag:'Auto Cycle', grad:'linear-gradient(135deg,#0ea5e9,#8b5cf6,#14b8a6)', icon:'<circle cx="12" cy="12" r="5" stroke="#fff" stroke-width="2" fill="none"/>' },
        { id:'solar', name:'Solar System', tag:'Auto Visor', grad:'linear-gradient(135deg,#0f172a,#4338ca)', icon:'<circle cx="12" cy="12" r="5" stroke="#67e8f9" stroke-width="2" fill="none"/><ellipse cx="12" cy="12" rx="10" ry="3.5" transform="rotate(-18 12 12)" stroke="#c4b5fd" stroke-width="1.8" fill="none"/>' },
        { id:'village_day', name:'Village Day', tag:'Farm+Rail', grad:'linear-gradient(135deg,#15803d,#65a30d)', icon:'<path d="M3 12l9-7 9 7v8H3v-8z" stroke="#bbf7d0" stroke-width="2" fill="none"/>' },
        { id:'village_night', name:'Village Night', tag:'Lanterns', grad:'linear-gradient(135deg,#064e3b,#1e1b4b)', icon:'<path d="M3 12l9-7 9 7v8H3v-8z" stroke="#fde68a" stroke-width="2" fill="none"/>' },
        { id:'snow', name:'Snow Alpine', tag:'Auto Scarf', grad:'linear-gradient(135deg,#bae6fd,#0284c7)', icon:'<path d="M12 2v20M2 12h20" stroke="#f0f9ff" stroke-width="2"/>' }
      ];
      const SEASONAL_ORDER = ['city_day','city_night','village_day','village_night','snow','solar'];
      let activeEnvId = saveData.worldMode === 'seasonal' ? 'city_day' : saveData.worldMode;
      let seasonalIdx = 0;

      const skyMat = new THREE.MeshBasicMaterial({ side:THREE.BackSide, fog:false });
      const heSky=new THREE.Mesh(new THREE.SphereGeometry(205,24,16), skyMat); heSky.matrixAutoUpdate=false; scene.add(heSky);
      function makeSky(stops, stars=false, sun=null){return makeTex(512,512,ctx=>{const g=ctx.createLinearGradient(0,0,0,512);stops.forEach(([p,c])=>g.addColorStop(p,c));ctx.fillStyle=g;ctx.fillRect(0,0,512,512);if(stars){for(let i=0;i<320;i++){ctx.fillStyle=i%5===0?'#bae6fd':'#fff';ctx.globalAlpha=0.35+Math.random()*0.65;ctx.beginPath();ctx.arc(Math.random()*512,Math.random()*340,Math.random()*1.45+0.35,0,Math.PI*2);ctx.fill();}ctx.globalAlpha=1;}if(sun){const sg=ctx.createRadialGradient(sun.x,sun.y,12,sun.x,sun.y,130);sg.addColorStop(0,sun.c1);sg.addColorStop(0.35,sun.c2);sg.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=sg;ctx.fillRect(0,0,512,512);}});}
      const skyTextures = {
        solar: makeSky([[0,'#020410'],[0.42,'#0d1033'],[0.72,'#1e1b4b'],[1,'#090b22']], true),
        city_day: makeSky([[0,'#1d4ed8'],[0.35,'#38bdf8'],[0.68,'#bae6fd'],[1,'#e0f2fe']], false, {x:260,y:200,c1:'rgba(255,255,255,0.92)',c2:'rgba(186,230,253,0.4)'}),
        city_night: makeSky([[0,'#030617'],[0.42,'#0e173a'],[0.72,'#1d3166'],[1,'#0a0f26']], true),
        village_day: makeSky([[0,'#0284c7'],[0.4,'#38bdf8'],[0.68,'#a7f3d0'],[1,'#ecfdf5']], false, {x:320,y:210,c1:'rgba(255,255,255,0.9)',c2:'rgba(167,243,208,0.35)'}),
        village_night: makeSky([[0,'#021210'],[0.42,'#062e29'],[0.72,'#0f3d42'],[1,'#071b24']], true),
        snow: makeSky([[0,'#0f3b5c'],[0.38,'#38bdf8'],[0.68,'#cffafe'],[1,'#f8fafc']], false, {x:220,y:190,c1:'rgba(255,255,255,0.92)',c2:'rgba(207,250,254,0.42)'})
      };

      // Weather Particles
      const pCount = isTouchDevice ? 90 : 250;
      const pArr = new Float32Array(pCount*3);
      for(let i=0;i<pCount;i++){pArr[i*3]=(Math.random()-0.5)*42;pArr[i*3+1]=0.5+Math.random()*18;pArr[i*3+2]=-Math.random()*95+14;}
      const weatherGeo = new THREE.BufferGeometry(); weatherGeo.setAttribute('position', new THREE.BufferAttribute(pArr,3));
      const weatherMat = new THREE.PointsMaterial({ color:0xa5f3fc, size:0.26, transparent:true, opacity:0.9 });
      const weatherPoints = new THREE.Points(weatherGeo, weatherMat); scene.add(weatherPoints);

      // Spinning Planets (Solar System)
      const planetGroup = new THREE.Group(); scene.add(planetGroup);
      function makePlanetTexture(b,s,sp){return makeTex(512,256,ctx=>{ctx.fillStyle=b;ctx.fillRect(0,0,512,256);for(let y=0;y<256;y+=16){ctx.fillStyle=s;ctx.globalAlpha=0.3;ctx.beginPath();ctx.moveTo(0,y);for(let x=0;x<=512;x+=32)ctx.lineTo(x,y+Math.sin(x*0.04+y)*6);ctx.lineTo(512,y+12);ctx.lineTo(0,y+12);ctx.closePath();ctx.fill();}ctx.globalAlpha=0.85;for(let i=0;i<14;i++){ctx.fillStyle=sp;ctx.beginPath();ctx.ellipse(Math.random()*512,30+Math.random()*196,12+Math.random()*28,7+Math.random()*12,0,0,Math.PI*2);ctx.fill();}ctx.globalAlpha=1;});}
      const pSaturn = new THREE.Mesh(new THREE.SphereGeometry(8.5,24,18), new THREE.MeshStandardMaterial({ map:makePlanetTexture('#4338ca','#818cf8','#e0f2fe'), roughness:0.55 }));
      pSaturn.position.set(-28,21,-88);
      const sRing = new THREE.Mesh(new THREE.RingGeometry(11.5,18.5,36), new THREE.MeshBasicMaterial({ color:0x93c5fd, side:THREE.DoubleSide, transparent:true, opacity:0.65 }));
      sRing.rotation.x=Math.PI/2.5; sRing.rotation.y=0.28; pSaturn.add(sRing); planetGroup.add(pSaturn);
      const pEarth = new THREE.Mesh(new THREE.SphereGeometry(7.2,24,18), new THREE.MeshStandardMaterial({ map:makePlanetTexture('#0284c7','#10b981','#f0f9ff'), roughness:0.5 })); pEarth.position.set(27,17,-76); planetGroup.add(pEarth);
      const pJupiter = new THREE.Mesh(new THREE.SphereGeometry(12.5,24,18), new THREE.MeshStandardMaterial({ map:makePlanetTexture('#0f766e','#38bdf8','#cffafe'), roughness:0.6 })); pJupiter.position.set(34,29,-124); planetGroup.add(pJupiter);
      const pMars = new THREE.Mesh(new THREE.SphereGeometry(5.2,20,14), new THREE.MeshStandardMaterial({ map:makePlanetTexture('#be123c','#fb7185','#4c0519'), roughness:0.78 })); pMars.position.set(-22,10,-56); planetGroup.add(pMars);

      // Roads
      function makeAsphalt(bg,line,edge){return makeTex(512,512,ctx=>{ctx.fillStyle=bg;ctx.fillRect(0,0,512,512);ctx.fillStyle=edge;ctx.fillRect(0,0,18,512);ctx.fillRect(494,0,18,512);ctx.fillStyle=line;[170,342].forEach(lx=>{for(let y=16;y<512;y+=96)ctx.fillRect(lx-4,y,8,52);});});}
      function makeDirt(isN){return makeTex(512,512,ctx=>{ctx.fillStyle=isN?'#3d2f24':'#7c5d43';ctx.fillRect(0,0,512,512);for(let i=0;i<60;i++){ctx.fillStyle=i%2?'rgba(0,0,0,0.22)':'rgba(168,136,102,0.22)';ctx.beginPath();ctx.ellipse(Math.random()*512,Math.random()*512,24+Math.random()*44,18+Math.random()*38,0,0,Math.PI*2);ctx.fill();}ctx.fillStyle=isN?'#143824':'#3f7a2c';for(let y=0;y<512;y+=22){ctx.beginPath();ctx.arc(0,y,24+Math.sin(y*0.1)*12,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.arc(512,y,24+Math.cos(y*0.1)*12,0,Math.PI*2);ctx.fill();}});}
      function makeSnowRd(){return makeTex(512,512,ctx=>{ctx.fillStyle='#cbd5e1';ctx.fillRect(0,0,512,512);for(let i=0;i<70;i++){ctx.fillStyle='rgba(255,255,255,0.45)';ctx.beginPath();ctx.ellipse(Math.random()*512,Math.random()*512,30+Math.random()*55,20+Math.random()*35,0,0,Math.PI*2);ctx.fill();}});}
      const roadTextures = { solar:makeAsphalt('#0d163b','rgba(103,232,249,0.58)','#38bdf8'), city_day:makeAsphalt('#334155','rgba(255,255,255,0.78)','#e2e8f0'), city_night:makeAsphalt('#162038','rgba(56,189,248,0.68)','#38bdf8'), village_day:makeDirt(false), village_night:makeDirt(true), snow:makeSnowRd() };
      const bldgWinDay = makeTex(256,512,ctx=>{ctx.fillStyle='#475569';ctx.fillRect(0,0,256,512);for(let y=24;y<490;y+=36)for(let x=18;x<238;x+=36){ctx.fillStyle=Math.random()>0.25?'#93c5fd':'#334155';ctx.fillRect(x,y,22,22);}});
      const bldgWinNight = makeTex(256,512,ctx=>{ctx.fillStyle='#0f172a';ctx.fillRect(0,0,256,512);for(let y=24;y<490;y+=36)for(let x=18;x<238;x+=36){ctx.fillStyle=Math.random()>0.42?(Math.random()>0.5?'#fde68a':'#7dd3fc'):'#1e293b';ctx.fillRect(x,y,22,22);}});
      const posters = [
        makeTex(256,160,ctx=>{const g=ctx.createLinearGradient(0,0,256,160);g.addColorStop(0,'#0e7490');g.addColorStop(1,'#4f46e5');ctx.fillStyle=g;ctx.fillRect(0,0,256,160);ctx.strokeStyle='#2dd4bf';ctx.lineWidth=5;ctx.beginPath();ctx.arc(128,62,34,0,Math.PI*2);ctx.stroke();ctx.fillStyle='#a78bfa';ctx.beginPath();ctx.moveTo(118,44);ctx.lineTo(146,62);ctx.lineTo(118,80);ctx.closePath();ctx.fill();ctx.fillStyle='#fff';ctx.font='900 34px Outfit,sans-serif';ctx.textAlign='center';ctx.fillText('Run',128,132);}),
        makeTex(256,160,ctx=>{const g=ctx.createLinearGradient(0,0,256,160);g.addColorStop(0,'#4f46e5');g.addColorStop(1,'#0e7490');ctx.fillStyle=g;ctx.fillRect(0,0,256,160);ctx.strokeStyle='#f5c451';ctx.lineWidth=6;ctx.lineCap='round';[52,80,108].forEach((y,i)=>{ctx.beginPath();ctx.moveTo(52,y);ctx.lineTo(52+44-i*8,y);ctx.stroke();});ctx.fillStyle='#fff';ctx.font='900 34px Outfit,sans-serif';ctx.textAlign='center';ctx.fillText('Play',150,96);})
      ];
      const billboardBoards=[]; let bbTextures=posters, bbOffset=0, bbTimer=0, bbSig='__none__';
      function applyBillboardTextures(){billboardBoards.forEach(b=>{b.material.map=bbTextures[(b.userData.bbIndex+bbOffset)%bbTextures.length];b.material.needsUpdate=true;});}
      function heUpdateBillboards(){
        let list=[]; try{const ct=(typeof heLiveConfig!=='undefined'&&heLiveConfig&&heLiveConfig.customTitles)||{}; if(Array.isArray(ct.gameBillboards))list=ct.gameBillboards.filter(x=>typeof x==='string'&&x).slice(0,12);}catch(e){}
        const sig=JSON.stringify(list); if(sig===bbSig)return; bbSig=sig; bbOffset=0;
        const old=bbTextures;
        if(!list.length){bbTextures=posters;}
        else{
          bbTextures=list.map(url=>{
            const cv=document.createElement('canvas');cv.width=isTouchDevice?384:512;cv.height=isTouchDevice?240:320;const cx=cv.getContext('2d');
            const g=cx.createLinearGradient(0,0,512,320);g.addColorStop(0,'#0e7490');g.addColorStop(1,'#4f46e5');cx.fillStyle=g;cx.fillRect(0,0,cv.width,cv.height);
            cx.fillStyle='#fff';cx.font='900 64px Outfit,sans-serif';cx.textAlign='center';cx.fillText('Run',cv.width/2,cv.height/2+16);
            const tex=new THREE.CanvasTexture(cv);tex.encoding=THREE.LinearEncoding;
            const im=new Image(); if(url.indexOf('data:')!==0)im.crossOrigin='anonymous';
            im.onload=()=>{const sc=Math.max(cv.width/im.width,cv.height/im.height),dw=im.width*sc,dh=im.height*sc;cx.drawImage(im,(cv.width-dw)/2,(cv.height-dh)/2,dw,dh);tex.needsUpdate=true;};
            im.onerror=()=>{}; im.src=url; return tex;
          });
        }
        old.forEach(t=>{if(posters.indexOf(t)===-1&&bbTextures.indexOf(t)===-1&&t.dispose)t.dispose();});
        applyBillboardTextures();
      }

      // Ambient Props Builders (Cows, Farmers, Penguins, Winter People!)
      function buildCow() {
        const g = new THREE.Group();
        const body = new THREE.Mesh(new THREE.SphereGeometry(0.58, 14, 10), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.7 }));
        body.scale.set(0.95, 0.78, 1.55); body.position.y = 0.88; g.add(body);
        const spot = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 8), new THREE.MeshStandardMaterial({ color: 0x3f2e21, roughness: 0.8 }));
        spot.scale.set(1.05, 0.75, 0.9); spot.position.set(0.18, 0.96, 0.05); g.add(spot);
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.7 }));
        head.scale.set(0.88, 0.92, 1.18); head.position.set(0, 1.18, 0.92); g.add(head);
        const snout = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), new THREE.MeshToonMaterial({ color: 0xfda4af }));
        snout.position.set(0, 1.10, 1.24); g.add(snout);
        [[-0.28,0.48],[0.28,0.48],[-0.28,-0.48],[0.28,-0.48]].forEach(([lx,lz])=>{const l=new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.065,0.68,8),new THREE.MeshToonMaterial({color:0xe2e8f0}));l.position.set(lx,0.34,lz);g.add(l);});
        return g;
      }
      function buildPerson(coatCol, hatCol) {
        const g = new THREE.Group();
        const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.30, 0.88, 12), new THREE.MeshStandardMaterial({ color: coatCol, roughness: 0.6 })); torso.position.y = 1.08; g.add(torso);
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.23, 14, 10), new THREE.MeshStandardMaterial({ color: 0xf1c27d, roughness: 0.7 })); head.position.y = 1.72; g.add(head);
        const hat = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 8, 0, Math.PI*2, 0, Math.PI*0.55), new THREE.MeshToonMaterial({ color: hatCol })); hat.position.y = 1.76; g.add(hat);
        const legL = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.065, 0.68, 8), new THREE.MeshToonMaterial({ color: 0x1e293b })); legL.position.set(-0.11, 0.34, 0); g.add(legL);
        const legR = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.065, 0.68, 8), new THREE.MeshToonMaterial({ color: 0x1e293b })); legR.position.set(0.11, 0.34, 0); g.add(legR);
        const armL = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.055, 0.62, 8), new THREE.MeshToonMaterial({ color: coatCol })); armL.position.set(-0.31, 1.12, 0); g.add(armL);
        const armR = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.055, 0.62, 8), new THREE.MeshToonMaterial({ color: coatCol })); armR.position.set(0.31, 1.12, 0); g.add(armR);
        g.userData.limbs = { legL, legR, armL, armR };
        return g;
      }
      function buildPenguin() {
        const g = new THREE.Group();
        const body = new THREE.Mesh(new THREE.SphereGeometry(0.38,10,8), new THREE.MeshToonMaterial({ color:0x0f172a })); body.scale.set(0.85,1.25,0.85); body.position.y = 0.48; g.add(body);
        const belly = new THREE.Mesh(new THREE.SphereGeometry(0.32,10,8), new THREE.MeshToonMaterial({ color:0xf8fafc })); belly.scale.set(0.8,1.1,0.55); belly.position.set(0,0.45,0.22); g.add(belly);
        const beak = new THREE.Mesh(new THREE.ConeGeometry(0.09,0.22,6), new THREE.MeshBasicMaterial({ color:0xf97316 })); beak.rotation.x=Math.PI/2; beak.position.set(0,0.78,0.32); g.add(beak);
        return g;
      }

      const LANE_X = [-2.6, 0, 2.6], TRACK_W = 9.0, SEG_LEN = 18, SEG_COUNT = 8;
      const sharedRoadMat = new THREE.MeshStandardMaterial({ map:roadTextures.solar, roughness:0.85 });
      const sharedBankMat = new THREE.MeshToonMaterial({ color:0x0f5f72 });
      const sharedCurbMat = new THREE.MeshBasicMaterial({ color:0x38bdf8 });
      const bldgMats = [], villageLanternBulbs = [], cityLampBulbs = [], walkingActors = [];
      const segments = [];

      function createSegment(idx, z) {
        const g = new THREE.Group(); g.position.z = z;
        const road = new THREE.Mesh(new THREE.BoxGeometry(TRACK_W,0.8,SEG_LEN), sharedRoadMat); road.position.y = -0.4; g.add(road);

        const railGroup = new THREE.Group();
        [-TRACK_W/2-0.14, TRACK_W/2+0.14].forEach(rx=>{const r=new THREE.Mesh(new THREE.BoxGeometry(0.24,0.24,SEG_LEN),sharedCurbMat);r.position.set(rx,0.04,0);railGroup.add(r);});
        g.add(railGroup);

        const bankGroup = new THREE.Group();
        [-1,1].forEach(side=>{const b=new THREE.Mesh(new THREE.BoxGeometry(26,1.4,SEG_LEN),sharedBankMat);b.position.set(side*(TRACK_W/2+13.2),-0.95,0);bankGroup.add(b);});
        g.add(bankGroup);

        // CITY GROUP — Billboards FLUSH & CLEAR outside walls (ZERO clipping!)
        const cityGroup = new THREE.Group();
        [-1,1].forEach(side=>{
          const bh = 11 + (idx*3 % 14) + Math.random()*5;
          const bMat = new THREE.MeshStandardMaterial({ map:bldgWinDay, roughness:0.45 }); bldgMats.push(bMat);
          const bld = new THREE.Mesh(new THREE.BoxGeometry(6.4, bh, 8.6), bMat);
          const bx = side * (TRACK_W/2 + 9.2); // inner face is at TRACK_W/2 + 6.0!
          bld.position.set(bx, bh/2 - 0.4, 0); cityGroup.add(bld);

          // FLUSH WALL-MOUNTED OR CLEAR SIDEWALK POSTER (ZERO CLIPPING!)
          if ((idx % 3 === 0 && side === -1) || (idx % 4 === 2 && side === 1)) {
            const pW = idx % 2 === 0 ? 4.4 : 2.6;
            const pH = idx % 2 === 0 ? 2.4 : 3.6;
            const board = new THREE.Mesh(new THREE.PlaneGeometry(pW, pH), new THREE.MeshBasicMaterial({ map:posters[idx%posters.length], side:THREE.DoubleSide }));
            // Mount cleanly 0.25 units IN FRONT of the building's inner face!
            const post = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 4.6, 8), new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.7 }));
            post.position.set(side * (TRACK_W/2 + 3.2), 2.3, 0);
            cityGroup.add(post);
            board.position.set(side * (TRACK_W/2 + 3.2), 4.9, 0);
            board.rotation.y = side < 0 ? 0.28 : -0.28; board.userData.bbIndex = idx + (side > 0 ? 1 : 0); billboardBoards.push(board);
            cityGroup.add(board);
          }

          const lp = new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.1,4.8,6), new THREE.MeshBasicMaterial({ color:0x64748b }));
          lp.position.set(side*(TRACK_W/2+0.68),2.4,0); cityGroup.add(lp);
          const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.28,10,8), new THREE.MeshBasicMaterial({ color:0xfef3c7 }));
          bulb.position.set(side*(TRACK_W/2+1.2),4.65,0); cityGroup.add(bulb); cityLampBulbs.push(bulb);
          // Ground-floor storefront awning & lit display window
          const shopWin = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 2.2), new THREE.MeshBasicMaterial({ color: idx % 2 === 0 ? 0xfef3c7 : 0xbae6fd, transparent: true, opacity: 0.72 }));
          shopWin.position.set(side * (TRACK_W/2 + 5.95), 1.4, 0);
          shopWin.rotation.y = side < 0 ? Math.PI/2 : -Math.PI/2;
          cityGroup.add(shopWin);
          const awning = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.25, 4.6), new THREE.MeshToonMaterial({ color: idx % 2 === 0 ? 0x0284c7 : 0xbe123c }));
          awning.position.set(side * (TRACK_W/2 + 5.35), 2.75, 0);
          cityGroup.add(awning);
          // Walking city pedestrian
          if (idx % 2 === 0) {
            const ped = buildPerson(side < 0 ? 0x38bdf8 : 0xe879f9, 0x0f172a);
            ped.position.set(side * (TRACK_W/2 + 2.2), 0, (Math.random()-0.5)*8);
            ped.userData.walker = true; ped.userData.phase = Math.random()*6.28; ped.userData.side = side;
            cityGroup.add(ped); walkingActors.push(ped);
          }
        });
        /* v3.35 realistic city detail: sidewalk slabs + kerb + roof parapet + rooftop AC boxes */
        [-1,1].forEach(side=>{
          const walk=new THREE.Mesh(CG('sidewalk',()=>new THREE.BoxGeometry(3.4,0.16,SEG_LEN)),CM('sidewalk',()=>new THREE.MeshStandardMaterial({color:0x9aa3ad,roughness:0.95})));
          walk.position.set(side*(TRACK_W/2+1.85),0.02,0);cityGroup.add(walk);
          const kerb=new THREE.Mesh(CG('kerb',()=>new THREE.BoxGeometry(0.28,0.3,SEG_LEN)),CM('kerb',()=>new THREE.MeshStandardMaterial({color:0xd6d3cd,roughness:0.9})));
          kerb.position.set(side*(TRACK_W/2+0.22),0.08,0);cityGroup.add(kerb);
          const bh2=11+(idx*3%14);
          const parapet=new THREE.Mesh(CG('parapet',()=>new THREE.BoxGeometry(6.7,0.42,8.9)),CM('parapet',()=>new THREE.MeshStandardMaterial({color:0x475569,roughness:0.8})));
          parapet.position.set(side*(TRACK_W/2+9.2),bh2-0.2,0);cityGroup.add(parapet);
          const ac=new THREE.Mesh(CG('roofAc',()=>new THREE.BoxGeometry(1.5,0.8,1.5)),CM('roofAc',()=>new THREE.MeshStandardMaterial({color:0xb6bec7,metalness:0.5,roughness:0.5})));
          ac.position.set(side*(TRACK_W/2+9.2)+(idx%2?1.6:-1.6),bh2+0.35,idx%3-1);cityGroup.add(ac);
          const hedge=new THREE.Mesh(CG('hedge',()=>new THREE.BoxGeometry(0.7,0.62,5.5)),CM('hedge',()=>new THREE.MeshStandardMaterial({color:0x1f7a3d,roughness:1})));
          hedge.position.set(side*(TRACK_W/2+3.35),0.32,idx%2?4.6:-4.6);cityGroup.add(hedge);
        });
        g.add(cityGroup);

        // VILLAGE GROUP — Varied houses/trees + Cows + Farmers + Train Line!
        const villageGroup = new THREE.Group();
        [-1,1].forEach(side=>{
          for(let t=0;t<2;t++){
            const tree = new THREE.Group();
            const ts = 0.72 + Math.random()*0.78; // Varied tree sizes!
            tree.scale.setScalar(ts);
            tree.position.set(side*(TRACK_W/2+3.4+Math.random()*5.2), -0.2, t===0?-4.8:4.8);
            const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.24,0.38,2.3,8), new THREE.MeshToonMaterial({ color:0x5c3d28 })); tr.position.y=1.15; tree.add(tr);
            [[0,3.2,1.65],[-0.9,2.8,1.15],[0.9,2.9,1.2]].forEach(([cx,cy,cr])=>{
              const pf=new THREE.Mesh(new THREE.DodecahedronGeometry(cr,1),new THREE.MeshToonMaterial({color:(t+idx)%2===0?0x16a34a:0x15803d}));pf.position.set(cx,cy,0);tree.add(pf);
            });
            villageGroup.add(tree);
          }

          // Varied village cottage sizes
          if (idx !== 4 && ((idx%2===0&&side===-1)||(idx%3===1&&side===1))) {
            const hut = new THREE.Group();
            const hs = 0.78 + Math.random()*0.58;
            hut.scale.set(hs, hs*(0.85+Math.random()*0.3), hs);
            hut.position.set(side*(TRACK_W/2+8.2), -0.2, 0);
            const wall = new THREE.Mesh(new THREE.BoxGeometry(4.2,2.4,4.6), new THREE.MeshToonMaterial({ color:0xe7dec8 })); wall.position.y=1.2; hut.add(wall);
            const roof = new THREE.Mesh(new THREE.ConeGeometry(3.7,2.1,4), new THREE.MeshToonMaterial({ color:idx%2===0?0x9a3412:0x78350f })); roof.position.y=3.3; roof.rotation.y=Math.PI/4; hut.add(roof);
            const win = new THREE.Mesh(new THREE.PlaneGeometry(0.9,0.9), new THREE.MeshBasicMaterial({ color:0xfde68a })); win.position.set(-side*2.12,1.35,0.6); win.rotation.y=side<0?Math.PI/2:-Math.PI/2; hut.add(win); villageLanternBulbs.push(win);
            villageGroup.add(hut);
          }

          // Occasional Train Rail Line across village!
          if (idx === 4) {
            const rMat = new THREE.MeshStandardMaterial({ color:0x94a3b8, metalness:0.8, roughness:0.3 });
            [-0.75, 0.75].forEach(rz => {
              const rail = new THREE.Mesh(new THREE.BoxGeometry(36, 0.14, 0.16), rMat);
              rail.position.set(0, 0.08, rz); villageGroup.add(rail);
            });
            for (let sx=-14; sx<=14; sx+=2.2) {
              const tie = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.08, 2.2), new THREE.MeshToonMaterial({ color:0x5c3d28 }));
              tie.position.set(sx, 0.04, 0); villageGroup.add(tie);
            }
          }

          // Sparse Grazing Cow & Farmer
          if (idx !== 4 && idx % 3 === 1 && side === -1) { const cow = buildCow(); cow.position.set(-(TRACK_W/2+2.6), 0, -2); cow.rotation.y = 1.2; cow.userData.dayOnly = true; villageGroup.add(cow); }
          if (idx !== 4 && idx % 4 === 0 && side === 1) { const farmer = buildPerson(0x0284c7, 0xd97706); farmer.position.set(TRACK_W/2+2.8, 0, 2); farmer.userData.dayOnly = true; farmer.userData.walker = true; farmer.userData.phase = Math.random()*6.28; villageGroup.add(farmer); walkingActors.push(farmer); }
        });
                [-1, 1].forEach(side => {
          if (idx % 2 === 0) {
            const torch = new THREE.Group();
            torch.position.set(side * (TRACK_W/2 + 1.15), 0, 0);
            const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 1.9, 6), new THREE.MeshToonMaterial({ color: 0x5c3d28 }));
            stick.position.y = 0.95; torch.add(stick);
            const flame = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.45, 8), new THREE.MeshBasicMaterial({ color: 0xfb923c }));
            flame.position.y = 2.08; torch.add(flame);
            torch.userData.nightTorch = true;
            torch.visible = false;
            villageGroup.add(torch);
          }
        });
        /* v3.35 village detail: wooden fence line + bushes along the road */
        [-1,1].forEach(side=>{
          for(let fz=-7.5;fz<=7.5;fz+=3){const post=new THREE.Mesh(CG('fencePost',()=>new THREE.BoxGeometry(0.14,0.95,0.14)),CM('fenceWood',()=>new THREE.MeshStandardMaterial({color:0x7c5a36,roughness:1})));post.position.set(side*(TRACK_W/2+1.35),0.42,fz);villageGroup.add(post);}
          [0.78,0.42].forEach(fy=>{const rail=new THREE.Mesh(CG('fenceRail',()=>new THREE.BoxGeometry(0.08,0.12,SEG_LEN)),CM('fenceWood',()=>new THREE.MeshStandardMaterial({color:0x7c5a36,roughness:1})));rail.position.set(side*(TRACK_W/2+1.35),fy,0);villageGroup.add(rail);});
          const bush=new THREE.Mesh(CG('bush',()=>new THREE.DodecahedronGeometry(0.72,1)),CM('bush',()=>new THREE.MeshStandardMaterial({color:0x2e8b47,roughness:1})));
          bush.scale.set(1.25,0.72,1);bush.position.set(side*(TRACK_W/2+2.5),0.28,idx%2?6.2:-6.2);villageGroup.add(bush);
        });
        g.add(villageGroup);

        // SNOW ALPINE GROUP — Cabins, Frosted Pines, Penguins & Winter People!
        const snowGroup = new THREE.Group();
        [-1,1].forEach(side=>{
          for(let t=0;t<2;t++){
            const pine = new THREE.Group(); pine.scale.setScalar(0.8+Math.random()*0.6);
            pine.position.set(side*(TRACK_W/2+3.1+Math.random()*4.8),-0.2,t===0?-4.8:4.8);
            const tr=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.3,1.9,7),new THREE.MeshToonMaterial({color:0x475569}));tr.position.y=0.95;pine.add(tr);
            const f1=new THREE.Mesh(new THREE.ConeGeometry(1.75,2.8,7),new THREE.MeshToonMaterial({color:0x0f766e}));f1.position.y=2.5;pine.add(f1);
            const sc=new THREE.Mesh(new THREE.ConeGeometry(1.3,1.8,7),new THREE.MeshToonMaterial({color:0xf8fafc}));sc.position.y=3.6;pine.add(sc);
            snowGroup.add(pine);
          }
          if ((idx%2===0&&side===1)||(idx%3===1&&side===-1)) {
            const cb=new THREE.Group();cb.position.set(side*(TRACK_W/2+7.8),-0.2,0);
            const lg=new THREE.Mesh(new THREE.BoxGeometry(4.4,2.5,4.8),new THREE.MeshToonMaterial({color:0x6b4c35}));lg.position.y=1.25;cb.add(lg);
            const rf=new THREE.Mesh(new THREE.ConeGeometry(3.8,2.2,4),new THREE.MeshToonMaterial({color:0xf0f9ff}));rf.position.y=3.45;rf.rotation.y=Math.PI/4;cb.add(rf);
            const wn=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({color:0xfef08a}));wn.position.set(-side*2.22,1.4,0.5);wn.rotation.y=side<0?Math.PI/2:-Math.PI/2;cb.add(wn);
            snowGroup.add(cb);
          }
          if (idx % 2 === 1 && side === -1) { const p = buildPenguin(); p.position.set(-(TRACK_W/2+2.1),0,1.5); p.rotation.y=0.7; snowGroup.add(p); }
          if (idx % 3 === 0 && side === 1) { const wp = buildPerson(0xbe123c, 0x38bdf8); wp.position.set(TRACK_W/2+2.4,0,-1.5); wp.userData.walker = true; wp.userData.phase = Math.random()*6.28; snowGroup.add(wp); walkingActors.push(wp); }
        });
        /* v3.35 snow detail: soft drifts piled along both road edges */
        [-1,1].forEach(side=>{for(let dz2=-6;dz2<=6;dz2+=6){const drift=new THREE.Mesh(CG('drift',()=>new THREE.SphereGeometry(1.05,12,8)),CM('drift',()=>new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.65})));drift.scale.set(1.15,0.42,1.7);drift.position.set(side*(TRACK_W/2+1.15),0.02,dz2+(idx%2));snowGroup.add(drift);}});
        g.add(snowGroup);

        const solarGroup = new THREE.Group();
        [-1,1].forEach(side=>{const py=new THREE.Mesh(new THREE.OctahedronGeometry(0.55,0),new THREE.MeshBasicMaterial({color:side<0?0x38bdf8:0xc4b5fd}));py.position.set(side*(TRACK_W/2+1.4),1.6,0);solarGroup.add(py);});
        g.add(solarGroup);

        g.userData = { bankGroup, railGroup, cityGroup, villageGroup, snowGroup, solarGroup };
        scene.add(g); segments.push(g);
        return g;
      }
      for (let i=0;i<SEG_COUNT;i++) createSegment(i, 18 - i*SEG_LEN);
      segments.forEach(sg=>sg.traverse(o=>{if(o!==sg){o.matrixAutoUpdate=false;o.updateMatrix();}}));
      walkingActors.forEach(a=>a.traverse(o=>{o.matrixAutoUpdate=true;}));
      heUpdateBillboards();

      // ============================================================
      // HONEY 3D AVATAR & TAILORED OUTFITS
      // ============================================================
      const HEX = { fur:'#f2c102', furHex:0xf2c102, stripe:'#e59a42', white:'#ffffff', collar:0xc41c24, silver:0xcbd2d9, ink:'#121212', inkHex:0x121212, mouthDark:'#4d0506', tongue:'#af3e44', pawPad:0xdabcb4 };
      const outlineMat = new THREE.MeshBasicMaterial({ color:HEX.inkHex, side:THREE.BackSide });
      function addOutline(m,s=1.04,sv=null){if(!m.geometry)return;const om=new THREE.Mesh(m.geometry,outlineMat);if(sv)om.scale.set(sv[0],sv[1],sv[2]);else om.scale.setScalar(s);m.add(om);}
      const matFur = new THREE.MeshBasicMaterial({ color:HEX.furHex });
      const matInnerEar = new THREE.MeshBasicMaterial({ map:makeTex(128,128,ctx=>{const g=ctx.createLinearGradient(0,0,128,128);g.addColorStop(0,'#c8a39a');g.addColorStop(1,'#edd6cf');ctx.fillStyle=g;ctx.fillRect(0,0,128,128);}) });
      function drawPillStripe(ctx,cx,cy,w,h,rot){ctx.save();ctx.translate(cx,cy);ctx.rotate(rot);ctx.beginPath();const r=h*0.5;ctx.moveTo(-w*0.5+r,-r);ctx.lineTo(w*0.5-r,-r);ctx.arc(w*0.5-r,0,r,-Math.PI/2,Math.PI/2);ctx.lineTo(-w*0.5+r,r);ctx.arc(-w*0.5+r,0,r,Math.PI/2,-Math.PI/2);ctx.closePath();ctx.fillStyle=HEX.stripe;ctx.fill();ctx.lineWidth=10;ctx.strokeStyle=HEX.ink;ctx.stroke();ctx.restore();}

      const faceCanvas = document.createElement('canvas'); faceCanvas.width=512; faceCanvas.height=512;
      const faceCtx = faceCanvas.getContext('2d'); const faceTex = new THREE.CanvasTexture(faceCanvas); faceTex.encoding=THREE.LinearEncoding;
      function renderFaceTexture(expression = 'happy', blinkAmt = 0) {
        const ctx = faceCtx;
        ctx.save();
        ctx.setTransform(0.5, 0, 0, 0.5, 0, 0);
        const W = 1024, H = 1024;
        ctx.clearRect(0, 0, W, H);

        // EXACT matching fur background (#f2c102)
        ctx.fillStyle = HEX.fur;
        ctx.fillRect(0, 0, W, H);

        // 1. WIDE CHUBBY WHITE LOWER FACE
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(512, 502);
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

        // 2. EXACT PHOTO 1 EYES
        function drawHappyEye(cx, cy, rx, ry, pupilOffsetX, pupilOffsetY, pupilR, isRight) {
          ctx.save();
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
            ctx.save();
            ctx.clip();
            ctx.beginPath();
            ctx.ellipse(cx + pupilOffsetX, cy + pupilOffsetY, pupilR * 0.94, pupilR * 1.06, 0, 0, Math.PI * 2);
            ctx.fillStyle = HEX.ink;
            ctx.fill();
            ctx.beginPath();
            ctx.arc(cx + pupilOffsetX + pupilR * 0.28, cy + pupilOffsetY - pupilR * 0.30, pupilR * 0.30, 0, Math.PI * 2);
            ctx.fillStyle = HEX.white;
            ctx.fill();
            ctx.restore();
          }
          ctx.restore();
        }
        drawHappyEye(418, 368, 74, 92, 18, 12, 34, false);
        drawHappyEye(606, 368, 74, 92, -18, 12, 34, true);

        // 3. EXACT TAPERED EYEBROWS & UNDER-EYE LINES
        ctx.save();
        ctx.fillStyle = HEX.ink;
        ctx.beginPath();
        ctx.moveTo(456, 232);
        ctx.quadraticCurveTo(408, 198, 350, 242);
        ctx.quadraticCurveTo(404, 218, 448, 244);
        ctx.quadraticCurveTo(462, 242, 456, 232);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(568, 232);
        ctx.quadraticCurveTo(616, 198, 674, 242);
        ctx.quadraticCurveTo(620, 218, 576, 244);
        ctx.quadraticCurveTo(562, 242, 568, 232);
        ctx.closePath();
        ctx.fill();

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

        // 4. GLOSSY BLACK NOSE WITH HIGHLIGHT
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

        // 5. EXACT MOUTH EXPRESSIONS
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
          ctx.beginPath();
          ctx.ellipse(542, 742, 168, 84, -0.06, 0, Math.PI * 2);
          ctx.fillStyle = HEX.tongue;
          ctx.fill();
          ctx.lineWidth = 8;
          ctx.strokeStyle = '#2d0a0d';
          ctx.stroke();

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
          ctx.restore();

          ctx.beginPath();
          ctx.moveTo(294, 558);
          ctx.quadraticCurveTo(512, 632, 730, 558);
          ctx.bezierCurveTo(698, 754, 326, 754, 294, 558);
          ctx.closePath();
          ctx.lineWidth = 11;
          ctx.strokeStyle = HEX.ink;
          ctx.lineJoin = 'round';
          ctx.stroke();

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
        ctx.restore();
        faceTex.needsUpdate = true;
      }
      renderFaceTexture('happy',0);

      const avatarRoot = new THREE.Group(); scene.add(avatarRoot);
      const avatar = new THREE.Group(); avatar.scale.setScalar(0.60); avatarRoot.add(avatar);
      const avatarShadow = new THREE.Mesh(new THREE.CircleGeometry(1.18,28), new THREE.MeshBasicMaterial({ map:makeTex(128,128,ctx=>{const g=ctx.createRadialGradient(64,64,8,64,64,60);g.addColorStop(0,'rgba(6,12,32,0.58)');g.addColorStop(1,'rgba(6,12,32,0)');ctx.fillStyle=g;ctx.fillRect(0,0,128,128);}), transparent:true, depthWrite:false }));
      avatarShadow.rotation.x=-Math.PI/2; avatarShadow.position.y=0.03; scene.add(avatarShadow);

      const bodyGroup = new THREE.Group(); bodyGroup.position.set(0,0.92,0); avatar.add(bodyGroup);
      const torsoProfile = [new THREE.Vector2(0.01,0),new THREE.Vector2(0.74,0.06),new THREE.Vector2(1.02,0.36),new THREE.Vector2(1.12,0.78),new THREE.Vector2(1.08,1.24),new THREE.Vector2(0.95,1.66),new THREE.Vector2(0.78,1.96),new THREE.Vector2(0.56,2.12),new THREE.Vector2(0.01,2.16)];
      const torsoGeo = new THREE.LatheGeometry(torsoProfile, 40); torsoGeo.scale(1.04,1.0,0.74); torsoGeo.rotateY(Math.PI);
      const matTorso = new THREE.MeshBasicMaterial({ map:makeTex(512,512,ctx=>{ctx.scale(0.5,0.5);ctx.fillStyle=HEX.fur;ctx.fillRect(0,0,1024,1024);drawPillStripe(ctx,305,480,118,44,-0.16);drawPillStripe(ctx,294,620,132,48,-0.04);drawPillStripe(ctx,719,480,118,44,0.16);drawPillStripe(ctx,730,620,132,48,0.04);ctx.beginPath();ctx.moveTo(512,55);ctx.bezierCurveTo(650,80,706,355,702,640);ctx.bezierCurveTo(696,870,622,962,512,966);ctx.bezierCurveTo(402,962,328,870,322,640);ctx.bezierCurveTo(318,355,374,80,512,55);ctx.closePath();ctx.fillStyle=HEX.white;ctx.fill();}) });
      const torsoMesh = new THREE.Mesh(torsoGeo, matTorso); addOutline(torsoMesh,1.032); bodyGroup.add(torsoMesh);

      const collarMesh = new THREE.Mesh(new THREE.TorusGeometry(0.62,0.068,14,36), new THREE.MeshBasicMaterial({color:HEX.collar})); collarMesh.rotation.x=Math.PI/2+0.06; collarMesh.scale.set(1.12,0.88,1); collarMesh.position.set(0,2.08,0.08); addOutline(collarMesh,1.06); bodyGroup.add(collarMesh);

      const locketGroup = new THREE.Group(); locketGroup.position.set(0.02,2.02,0.65); bodyGroup.add(locketGroup);
      const hs=new THREE.Shape(); hs.moveTo(-0.24,-0.3);hs.lineTo(-0.155,-0.3);hs.lineTo(-0.155,-0.045);hs.lineTo(0.155,-0.045);hs.lineTo(0.155,-0.3);hs.lineTo(0.24,-0.3);hs.lineTo(0.24,0.3);hs.lineTo(0.155,0.3);hs.lineTo(0.155,0.045);hs.lineTo(-0.155,0.045);hs.lineTo(-0.155,0.3);hs.lineTo(-0.24,0.3);hs.closePath();
      const hg=new THREE.ExtrudeGeometry(hs,{depth:0.05,bevelEnabled:true,bevelThickness:0.012,bevelSize:0.01,bevelSegments:1});hg.center();
      const hMesh=new THREE.Mesh(hg,new THREE.MeshBasicMaterial({color:0xf5c451}));hMesh.scale.setScalar(0.42);hMesh.position.set(0.05,-0.16,0.08);hMesh.rotation.z=0.54;addOutline(hMesh,1.08);locketGroup.add(hMesh);

      const headGroup = new THREE.Group(); headGroup.position.set(0,2.94,0.04); bodyGroup.add(headGroup);
      const headGeo = new THREE.SphereGeometry(1.06,36,28); headGeo.scale(1.24,0.9,0.88);
      const headMesh = new THREE.Mesh(headGeo, matFur); addOutline(headMesh,1.032); headGroup.add(headMesh);
      const facePlaneGeo = new THREE.SphereGeometry(1.072,34,26,-Math.PI*0.46,Math.PI*0.92,Math.PI*0.1,Math.PI*0.89); facePlaneGeo.rotateY(Math.PI/2);
      const fp=facePlaneGeo.attributes.position,fu=facePlaneGeo.attributes.uv;for(let i=0;i<fp.count;i++)fu.setXY(i,THREE.MathUtils.clamp(0.5+fp.getX(i)/2.94,0,1),THREE.MathUtils.clamp(0.5+fp.getY(i)/2.5,0,1));
      facePlaneGeo.scale(1.24,0.9,0.88); headGroup.add(new THREE.Mesh(facePlaneGeo, new THREE.MeshBasicMaterial({ map:faceTex })));

      function buildEar(side){const eg=new THREE.Group();eg.position.set(side*0.8,0.72,-0.02);eg.rotation.z=side*-0.44;const os=new THREE.Shape();os.moveTo(-0.3,-0.16);os.quadraticCurveTo(-0.24,0.22,-0.01,0.42);os.quadraticCurveTo(0.06,0.46,0.14,0.39);os.quadraticCurveTo(0.28,0.18,0.3,-0.16);os.closePath();const og=new THREE.ExtrudeGeometry(os,{depth:0.12,bevelEnabled:true,bevelThickness:0.04,bevelSize:0.03,bevelSegments:1});og.center();const oe=new THREE.Mesh(og,matFur);addOutline(oe,1.075);eg.add(oe);const is=new THREE.Shape();is.moveTo(-0.24,-0.14);is.quadraticCurveTo(-0.18,0.2,0.01,0.36);is.quadraticCurveTo(0.2,0.2,0.24,-0.14);is.closePath();const ig=new THREE.ExtrudeGeometry(is,{depth:0.025,bevelEnabled:false});ig.center();const ie=new THREE.Mesh(ig,matInnerEar);ie.position.set(0,-0.02,0.096);addOutline(ie,1.07);eg.add(ie);return eg;}
      const leftEar=buildEar(-1), rightEar=buildEar(1); headGroup.add(leftEar, rightEar);
      function buildCheekTufts(side) {
        const g = new THREE.Group();
        g.position.set(side * 1.18, 0.26, 0.06);
        [
          { y: 0.14, rotZ: side * 0.24, len: 0.32, r: 0.095 },
          { y: 0.01, rotZ: side * -0.08, len: 0.38, r: 0.10 },
          { y: -0.12, rotZ: side * -0.40, len: 0.28, r: 0.085 }
        ].forEach((sp) => {
          const tGeo = new THREE.ConeGeometry(sp.r, sp.len, 14);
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
      headGroup.add(buildCheekTufts(-1), buildCheekTufts(1));


      const matArm = new THREE.MeshBasicMaterial({ map:makeTex(256,256,ctx=>{ctx.scale(0.5,0.5);ctx.fillStyle=HEX.fur;ctx.fillRect(0,0,512,512);drawPillStripe(ctx,130,175,165,60,0.12);drawPillStripe(ctx,385,340,160,58,-0.1);}) });
      function buildArm(side){const sh=new THREE.Group();sh.position.set(side*1.12,1.84,0.06);bodyGroup.add(sh);sh.add(new THREE.Mesh(new THREE.SphereGeometry(0.23,14,12),matFur));const ua=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.185,0.72,14),matArm);ua.position.y=-0.36;addOutline(ua,1.075);sh.add(ua);const el=new THREE.Group();el.position.y=-0.72;sh.add(el);el.add(new THREE.Mesh(new THREE.SphereGeometry(0.18,14,12),matFur));const fa=new THREE.Mesh(new THREE.CylinderGeometry(0.18,0.155,0.66,14),matArm);fa.position.y=-0.33;addOutline(fa,1.075);el.add(fa);const ha=new THREE.Group();ha.position.y=-0.66;el.add(ha);const pm=new THREE.Mesh(new THREE.SphereGeometry(0.22,12,10),matFur);pm.scale.set(0.88,1.06,1.24);pm.position.y=-0.14;addOutline(pm,1.075);ha.add(pm);const glove = new THREE.Mesh(new THREE.SphereGeometry(0.245, 14, 12), new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.35, metalness: 0.3 }));
glove.scale.set(0.92, 1.08, 1.28); glove.position.y = -0.14; glove.visible = false; ha.add(glove);
return{shoulderPivot:sh,elbowPivot:el,handPivot:ha,glove};}
      const leftArm=buildArm(-1), rightArm=buildArm(1);

      function buildLeg(side){const lp=new THREE.Group();lp.position.set(side*0.58,1.38,0);avatar.add(lp);
        /* v3.35: two-part leg (thigh -> knee -> shin) so running knees bend naturally; slimmer than the old single lathe */
        const thigh=new THREE.Mesh(new THREE.CylinderGeometry(0.30,0.21,0.68,14),matFur);thigh.position.y=-0.32;addOutline(thigh,1.06);lp.add(thigh);
        const hip=new THREE.Mesh(new THREE.SphereGeometry(0.30,14,10),matFur);hip.scale.set(1,0.82,1);addOutline(hip,1.05);lp.add(hip);
        const knee=new THREE.Group();knee.position.y=-0.66;lp.add(knee);
        const kneeBall=new THREE.Mesh(new THREE.SphereGeometry(0.205,12,10),matFur);addOutline(kneeBall,1.06);knee.add(kneeBall);
        const shin=new THREE.Mesh(new THREE.CylinderGeometry(0.20,0.145,0.62,12),matFur);shin.position.y=-0.30;addOutline(shin,1.07);knee.add(shin);
        const fg=new THREE.Group();fg.position.set(side*0.03,-0.62,0.13);knee.add(fg);
        const fb=new THREE.Mesh(new THREE.SphereGeometry(0.225,12,10),matFur);fb.scale.set(1.05,0.58,1.42);addOutline(fb,1.075);fg.add(fb);
        const shoe = new THREE.Group(); shoe.visible = false;
        const shoeBody = new THREE.Mesh(new THREE.SphereGeometry(0.255, 16, 12), new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.28, metalness: 0.25 }));
        shoeBody.scale.set(1.1, 0.66, 1.5); shoeBody.position.set(0, 0.02, 0.04); shoe.add(shoeBody);
        const shoeSole = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.28, 0.10, 16), new THREE.MeshBasicMaterial({ color: 0xf8fafc }));
        shoeSole.scale.set(1.1, 1, 1.5); shoeSole.position.set(0, -0.11, 0.04); shoe.add(shoeSole);
        fg.add(shoe);
        lp.userData.shoe = shoe; lp.userData.knee = knee;
        return lp;}
      const leftLeg=buildLeg(-1), rightLeg=buildLeg(1);

      const tailPivot = new THREE.Group(); tailPivot.position.set(-0.28,0.48,-0.58); bodyGroup.add(tailPivot);
      const tailCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.0, 0.0, 0.0),
        new THREE.Vector3(-0.68, 0.10, -0.35),
        new THREE.Vector3(-1.32, 0.62, -0.40),
        new THREE.Vector3(-1.48, 1.48, -0.22),
        new THREE.Vector3(-1.36, 2.16, 0.04),
        new THREE.Vector3(-1.06, 2.54, 0.18)
      ]);
      function buildFluffyTailGeo(curve, segs = 36, radSegs = 16) {
        const frames = curve.computeFrenetFrames(segs, false);
        const pos = [], uvs = [], idx = [];
        for (let i = 0; i <= segs; i++) {
          const t = i / segs, pt = curve.getPointAt(t), N = frames.normals[i], B = frames.binormals[i];
          const r = t < 0.25 ? THREE.MathUtils.lerp(0.22, 0.48, t / 0.25)
                  : t < 0.62 ? THREE.MathUtils.lerp(0.48, 0.54, (t - 0.25) / 0.37)
                  : THREE.MathUtils.lerp(0.54, 0.015, Math.pow((t - 0.62) / 0.38, 1.15));
          for (let j = 0; j <= radSegs; j++) {
            const v = (j / radSegs) * Math.PI * 2;
            pos.push(pt.x + r * (-Math.cos(v) * N.x + Math.sin(v) * B.x), pt.y + r * (-Math.cos(v) * N.y + Math.sin(v) * B.y), pt.z + r * (-Math.cos(v) * N.z + Math.sin(v) * B.z));
            uvs.push(j / radSegs, t);
          }
        }
        for (let i = 0; i < segs; i++) for (let j = 0; j < radSegs; j++) { const a = i * 17 + j, b = (i + 1) * 17 + j, c = (i + 1) * 17 + (j + 1), d = i * 17 + (j + 1); idx.push(a, b, d, b, c, d); }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
        geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
        geo.setIndex(idx); geo.computeVertexNormals(); return geo;
      }
      const tailGeo = buildFluffyTailGeo(tailCurve);
      const tailMesh = new THREE.Mesh(tailGeo, new THREE.MeshBasicMaterial({ map: makeTex(256, 256, ctx => { ctx.scale(0.5, 0.5); ctx.fillStyle = HEX.white; ctx.fillRect(0, 0, 512, 512); ctx.beginPath(); ctx.moveTo(0, 512); ctx.lineTo(0, 325); for (let i = 0; i < 8; i++) { ctx.lineTo(i * 64 + 32, i % 2 === 0 ? 225 : 250); ctx.lineTo((i + 1) * 64, 330); } ctx.lineTo(512, 512); ctx.closePath(); ctx.fillStyle = HEX.fur; ctx.fill(); }) }));
      const tailOutlineGeo = tailGeo.clone();
      const tp2 = tailOutlineGeo.attributes.position, tn2 = tailOutlineGeo.attributes.normal;
      for (let i = 0; i < tp2.count; i++) tp2.setXYZ(i, tp2.getX(i) + tn2.getX(i) * 0.044, tp2.getY(i) + tn2.getY(i) * 0.044, tp2.getZ(i) + tn2.getZ(i) * 0.044);
      tailMesh.add(new THREE.Mesh(tailOutlineGeo, outlineMat));
      tailPivot.add(tailMesh);

      const shieldAura = new THREE.Mesh(new THREE.SphereGeometry(2.5,20,16), new THREE.MeshBasicMaterial({ color:0x2dd4bf, transparent:true, opacity:0.22, side:THREE.DoubleSide, depthWrite:false })); shieldAura.position.y=2.2; shieldAura.visible=false; avatar.add(shieldAura);
      const skateGroup = new THREE.Group(); const sDeck=new THREE.Mesh(new THREE.CylinderGeometry(0.95,0.95,0.16,20),new THREE.MeshStandardMaterial({color:0x0ea5e9,metalness:0.7,roughness:0.2})); sDeck.scale.set(1.15,1,2.35); sDeck.position.y=0.24; skateGroup.add(sDeck); skateGroup.visible=false; avatarRoot.add(skateGroup);
      const rocketGroup = new THREE.Group(); rocketGroup.position.set(0,1.35,-1.05);
      [-0.42,0.42].forEach(rx=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(0.24,0.28,1.25,12),new THREE.MeshStandardMaterial({color:0xe2e8f0,metalness:0.75}));c.position.x=rx;rocketGroup.add(c);const n=new THREE.Mesh(new THREE.ConeGeometry(0.24,0.42,12),new THREE.MeshStandardMaterial({color:0xfb7185}));n.position.set(rx,0.82,0);rocketGroup.add(n);const f=new THREE.Mesh(new THREE.ConeGeometry(0.22,1.35,8),new THREE.MeshBasicMaterial({color:0x67e8f9}));f.rotation.x=Math.PI;f.position.set(rx,-1.18,0);rocketGroup.add(f);});
      rocketGroup.visible=false; bodyGroup.add(rocketGroup);

      // ============================================================
      // 11 TAILORED OUTFITS + AUTO WINTER/SPACE GEAR
      // ============================================================
      function makeFabric(c1,c2){return makeTex(256,256,ctx=>{const g=ctx.createLinearGradient(0,0,256,256);g.addColorStop(0,c1);g.addColorStop(0.5,c2);g.addColorStop(1,c1);ctx.fillStyle=g;ctx.fillRect(0,0,256,256);});}
      // v3.33 fit audit vs torso lathe (x*1.04, z*0.74, outline +3.2%): every coat radius now clears
      // the torso outline at its height, so jackets/hoodie/vest sit ON the body, never sunk into it.
      const coatProf = [new THREE.Vector2(0.90,0.14),new THREE.Vector2(1.14,0.38),new THREE.Vector2(1.22,0.78),new THREE.Vector2(1.18,1.24),new THREE.Vector2(1.08,1.60),new THREE.Vector2(0.96,1.86),new THREE.Vector2(0.84,2.02)];
      const OUTFITS = [
        { id:'classic', name:'Classic', tag:'Default', grad:'linear-gradient(135deg,#c41c24,#7f1d1d)', icon:'<circle cx="12" cy="12" r="7" stroke="#fde047" stroke-width="2" fill="none"/>' },
        { id:'royal_jacket', name:'Royal Jacket', tag:'Fitted', grad:'linear-gradient(135deg,#312e81,#0f766e)', icon:'<path d="M12 3l6 4v11l-6 3-6-3V7l6-4z" stroke="#e0f2fe" stroke-width="2" fill="none"/>' },
        { id:'super_cape', name:'Super Cape', tag:'Flowing', grad:'linear-gradient(135deg,#be123c,#4c1d95)', icon:'<path d="M6 5h12l2 15-8-3-8 3 2-15z" stroke="#fda4af" stroke-width="2" fill="none"/>' },
        { id:'sky_scarf', name:'Winter Scarf', tag:'Snow Auto', grad:'linear-gradient(135deg,#0891b2,#67e8f9)', icon:'<path d="M5 9h14v4H5zM14 13v7" stroke="#fff" stroke-width="2" fill="none"/>' },
        { id:'star_hoodie', name:'Star Hoodie', tag:'Sporty', grad:'linear-gradient(135deg,#0d9488,#1e3a8a)', icon:'<path d="M6 8a6 6 0 0 1 12 0v10H6V8z" stroke="#5eead4" stroke-width="2" fill="none"/>' },
        { id:'cyber_vest', name:'Cyber Vest', tag:'Sci-Fi', grad:'linear-gradient(135deg,#0f172a,#0284c7)', icon:'<polygon points="12 3 19 8 17 20 7 20 5 8" stroke="#38bdf8" stroke-width="2" fill="none"/>' },
        { id:'party_hat', name:'Party Hat', tag:'Festive', grad:'linear-gradient(135deg,#06b6d4,#a855f7)', icon:'<path d="M12 3l7 16H5l7-16z" stroke="#f0abfc" stroke-width="2" fill="none"/>' },
        { id:'star_glasses', name:'Star Glasses', tag:'Sleek', grad:'linear-gradient(135deg,#0ea5e9,#6366f1)', icon:'<circle cx="8" cy="12" r="3" stroke="#67e8f9" stroke-width="2" fill="none"/><circle cx="16" cy="12" r="3" stroke="#67e8f9" stroke-width="2" fill="none"/>' },
        { id:'prince_crown', name:'Royal Crown', tag:'Crown', grad:'linear-gradient(135deg,#38bdf8,#818cf8)', icon:'<path d="M3 18l3-9 6 5 6-5 3 9H3z" stroke="#e0f2fe" stroke-width="2" fill="none"/>' },
        { id:'wizard_hat', name:'Astral Hat', tag:'Mystic', grad:'linear-gradient(135deg,#4338ca,#1e1b4b)', icon:'<path d="M3 18h18M7 18l5-14 5 14" stroke="#c4b5fd" stroke-width="2" fill="none"/>' },
        { id:'space_helmet', name:'Space Visor', tag:'Solar Auto', grad:'linear-gradient(135deg,#0f172a,#38bdf8)', icon:'<circle cx="12" cy="12" r="8" stroke="#bae6fd" stroke-width="2" fill="none"/>' }
      ];
      const outfitMeshes = {};
      // v3.33: sleeves/caps are parented to the arm pivots themselves, so they follow the arms in
      // idle, dress-room rotate, run, jump, duck and lean. Torso/head pieces stay on bodyGroup/headGroup.
      const heSleeveSets={};
      function heAddSleeves(id,mat,full){
        const set=[];
        [leftArm,rightArm].forEach(arm=>{
          const cap=new THREE.Mesh(new THREE.SphereGeometry(0.28,14,12),mat);
          cap.scale.set(1,0.92,1); cap.position.y=-0.04; arm.shoulderPivot.add(cap); set.push(cap);
          if(full){
            const up=new THREE.Mesh(new THREE.CylinderGeometry(0.265,0.23,0.80,14),mat);
            up.position.y=-0.36; arm.shoulderPivot.add(up); set.push(up);
            const fo=new THREE.Mesh(new THREE.CylinderGeometry(0.225,0.20,0.52,14),mat);
            fo.position.y=-0.24; arm.elbowPivot.add(fo); set.push(fo);
            const cuff=new THREE.Mesh(new THREE.TorusGeometry(0.205,0.045,8,18),mat);
            cuff.rotation.x=Math.PI/2; cuff.position.y=-0.48; arm.elbowPivot.add(cuff); set.push(cuff);
          }
        });
        set.forEach(m=>m.visible=false); heSleeveSets[id]=set;
      }
      function heBarBetween(a,b,r,mat){
        const dir=new THREE.Vector3().subVectors(b,a), len=dir.length();
        const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,len,8),mat);
        m.position.copy(a).addScaledVector(dir,0.5);
        m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir.normalize());
        return m;
      }
      const royalMat=new THREE.MeshStandardMaterial({map:makeFabric('#1e1b4b','#312e81'),roughness:0.42,metalness:0.25,side:THREE.DoubleSide});
      const rG=new THREE.Group(),rg=new THREE.LatheGeometry(coatProf,34,Math.PI*0.28,Math.PI*1.44);rg.scale(1.045,1,0.76);rg.rotateY(Math.PI);rG.add(new THREE.Mesh(rg,royalMat));
      const rCollar=new THREE.Mesh(new THREE.TorusGeometry(0.78,0.10,10,30),royalMat);rCollar.rotation.x=Math.PI/2+0.05;rCollar.scale.set(1.08,0.82,1);rCollar.position.set(0,2.0,0.02);rG.add(rCollar);
      bodyGroup.add(rG);outfitMeshes.royal_jacket=rG;heAddSleeves('royal_jacket',royalMat,true);
      // Cape: curved drape (wraps the back, flares at the hem) + shoulder pads + neck clasp ring,
      // replacing the old flat plane that cut through the torso and head.
      const capeMat=new THREE.MeshStandardMaterial({map:makeFabric('#9f1239','#be123c'),side:THREE.DoubleSide});
      const cG=new THREE.Group();cG.position.set(0,2.04,-0.58);
      const cg=new THREE.PlaneGeometry(1.9,2.15,10,12);cg.translate(0,-1.075,0);
      const cgp=cg.attributes.position;
      for(let i=0;i<cgp.count;i++){const cx=cgp.getX(i),cy=cgp.getY(i),ct=-cy/2.15;
        cgp.setX(i,cx*(1+0.12*ct));
        cgp.setZ(i,-0.30*(1-Math.pow(cx/0.95,2))-0.42*ct*ct);}
      cg.computeVertexNormals();cG.add(new THREE.Mesh(cg,capeMat));
      [-1,1].forEach(sd=>{const pad=new THREE.Mesh(new THREE.SphereGeometry(0.30,14,12),capeMat);
        pad.scale.set(1.15,0.62,1.05);pad.position.set(sd*0.88,-0.06,0.30);cG.add(pad);});
      const clasp=new THREE.Mesh(new THREE.TorusGeometry(0.80,0.035,8,30),new THREE.MeshBasicMaterial({color:0xf5c451}));
      clasp.rotation.x=Math.PI/2+0.05;clasp.scale.set(1.08,0.82,1);clasp.position.set(0,-0.06,0.60);cG.add(clasp);
      bodyGroup.add(cG);outfitMeshes.super_cape=cG;
      // Scarf: ring hugs the neck (was floating in front), tail lies on the chest.
      const scarfMat=new THREE.MeshStandardMaterial({color:0x22d3ee,roughness:0.6});
      const sfG=new THREE.Group();const sc=new THREE.Mesh(new THREE.TorusGeometry(0.74,0.15,10,28),scarfMat);sc.rotation.x=Math.PI/2+0.06;sc.scale.set(1.08,0.84,1);sc.position.set(0,2.0,0.04);sfG.add(sc);
      const scTail=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.95,0.13),scarfMat);scTail.position.set(0.34,1.48,0.74);scTail.rotation.set(-0.08,0,0.06);sfG.add(scTail);
      for(let i=0;i<3;i++){const fr=new THREE.Mesh(new THREE.BoxGeometry(0.09,0.16,0.05),scarfMat);fr.position.set(0.22+i*0.13,0.95,0.78);sfG.add(fr);}
      bodyGroup.add(sfG);outfitMeshes.sky_scarf=sfG;
      const hoodieMat=new THREE.MeshStandardMaterial({map:makeFabric('#0f766e','#14b8a6'),side:THREE.DoubleSide});
      const hG=new THREE.Group(),hg2=new THREE.LatheGeometry(coatProf,34,Math.PI*0.26,Math.PI*1.48);hg2.scale(1.045,1,0.76);hg2.rotateY(Math.PI);hG.add(new THREE.Mesh(hg2,hoodieMat));
      const hood=new THREE.Mesh(new THREE.SphereGeometry(0.62,18,14),hoodieMat);hood.scale.set(1.15,0.75,0.62);hood.position.set(0,2.02,-0.52);hG.add(hood);
      const hoodRim=new THREE.Mesh(new THREE.TorusGeometry(0.55,0.11,10,26),hoodieMat);hoodRim.rotation.x=Math.PI/2+0.35;hoodRim.scale.set(1.12,0.85,1);hoodRim.position.set(0,2.08,-0.34);hG.add(hoodRim);
      const pocket=new THREE.Mesh(new THREE.BoxGeometry(0.85,0.42,0.12),hoodieMat);pocket.position.set(0,0.62,0.88);pocket.rotation.x=-0.10;hG.add(pocket);
      bodyGroup.add(hG);outfitMeshes.star_hoodie=hG;heAddSleeves('star_hoodie',hoodieMat,true);
      const vestMat=new THREE.MeshStandardMaterial({map:makeFabric('#0f172a','#1e293b'),metalness:0.65,side:THREE.DoubleSide});
      const cyG=new THREE.Group(),cyg=new THREE.LatheGeometry(coatProf,34,Math.PI*0.3,Math.PI*1.4);cyg.scale(1.05,0.96,0.77);cyg.rotateY(Math.PI);cyG.add(new THREE.Mesh(cyg,vestMat));
      bodyGroup.add(cyG);outfitMeshes.cyber_vest=cyG;heAddSleeves('cyber_vest',vestMat,false);
      // Party hat: base seated into the head top (was floating above it) + brim ring + pom.
      const pG=new THREE.Group();pG.position.set(0.08,0.74,0.02);pG.rotation.z=-0.16;
      const pc=new THREE.Mesh(new THREE.ConeGeometry(0.56,1.28,22,4,true),new THREE.MeshStandardMaterial({map:makeFabric('#0891b2','#a855f7'),side:THREE.DoubleSide}));pc.position.y=0.6;pG.add(pc);
      const pBrim=new THREE.Mesh(new THREE.TorusGeometry(0.54,0.055,8,24),new THREE.MeshStandardMaterial({color:0xf0abfc,roughness:0.5}));pBrim.rotation.x=Math.PI/2;pBrim.position.y=0.02;pG.add(pBrim);
      const pom=new THREE.Mesh(new THREE.SphereGeometry(0.13,12,10),new THREE.MeshStandardMaterial({color:0xfde047,roughness:0.6}));pom.position.y=1.28;pG.add(pom);
      headGroup.add(pG);outfitMeshes.party_hat=pG;
      // Glasses: lenses on the face (was floating 0.12 in front) + bridge + temples to the ears.
      const glG=new THREE.Group();glG.position.set(0,0.26,0.90);
      const glMat=new THREE.MeshBasicMaterial({color:0x38bdf8});
      function sl(xo){const m=new THREE.Mesh(new THREE.TorusGeometry(0.28,0.05,8,16),glMat);m.position.x=xo;return m;}
      glG.add(sl(-0.36),sl(0.36));
      const bridge=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.04,0.22,8),glMat);bridge.rotation.z=Math.PI/2;bridge.position.y=0.04;glG.add(bridge);
      [-1,1].forEach(sd=>glG.add(heBarBetween(new THREE.Vector3(sd*0.62,0.06,0),new THREE.Vector3(sd*1.16,0.10,-0.82),0.035,glMat)));
      headGroup.add(glG);outfitMeshes.star_glasses=glG;
      // Crown: lowered and widened so the band sits on the head, points + gems on the rim.
      const crG=new THREE.Group();crG.position.set(0,0.86,0.02);
      const crMat=new THREE.MeshStandardMaterial({color:0x38bdf8,metalness:0.85,side:THREE.DoubleSide});
      crG.add(new THREE.Mesh(new THREE.CylinderGeometry(0.66,0.60,0.34,20,1,true),crMat));
      const crBand=new THREE.Mesh(new THREE.TorusGeometry(0.61,0.05,8,26),new THREE.MeshBasicMaterial({color:0xf5c451}));crBand.rotation.x=Math.PI/2;crBand.position.y=-0.16;crG.add(crBand);
      for(let i=0;i<8;i++){const a=i/8*Math.PI*2;const pt=new THREE.Mesh(new THREE.ConeGeometry(0.13,0.30,8),crMat);
        pt.position.set(Math.sin(a)*0.62,0.30,Math.cos(a)*0.62);crG.add(pt);
        const gem=new THREE.Mesh(new THREE.SphereGeometry(0.055,10,8),new THREE.MeshBasicMaterial({color:i%2?0xfb7185:0xfde047}));
        gem.position.set(Math.sin(a)*0.65,0.02,Math.cos(a)*0.65);crG.add(gem);}
      headGroup.add(crG);outfitMeshes.prince_crown=crG;
      // Wizard hat: lowered, brim inner edge overlaps the head (no floating gap), band on the cone.
      const wG=new THREE.Group();wG.position.set(0,0.80,-0.02);const wm=new THREE.MeshStandardMaterial({map:makeFabric('#312e81','#4338ca'),side:THREE.DoubleSide});
      const wb=new THREE.Mesh(new THREE.RingGeometry(0.45,1.42,28),wm);wb.rotation.x=-Math.PI/2;wb.rotation.z=0.04;wG.add(wb);
      const wc=new THREE.Mesh(new THREE.ConeGeometry(0.68,1.65,20),wm);wc.position.set(0.08,0.80,-0.06);wc.rotation.z=-0.18;wG.add(wc);
      const wBand=new THREE.Mesh(new THREE.TorusGeometry(0.64,0.06,8,26),new THREE.MeshBasicMaterial({color:0xf5c451}));wBand.rotation.x=Math.PI/2;wBand.position.set(0.03,0.05,-0.03);wG.add(wBand);
      headGroup.add(wG);outfitMeshes.wizard_hat=wG;
      // Space visor: bubble brought in to the head + neck ring seated on the collar + side pods.
      const spG=new THREE.Group();const dm=new THREE.Mesh(new THREE.SphereGeometry(1.30,24,18),new THREE.MeshStandardMaterial({color:0xbae6fd,transparent:true,opacity:0.24,roughness:0.06,metalness:0.6,side:THREE.DoubleSide,depthWrite:false}));dm.scale.set(1.08,0.92,0.94);spG.add(dm);
      const neckRing=new THREE.Mesh(new THREE.TorusGeometry(0.78,0.09,10,28),new THREE.MeshStandardMaterial({color:0xe2e8f0,metalness:0.7,roughness:0.3}));neckRing.rotation.x=Math.PI/2;neckRing.scale.set(1.08,0.86,1);neckRing.position.y=-0.92;spG.add(neckRing);
      [-1,1].forEach(sd=>{const pod=new THREE.Mesh(new THREE.SphereGeometry(0.20,12,10),neckRing.material);pod.position.set(sd*1.34,-0.55,0);spG.add(pod);});
      headGroup.add(spG);outfitMeshes.space_helmet=spG;
      // v3.33 dizzy stars: self-built 3D stars circling above the head (hit / swipe past last lane).
      const heDizzy=new THREE.Group();heDizzy.visible=false;scene.add(heDizzy);
      const heStarShape=new THREE.Shape();
      for(let i=0;i<10;i++){const a=i/10*Math.PI*2-Math.PI/2,r=i%2?0.075:0.17;
        const px=Math.cos(a)*r,py=Math.sin(a)*r;if(i===0)heStarShape.moveTo(px,py);else heStarShape.lineTo(px,py);}
      heStarShape.closePath();
      const heStarGeo=new THREE.ExtrudeGeometry(heStarShape,{depth:0.05,bevelEnabled:true,bevelThickness:0.015,bevelSize:0.015,bevelSegments:1});heStarGeo.center();
      const heStarMat=new THREE.MeshBasicMaterial({color:0xfde047});
      const heDizzyStars=[];
      for(let i=0;i<5;i++){const st=new THREE.Mesh(heStarGeo,heStarMat);heDizzy.add(st);heDizzyStars.push(st);}
      let heDizzyTimer=0,heDizzyDur=1;
      function heShowDizzy(dur){heDizzyTimer=dur;heDizzyDur=dur;heDizzy.visible=true;}
      function heHideDizzy(){heDizzyTimer=0;heDizzy.visible=false;}
      function heUpdateDizzy(dt,elapsed){
        if(heDizzyTimer<=0){if(heDizzy.visible)heDizzy.visible=false;return;}
        if(gameState==='paused')return;
        heDizzyTimer-=dt;
        if(heDizzyTimer<=0||(gameState!=='playing'&&gameState!=='gameover')){heHideDizzy();return;}
        const fade=Math.min(1,heDizzyTimer/0.25,(heDizzyDur-heDizzyTimer)/0.08+0.25);
        heDizzy.position.set(playerX,playerY+(duckTimer>0?1.98:3.10)+Math.sin(elapsed*7)*0.05,0);
        heDizzy.rotation.y=elapsed*6.5;
        for(let i=0;i<heDizzyStars.length;i++){const a=i/heDizzyStars.length*Math.PI*2,st=heDizzyStars[i];
          st.position.set(Math.cos(a)*0.55,Math.sin(elapsed*9+i*1.7)*0.07,Math.sin(a)*0.55);
          st.rotation.set(0,-a,elapsed*4+i);
          const sc2=fade*(0.9+0.25*Math.sin(elapsed*10+i*2.1));st.scale.setScalar(Math.max(0.01,sc2));}
      }

      function applyOutfitVisuals(id){Object.keys(outfitMeshes).forEach(k=>outfitMeshes[k].visible=(k===id));Object.keys(heSleeveSets).forEach(k=>heSleeveSets[k].forEach(m=>m.visible=(k===id)));}
      function applyOutfit(id){saveData.outfit=id;persistSave();applyOutfitVisuals(id);document.querySelectorAll('#dress-tray .tray-card').forEach(c=>{c.classList.toggle('active',c.dataset.outfit===id);c.querySelector('.tray-tag').textContent=c.dataset.outfit===id?tr('Equipped'):tr(c.dataset.tag);});}
      applyOutfit(saveData.outfit||'classic');

      const dressTray=document.getElementById('dress-tray');
      OUTFITS.forEach(o=>{const card=document.createElement('button');card.type='button';card.className='tray-card'+(saveData.outfit===o.id?' active':'');card.dataset.outfit=o.id;card.dataset.tag=o.tag;card.dataset.titleEn=o.name;card.title=tr(o.name);card.innerHTML=`<div class="tray-swatch" style="background:${o.grad}"><svg width="46" height="46" viewBox="0 0 48 48">${heItemIcon('outfits',o)}</svg></div><div class="tray-name">${tr(o.name)}</div><div class="tray-tag">${saveData.outfit===o.id?tr('Equipped'):tr(o.tag)}</div>`;card.addEventListener('click',()=>{AudioEngine.unlock();AudioEngine.playEquip();applyOutfit(o.id);spawnBurst(0,2.2,0,0x67e8f9,12);});dressTray.appendChild(card);});

      // Environment Switcher WITH AUTO OUTFIT!
      function applyEnvironment(envId, announce=false) {
        activeEnvId = envId;
        skyMat.map = skyTextures[envId] || skyTextures.solar; skyMat.needsUpdate = true;
        sharedRoadMat.map = roadTextures[envId] || roadTextures.solar; sharedRoadMat.needsUpdate = true;
        const isCity = envId==='city_day'||envId==='city_night', isVil = envId==='village_day'||envId==='village_night';
        bldgMats.forEach(m=>{m.map=envId==='city_night'?bldgWinNight:bldgWinDay;m.needsUpdate=true;});
        cityLampBulbs.forEach(b=>b.material.color.setHex(envId==='city_night'?0xfef08a:0xe2e8f0));
        villageLanternBulbs.forEach(w=>w.material.color.setHex(envId==='village_night'?0xfde047:0xbae6fd));
        segments.forEach(seg => {
          seg.userData.villageGroup.children.forEach(ch => {
            if (ch.userData && ch.userData.dayOnly) ch.visible = (envId === 'village_day');
            if (ch.userData && ch.userData.nightTorch) ch.visible = (envId === 'village_night');
          });
        });
        if(envId==='solar'){scene.fog=new THREE.FogExp2(0x0b102c,0.0075);hemiLight.intensity=0.82;planetGroup.visible=true;weatherPoints.visible=true;weatherMat.color.setHex(0xa5f3fc);weatherMat.size=0.25;}
        else if(envId==='city_day'){scene.fog=new THREE.FogExp2(0xbae6fd,0.0075);hemiLight.intensity=1.02;sharedBankMat.color.setHex(0x475569);planetGroup.visible=false;weatherPoints.visible=false;}
        else if(envId==='city_night'){scene.fog=new THREE.FogExp2(0x0b122c,0.01);hemiLight.intensity=0.7;sharedBankMat.color.setHex(0x1e293b);planetGroup.visible=false;weatherPoints.visible=false;}
        else if(envId==='village_day'){scene.fog=new THREE.FogExp2(0xcffafe,0.008);hemiLight.intensity=1;sharedBankMat.color.setHex(0x15803d);planetGroup.visible=false;weatherPoints.visible=false;}
        else if(envId==='village_night'){scene.fog=new THREE.FogExp2(0x052420,0.011);hemiLight.intensity=0.65;sharedBankMat.color.setHex(0x064e3b);planetGroup.visible=false;weatherPoints.visible=false;}
        else{scene.fog=new THREE.FogExp2(0xe0f2fe,0.0095);hemiLight.intensity=1.02;sharedBankMat.color.setHex(0xf1f5f9);planetGroup.visible=false;weatherPoints.visible=true;weatherMat.color.setHex(0xffffff);weatherMat.size=0.36;}
        segments.forEach(s=>{s.userData.bankGroup.visible=(envId!=='solar');s.userData.railGroup.visible=!isVil;s.userData.cityGroup.visible=isCity;s.userData.villageGroup.visible=isVil;s.userData.snowGroup.visible=(envId==='snow');s.userData.solarGroup.visible=(envId==='solar');}); if(heQuality>=2)weatherPoints.visible=false;

        // Auto-equip themed outfit ONLY if World Auto-Gear toggle is ON
        if (saveData.autoOutfit) {
          if (envId === 'snow') applyOutfitVisuals('sky_scarf');
          else if (envId === 'solar') applyOutfitVisuals('space_helmet');
          else applyOutfitVisuals(saveData.outfit || 'classic');
        } else {
          applyOutfitVisuals(saveData.outfit || 'classic');
        }
        if (typeof applyAccessories === 'function') applyAccessories();

        const meta=ENVIRONMENTS.find(e=>e.id===envId), label=meta?tr(meta.name):envId;
        document.getElementById('hud-env-badge').textContent=label;
        document.getElementById('home-env-chip').textContent=saveData.worldMode==='seasonal'?`${tr('Seasonal')} · ${label}`:label;
        if(announce) showPopup(label,'#a5f3fc');
      }
      applyEnvironment(activeEnvId, false);

      const worldTray=document.getElementById('world-tray');
      ENVIRONMENTS.forEach(env=>{const card=document.createElement('button');card.type='button';card.className='tray-card'+(saveData.worldMode===env.id?' active':'');card.dataset.world=env.id;card.dataset.tag=env.tag;card.dataset.enName=env.name;card.dataset.enTag=env.tag;card.dataset.titleEn=env.name;card.title=tr(env.name);card.innerHTML=`<div class="tray-swatch" style="background:${env.grad}"><svg width="24" height="24" viewBox="0 0 24 24">${env.icon}</svg></div><div class="tray-name">${tr(env.name)}</div><div class="tray-tag">${saveData.worldMode===env.id?tr('Selected'):tr(env.tag)}</div>`;card.addEventListener('click',()=>{AudioEngine.unlock();AudioEngine.playButton();saveData.worldMode=env.id;persistSave();document.querySelectorAll('#world-tray .tray-card').forEach(c=>{c.classList.toggle('active',c.dataset.world===env.id);c.querySelector('.tray-tag').textContent=c.dataset.world===env.id?tr('Selected'):tr(c.dataset.enTag||c.dataset.tag);});applyEnvironment(env.id==='seasonal'?SEASONAL_ORDER[0]:env.id,true);});worldTray.appendChild(card);});

      // ============================================================
      // COINS, POWER-UPS & ENVIRONMENT-SPECIFIC OBSTACLES
      // ============================================================
      const coinLogoCanvas=document.createElement('canvas');coinLogoCanvas.width=256;coinLogoCanvas.height=256;const coinLogoCtx=coinLogoCanvas.getContext('2d');const coinLogoTex=new THREE.CanvasTexture(coinLogoCanvas);coinLogoTex.encoding=THREE.LinearEncoding;let uploadedLogoImg=null;try{const _gl=window.__heGameLogo;if(_gl&&_gl.url){const _im=new Image();_im.crossOrigin='anonymous';_im.onload=()=>{uploadedLogoImg=_im;saveData.logoCrop={zoom:_gl.crop.zoom,ox:(_gl.crop.x-50)/100,oy:(_gl.crop.y-50)/100};renderCoinLogo();};_im.src=_gl.url;}}catch(e){}const previewCtx=document.getElementById('coin-logo-preview').getContext('2d');
      let heCoinAdminCrop=null, heCoinManual=false;
      function heRefreshCoinLogo(){
        try{
          const cfg=(typeof heLiveConfig!=='undefined'&&heLiveConfig)||{};
          const crop=(typeof normalizeHeLogoCrop==='function')?normalizeHeLogoCrop(cfg.logoCrop):{zoom:1.5,x:50,y:50};
          heCoinAdminCrop=crop;
          let url=cfg.logoUrl||''; if(!url){const di=document.querySelector('.custom-logo-placeholder img'); if(di)url=di.src;}
          if(url&&!heCoinManual&&window.__heGameLogoUrl!==url){
            window.__heGameLogoUrl=url; const im=new Image(); im.crossOrigin='anonymous';
            im.onload=()=>{uploadedLogoImg=im;renderCoinLogo();}; im.onerror=()=>{renderCoinLogo();}; im.src=url;
          }
        }catch(e){}
        renderCoinLogo();
      }
      function renderCoinLogo(){const W=256,c=saveData.logoCrop||{zoom:1,ox:0,oy:0};coinLogoCtx.clearRect(0,0,W,W);coinLogoCtx.save();coinLogoCtx.beginPath();coinLogoCtx.arc(128,128,128,0,Math.PI*2);coinLogoCtx.clip();if(uploadedLogoImg){coinLogoCtx.fillStyle='#0f172a';coinLogoCtx.fillRect(0,0,W,W);const bs=Math.max(W/uploadedLogoImg.width,W/uploadedLogoImg.height),dw0=uploadedLogoImg.width*bs,dh0=uploadedLogoImg.height*bs;let dw,dh,dx,dy;
        if(!heCoinManual&&heCoinAdminCrop){/* exact admin crop: object-fit cover + object-position x%/y% + scale(zoom) about x%/y% origin, same as the website logo */
          const z=heCoinAdminCrop.zoom,x=heCoinAdminCrop.x/100,y=heCoinAdminCrop.y/100;
          const left0=(W-dw0)*x,top0=(W-dh0)*y; dw=dw0*z;dh=dh0*z; dx=x*W+(left0-x*W)*z; dy=y*W+(top0-y*W)*z;
        }else{dw=dw0*c.zoom;dh=dh0*c.zoom;dx=(W-dw)/2+c.ox*W;dy=(W-dh)/2+c.oy*W;}
        coinLogoCtx.drawImage(uploadedLogoImg,dx,dy,dw,dh);}else{const g=coinLogoCtx.createRadialGradient(128,110,14,128,128,128);g.addColorStop(0,'#1e3a8a');g.addColorStop(1,'#0b1026');coinLogoCtx.fillStyle=g;coinLogoCtx.fillRect(0,0,W,W);coinLogoCtx.strokeStyle='#38bdf8';coinLogoCtx.lineWidth=10;coinLogoCtx.beginPath();coinLogoCtx.arc(128,128,106,0,Math.PI*2);coinLogoCtx.stroke();coinLogoCtx.fillStyle='#e0f2fe';coinLogoCtx.font='900 72px Outfit,sans-serif';coinLogoCtx.textAlign='center';coinLogoCtx.textBaseline='middle';coinLogoCtx.fillText('R',128,132);}coinLogoCtx.restore();coinLogoTex.needsUpdate=true;previewCtx.clearRect(0,0,256,256);previewCtx.drawImage(coinLogoCanvas,0,0);}
      heRefreshCoinLogo();

      const coinRimMat=new THREE.MeshStandardMaterial({color:0xf5c451,metalness:0.88,roughness:0.2}),coinFaceMat=new THREE.MeshBasicMaterial({map:coinLogoTex}),coinBodyGeo=new THREE.CylinderGeometry(0.56,0.56,0.14,22);coinBodyGeo.rotateX(Math.PI/2);const coinRimGeo=new THREE.TorusGeometry(0.56,0.06,8,22),coinFaceGeo=new THREE.CircleGeometry(0.5,22);
      function buildCoin(){const g=new THREE.Group();g.add(new THREE.Mesh(coinBodyGeo,coinRimMat));g.add(new THREE.Mesh(coinRimGeo,coinRimMat));const ff=new THREE.Mesh(coinFaceGeo,coinFaceMat);ff.position.z=0.075;g.add(ff);const fb=new THREE.Mesh(coinFaceGeo,coinFaceMat);fb.position.z=-0.075;fb.rotation.y=Math.PI;g.add(fb);return g;}

      const PU_META={life:{label:'Extra Life',dur:0,css:'#fb7185',icon:'<path d="M12 21s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z" fill="#fb7185"/>'},shield:{label:'Shield',dur:10,css:'#2dd4bf',icon:'<path d="M12 2l8 4v6c0 5-3.5 9.5-8 10-4.5-.5-8-5-8-10V6l8-4z" stroke="#2dd4bf" stroke-width="2" fill="none"/>'},magnet:{label:'Magnet',dur:9,css:'#a78bfa',icon:'<path d="M6 3v8a6 6 0 0 0 12 0V3" stroke="#a78bfa" stroke-width="2.2" fill="none"/>'},skate:{label:'Hover Skate',dur:14,css:'#38bdf8',icon:'<rect x="3" y="13" width="18" height="4" rx="2" stroke="#38bdf8" stroke-width="2" fill="none"/>'},rocket:{label:'Rocket Fly',dur:5.5,css:'#67e8f9',icon:'<path d="M12 2l4 7v7l-4 4-4-4V9l4-7z" stroke="#67e8f9" stroke-width="2" fill="none"/>'},double:{label:'2x Coins',dur:10,css:'#f5c451',icon:'<circle cx="9" cy="12" r="5" stroke="#f5c451" stroke-width="2" fill="none"/>'},slow:{label:'Slow Curse!',dur:4.5,css:'#e879f9',isBad:true,icon:'<circle cx="12" cy="12" r="9" stroke="#e879f9" stroke-width="2" fill="none"/>'}};
      const heartShape=new THREE.Shape();heartShape.moveTo(0,-0.45);heartShape.bezierCurveTo(0.55,-0.08,0.68,0.42,0.34,0.58);heartShape.bezierCurveTo(0.14,0.68,0,0.48,0,0.32);heartShape.bezierCurveTo(0,0.48,-0.14,0.68,-0.34,0.58);heartShape.bezierCurveTo(-0.68,0.42,-0.55,-0.08,0,-0.45);
      const heartGeo=new THREE.ExtrudeGeometry(heartShape,{depth:0.24,bevelEnabled:true,bevelThickness:0.06,bevelSize:0.05,bevelSegments:1});heartGeo.center();
      const shieldShape=new THREE.Shape();shieldShape.moveTo(0,0.62);shieldShape.lineTo(0.52,0.38);shieldShape.lineTo(0.46,-0.15);shieldShape.quadraticCurveTo(0.28,-0.52,0,-0.68);shieldShape.quadraticCurveTo(-0.28,-0.52,-0.46,-0.15);shieldShape.lineTo(-0.52,0.38);shieldShape.closePath();
      const shieldGeo=new THREE.ExtrudeGeometry(shieldShape,{depth:0.14,bevelEnabled:true,bevelThickness:0.05,bevelSize:0.04,bevelSegments:1});shieldGeo.center();
      function buildPowerUp(t){const g=new THREE.Group();if(t==='life')g.add(new THREE.Mesh(heartGeo,CM('puLife',()=>new THREE.MeshStandardMaterial({color:0xfb7185,emissive:0xbe123c,emissiveIntensity:0.35}))));else if(t==='shield')g.add(new THREE.Mesh(shieldGeo,CM('puShield',()=>new THREE.MeshStandardMaterial({color:0x2dd4bf,metalness:0.7}))));else if(t==='rocket'){g.add(new THREE.Mesh(CG('puRocket',()=>new THREE.CylinderGeometry(0.22,0.26,0.9,9)),CM('puRocket',()=>new THREE.MeshStandardMaterial({color:0xe2e8f0,metalness:0.75}))));const n=new THREE.Mesh(CG('puRocketN',()=>new THREE.ConeGeometry(0.22,0.45,9)),CM('puRocketN',()=>new THREE.MeshStandardMaterial({color:0xfb7185})));n.position.y=0.65;g.add(n);}else if(t==='skate'){const d=new THREE.Mesh(CG('puSkate',()=>new THREE.CylinderGeometry(0.32,0.32,0.1,14)),CM('puSkate',()=>new THREE.MeshStandardMaterial({color:0x38bdf8,metalness:0.7})));d.scale.set(1.1,1,2.6);d.rotation.z=0.25;g.add(d);}else if(t==='magnet'){const a=new THREE.Mesh(CG('puMagnet',()=>new THREE.TorusGeometry(0.42,0.14,7,16,Math.PI)),CM('puMagnet',()=>new THREE.MeshStandardMaterial({color:0xf43f5e})));a.rotation.z=Math.PI;g.add(a);}else if(t==='double'){const c1=buildCoin();c1.scale.setScalar(0.66);c1.position.x=-0.22;g.add(c1);const c2=buildCoin();c2.scale.setScalar(0.66);c2.position.x=0.22;g.add(c2);}else{g.add(new THREE.Mesh(CG('puSlow',()=>new THREE.DodecahedronGeometry(0.48,0)),CM('puSlow',()=>new THREE.MeshStandardMaterial({color:0xc026d3}))));}g.userData={puType:t};return g;}

      // BUILD OBSTACLE BY CURRENT ENVIRONMENT (CITY = REAL CARS, TRUCKS & BUSES!)
      const carPalette = [0x38bdf8, 0xfb7185, 0x2dd4bf, 0xa78bfa, 0xf8fafc];
      function buildRoadObstacle() {
        const g = new THREE.Group();
        let mode = 'jump', height = 1.45, obsType = 'rock';

        if (activeEnvId === 'city_day' || activeEnvId === 'city_night') {
          const r = Math.random();
          const col = carPalette[(Math.random()*carPalette.length)|0];
          const wheelGeo = CG('wheel',()=>{const w=new THREE.CylinderGeometry(0.32,0.32,0.24,12);w.rotateZ(Math.PI/2);return w;});
          const wheelMat = CM('wheel',()=>new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.9 }));
          if (r < 0.48) {
            obsType = 'car'; mode = 'lane'; height = 1.6;
            const lower = new THREE.Mesh(CG('carBody',()=>new THREE.SphereGeometry(1.05,16,11)), CM('car'+col,()=>new THREE.MeshStandardMaterial({ color: col, metalness: 0.65, roughness: 0.22 })));
            lower.scale.set(0.95, 0.48, 1.92); lower.position.y = 0.62; g.add(lower);
            const cabin = new THREE.Mesh(CG('carCabin',()=>new THREE.SphereGeometry(0.84,14,10)), CM('cabin',()=>new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.85, roughness: 0.12 })));
            cabin.scale.set(0.92, 0.56, 1.18); cabin.position.set(0, 1.05, -0.15); g.add(cabin);
            /* v3.35 car glass: windshield, rear glass, side windows, mirrors, grille */
            const glassMat=CM('carGlass',()=>new THREE.MeshStandardMaterial({color:0x9fd8f2,metalness:0.9,roughness:0.08,transparent:true,opacity:0.82}));
            const shield=new THREE.Mesh(CG('windshield',()=>new THREE.PlaneGeometry(1.34,0.62)),glassMat);shield.position.set(0,1.12,0.86);shield.rotation.x=-0.42;g.add(shield);
            const rearGlass=new THREE.Mesh(CG('windshield',()=>new THREE.PlaneGeometry(1.34,0.62)),glassMat);rearGlass.position.set(0,1.12,-1.12);rearGlass.rotation.x=0.42;rearGlass.rotation.y=Math.PI;g.add(rearGlass);
            [-1,1].forEach(sd=>{const sw=new THREE.Mesh(CG('sideWin',()=>new THREE.PlaneGeometry(1.5,0.46)),glassMat);sw.position.set(sd*0.79,1.14,-0.15);sw.rotation.y=sd*Math.PI/2;g.add(sw);
              const mir=new THREE.Mesh(CG('mirror',()=>new THREE.BoxGeometry(0.1,0.2,0.3)),CM('mirror',()=>new THREE.MeshStandardMaterial({color:0x1e293b,metalness:0.6,roughness:0.3})));mir.position.set(sd*1.02,1.02,0.72);g.add(mir);});
            const grille=new THREE.Mesh(CG('grille',()=>new THREE.BoxGeometry(0.9,0.22,0.08)),CM('grille',()=>new THREE.MeshStandardMaterial({color:0x111827,metalness:0.7,roughness:0.35})));grille.position.set(0,0.52,2.0);g.add(grille);
            [[-0.92,1.15],[0.92,1.15],[-0.92,-1.15],[0.92,-1.15]].forEach(([wx,wz])=>{const w=new THREE.Mesh(wheelGeo,wheelMat);w.position.set(wx,0.32,wz);g.add(w);});
          } else if (r < 0.80) {
            obsType = 'truck'; mode = 'lane'; height = 2.6;
            const cargo = new THREE.Mesh(CG('cargo',()=>new THREE.CylinderGeometry(1.12,1.12,4.2,14)), CM('cargo',()=>new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.42 })));
            cargo.rotation.x = Math.PI/2; cargo.scale.set(0.95, 1, 0.88); cargo.position.set(0, 1.48, -0.6); g.add(cargo);
            const cab = new THREE.Mesh(CG('cab',()=>new THREE.SphereGeometry(0.98,13,9)), CM('cab'+col,()=>new THREE.MeshStandardMaterial({ color: col, metalness: 0.55, roughness: 0.28 })));
            cab.scale.set(0.96, 0.86, 0.92); cab.position.set(0, 1.05, 1.95); g.add(cab);
            const tGlass=new THREE.Mesh(CG('truckGlass',()=>new THREE.PlaneGeometry(1.45,0.66)),CM('carGlass',()=>new THREE.MeshStandardMaterial({color:0x9fd8f2,metalness:0.9,roughness:0.08,transparent:true,opacity:0.82})));tGlass.position.set(0,1.32,2.82);tGlass.rotation.x=-0.18;g.add(tGlass);
            [-1,1].forEach(sd=>{const sw=new THREE.Mesh(CG('truckSideWin',()=>new THREE.PlaneGeometry(0.9,0.5)),tGlass.material);sw.position.set(sd*0.93,1.3,2.0);sw.rotation.y=sd*Math.PI/2;g.add(sw);});
            [[-0.95,1.8],[0.95,1.8],[-0.95,-1.2],[0.95,-1.2]].forEach(([wx,wz])=>{const w=new THREE.Mesh(wheelGeo,wheelMat);w.position.set(wx,0.32,wz);g.add(w);});
          } else {
            obsType = 'bus'; mode = 'lane'; height = 2.8;
            const bus = new THREE.Mesh(CG('bus',()=>new THREE.CylinderGeometry(1.1,1.1,5.2,14)), CM('bus',()=>new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.3, metalness: 0.45 })));
            bus.rotation.x = Math.PI/2; bus.scale.set(0.98, 1, 1.05); bus.position.y = 1.42; g.add(bus);
            const glass = new THREE.Mesh(CG('busGlass',()=>new THREE.PlaneGeometry(1.9,0.72)), CM('busGlass',()=>new THREE.MeshBasicMaterial({ color: 0xbae6fd })));
            glass.position.set(0, 1.65, 2.62); g.add(glass);
            [-1,1].forEach(sd=>{const bw=new THREE.Mesh(CG('busSideWin',()=>new THREE.PlaneGeometry(4.2,0.62)),CM('carGlass',()=>new THREE.MeshStandardMaterial({color:0x9fd8f2,metalness:0.9,roughness:0.08,transparent:true,opacity:0.82})));bw.position.set(sd*1.09,1.78,0);bw.rotation.y=sd*Math.PI/2;g.add(bw);});
            [[-0.98,1.8],[0.98,1.8],[-0.98,-1.6],[0.98,-1.6]].forEach(([wx,wz])=>{const w=new THREE.Mesh(wheelGeo,wheelMat);w.position.set(wx,0.32,wz);g.add(w);});
          }
          const frontZ=obsType==='car'?2.02:(obsType==='truck'?2.86:2.64), hlY=obsType==='bus'?0.72:0.66;
          [-0.6,0.6].forEach(lx=>{
            const hl=new THREE.Mesh(CG('headlight',()=>new THREE.CylinderGeometry(0.17,0.17,0.09,14)),CM('headlight',()=>new THREE.MeshBasicMaterial({color:0xfff7cc})));
            hl.rotation.x=Math.PI/2;hl.position.set(lx,hlY,frontZ);g.add(hl);
            const glow=new THREE.Mesh(CG('hlGlow',()=>new THREE.CircleGeometry(0.34,16)),CM('hlGlow',()=>new THREE.MeshBasicMaterial({color:0xfde68a,transparent:true,opacity:0.35,depthWrite:false})));
            glow.position.set(lx,hlY,frontZ+0.06);g.add(glow);
            const tl=new THREE.Mesh(CG('taillight',()=>new THREE.BoxGeometry(0.3,0.14,0.08)),CM('taillight',()=>new THREE.MeshBasicMaterial({color:0xef4444})));
            tl.position.set(lx,hlY+0.12,-frontZ);g.add(tl);});
        } else if (activeEnvId === 'village_day' || activeEnvId === 'village_night') {
          if (Math.random() < 0.5) {
            obsType = 'log'; mode = 'jump'; height = 1.15;
            const log = new THREE.Mesh(CG('log',()=>new THREE.CylinderGeometry(0.45,0.48,2.2,9)),CM('log',()=>new THREE.MeshToonMaterial({color:0x5c3d28}))); log.rotation.z=Math.PI/2; log.position.y=0.45; g.add(log);
          } else {
            obsType = 'hay'; mode = 'jump'; height = 1.28;
            const hay = new THREE.Mesh(CG('hay',()=>new THREE.BoxGeometry(1.9,1.1,1.3)),CM('hay',()=>new THREE.MeshToonMaterial({color:0xca8a04}))); hay.position.y=0.55; g.add(hay);
          }
        } else if (activeEnvId === 'solar') {
          if (Math.random() < 0.55) {
            obsType = 'rock'; mode = 'jump'; height = 1.5;
            const m = new THREE.Mesh(CG('rock',()=>new THREE.DodecahedronGeometry(0.95,0)),CM('rock',()=>new THREE.MeshStandardMaterial({color:0x6366f1,emissive:0x312e81,emissiveIntensity:0.4}))); m.position.y=0.8; g.add(m);
          } else {
            obsType = 'storm'; mode = 'duck'; height = 2.9;
            const beam = new THREE.Mesh(CG('beam',()=>new THREE.BoxGeometry(2.3,0.45,0.45)),CM('beam',()=>new THREE.MeshBasicMaterial({color:0x38bdf8}))); beam.position.y=2.15; g.add(beam);
          }
        } else {
          // Snow ice block / frosty arch
          obsType = 'rock'; mode = 'jump'; height = 1.4;
          const ice = new THREE.Mesh(CG('ice',()=>new THREE.BoxGeometry(1.9,1.25,1.2)),CM('ice',()=>new THREE.MeshStandardMaterial({color:0xbae6fd,transparent:true,opacity:0.88,roughness:0.15}))); ice.position.y=0.62; g.add(ice);
        }
        g.userData = { obsType, mode, height, nearMissed:false };
        return g;
      }

      const particles=[],particlePool=[]; const ptGeo=new THREE.OctahedronGeometry(0.16,0);
      function spawnBurst(x,y,z,c,n=10){n=Math.max(3,Math.round(n*(heQuality>=2?0.4:heQuality===1?0.7:1)));for(let i=0;i<n;i++){let m=particlePool.pop();if(!m)m=new THREE.Mesh(ptGeo,new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:1}));m.material.color.setHex(c);m.material.opacity=1;m.position.set(x,y,z);const a=Math.random()*Math.PI*2,sp=2.4+Math.random()*5;m.userData.vx=Math.cos(a)*sp;m.userData.vy=2+Math.random()*4.4;m.userData.vz=(Math.random()-0.5)*4;m.userData.life=0.55+Math.random()*0.25;m.userData.maxLife=0.72;scene.add(m);particles.push(m);}}

      // State
      let gameState='home', laneIdx=1, targetX=0, playerX=0, heLaneFromX=0, heLaneT=1, playerY=0, playerVy=0, isGrounded=true, jumpCount=0, duckTimer=0, stumbleTimer=0, invulnTimer=0, shakeAmt=0;
      let coins=0, distance=0, level=1, lives=3, combo=0, comboTimer=0, spawnTimer=0.65, nextLevelDist=250;
      const HE_LANE_DUR=0.18, HE_SWIPE_PX=14; // v3.33: fixed lane-change duration; swipe fires after 14px of finger travel
      let lastBlink=-1, currentFace='happy', dressTheta=0.25, dressAutoSpin=true, isDragging=false, dragLastX=0;
      const activePU={skate:0,rocket:0,shield:0,magnet:0,double:0,slow:0};
      const PU_KEYS=['skate','rocket','shield','magnet','double','slow']; let hudTimer=0;
      let obstacles=[], collectibles=[], powerUps=[];
      let heFlipT=1; /* v3.35 somersault over vehicles: 0..1 progress, 1 = not flipping */

      function clearEntities(){obstacles.forEach(o=>scene.remove(o));collectibles.forEach(c=>scene.remove(c));powerUps.forEach(p=>scene.remove(p));obstacles=[];collectibles=[];powerUps=[];segments.forEach((s,i)=>s.position.z=18-i*SEG_LEN);}
      function levelSpeedMult(){return Math.min(2.25,1.0+(level-1)*0.14);}

      const heHud={}; let heHudPuSig='__init__',heHudPuFills={};
      function heEl(id){return heHud[id]||(heHud[id]=document.getElementById(id));}
      function heSet(id,v){const e=heEl(id);if(e.__v!==v){e.__v=v;e.textContent=v;}}
      function updateHUD(){
        heSet('hud-coins',coins.toLocaleString());
        heSet('hud-level',String(level));
        heSet('hud-dist',Math.floor(distance)+'m');
        heSet('home-best-score',Math.floor(saveData.bestScore||saveData.bestCoins||0).toLocaleString());
        const le=heEl('hud-lives');if(le.children.length!==3){le.innerHTML='';for(let i=0;i<3;i++)le.insertAdjacentHTML('beforeend',`<svg class="heart-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z"/></svg>`);}
        if(le.__lives!==lives){le.__lives=lives;for(let i=0;i<3;i++)le.children[i].classList.toggle('lost',i>=lives);}
        const comboOn=combo>=3,ce=heEl('hud-combo');
        if(ce.__on!==comboOn){ce.__on=comboOn;ce.classList.toggle('active',comboOn);}
        if(comboOn)heSet('hud-combo-val','x'+Math.min(5,1+Math.floor(combo/6)));
        let sig='';for(let i=0;i<PU_KEYS.length;i++)if(activePU[PU_KEYS[i]]>0)sig+=PU_KEYS[i]+',';
        if(sig!==heHudPuSig){heHudPuSig=sig;heHudPuFills={};let ph='';for(let i=0;i<PU_KEYS.length;i++){const k=PU_KEYS[i];if(activePU[k]>0){const m=PU_META[k];ph+='<div class="pu-bar"><svg viewBox="0 0 24 24">'+m.icon+'</svg><div class="pu-track"><div class="pu-fill" data-pu="'+k+'" style="background:'+m.css+';"></div></div></div>';}}
          heEl('powerup-bars').innerHTML=ph;
          heEl('powerup-bars').querySelectorAll('.pu-fill').forEach(f=>heHudPuFills[f.dataset.pu]=f);}
        for(let i=0;i<PU_KEYS.length;i++){const k=PU_KEYS[i],f=heHudPuFills[k];if(f&&activePU[k]>0)f.style.width=Math.max(0,Math.min(100,(activePU[k]/PU_META[k].dur)*100))+'%';}
      }

      function setScreen(n){['home','hud','countdown','dress','world','pause','gameover'].forEach(id=>document.getElementById(`screen-${id}`).classList.toggle('hidden',id!==n));}
      function showHudOverlay(ov){document.getElementById('screen-home').classList.add('hidden');document.getElementById('screen-dress').classList.add('hidden');document.getElementById('screen-world').classList.add('hidden');document.getElementById('screen-hud').classList.remove('hidden');['countdown','pause','gameover'].forEach(id=>document.getElementById(`screen-${id}`).classList.toggle('hidden',id!==ov));}
      function resetRun(){heFlipT=1;clearEntities();laneIdx=1;targetX=0;playerX=0;heLaneFromX=0;heLaneT=1;heHideDizzy();playerY=0;playerVy=0;isGrounded=true;jumpCount=0;duckTimer=0;stumbleTimer=0;invulnTimer=0;shakeAmt=0;coins=0;distance=0;level=1;nextLevelDist=250;lives=3;combo=0;comboTimer=0;spawnTimer=0.6;seasonalIdx=0;applyEnvironment(saveData.worldMode==='seasonal'?SEASONAL_ORDER[0]:saveData.worldMode,false);currentFace='happy';renderFaceTexture('happy',0);Object.keys(activePU).forEach(k=>activePU[k]=0);skateGroup.visible=false;rocketGroup.visible=false;shieldAura.visible=false;avatarRoot.position.set(0,0,0);avatarRoot.rotation.set(0,Math.PI,0);updateHUD();}
      let cdTimer=null;
      function startCountdown(done){clearInterval(cdTimer);let c=3;const el=document.getElementById('countdown-num');showHudOverlay('countdown');gameState='countdown';el.textContent=c;AudioEngine.playCountdown(false);cdTimer=setInterval(()=>{c--;if(c>0){el.textContent=c;el.style.animation='none';void el.offsetWidth;el.style.animation='pulsePop 0.65s';AudioEngine.playCountdown(false);}else if(c===0){el.textContent=tr('GO!');AudioEngine.playCountdown(true);}else{clearInterval(cdTimer);document.getElementById('screen-countdown').classList.add('hidden');done();}},680);}
      function startGame(){try{if(window.heLogGamePlay)window.heLogGamePlay(0,0,'start');}catch(e){}AudioEngine.unlock();AudioEngine.playButton();resetRun();if(isTouchDevice)document.getElementById('touch-controls').classList.add('enabled');startCountdown(()=>{gameState='playing';});}
      function pauseGame(){if(gameState!=='playing')return;gameState='paused';showHudOverlay('pause');}
      function resumeGame(){if(gameState!=='paused')return;startCountdown(()=>{gameState='playing';});}
      function goHome(){heFlipT=1;clearInterval(cdTimer);clearEntities();heHideDizzy();gameState='home';avatarRoot.position.set(0,0,0);avatarRoot.rotation.set(0,0,0);skateGroup.visible=false;rocketGroup.visible=false;shieldAura.visible=false;document.getElementById('speed-lines').style.opacity='0';heLastVig='';document.getElementById('touch-controls').classList.remove('enabled');setScreen('home');updateHUD();}
      function openDressRoom(){clearInterval(cdTimer);AudioEngine.unlock();gameState='dress';dressTheta=0.28;setScreen('dress');}
      function openWorldRoom(){clearInterval(cdTimer);AudioEngine.unlock();gameState='world';setScreen('world');}
      function triggerGameOver(){gameState='gameover';AudioEngine.playGameOver();document.getElementById('touch-controls').classList.remove('enabled');const score=coins*10+Math.floor(distance);const b=score>(saveData.bestScore||0);if(b)saveData.bestScore=score;if(coins>saveData.bestCoins)saveData.bestCoins=coins;persistSave();try{if(window.heLogGamePlay)window.heLogGamePlay(score,Math.floor(distance),'over');}catch(e){}document.getElementById('go-coins').textContent=coins.toLocaleString();document.getElementById('go-best').textContent=Math.floor(saveData.bestCoins).toLocaleString();document.getElementById('go-level').textContent=level;document.getElementById('go-dist').textContent=`${Math.floor(distance)}m`;document.getElementById('new-best-badge').style.display=b?'':'none';showHudOverlay('gameover');}

      function changeLane(d){if(gameState!=='playing')return;const n=THREE.MathUtils.clamp(laneIdx+d,0,2);if(n!==laneIdx){laneIdx=n;heLaneFromX=playerX;heLaneT=0;targetX=LANE_X[n];AudioEngine.playLane();}else{heShowDizzy(0.7);}}
      function doJump(){if(gameState!=='playing'||activePU.rocket>0)return;if(isGrounded){playerVy=14;isGrounded=false;jumpCount=1;duckTimer=0;AudioEngine.playJump();}else if(jumpCount<2){playerVy=12.8;jumpCount=2;AudioEngine.playDoubleJump();}}
      function doDuck(){if(gameState!=='playing'||activePU.rocket>0)return;if(!isGrounded)playerVy=Math.min(playerVy,-18.5);duckTimer=0.9;AudioEngine.playDuck(); /* v3.35: generous duck window */}

      function spawnWave(){
        const zBase=-90, occupied=[false,false,false];
        const cnt=Math.random()<Math.min(0.62,0.3+level*0.06)?2:1;
        for(let i=0;i<cnt;i++){const l=Math.floor(Math.random()*3);if(occupied[l])continue;occupied[l]=true;const ob=buildRoadObstacle();ob.position.set(LANE_X[l],0,zBase-i*0.2);scene.add(ob);obstacles.push(ob);}
        const ol=occupied.indexOf(false);
        if(ol!==-1){const sky=activePU.rocket>0,nC=sky?7:4;for(let j=0;j<nC;j++){const c=buildCoin();const cy=sky?4.55+Math.sin(j/(nC-1)*Math.PI)*0.55:1.15;c.position.set(LANE_X[ol],cy,zBase+3-j*2.5);c.userData={baseY:cy,phase:j*0.5};scene.add(c);collectibles.push(c);}}
        /* v3.35 rocket: a second sky coin line in another lane, advantages up top, dangers pass below */
        if(activePU.rocket>0){const ol2=[0,1,2].find(l=>l!==ol&&!occupied[l]);const lane2=(ol2===undefined?ol:ol2);for(let j=0;j<5;j++){const c=buildCoin();const cy=4.7+Math.sin(j/4*Math.PI)*0.45;c.position.set(LANE_X[lane2],cy,zBase-6-j*2.5);c.userData={baseY:cy,phase:j*0.6+2};scene.add(c);collectibles.push(c);}}
        if(Math.random()<0.3){const pl=Math.floor(Math.random()*3),keys=['skate','rocket','shield','magnet','double','life','slow'],pt=keys[Math.floor(Math.random()*keys.length)];if(pt==='life'&&lives>=3)return;const pu=buildPowerUp(pt);pu.position.set(LANE_X[pl],activePU.rocket>0?4.75:1.55,zBase-12); /* v3.35: power-ups fly up top during rocket */scene.add(pu);powerUps.push(pu);}
      }

      function handleHit(t){
        if(invulnTimer>0||activePU.rocket>0)return;
        heShowDizzy(0.9);
        if(activePU.skate>0){activePU.skate=0;invulnTimer=1.2;shakeAmt=0.24;AudioEngine.playPain('skate_break');spawnBurst(playerX,playerY+0.4,0,0x38bdf8,18);showPopup('Skate Saved You!','#38bdf8');updateHUD();return;}
        if(activePU.shield>0){activePU.shield=0;invulnTimer=1.1;shakeAmt=0.22;AudioEngine.playShieldBreak();showPopup('Shield Saved!','#2dd4bf');updateHUD();return;}
        lives--;combo=0;stumbleTimer=0.52;invulnTimer=1.55;shakeAmt=0.42;AudioEngine.playPain(t);spawnBurst(playerX,playerY+1.4,0,0xfb7185,16);
        /* v3.35: no hit-flash / blip-blip — circling stars only */
        currentFace='grin';renderFaceTexture('grin',0);setTimeout(()=>{if(gameState==='playing'){currentFace='happy';renderFaceTexture('happy',0);}},680);
        updateHUD();if(lives<=0)triggerGameOver();
      }
      function collectPU(t){const m=PU_META[t];if(m.isBad){AudioEngine.playSlowTrap();activePU.slow=m.dur;showPopup(m.label,m.css);}else{AudioEngine.playPowerUp();showPopup(tr(m.label)+'!',m.css);if(t==='life')lives=Math.min(3,lives+1);else activePU[t]=m.dur;}updateHUD();}

      function animateAvatar(elapsed){
        let bv=0;const cyc=elapsed%3.9;if(cyc>3.68&&cyc<3.86)bv=Math.sin(((cyc-3.68)/0.18)*Math.PI);const q=Math.round(bv*6)/6;if(q!==lastBlink){lastBlink=q;renderFaceTexture(currentFace,q);}
        if(gameState==='countdown'||gameState==='paused'){
          const cb=Math.sin(elapsed*3.2);avatarRoot.rotation.set(0,Math.PI,0);bodyGroup.position.y=0.86+Math.abs(cb)*0.045;bodyGroup.scale.set(1.02,0.96+cb*0.012,1.02);bodyGroup.rotation.set(0.28+cb*0.02,Math.sin(elapsed*1.6)*0.05,0);
          headGroup.rotation.set(-0.1+cb*0.02,Math.sin(elapsed*0.9)*0.08,0);
          leftLeg.rotation.set(0.25+cb*0.06,0,-0.08);rightLeg.rotation.set(-0.22-cb*0.06,0,0.08);leftLeg.userData.knee.rotation.x=0.35;rightLeg.userData.knee.rotation.x=0.3;leftArm.shoulderPivot.rotation.set(0.28+cb*0.12,0.2,-0.46);leftArm.elbowPivot.rotation.set(-1.15-cb*0.08,0,0.3);rightArm.shoulderPivot.rotation.set(-0.24-cb*0.12,-0.2,0.46);rightArm.elbowPivot.rotation.set(-1.15+cb*0.08,0,-0.3);
          if(typeof tailPivot!=='undefined'){tailPivot.rotation.y=Math.sin(elapsed*3.4)*0.4;tailPivot.rotation.x=-0.2+cb*0.06;}return;
        }
        if(gameState==='home'||gameState==='dress'||gameState==='world'||gameState==='gameover'){
          const b=Math.sin(elapsed*2.1);bodyGroup.position.y=0.92+b*0.03;bodyGroup.position.x=Math.sin(elapsed*0.9)*0.045;bodyGroup.rotation.set(b*0.015,0,Math.sin(elapsed*0.9)*0.03);bodyGroup.scale.set(1+b*0.008,1+b*0.014,1+b*0.008);
          headGroup.rotation.set(Math.sin(elapsed*1.3)*0.04,Math.sin(elapsed*0.7)*0.12,Math.sin(elapsed*0.55)*0.045);leftArm.shoulderPivot.rotation.set(0.1,0.18,-0.36);leftArm.elbowPivot.rotation.set(-0.62,0,0.28);rightArm.shoulderPivot.rotation.set(0.1,-0.18,0.36);rightArm.elbowPivot.rotation.set(-0.62,0,-0.28);
          leftLeg.rotation.set(Math.sin(elapsed*2.1)*0.03,0,-0.05);rightLeg.rotation.set(-Math.sin(elapsed*2.1)*0.03,0,0.05);leftLeg.userData.knee.rotation.x=0.06;rightLeg.userData.knee.rotation.x=0.06;leftArm.shoulderPivot.rotation.x+=Math.sin(elapsed*1.7)*0.14;rightArm.shoulderPivot.rotation.x+=Math.sin(elapsed*1.7+1.2)*0.14;leftArm.elbowPivot.rotation.x+=Math.sin(elapsed*2.3)*0.10;rightArm.elbowPivot.rotation.x+=Math.cos(elapsed*2.3)*0.10;if(typeof tailPivot!=='undefined'){tailPivot.rotation.y=Math.sin(elapsed*2.6)*0.35;tailPivot.rotation.z=Math.sin(elapsed*1.9)*0.12;}avatarRoot.rotation.y=gameState==='dress'?dressTheta:Math.sin(elapsed*0.45)*0.16;return;
        }
        avatarRoot.rotation.y=Math.PI; avatarRoot.rotation.z=THREE.MathUtils.clamp((playerX-targetX)*0.16,-0.32,0.32);

        // SUPERMAN ROCKET FLYING POSE!
        if(activePU.rocket>0){
          bodyGroup.position.y=1.1; bodyGroup.scale.set(1,1,1); bodyGroup.rotation.set(1.25,0,0);
          headGroup.rotation.set(-0.95,0,0);
          leftArm.shoulderPivot.rotation.set(-2.95,0,-0.12); leftArm.elbowPivot.rotation.set(-0.15,0,0);
          rightArm.shoulderPivot.rotation.set(-2.95,0,0.12); rightArm.elbowPivot.rotation.set(-0.15,0,0);
          leftLeg.rotation.set(0.25,0,-0.08); rightLeg.rotation.set(0.25,0,0.08); leftLeg.userData.knee.rotation.x=0.18; rightLeg.userData.knee.rotation.x=0.18;
          if(typeof tailPivot!=='undefined'){tailPivot.rotation.y=Math.sin(elapsed*8)*0.35;tailPivot.rotation.x=0.5;}
          return;
        }
        bodyGroup.rotation.x=0.2; headGroup.rotation.x=-0.12;
        if(duckTimer>0){bodyGroup.position.y=0.42;bodyGroup.scale.set(1.12,0.66,1.12);bodyGroup.rotation.x=0.45;headGroup.rotation.x=-0.32;leftLeg.rotation.set(0.85,0,-0.14);rightLeg.rotation.set(0.7,0,0.14);leftLeg.userData.knee.rotation.x=1.15;rightLeg.userData.knee.rotation.x=1.0;leftArm.shoulderPivot.rotation.set(0.75,0.25,-0.5);leftArm.elbowPivot.rotation.set(-0.5,0,0.3);rightArm.shoulderPivot.rotation.set(0.75,-0.25,0.5);rightArm.elbowPivot.rotation.set(-0.5,0,-0.3);if(typeof tailPivot!=='undefined'){tailPivot.rotation.y=Math.sin(elapsed*9)*0.25;tailPivot.rotation.x=0.35;}return;}
        bodyGroup.scale.set(1,1,1);
        if(activePU.skate>0&&isGrounded){const sw=Math.sin(elapsed*3.4);bodyGroup.position.y=1.18+Math.sin(elapsed*6)*0.06;bodyGroup.rotation.y=0.42+sw*0.07;bodyGroup.rotation.z=sw*0.06;headGroup.rotation.set(-0.08,sw*0.08,0);leftLeg.rotation.set(0.32,0,-0.1);rightLeg.rotation.set(-0.28,0,0.1);leftLeg.userData.knee.rotation.x=0.42;rightLeg.userData.knee.rotation.x=0.36;leftArm.shoulderPivot.rotation.set(0.18+sw*0.16,0.2,-0.8);leftArm.elbowPivot.rotation.set(-0.55,0,0.3);rightArm.shoulderPivot.rotation.set(-0.18-sw*0.16,-0.2,0.8);rightArm.elbowPivot.rotation.set(-0.55,0,-0.3);if(typeof tailPivot!=='undefined'){tailPivot.rotation.y=Math.sin(elapsed*4.2)*0.45;tailPivot.rotation.x=-0.3;}return;}
        if(!isGrounded){const up=THREE.MathUtils.clamp(playerVy/14,-1,1);bodyGroup.position.y=0.92;
          if(heFlipT<1){ /* v3.35 somersault: full forward flip, knees tucked */
            const fp=heFlipT,fe=fp*fp*(3-2*fp);
            bodyGroup.rotation.x=0.2-fe*Math.PI*2; headGroup.rotation.x=-0.12+Math.sin(fp*Math.PI)*0.3;
            leftLeg.rotation.set(0.7,0,-0.1);rightLeg.rotation.set(0.55,0,0.1);
            leftLeg.userData.knee.rotation.x=1.5;rightLeg.userData.knee.rotation.x=1.35;
            leftArm.shoulderPivot.rotation.set(-2.4,0.2,-0.5);leftArm.elbowPivot.rotation.set(-0.7,0,0.3);
            rightArm.shoulderPivot.rotation.set(-2.4,-0.2,0.5);rightArm.elbowPivot.rotation.set(-0.7,0,-0.3);
            if(typeof tailPivot!=='undefined'){tailPivot.rotation.y=Math.sin(elapsed*9)*0.3;tailPivot.rotation.x=0.4;}
            return;
          }
          bodyGroup.rotation.x=0.2-up*0.16;headGroup.rotation.x=-0.12+up*0.08;leftLeg.rotation.set(up>0?0.55:-0.32,0,-0.08);rightLeg.rotation.set(up>0?-0.36:0.3,0,0.08);leftLeg.userData.knee.rotation.x=up>0?1.05:0.35;rightLeg.userData.knee.rotation.x=up>0?0.45:0.8;leftArm.shoulderPivot.rotation.set(-0.95-up*0.25,0.25,-0.58);leftArm.elbowPivot.rotation.set(-1.12,0,0.32);rightArm.shoulderPivot.rotation.set(-0.95-up*0.25,-0.25,0.58);rightArm.elbowPivot.rotation.set(-1.12,0,-0.32);if(typeof tailPivot!=='undefined'){tailPivot.rotation.y=Math.sin(elapsed*7)*0.3;tailPivot.rotation.x=0.25-up*0.35;}return;}
        const freq=12.5+levelSpeedMult()*3.2, cycle=elapsed*freq; /* v3.35 quicker, athletic cadence */
        bodyGroup.position.y=0.92+Math.abs(Math.sin(cycle))*0.13; bodyGroup.rotation.x=0.3; bodyGroup.rotation.y=Math.sin(cycle)*0.07; bodyGroup.rotation.z=Math.sin(cycle)*0.045+THREE.MathUtils.clamp((targetX-playerX)*0.1,-0.22,0.22); headGroup.rotation.x=-0.16+Math.sin(cycle*2)*0.035; if(typeof tailPivot!=='undefined'){tailPivot.rotation.y=Math.sin(cycle*0.5)*0.3;tailPivot.rotation.x=-0.25+Math.sin(cycle)*0.08;}
        /* v3.35 natural knee bend: knee folds as the leg swings forward (recovery), extends at foot strike */
        const lSwing=Math.sin(cycle), rSwing=-lSwing;
        leftLeg.rotation.set(lSwing*0.92,0,-0.04); rightLeg.rotation.set(rSwing*0.92,0,0.04);
        leftLeg.userData.knee.rotation.x=0.18+Math.max(0,Math.cos(cycle))*1.25+Math.max(0,-lSwing)*0.25;
        rightLeg.userData.knee.rotation.x=0.18+Math.max(0,-Math.cos(cycle))*1.25+Math.max(0,-rSwing)*0.25;
        const la=-Math.sin(cycle), ra=Math.sin(cycle);
        leftArm.shoulderPivot.rotation.set(la*0.82,0.22+la*0.12,-0.36); leftArm.elbowPivot.rotation.set(-1.15+Math.max(0,la)*-0.32,0,0.32);
        rightArm.shoulderPivot.rotation.set(ra*0.82,-0.22-ra*0.12,0.36); rightArm.elbowPivot.rotation.set(-1.15+Math.max(0,ra)*-0.32,0,-0.32);
      }

      const clock=new THREE.Clock();
      const heCamV=new THREE.Vector3();
      const hePoseParts=[bodyGroup,headGroup,leftArm.shoulderPivot,leftArm.elbowPivot,rightArm.shoulderPivot,rightArm.elbowPivot,leftLeg,rightLeg];
      if(typeof tailPivot!=='undefined')hePoseParts.push(tailPivot);
      const hePosePrev=new Float32Array(hePoseParts.length*9);
      let heFrame=0,heFpsAcc=0,heFpsN=0,heGoodWindows=0,heLastVig='';
      function heApplyQuality(){
        renderer.setPixelRatio(hePR[heQuality]);
        camera.far=heQuality>=2?170:280; camera.updateProjectionMatrix();
        if(heQuality>=2)weatherPoints.visible=false;
        handleResize();
      }
      function tick(){
        requestAnimationFrame(tick);
        if(!rootEl.classList.contains('he-open')||document.hidden){clock.getDelta();return;}
        const rawDt=clock.getDelta(), dt=Math.min(rawDt,0.05), elapsed=clock.elapsedTime;
        heFrame++;
        if((gameState==='paused'||gameState==='gameover')&&(heFrame&1))return;
        if(gameState==='playing'&&rawDt<0.25){heFpsAcc+=rawDt;heFpsN++;
          if(heFpsN>=90){const avg=heFpsAcc/heFpsN;heFpsAcc=0;heFpsN=0;
            if(avg>0.024&&heQuality<3){heQuality++;heGoodWindows=0;heApplyQuality();}
            else if(avg<0.0125&&heQuality>heQualityBase){if(++heGoodWindows>=4){heQuality--;heGoodWindows=0;heApplyQuality();}}
            else heGoodWindows=0;}}
        if(gameState==='dress'&&dressAutoSpin&&!isDragging)dressTheta+=0.55*dt;
        bbTimer+=dt; if(bbTimer>5&&bbTextures.length>1&&(activeEnvId==='city_day'||activeEnvId==='city_night')){bbTimer=0;bbOffset=(bbOffset+1)%bbTextures.length;applyBillboardTextures();}
        if(planetGroup.visible){pSaturn.rotation.y+=0.42*dt;pEarth.rotation.y+=0.55*dt;pJupiter.rotation.y+=0.34*dt;pMars.rotation.y+=0.48*dt;}
        for (let w = 0; w < walkingActors.length; w++) {
          const act = walkingActors[w];
          if (!act.visible || !act.userData.limbs || (act.parent&&!act.parent.visible) || (act.parent&&act.parent.parent&&act.parent.parent.position.z>14)) continue;
          const ph = elapsed * 4.5 + (act.userData.phase || 0);
          act.userData.limbs.legL.rotation.x = Math.sin(ph) * 0.45;
          act.userData.limbs.legR.rotation.x = -Math.sin(ph) * 0.45;
          act.userData.limbs.armL.rotation.x = -Math.sin(ph) * 0.38;
          act.userData.limbs.armR.rotation.x = Math.sin(ph) * 0.38;
          act.position.z += Math.sin(elapsed * 0.35 + w) * 0.6 * dt;
        }
        for(let i=particles.length-1;i>=0;i--){const p=particles[i];p.userData.life-=dt;if(p.userData.life<=0){scene.remove(p);if(particlePool.length<60)particlePool.push(p);particles.splice(i,1);continue;}p.position.x+=p.userData.vx*dt;p.position.y+=p.userData.vy*dt;p.position.z+=p.userData.vz*dt;p.userData.vy-=11*dt;p.material.opacity=Math.max(0,p.userData.life/p.userData.maxLife);}

        if(gameState==='playing'){
          const puBoost=activePU.rocket>0?1.75:(activePU.skate>0?1.25:1.0);
          const curSpeed=17.5*levelSpeedMult()*puBoost*(activePU.slow>0?0.68:1.0), dz=curSpeed*dt;
          distance+=dz*0.44;
          if(distance>=nextLevelDist){nextLevelDist+=250;level++;AudioEngine.playLevelUp();if(saveData.worldMode==='seasonal'){seasonalIdx=(seasonalIdx+1)%SEASONAL_ORDER.length;applyEnvironment(SEASONAL_ORDER[seasonalIdx],true);}else showPopup(tr('Level')+' '+level+'!','#67e8f9');}
          for(let i=0;i<PU_KEYS.length;i++){const k=PU_KEYS[i];if(activePU[k]>0)activePU[k]=Math.max(0,activePU[k]-dt);}
          skateGroup.visible=activePU.skate>0&&activePU.rocket<=0; rocketGroup.visible=activePU.rocket>0; shieldAura.visible=activePU.shield>0;
          const vig=(activePU.shield>0?'s':'')+(activePU.slow>0?'w':'')+(activePU.rocket>0?'r':'');
          if(vig!==heLastVig){heLastVig=vig;heEl('shield-vignette').style.opacity=activePU.shield>0?'1':'0';heEl('slow-vignette').style.opacity=activePU.slow>0?'1':'0';heEl('speed-lines').style.opacity=activePU.rocket>0?'0.95':'0';}
          if(combo>0){comboTimer-=dt;if(comboTimer<=0)combo=0;}

          if(heLaneT<1){heLaneT=Math.min(1,heLaneT+dt/HE_LANE_DUR);const heE=1-Math.pow(1-heLaneT,3);playerX=heLaneFromX+(targetX-heLaneFromX)*heE;}else playerX=targetX;
          if(activePU.rocket>0){
            playerY += (3.85 - playerY) * Math.min(1, dt*6);
            isGrounded = false;
          } else {
            if(!isGrounded){playerVy-=34*dt;playerY+=playerVy*dt;if(playerY<=0){playerY=0;playerVy=0;isGrounded=true;jumpCount=0;}}
          }
          if(heFlipT<1)heFlipT=Math.min(1,heFlipT+dt/0.62); if(duckTimer>0)duckTimer=Math.max(0,duckTimer-dt); if(stumbleTimer>0)stumbleTimer=Math.max(0,stumbleTimer-dt);
          if(invulnTimer>0)invulnTimer=Math.max(0,invulnTimer-dt); if(shakeAmt>0)shakeAmt=Math.max(0,shakeAmt-dt*1.4);

          avatarRoot.position.set(playerX,playerY,0); avatarRoot.visible=true; /* v3.35: never blink during invulnerability */
          avatarShadow.position.set(playerX,0.03,0); avatarShadow.scale.setScalar(Math.max(0.35,1-playerY*0.14));

          let minZ=Infinity; segments.forEach(s=>{if(s.position.z<minZ)minZ=s.position.z;});
          segments.forEach(s=>{s.position.z+=dz;if(s.position.z>24){s.position.z=minZ-SEG_LEN;minZ=s.position.z;}s.visible=s.position.z>-98;});
          if(weatherPoints.visible){const fall=activeEnvId==='snow'?3.8*dt:0;for(let i=0;i<pCount;i++){let z=pArr[i*3+2]+dz*1.1,y=pArr[i*3+1]-fall;if(z>14)z=-84;if(y<0.2)y=16;pArr[i*3+2]=z;pArr[i*3+1]=y;}weatherGeo.attributes.position.needsUpdate=true;}

          spawnTimer-=dt*puBoost*0.9; if(spawnTimer<=0){spawnWave();spawnTimer=Math.max(0.84,1.55-Math.min(0.58,(level-1)*0.08));}

          for(let i=obstacles.length-1;i>=0;i--){
            const o=obstacles[i];
            const vehSpeed = (o.userData.mode === 'lane') ? 10.5 : 0;
            o.position.z += dz + vehSpeed * dt;
            if(o.position.z>10){scene.remove(o);obstacles.splice(i,1);continue;}
            const dx=Math.abs(o.position.x-playerX),zD=Math.abs(o.position.z);
            if(activePU.rocket<=0 && zD<1.05 && dx<0.92){
              let hit=false;
              if(o.userData.mode==='lane'){
                /* v3.35: jumping over a car/truck/bus = somersault pass, never death.
                   Clearance is forgiving: feet above ~55% of vehicle height clears it. */
                if(playerY>o.userData.height*0.55){ if(heFlipT>=1&&!o.userData.flipped){o.userData.flipped=true;heFlipT=0;AudioEngine.playDoubleJump();showPopup('Flip!','#f5c451');} }
                else hit=true;
              }
              else if(o.userData.mode==='jump'&&playerY<o.userData.height*0.52) hit=true; /* v3.35 low obstacles: fair clearance */
              else if(o.userData.mode==='duck'&&duckTimer<=0&&playerY<1.55) hit=true; /* v3.35 duck-under passes easily; a jump also clears */
              if(hit){handleHit(o.userData.obsType);scene.remove(o);obstacles.splice(i,1);continue;}
            }
          }
          for(let i=collectibles.length-1;i>=0;i--){
            const c=collectibles[i];c.position.z+=dz;c.rotation.y+=3.2*dt;
            if(activePU.magnet>0&&c.position.z>-16&&c.position.z<3){c.position.x+=(playerX-c.position.x)*Math.min(1,dt*11);c.position.y+=(playerY+1.2-c.position.y)*Math.min(1,dt*11);}
            if(c.position.z>10){scene.remove(c);collectibles.splice(i,1);continue;}
            if(Math.abs(c.position.z)<1.1&&Math.abs(c.position.x-playerX)<1.35&&Math.abs(c.position.y-(playerY+1.0))<2.0){combo++;comboTimer=3.2;coins+=(activePU.double>0?2:1);AudioEngine.playCoin(combo);spawnBurst(c.position.x,c.position.y,0,0xf5c451,5);scene.remove(c);collectibles.splice(i,1);}
          }
          for(let i=powerUps.length-1;i>=0;i--){
            const p=powerUps[i];p.position.z+=dz;p.rotation.y+=2.4*dt;
            if(p.position.z>10){scene.remove(p);powerUps.splice(i,1);continue;}
            if(Math.abs(p.position.z)<1.15&&Math.abs(p.position.x-playerX)<1.35&&Math.abs(p.position.y-(playerY+1.2))<1.8){collectPU(p.userData.puType);scene.remove(p);powerUps.splice(i,1);}
          }
          hudTimer+=dt; if(hudTimer>=0.12){hudTimer=0;updateHUD();}
        }

        heUpdateDizzy(dt,elapsed);
        let desiredFov=48;
        if(gameState==='home'||gameState==='world'){camera.position.lerp(heCamV.set(Math.sin(elapsed*0.35)*0.6,2.35,7.6),0.06);camera.lookAt(0,1.55,0);}
        else if(gameState==='dress'){camera.position.lerp(heCamV.set(0,1.85,6.1),0.12);camera.lookAt(0,1.48,0);desiredFov=42;}
        else{desiredFov=activePU.rocket>0?66:48+Math.min(8,(level-1)*1.2);const sx=shakeAmt>0?(Math.random()-0.5)*shakeAmt:0,sy=shakeAmt>0?(Math.random()-0.5)*shakeAmt:0;const heCamK=1-Math.exp(-dt*10);camera.position.x=playerX*0.55+sx;camera.position.y+=(4.35+playerY*0.65+sy-camera.position.y)*heCamK;camera.position.z+=(8.8-camera.position.z)*heCamK;camera.lookAt(playerX*0.32,1.65+playerY*0.55,-10);}
        if(Math.abs(camera.fov-desiredFov)>0.1){camera.fov+=(desiredFov-camera.fov)*0.12;camera.updateProjectionMatrix();}
        for(let i=0;i<hePoseParts.length;i++){const o=hePoseParts[i],j=i*9;hePosePrev[j]=o.position.x;hePosePrev[j+1]=o.position.y;hePosePrev[j+2]=o.position.z;hePosePrev[j+3]=o.rotation.x;hePosePrev[j+4]=o.rotation.y;hePosePrev[j+5]=o.rotation.z;hePosePrev[j+6]=o.scale.x;hePosePrev[j+7]=o.scale.y;hePosePrev[j+8]=o.scale.z;}
        animateAvatar(elapsed);
        const heK=1-Math.exp(-dt*(gameState==='playing'?26:14));
        for(let i=0;i<hePoseParts.length;i++){const o=hePoseParts[i],j=i*9;o.position.set(hePosePrev[j]+(o.position.x-hePosePrev[j])*heK,hePosePrev[j+1]+(o.position.y-hePosePrev[j+1])*heK,hePosePrev[j+2]+(o.position.z-hePosePrev[j+2])*heK);o.rotation.set(hePosePrev[j+3]+Math.atan2(Math.sin(o.rotation.x-hePosePrev[j+3]),Math.cos(o.rotation.x-hePosePrev[j+3]))*heK,hePosePrev[j+4]+Math.atan2(Math.sin(o.rotation.y-hePosePrev[j+4]),Math.cos(o.rotation.y-hePosePrev[j+4]))*heK,hePosePrev[j+5]+Math.atan2(Math.sin(o.rotation.z-hePosePrev[j+5]),Math.cos(o.rotation.z-hePosePrev[j+5]))*heK); /* v3.35 angle-wrap so a somersault never unwinds */o.scale.set(hePosePrev[j+6]+(o.scale.x-hePosePrev[j+6])*heK,hePosePrev[j+7]+(o.scale.y-hePosePrev[j+7])*heK,hePosePrev[j+8]+(o.scale.z-hePosePrev[j+8])*heK);}
        renderer.render(scene,camera);
      }

      function isFs(){return !!(document.fullscreenElement||document.webkitFullscreenElement||rootEl.classList.contains('pseudo-fullscreen'));}
      function syncFs(){const fs=isFs();document.querySelectorAll('.fs-enter').forEach(e=>e.style.display=fs?'none':'');document.querySelectorAll('.fs-exit').forEach(e=>e.style.display=fs?'':'none');document.getElementById('exit-fs-btn').classList.toggle('visible',fs);handleResize();}
      function toggleFs(){if(rootEl.classList.contains('he-in-app335'))return;AudioEngine.unlock();if(isFs()){if(document.exitFullscreen)document.exitFullscreen().catch(()=>{});rootEl.classList.remove('pseudo-fullscreen');syncFs();}else{const r=rootEl.requestFullscreen||rootEl.webkitRequestFullscreen;if(r)Promise.resolve(r.call(rootEl)).then(syncFs).catch(()=>{rootEl.classList.add('pseudo-fullscreen');syncFs();});else{rootEl.classList.add('pseudo-fullscreen');syncFs();}}}
      function handleResize(){const w=wrapEl.clientWidth||window.innerWidth,h=wrapEl.clientHeight||window.innerHeight;camera.aspect=w/Math.max(1,h);camera.updateProjectionMatrix();renderer.setSize(w,h);}
      window.addEventListener('resize',handleResize);

      window.addEventListener('keydown',e=>{
        if(e.repeat)return; // v3.34: one press = one lane; held-key auto-repeat must not chain lanes
        if(!rootEl.classList.contains('he-open'))return;
        const k=e.key.toLowerCase(); if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k))e.preventDefault(); AudioEngine.unlock();
        if(k==='m')return AudioEngine.toggle(); if(k==='f')return toggleFs();
        if(k==='enter'){if(gameState==='home'||gameState==='gameover')return startGame();if(gameState==='paused')return resumeGame();}
        if(k==='p'){if(gameState==='playing')pauseGame();else if(gameState==='paused')resumeGame();return;}
        if(k==='escape'){if(!document.getElementById('screen-manual').classList.contains('hidden'))return document.getElementById('screen-manual').classList.add('hidden');if(!document.getElementById('screen-logo').classList.contains('hidden'))return document.getElementById('screen-logo').classList.add('hidden');if(isFs())return toggleFs();return heCloseGame();}
        if(gameState==='playing'){if(k==='a'||k==='arrowleft')changeLane(-1);else if(k==='d'||k==='arrowright')changeLane(1);else if(k==='w'||k==='arrowup'||k===' ')doJump();else if(k==='s'||k==='arrowdown')doDuck();}
      });

      let tx=0,ty=0,tt=0,heSwiped=false,hePointerActive=false;
      // v3.34 swipe lock: ONE swipe = exactly ONE action (one lane / one jump / one duck).
      // v3.33 reset the anchor after every 14px, so one continuous drag chained lane->lane
      // (right lane -> far left + dizzy stars from a single swipe). Now, once a swipe fires,
      // it stays locked for the rest of that drag. It re-arms only when the finger lifts
      // (pointerup/cancel), or on a CLEAR new swipe with the finger still down: the finger
      // pauses (>=200ms between moves) and then moves again, or clearly reverses direction
      // (>=28px back against the fired direction). A continuous same-direction drag, however
      // long, can never fire twice — so dizzy stars show only on a real hit or a deliberate
      // swipe past the last lane. Quick tap (no swipe) still jumps on lift, as before.
      let heSwipeArmed=true,heSwipeDirX=0,heSwipeDirY=0,heSwipeExtremeX=0,heSwipeExtremeY=0,heLastMoveT=0,heLastMoveX=0,heLastMoveY=0;
      function heArmSwipe(x,y){heSwipeArmed=true;tx=x;ty=y;heSwipeDirX=0;heSwipeDirY=0;}
      wrapEl.addEventListener('pointerdown',e=>{AudioEngine.unlock();if(gameState==='dress'){isDragging=true;dragLastX=e.clientX;dressAutoSpin=false;document.getElementById('btn-rot-auto').textContent=tr('Auto Spin: OFF');try{wrapEl.setPointerCapture(e.pointerId);}catch(err){}return;}if(gameState==='playing'){tt=performance.now();heSwiped=false;hePointerActive=true;heArmSwipe(e.clientX,e.clientY);heLastMoveT=tt;heLastMoveX=e.clientX;heLastMoveY=e.clientY;try{wrapEl.setPointerCapture(e.pointerId);}catch(err){}}});
      wrapEl.addEventListener('pointermove',e=>{if(gameState==='dress'&&isDragging){dressTheta+=(e.clientX-dragLastX)*0.015;dragLastX=e.clientX;return;}if(gameState!=='playing'||!hePointerActive)return;const now=performance.now();
        if(!heSwipeArmed){
          // locked: track the furthest point reached in the fired direction
          if(heSwipeDirX>0)heSwipeExtremeX=Math.max(heSwipeExtremeX,e.clientX);else if(heSwipeDirX<0)heSwipeExtremeX=Math.min(heSwipeExtremeX,e.clientX);
          if(heSwipeDirY>0)heSwipeExtremeY=Math.max(heSwipeExtremeY,e.clientY);else if(heSwipeDirY<0)heSwipeExtremeY=Math.min(heSwipeExtremeY,e.clientY);
          const backX=heSwipeDirX?(heSwipeExtremeX-e.clientX)*heSwipeDirX:0;
          const backY=heSwipeDirY?(heSwipeExtremeY-e.clientY)*heSwipeDirY:0;
          const paused=now-heLastMoveT>=200&&(Math.abs(e.clientX-heLastMoveX)>=2||Math.abs(e.clientY-heLastMoveY)>=2);
          if(backX>=28||backY>=28||paused)heArmSwipe(heLastMoveX,heLastMoveY); // clear new swipe
          else{heLastMoveT=now;heLastMoveX=e.clientX;heLastMoveY=e.clientY;return;}
        }
        heLastMoveT=now;heLastMoveX=e.clientX;heLastMoveY=e.clientY;
        const dx=e.clientX-tx,dy=e.clientY-ty;if(Math.max(Math.abs(dx),Math.abs(dy))<HE_SWIPE_PX)return;
        heSwiped=true;heSwipeArmed=false; // lock until lift / clear new swipe — no chaining
        heSwipeExtremeX=e.clientX;heSwipeExtremeY=e.clientY;
        if(Math.abs(dx)>=Math.abs(dy)){heSwipeDirX=dx>0?1:-1;heSwipeDirY=0;changeLane(heSwipeDirX);}
        else{heSwipeDirX=0;heSwipeDirY=dy>0?1:-1;if(dy<0)doJump();else doDuck();}});
      wrapEl.addEventListener('pointerup',e=>{isDragging=false;const wasActive=hePointerActive;hePointerActive=false;heSwipeArmed=true;if(gameState!=='playing'||!wasActive||heSwiped){heSwiped=false;return;}heSwiped=false;const dx=e.clientX-tx,dy=e.clientY-ty;if(performance.now()-tt<=450&&Math.abs(dx)<HE_SWIPE_PX&&Math.abs(dy)<HE_SWIPE_PX)doJump();});
      wrapEl.addEventListener('pointercancel',()=>{isDragging=false;hePointerActive=false;heSwiped=false;heSwipeArmed=true;});

      document.getElementById('btn-rot-left').addEventListener('click',()=>{dressAutoSpin=false;document.getElementById('btn-rot-auto').textContent=tr('Auto Spin: OFF');dressTheta-=0.65;});
      document.getElementById('btn-rot-right').addEventListener('click',()=>{dressAutoSpin=false;document.getElementById('btn-rot-auto').textContent=tr('Auto Spin: OFF');dressTheta+=0.65;});
      document.getElementById('btn-rot-auto').addEventListener('click',()=>{dressAutoSpin=!dressAutoSpin;document.getElementById('btn-rot-auto').textContent=tr(dressAutoSpin?'Auto Spin: ON':'Auto Spin: OFF');});

      document.getElementById('t-left').addEventListener('pointerdown',e=>{e.stopPropagation();changeLane(-1);});
      document.getElementById('t-right').addEventListener('pointerdown',e=>{e.stopPropagation();changeLane(1);});
      document.getElementById('t-jump').addEventListener('pointerdown',e=>{e.stopPropagation();doJump();});
      document.getElementById('t-duck').addEventListener('pointerdown',e=>{e.stopPropagation();doDuck();});
      document.getElementById('btn-play').addEventListener('click',startGame);
      document.getElementById('btn-world').addEventListener('click',openWorldRoom);
      document.getElementById('btn-world-back').addEventListener('click',goHome);
      document.getElementById('btn-world-play').addEventListener('click',startGame);
      document.getElementById('btn-dress').addEventListener('click',openDressRoom);
      document.getElementById('btn-dress-back').addEventListener('click',goHome);
      document.getElementById('btn-dress-play').addEventListener('click',startGame);
      document.getElementById('btn-pause').addEventListener('click',pauseGame);
      document.getElementById('btn-resume').addEventListener('click',resumeGame);
      document.getElementById('btn-pause-restart').addEventListener('click',startGame);
      document.getElementById('btn-pause-dress').addEventListener('click',openDressRoom);
      document.getElementById('btn-pause-world').addEventListener('click',openWorldRoom);
      document.getElementById('btn-pause-home').addEventListener('click',goHome);
      document.getElementById('btn-restart').addEventListener('click',startGame);
      document.getElementById('btn-go-dress').addEventListener('click',openDressRoom);
      document.getElementById('btn-go-home').addEventListener('click',goHome);
      document.getElementById('btn-sound-home').addEventListener('click',()=>AudioEngine.toggle());
      document.getElementById('btn-sound-hud').addEventListener('click',()=>AudioEngine.toggle());
      document.getElementById('btn-fs-home').addEventListener('click',toggleFs);
      document.getElementById('btn-fs-hud').addEventListener('click',toggleFs);
      document.getElementById('exit-fs-btn').addEventListener('click',toggleFs);
      document.getElementById('btn-manual-open').addEventListener('click',()=>{document.getElementById('screen-manual').classList.remove('hidden');});
      document.getElementById('btn-manual-close').addEventListener('click',()=>{document.getElementById('screen-manual').classList.add('hidden');});



      function applyAccessories() {
        const gm = GLOVE_STYLES.find(x => x.id === (saveData.glove || 'none')) || GLOVE_STYLES[0];
        const sm = SHOE_STYLES.find(x => x.id === (saveData.shoe || 'none')) || SHOE_STYLES[0];
        const glm = GLASS_STYLES.find(x => x.id === (saveData.glass || 'none')) || GLASS_STYLES[0];

        leftArm.glove.visible = !!gm.color; rightArm.glove.visible = !!gm.color;
        if (gm.color) { leftArm.glove.material.color.setHex(gm.color); rightArm.glove.material.color.setHex(gm.color); }

        leftLeg.userData.shoe.visible = !!sm.color; rightLeg.userData.shoe.visible = !!sm.color;
        if (sm.color) {
          leftLeg.userData.shoe.children[0].material.color.setHex(sm.color);
          rightLeg.userData.shoe.children[0].material.color.setHex(sm.color);
        }

        if (outfitMeshes.star_glasses) {
          outfitMeshes.star_glasses.visible = !!glm.color || saveData.outfit === 'star_glasses';
          if (glm.color) outfitMeshes.star_glasses.children.forEach(c => c.material && c.material.color.setHex(glm.color));
        }

        const btnAuto = document.getElementById('btn-auto-outfit');
        if (btnAuto) btnAuto.textContent = tr(saveData.autoOutfit ? 'Auto: ON' : 'Auto: OFF'); btnAuto.style.borderColor = saveData.autoOutfit ? '#38bdf8' : 'rgba(125,211,252,0.34)'; btnAuto.style.background = saveData.autoOutfit ? 'rgba(56,189,248,0.28)' : 'rgba(12,20,52,0.72)';
      }
      applyAccessories();

      function heItemIcon(tab,item){
        const col=item.color?('#'+item.color.toString(16).padStart(6,'0')):'#e2e8f0';
        const none='<circle cx="24" cy="24" r="15" fill="none" stroke="rgba(255,255,255,.9)" stroke-width="4"/><path d="M13 35L35 13" stroke="rgba(255,255,255,.9)" stroke-width="4" stroke-linecap="round"/>';
        if(tab==='gloves')return item.id==='none'?none:`<path d="M17 42V21a3.5 3.5 0 0 1 7 0V12a3.5 3.5 0 0 1 7 0v3a3.5 3.5 0 0 1 7 0v11c0 9-5 16-13 16h-8z" fill="${col}" stroke="rgba(15,23,42,.35)" stroke-width="1.5"/><path d="M17 34h21" stroke="rgba(255,255,255,.75)" stroke-width="3"/>`;
        if(tab==='shoes')return item.id==='none'?none:`<path d="M5 35c8 0 12-3 16-10l5 6c5 2 10 3 17 3v7H5z" fill="${col}" stroke="rgba(15,23,42,.35)" stroke-width="1.5"/><path d="M5 41h38" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M22 27l4 3M26 24l4 3" stroke="rgba(255,255,255,.85)" stroke-width="2.5" stroke-linecap="round"/>`;
        if(tab==='glasses')return item.id==='none'?none:`<circle cx="14" cy="25" r="8" fill="rgba(255,255,255,.18)" stroke="${col}" stroke-width="4"/><circle cx="34" cy="25" r="8" fill="rgba(255,255,255,.18)" stroke="${col}" stroke-width="4"/><path d="M22 25h4M6 22L2 18M42 22l4-4" stroke="${col}" stroke-width="3.5" stroke-linecap="round"/>`;
        const icons={
          classic:'<path d="M10 16a16 12 0 0 0 28 0l-3 7a13 9 0 0 1-22 0z" fill="#c41c24"/><circle cx="24" cy="31" r="6" fill="#f5c451" stroke="#92400e" stroke-width="1.5"/><path d="M20 31h8" stroke="#92400e" stroke-width="2"/>',
          royal_jacket:'<path d="M17 5l7 5 7-5 9 8-6 4v24H14V17l-6-4z" fill="#312e81" stroke="#2dd4bf" stroke-width="2"/><path d="M24 10v31M17 5l7 8 7-8" stroke="#f5c451" stroke-width="2.5" fill="none"/>',
          super_cape:'<path d="M14 6h20l5 34-15-6-15 6z" fill="#be123c" stroke="#fda4af" stroke-width="2"/><circle cx="24" cy="12" r="4" fill="#f5c451"/>',
          sky_scarf:'<rect x="7" y="14" width="34" height="10" rx="5" fill="#22d3ee"/><rect x="27" y="22" width="9" height="20" rx="4" fill="#0891b2"/><path d="M27 36h9M27 41h9" stroke="#e0f2fe" stroke-width="2.5"/>',
          star_hoodie:'<path d="M14 18a10 10 0 0 1 20 0l4 5-5 3v15H15V26l-5-3z" fill="#0f766e" stroke="#5eead4" stroke-width="2"/><path d="M24 24l2 4 4.5.6-3.2 3.1.8 4.4-4.1-2.1-4.1 2.1.8-4.4-3.2-3.1L22 28z" fill="#fde047"/>',
          cyber_vest:'<path d="M15 6h18l4 10-4 3v22H15V19l-4-3z" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/><path d="M15 24h18M24 14v27" stroke="#38bdf8" stroke-width="2.5"/><circle cx="24" cy="24" r="3.5" fill="#2dd4bf"/>',
          party_hat:'<path d="M24 4l13 34H11z" fill="#a855f7" stroke="#f0abfc" stroke-width="2"/><path d="M17 24h14M14.5 31h19" stroke="#22d3ee" stroke-width="3.5"/><circle cx="24" cy="5" r="4" fill="#fde047"/>',
          star_glasses:'<circle cx="14" cy="25" r="8" fill="rgba(255,255,255,.18)" stroke="#38bdf8" stroke-width="4"/><circle cx="34" cy="25" r="8" fill="rgba(255,255,255,.18)" stroke="#38bdf8" stroke-width="4"/><path d="M22 25h4" stroke="#38bdf8" stroke-width="3.5"/><path d="M14 20l1.2 2.6 2.8.4-2 2 .5 2.8-2.5-1.3-2.5 1.3.5-2.8-2-2 2.8-.4z" fill="#fde047"/>',
          prince_crown:'<path d="M6 36l3-20 9 8 6-13 6 13 9-8 3 20z" fill="#38bdf8" stroke="#e0f2fe" stroke-width="2"/><rect x="6" y="36" width="36" height="6" rx="2" fill="#f5c451"/><circle cx="24" cy="29" r="3.5" fill="#fb7185"/>',
          wizard_hat:'<path d="M24 3l11 30H13z" fill="#4338ca" stroke="#c4b5fd" stroke-width="2"/><ellipse cx="24" cy="37" rx="19" ry="5" fill="#312e81" stroke="#c4b5fd" stroke-width="2"/><path d="M24 13l1.4 3 3.3.5-2.4 2.3.6 3.3-2.9-1.5-2.9 1.5.6-3.3-2.4-2.3 3.3-.5z" fill="#fde047"/>',
          space_helmet:'<circle cx="24" cy="24" r="18" fill="rgba(186,230,253,.35)" stroke="#bae6fd" stroke-width="3.5"/><path d="M12 30a13 13 0 0 1 24 0" fill="none" stroke="#e0f2fe" stroke-width="3"/><circle cx="18" cy="17" r="3" fill="#fff" opacity=".85"/>'
        };
        return icons[item.id]||icons.classic;
      }
      let currentWardrobeTab = 'outfits';
      function renderWardrobeTray(tab) {
        currentWardrobeTab = tab;
        const tray = document.getElementById('dress-tray');
        tray.innerHTML = '';
        let list = OUTFITS, activeId = saveData.outfit, saveKey = 'outfit';
        if (tab === 'gloves') { list = GLOVE_STYLES; activeId = saveData.glove || 'none'; saveKey = 'glove'; }
        else if (tab === 'shoes') { list = SHOE_STYLES; activeId = saveData.shoe || 'none'; saveKey = 'shoe'; }
        else if (tab === 'glasses') { list = GLASS_STYLES; activeId = saveData.glass || 'none'; saveKey = 'glass'; }
        list.forEach(item => {
          const card = document.createElement('button');
          card.type = 'button';
          card.className = 'tray-card' + (activeId === item.id ? ' active' : '');
          card.dataset.titleEn = item.name; card.title = tr(item.name);
          card.innerHTML = `<div class="tray-swatch" style="background:${item.grad}"><svg width="46" height="46" viewBox="0 0 48 48">${heItemIcon(tab,item)}</svg></div><div class="tray-name">${tr(item.name)}</div><div class="tray-tag">${activeId === item.id ? tr('Equipped') : tr(item.tag)}</div>`;
          card.addEventListener('click', () => {
            AudioEngine.unlock(); AudioEngine.playEquip();
            saveData[saveKey] = item.id; persistSave();
            if (saveKey === 'outfit') applyOutfit(item.id);
            applyAccessories();
            renderWardrobeTray(tab);
            spawnBurst(0, 2.0, 0, 0x67e8f9, 10);
          });
          tray.appendChild(card);
        });
      }
      renderWardrobeTray('outfits');

      document.querySelectorAll('#wardrobe-tabs button[data-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('#wardrobe-tabs button[data-tab]').forEach(b => {
            b.style.borderColor = 'rgba(125,211,252,0.34)';
            b.style.background = 'rgba(12,20,52,0.72)';
          });
          btn.style.borderColor = '#38bdf8';
          btn.style.background = 'rgba(56,189,248,0.28)';
          renderWardrobeTray(btn.dataset.tab);
        });
      });

      document.getElementById('btn-auto-outfit').addEventListener('click', () => {
        saveData.autoOutfit = !saveData.autoOutfit; persistSave(); applyEnvironment(activeEnvId, false); applyAccessories();
      });

      document.getElementById('logo-file-input').addEventListener('change',e=>{const f=e.target.files&&e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{uploadedLogoImg=im;heCoinManual=true;renderCoinLogo();showToast('Logo loaded');};im.src=r.result;};r.readAsDataURL(f);});
      ['crop-zoom','crop-x','crop-y'].forEach(id=>document.getElementById(id).addEventListener('input',()=>{heCoinManual=true;saveData.logoCrop.zoom=parseFloat(document.getElementById('crop-zoom').value);saveData.logoCrop.ox=parseFloat(document.getElementById('crop-x').value);saveData.logoCrop.oy=parseFloat(document.getElementById('crop-y').value);renderCoinLogo();}));
      document.getElementById('btn-logo-reset').addEventListener('click',()=>{heCoinManual=false;uploadedLogoImg=null;window.__heGameLogoUrl='';saveData.logoCrop={zoom:1,ox:0,oy:0};heRefreshCoinLogo();persistSave();showToast('Default logo restored');});
      document.getElementById('btn-logo-save').addEventListener('click',()=>{persistSave();document.getElementById('screen-logo').classList.add('hidden');showToast('Logo applied');});

      updateHUD();
      // ===== v3.31 language: default English, full BN, synced with website =====
      function heApplyGameFont(l){
        let font='';
        try{const f=(typeof heLiveConfig!=='undefined'&&heLiveConfig&&heLiveConfig.fonts)||{};const inApp=/HoneyEntertainmentApp/.test(navigator.userAgent)||!!window.HoneyApp;font=(((inApp?f['APP_'+l]:null)||{}).game||(f[l]||{}).game||'').trim();}catch(e){} /* v3.35 app font first in app */
        if(font&&typeof loadHeGoogleFont==='function')loadHeGoogleFont(font);
        const stack=font?("'"+font+"','Hind Siliguri','Noto Sans Bengali','Inter',sans-serif"):(l==='BN'?"'Hind Siliguri','Noto Sans Bengali','Inter',sans-serif":"'Inter','Hind Siliguri','Noto Sans Bengali',sans-serif");
        rootEl.style.setProperty('--he-game-font',stack);
      }
      const HE_DYNAMIC_IDS=['home-best-score','hud-coins','hud-level','hud-dist','hud-combo-val','countdown-num','go-coins','go-best','go-level','go-dist','home-env-chip','hud-env-badge','btn-lang-home','btn-rot-auto','btn-auto-outfit','he-game-close','toast','hud-popup'];
      function heApplyLang(l){
        saveData.lang=(l==='BN')?'BN':'EN'; persistSave();
        const bn=saveData.lang==='BN';
        document.getElementById('btn-lang-home').textContent=bn?'বাং':'EN';
        rootEl.querySelectorAll('button,span,div,h1,h2,label').forEach(el=>{
          if(el.children.length)return;
          if(HE_DYNAMIC_IDS.indexOf(el.id)!==-1)return;
          if(el.classList&&(el.classList.contains('tray-name')||el.classList.contains('tray-tag')))return;
          const t=el.textContent.trim();
          if(!el.dataset.en){ if(HE_I18N.BN[t]!==undefined||HE_I18N.EN[t]!==undefined)el.dataset.en=t; else return; }
          el.textContent=bn?(HE_I18N.BN[el.dataset.en]||el.dataset.en):el.dataset.en;
        });
        rootEl.querySelectorAll('[title]').forEach(el=>{
          if(!el.dataset.titleEn)el.dataset.titleEn=el.title;
          el.title=bn?(HE_I18N.BN[el.dataset.titleEn]||el.dataset.titleEn):el.dataset.titleEn;
        });
        const exitBtn=document.getElementById('he-game-close');
        if(exitBtn){exitBtn.querySelector('span').textContent=tr('✕ Exit');exitBtn.title=tr('Exit');exitBtn.dataset.titleEn='Exit';}
        document.getElementById('btn-rot-auto').textContent=tr(dressAutoSpin?'Auto Spin: ON':'Auto Spin: OFF');
        applyAccessories();
        document.querySelectorAll('#world-tray .tray-card').forEach(c=>{
          const nm=c.querySelector('.tray-name'),tg=c.querySelector('.tray-tag');
          if(nm&&c.dataset.enName)nm.textContent=tr(c.dataset.enName);
          if(tg)tg.textContent=(saveData.worldMode===c.dataset.world)?tr('Selected'):tr(c.dataset.enTag||'');
          if(c.dataset.enName)c.title=tr(c.dataset.enName);
        });
        renderWardrobeTray(currentWardrobeTab);
        applyEnvironment(activeEnvId,false);
        heApplyGameFont(saveData.lang);
      }
      document.getElementById('btn-lang-home').addEventListener('click',()=>{
        AudioEngine.unlock();
        const next=saveData.lang==='BN'?'EN':'BN';
        try{if(typeof currentLang!=='undefined'&&currentLang!==next&&typeof toggleLang==='function')toggleLang();}catch(e){}
        heApplyLang(next);
      });
      function heSiteLang(){try{return (typeof currentLang!=='undefined'&&currentLang==='BN')?'BN':'EN';}catch(e){return 'EN';}}
      heApplyLang(heSiteLang());
      setInterval(()=>{try{if(rootEl.classList.contains('he-open')&&heSiteLang()!==saveData.lang)heApplyLang(heSiteLang());}catch(e){}},800);
      // close game back to website homepage + back button
      let heHistPushed=false;
      function heCloseGame(fromPop){
        rootEl.classList.remove('he-open');rootEl.classList.remove('pseudo-fullscreen');
        if(document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen().catch(()=>{});
        try{AudioEngine.enabled=false;if(AudioEngine.master)AudioEngine.master.gain.value=0;}catch(e){}
        document.body.style.overflow='';
        if(heHistPushed&&!fromPop){heHistPushed=false;try{history.back();}catch(e){}}
        else heHistPushed=false;
      }
      document.getElementById('he-game-close').addEventListener('click',()=>heCloseGame(false));
      document.getElementById('btn-pause-exit').addEventListener('click',()=>heCloseGame(false));
      document.getElementById('btn-go-exit').addEventListener('click',()=>heCloseGame(false));
      window.addEventListener('popstate',()=>{if(rootEl.classList.contains('he-open'))heCloseGame(true);});
      window.HoneyGame={open:function(){
        rootEl.classList.add('he-open');document.body.style.overflow='hidden';
        try{history.pushState({heGame:1},'');heHistPushed=true;}catch(e){}
        try{heApplyLang(heSiteLang());}catch(e){}
        try{heUpdateBillboards();}catch(e){}
        try{heRefreshCoinLogo();}catch(e){}
        try{AudioEngine.enabled=saveData.soundOn!==false;if(AudioEngine.master)AudioEngine.master.gain.value=AudioEngine.enabled?0.8:0;syncSoundIcons();}catch(e){}
        handleResize();
      },close:function(){heCloseGame(false);}};
      handleResize();tick();
    })();
   }
  if(window.THREE){ start(); }
  else{ var s=document.createElement('script'); s.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'; s.onload=start; document.head.appendChild(s); }
}
heInjectGame();
})();
