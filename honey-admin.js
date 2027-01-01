    // ===== HONEY ENTERTAINMENT ADMIN, BILINGUAL I18N, LOCKOUT, FONTS & CLOUD SYNC ENGINE =====
/* ===== WEBSITE VERSION — প্রতিটা নতুন update-এ শুধু এই এক জায়গা বদলালেই
   admin panel-এ Cloud Sync-এর পাশে নতুন version automatic দেখাবে ===== */
const HE_WEBSITE_VERSION = "v3.45";
window.HE_WEBSITE_VERSION = HE_WEBSITE_VERSION;
function heRenderVersionPill320() {
    var sync = document.getElementById("heSyncStatusPill");
    if (!sync) return;
    var pill = document.getElementById("heVersionPill");
    if (!pill) {
        pill = document.createElement("span");
        pill.id = "heVersionPill";
        pill.className = "he-sync-pill";
        pill.style.cssText = "color:var(--accent);border-color:var(--accent);" +
            "background:transparent;margin-left:6px;white-space:nowrap;";
        sync.parentNode.insertBefore(pill, sync.nextSibling);
    }
    var bn = (typeof currentLang !== "undefined" && currentLang === "BN");
    pill.textContent = HE_WEBSITE_VERSION;
    pill.title = bn ? "ওয়েবসাইটের বর্তমান ভার্সন" : "Current website version";
}
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", heRenderVersionPill320);
} else { heRenderVersionPill320(); }
const HONEY_FIREBASE_DB_URL = "https://honey-65aad-default-rtdb.asia-southeast1.firebasedatabase.app";
const HONEY_ADMIN_STORAGE_KEY = "he_admin_live_config_v1";
const HONEY_LOCKOUT_STORAGE_KEY = "he_admin_pin_lockout_v1";
// ===== ADMIN PASSWORD PROTECTION (v3) =====
// The admin password and the master key are no longer written anywhere in this file, in the cloud config,
// or in localStorage. Only a slow one-way "verifier" (PBKDF2-HMAC-SHA-256, random salt) is kept:
//   pinV = { a:"pbkdf2-sha256", i:<iterations>, s:<salt base64>, h:<hash base64>[, t:<hash of trimmed value>] }
// HONEY_PIN_V below is the verifier of the built-in (default) password; the cloud config field `pinV`
// overrides it after a password change. An old plain `pin` still found in the cloud/local cache keeps working
// (kept in memory only) and is replaced by a verifier on the next save.
const HONEY_PIN_KDF_ITERS = 300000;
const HONEY_PIN_V = {"a":"pbkdf2-sha256","i":300000,"s":"TT0sPl8VQa5dUUFL96fAdw==","h":"LlecM5J11VmSHgr3X02vGLkK1ieZVVc37/BbM/CX9Lw="};
const HONEY_MASTER_V = {"a":"pbkdf2-sha256","i":300000,"s":"0DifMxKmuUZqwGXlfMEHFQ==","h":"+cAHzuD90H16+F/wHvzYDO80D8WYZO4dZSaed32qFz0="};
const HONEY_PINV_SEEN_KEY = "he_admin_pinv_seen_v1";
// ---- pure-JS SHA-256 / PBKDF2 (fallback) ----
const HE_SHA_K = new Int32Array([0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2]);
const HE_SHA_W = new Int32Array(64);
// one SHA-256 compression: st (Int32Array 8) is updated in place with block m (Int32Array 16, big-endian words)
function heShaCompress(st, m) {
    const w = HE_SHA_W, K = HE_SHA_K;
    let i, a = st[0], b = st[1], c = st[2], d = st[3], e = st[4], f = st[5], g = st[6], h = st[7], t1, t2, x, y;
    for (i = 0; i < 16; i++) w[i] = m[i];
    for (i = 16; i < 64; i++) {
        x = w[i - 15]; y = w[i - 2];
        w[i] = (w[i - 16] + (((x >>> 7) | (x << 25)) ^ ((x >>> 18) | (x << 14)) ^ (x >>> 3)) + w[i - 7] + (((y >>> 17) | (y << 15)) ^ ((y >>> 19) | (y << 13)) ^ (y >>> 10))) | 0;
    }
    for (i = 0; i < 64; i++) {
        t1 = (h + (((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7))) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0;
        t2 = ((((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10))) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
    }
    st[0] = (st[0] + a) | 0; st[1] = (st[1] + b) | 0; st[2] = (st[2] + c) | 0; st[3] = (st[3] + d) | 0;
    st[4] = (st[4] + e) | 0; st[5] = (st[5] + f) | 0; st[6] = (st[6] + g) | 0; st[7] = (st[7] + h) | 0;
}
function heShaInit() { return new Int32Array([0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19]); }
// hash `bytes` continuing from state `st` that has already absorbed `prevLen` bytes (multiple of 64)
function heShaFinish(st, bytes, prevLen) {
    const total = prevLen + bytes.length;
    const padLen = (((bytes.length + 9) + 63) >> 6) << 6;
    const buf = new Uint8Array(padLen);
    buf.set(bytes); buf[bytes.length] = 0x80;
    const bits = total * 8;
    buf[padLen - 4] = (bits >>> 24) & 255; buf[padLen - 3] = (bits >>> 16) & 255; buf[padLen - 2] = (bits >>> 8) & 255; buf[padLen - 1] = bits & 255;
    buf[padLen - 5] = Math.floor(total / 536870912) & 255;
    const m = new Int32Array(16);
    for (let o = 0; o < padLen; o += 64) {
        for (let j = 0; j < 16; j++) m[j] = (buf[o + j * 4] << 24) | (buf[o + j * 4 + 1] << 16) | (buf[o + j * 4 + 2] << 8) | buf[o + j * 4 + 3];
        heShaCompress(st, m);
    }
    return st;
}
function heShaWordsToBytes(st) {
    const out = new Uint8Array(32);
    for (let j = 0; j < 8; j++) { out[j * 4] = st[j] >>> 24; out[j * 4 + 1] = (st[j] >>> 16) & 255; out[j * 4 + 2] = (st[j] >>> 8) & 255; out[j * 4 + 3] = st[j] & 255; }
    return out;
}
// PBKDF2-HMAC-SHA-256, 32-byte output, pure JS. Works in slices so the page never freezes.
async function hePbkdf2Js(pwBytes, saltBytes, iters) {
    let key = pwBytes;
    if (key.length > 64) key = heShaWordsToBytes(heShaFinish(heShaInit(), key, 0));
    const ik = new Uint8Array(64), ok = new Uint8Array(64);
    for (let j = 0; j < 64; j++) { const kb = j < key.length ? key[j] : 0; ik[j] = kb ^ 0x36; ok[j] = kb ^ 0x5c; }
    const toWords = b => { const m = new Int32Array(16); for (let j = 0; j < 16; j++) m[j] = (b[j * 4] << 24) | (b[j * 4 + 1] << 16) | (b[j * 4 + 2] << 8) | b[j * 4 + 3]; return m; };
    const iState = heShaInit(); heShaCompress(iState, toWords(ik));
    const oState = heShaInit(); heShaCompress(oState, toWords(ok));
    // U1 = HMAC(pw, salt || 00000001)
    const first = new Uint8Array(saltBytes.length + 4); first.set(saltBytes); first[saltBytes.length + 3] = 1;
    const st = new Int32Array(8), blk = new Int32Array(16);
    st.set(iState); heShaFinish(st, first, 64);
    blk[8] = 0x80000000 | 0; blk[15] = 768; // 32-byte message after one 64-byte block
    for (let j = 0; j < 8; j++) blk[j] = st[j];
    st.set(oState); heShaCompress(st, blk);
    const acc = new Int32Array(st);
    let sliceStart = Date.now();
    for (let n = 1; n < iters; n++) {
        for (let j = 0; j < 8; j++) blk[j] = st[j];
        st.set(iState); heShaCompress(st, blk);
        for (let j = 0; j < 8; j++) blk[j] = st[j];
        st.set(oState); heShaCompress(st, blk);
        for (let j = 0; j < 8; j++) acc[j] ^= st[j];
        if ((n & 255) === 0 && Date.now() - sliceStart > 16) { await new Promise(r => setTimeout(r, 0)); sliceStart = Date.now(); }
    }
    return heShaWordsToBytes(acc);
}
// ---- helpers ----
function heUtf8Bytes(str) {
    str = String(str);
    if (typeof TextEncoder !== "undefined") return new TextEncoder().encode(str);
    const esc = unescape(encodeURIComponent(str));
    const out = new Uint8Array(esc.length);
    for (let j = 0; j < esc.length; j++) out[j] = esc.charCodeAt(j);
    return out;
}
function heB64FromBytes(bytes) { let s = ""; for (let j = 0; j < bytes.length; j++) s += String.fromCharCode(bytes[j]); return btoa(s); }
function heB64ToBytes(b64) { const s = atob(b64); const out = new Uint8Array(s.length); for (let j = 0; j < s.length; j++) out[j] = s.charCodeAt(j); return out; }
function heStrEqSafe(a, b) {
    a = String(a); b = String(b);
    let diff = a.length ^ b.length;
    for (let j = 0; j < a.length && j < b.length; j++) diff |= a.charCodeAt(j) ^ b.charCodeAt(j);
    return diff === 0;
}
// PBKDF2 through WebCrypto when the browser offers it (https pages), otherwise the pure-JS version above.
// There is never a plain-text fallback.
async function hePinKdf(text, saltB64, iters) {
    const pw = heUtf8Bytes(text), salt = heB64ToBytes(saltB64);
    try {
        const subtle = (typeof crypto !== "undefined" && crypto) ? crypto.subtle : null;
        if (subtle && typeof subtle.importKey === "function") {
            const key = await subtle.importKey("raw", pw, "PBKDF2", false, ["deriveBits"]);
            const bits = await subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: salt, iterations: iters }, key, 256);
            const out = new Uint8Array(bits);
            if (out.length === 32) return heB64FromBytes(out);
        }
    } catch (e) {}
    return heB64FromBytes(await hePbkdf2Js(pw, salt, iters));
}
function hePinVValid(v) {
    return Boolean(v) && typeof v === "object" && v.a === "pbkdf2-sha256"
        && typeof v.i === "number" && v.i === Math.floor(v.i) && v.i >= 1000 && v.i <= 5000000
        && typeof v.s === "string" && /^[A-Za-z0-9+/]{8,88}={0,2}$/.test(v.s)
        && typeof v.h === "string" && /^[A-Za-z0-9+/]{43}=$/.test(v.h)
        && (v.t === undefined || v.t === null || (typeof v.t === "string" && /^[A-Za-z0-9+/]{43}=$/.test(v.t)));
}
function hePinVClean(v) {
    const out = { a: "pbkdf2-sha256", i: v.i, s: v.s, h: v.h };
    if (typeof v.t === "string" && v.t) out.t = v.t;
    return out;
}
// trimmed=true is the login box rule of the original code (typed text and stored password both trimmed);
// trimmed=false is the exact comparison used by the confirm steps and the Security screen.
async function heVerifierCheck(v, text, trimmed) {
    const got = await hePinKdf(text, v.s, v.i);
    return heStrEqSafe(got, (trimmed && v.t) ? v.t : v.h);
}
async function heVerifierMake(text) {
    text = String(text);
    const saltBytes = new Uint8Array(16);
    try { crypto.getRandomValues(saltBytes); }
    catch (e) { for (let j = 0; j < 16; j++) saltBytes[j] = Math.floor(Math.random() * 256) ^ ((Date.now() >>> (j % 4)) & 255); }
    const v = { a: "pbkdf2-sha256", i: HONEY_PIN_KDF_ITERS, s: heB64FromBytes(saltBytes), h: "" };
    v.h = await hePinKdf(text, v.s, v.i);
    if (text.trim() !== text) v.t = await hePinKdf(text.trim(), v.s, v.i);
    return v;
}
// Last verifier this device saw in the config. Used only to notice when a not-yet-refreshed old page
// has written the old plain password back over a newer one (see HeLegacyPin.resolve).
let hePinVSeenJson = null;
function hePinVSeenGet() {
    try {
        if (hePinVSeenJson === null) hePinVSeenJson = localStorage.getItem(HONEY_PINV_SEEN_KEY) || "";
        if (hePinVSeenJson) { const v = JSON.parse(hePinVSeenJson); if (hePinVValid(v)) return hePinVClean(v); }
    } catch (e) {}
    return null;
}
function hePinVSeenSet(v) {
    try {
        const json = JSON.stringify(v);
        if (json === hePinVSeenJson) return;
        hePinVSeenJson = json;
        localStorage.setItem(HONEY_PINV_SEEN_KEY, json);
    } catch (e) {}
}
// Holder for an old plain `pin` that is still in the cloud (or in an old local cache). It lives in memory only:
// toJSON() returns undefined, so JSON.stringify() leaves it out of every save and every localStorage write.
function HeLegacyPin(plain, seen) { this.p = plain; this.seen = seen || null; this.r = undefined; }
HeLegacyPin.prototype.toJSON = function() { return undefined; };
// Decides what is really the password when a plain `pin` shows up:
//  - this device has never seen a verifier            -> the plain pin (exactly the old behaviour)
//  - plain pin is the same password as the verifier   -> the verifier (an old page only wrote it back)
//  - plain pin is the built-in default password       -> the verifier (an old page fell back to its default
//                                                        and overwrote a newer password; ignore that)
//  - anything else                                     -> the plain pin (password was changed from an old page)
HeLegacyPin.prototype.resolve = function() {
    if (this.r !== undefined) return Promise.resolve(this.r);
    if (!this._job) {
        const self = this;
        this._job = (async function() {
            let eff = null;
            if (self.seen) {
                const plain = String(self.p);
                if ((await heVerifierCheck(self.seen, plain, false)) || (await heVerifierCheck(HONEY_PIN_V, plain, false))) eff = self.seen;
            }
            self.r = eff;
            return eff;
        })();
    }
    return this._job;
};
// An old local cache written by the previous code still holds the plain password: take it out of
// localStorage right now and keep it in memory only (needed if the cloud cannot be reached).
let heScrubbedLocalPin = null;
(function() {
    try {
        const raw = localStorage.getItem(HONEY_ADMIN_STORAGE_KEY);
        if (!raw || raw.indexOf('"pin"') === -1) return;
        const obj = JSON.parse(raw);
        if (!obj || typeof obj !== "object" || !Object.prototype.hasOwnProperty.call(obj, "pin")) return;
        if (obj.pin && !hePinVValid(obj.pinV)) heScrubbedLocalPin = obj.pin;
        delete obj.pin;
        localStorage.setItem(HONEY_ADMIN_STORAGE_KEY, JSON.stringify(obj));
    } catch (e) {}
})();
// Used by normalizeHeConfig(): returns the verifier, or an in-memory holder for an old plain pin, or undefined
// (= built-in password). The plain `pin` field itself is never copied into the config again.
function hePinNorm(r) {
    const v = r ? r.pinV : null;
    if (v instanceof HeLegacyPin) return v;
    if (hePinVValid(v)) { const c = hePinVClean(v); hePinVSeenSet(c); return c; }
    const plain = (r && r.pin) || heScrubbedLocalPin;
    if (plain) return new HeLegacyPin(plain, hePinVSeenGet());
    return undefined;
}
// The one place where a typed password is checked (login box, confirm steps, Security screen).
async function hePinMatches(entered, trimmed) {
    const v = heLiveConfig ? heLiveConfig.pinV : null;
    if (v instanceof HeLegacyPin) {
        const eff = await v.resolve();
        if (eff) return heVerifierCheck(eff, entered, trimmed);
        return trimmed ? (entered === String(v.p).trim()) : (entered === v.p);
    }
    if (hePinVValid(v)) return heVerifierCheck(v, entered, trimmed);
    return heVerifierCheck(HONEY_PIN_V, entered, trimmed);
}
// Before a save: turn an old plain pin into a verifier, so the save removes the plain pin from the cloud.
function hePinNeedsMigration() { return Boolean(heLiveConfig && heLiveConfig.pinV instanceof HeLegacyPin); }
let hePinMigrateJob = null;
function hePinMigrateBeforeSave() {
    if (!hePinMigrateJob) {
        hePinMigrateJob = (async function() {
            try {
                const holder = heLiveConfig.pinV;
                const eff = await holder.resolve();
                const next = eff || await heVerifierMake(holder.p);
                if (heLiveConfig && heLiveConfig.pinV === holder) heLiveConfig.pinV = next;
            } catch (e) {
                console.warn("Password verifier migration skipped:", e && e.message);
            } finally {
                hePinMigrateJob = null;
            }
        })();
    }
    return hePinMigrateJob;
}
let heLiveConfig = {
    logoUrl: "",
    siteNameLine1: "",
    siteNameLine2: "",
    coverUrl: "",
    wallpapers: {
        honey: { single: "", customEnabled: false, slides: ["", "", ""], intervalSec: 5 },
        dark:  { single: "", customEnabled: false, slides: ["", "", ""], intervalSec: 5 },
        light: { single: "", customEnabled: false, slides: ["", "", ""], intervalSec: 5 }
    },
    addedShorts: [],
    deletedShorts: [],
    editedShorts: {},
    addedFullEpisodes: [],
    deletedFullEpisodes: [],
    editedFullEpisodes: {},
    fullEpNewOverrides: {},
    addedBaahubaliShorts: [],
    deletedBaahubaliShorts: [],
    editedBaahubaliShorts: {},
    baahubaliFullEmbed: null,
    baahubaliFullThumb: null,
    addedPhotos: [],
    deletedPhotos: [],
    songLibrary: { folderId: "12wiB75cjRzBIn_-VlMG1pOvFIAaoeaSl", appsScriptUrl: "https://script.google.com/macros/s/AKfycbwSAQwCsJg8Zivz1qQJH1G3QInX4WimHWocH8o1p1o8FZm6cWj15BK-Ym_g-_zm0u-mKA/exec", /* v3.40: built-in default, no admin setup needed */ apiKey: "", names: {}, namesByFile: {}, cache: [], cacheAt: 0, cacheSource: "" },
    editedPhotos: {},
    activityLog: [],
    recycleBin: [],
    fonts: { EN: {}, BN: {}, APP_EN: {}, APP_BN: {} }, /* v3.35 separate app fonts */
    seasonalModes: {
        winter: false,
        newYear: false,
        newYearTarget: new Date().getFullYear() + 1,
        newYearAnims: ["fw_gold", "sf_gold", "gl_amber"],
        newYearMsgEn: "Welcome to " + (new Date().getFullYear() + 1),
        newYearMsgBn: "নতুন বছরকে স্বাগতম " + (new Date().getFullYear() + 1),
        snowAmount: 5,
        snowSpeed: 110,
        snowMaxHeight: 16,
        snowPlay: true
    }
};
/* Winter snow settings: a missing / broken value always falls back to its default */
function heSnowNum(v, min, max, def) {
    const n = Math.round(Number(v));
    return (isFinite(n) && n >= min && n <= max) ? n : def;
}
/* Build-up speed is a percentage of the v3.2 default speed (100% = v3.2 slider 5).
   Admin range 20%-600%; unset/invalid = 110% (v3.3 default, 10% faster than v3.2).
   An old saved 1-10 slider value converts to the percentage that meant the same speed in v3.2,
   so a saved setting never silently jumps. */
function heSnowSpeedPct(v) {
    const n = Number(v);
    if (!isFinite(n) || n <= 0) return 110;
    if (n === 5) return 110;   /* the old default itself: it follows the new default (+10%) */
    if (n <= 10) return Math.round(100 * Math.pow(2, (Math.max(1, n) - 5) / 2.5));
    return Math.min(600, Math.max(20, Math.round(n)));
}
const HE_BASE_SHORTS = (typeof originalFeedData !== "undefined") ? originalFeedData.slice() : [];
const HE_BASE_FULL_EPS = (typeof welcomeVideoData !== "undefined") ? welcomeVideoData.slice() : [];
const HE_BASE_BH_SHORTS = (typeof baahubaliFbShortsList !== "undefined") ? baahubaliFbShortsList.slice() : [];
const HE_BASE_GALLERY = (window.galleryItems) ? window.galleryItems.slice() : [];
const hePendingFonts = { EN: {}, BN: {}, APP_EN: {}, APP_BN: {} };
/* ===== NEW YEAR v3: extra seasonalModes keys (shared helper, hoisted) =====
   Returns ALL extra New Year keys, validated, with defaults when missing or invalid.
   nySound: which real recorded celebration sound ("none" = silent); old synthesised ids map to the nearest real one.
   nyCelebDays: how long the celebration lasts. */
function heNyExtraNormalize(sm) {
    var s = (sm && typeof sm === "object") ? sm : {};
    var sounds = ["fw_show", "fw_finale", "fw_booms", "fw_crackle", "fw_distant", "none"];
    var oldMap = { boom: "fw_booms", whistle: "fw_show", crackle: "fw_crackle", pop: "fw_distant", chime: "fw_show", party: "fw_finale" };
    var snd = (typeof s.nySound === "string" && sounds.indexOf(s.nySound) !== -1) ? s.nySound : (oldMap[s.nySound] || "fw_show");
    var d = parseInt(s.nyCelebDays, 10);
    if (d !== 1 && d !== 2 && d !== 3 && d !== 7) d = 2;
    /* v3.5: countdown style + countdown voice (admin-chosen, synced like the sound above).
       Missing/invalid = the original gold-ring look and the default voice, so old settings load unchanged. */
    /* v3.6: ten countdown styles, sixteen countdown voices (8 female + 8 male, same ids as
       v3.5 for the first ten so saved choices keep working), and the optional greeting voice.
       Missing greeting setting (old settings) = ON with the celebration female voice. */
    var countStyles = ["cd_gold", "cd_spark", "cd_crystal", "cd_festive", "cd_royal", "cd_neon", "cd_rose", "cd_emerald", "cd_snowglobe", "cd_sunset"];
    var countVoices = ["vc_clear_f", "vc_studio_f", "vc_cheer_f", "vc_soft_f", "vc_whisper_f", "vc_party_f", "vc_bright_f", "vc_golden_f", "vc_announcer_m", "vc_deep_m", "vc_calm_m", "vc_warm_m", "vc_cinema_m", "vc_hero_m", "vc_bold_m", "vc_star_m", "none"];
    var greetVoices = ["gr_celebration_f", "gr_warm_f", "gr_announcer_m", "gr_party_m", "none"];
    var cst = (typeof s.nyCountStyle === "string" && countStyles.indexOf(s.nyCountStyle) !== -1) ? s.nyCountStyle : "cd_gold";
    var cvo = (typeof s.nyCountVoice === "string" && countVoices.indexOf(s.nyCountVoice) !== -1) ? s.nyCountVoice : "vc_clear_f";
    var gvo = (typeof s.nyGreetVoice === "string" && greetVoices.indexOf(s.nyGreetVoice) !== -1) ? s.nyGreetVoice : "gr_celebration_f";
    return { nySound: snd, nyCelebDays: d, nyCountStyle: cst, nyCountVoice: cvo, nyGreetVoice: gvo };
}
/* Default target year when none is saved: stays on the year that has just begun while its
   celebration is still running, instead of jumping to the following year at midnight. */
function heNyDefaultTargetYear() {
    var now = new Date(), y = now.getFullYear(), days = 2;
    try { days = heNyExtraNormalize(heLiveConfig && heLiveConfig.seasonalModes).nyCelebDays; } catch (e) {}
    return (now.getTime() - new Date(y, 0, 1, 0, 0, 0).getTime() < days * 86400000) ? y : y + 1;
}

/* ===== ALL GOOGLE FONTS LIST (ENGLISH & BANGLA) ===== */
const HE_BANGLA_FONTS = [
    "Hind Siliguri", "Noto Sans Bengali", "Noto Serif Bengali", "Baloo Da 2",
    "Galada", "Mina", "Atma", "Tiro Bangla", "Anek Bengali", "Alkatra", "Shantell Sans"
];

const HE_ENGLISH_FONTS = [
    "Inter", "Roboto", "Open Sans", "Lato", "Montserrat", "Poppins", "Source Sans 3",
    "Oswald", "Raleway", "Nunito", "Ubuntu", "Merriweather", "Playfair Display",
    "Rubik", "PT Sans", "Noto Sans", "Work Sans", "Fira Sans", "Quicksand", "Karla",
    "Barlow", "Mulish", "Titillium Web", "Heebo", "IBM Plex Sans", "DM Sans",
    "Manrope", "Plus Jakarta Sans", "Space Grotesk", "Outfit", "Syne", "Urbanist",
    "Figtree", "Lexend", "Sora", "Archivo", "Chivo", "Jost", "Kanit", "Prompt",
    "Bebas Neue", "Anton", "Orbitron", "Cinzel", "Cinzel Decorative", "Cormorant Garamond",
    "EB Garamond", "Libre Baskerville", "Lora", "Bitter", "Crimson Text", "PT Serif",
    "DM Serif Display", "Abril Fatface", "Righteous", "Alfa Slab One", "Russo One",
    "Bungee", "Black Ops One", "Teko", "Fjalla One", "Fredoka", "Comfortaa",
    "Varela Round", "Pacifico", "Lobster", "Dancing Script", "Caveat", "Satisfy",
    "Great Vibes", "Sacramento", "Courgette", "Kaushan Script", "Permanent Marker",
    "Shadows Into Light", "Indie Flower", "Amatic SC", "Patrick Hand", "Cookie",
    "Yellowtail", "Tangerine", "Allura", "Alex Brush", "Parisienne", "Mr Dafoe",
    "JetBrains Mono", "Fira Code", "Source Code Pro", "Roboto Mono", "Space Mono",
    "IBM Plex Mono", "Inconsolata", "Ubuntu Mono", "Courier Prime", "Share Tech Mono",
    "Exo 2", "Rajdhani", "Audiowide", "Chakra Petch", "Michroma", "Electrolize",
    "Press Start 2P", "VT323", "Silkscreen", "Bangers", "Creepster", "Bungee Shade",
    "Monoton", "Unbounded", "Syne Mono", "Instrument Serif", "Fraunces", "Bodoni Moda",
    "Spectral", "Vollkorn", "Zilla Slab", "Arvo", "Rokkitt", "Crete Round",
    "Josefin Sans", "Catamaran", "Cabin", "Oxygen", "Dosis", "Abel", "Asap",
    "Signika", "Varela", "Exo", "Maven Pro", "Questrial", "Didact Gothic",
    "Alegreya", "Alegreya Sans", "Yanone Kaffeesatz", "Passion One", "Staatliches",
    "Patua One", "Concert One", "Titan One", "Luckiest Guy", "Boogaloo", "Chewy"
];
const HE_FONT_CATEGORIES = [
    { key: "brand", en: "Website Title (HONEY ENTERTAINMENT)", bn: "মূল টাইটেল (HONEY ENTERTAINMENT)", enOnly: true },
    { key: "heading", en: "Section Headings (Reels Video, Collections, etc.)", bn: "সেকশন হেডিং (Reels ভিডিও, কালেকশন ইত্যাদি)" },
    { key: "topLabel", en: "Top Labels (Full episode / Baahubali 2D)", bn: "বাটনের উপরের লেখা (সম্পূর্ণ পর্ব / বাহুবলী 2D)" },
    { key: "button", en: "All Buttons (Watch, Filters, Menu, etc.)", bn: "সব বাটনের লেখা (Watch, ফিল্টার, মেনু ইত্যাদি)" },
    { key: "search", en: "Search Bar & Results", bn: "সার্চ বার ও ফলাফল" },
    { key: "subtext", en: "Status & Info Subtext", bn: "স্ট্যাটাস ও তথ্য সাব-টেক্সট" },
    { key: "footer", en: "Follow Us, Thank You, Footer, Full Ep Title & Coming Soon", bn: "Follow Us, ধন্যবাদ, ফুটার, ফুল এপিসোড টাইটেল ও Coming Soon" },
  { key: "baahubali", en: "Baahubali Epic Heading (BAAHUBALI)", bn: "বাহুবলী মূল টাইটেল (BAAHUBALI)", enOnly: true },
    { key: "rockSong", en: "Rock Song Comic Heading (COMIC ROCK SONG / কমিক রক সং)", bn: "রক সং কমিক টাইটেল (COMIC ROCK SONG / কমিক রক সং)" },
    { key: "toast", en: "Notification & Toast Messages", bn: "নোটিফিকেশন ও মেসেজ (Toast)" },
    { key: "admin", en: "Admin Panel & PIN Box", bn: "অ্যাডমিন প্যানেল ও পিন বক্স" },
    { key: "activityLog", en: "Admin Activity Log", bn: "অ্যাডমিন অ্যাক্টিভিটি লগ" },
    { key: "recycleBin", en: "Admin Recycle Bin", bn: "অ্যাডমিন রিসাইকেল বিন" },
    { key: "game", en: "Run Game Text (English)", bn: "Run গেমের লেখা (বাংলা)" }
];

let heFontEditLang = "EN";
const heLoadedGoogleFonts = new Set();

function loadHeGoogleFont(fontName) {
    if (!fontName || fontName === "default" || heLoadedGoogleFonts.has(fontName)) return;
    heLoadedGoogleFonts.add(fontName);
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=" + encodeURIComponent(fontName).replace(/%20/g, "+") + ":wght@400;600;700;800;900&display=swap";
    document.head.appendChild(link);
}

function applyHeFontsToSite() {
    const activeLang = (typeof currentLang !== "undefined" && currentLang === "BN") ? "BN" : "EN";
    const inApp335 = /HoneyEntertainmentApp/.test(navigator.userAgent) || !!window.HoneyApp;
    const enMap = (heLiveConfig.fonts && ((inApp335 && heLiveConfig.fonts.APP_EN) || heLiveConfig.fonts.EN)) || {};
    const bnMap = (heLiveConfig.fonts && ((inApp335 && heLiveConfig.fonts.APP_BN) || heLiveConfig.fonts.BN)) || {};
    const enBase335 = (heLiveConfig.fonts && heLiveConfig.fonts.EN) || {};
    const bnBase335 = (heLiveConfig.fonts && heLiveConfig.fonts.BN) || {};
    const root = document.documentElement;

    HE_FONT_CATEGORIES.forEach(cat => {
        const sourceMap = (cat.enOnly || activeLang === "EN") ? enMap : bnMap;
        const baseMap335 = (cat.enOnly || activeLang === "EN") ? enBase335 : bnBase335;
        const fontName = ((sourceMap[cat.key] || baseMap335[cat.key] || "") + "").trim(); /* v3.35 app font, else browser font */
        const attr = "data-he-f-" + cat.key.toLowerCase();
        const cssVar = "--he-f-" + cat.key.toLowerCase();
        if (fontName) {
            loadHeGoogleFont(fontName);
            root.setAttribute(attr, "1");
            root.style.setProperty(cssVar, `'${fontName}', 'Hind Siliguri', 'Inter', sans-serif`);
        } else {
            root.removeAttribute(attr);
            root.style.removeProperty(cssVar);
        }
    });
}

function switchHeFontEditLang(langCode) {
    heFontEditLang = ["EN", "BN", "APP_EN", "APP_BN"].indexOf(langCode) !== -1 ? langCode : "EN";
    [["heFontModeEnBtn", "EN"], ["heFontModeBnBtn", "BN"], ["heFontModeAppEnBtn", "APP_EN"], ["heFontModeAppBnBtn", "APP_BN"]]
        .forEach(function (pair) { const b = document.getElementById(pair[0]); if (b) b.classList.toggle("active", heFontEditLang === pair[1]); });
    renderHeFontControls();
}

function renderHeFontControls() {
    const grid = document.getElementById("heFontControlsGrid");
    if (!grid) return;
    const t = getHeAdminLang();
    const isSiteBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    if (!heLiveConfig.fonts) heLiveConfig.fonts = { EN: {}, BN: {}, APP_EN: {}, APP_BN: {} };
    if (!heLiveConfig.fonts[heFontEditLang]) heLiveConfig.fonts[heFontEditLang] = {};
    if (!hePendingFonts[heFontEditLang]) hePendingFonts[heFontEditLang] = {};

    const selectedMap = heLiveConfig.fonts[heFontEditLang];
    const pendingMap = hePendingFonts[heFontEditLang];
    const visibleCategories = HE_FONT_CATEGORIES.filter(cat => !(heFontEditLang.endsWith("BN") && cat.enOnly));

    grid.innerHTML = visibleCategories.map(cat => {
        const hasPending = Object.prototype.hasOwnProperty.call(pendingMap, cat.key);
        const curVal = hasPending ? pendingMap[cat.key] : (selectedMap[cat.key] || "");
        const labelTxt = isSiteBN ? cat.bn : cat.en;
        const displayVal = curVal || t.fontDefault;
        if (curVal) loadHeGoogleFont(curVal);
        return `
            <div>
                <label class="he-label">${labelTxt}</label>
                <div class="he-font-row-controls">
                    <div class="he-font-dropdown" id="heFontDrop_${cat.key}">
                        <div class="he-font-combo-wrap">
                            <input type="text"
                                   readonly
                                   class="he-font-combo-input"
                                   id="heFontInput_${cat.key}"
                                   value="${displayVal.replace(/"/g, '&quot;')}"
                                   data-saved="${displayVal.replace(/"/g, '&quot;')}"
                                   placeholder="${t.fontSearchPh}"
                                   autocomplete="off"
                                   style="${curVal ? `font-family:'${curVal}',sans-serif;` : ''}"
                                   onclick="handleHeFontBoxTap('${cat.key}', this, event)"
                                   oninput="filterHeFontList('${cat.key}', this.value)">
                            <span class="he-font-arrow">▾</span>
                        </div>
                        <div class="he-font-menu" onclick="event.stopPropagation()">
                            <div class="he-font-list" id="heFontList_${cat.key}"></div>
                        </div>
                    </div>
                    <button type="button" class="he-font-all-btn" onclick="admApplyFontToAll('${cat.key}')" title="${isSiteBN ? 'সব ক্যাটাগরিতে এই ফন্ট দিন' : 'Apply to all categories'}">${isSiteBN ? 'সব' : 'All'}</button>
                    <button type="button" class="he-font-tick-btn ${hasPending ? 'pending' : ''}" id="heFontTick_${cat.key}" onclick="admConfirmFont('${cat.key}')" title="${isSiteBN ? 'কনফার্ম ও সেভ করুন' : 'Confirm & Save'}">✓</button>
                </div>
            </div>
        `;
    }).join("");

    visibleCategories.forEach(cat => {
        populateHeFontOptions(cat.key, "");
    });
}

function populateHeFontOptions(catKey, query) {
    const listEl = document.getElementById("heFontList_" + catKey);
    if (!listEl) return;
    const t = getHeAdminLang();
    const fontList = heFontEditLang.endsWith("BN") ? HE_BANGLA_FONTS : HE_ENGLISH_FONTS;
    const pendingMap = hePendingFonts[heFontEditLang] || {};
    const savedMap = (heLiveConfig.fonts && heLiveConfig.fonts[heFontEditLang]) || {};
    const curVal = Object.prototype.hasOwnProperty.call(pendingMap, catKey) ? pendingMap[catKey] : (savedMap[catKey] || "");
    const q = (query || "").trim().toLowerCase();

    let matches = fontList.filter(f => !q || f.toLowerCase().includes(q));
    if (q) {
        matches.sort((a, b) => {
            const aStarts = a.toLowerCase().startsWith(q) ? 0 : 1;
            const bStarts = b.toLowerCase().startsWith(q) ? 0 : 1;
            return aStarts - bStarts || a.localeCompare(b);
        });
    }

    let html = '';
    if (!q) {
        html += `<button type="button" class="he-font-option ${curVal === '' ? 'selected' : ''}" onclick="admSelectFont('${catKey}', '')">${t.fontDefault}</button>`;
    }
    matches.slice(0, 60).forEach(f => {
        (window._heLagPreviewFont || loadHeGoogleFont)(f);
        html += `<button type="button" class="he-font-option ${curVal === f ? 'selected' : ''}" style="font-family:'${f}',sans-serif;" onclick="admSelectFont('${catKey}', '${f.replace(/'/g, "\\'")}')">${f}</button>`;
    });

    const trimmedRaw = (query || "").trim();
    if (trimmedRaw && !fontList.some(f => f.toLowerCase() === q)) {
        html += `<button type="button" class="he-font-option" onclick="admSelectFont('${catKey}', '${trimmedRaw.replace(/'/g, "\\'")}')">✨ "${trimmedRaw}"</button>`;
    }
    listEl.innerHTML = html;
}

function closeAllHeFontDropdowns() {
    document.querySelectorAll(".he-font-dropdown.open").forEach(el => {
        el.classList.remove("open");
        const inp = el.querySelector(".he-font-combo-input");
        if (inp) {
            inp.readOnly = true;
            inp.value = inp.dataset.saved || "";
            inp.blur();
        }
    });
}

function handleHeFontBoxTap(catKey, inp, ev) {
    if (ev) ev.stopPropagation();
    const target = document.getElementById("heFontDrop_" + catKey);
    if (!target || !inp) return;

    const now = Date.now();
    const lastTap = Number(inp.dataset.lastTap || 0);
    inp.dataset.lastTap = String(now);

    if (now - lastTap < 420) {
        document.querySelectorAll(".he-font-dropdown.open").forEach(el => {
            if (el !== target) el.classList.remove("open");
        });
        target.classList.add("open");
        inp.readOnly = false;
        inp.value = "";
        populateHeFontOptions(catKey, "");
        inp.focus();
        return;
    }

    if (!inp.readOnly) return;
    inp.blur();
    const wasOpen = target.classList.contains("open");
    closeAllHeFontDropdowns();
    if (!wasOpen) {
        target.classList.add("open");
        populateHeFontOptions(catKey, "");
    }
}

function filterHeFontList(catKey, query) {
    populateHeFontOptions(catKey, query);
}

function admSelectFont(catKey, fontName) {
    const t = getHeAdminLang();
    if (!hePendingFonts[heFontEditLang]) hePendingFonts[heFontEditLang] = {};
    hePendingFonts[heFontEditLang][catKey] = fontName;
    if (fontName) loadHeGoogleFont(fontName);

    const inp = document.getElementById("heFontInput_" + catKey);
    if (inp) {
        const displayVal = fontName || t.fontDefault;
        inp.dataset.saved = displayVal;
        inp.value = displayVal;
        inp.style.fontFamily = fontName ? `'${fontName}',sans-serif` : "";
    }
    closeAllHeFontDropdowns();
    const tickBtn = document.getElementById("heFontTick_" + catKey);
    if (tickBtn) tickBtn.classList.add("pending");
}
async function admConfirmFont(catKey) {
    const t = getHeAdminLang();
    if (!heLiveConfig.fonts) heLiveConfig.fonts = { EN: {}, BN: {}, APP_EN: {}, APP_BN: {} };
    if (!heLiveConfig.fonts[heFontEditLang]) heLiveConfig.fonts[heFontEditLang] = {};
    const pendingMap = hePendingFonts[heFontEditLang] || {};
    const hasPending = Object.prototype.hasOwnProperty.call(pendingMap, catKey);
    const oldFont = heLiveConfig.fonts[heFontEditLang][catKey] || "Default (Original)";
    const fontName = hasPending ? pendingMap[catKey] : (heLiveConfig.fonts[heFontEditLang][catKey] || "");

    heLiveConfig.fonts[heFontEditLang][catKey] = fontName;
    delete pendingMap[catKey];

    const catObj = HE_FONT_CATEGORIES.find(c => c.key === catKey);
    const catLabel = catObj ? catObj.en : catKey;
    const langLabel = { EN: "Browser English", BN: "Browser Bangla (বাংলা)", APP_EN: "App English", APP_BN: "App Bangla (বাংলা)" }[heFontEditLang] || heFontEditLang;
    if (typeof logHeActivity === "function") {
        logHeActivity(
            "Font Change",
            `Fonts (${langLabel})`,
            `${catLabel}`,
            `${oldFont} → ${fontName || "Default (Original)"}`
        );
    }

    applyHeFontsToSite();
    renderHeFontControls();
    const ok = await saveHeLiveConfig();
    showHeAdminFeedback(ok ? t.okFontSaved : t.syncFail, ok);
}

async function admApplyFontToAll(catKey) {
    const t = getHeAdminLang();
    const isSiteBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    if (!heLiveConfig.fonts) heLiveConfig.fonts = { EN: {}, BN: {}, APP_EN: {}, APP_BN: {} };
    if (!heLiveConfig.fonts[heFontEditLang]) heLiveConfig.fonts[heFontEditLang] = {};
    const pendingMap = hePendingFonts[heFontEditLang] || {};
    const fontName = Object.prototype.hasOwnProperty.call(pendingMap, catKey)
        ? pendingMap[catKey]
        : (heLiveConfig.fonts[heFontEditLang][catKey] || "");

    HE_FONT_CATEGORIES.forEach(cat => {
        if (heFontEditLang.endsWith("BN") && cat.enOnly) return;
        heLiveConfig.fonts[heFontEditLang][cat.key] = fontName;
        delete pendingMap[cat.key];
    });

    const langLabel = { EN: "Browser English", BN: "Browser Bangla (বাংলা)", APP_EN: "App English", APP_BN: "App Bangla (বাংলা)" }[heFontEditLang] || heFontEditLang;
    if (typeof logHeActivity === "function") {
        logHeActivity(
            "Font Change (All)",
            `Fonts (${langLabel})`,
            "All Categories",
            `Applied font: ${fontName || "Default (Original)"}`
        );
    }

    applyHeFontsToSite();
    renderHeFontControls();
    const ok = await saveHeLiveConfig();
    const msg = isSiteBN ? "✅ এই ফন্টটি সব ক্যাটাগরিতে সেট হয়েছে!" : "✅ Font applied to all categories!";
    showHeAdminFeedback(ok ? msg : t.syncFail, ok);
}

async function admResetFontsForLang() {
    const t = getHeAdminLang();
    if (!heLiveConfig.fonts) heLiveConfig.fonts = { EN: {}, BN: {}, APP_EN: {}, APP_BN: {} };
    heLiveConfig.fonts[heFontEditLang] = {};
    hePendingFonts[heFontEditLang] = {};

    const langLabel = { EN: "Browser English", BN: "Browser Bangla (বাংলা)", APP_EN: "App English", APP_BN: "App Bangla (বাংলা)" }[heFontEditLang] || heFontEditLang;
    if (typeof logHeActivity === "function") {
        logHeActivity(
            "Font Reset",
            `Fonts (${langLabel})`,
            "All Categories",
            `Reset all ${langLabel} fonts to Default`
        );
    }

    applyHeFontsToSite();
    renderHeFontControls();
    const ok = await saveHeLiveConfig();
    showHeAdminFeedback(ok ? t.okFontReset : t.syncFail, ok);
}
document.addEventListener("click", (e) => {
    if (!e.target.closest(".he-font-dropdown")) {
        closeAllHeFontDropdowns();
    }
});
const HE_ADMIN_I18N = {
    EN: {
        lockTip: "Admin Access",
        pinTitle: "Security Access",
        pinSub: "Type your PIN to open Admin Control Panel",
        pinPlaceholder: "Enter PIN",
        unlockBtn: "Unlock Panel",
        eyeTip: "Show / Hide PIN",
        eyeMasterTip: "Show / Hide Master Key",
        backTip: "Go Back (Esc)",
        settingsTip: "Theme, Sound, Language & Share Settings",
        honeyTip: "Switch to Default Mode",
        darkTip: "Switch to Dark Mode",
        lightTip: "Switch to Light Mode",
        soundTipOn: "Turn Off Sound",
        soundTipOff: "Turn On Sound",
        langTip: "Switch Language (English / Bangla)",
        shareTip: "Copy & Share Website Link",
        admHeading: "HONEY ADMIN PANEL",
        syncReady: "Local Ready",
        syncLocal: "Saved Locally",
        syncCloud: "Cloud Synced",
        syncFail: "Cloud Sync Failed",
        shareText: "Share",
        tabBrand: "🎨 Branding",
        tabVideos: "🎬 Videos",
        tabBaahubali: "⚔️ Baahubali 2D",
        tabGallery: "🖼️ Gallery",
        tabFonts: "🔤 Fonts",
        tabSecurity: "🔐 Security",
        tFonts: "8. Website Fonts (Captions Excluded)",
        fontReset: "Reset All",
        fontDefault: "Default (Original)",
        fontSearchPh: "Search font name...",
        okFontSaved: "✅ Font updated & synced!",
        okFontReset: "✅ Fonts reset to default!",
        tLogo: "1. Change Website Logo",
        logoBtn: "Logo",
        logoDrawerTip: "Open / Close Logo Editor",
        lLogoUrl: "Logo Image URL",
        bSaveLogo: "Update Website Logo",
        tSiteName: "2. Change Website Name",
        lLine1: "First Line",
        lLine2: "Second Line",
        bSaveName: "Update Website Name",
        tCover: "3. Mode-Wise Wallpaper & Custom Slideshow",
        lCoverUrl: "Wallpaper Image URL (Single)",
        bSaveCover: "Save Mode Wallpaper",
        bResetWp: "Reset Default",
        wpModeHoney: "Default",
        wpModeDark: "🌙 Dark Mode",
        wpModeLight: "☀️ Light Mode",
        wpModeHoneyTip: "Configure Default Mode Wallpaper",
        wpModeDarkTip: "Configure Dark Mode Wallpaper",
        wpModeLightTip: "Configure Light Mode Wallpaper",
        lWpCustom: "Custom 3-Wallpaper Animated Slideshow (Optional)",
        lWpCustomTip: "Enable animated 3-wallpaper slideshow for the selected mode",
        lWpSlide1: "Wallpaper 1 URL",
        lWpSlide2: "Wallpaper 2 URL",
        lWpSlide3: "Wallpaper 3 URL",
        lWpInterval: "Slide Duration (Seconds)",
        pWpSlide: "https://example.com/wallpaper.jpg",
        bSaveWpTip: "Save & sync wallpaper settings for this mode",
        bResetWpTip: "Reset this mode back to the default wallpaper",
        okWpReset: "✅ Mode wallpaper reset to default!",
        errWpEmpty: "⚠️ Enter a single Wallpaper URL or at least 1 slideshow URL.",
        okWpSaved: "✅ Mode wallpaper & slideshow saved & synced!",
        errWpInterval: "⚠️ Slide duration must be at least 1 second.",
       tAddShort: "4. Add New Reels Video",
        lShortYt: "Facebook Embed Code (<iframe ...>)",
        lShortThumb: "Thumbnail Image URL",
        lShortTitle: "Video Caption / Title",
        lShortPos: "Insert Position (1 = First)",
        lShortNew: 'Show "NEW" Badge',
        bAddShort: "Add Reels Video",
        tFullEp: "5. Full Episode Videos (Top-Left)",
     lFullEpYt: "Facebook Embed Code (<iframe ...>)",
        lFullEpThumb: "Thumbnail Image URL",
        lFullEpNew: 'Show "NEW" Badge',
        bAddFullEp: "Add Full Episode",
        lManageNew: 'Manage "NEW" Badge on Existing Full Episodes',
        tBh: "6. Baahubali 2D Manager",
        lBhThumb: "Short Video Thumbnail URL",
        lBhTitle: "Short Video Title",
        lBhEmbed: "Facebook Embed Code (<iframe ...>)",
        bAddBhShort: "Add Baahubali 2D Short",
        lBhFull: "Baahubali 2D Full Episode Facebook Embed Code",
        bSaveBhFull: "Save Baahubali Full Episode",
        tPhoto: "7. Add New Gallery Photo",
        lPhotoImg: "Photo Image URL",
        lPhotoCap: "Photo Caption",
        lPhotoDate: "Date",
        lPhotoTime: "Time (e.g. 6:30 PM)",
        lPhotoYt: "Song YouTube ID or Link",
        lPhotoStart: "Start (Sec)",
        lPhotoEnd: "End (Sec)",
        bAddPhoto: "Next →",
        bAddPhotoTip: "Continue to select filters & keywords",
        tSecurity: "9. Security — Change PIN",
        lOldPin: "Current PIN",
        lMaster: "Master Key (Max 20 chars)",
        lNewPin: "New PIN (Max 20 chars)",
        bChangePin: "Change PIN",
        pLogoUrl: "https://example.com/logo.jpg",
        pLine1: "HONEY",
        pLine2: "ENTERTAINMENT",
        pCoverUrl: "https://example.com/cover.jpg",
        pYtId: "e.g. 0JZgC6I7_lU or YouTube URL",
        pThumb: "https://...",
        pTitle: "Enter caption...",
        pBhTitle: "Baahubali Part 4",
        pBhEmbed: "Paste Facebook <iframe ...></iframe> code",
        pPhotoCap: "Caption with emoji...",
        pTime: "6:30 PM",
        pOldPin: "Type current PIN",
        pMaster: "Type Master Key",
        pNewPin: "Type new PIN",
        posFirst: "1 (Very First)",
        posAfter: "After #",
        errLogo: "⚠️ Please enter a valid Logo Image URL.",
        okLogo: "✅ Website Logo updated successfully!",
        errName: "⚠️ Please enter at least one line for Website Name.",
        okName: "✅ Website Name updated successfully!",
        errCover: "⚠️ Please enter a valid Cover Photo URL.",
        okCover: "✅ Bottom Cover Photo updated successfully!",
        errShort: "⚠️ Please enter YouTube ID/Link, Thumbnail URL, and Caption.",
   okShort: "✅ New Reels Video added successfully!",
        errFullEp: "⚠️ Please enter a valid YouTube ID or Link.",
        okFullEp: "✅ Full Episode added at the top-left!",
        okToggleNew: "✅ NEW badge status updated!",
        errBhShort: "⚠️ Please enter Thumbnail URL and Facebook Embed Code.",
        okBhShort: "✅ Baahubali 2D Short Video added!",
        errBhFull: "⚠️ Please paste the Facebook Full Episode Embed Code.",
        okBhFull: "✅ Baahubali Full Episode saved!",
        errPhoto: "⚠️ Please enter Photo URL and Caption.",
        okPhoto: "✅ New Photo added to Gallery!",
        errOldPin: "❌ Current PIN is incorrect.",
        errMaster: "❌ Invalid Master Key.",
        errNewPin: "⚠️ New PIN must be 1 to 20 characters.",
        okPinChanged: "✅ PIN updated successfully!",
        wrongPinWarn: (used, max) => `❌ Incorrect PIN! (${used}/${max} attempts used)`,
        lockedMsg: (timeStr, hrs) => `⏳ Too many wrong PINs! Blocked for ${hrs} hour(s). Try again in ${timeStr}`
    },
    BN: {
        lockTip: "অ্যাডমিন অ্যাক্সেস",
        pinTitle: "সিকিউরিটি অ্যাক্সেস",
        pinSub: "অ্যাডমিন কন্ট্রোল প্যানেল খুলতে আপনার পিন দিন",
        pinPlaceholder: "পিন লিখুন",
        unlockBtn: "প্যানেল খুলুন",
        eyeTip: "পিন দেখুন / লুকান",
        eyeMasterTip: "মাস্টার কী দেখুন / লুকান",
        backTip: "ফিরে যান (Esc)",
        settingsTip: "থিম, সাউন্ড, ভাষা ও শেয়ার সেটিংস",
        honeyTip: "ডিফল্ট মোড চালু করুন",
        darkTip: "ডার্ক মোড চালু করুন",
        lightTip: "লাইট মোড চালু করুন",
        soundTipOn: "সাউন্ড বন্ধ করুন",
        soundTipOff: "সাউন্ড চালু করুন",
        langTip: "ভাষা পরিবর্তন করুন (বাংলা / ইংরেজি)",
        shareTip: "ওয়েবসাইটের লিংক কপি ও শেয়ার করুন",
        admHeading: "হানি অ্যাডমিন প্যানেল",
        syncReady: "লোকাল প্রস্তুত",
        syncLocal: "লোকাল সেভ হয়েছে",
        syncCloud: "ক্লাউড সিঙ্ক সম্পন্ন",
        syncFail: "ক্লাউড সিঙ্ক ব্যর্থ",
        shareText: "শেয়ার",
        tabBrand: "🎨 ব্র্যান্ডিং",
        tabVideos: "🎬 ভিডিও",
        tabBaahubali: "⚔️ বাহুবলী 2D",
        tabGallery: "🖼️ গ্যালারি",
        tabFonts: "🔤 ফন্ট",
        tabSecurity: "🔐 সিকিউরিটি",
        tFonts: "৮. ওয়েবসাইট ফন্ট (ক্যাপশন বাদে)",
        fontReset: "সব রিসেট",
        fontDefault: "ডিফল্ট (আসল ফন্ট)",
        fontSearchPh: "ফন্টের নাম লিখে সার্চ করুন...",
        okFontSaved: "✅ ফন্ট আপডেট ও সিঙ্ক হয়েছে!",
        okFontReset: "✅ ফন্ট ডিফল্টে ফিরে গেছে!",
        tLogo: "১. ওয়েবসাইটের লোগো পরিবর্তন",
        logoBtn: "লোগো",
        logoDrawerTip: "লোগো এডিটর খুলুন / বন্ধ করুন",
        lLogoUrl: "লোগো ছবির লিংক (URL)",
        bSaveLogo: "লোগো আপডেট করুন",
        tSiteName: "২. ওয়েবসাইটের নাম পরিবর্তন",
        lLine1: "প্রথম লাইন",
        lLine2: "দ্বিতীয় লাইন",
        bSaveName: "ওয়েবসাইটের নাম আপডেট করুন",
        tCover: "৩. মোড-ভিত্তিক ওয়ালপেপার ও কাস্টম স্লাইডশো",
        lCoverUrl: "সিঙ্গেল ওয়ালপেপার লিংক (URL)",
        bSaveCover: "মোড ওয়ালপেপার সেভ করুন",
        bResetWp: "ডিফল্টে রিসেট",
        wpModeHoney: "ডিফল্ট",
        wpModeDark: "🌙 ডার্ক মোড",
        wpModeLight: "☀️ লাইট মোড",
        wpModeHoneyTip: "ডিফল্ট মোডের ওয়ালপেপার সেট করুন",
        wpModeDarkTip: "ডার্ক মোডের ওয়ালপেপার সেট করুন",
        wpModeLightTip: "লাইট মোডের ওয়ালপেপার সেট করুন",
        lWpCustom: "কাস্টম ৩টি ওয়ালপেপার অ্যানিমেটেড স্লাইডশো (ঐচ্ছিক)",
        lWpCustomTip: "নির্বাচিত মোডের জন্য ৩টি ওয়ালপেপারের অ্যানিমেটেড স্লাইডশো চালু করুন",
        lWpSlide1: "ওয়ালপেপার ১ লিংক",
        lWpSlide2: "ওয়ালপেপার ২ লিংক",
        lWpSlide3: "ওয়ালপেপার ৩ লিংক",
        lWpInterval: "প্রতি ছবির সময় (সেকেন্ড)",
        pWpSlide: "https://example.com/wallpaper.jpg",
        bSaveWpTip: "এই মোডের ওয়ালপেপার সেটিংস সেভ ও সিঙ্ক করুন",
        bResetWpTip: "এই মোডকে আগের ডিফল্ট ওয়ালপেপারে ফিরিয়ে নিন",
        okWpReset: "✅ এই মোডের ওয়ালপেপার ডিফল্টে রিসেট হয়েছে!",
        errWpEmpty: "⚠️ অনুগ্রহ করে সিঙ্গেল ওয়ালপেপার লিংক অথবা স্লাইডশোর অন্তত ১টি ছবির লিংক দিন।",
        okWpSaved: "✅ মোডের ওয়ালপেপার ও স্লাইডশো সেভ ও সিঙ্ক হয়েছে!",
        errWpInterval: "⚠️ প্রতিটি ছবির সময় কমপক্ষে ১ সেকেন্ড হতে হবে।",
    tAddShort: "৪. নতুন Reels ভিডিও যোগ করুন",
      lShortYt: "ফেসবুক এম্বেড কোড (<iframe ...>)",
        lShortThumb: "থাম্বনেইল ছবির লিংক",
        lShortTitle: "ভিডিওর ক্যাপশন / টাইটেল",
        lShortPos: "কোথায় বসবে (১ = সবার আগে)",
        lShortNew: '"NEW" ব্যাজ দেখান',
        bAddShort: "Reels ভিডিও যোগ করুন",
        tFullEp: "৫. সম্পূর্ণ পর্বের ভিডিও (সবার আগে বসবে)",
       lFullEpYt: "ফেসবুক এম্বেড কোড (<iframe ...>)",
        lFullEpThumb: "থাম্বনেইল ছবির লিংক",
        lFullEpNew: '"NEW" ব্যাজ দেখান',
        bAddFullEp: "ফুল এপিসোড যোগ করুন",
        lManageNew: 'পুরোনো ভিডিওগুলোর "NEW" ব্যাজ চালু/বন্ধ করুন',
        tBh: "৬. বাহুবলী 2D ম্যানেজার",
        lBhThumb: "শর্টস ভিডিওর থাম্বনেইল লিংক",
        lBhTitle: "শর্টস ভিডিওর টাইটেল",
        lBhEmbed: "ফেসবুক এম্বেড কোড (<iframe ...>)",
        bAddBhShort: "বাহুবলী 2D শর্টস যোগ করুন",
        lBhFull: "বাহুবলী 2D ফুল এপিসোডের ফেসবুক এম্বেড কোড",
        bSaveBhFull: "বাহুবলী ফুল এপিসোড সেভ করুন",
        tPhoto: "৭. গ্যালারিতে নতুন ছবি যোগ করুন",
        lPhotoImg: "ছবির লিংক (URL)",
        lPhotoCap: "ছবির ক্যাপশন",
        lPhotoDate: "তারিখ",
        lPhotoTime: "সময় (যেমন: 6:30 PM)",
        lPhotoYt: "গানের ইউটিউব আইডি বা লিংক",
        lPhotoStart: "শুরু (সেকেন্ড)",
        lPhotoEnd: "শেষ (সেকেন্ড)",
        bAddPhoto: "পরবর্তী →",
        bAddPhotoTip: "ফিল্টার ও কিওয়ার্ড বাছাই করতে এগিয়ে যান",
        tSecurity: "৯. সিকিউরিটি — পিন পরিবর্তন",
        lOldPin: "বর্তমান পিন",
        lMaster: "মাস্টার কী (সর্বোচ্চ ২০ অক্ষর)",
        lNewPin: "নতুন পিন (সর্বোচ্চ ২০ অক্ষর)",
        bChangePin: "পিন পরিবর্তন করুন",
        pLogoUrl: "https://example.com/logo.jpg",
        pLine1: "HONEY",
        pLine2: "ENTERTAINMENT",
        pCoverUrl: "https://example.com/cover.jpg",
        pYtId: "যেমন: 0JZgC6I7_lU বা ইউটিউব লিংক",
        pThumb: "https://...",
        pTitle: "ক্যাপশন লিখুন...",
        pBhTitle: "Baahubali Part 4",
        pBhEmbed: "ফেসবুকের <iframe ...></iframe> কোড পেস্ট করুন",
        pPhotoCap: "ইমোজি সহ ক্যাপশন লিখুন...",
        pTime: "6:30 PM",
        pOldPin: "বর্তমান পিন লিখুন",
        pMaster: "মাস্টার কী লিখুন",
        pNewPin: "নতুন পিন লিখুন",
        posFirst: "১ (সবার প্রথমে)",
        posAfter: "এর পরে #",
        errLogo: "⚠️ অনুগ্রহ করে একটি সঠিক লোগো ছবির লিংক দিন।",
        okLogo: "✅ ওয়েবসাইটের লোগো সফলভাবে আপডেট হয়েছে!",
        errName: "⚠️ অনুগ্রহ করে ওয়েবসাইটের নামের অন্তত একটি লাইন লিখুন।",
        okName: "✅ ওয়েবসাইটের নাম সফলভাবে আপডেট হয়েছে!",
        errCover: "⚠️ অনুগ্রহ করে একটি সঠিক কভার ফটোর লিংক দিন।",
        okCover: "✅ নিচের কভার ফটো সফলভাবে আপডেট হয়েছে!",
        errShort: "⚠️ অনুগ্রহ করে ইউটিউব আইডি/লিংক, থাম্বনেইল এবং ক্যাপশন দিন।",
     okShort: "✅ নতুন Reels ভিডিও সফলভাবে যোগ হয়েছে!",
        errFullEp: "⚠️ অনুগ্রহ করে সঠিক ইউটিউব আইডি বা লিংক দিন।",
        okFullEp: "✅ ফুল এপিসোড সবার আগে বাম পাশে যোগ হয়েছে!",
        okToggleNew: "✅ NEW ব্যাজ আপডেট হয়েছে!",
        errBhShort: "⚠️ অনুগ্রহ করে থাম্বনেইল লিংক এবং ফেসবুক এম্বেড কোড দিন।",
        okBhShort: "✅ বাহুবলী 2D শর্টস ভিডিও যোগ হয়েছে!",
        errBhFull: "⚠️ অনুগ্রহ করে ফুল এপিসোডের ফেসবুক এম্বেড কোড পেস্ট করুন।",
        okBhFull: "✅ বাহুবলী ফুল এপিসোড সেভ হয়েছে!",
        errPhoto: "⚠️ অনুগ্রহ করে ছবির লিংক এবং ক্যাপশন দিন।",
        okPhoto: "✅ নতুন ছবি গ্যালারিতে যোগ হয়েছে!",
        errOldPin: "❌ বর্তমান পিনটি সঠিক নয়।",
        errMaster: "❌ মাস্টার কী সঠিক নয়।",
        errNewPin: "⚠️ নতুন পিন ১ থেকে ২০ অক্ষরের মধ্যে হতে হবে।",
        okPinChanged: "✅ পিন সফলভাবে পরিবর্তন হয়েছে!",
        wrongPinWarn: (used, max) => `❌ ভুল পিন! (${used}/${max} বার ভুল হয়েছে)`,
        lockedMsg: (timeStr, hrs) => `⏳ অনেকবার ভুল পিন দিয়েছেন! ${hrs} ঘণ্টার জন্য লক করা হয়েছে। বাকি সময়: ${timeStr}`
    }
};

function getHeAdminLang() {
    return (typeof currentLang !== "undefined" && currentLang === "BN") ? HE_ADMIN_I18N.BN : HE_ADMIN_I18N.EN;
}

/* ===== SETTINGS GEAR DRAWER (ROTATE + 10s AUTO-CLOSE) ===== */
let heAdmSettingsAutoTimer = null;

function openHeAdmSettingsDrawer() {
    const bar = document.getElementById("heAdmQuickbar");
    const btn = document.getElementById("heAdmSettingsBtn");
    if (bar) bar.classList.add("open");
    if (btn) btn.classList.add("open");
    resetHeAdmSettingsTimer();
}

function closeHeAdmSettingsDrawer() {
    const bar = document.getElementById("heAdmQuickbar");
    const btn = document.getElementById("heAdmSettingsBtn");
    if (bar) bar.classList.remove("open");
    if (btn) btn.classList.remove("open");
    clearTimeout(heAdmSettingsAutoTimer);
}

function resetHeAdmSettingsTimer() {
    clearTimeout(heAdmSettingsAutoTimer);
    const bar = document.getElementById("heAdmQuickbar");
    if (bar && bar.classList.contains("open")) {
        heAdmSettingsAutoTimer = setTimeout(() => {
            closeHeAdmSettingsDrawer();
        }, 10000);
    }
}

function toggleHeAdmSettingsDrawer() {
    const bar = document.getElementById("heAdmQuickbar");
    if (!bar) return;
    if (bar.classList.contains("open")) {
        closeHeAdmSettingsDrawer();
        
    } else {
        openHeAdmSettingsDrawer();
        
    }
}
function heAdmSetMode(mode) {
    document.body.classList.remove("honey-mode", "dark-mode", "light-mode");
    document.body.classList.add(mode + "-mode");
    if (document.getElementById("heAdminDashboardModal")?.classList.contains("active")) {
        document.body.classList.add("admin-panel-open");
    }
    if (typeof applyHeActiveWallpaper === "function") applyHeActiveWallpaper();
    if (typeof applyHeSeasonalModes === "function") applyHeSeasonalModes();
    if (typeof heSyncMoodToggle === "function") heSyncMoodToggle();
}
function heAdmToggleLang() {
    if (typeof window.toggleLang === "function") {
        window.heSkipNextMenuToggle = true;
        window.toggleLang();
    }
    syncHeAdmQuickControls();
    if (typeof applyHeAdminLanguageUI === "function") applyHeAdminLanguageUI();
    if (typeof applyHeNewTabsLangUI === "function") applyHeNewTabsLangUI();
    if (typeof renderHeActivityLog === "function") renderHeActivityLog();
    if (typeof renderHeRecycleBin === "function") renderHeRecycleBin();
}
function syncHeAdmQuickControls() {
    const t = getHeAdminLang();
    const shTxt = document.getElementById("heAdmShareText");
    if (typeof heSyncLangPill326 === "function") heSyncLangPill326();
    if (typeof heSyncMoodToggle === "function") heSyncMoodToggle();
    if (shTxt) shTxt.textContent = t.shareText;
}

let heLockoutTimerInterval = null;

function getHeLockoutState() {
    try {
        const raw = localStorage.getItem(HONEY_LOCKOUT_STORAGE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            return {
                wrongAttempts: Number(parsed.wrongAttempts) || 0,
                lockLevel: Number(parsed.lockLevel) || 0,
                lockUntil: Number(parsed.lockUntil) || 0
            };
        }
    } catch (e) {}
    return { wrongAttempts: 0, lockLevel: 0, lockUntil: 0 };
}

function saveHeLockoutState(state) {
    try { localStorage.setItem(HONEY_LOCKOUT_STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
}

function formatCountdownMs(ms) {
    const totalSec = Math.max(0, Math.ceil(ms / 1000));
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    const pad = n => String(n).padStart(2, "0");
    return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
}

function refreshHeLockoutUI() {
    const t = getHeAdminLang();
    const state = getHeLockoutState();
    const inp = document.getElementById("heLoginPinInput");
    const btn = document.getElementById("heUnlockBtn");
    const err = document.getElementById("hePinErrorMsg");
    const now = Date.now();

    if (state.lockUntil > now) {
        if (inp) inp.disabled = true;
        if (btn) btn.disabled = true;
        if (err) {
            err.style.color = "#ef4444";
            err.textContent = t.lockedMsg(formatCountdownMs(state.lockUntil - now), state.lockLevel || 1);
        }
        return true;
    } else if (state.lockUntil > 0 && now >= state.lockUntil) {
        state.lockUntil = 0;
        state.wrongAttempts = 0;
        saveHeLockoutState(state);
        if (inp) inp.disabled = false;
        if (btn) btn.disabled = false;
        if (err) err.textContent = "";
    } else {
        if (inp) inp.disabled = false;
        if (btn) btn.disabled = false;
    }
    return false;
}
function switchHeAdminTab(tabName, btnEl) {
    document.querySelectorAll("#heAdminTabs .he-tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".he-tab-pane").forEach(p => p.classList.remove("active"));
    if (btnEl) btnEl.classList.add("active");
    const paneMap = {
        brand: "hePaneBrand",
        logo: "hePaneLogo",
        videos: "hePaneVideos",
       baahubali: "hePaneBaahubali",
        rockSong: "hePaneRockSong",
        gallery: "hePaneGallery",
        filters: "hePaneFilters",
        dualBtn: "hePaneDualBtn",
        uiStyles: "hePaneUiStyles",
        fonts: "hePaneFonts",
        activityLog: "hePaneActivityLog",
        recycleBin: "hePaneRecycleBin",
        security: "hePaneSecurity"
    };
    if (typeof hePendingFilterTplId !== "undefined") hePendingFilterTplId = "";
    if (typeof hePendingDualTplId !== "undefined") hePendingDualTplId = "";
    if (typeof hePendingUiTplId !== "undefined") hePendingUiTplId = "";
    if (typeof hePendingSearchTextAnimId !== "undefined") hePendingSearchTextAnimId = "";
    const target = document.getElementById(paneMap[tabName]);
    if (target) target.classList.add("active");
    if (tabName === "filters" && typeof renderHeFiltersManager === "function") renderHeFiltersManager();
    if (tabName === "dualBtn" && typeof renderHeDualBtnPanel === "function") renderHeDualBtnPanel();
    if (tabName === "uiStyles" && typeof renderHeUiStylesPanel === "function") renderHeUiStylesPanel();
    if (tabName === "fonts") renderHeFontControls();
    if (tabName === "activityLog" && typeof renderHeActivityLog === "function") renderHeActivityLog();
    if (tabName === "recycleBin" && typeof renderHeRecycleBin === "function") renderHeRecycleBin();
    const fb = document.getElementById("heAdminFeedbackBanner");
    if (fb) fb.className = "he-admin-feedback";
    
}
let heFeedbackTimer = null;
function showHeAdminFeedback(message, isSuccess) {
    // FIX: ক্লাউড সেভ ব্যর্থ হলে আসল কারণসহ পরিষ্কার মেসেজ দেখাবে
    if (!isSuccess && window._heLastSyncFailReason && message === getHeAdminLang().syncFail) {
        message = "❌ " + message + " — " + window._heLastSyncFailReason;
    }
    const fb = document.getElementById("heAdminFeedbackBanner");
    if (fb) {
        fb.textContent = message;
        fb.className = "he-admin-feedback " + (isSuccess ? "success" : "error");
        clearTimeout(heFeedbackTimer);
        heFeedbackTimer = setTimeout(() => { fb.className = "he-admin-feedback"; }, 4500);
    }
    if (typeof showToast === "function") showToast(message, isSuccess ? 3000 : 6000);
    
}

function applyHeAdminLanguageUI() {
    heRenderVersionPill320();
    const t = getHeAdminLang();
    const setTxt = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
    const setPh = (id, txt) => { const el = document.getElementById(id); if (el) el.placeholder = txt; };
    const setTip = (id, txt) => { const el = document.getElementById(id); if (el) el.setAttribute("title", txt); };

    setTip("heAdminLockBtn", t.lockTip);
    setTip("hePinCloseBtn", t.backTip);
    setTip("heLoginEyeBtn", t.eyeTip);
    setTip("heUnlockBtn", t.unlockBtn);
    setTip("heAdmCloseBtn", t.backTip);
    setTip("heAdmSettingsBtn", t.settingsTip);
    setTip("heAdmQuickHoney", t.honeyTip);
    if (typeof heSyncMoodToggle === "function") heSyncMoodToggle();
    setTip("heAdmShareBtn", t.shareTip);

    setTip("heTabBrand", t.tabBrand);
    setTip("heTabVideos", t.tabVideos);
    setTip("heTabBaahubali", t.tabBaahubali);
    setTip("heTabGallery", t.tabGallery);
  setTip("heTabFonts", t.tabFonts);
    setTip("heTabActivityLog", (typeof currentLang !== "undefined" && currentLang === "BN") ? "📜 অ্যাক্টিভিটি লগ" : "📜 Activity Log");
    setTip("heTabRecycleBin", (typeof currentLang !== "undefined" && currentLang === "BN") ? "🗑️ রিসাইকেল বিন" : "🗑️ Recycle Bin");
    setTip("heTabSecurity", t.tabSecurity);
    if (typeof updateHeActivityAndBinLangUI === "function") updateHeActivityAndBinLangUI();
    setTip("admLogoDrawerBtn", t.logoDrawerTip);
    setTip("admBtnSaveLogo", t.bSaveLogo);
    setTip("admBtnSaveName", t.bSaveName);
    setTip("admBtnSaveCover", t.bSaveCover);
    setTip("admBtnAddShort", t.bAddShort);
    setTip("admBtnAddFullEp", t.bAddFullEp);
    setTip("admBtnAddBhShort", t.bAddBhShort);
    setTip("admBtnSaveBhFull", t.bSaveBhFull);
    setTip("admBtnAddPhoto", t.bAddPhotoTip || t.bAddPhoto);
     setTip("admBtnChangePin", t.bChangePin);
    setTip("admEyeOldPin", t.eyeTip);
    setTip("admEyeMasterKey", t.eyeMasterTip);
    setTip("admEyeNewPin", t.eyeTip);

    setTxt("hePinTitle", t.pinTitle);
    setTxt("hePinSub", t.pinSub);
    setPh("heLoginPinInput", t.pinPlaceholder);
    setTxt("heUnlockBtn", t.unlockBtn);

    setTxt("heAdmMainHeading", t.admHeading);
    setTxt("heTabBrand", t.tabBrand);
    setTxt("heTabVideos", t.tabVideos);
    setTxt("heTabBaahubali", t.tabBaahubali);
    setTxt("heTabGallery", t.tabGallery);
    setTxt("heTabFonts", t.tabFonts);
    setTxt("heTabSecurity", t.tabSecurity);

    setTxt("admTitleFonts", t.tFonts);
    setTxt("heFontResetBtn", t.fontReset);

    setTxt("admTitleLogo", t.tLogo);
    setTxt("admLogoBtnText", t.logoBtn);
    setTxt("admLblLogoUrl", t.lLogoUrl);
    setTxt("admBtnSaveLogo", t.bSaveLogo);
    setTxt("admTitleSiteName", t.tSiteName);
    setTxt("admLblLine1", t.lLine1);
    setTxt("admLblLine2", t.lLine2);
    setTxt("admBtnSaveName", t.bSaveName);
    setTxt("admTitleCover", t.tCover);
    setTxt("admLblCoverUrl", t.lCoverUrl);
    setTxt("admBtnSaveCover", t.bSaveCover);
    setTxt("admBtnResetWp", t.bResetWp);
    setTxt("admWpModeBtnHoney", t.wpModeHoney);
    setTxt("admWpModeBtnDark", t.wpModeDark);
    setTxt("admWpModeBtnLight", t.wpModeLight);
    setTip("admWpModeBtnHoney", t.wpModeHoneyTip);
    setTip("admWpModeBtnDark", t.wpModeDarkTip);
    setTip("admWpModeBtnLight", t.wpModeLightTip);
    setTxt("admLblWpCustom", t.lWpCustom);
    const customRow = document.getElementById("admWpCustomEnable")?.closest("label");
    if (customRow) customRow.title = t.lWpCustomTip;
    setTxt("admLblWpSlide1", t.lWpSlide1);
    setTxt("admLblWpSlide2", t.lWpSlide2);
    setTxt("admLblWpSlide3", t.lWpSlide3);
    setTxt("admLblWpInterval", t.lWpInterval);
    setTip("admBtnSaveCover", t.bSaveWpTip);
    setTip("admBtnResetWp", t.bResetWpTip);
    setPh("admWpSlide1", t.pWpSlide);
    setPh("admWpSlide2", t.pWpSlide);
    setPh("admWpSlide3", t.pWpSlide);
    setTxt("admTitleAddShort", t.tAddShort);
    setTxt("admLblShortYt", t.lShortYt);
    setTxt("admLblShortThumb", t.lShortThumb);
    setTxt("admLblShortTitle", t.lShortTitle);
    setTxt("admLblShortPos", t.lShortPos);
    setTxt("admLblShortNew", t.lShortNew);
    setTxt("admBtnAddShort", t.bAddShort);
    setTxt("admTitleFullEp", t.tFullEp);
    setTxt("admLblFullEpYt", t.lFullEpYt);
    setTxt("admLblFullEpThumb", t.lFullEpThumb);
    setTxt("admLblFullEpNew", t.lFullEpNew);
    setTxt("admBtnAddFullEp", t.bAddFullEp);
    setTxt("admLblManageNew", t.lManageNew);

    setTxt("admTitleBh", t.tBh);
    setTxt("admLblBhThumb", t.lBhThumb);
    setTxt("admLblBhTitle", t.lBhTitle);
    setTxt("admLblBhEmbed", t.lBhEmbed);
    setTxt("admBtnAddBhShort", t.bAddBhShort);
   setTxt("admLblBhFull", t.lBhFull);
   setTxt("admLblBhFullThumb", (typeof currentLang !== "undefined" && currentLang === "BN") ? "বাহুবলী 2D ফুল এপিসোড থাম্বনেইল লিংক (URL)" : "Baahubali 2D Full Episode Thumbnail URL");
    setPh("admBhFullThumb", t.pThumb);
    setTxt("admBtnSaveBhFull", t.bSaveBhFull);
    setTxt("admBtnDelBhFull", (typeof currentLang !== "undefined" && currentLang === "BN") ? "♻️ ট্র্যাশ ফাইল (রিসাইকেল বিনে সরান)" : "♻️ Move Baahubali Full Episode to Recycle Bin");
    setTip("admBtnDelBhFull", (typeof currentLang !== "undefined" && currentLang === "BN") ? "ট্র্যাশ ফাইল (রিসাইকেল বিনে সরান)" : "Move to Recycle Bin");

    setTxt("admTitlePhoto", t.tPhoto);
    setTxt("admLblPhotoImg", t.lPhotoImg);
    setTxt("admLblPhotoCap", t.lPhotoCap);
    setTxt("admLblPhotoDate", t.lPhotoDate);
    setTxt("admLblPhotoTime", t.lPhotoTime);
    setTxt("admLblPhotoYt", t.lPhotoYt);
    setTxt("admLblPhotoStart", t.lPhotoStart);
    setTxt("admLblPhotoEnd", t.lPhotoEnd);
    setTxt("admBtnAddPhoto", t.bAddPhoto);

    setTxt("admTitleSecurity", t.tSecurity);
    setTxt("admLblOldPin", t.lOldPin);
    setTxt("admLblMaster", t.lMaster);
    setTxt("admLblNewPin", t.lNewPin);
    setTxt("admBtnChangePin", t.bChangePin);

    setPh("admLogoUrl", t.pLogoUrl);
    setPh("admSiteNameLine1", t.pLine1);
    setPh("admSiteNameLine2", t.pLine2);
    setPh("admCoverUrl", t.pCoverUrl);
   setPh("admShortYt", t.pBhEmbed);
    setPh("admShortThumb", t.pThumb);
    setPh("admShortTitle", t.pTitle);
    setPh("admFullEpYt", t.pBhEmbed);
    setPh("admFullEpThumb", t.pThumb);
    setPh("admBhThumb", t.pThumb);
    setPh("admBhTitle", t.pBhTitle);
    setPh("admBhEmbed", t.pBhEmbed);
    setPh("admBhFullEmbed", t.pBhEmbed);
    setPh("admPhotoImg", t.pThumb);
    setPh("admPhotoCap", t.pPhotoCap);
    setPh("admPhotoTime", t.pTime);
    setPh("admPhotoYt", t.pYtId);
    setPh("admOldPin", t.pOldPin);
    setPh("admMasterKey", t.pMaster);
    setPh("admNewPin", t.pNewPin);

    syncHeAdmQuickControls();
    refreshHeLockoutUI();
    /* v3.17 loading: the font list (hundreds of options) builds when the
       dashboard/fonts tab opens, not on every visitor's load. */
    if (document.body.classList.contains("admin-panel-open")) renderHeFontControls();
    applyHeFontsToSite();
}
function extractYtIdSmart(input) {
    if (!input) return "";
    const val = input.trim();
    const m = val.match(/(?:youtu\.be\/|youtube\.com\/(?:shorts\/|embed\/|live\/)|[?&]v=)([a-zA-Z0-9_-]{11})/);
    return m ? m[1] : val;
}
function toggleHeEye(inputId) {
    const el = document.getElementById(inputId);
    if (!el) return;
    el.type = (el.type === "password") ? "text" : "password";
}

let hePinPurpose = "login";
let hePendingDeleteAction = null;
let heConfirmMode = "delete";
let heCurrentEditTarget = null;
function syncHeModalBranding() {
    const logo = heLiveConfig.logoUrl || "https://i.pinimg.com/736x/bc/38/0b/bc380b8ba3de65f7b3804331c148ce2a.jpg";
    const l1 = heLiveConfig.siteNameLine1 || "HONEY";
    const l2 = heLiveConfig.siteNameLine2 || "ENTERTAINMENT";
    ["hePinBrandLogo", "heDelBrandLogo", "heEditBrandLogo", "heBinBrandLogo", "heActDelBrandLogo", "heBinDelBrandLogo"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.src = logo;
    });
    ["hePinBrandName", "heDelBrandName", "heEditBrandName", "heBinBrandName", "heActDelBrandName", "heBinDelBrandName"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.innerHTML = `${l1}<br>${l2}`;
    });
}
function requestHeActionWithConfirm(callback, mode) {
    hePendingDeleteAction = callback;
    heConfirmMode = (mode === "edit") ? "edit" : "delete";
    syncHeModalBranding();
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const tEl = document.getElementById("heDelConfirmTitle");
    const mEl = document.getElementById("heDelConfirmMsg");
    const yEl = document.getElementById("heDelYesBtn");
    const nEl = document.getElementById("heDelNoBtn");
    if (heConfirmMode === "edit") {
        if (tEl) tEl.textContent = isBN ? "পরিবর্তন নিশ্চিত করুন" : "Confirm Edit";
        if (mEl) mEl.textContent = isBN ? "আপনি কি এই পরিবর্তনটি সেভ করতে চাচ্ছেন?" : "Are you sure you want to save these changes?";
        if (yEl) yEl.classList.add("confirm-save");
    } else {
        if (tEl) tEl.textContent = isBN ? "ট্র্যাশ ফাইলে সরান" : "Move to Recycle Bin";
        if (mEl) mEl.textContent = isBN ? "আপনি কি এটি ট্র্যাশ ফাইলে (রিসাইকেল বিন) সরাতে চাচ্ছেন?" : "Are you sure you want to move this item to the Recycle Bin?";
        if (yEl) yEl.classList.remove("confirm-save");
    }
    if (yEl) yEl.textContent = isBN ? "হ্যাঁ" : "Yes";
    if (nEl) nEl.textContent = isBN ? "না" : "No";
    const modal = document.getElementById("heDeleteConfirmModal");
    if (modal) modal.classList.add("active");
}

function requestHeDeleteWithConfirm(deleteCallback) {
    requestHeActionWithConfirm(deleteCallback, "delete");
}

function closeHeDeleteConfirmModal() {
    const modal = document.getElementById("heDeleteConfirmModal");
    if (modal) modal.classList.remove("active");
}

function proceedHeDeleteToPin() {
    closeHeDeleteConfirmModal();
    openHePinModal(heConfirmMode === "edit" ? "edit" : "delete");
}

function openHePinModal(purpose) {
    hePinPurpose = (purpose === "delete" || purpose === "edit") ? purpose : "login";
    if (hePinPurpose === "login" && typeof toggleMenu === "function") {
        const dd = document.getElementById("dropdown");
        if (dd && dd.classList.contains("active")) toggleMenu();
    }
    syncHeModalBranding();
    const t = getHeAdminLang();
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const titleEl = document.getElementById("hePinTitle");
    const subEl = document.getElementById("hePinSub");
    const btnEl = document.getElementById("heUnlockBtn");
    const inp = document.getElementById("heLoginPinInput");
    if (inp) inp.placeholder = t.pinPlaceholder;
    if (hePinPurpose === "delete") {
        if (titleEl) titleEl.textContent = isBN ? "ট্র্যাশ ফাইলে সরানোর ভেরিফিকেশন" : "Recycle Bin Verification";
        if (subEl) subEl.textContent = isBN ? "রিসাইকেল বিনে (ট্র্যাশ ফাইল) সরানোর জন্য আপনার অ্যাডমিন পিন দিন" : "Enter your Admin PIN to move to Recycle Bin";
        if (btnEl) btnEl.textContent = isBN ? "যাচাই করে রিসাইকেল বিনে সরান" : "Verify & Move to Recycle Bin";
    } else if (hePinPurpose === "edit") {
        if (titleEl) titleEl.textContent = isBN ? "এডিট ভেরিফিকেশন" : "Edit Verification";
        if (subEl) subEl.textContent = isBN ? "পরিবর্তন সেভ করতে আপনার অ্যাডমিন পিন দিন" : "Enter your Admin PIN to save changes";
        if (btnEl) btnEl.textContent = isBN ? "নিশ্চিত ও সেভ করুন" : "Verify & Save";
    } else {
        if (titleEl) titleEl.textContent = t.pinTitle;
        if (subEl) subEl.textContent = t.pinSub;
        if (btnEl) btnEl.textContent = t.unlockBtn;
    }
    const modal = document.getElementById("hePinModal");
    const wasActive = modal && modal.classList.contains("active");
    const err = document.getElementById("hePinErrorMsg");
    if (inp) { inp.value = ""; inp.type = "password"; }
    if (err) err.textContent = "";
    if (modal) modal.classList.add("active");
    if (!wasActive && typeof pushHeHistoryLayer === "function") {
        pushHeHistoryLayer("hePinModal");
    }
    const isLocked = refreshHeLockoutUI();
    clearInterval(heLockoutTimerInterval);
    heLockoutTimerInterval = setInterval(refreshHeLockoutUI, 1000);
    if (!isLocked) setTimeout(() => { if (inp) inp.focus(); }, 60);
}
function closeHePinModal(skipHistoryPop) {
    const modal = document.getElementById("hePinModal");
    const wasActive = modal && modal.classList.contains("active");
    const inp = document.getElementById("heLoginPinInput");
    if (inp) inp.value = "";
    if (modal) modal.classList.remove("active");
    clearInterval(heLockoutTimerInterval);
    if (hePinPurpose === "delete" || hePinPurpose === "edit") hePendingDeleteAction = null;
    hePinPurpose = "login";
    if (wasActive && !skipHistoryPop && typeof popHeHistoryIfManual === "function") {
        popHeHistoryIfManual();
    }
}
async function verifyHeAdminPin() {
    const err = document.getElementById("hePinErrorMsg");
    try {
        if (refreshHeLockoutUI()) return;
        const t = getHeAdminLang();
        const inp = document.getElementById("heLoginPinInput");
        const card = document.getElementById("hePinCard");
        const entered = inp ? inp.value.trim() : "";
        if (window._hePinVerifyBusy) return;
        window._hePinVerifyBusy = true;
        let pinOk = false;
        try { pinOk = await hePinMatches(entered, true); } finally { window._hePinVerifyBusy = false; }

        if (pinOk) {
            const prevState = getHeLockoutState();
            const totalTries = (prevState.wrongAttempts || 0) + 1;
            const isFirstTry = totalTries === 1 && (prevState.lockLevel || 0) === 0;
            saveHeLockoutState({ wrongAttempts: 0, lockLevel: 0, lockUntil: 0 });
            if (err) err.textContent = "";

            if ((hePinPurpose === "delete" || hePinPurpose === "edit") && typeof hePendingDeleteAction === "function") {
                const action = hePendingDeleteAction;
                hePendingDeleteAction = null;
                hePinPurpose = "login";
                closeHePinModal();
                await action();
            } else {
                try {
                    if (typeof logHeActivity === "function") {
                        logHeActivity(
                            "Admin Login",
                            "Security",
                            isFirstTry ? "Unlocked on 1st attempt" : `Unlocked after ${totalTries} attempts`,
                            isFirstTry
                                ? "Logged into Honey Admin Panel cleanly (1st attempt, PIN hidden)"
                                : `Logged into Honey Admin Panel after ${totalTries - 1} failed attempt(s) (PIN hidden)`,
                            {
                                attemptCount: totalTries,
                                loginStatus: isFirstTry ? "first" : "multi"
                            }
                        );
                        saveHeLiveConfig();
                    }
                } catch (logErr) {
                    console.warn("Admin login log skipped:", logErr);
                }
              if (typeof heLayerStack !== "undefined" && heLayerStack[heLayerStack.length - 1] === "hePinModal") {
                    heLayerStack.pop();
                    if (typeof heHistoryDepth !== "undefined") heHistoryDepth = heLayerStack.length;
                }
                closeHePinModal(true);
                openHeAdminDashboard();
            }
            
        } else {
            const state = getHeLockoutState();
            state.wrongAttempts += 1;
            const maxAllowed = (state.lockLevel === 0) ? 2 : 1;
            const triggeredLock = state.wrongAttempts > maxAllowed;
            const nextLockLevel = triggeredLock ? ((state.lockLevel === 0) ? 1 : (state.lockLevel + 1)) : 0;

            try {
                if (typeof logHeActivity === "function") {
                    logHeActivity(
                        "Wrong PIN",
                        "Security",
                        `Failed Attempt #${state.wrongAttempts}`,
                        triggeredLock ? `Locked for ${nextLockLevel} hour(s)` : "Wrong PIN entered",
                        { wrongPin: entered, attemptCount: state.wrongAttempts, lockLevel: nextLockLevel }
                    );
                    saveHeLiveConfig();
                }
            } catch (logErr) {
                console.warn("Wrong PIN log skipped:", logErr);
            }

            if (triggeredLock) {
                state.lockLevel = nextLockLevel;
                state.lockUntil = Date.now() + (state.lockLevel * 60 * 60 * 1000);
                state.wrongAttempts = 0;
                saveHeLockoutState(state);
                refreshHeLockoutUI();
            } else {
                saveHeLockoutState(state);
                if (err) {
                    err.style.color = "#ef4444";
                    err.textContent = t.wrongPinWarn(state.wrongAttempts, 2);
                }
            }
            if (card) {
                card.classList.remove("shake");
                void card.offsetWidth;
                card.classList.add("shake");
            }
        }
    } catch (e) {
        console.error("verifyHeAdminPin error:", e);
        if (err) {
            err.style.color = "#ef4444";
            err.textContent = "Error: " + (e && e.message ? e.message : "Could not unlock panel");
        }
    }
}
function openHeAdminDashboard() {
    const modal = document.getElementById("heAdminDashboardModal");
    if (!modal) return;
    const wasActive = modal.classList.contains("active");
    document.body.classList.add("admin-panel-open");
    modal.classList.add("active");
    if (!wasActive && typeof pushHeHistoryLayer === "function") {
        pushHeHistoryLayer("heAdminDashboardModal");
    }
    const runSafe = (name, fn) => {
        try { if (typeof fn === "function") fn(); }
        catch (e) { console.error("Admin block failed [" + name + "]:", e); }
    };
    runSafe("closeHeAdmSettingsDrawer", closeHeAdmSettingsDrawer);
    runSafe("applyHeAdminLanguageUI", applyHeAdminLanguageUI);
    runSafe("populateAdminControls", populateAdminControls);
    runSafe("heFetchGlobalAnalytics", heFetchGlobalAnalytics);
    runSafe("renderHeSingleVideoAdminPreviews", renderHeSingleVideoAdminPreviews);
    /* v3.17: panels that used to render at boot now render on open */
    if (typeof renderHeRockAdminLivePreview === "function") runSafe("renderHeRockAdminLivePreview", renderHeRockAdminLivePreview);
    if (typeof renderHeFilterStylePanel === "function") runSafe("renderHeFilterStylePanel", renderHeFilterStylePanel);
    if (typeof renderHeDualBtnPanel === "function") runSafe("renderHeDualBtnPanel", renderHeDualBtnPanel);
    if (typeof renderHeUiStylesPanel === "function") runSafe("renderHeUiStylesPanel", renderHeUiStylesPanel);
}
function closeHeAdminDashboard() {
    const modal = document.getElementById("heAdminDashboardModal");
    const wasActive = modal && modal.classList.contains("active");
    closeHeAdmSettingsDrawer();
    if (modal) modal.classList.remove("active");
    document.body.classList.remove("admin-panel-open");
    if (wasActive && typeof popHeHistoryIfManual === "function") {
        popHeHistoryIfManual();
    }
    
}
function populateAdminControls() {
    const t = getHeAdminLang();
    if (typeof selectHeWpAdminMode === "function") {
        selectHeWpAdminMode(window._heWpAdminMode || getHeActiveSiteMode());
    }
    const posSelect = document.getElementById("admShortPos");
    if (posSelect && typeof originalFeedData !== "undefined") {
        let opts = `<option value="0">${t.posFirst}</option>`;
        originalFeedData.forEach((v, i) => {
            opts += `<option value="${i + 1}">${t.posAfter}${i + 1}: ${(v.title || "Video").substring(0, 28)}</option>`;
        });
        posSelect.innerHTML = opts;
    }

const listEl = document.getElementById("admFullEpManageList");
    if (listEl && typeof welcomeVideoData !== "undefined") {
        listEl.innerHTML = welcomeVideoData.map((v, idx) => {
            const thumb = (typeof getWelcomeThumb === "function") ? getWelcomeThumb(v) : (v.thumb || "");
            const labelTxt = v.title ? v.title.substring(0, 26) : ((v.type === "facebook" || v.fbEmbed) ? "Facebook Video" : v.id);
            return `
                <div class="he-ep-new-row">
                    <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                        <img src="${thumb}" alt="Ep">
                        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">#${idx + 1} — ${labelTxt}</span>
                    </div>
                    <label class="he-check-row" style="margin:0;flex-shrink:0;">
                        <input type="checkbox" ${v.isNew ? "checked" : ""} onchange="admToggleExistingFullEpNew('${v.id}', this.checked)">
                        <span>NEW</span>
                    </label>
                </div>
            `;
        }).join("");
    }
}
function rerenderMainGalleryDom() {
    const gal = document.getElementById("gallery");
    if (!gal || !window.galleryItems) return;
    gal.innerHTML = "";
    if (window.galleryItems.length === 0) {
        const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
        const msg = isBN ? "নতুন ছবি খুব শীঘ্রই আসছে...." : "Image is Coming Soon....";
        gal.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:36px 16px;"><span id="galleryEmptyComingSoon" class="he-empty-coming-soon">${msg}</span></div>`;
        return;
    }
    window.galleryItems.forEach((item, index) => {
        const year = item.date ? item.date.substring(0, 4) : "";
        const emojiOnly = (typeof isEmojiOnly === "function") ? isEmojiOnly(item.cap) : false;
        const fifa = (typeof isFifa2026 === "function") ? isFifa2026(item.cap) : false;
        const hasHoneySticker = item.cap.toLowerCase().includes("honey sticker");
        const dateDisplay = item.date ? `<span class="post-date">${formatDate(item.date)}</span>` : "";
        const timeDisplay = item.time ? `<span class="post-time">${item.time}</span>` : "";
        const datetimeHtml = (dateDisplay || timeDisplay) ? `<div class="post-datetime">${dateDisplay}${timeDisplay}</div>` : "";
        const safeKey = (typeof toHeSafeKey === "function") ? toHeSafeKey(getHePhotoKey(item)) : "";
        const meta = (typeof heLiveConfig !== "undefined" && heLiveConfig.photoMeta && safeKey && heLiveConfig.photoMeta[safeKey]) ? heLiveConfig.photoMeta[safeKey] : {};
        const hiddenKw = String(item.keywords || meta.keywords || "").replace(/"/g, "&quot;");
        const customFilts = Array.isArray(item.assignedFilters || meta.assignedFilters) ? (item.assignedFilters || meta.assignedFilters).join(",") : "";
       gal.insertAdjacentHTML("beforeend", `
            <div class="flex flex-col gap-2 scroll-reveal gallery-item-wrapper" data-year="${year}" data-emoji-only="${emojiOnly}" data-fifa="${fifa}" data-honey-sticker="${hasHoneySticker}" data-keywords="${hiddenKw}" data-custom-filters="${customFilts}">
                <p class="post-caption" onclick="toggleCaption(this, event)">${item.cap}</p>
                ${datetimeHtml}
               <div class="collection-card" onclick="openFull(${index}); event.stopPropagation()">
                    <div class="inner-img">
                        <img src="${item.img}" alt="Coll" loading="${index < 6 ? 'eager' : 'lazy'}" ${index < 6 ? 'fetchpriority="high"' : ''} decoding="async" onerror="this.src='https://i.pinimg.com/736x/96/5f/f8/965ff82713b7a1ef6e3ffb782fcdc412.jpg'">
                    </div>
                </div>
            </div>
        `);
    });
    if (typeof currentFilter !== "undefined" && currentFilter !== "all" && typeof checkFilter === "function") {
        gal.querySelectorAll(".gallery-item-wrapper").forEach(el => {
            if (!checkFilter(el, currentFilter)) {
                el.style.display = "none";
                el.style.opacity = "0";
                el.style.pointerEvents = "none";
            }
        });
    }
}
const getHeShortKey = s => `${s.fbEmbed || s.ytId || ""}||${s.title || ""}`;
const getHeBhKey = b => `${b.thumb || ""}||${b.caption || ""}`;
const getHePhotoKey = p => `${p.img || ""}||${p.cap || ""}`;
function toHeSafeKey(str) {
    const s = String(str || "");
    if (!s) return "k_empty";
    try {
        return "k_" + btoa(unescape(encodeURIComponent(s))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    } catch (e) {
        let h = 0;
        for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0;
        return "k_h" + Math.abs(h);
    }
}
function sanitizeHeKeyMap(obj) {
    const out = {};
    if (!obj || typeof obj !== "object") return out;
    Object.keys(obj).forEach(k => {
        const safe = /[.#$\[\]\/]/.test(k) ? toHeSafeKey(k) : k;
        out[safe] = obj[k];
    });
    return out;
}

function toggleHePreview(type) {
    const map = {
        shorts: { box: "hePreviewShorts", btn: "admBtnPrevShorts" },
        fullEp: { box: "hePreviewFullEp", btn: "admBtnPrevFullEp" },
        baahubali: { box: "hePreviewBaahubali", btn: "admBtnPrevBh" },
        gallery: { box: "hePreviewGallery", btn: "admBtnPrevGallery" }
    };
    const info = map[type];
    if (!info) return;
    const box = document.getElementById(info.box);
    const btn = document.getElementById(info.btn);
    if (!box) return;
    const willOpen = !box.classList.contains("open");
    box.classList.toggle("open", willOpen);
    if (btn) btn.classList.toggle("active", willOpen);
    if (willOpen) renderHePreviewGrid(type);
}
function openHeEditModal(type, idx) {
    heCurrentEditTarget = { type, idx };
    syncHeModalBranding();
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const titleEl = document.getElementById("heEditModalTitle");
    const subEl = document.getElementById("heEditModalSub");
    const thumbLbl = document.getElementById("heEditThumbLabel");
    const titleLbl = document.getElementById("heEditTitleLabel");
    const codeLbl = document.getElementById("heEditCodeLabel");
    const thumbInp = document.getElementById("heEditThumbInput");
    const titleInp = document.getElementById("heEditTitleInput");
    const codeInp = document.getElementById("heEditCodeInput");
   const songWrap = document.getElementById("heEditSongRangeWrap");
    const startLbl = document.getElementById("heEditStartLabel");
    const endLbl = document.getElementById("heEditEndLabel");
    const startInp = document.getElementById("heEditSongStart");
    const endInp = document.getElementById("heEditSongEnd");
    if (startLbl) startLbl.textContent = isBN ? "শুরু (সেকেন্ড)" : "Start (Sec)";
    if (endLbl) endLbl.textContent = isBN ? "শেষ (সেকেন্ড)" : "End (Sec)";
    const newWrap = document.getElementById("heEditNewWrap");
    const newInp = document.getElementById("heEditNewInput");
    const newLbl = document.getElementById("heEditNewLabel");
    const titleWrap = document.getElementById("heEditTitleWrap");
    const thumbWrap = document.getElementById("heEditThumbWrap");
    const codeWrap = document.getElementById("heEditCodeWrap");
    const contentBtnWrap = document.getElementById("heEditContentBtnWrap");
    const contentBtnSel = document.getElementById("heEditContentBtnSelect");
    const contentBtnLbl = document.getElementById("heEditContentBtnLabel");
    const singleTogglesWrap = document.getElementById("heEditSingleTogglesWrap");
    const fsInp = document.getElementById("heEditFsInput");
    const popInp = document.getElementById("heEditPopupInput");
    const fsLbl = document.getElementById("heEditFsLabel");
    const popLbl = document.getElementById("heEditPopupLabel");
    const cancelBtn = document.getElementById("heEditCancelBtn");
    const saveBtn = document.getElementById("heEditSaveBtn");

    if (newLbl) newLbl.textContent = isBN ? "NEW ব্যাজ দেখান" : "Show 'NEW' Badge";
    if (contentBtnLbl) contentBtnLbl.textContent = isBN ? "ছবিতে কনটেন্ট বাটন (ঐচ্ছিক)" : "Content Button on Photo (Optional)";
    if (fsLbl) fsLbl.textContent = isBN ? "ফুলস্ক্রিন অনুমতি দিন" : "Allow Fullscreen";
    if (popLbl) popLbl.textContent = isBN ? "পপআপ অনুমতি দিন" : "Allow Popup";
    if (cancelBtn) cancelBtn.textContent = isBN ? "বাতিল" : "Cancel";
    if (saveBtn) saveBtn.textContent = isBN ? "সেভ করুন" : "Save";
    if (titleWrap) titleWrap.style.display = "block";
    if (thumbWrap) thumbWrap.style.display = "block";
    if (codeWrap) codeWrap.style.display = "block";
    if (songWrap) songWrap.style.display = "none";
    if (newWrap) newWrap.style.display = "none";
    if (contentBtnWrap) contentBtnWrap.style.display = "none";
    if (singleTogglesWrap) singleTogglesWrap.style.display = "none";
    if (contentBtnSel && contentBtnSel.options && contentBtnSel.options.length >= 5) {
        contentBtnSel.options[0].textContent = isBN ? "অটো (ডিফল্ট)" : "Auto (Default)";
        contentBtnSel.options[1].textContent = isBN ? "কোনো বাটন নয় (লুকান)" : "None (Hide Button)";
        contentBtnSel.options[2].textContent = isBN ? "সম্পূর্ণ পর্ব দেখুন" : "Watch Full Episode";
        contentBtnSel.options[3].textContent = isBN ? "বাহুবলী 2D" : "Baahubali 2D";
        contentBtnSel.options[4].textContent = isBN ? "রক সং" : "Rock Song";
    }
    if (type === "shorts") {
        const it = originalFeedData[idx];
        if (!it) return;
      if (titleEl) titleEl.textContent = isBN ? "Reels ভিডিও এডিট" : "Edit Reels Video";
        if (subEl) subEl.textContent = isBN ? "থাম্বনেল, ক্যাপশন বা Facebook Embed পরিবর্তন করুন" : "Update thumbnail, caption or Facebook embed";
        if (thumbLbl) thumbLbl.textContent = isBN ? "থাম্বনেল ছবি লিংক" : "Thumbnail URL";
        if (titleLbl) titleLbl.textContent = isBN ? "টাইটেল / ক্যাপশন" : "Title / Caption";
        if (codeLbl) codeLbl.textContent = isBN ? "Facebook Embed কোড" : "Facebook Embed Code";
        if (thumbInp) thumbInp.value = it.thumb || "";
        if (titleInp) titleInp.value = it.title || "";
        if (codeInp) codeInp.value = it.fbEmbed || "";
        if (newWrap && newInp) { newWrap.style.display = "flex"; newInp.checked = !!it.isNew; }
    } else if (type === "fullEp") {
        const it = welcomeVideoData[idx];
        if (!it) return;
        if (titleEl) titleEl.textContent = isBN ? "ফুল এপিসোড এডিট" : "Edit Full Episode";
        if (subEl) subEl.textContent = isBN ? "থাম্বনেল, ক্যাপশন বা Facebook Embed পরিবর্তন করুন" : "Update thumbnail, caption or Facebook embed";
        if (thumbLbl) thumbLbl.textContent = isBN ? "থাম্বনেল ছবি লিংক" : "Thumbnail URL";
        if (titleLbl) titleLbl.textContent = isBN ? "টাইটেল / ক্যাপশন" : "Title / Caption";
        if (codeLbl) codeLbl.textContent = isBN ? "Facebook Embed কোড" : "Facebook Embed Code";
        if (thumbInp) thumbInp.value = it.thumb || "";
        if (titleInp) titleInp.value = it.title || "";
        if (codeInp) codeInp.value = it.fbEmbed || "";
        if (newWrap && newInp) { newWrap.style.display = "flex"; newInp.checked = !!it.isNew; }
    } else if (type === "baahubali") {
        const it = baahubaliFbShortsList[idx];
        if (!it) return;
        if (titleEl) titleEl.textContent = isBN ? "বাহুবলী শর্টস এডিট" : "Edit Baahubali Short";
        if (subEl) subEl.textContent = isBN ? "থাম্বনেল, ক্যাপশন বা Facebook Embed পরিবর্তন করুন" : "Update thumbnail, caption or Facebook embed";
        if (thumbLbl) thumbLbl.textContent = isBN ? "থাম্বনেল ছবি লিংক" : "Thumbnail URL";
        if (titleLbl) titleLbl.textContent = isBN ? "ক্যাপশন" : "Caption";
        if (codeLbl) codeLbl.textContent = isBN ? "Facebook Embed কোড" : "Facebook Embed Code";
        if (thumbInp) thumbInp.value = it.thumb || "";
        if (titleInp) titleInp.value = it.caption || "";
        if (codeInp) codeInp.value = it.embedCode || "";
    } else if (type === "gallery") {
        const it = window.galleryItems[idx];
        if (!it) return;
        if (titleEl) titleEl.textContent = isBN ? "গ্যালারির ছবি ও গান এডিট" : "Edit Gallery Photo & Song";
        if (subEl) subEl.textContent = isBN ? "ছবি, ক্যাপশন, গানের লিংক ও সময় পরিবর্তন করুন" : "Update photo, caption, song link & time range";
        if (thumbLbl) thumbLbl.textContent = isBN ? "ছবির লিংক" : "Photo URL";
        if (titleLbl) titleLbl.textContent = isBN ? "ক্যাপশন" : "Caption";
        const galTabs = document.getElementById("heEditGallerySongSourceTabs");
        if (galTabs) galTabs.style.display = "flex";
        const isGalFb = (it.songSource === "fb" && it.fbEmbed) || (!it.ytId && !!it.fbEmbed);
        const galSrc339 = (it.songSource === "drive" || it.songSource === "upload") ? it.songSource : (isGalFb ? "fb" : "yt");
        if (typeof window.heSong339SetFormFromSong === "function") window.heSong339SetFormFromSong("edit", it);
        selectHeEditGallerySongSource(galSrc339);
        if (thumbInp) thumbInp.value = it.img || "";
        if (titleInp) titleInp.value = it.cap || "";
        if (codeInp) codeInp.value = isGalFb ? (it.fbEmbed || "") : (it.ytId || "");
        if (songWrap && startInp && endInp) {
            songWrap.style.display = "grid";
            startInp.value = Number(it.start) || 0;
            endInp.value = Number(it.end) || 0;
        }
        const kwWrap = document.getElementById("heEditKeywordsWrap");
        const kwInp = document.getElementById("heEditKeywordsInput");
        const sk = toHeSafeKey(it._baseKey || getHePhotoKey(it));
        const meta = (heLiveConfig.photoMeta && heLiveConfig.photoMeta[sk]) ? heLiveConfig.photoMeta[sk] : {};
        if (kwWrap && kwInp) {
            kwWrap.style.display = "block";
            kwInp.value = it.keywords || meta.keywords || "";
        }
        if (contentBtnWrap && contentBtnSel) {
            contentBtnWrap.style.display = "block";
            contentBtnSel.value = it.contentBtn || meta.contentBtn || "";
        }
    } else if (type === "bhFull") {
        if (titleEl) titleEl.textContent = isBN ? "বাহুবলী 2D ফুল এপিসোড এডিট" : "Edit Baahubali 2D Full Episode";
        if (subEl) subEl.textContent = isBN ? "থাম্বনেল, Embed কোড এবং ফুলস্ক্রিন/পপআপ পরিবর্তন করুন" : "Update thumbnail, Facebook embed code & player toggles";
        if (titleWrap) titleWrap.style.display = "none";
        if (thumbLbl) thumbLbl.textContent = isBN ? "থাম্বনেল ছবি লিংক" : "Thumbnail URL";
        if (codeLbl) codeLbl.textContent = isBN ? "Facebook Embed কোড (<iframe ...>)" : "Facebook Embed Code (<iframe ...>)";
        if (thumbInp) thumbInp.value = BAAHUBALI_FULL_EPISODE_THUMB || "";
        if (codeInp) codeInp.value = BAAHUBALI_FULL_EPISODE_EMBED_CODE || "";
        if (singleTogglesWrap) {
            singleTogglesWrap.style.display = "flex";
            if (fsInp) fsInp.checked = heLiveConfig.bhFullFullscreenEnabled !== false;
            if (popInp) popInp.checked = heLiveConfig.bhFullPopupEnabled !== false;
        }
    } else if (type === "rockSong") {
        const vList = getHeRockVideosList();
        const rIdx = (typeof idx === "number" && idx >= 0 && idx < vList.length) ? idx : 0;
        const rItem = vList[rIdx] || { thumb: ROCK_SONG_THUMB, embed: ROCK_SONG_EMBED_CODE, labelEn: "Rock Song", labelBn: "রক সং", allowFs: Boolean(heLiveConfig.rockFullscreenEnabled), allowPopup: Boolean(heLiveConfig.rockPopupEnabled), isNew: Boolean(heLiveConfig.rockIsNew) };
        if (titleEl) titleEl.textContent = isBN ? "কমিক রক সং এডিট" : "Edit Comic Rock Song";
        if (subEl) subEl.textContent = isBN ? "টাইটেল, থাম্বনেল, Embed কোড ও ব্যাজ পরিবর্তন করুন" : "Update label, thumbnail, Facebook embed & badges";
        if (titleWrap) titleWrap.style.display = "block";
        if (titleLbl) titleLbl.textContent = isBN ? "পিল লেবেল (উপরের বাম কোণা)" : "Top-Left Pill Label";
        if (thumbLbl) thumbLbl.textContent = isBN ? "থাম্বনেল ছবি লিংক" : "Thumbnail URL";
        if (codeLbl) codeLbl.textContent = isBN ? "Facebook Embed কোড (<iframe ...>)" : "Facebook Embed Code (<iframe ...>)";
        if (titleInp) titleInp.value = isBN ? (rItem.labelBn || rItem.labelEn || "রক সং") : (rItem.labelEn || rItem.labelBn || "Rock Song");
        if (thumbInp) thumbInp.value = rItem.thumb || "";
        if (codeInp) codeInp.value = rItem.embed || "";
        if (singleTogglesWrap) {
            singleTogglesWrap.style.display = "flex";
            if (fsInp) fsInp.checked = Boolean(rItem.allowFs);
            if (popInp) popInp.checked = Boolean(rItem.allowPopup);
        }
        if (newWrap && newInp) {
            newWrap.style.display = "flex";
            newInp.checked = Boolean(rItem.isNew);
        }
    }
    if (type !== "gallery") {
        const galTabs = document.getElementById("heEditGallerySongSourceTabs");
        if (galTabs) galTabs.style.display = "none";
        ["heEditSongUploadWrap", "heEditSongDriveWrap", "heEditSongPreview339"].forEach(id339 => { const e339 = document.getElementById(id339); if (e339) e339.style.display = "none"; });
        /* v3.18: search keywords can be edited for every item type */
        const kwWrap = document.getElementById("heEditKeywordsWrap");
        const kwInp = document.getElementById("heEditKeywordsInput");
        let curKw318 = "";
        try {
            if (type === "shorts") curKw318 = (originalFeedData[idx] || {}).keywords || "";
            else if (type === "fullEp") curKw318 = (welcomeVideoData[idx] || {}).keywords || "";
            else if (type === "baahubali") curKw318 = (baahubaliFbShortsList[idx] || {}).keywords || "";
            else if (type === "bhFull") curKw318 = (heLiveConfig.customTitles && heLiveConfig.customTitles.bhFullKeywords) || "";
            else if (type === "rockSong") { const rl = getHeRockVideosList(); curKw318 = (rl[idx] || rl[0] || {}).keywords || ""; }
        } catch (e) {}
        if (kwWrap && kwInp) { kwWrap.style.display = "block"; kwInp.value = curKw318; }
        if (typeof heRefreshAdmin318Texts === "function") heRefreshAdmin318Texts();
    }
    const modal = document.getElementById("heEditItemModal");
    if (modal) modal.classList.add("active");
}

function closeHeEditModal() {
    const modal = document.getElementById("heEditItemModal");
    if (modal) modal.classList.remove("active");
}
function submitHeEditModal() {
    if (!heCurrentEditTarget) return;
    const { type, idx } = heCurrentEditTarget;
    const thumbVal = (document.getElementById("heEditThumbInput")?.value || "").trim();
    const titleVal = (document.getElementById("heEditTitleInput")?.value || "").trim();
    const codeVal = (document.getElementById("heEditCodeInput")?.value || "").trim();
    const startVal = Number(document.getElementById("heEditSongStart")?.value) || 0;
    const endVal = Number(document.getElementById("heEditSongEnd")?.value) || 0;
    const isNewVal = !!document.getElementById("heEditNewInput")?.checked;
    const contentBtnVal = (document.getElementById("heEditContentBtnSelect")?.value || "").trim();
    const kwVal318 = (typeof heNormalizeKeywords318 === "function") ? heNormalizeKeywords318(document.getElementById("heEditKeywordsInput")?.value || "") : (document.getElementById("heEditKeywordsInput")?.value || "").trim();
    const fsToggleVal = !!document.getElementById("heEditFsInput")?.checked;
    const popToggleVal = !!document.getElementById("heEditPopupInput")?.checked;
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    closeHeEditModal();
    requestHeActionWithConfirm(async () => {
        let logCat = "General";
        let logTitle = titleVal || "Edited Item";
        let logDetails = "Item updated";
        let logPreviewImg = thumbVal || "";
        let logExtra = {};

        if (type === "shorts") {
            const item = originalFeedData[idx];
            if (!item) return;
            const patch = {
                thumb: thumbVal || item.thumb,
                title: titleVal || item.title,
                fbEmbed: codeVal || item.fbEmbed || "",
                isNew: isNewVal,
                keywords: kwVal318
            };
            if (typeof item._addedIdx === "number" && heLiveConfig.addedShorts[item._addedIdx]) {
                heOrderRekey("shortsOrder", heShortOrderKey(item), heShortOrderKey(Object.assign({}, item, patch))); Object.assign(heLiveConfig.addedShorts[item._addedIdx], patch);
            } else {
                const rawKey = item._baseKey || getHeShortKey(item);
                const key = toHeSafeKey(rawKey);
                if (!heLiveConfig.editedShorts) heLiveConfig.editedShorts = {};
                heLiveConfig.editedShorts[key] = patch;
            }
            const ch = [];
            const editDiffs = [];
            if ((item.title || "") !== (patch.title || "")) {
                ch.push(`Title: "${item.title || ""}" → "${patch.title || ""}"`);
                editDiffs.push({ label: isBN ? "টাইটেল" : "Title", before: item.title || "—", after: patch.title || "—" });
            }
            if ((item.thumb || "") !== (patch.thumb || "")) {
                ch.push("Thumbnail updated");
                editDiffs.push({ label: isBN ? "থাম্বনেইল" : "Thumbnail", before: isBN ? "আগের ছবি" : "Previous image", after: isBN ? "নতুন ছবি" : "New image" });
            }
            if ((item.fbEmbed || "") !== (patch.fbEmbed || "")) {
                ch.push("Video embed updated");
                editDiffs.push({ label: isBN ? "ভিডিও এম্বেড" : "Video Embed", before: item.fbEmbed ? (isBN ? "আগের এম্বেড" : "Previous embed") : "—", after: patch.fbEmbed ? (isBN ? "নতুন এম্বেড" : "Updated embed") : "—" });
            }
            if (!!item.isNew !== !!patch.isNew) {
                ch.push(`NEW badge: ${patch.isNew ? "ON" : "OFF"}`);
                editDiffs.push({ label: "NEW Badge", before: item.isNew ? "ON" : "OFF", after: patch.isNew ? "ON" : "OFF" });
            }
            logCat = "Reels Video";
            logTitle = patch.title || "Reels Video";
            logDetails = ch.length ? ch.join(" | ") : "Updated Reels video details";
            logPreviewImg = patch.thumb || "";
            logExtra = {
                previewImg: logPreviewImg,
                beforeImg: (item.thumb || "") !== (patch.thumb || "") ? (item.thumb || "") : "",
                afterImg: (item.thumb || "") !== (patch.thumb || "") ? (patch.thumb || "") : "",
                editDiffs: editDiffs,
                videoEmbed: patch.fbEmbed || "",
                videoType: patch.fbEmbed ? "facebook" : (item.ytId ? "youtube" : ""),
                videoId: item.ytId || ""
            };
        } else if (type === "fullEp") {
            const item = welcomeVideoData[idx];
            if (!item) return;
            const prevThumb = (typeof getWelcomeThumb === "function") ? getWelcomeThumb(item) : (item.thumb || "");
            const patch = {
                thumb: thumbVal || item.thumb || "",
                title: titleVal,
                fbEmbed: codeVal || item.fbEmbed || "",
                type: (codeVal || item.fbEmbed) ? "facebook" : item.type,
                isNew: isNewVal,
                keywords: kwVal318
            };
            if (typeof item._addedIdx === "number" && heLiveConfig.addedFullEpisodes[item._addedIdx]) {
                Object.assign(heLiveConfig.addedFullEpisodes[item._addedIdx], patch);
            } else {
                if (!heLiveConfig.editedFullEpisodes) heLiveConfig.editedFullEpisodes = {};
                heLiveConfig.editedFullEpisodes[item.id] = patch;
                if (!heLiveConfig.fullEpNewOverrides) heLiveConfig.fullEpNewOverrides = {};
                heLiveConfig.fullEpNewOverrides[item.id] = isNewVal;
            }
            const nextThumb = patch.thumb || prevThumb;
            const ch = [];
            const editDiffs = [];
            if ((item.title || "") !== (patch.title || "")) {
                ch.push(`Title: "${item.title || ""}" → "${patch.title || ""}"`);
                editDiffs.push({ label: isBN ? "টাইটেল" : "Title", before: item.title || "—", after: patch.title || "—" });
            }
            if ((item.thumb || "") !== (patch.thumb || "")) {
                ch.push("Thumbnail updated");
                editDiffs.push({ label: isBN ? "থাম্বনেইল" : "Thumbnail", before: isBN ? "আগের ছবি" : "Previous image", after: isBN ? "নতুন ছবি" : "New image" });
            }
            if ((item.fbEmbed || "") !== (patch.fbEmbed || "")) {
                ch.push("Video embed updated");
                editDiffs.push({ label: isBN ? "ভিডিও এম্বেড" : "Video Embed", before: item.fbEmbed ? (isBN ? "আগের এম্বেড" : "Previous embed") : "—", after: patch.fbEmbed ? (isBN ? "নতুন এম্বেড" : "Updated embed") : "—" });
            }
            if (!!item.isNew !== !!patch.isNew) {
                ch.push(`NEW badge: ${patch.isNew ? "ON" : "OFF"}`);
                editDiffs.push({ label: "NEW Badge", before: item.isNew ? "ON" : "OFF", after: patch.isNew ? "ON" : "OFF" });
            }
            logCat = "Full Episodes";
            logTitle = patch.title || item.id || "Full Episode";
            logDetails = ch.length ? ch.join(" | ") : "Updated Full Episode details";
            logPreviewImg = nextThumb || "";
            logExtra = {
                previewImg: logPreviewImg,
                beforeImg: (prevThumb && nextThumb && prevThumb !== nextThumb) ? prevThumb : "",
                afterImg: (prevThumb && nextThumb && prevThumb !== nextThumb) ? nextThumb : "",
                editDiffs: editDiffs,
                videoEmbed: patch.fbEmbed || "",
                videoType: patch.fbEmbed ? "facebook" : (item.type === "youtube" ? "youtube" : ""),
                videoId: (item.type !== "facebook" ? item.id : "")
            };
        } else if (type === "baahubali") {
            const item = baahubaliFbShortsList[idx];
            if (!item) return;
            const patch = {
                thumb: thumbVal || item.thumb,
                caption: titleVal || item.caption,
                embedCode: codeVal || item.embedCode || "",
                keywords: kwVal318
            };
            if (typeof item._addedIdx === "number" && heLiveConfig.addedBaahubaliShorts[item._addedIdx]) {
                heOrderRekey("baahubaliOrder", heBhOrderKey(item), heBhOrderKey(Object.assign({}, item, patch))); Object.assign(heLiveConfig.addedBaahubaliShorts[item._addedIdx], patch);
            } else {
                const rawKey = item._baseKey || getHeBhKey(item);
                const key = toHeSafeKey(rawKey);
                if (!heLiveConfig.editedBaahubaliShorts) heLiveConfig.editedBaahubaliShorts = {};
                heLiveConfig.editedBaahubaliShorts[key] = patch;
            }
            const ch = [];
            const editDiffs = [];
            if ((item.caption || "") !== (patch.caption || "")) {
                ch.push(`Caption: "${item.caption || ""}" → "${patch.caption || ""}"`);
                editDiffs.push({ label: isBN ? "ক্যাপশন" : "Caption", before: item.caption || "—", after: patch.caption || "—" });
            }
            if ((item.thumb || "") !== (patch.thumb || "")) {
                ch.push("Thumbnail updated");
                editDiffs.push({ label: isBN ? "থাম্বনেইল" : "Thumbnail", before: isBN ? "আগের ছবি" : "Previous image", after: isBN ? "নতুন ছবি" : "New image" });
            }
            if ((item.embedCode || "") !== (patch.embedCode || "")) {
                ch.push("Video embed updated");
                editDiffs.push({ label: isBN ? "ভিডিও এম্বেড" : "Video Embed", before: item.embedCode ? (isBN ? "আগের এম্বেড" : "Previous embed") : "—", after: patch.embedCode ? (isBN ? "নতুন এম্বেড" : "Updated embed") : "—" });
            }
            logCat = "Baahubali 2D";
            logTitle = patch.caption || "Baahubali 2D";
            logDetails = ch.length ? ch.join(" | ") : "Updated Baahubali 2D video";
            logPreviewImg = patch.thumb || "";
            logExtra = {
                previewImg: logPreviewImg,
                beforeImg: (item.thumb || "") !== (patch.thumb || "") ? (item.thumb || "") : "",
                afterImg: (item.thumb || "") !== (patch.thumb || "") ? (patch.thumb || "") : "",
                editDiffs: editDiffs,
                videoEmbed: patch.embedCode || "",
                videoType: "facebook"
            };
        } else if (type === "gallery") {
            const item = window.galleryItems[idx];
            if (!item) return;
            const isGalFbEdit = (heEditGallerySongSource === "fb");
            const galForm339 = (typeof window.heSong339GetForm === "function") ? window.heSong339GetForm("edit") : {};
            const parsedYt = (heEditGallerySongSource === "yt" && codeVal) ? ((typeof extractYtIdSmart === "function") ? (extractYtIdSmart(codeVal) || codeVal) : codeVal) : "";
            const parsedFb = (isGalFbEdit && codeVal) ? codeVal : "";
            const kwVal = kwVal318;
            const patch = {
                img: thumbVal || item.img,
                cap: titleVal,
                songSource: heEditGallerySongSource,
                ytId: parsedYt,
                fbEmbed: parsedFb,
                driveFileId: heEditGallerySongSource === "drive" ? (galForm339.driveFileId || "") : "",
                driveName: heEditGallerySongSource === "drive" ? (galForm339.driveName || "") : "",
                uploadName: heEditGallerySongSource === "upload" ? (galForm339.uploadName || "") : "",
                uploadData: heEditGallerySongSource === "upload" ? (galForm339.uploadData || "") : "",
                start: startVal,
                end: endVal,
                keywords: kwVal,
                contentBtn: contentBtnVal
            };
            if (typeof item._addedIdx === "number" && heLiveConfig.addedPhotos[item._addedIdx]) {
                Object.assign(heLiveConfig.addedPhotos[item._addedIdx], patch);
            } else {
                const rawKey = item._baseKey || getHePhotoKey(item);
                const key = toHeSafeKey(rawKey);
                if (!heLiveConfig.editedPhotos) heLiveConfig.editedPhotos = {};
                heLiveConfig.editedPhotos[key] = patch;
                if (rawKey !== key && heLiveConfig.editedPhotos[rawKey]) delete heLiveConfig.editedPhotos[rawKey];
            }
            const ch = [];
            const editDiffs = [];
            if ((item.cap || "") !== (patch.cap || "")) {
                ch.push(`Caption: "${item.cap || ""}" → "${patch.cap || ""}"`);
                editDiffs.push({ label: isBN ? "ক্যাপশন" : "Caption", before: item.cap || "—", after: patch.cap || "—" });
            }
            if ((item.img || "") !== (patch.img || "")) {
                ch.push("Photo URL updated");
                editDiffs.push({ label: isBN ? "ছবি" : "Photo", before: isBN ? "আগের ছবি" : "Previous photo", after: isBN ? "নতুন ছবি" : "New photo" });
            }
            if ((item.ytId || "") !== (patch.ytId || "") || Number(item.start || 0) !== Number(startVal) || Number(item.end || 0) !== Number(endVal)) {
                ch.push(`Song: ${parsedYt || "none"} (${startVal}s–${endVal}s)`);
                editDiffs.push({ label: isBN ? "গান (Song)" : "Song", before: `${item.ytId || "none"} (${item.start || 0}s–${item.end || 0}s)`, after: `${parsedYt || "none"} (${startVal}s–${endVal}s)` });
            }
            const skMeta = toHeSafeKey(item._baseKey || getHePhotoKey(item));
            const oldMetaKw = (heLiveConfig.photoMeta && heLiveConfig.photoMeta[skMeta] && heLiveConfig.photoMeta[skMeta].keywords) || "";
            const oldKw = (item.keywords !== undefined && item.keywords !== null && String(item.keywords).trim() !== "") ? String(item.keywords) : oldMetaKw;
            const kwDiff = (typeof buildHeKeywordDiff === "function") ? buildHeKeywordDiff(oldKw, kwVal) : null;
            if (oldKw.trim() !== (kwVal || "").trim()) {
                ch.push(`Keywords: ${kwDiff ? kwDiff.after.length : 0} total`);
                editDiffs.push({ label: isBN ? "কিওয়ার্ড (সম্পূর্ণ)" : "Keywords (Full)", before: oldKw || "—", after: kwVal || "—" });
            }
            logCat = "Gallery";
            logTitle = patch.cap || "Gallery Photo";
            logDetails = ch.length ? ch.join(" | ") : "Updated Gallery photo details";
            logPreviewImg = patch.img || "";
            logExtra = {
                previewImg: logPreviewImg,
                beforeImg: (item.img || "") !== (patch.img || "") ? (item.img || "") : "",
                afterImg: (item.img || "") !== (patch.img || "") ? (patch.img || "") : "",
                editDiffs: editDiffs,
                keywords: kwVal,
                keywordDiff: kwDiff
            };
        } else if (type === "bhFull") {
            const nextThumb = thumbVal || BAAHUBALI_FULL_EPISODE_THUMB;
            const nextEmbed = codeVal || BAAHUBALI_FULL_EPISODE_EMBED_CODE;
            heLiveConfig.baahubaliFullThumb = nextThumb;
            heLiveConfig.baahubaliFullEmbed = nextEmbed;
            if (!heLiveConfig.customTitles || typeof heLiveConfig.customTitles !== "object") heLiveConfig.customTitles = {};
            heLiveConfig.customTitles.bhFullKeywords = kwVal318;
            heLiveConfig.bhFullFullscreenEnabled = fsToggleVal;
            heLiveConfig.bhFullPopupEnabled = popToggleVal;
            BAAHUBALI_FULL_EPISODE_THUMB = nextThumb;
            BAAHUBALI_FULL_EPISODE_EMBED_CODE = nextEmbed;
            logCat = "Baahubali Full Episode";
            logTitle = "Baahubali 2D Full Episode";
            logDetails = "Updated Baahubali 2D Full Episode via Edit modal";
            logPreviewImg = nextThumb;
            logExtra = { previewImg: nextThumb, videoEmbed: nextEmbed, videoType: "facebook" };
        } else if (type === "rockSong") {
            const vList = getHeRockVideosList().map(x => Object.assign({}, x));
            const rIdx = (typeof idx === "number" && idx >= 0 && idx < vList.length) ? idx : 0;
            const cur = vList[rIdx] || { id: 'rock_' + Date.now() };
            const nextThumb = thumbVal || cur.thumb || ROCK_SONG_THUMB;
            const nextEmbed = codeVal || cur.embed || ROCK_SONG_EMBED_CODE;
            const nextLblEn = !isBN ? (titleVal || cur.labelEn || "Rock Song") : (cur.labelEn || titleVal || "Rock Song");
            const nextLblBn = isBN ? (titleVal || cur.labelBn || "রক সং") : (cur.labelBn || titleVal || "রক সং");
            vList[rIdx] = Object.assign({}, cur, {
                thumb: nextThumb,
                embed: nextEmbed,
                labelEn: nextLblEn,
                labelBn: nextLblBn,
                allowFs: fsToggleVal,
                allowPopup: popToggleVal,
                isNew: isNewVal,
                keywords: kwVal318
            });
            heLiveConfig.rockVideos = vList;
            if (rIdx === 0) {
                heLiveConfig.rockSongThumb = nextThumb;
                heLiveConfig.rockSongEmbed = nextEmbed;
                heLiveConfig.rockFullscreenEnabled = fsToggleVal;
                heLiveConfig.rockPopupEnabled = popToggleVal;
                heLiveConfig.rockIsNew = isNewVal;
                ROCK_SONG_THUMB = nextThumb;
                ROCK_SONG_EMBED_CODE = nextEmbed;
            }
            logCat = "Rock Song";
            logTitle = nextLblEn || "Comic Rock Song";
            logDetails = "Updated Rock Song via Edit modal";
            logPreviewImg = nextThumb;
            logExtra = { previewImg: nextThumb, videoEmbed: nextEmbed, videoType: "facebook" };
        }
        if (type !== "gallery" && kwVal318) {
            logDetails += " | Keywords: " + kwVal318;
            logExtra.keywords = kwVal318;
        }
        if (typeof logHeActivity === "function") {
            logHeActivity("Edit", logCat, logTitle, logDetails, logExtra);
        }
        applyHeLiveConfigToSite(heLiveConfig);
        populateAdminControls();
        if (typeof applyHeDynamicFilterBar === "function") applyHeDynamicFilterBar();
    if (typeof applyHeDualButtonStyle === "function") applyHeDualButtonStyle();
    if (typeof applyHeUiStylesToSite === "function") applyHeUiStylesToSite();
        refreshOpenHePreviews();
        const ok = await saveHeLiveConfig();
        showHeAdminFeedback(ok ? (isBN ? "✅ পরিবর্তন সফলভাবে সেভ হয়েছে!" : "✅ Changes saved successfully!") : getHeAdminLang().syncFail, ok);
    }, "edit");
}
function admEditShortVideo(idx) { openHeEditModal("shorts", idx); }
function admEditFullEpisode(idx) { openHeEditModal("fullEp", idx); }
function admEditBaahubaliShort(idx) { openHeEditModal("baahubali", idx); }
function admEditGalleryPhoto(idx) { openHeEditModal("gallery", idx); }
const heSelectModeState = { shorts: false, fullEp: false, baahubali: false, gallery: false };
const heSelectedIndices = { shorts: new Set(), fullEp: new Set(), baahubali: new Set(), gallery: new Set() };

function toggleHeSelectMode(type) {
    heSelectModeState[type] = !heSelectModeState[type];
    if (!heSelectModeState[type]) heSelectedIndices[type].clear();
    renderHePreviewGrid(type);
}
function toggleHeItemSelect(type, idx) {
    if (!heSelectModeState[type]) return;
    if (heSelectedIndices[type].has(idx)) heSelectedIndices[type].delete(idx);
    else heSelectedIndices[type].add(idx);
    const boxMap = { shorts: "hePreviewShorts", fullEp: "hePreviewFullEp", baahubali: "hePreviewBaahubali", gallery: "hePreviewGallery" };
    const box = document.getElementById(boxMap[type]);
    const grid = box ? box.querySelector(".he-preview-grid") : null;
    const prevScroll = grid ? grid.scrollTop : 0;
    renderHePreviewGrid(type);
    const newGrid = box ? box.querySelector(".he-preview-grid") : null;
    if (newGrid) newGrid.scrollTop = prevScroll;
}
function toggleHeSelectAll(type) {
    let total = 0;
    if (type === "shorts" && typeof originalFeedData !== "undefined") total = originalFeedData.length;
    else if (type === "fullEp" && typeof welcomeVideoData !== "undefined") total = welcomeVideoData.length;
    else if (type === "baahubali" && typeof baahubaliFbShortsList !== "undefined") total = baahubaliFbShortsList.length;
    else if (type === "gallery" && window.galleryItems) total = window.galleryItems.length;
    if (!total) return;
    heSelectModeState[type] = true;
    if (heSelectedIndices[type].size === total) {
        heSelectedIndices[type].clear();
    } else {
        for (let i = 0; i < total; i++) heSelectedIndices[type].add(i);
    }
    renderHePreviewGrid(type);
}
function heDeleteSelectedItems(type) {
    const indices = Array.from(heSelectedIndices[type] || []).sort((a, b) => b - a);
    heOrderSafeBulkIndices(type, indices);
    if (!indices.length) return;
    requestHeDeleteWithConfirm(async () => {
        const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
        const fullEpAddedToRemove = new Set();
        const fullEpIdsToRemove = new Set();
        const deletedThumbs = [];
        const deletedTitles = [];
        indices.forEach(idx => {
            if (type === "shorts") {
                const item = originalFeedData[idx];
                if (!item) return;
                if (item.thumb) deletedThumbs.push(item.thumb);
                deletedTitles.push(item.title || item.ytId || "Reels Video");
                moveItemToHeRecycleBin("shorts", item);
                if (typeof item._addedIdx === "number") heLiveConfig.addedShorts.splice(item._addedIdx, 1);
                else {
                    const key = item._baseKey || getHeShortKey(item);
                    if (!heLiveConfig.deletedShorts) heLiveConfig.deletedShorts = [];
                    if (!heLiveConfig.deletedShorts.includes(key)) heLiveConfig.deletedShorts.push(key);
                }
            } else if (type === "fullEp") {
                const item = welcomeVideoData[idx];
                if (!item) return;
                const t = (typeof getWelcomeThumb === "function") ? getWelcomeThumb(item) : (item.thumb || "");
                if (t) deletedThumbs.push(t);
                deletedTitles.push(item.title || item.id || "Full Episode");
                moveItemToHeRecycleBin("fullEp", item);
                if (typeof item._addedIdx === "number") fullEpAddedToRemove.add(item._addedIdx);
                if (item.id) fullEpIdsToRemove.add(item.id);
                if (!heLiveConfig.deletedFullEpisodes) heLiveConfig.deletedFullEpisodes = [];
                if (item.id && HE_BASE_FULL_EPS.some(v => v.id === item.id) && !heLiveConfig.deletedFullEpisodes.includes(item.id)) {
                    heLiveConfig.deletedFullEpisodes.push(item.id);
                }
            } else if (type === "baahubali") {
                const item = baahubaliFbShortsList[idx];
                if (!item) return;
                if (item.thumb) deletedThumbs.push(item.thumb);
                deletedTitles.push(item.caption || "Baahubali 2D");
                moveItemToHeRecycleBin("baahubali", item);
                if (typeof item._addedIdx === "number") heLiveConfig.addedBaahubaliShorts.splice(item._addedIdx, 1);
                else {
                    const key = item._baseKey || getHeBhKey(item);
                    if (!heLiveConfig.deletedBaahubaliShorts) heLiveConfig.deletedBaahubaliShorts = [];
                    if (!heLiveConfig.deletedBaahubaliShorts.includes(key)) heLiveConfig.deletedBaahubaliShorts.push(key);
                }
            } else if (type === "gallery") {
                const item = window.galleryItems[idx];
                if (!item) return;
                if (item.img) deletedThumbs.push(item.img);
                deletedTitles.push(item.cap || "Gallery Photo");
                moveItemToHeRecycleBin("gallery", item);
                if (typeof item._addedIdx === "number") heLiveConfig.addedPhotos.splice(item._addedIdx, 1);
                else {
                    const key = item._baseKey || getHePhotoKey(item);
                    if (!heLiveConfig.deletedPhotos) heLiveConfig.deletedPhotos = [];
                    if (!heLiveConfig.deletedPhotos.includes(key)) heLiveConfig.deletedPhotos.push(key);
                }
            }
        });
        if (type === "fullEp") {
            heLiveConfig.addedFullEpisodes = (heLiveConfig.addedFullEpisodes || []).filter((v, aIdx) => !fullEpAddedToRemove.has(aIdx) && (!v.id || !fullEpIdsToRemove.has(v.id)));
        }
        const catMap = { shorts: "Reels Video", fullEp: "Full Episodes", baahubali: "Baahubali 2D", gallery: "Gallery" };
        logHeActivity(
            "Bulk → Recycle Bin",
            catMap[type] || type,
            `${indices.length} items (${deletedTitles.slice(0, 3).join(", ")}${deletedTitles.length > 3 ? "..." : ""})`,
            "Moved to Recycle Bin",
            { previewImg: deletedThumbs[0] || "", previewImgs: deletedThumbs.slice(0, 6) }
        );
        heSelectedIndices[type].clear();
        heSelectModeState[type] = false;
        applyHeLiveConfigToSite(heLiveConfig);
        populateAdminControls();
        refreshOpenHePreviews();
        const ok = await saveHeLiveConfig();
        showHeAdminFeedback(ok ? (isBN ? `✅ ${indices.length}টি আইটেম রিসাইকেল বিনে পাঠানো হয়েছে!` : `✅ ${indices.length} items moved to Recycle Bin!`) : getHeAdminLang().syncFail, ok);
    });
}
function renderHePreviewGrid(type) {
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const boxMap = { shorts: "hePreviewShorts", fullEp: "hePreviewFullEp", baahubali: "hePreviewBaahubali", gallery: "hePreviewGallery" };
    const box = document.getElementById(boxMap[type]);
    if (!box) return;
    let items = [];
    if (type === "shorts" && typeof originalFeedData !== "undefined") {
        items = originalFeedData.map((s, idx) => ({ thumb: s.thumb, label: s.title || (s.fbEmbed ? "Facebook Short" : s.ytId), editFn: `admEditShortVideo(${idx})`, delFn: `admDeleteShortVideo(${idx})` }));
    } else if (type === "fullEp" && typeof welcomeVideoData !== "undefined") {
        items = welcomeVideoData.map((v, idx) => ({
            thumb: (typeof getWelcomeThumb === "function") ? getWelcomeThumb(v) : (v.thumb || ""),
            label: `#${idx + 1} — ${v.title ? v.title.substring(0, 20) : ((v.type === "facebook" || v.fbEmbed) ? "Facebook Video" : v.id)}`,
            editFn: `admEditFullEpisode(${idx})`,
            delFn: `admDeleteFullEpisode(${idx})`
        }));
    } else if (type === "baahubali" && typeof baahubaliFbShortsList !== "undefined") {
        items = baahubaliFbShortsList.map((b, idx) => ({ thumb: b.thumb, label: b.caption || `Part ${idx + 1}`, editFn: `admEditBaahubaliShort(${idx})`, delFn: `admDeleteBaahubaliShort(${idx})` }));
    } else if (type === "gallery" && window.galleryItems) {
        items = window.galleryItems.map((p, idx) => ({ thumb: p.img, label: p.cap || `Photo #${idx + 1}`, editFn: `admEditGalleryPhoto(${idx})`, delFn: `admDeleteGalleryPhoto(${idx})` }));
    }

    const isSelMode = !!heSelectModeState[type];
    const canDragGallery = ((type === "gallery" || type === "shorts" || type === "fullEp" || type === "baahubali") && !isSelMode && items.length > 1);
    const selSet = heSelectedIndices[type] || new Set();
    const countTxt = isBN ? `মোট ${items.length}টি আইটেম` : `Total ${items.length} items`;
    const selectBtnTxt = isSelMode ? (isBN ? "বাতিল" : "Cancel") : (isBN ? "সিলেক্ট" : "Select");
    const allSelected = items.length > 0 && selSet.size === items.length;
    const selectAllTxt = allSelected ? (isBN ? "সব বাদ দিন" : "Deselect All") : (isBN ? "সব সিলেক্ট" : "Select All");
    const editTitle = isBN ? "এডিট করুন" : "Edit";
    const delTitle = isBN ? "ট্র্যাশ ফাইল (রিসাইকেল বিনে সরান)" : "Move to Recycle Bin";
    const dragTitle = isBN ? "টেনে ধরে স্থান পরিবর্তন করুন" : "Drag to reorder";

    const cardsHtml = items.map((it, idx) => {
        const isSelected = isSelMode && selSet.has(idx);
        return `
        <div class="he-preview-item ${isSelMode ? 'selectable' : ''} ${isSelected ? 'selected' : ''}" ${canDragGallery ? `data-he-idx="${idx}"` : ""} onclick="${isSelMode ? `toggleHeItemSelect('${type}', ${idx})` : ''}">
            ${isSelMode ? `<div class="he-select-check">${isSelected ? '✓' : ''}</div>` : `
            ${canDragGallery ? `<button type="button" class="he-drag-handle" onclick="event.stopPropagation();" title="${dragTitle}" aria-label="${dragTitle}">⠿</button>` : ''}
            <button type="button" class="he-preview-edit-btn" onclick="${it.editFn}; event.stopPropagation();" title="${editTitle}">✏️</button>
            <button type="button" class="he-preview-del-btn" onclick="${it.delFn}; event.stopPropagation();" title="${delTitle}">♻️</button>
            `}
            <img src="${it.thumb}" alt="Preview" loading="lazy" draggable="false">
            <div class="he-preview-cap" title="${(it.label || "").replace(/"/g, '&quot;')}">${it.label || ""}</div>
        </div>`;
    }).join("");

    const bulkBtnHtml = (isSelMode && selSet.size > 0)
        ? `<div class="he-bulk-del-bar"><button type="button" class="he-bulk-del-btn" onclick="heDeleteSelectedItems('${type}')" title="${delTitle}">${isBN ? `♻️ সিলেক্ট করা ${selSet.size}টি রিসাইকেল বিনে সরান` : `♻️ Move Selected (${selSet.size}) to Recycle Bin`}</button></div>`
        : "";
    const prevGrid = box.querySelector(".he-preview-grid");
    const prevScroll = prevGrid ? prevGrid.scrollTop : 0;
    box.innerHTML = `<div class="he-preview-topbar"><div class="he-preview-count">${countTxt}</div>${items.length ? `<div class="he-preview-actions-right"><button type="button" class="he-select-toggle-btn ${allSelected ? 'active' : ''}" onclick="toggleHeSelectAll('${type}')" title="${selectAllTxt}">${selectAllTxt}</button><button type="button" class="he-select-toggle-btn ${isSelMode ? 'active' : ''}" onclick="toggleHeSelectMode('${type}')" title="${selectBtnTxt}">${selectBtnTxt}</button></div>` : ''}</div><div class="he-preview-grid">${cardsHtml}</div>${bulkBtnHtml}`;
    const newGrid = box.querySelector(".he-preview-grid");
    if (newGrid && prevScroll) newGrid.scrollTop = prevScroll;
    if (canDragGallery && newGrid) { newGrid.dataset.heDragType = type; bindHeGalleryDragDrop(newGrid); }
}

function bindHeGalleryDragDrop(gridEl) {
    if (!gridEl || gridEl.dataset.heDragBound === "1") return;
    gridEl.dataset.heDragBound = "1";

    let dragState = null;

    function cleanupDrag() {
        if (!dragState) return;
        if (dragState.ghost && dragState.ghost.parentNode) dragState.ghost.parentNode.removeChild(dragState.ghost);
        if (dragState.sourceCard) dragState.sourceCard.classList.remove("is-dragging");
        if (dragState.overCard) dragState.overCard.classList.remove("drag-over");
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
        window.removeEventListener("pointercancel", onPointerUp);
        dragState = null;
    }

    function startVisualDrag(e) {
        const rect = dragState.sourceCard.getBoundingClientRect();
        const ghost = dragState.sourceCard.cloneNode(true);
        ghost.className = "he-preview-item he-drag-ghost";
        ghost.style.width = rect.width + "px";
        ghost.style.height = rect.height + "px";
        ghost.style.left = rect.left + "px";
        ghost.style.top = rect.top + "px";
        document.body.appendChild(ghost);
        dragState.ghost = ghost;
        dragState.offsetX = e.clientX - rect.left;
        dragState.offsetY = e.clientY - rect.top;
        dragState.sourceCard.classList.add("is-dragging");
        dragState.active = true;
    }

    function onPointerMove(e) {
        if (!dragState || e.pointerId !== dragState.pointerId) return;
        const dx = e.clientX - dragState.startX;
        const dy = e.clientY - dragState.startY;
        if (!dragState.active) {
            if (Math.hypot(dx, dy) < 6) return;
            startVisualDrag(e);
        }
        e.preventDefault();
        if (dragState.ghost) {
            dragState.ghost.style.left = (e.clientX - dragState.offsetX) + "px";
            dragState.ghost.style.top = (e.clientY - dragState.offsetY) + "px";
        }

        const gridRect = gridEl.getBoundingClientRect();
        if (e.clientY < gridRect.top + 36) gridEl.scrollTop -= 10;
        else if (e.clientY > gridRect.bottom - 36) gridEl.scrollTop += 10;

        const elUnder = document.elementFromPoint(e.clientX, e.clientY);
        const targetCard = elUnder ? elUnder.closest(".he-preview-item[data-he-idx]") : null;
        if (dragState.overCard && dragState.overCard !== targetCard) {
            dragState.overCard.classList.remove("drag-over");
            dragState.overCard = null;
        }
        if (targetCard && targetCard !== dragState.sourceCard && gridEl.contains(targetCard)) {
            targetCard.classList.add("drag-over");
            dragState.overCard = targetCard;
            dragState.toIdx = parseInt(targetCard.getAttribute("data-he-idx"), 10);
        } else if (!targetCard || targetCard === dragState.sourceCard) {
            dragState.toIdx = null;
        }
    }

    function onPointerUp(e) {
        if (!dragState || e.pointerId !== dragState.pointerId) return;
        const fromIdx = dragState.fromIdx;
        const toIdx = dragState.toIdx;
        const wasActive = dragState.active;
        cleanupDrag();
        if (wasActive && Number.isInteger(fromIdx) && Number.isInteger(toIdx) && fromIdx !== toIdx) {
            if (gridEl.dataset.heDragType && gridEl.dataset.heDragType !== "gallery") reorderHePreviewItems(gridEl.dataset.heDragType, fromIdx, toIdx);
            else reorderHeGalleryPhotos(fromIdx, toIdx);
        }
    }

    gridEl.addEventListener("pointerdown", (e) => {
        if (e.button !== 0 && e.pointerType === "mouse") return;
        if (e.target.closest(".he-preview-edit-btn, .he-preview-del-btn")) return;

        const handle = e.target.closest(".he-drag-handle");
        const card = e.target.closest(".he-preview-item[data-he-idx]");
        if (!card) return;
        if (!handle && e.pointerType !== "mouse") return;

        if (handle) e.preventDefault();
        const fromIdx = parseInt(card.getAttribute("data-he-idx"), 10);
        if (!Number.isInteger(fromIdx)) return;

        cleanupDrag();
        dragState = {
            pointerId: e.pointerId,
            sourceCard: card,
            fromIdx: fromIdx,
            toIdx: null,
            startX: e.clientX,
            startY: e.clientY,
            offsetX: 0,
            offsetY: 0,
            ghost: null,
            overCard: null,
            active: false
        };
        window.addEventListener("pointermove", onPointerMove, { passive: false });
        window.addEventListener("pointerup", onPointerUp);
        window.addEventListener("pointercancel", onPointerUp);
    });
}

function reorderHeGalleryPhotos(fromIdx, toIdx) {
    if (!window.galleryItems || fromIdx === toIdx) return;
    if (fromIdx < 0 || fromIdx >= window.galleryItems.length || toIdx < 0 || toIdx >= window.galleryItems.length) return;
    const [moved] = window.galleryItems.splice(fromIdx, 1);
    window.galleryItems.splice(toIdx, 0, moved);
    heLiveConfig.galleryOrder = window.galleryItems.map(p => toHeSafeKey(p._baseKey || getHePhotoKey(p)));
    logHeActivity("Reorder", "Gallery", `${moved.cap || "Photo"} (#${fromIdx + 1} → #${toIdx + 1})`, {
        type: "photo",
        thumb: moved.img || "",
        title: moved.cap || "Gallery Photo"
    });
    applyHeLiveConfigToSite(heLiveConfig);
    refreshOpenHePreviews();
    saveHeLiveConfig();
    
}
// ===== v3.1 MOVE: saved order for Reels / Full Episode / Baahubali 2D lists + Rock Song drag (admin only) =====
// Visitors: heApplySavedOrder() returns the list untouched when no order is saved (one Array.isArray check).
function heOrderHash(str) {
    const s = String(str || "");
    let h1 = 5381, h2 = 52711;
    for (let i = 0; i < s.length; i++) {
        const c = s.charCodeAt(i);
        h1 = Math.imul(h1, 33) ^ c;
        h2 = Math.imul(h2, 31) + c | 0;
    }
    return "o" + (h1 >>> 0).toString(36) + "_" + (h2 >>> 0).toString(36);
}
function heShortOrderKey(it) { return heOrderHash(it._baseKey || getHeShortKey(it)); }
function heFullEpOrderKey(it) { return heOrderHash(it.id || ""); }
function heBhOrderKey(it) { return heOrderHash(it._baseKey || getHeBhKey(it)); }
// Items named in the saved order swap places among themselves; items the order does not know (added later) keep today's natural slot.
function heApplySavedOrder(list, order, keyFn) {
    if (!Array.isArray(order) || !order.length || !Array.isArray(list) || list.length < 2) return list;
    const rank = new Map();
    order.forEach((k, i) => { if (typeof k === "string" && !rank.has(k)) rank.set(k, i); });
    const slots = [];
    const known = [];
    list.forEach((it, i) => {
        const r = rank.get(keyFn(it));
        if (r !== undefined) { slots.push(i); known.push({ it: it, r: r, i: i }); }
    });
    if (known.length < 2) return list;
    known.sort((a, b) => (a.r - b.r) || (a.i - b.i));
    const out = list.slice();
    slots.forEach((s, j) => { out[s] = known[j].it; });
    return out;
}
function heOrderRekey(orderKey, oldKey, newKey) {
    const arr = heLiveConfig && heLiveConfig[orderKey];
    if (!Array.isArray(arr) || oldKey === newKey) return;
    const i = arr.indexOf(oldKey);
    if (i >= 0) arr[i] = newKey;
}
// Bulk delete removes "added" entries by their stored index; after a reorder that index no longer follows the list order,
// so make sure added entries are always removed highest index first.
function heOrderSafeBulkIndices(type, indices) {
    const list = type === "shorts" ? (typeof originalFeedData !== "undefined" ? originalFeedData : null)
        : (type === "baahubali" ? (typeof baahubaliFbShortsList !== "undefined" ? baahubaliFbShortsList : null) : null);
    if (!list) return;
    const pos = [];
    indices.forEach((idx, p) => { const it = list[idx]; if (it && typeof it._addedIdx === "number") pos.push(p); });
    if (pos.length < 2) return;
    const sorted = pos.map(p => indices[p]).sort((a, b) => list[b]._addedIdx - list[a]._addedIdx);
    pos.forEach((p, j) => { indices[p] = sorted[j]; });
}
function reorderHePreviewItems(type, fromIdx, toIdx) {
    const defs = {
        shorts: { list: (typeof originalFeedData !== "undefined") ? originalFeedData : null, key: "shortsOrder", keyFn: heShortOrderKey, cat: "Reels Video" },
        fullEp: { list: (typeof welcomeVideoData !== "undefined") ? welcomeVideoData : null, key: "fullEpOrder", keyFn: heFullEpOrderKey, cat: "Full Episodes" },
        baahubali: { list: (typeof baahubaliFbShortsList !== "undefined") ? baahubaliFbShortsList : null, key: "baahubaliOrder", keyFn: heBhOrderKey, cat: "Baahubali 2D" }
    };
    const d = defs[type];
    if (!d || !d.list || fromIdx === toIdx) return;
    const list = d.list;
    if (fromIdx < 0 || fromIdx >= list.length || toIdx < 0 || toIdx >= list.length) return;
    const [moved] = list.splice(fromIdx, 1);
    list.splice(toIdx, 0, moved);
    heLiveConfig[d.key] = list.map(d.keyFn);
    const thumb = (type === "fullEp" && typeof getWelcomeThumb === "function") ? getWelcomeThumb(moved) : (moved.thumb || "");
    const embed = moved.fbEmbed || moved.embedCode || "";
    const ytId = type === "shorts" ? (moved.ytId || "") : ((type === "fullEp" && !embed && moved.type !== "facebook") ? (moved.id || "") : "");
    logHeActivity("Reorder", d.cat, moved.title || moved.caption || moved.ytId || moved.id || d.cat, `Position #${fromIdx + 1} → #${toIdx + 1}`, {
        previewImg: thumb || "",
        videoEmbed: embed,
        videoType: embed ? "facebook" : (ytId ? "youtube" : ""),
        videoId: ytId
    });
    applyHeLiveConfigToSite(heLiveConfig);
    refreshOpenHePreviews();
    saveHeLiveConfig();
    
}
function reorderHeRockVideos(fromIdx, toIdx) {
    const vList = getHeRockVideosList().map(x => Object.assign({}, x));
    if (fromIdx === toIdx || fromIdx < 0 || fromIdx >= vList.length || toIdx < 0 || toIdx >= vList.length) return;
    const [moved] = vList.splice(fromIdx, 1);
    vList.splice(toIdx, 0, moved);
    heLiveConfig.rockVideos = vList;
    if (vList[0]) {
        heLiveConfig.rockSongEmbed = vList[0].embed || "";
        heLiveConfig.rockSongThumb = vList[0].thumb || "";
        heLiveConfig.rockFullscreenEnabled = Boolean(vList[0].allowFs);
        heLiveConfig.rockPopupEnabled = Boolean(vList[0].allowPopup);
        heLiveConfig.rockIsNew = Boolean(vList[0].isNew);
        ROCK_SONG_EMBED_CODE = heLiveConfig.rockSongEmbed;
        ROCK_SONG_THUMB = heLiveConfig.rockSongThumb;
    }
    logHeActivity("Reorder", "Rock Song", (moved && (moved.labelEn || moved.labelBn)) || "Rock Song", `Position #${fromIdx + 1} → #${toIdx + 1}`, {
        previewImg: (moved && moved.thumb) || "",
        videoEmbed: (moved && moved.embed) || "",
        videoType: (moved && moved.embed) ? "facebook" : ""
    });
    applyHeLiveConfigToSite(heLiveConfig);
    refreshOpenHePreviews();
    saveHeLiveConfig();
    
}
// Same pointer-drag behaviour as bindHeGalleryDragDrop (ghost, drag-over, auto-scroll, mouse from the card, touch from the handle only), for the Rock Song cards.
function bindHeRockMoveDrag() {
    const listEl = document.getElementById("heRockPreviewList");
    if (!listEl || listEl.dataset.heRockDragBound === "1") return;
    listEl.dataset.heRockDragBound = "1";
    let dragState = null;
    function cleanupDrag() {
        if (!dragState) return;
        if (dragState.ghost && dragState.ghost.parentNode) dragState.ghost.parentNode.removeChild(dragState.ghost);
        if (dragState.sourceCard) dragState.sourceCard.classList.remove("is-dragging");
        if (dragState.overCard) dragState.overCard.classList.remove("drag-over");
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
        window.removeEventListener("pointercancel", onPointerUp);
        dragState = null;
    }
    function findScroller(el) {
        let p = el.parentElement;
        while (p && p !== document.body) {
            const oy = getComputedStyle(p).overflowY;
            if ((oy === "auto" || oy === "scroll") && p.scrollHeight > p.clientHeight + 1) return p;
            p = p.parentElement;
        }
        return null;
    }
    function startVisualDrag(e) {
        const rect = dragState.sourceCard.getBoundingClientRect();
        const ghost = dragState.sourceCard.cloneNode(true);
        ghost.className = "he-rock-admin-card he-drag-ghost";
        ghost.style.width = rect.width + "px";
        ghost.style.height = rect.height + "px";
        ghost.style.left = rect.left + "px";
        ghost.style.top = rect.top + "px";
        ghost.style.margin = "0";
        document.body.appendChild(ghost);
        dragState.ghost = ghost;
        dragState.offsetX = e.clientX - rect.left;
        dragState.offsetY = e.clientY - rect.top;
        dragState.sourceCard.classList.add("is-dragging");
        dragState.scroller = findScroller(listEl);
        dragState.active = true;
    }
    function onPointerMove(e) {
        if (!dragState || e.pointerId !== dragState.pointerId) return;
        const dx = e.clientX - dragState.startX;
        const dy = e.clientY - dragState.startY;
        if (!dragState.active) {
            if (Math.hypot(dx, dy) < 6) return;
            startVisualDrag(e);
        }
        e.preventDefault();
        if (dragState.ghost) {
            dragState.ghost.style.left = (e.clientX - dragState.offsetX) + "px";
            dragState.ghost.style.top = (e.clientY - dragState.offsetY) + "px";
        }
        if (dragState.scroller) {
            const sr = dragState.scroller.getBoundingClientRect();
            if (e.clientY < sr.top + 36) dragState.scroller.scrollTop -= 10;
            else if (e.clientY > sr.bottom - 36) dragState.scroller.scrollTop += 10;
        }
        const elUnder = document.elementFromPoint(e.clientX, e.clientY);
        const targetCard = elUnder ? elUnder.closest(".he-rock-admin-card[data-rock-idx]") : null;
        if (dragState.overCard && dragState.overCard !== targetCard) {
            dragState.overCard.classList.remove("drag-over");
            dragState.overCard = null;
        }
        if (targetCard && targetCard !== dragState.sourceCard && listEl.contains(targetCard)) {
            targetCard.classList.add("drag-over");
            dragState.overCard = targetCard;
            dragState.toIdx = parseInt(targetCard.getAttribute("data-rock-idx"), 10);
        } else if (!targetCard || targetCard === dragState.sourceCard) {
            dragState.toIdx = null;
        }
    }
    function onPointerUp(e) {
        if (!dragState || e.pointerId !== dragState.pointerId) return;
        const fromIdx = dragState.fromIdx;
        const toIdx = dragState.toIdx;
        const wasActive = dragState.active;
        cleanupDrag();
        if (wasActive && Number.isInteger(fromIdx) && Number.isInteger(toIdx) && fromIdx !== toIdx) {
            reorderHeRockVideos(fromIdx, toIdx);
        }
    }
    listEl.addEventListener("dragstart", (e) => { e.preventDefault(); });
    listEl.addEventListener("pointerdown", (e) => {
        if (e.button !== 0 && e.pointerType === "mouse") return;
        if (e.target.closest(".he-icon-action-btn, .he-mini-btn")) return;
        const handle = e.target.closest(".he-drag-handle");
        const card = e.target.closest(".he-rock-admin-card[data-rock-idx]");
        if (!card || !handle && e.pointerType !== "mouse") return;
        if (listEl.querySelectorAll(".he-rock-admin-card[data-rock-idx]").length < 2) return;
        if (handle) e.preventDefault();
        const fromIdx = parseInt(card.getAttribute("data-rock-idx"), 10);
        if (!Number.isInteger(fromIdx)) return;
        cleanupDrag();
        dragState = { pointerId: e.pointerId, sourceCard: card, fromIdx: fromIdx, toIdx: null, startX: e.clientX, startY: e.clientY, offsetX: 0, offsetY: 0, ghost: null, overCard: null, scroller: null, active: false };
        window.addEventListener("pointermove", onPointerMove, { passive: false });
        window.addEventListener("pointerup", onPointerUp);
        window.addEventListener("pointercancel", onPointerUp);
    });
}
function refreshOpenHePreviews() {
    if (document.getElementById("hePreviewShorts")?.classList.contains("open")) renderHePreviewGrid("shorts");
    if (document.getElementById("hePreviewFullEp")?.classList.contains("open")) renderHePreviewGrid("fullEp");
    if (document.getElementById("hePreviewBaahubali")?.classList.contains("open")) renderHePreviewGrid("baahubali");
    if (document.getElementById("hePreviewGallery")?.classList.contains("open")) renderHePreviewGrid("gallery");
}
function admDeleteShortVideo(idx) {
    const item = originalFeedData[idx];
    if (!item) return;
    requestHeDeleteWithConfirm(async () => {
        const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
        moveItemToHeRecycleBin("shorts", item);
        if (typeof item._addedIdx === "number") {
            heLiveConfig.addedShorts.splice(item._addedIdx, 1);
        } else {
            const key = item._baseKey || getHeShortKey(item);
            if (!heLiveConfig.deletedShorts) heLiveConfig.deletedShorts = [];
            if (!heLiveConfig.deletedShorts.includes(key)) heLiveConfig.deletedShorts.push(key);
        }
        logHeActivity("Moved to Recycle Bin", "Reels Video", item.title || item.ytId || "Reels Video", "Moved to Recycle Bin", {
            previewImg: item.thumb || "",
            videoEmbed: item.fbEmbed || "",
            videoType: item.fbEmbed ? "facebook" : (item.ytId ? "youtube" : ""),
            videoId: item.ytId || ""
        });
        applyHeLiveConfigToSite(heLiveConfig);
        populateAdminControls();
        refreshOpenHePreviews();
        const ok = await saveHeLiveConfig();
        showHeAdminFeedback(ok ? (isBN ? "✅ Reels ভিডিও রিসাইকেল বিনে পাঠানো হয়েছে!" : "✅ Reels video moved to Recycle Bin!") : getHeAdminLang().syncFail, ok);
    });
}
function admDeleteFullEpisode(idx) {
    const item = welcomeVideoData[idx];
    if (!item) return;
    requestHeDeleteWithConfirm(async () => {
        const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
        moveItemToHeRecycleBin("fullEp", item);
        if (typeof item._addedIdx === "number" && Array.isArray(heLiveConfig.addedFullEpisodes)) {
            heLiveConfig.addedFullEpisodes.splice(item._addedIdx, 1);
        }
        if (item.id) {
            heLiveConfig.addedFullEpisodes = (heLiveConfig.addedFullEpisodes || []).filter(v => v.id !== item.id);
        }
        if (!heLiveConfig.deletedFullEpisodes) heLiveConfig.deletedFullEpisodes = [];
        if (item.id && HE_BASE_FULL_EPS.some(v => v.id === item.id) && !heLiveConfig.deletedFullEpisodes.includes(item.id)) {
            heLiveConfig.deletedFullEpisodes.push(item.id);
        }
        const epThumb = (typeof getWelcomeThumb === "function") ? getWelcomeThumb(item) : (item.thumb || "");
        logHeActivity("Moved to Recycle Bin", "Full Episodes", item.title || item.id || "Full Episode", "Moved to Recycle Bin", {
            previewImg: epThumb,
            videoEmbed: item.fbEmbed || "",
            videoType: item.fbEmbed ? "facebook" : (item.type || ""),
            videoId: (item.type !== "facebook" ? (item.id || "") : "")
        });
        applyHeLiveConfigToSite(heLiveConfig);
        populateAdminControls();
        refreshOpenHePreviews();
        const ok = await saveHeLiveConfig();
        showHeAdminFeedback(ok ? (isBN ? "✅ ফুল এপিসোড রিসাইকেল বিনে পাঠানো হয়েছে!" : "✅ Full Episode moved to Recycle Bin!") : getHeAdminLang().syncFail, ok);
    });
}

function admDeleteBaahubaliShort(idx) {
    const item = baahubaliFbShortsList[idx];
    if (!item) return;
    requestHeDeleteWithConfirm(async () => {
        const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
        moveItemToHeRecycleBin("baahubali", item);
        if (typeof item._addedIdx === "number") {
            heLiveConfig.addedBaahubaliShorts.splice(item._addedIdx, 1);
        } else {
            const key = item._baseKey || getHeBhKey(item);
            if (!heLiveConfig.deletedBaahubaliShorts) heLiveConfig.deletedBaahubaliShorts = [];
            if (!heLiveConfig.deletedBaahubaliShorts.includes(key)) heLiveConfig.deletedBaahubaliShorts.push(key);
        }
        logHeActivity("Moved to Recycle Bin", "Baahubali 2D", item.caption || "Baahubali 2D", "Moved to Recycle Bin", {
            previewImg: item.thumb || "",
            videoEmbed: item.embedCode || "",
            videoType: item.embedCode ? "facebook" : ""
        });
        applyHeLiveConfigToSite(heLiveConfig);
        refreshOpenHePreviews();
        const ok = await saveHeLiveConfig();
        showHeAdminFeedback(ok ? (isBN ? "✅ বাহুবলী 2D রিসাইকেল বিনে পাঠানো হয়েছে!" : "✅ Baahubali 2D moved to Recycle Bin!") : getHeAdminLang().syncFail, ok);
    });
}
function admDeleteBaahubaliFullEp() {
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const currentEmbed = (heLiveConfig && typeof heLiveConfig.baahubaliFullEmbed === "string" && heLiveConfig.baahubaliFullEmbed.trim())
        ? heLiveConfig.baahubaliFullEmbed.trim()
        : (typeof BAAHUBALI_FULL_EPISODE_EMBED_CODE === "string" ? BAAHUBALI_FULL_EPISODE_EMBED_CODE.trim() : "");
    if (!currentEmbed) {
        showHeAdminFeedback(isBN ? "ℹ️ রিসাইকেল বিনে সরানোর মতো কোনো বাহুবলী ফুল এপিসোড নেই।" : "ℹ️ No Baahubali Full Episode is set to move to Recycle Bin.", false);
        return;
    }
    requestHeDeleteWithConfirm(async () => {
        const currentThumb = (heLiveConfig && typeof heLiveConfig.baahubaliFullThumb === "string") ? heLiveConfig.baahubaliFullThumb.trim() : "";
        moveItemToHeRecycleBin("baahubaliFull", {
            title: "Baahubali 2D Full Episode",
            embedCode: currentEmbed,
            thumb: currentThumb
        });
        heLiveConfig.baahubaliFullEmbed = "";
        heLiveConfig.baahubaliFullThumb = "";
        const ta = document.getElementById("admBhFullEmbed");
        if (ta) ta.value = "";
        const th = document.getElementById("admBhFullThumb");
        if (th) th.value = "";
        if (typeof logHeActivity === "function") {
            logHeActivity("Moved to Recycle Bin", "Baahubali 2D Full Episode", "Baahubali 2D Full Episode", "Moved to Recycle Bin", {
                videoEmbed: currentEmbed,
                videoType: "facebook"
            });
        }
        applyHeLiveConfigToSite(heLiveConfig);
        const ok = await saveHeLiveConfig();
        showHeAdminFeedback(ok ? (isBN ? "✅ বাহুবলী ফুল এপিসোড রিসাইকেল বিনে পাঠানো হয়েছে!" : "✅ Baahubali Full Episode moved to Recycle Bin!") : getHeAdminLang().syncFail, ok);
    });
}
function admDeleteGalleryPhoto(idx) {
    const item = window.galleryItems[idx];
    if (!item) return;
    requestHeDeleteWithConfirm(async () => {
        const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
        moveItemToHeRecycleBin("gallery", item);
        if (typeof item._addedIdx === "number") {
            heLiveConfig.addedPhotos.splice(item._addedIdx, 1);
        } else {
            const key = item._baseKey || getHePhotoKey(item);
            if (!heLiveConfig.deletedPhotos) heLiveConfig.deletedPhotos = [];
            if (!heLiveConfig.deletedPhotos.includes(key)) heLiveConfig.deletedPhotos.push(key);
        }
        logHeActivity("Moved to Recycle Bin", "Gallery", item.cap || "Gallery Photo", "Moved to Recycle Bin", {
            previewImg: item.img || "",
            keywords: item.keywords || ""
        });
        applyHeLiveConfigToSite(heLiveConfig);
        refreshOpenHePreviews();
        const ok = await saveHeLiveConfig();
        showHeAdminFeedback(ok ? (isBN ? "✅ গ্যালারির ছবি রিসাইকেল বিনে পাঠানো হয়েছে!" : "✅ Gallery photo moved to Recycle Bin!") : getHeAdminLang().syncFail, ok);
    });
}
// ===== ট্যাবের ছোট লোগো (favicon): সাইটের লোগোতে ছবির যে অংশটা দেখা যায়, ট্যাবেও হুবহু সেই অংশ =====
// সেটিংটা shared config (logoUrl + logoCrop) থেকে আসে, তাই অ্যাডমিন এক ডিভাইসে লোগো বদলালে
// live sync-এ খোলা থাকা অন্য ডিভাইসেও, আর নতুন দর্শকের কাছেও, ট্যাবের লোগো নিজে নিজে বদলে যাবে।
let heTabIconWantedKey = "";
let heTabIconDoneKey = "";
let heTabIconBuildingKey = "";
function heTabIconKey(url, lc) { return url + "|" + lc.zoom + "|" + lc.x + "|" + lc.y; }
function setHeTabIconHref(href) {
    document.querySelectorAll('link[rel="icon"], link[rel="apple-touch-icon"]').forEach(link => {
        if (link.getAttribute("href") !== href) link.href = href;
        if (href.startsWith("data:image/png")) link.setAttribute("type", "image/png");
        else link.removeAttribute("type");
    });
}
function updateHeTabIcon(url, lc) {
    try {
        if (!url || !lc) return;
        const key = heTabIconKey(url, lc);
        heTabIconWantedKey = key;
        if (key === heTabIconDoneKey) return;
        try {
            const cached = JSON.parse(localStorage.getItem("he_tab_icon_v1") || "null");
            if (cached && cached.k === key && typeof cached.href === "string" && cached.href) {
                heTabIconDoneKey = key;
                setHeTabIconHref(cached.href);
                return;
            }
        } catch (e) {}
        const build = () => {
            if (heTabIconWantedKey !== key || heTabIconDoneKey === key || heTabIconBuildingKey === key) return;
            heTabIconBuildingKey = key;
            const finish = (href) => {
                if (heTabIconBuildingKey === key) heTabIconBuildingKey = "";
                if (heTabIconWantedKey !== key) return;
                heTabIconDoneKey = key;
                setHeTabIconHref(href);
                try { localStorage.setItem("he_tab_icon_v1", JSON.stringify({ k: key, href: href })); } catch (e) {}
            };
            const img = new Image();
            img.crossOrigin = "anonymous";
            img.decoding = "async";
            img.onload = () => {
                try {
                    if (!img.naturalWidth || !img.naturalHeight) throw new Error("no size");
                    const N = 128;
                    const cv = document.createElement("canvas");
                    cv.width = N; cv.height = N;
                    const ctx = cv.getContext("2d");
                    const r = N * 0.2; // সাইটের লোগোর গোল কোণ (60px বাক্সে 12px radius)
                    ctx.beginPath();
                    ctx.moveTo(r, 0);
                    ctx.lineTo(N - r, 0); ctx.arcTo(N, 0, N, r, r);
                    ctx.lineTo(N, N - r); ctx.arcTo(N, N, N - r, N, r);
                    ctx.lineTo(r, N); ctx.arcTo(0, N, 0, N - r, r);
                    ctx.lineTo(0, r); ctx.arcTo(0, 0, r, 0, r);
                    ctx.closePath(); ctx.clip();
                    // লোগোর img-এর হিসাব হুবহু: object-fit:cover + object-position:x% y%,
                    // তার উপর transform-origin:x% y% থেকে scale(zoom)
                    const px = lc.x / 100, py = lc.y / 100;
                    const k = Math.max(N / img.naturalWidth, N / img.naturalHeight);
                    const dw = img.naturalWidth * k, dh = img.naturalHeight * k;
                    ctx.translate(px * N, py * N);
                    ctx.scale(lc.zoom, lc.zoom);
                    ctx.translate(-px * N, -py * N);
                    ctx.drawImage(img, (N - dw) * px, (N - dh) * py, dw, dh);
                    finish(cv.toDataURL("image/png"));
                } catch (e) { finish(url); }
            };
            // ছবির হোস্ট canvas-এ পড়তে না দিলে (CORS নেই) পুরো ছবিটাই ট্যাবে যাবে, আগের মতো
            img.onerror = () => finish(url);
            img.src = url;
        };
        // পেজ খোলার কাজে বাধা নয়: ফাঁকা সময়ে একবারই তৈরি হয়, তারপর cache থেকে আসে
        if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(build, { timeout: 3000 });
        else setTimeout(build, 800);
    } catch (e) {}
}
function applyHeLiveConfigToSite(cfg) {
    if (!cfg) return;
    if (cfg.logoUrl) {
        document.querySelectorAll(".custom-logo-placeholder img").forEach(img => {
            if (img.getAttribute("src") !== cfg.logoUrl) img.src = cfg.logoUrl;
        });
    }
    const lc = (typeof normalizeHeLogoCrop === "function") ? normalizeHeLogoCrop(cfg.logoCrop) : { zoom: 1.5, x: 50, y: 50 };
    document.querySelectorAll(".custom-logo-placeholder img").forEach(img => {
        img.style.objectPosition = `${lc.x}% ${lc.y}%`;
        img.style.transformOrigin = `${lc.x}% ${lc.y}%`;
        img.style.transform = `scale(${lc.zoom})`;
    });
    // ট্যাবের ছোট লোগো: দেখানো লোগো আর একই নির্বাচিত অংশ (logoCrop) অনুযায়ী
    const shownLogoImg = document.querySelector(".header-wrapper:not(.he-modal-brand-header) .custom-logo-placeholder img");
    updateHeTabIcon(cfg.logoUrl || (shownLogoImg ? shownLogoImg.src : ""), lc);
    if (cfg.siteNameLine1 || cfg.siteNameLine2) {
        const l1 = cfg.siteNameLine1 || "HONEY";
        const l2 = cfg.siteNameLine2 || "ENTERTAINMENT";
        document.querySelectorAll(".header-wrapper h1").forEach(h => { h.innerHTML = `${l1}<br>${l2}`; });
    }
   applyHeActiveWallpaper();
if (typeof originalFeedData !== "undefined") {
        const delShorts = new Set(cfg.deletedShorts || []);
        const edShorts = (cfg.editedShorts && typeof cfg.editedShorts === "object") ? cfg.editedShorts : {};
        const rebuiltShorts = HE_BASE_SHORTS.filter(s => !delShorts.has(getHeShortKey(s))).map(s => {
            const k = getHeShortKey(s);
            const obj = Object.assign({}, s, { _baseKey: k });
          const sk = toHeSafeKey(k); if (edShorts[sk]) Object.assign(obj, edShorts[sk]); else if (edShorts[k]) Object.assign(obj, edShorts[k]);
            return obj;
        });
        if (Array.isArray(cfg.addedShorts)) {
            cfg.addedShorts.forEach((s, aIdx) => {
                if (!delShorts.has(getHeShortKey(s)) && !rebuiltShorts.some(x => getHeShortKey(x) === getHeShortKey(s))) {
                    const pos = Math.max(0, Math.min(rebuiltShorts.length, Number(s.pos) || 0));
                    rebuiltShorts.splice(pos, 0, { thumb: s.thumb, title: s.title, fbEmbed: s.fbEmbed || "", ytId: s.ytId || "", isNew: !!s.isNew, keywords: s.keywords || "", _addedIdx: aIdx });
                }
            });
        }
        originalFeedData.length = 0;
        originalFeedData.push(...heApplySavedOrder(rebuiltShorts, cfg.shortsOrder, heShortOrderKey));
        if (typeof videoFeedData !== "undefined") {
            videoFeedData.length = 0;
            videoFeedData.push(...originalFeedData, ...originalFeedData, ...originalFeedData);
        }
        if (typeof renderVideoFeed === "function") renderVideoFeed();
    }

    if (typeof welcomeVideoData !== "undefined") {
        const delFull = new Set(cfg.deletedFullEpisodes || []);
        const edFull = (cfg.editedFullEpisodes && typeof cfg.editedFullEpisodes === "object") ? cfg.editedFullEpisodes : {};
        const rebuiltFull = HE_BASE_FULL_EPS.filter(v => !delFull.has(v.id)).map(v => {
            const obj = Object.assign({}, v);
            if (edFull[v.id]) Object.assign(obj, edFull[v.id]);
            return obj;
        });
        if (Array.isArray(cfg.addedFullEpisodes)) {
            for (let i = cfg.addedFullEpisodes.length - 1; i >= 0; i--) {
                const ep = cfg.addedFullEpisodes[i];
                if (!delFull.has(ep.id) && !rebuiltFull.some(x => x.id === ep.id)) {
                    rebuiltFull.unshift({
                        type: ep.fbEmbed ? "facebook" : (ep.type || "youtube"),
                        id: ep.id,
                        fbEmbed: ep.fbEmbed || "",
                        thumb: ep.thumb || "",
                        title: ep.title || "",
                        keywords: ep.keywords || "",
                        isNew: !!ep.isNew,
                        _addedIdx: i
                    });
                }
            }
        }
        if (cfg.fullEpNewOverrides) {
            rebuiltFull.forEach(v => {
                if (Object.prototype.hasOwnProperty.call(cfg.fullEpNewOverrides, v.id)) {
                    v.isNew = !!cfg.fullEpNewOverrides[v.id];
                }
            });
        }
        welcomeVideoData.length = 0;
        welcomeVideoData.push(...heApplySavedOrder(rebuiltFull, cfg.fullEpOrder, heFullEpOrderKey));
        if (typeof renderWelcomeVideoGrid === "function") renderWelcomeVideoGrid();
    }

    if (typeof baahubaliFbShortsList !== "undefined") {
        const delBh = new Set(cfg.deletedBaahubaliShorts || []);
        const edBh = (cfg.editedBaahubaliShorts && typeof cfg.editedBaahubaliShorts === "object") ? cfg.editedBaahubaliShorts : {};
        const rebuiltBh = HE_BASE_BH_SHORTS.filter(b => !delBh.has(getHeBhKey(b))).map(b => {
            const k = getHeBhKey(b);
            const obj = Object.assign({}, b, { _baseKey: k });
         const sk = toHeSafeKey(k); if (edBh[sk]) Object.assign(obj, edBh[sk]); else if (edBh[k]) Object.assign(obj, edBh[k]);
            return obj;
        });
        if (Array.isArray(cfg.addedBaahubaliShorts)) {
            cfg.addedBaahubaliShorts.forEach((b, aIdx) => {
                if (!delBh.has(getHeBhKey(b)) && !rebuiltBh.some(x => getHeBhKey(x) === getHeBhKey(b))) {
                    rebuiltBh.push({ embedCode: b.embedCode, thumb: b.thumb, caption: b.caption, keywords: b.keywords || "", _addedIdx: aIdx });
                }
            });
        }
        baahubaliFbShortsList.length = 0;
        baahubaliFbShortsList.push(...heApplySavedOrder(rebuiltBh, cfg.baahubaliOrder, heBhOrderKey));
        if (typeof renderDynamicBaahubaliShortsStack === "function") renderDynamicBaahubaliShortsStack();
    }
    if (typeof cfg.baahubaliFullThumb === "string") {
        BAAHUBALI_FULL_EPISODE_THUMB = cfg.baahubaliFullThumb;
        const bhThumbEl = document.getElementById("admBhFullThumb");
        if (bhThumbEl) bhThumbEl.value = cfg.baahubaliFullThumb;
    }
    if (typeof cfg.baahubaliFullEmbed === "string") {
        BAAHUBALI_FULL_EPISODE_EMBED_CODE = cfg.baahubaliFullEmbed;
        const bhEmbEl = document.getElementById("admBhFullEmbed");
        if (bhEmbEl) bhEmbEl.value = cfg.baahubaliFullEmbed;
    }
    const bhFsEl = document.getElementById("admBhFullFsToggle");
    if (bhFsEl) bhFsEl.checked = cfg.bhFullFullscreenEnabled !== false;
    const bhPopEl = document.getElementById("admBhFullPopupToggle");
    if (bhPopEl) bhPopEl.checked = cfg.bhFullPopupEnabled !== false;
    const ct = (cfg.customTitles && typeof cfg.customTitles === "object") ? cfg.customTitles : {};
    const setCtVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v || ""; };
    setCtVal("admTitleBhHeadingEn", ct.bhHeadingEn); setCtVal("admTitleBhHeadingBn", ct.bhHeadingBn);
    setCtVal("admTitleBhLabelEn", ct.bhLabelEn); setCtVal("admTitleBhLabelBn", ct.bhLabelBn);
    setCtVal("admTitleRockHeadingEn", ct.rockHeadingEn); setCtVal("admTitleRockHeadingBn", ct.rockHeadingBn);
    setCtVal("admTitleRockLabelEn", ct.rockLabelEn); setCtVal("admTitleRockLabelBn", ct.rockLabelBn);
    setCtVal("admTitleWelHeadingEn", ct.welHeadingEn); setCtVal("admTitleWelHeadingBn", ct.welHeadingBn);
    if (typeof updateBaahubaliLanguageUI === "function") updateBaahubaliLanguageUI();
    if (typeof renderBaahubaliFullEpisodeSection === "function") renderBaahubaliFullEpisodeSection();
    if (typeof cfg.rockSongThumb === "string") {
        ROCK_SONG_THUMB = cfg.rockSongThumb;
        const rkThumbEl = document.getElementById("admRockThumb");
        if (rkThumbEl) rkThumbEl.value = cfg.rockSongThumb;
    }
  if (typeof cfg.rockSongEmbed === "string") {
        ROCK_SONG_EMBED_CODE = cfg.rockSongEmbed;
        const rkEmbEl = document.getElementById("admRockEmbed");
        if (rkEmbEl) rkEmbEl.value = cfg.rockSongEmbed;
    }
    if (Array.isArray(cfg.rockVideos) && cfg.rockVideos.length) {
        if (!ROCK_SONG_EMBED_CODE && cfg.rockVideos[0].embed) {
            ROCK_SONG_EMBED_CODE = cfg.rockVideos[0].embed;
            const rkEmbEl = document.getElementById("admRockEmbed");
            if (rkEmbEl) rkEmbEl.value = ROCK_SONG_EMBED_CODE;
        }
        if (!ROCK_SONG_THUMB && cfg.rockVideos[0].thumb) {
            ROCK_SONG_THUMB = cfg.rockVideos[0].thumb;
            const rkThumbEl = document.getElementById("admRockThumb");
            if (rkThumbEl) rkThumbEl.value = ROCK_SONG_THUMB;
        }
    }
    const rkFsEl = document.getElementById("admRockFsToggle");
    if (rkFsEl) rkFsEl.checked = Boolean(cfg.rockFullscreenEnabled);
    const rkPopEl = document.getElementById("admRockPopupToggle");
    if (rkPopEl) rkPopEl.checked = Boolean(cfg.rockPopupEnabled);
    const rkNewEl = document.getElementById("admRockIsNewToggle");
    if (rkNewEl) rkNewEl.checked = Boolean(cfg.rockIsNew);
    if (typeof renderRockSongSection === "function") renderRockSongSection();
    /* v3.17 loading: admin-only previews render when the dashboard is
       open, not on every visitor's page load (they render on open). */
    const heAdmOpen317 = document.body.classList.contains("admin-panel-open");
    if (heAdmOpen317 && typeof renderHeRockAdminLivePreview === "function") renderHeRockAdminLivePreview();
    if (heAdmOpen317 && typeof renderHeSingleVideoAdminPreviews === "function") renderHeSingleVideoAdminPreviews();
    if (window.galleryItems) {
        const delPhotos = new Set(cfg.deletedPhotos || []);
        const edPhotos = (cfg.editedPhotos && typeof cfg.editedPhotos === "object") ? cfg.editedPhotos : {};
        const rebuiltPhotos = HE_BASE_GALLERY.filter(p => !delPhotos.has(getHePhotoKey(p))).map(p => {
            const k = getHePhotoKey(p);
            const obj = Object.assign({}, p, { _baseKey: k });
          const sk = toHeSafeKey(k); if (edPhotos[sk]) Object.assign(obj, edPhotos[sk]); else if (edPhotos[k]) Object.assign(obj, edPhotos[k]);
            return obj;
        });
        if (Array.isArray(cfg.addedPhotos)) {
            for (let i = cfg.addedPhotos.length - 1; i >= 0; i--) {
                const p = cfg.addedPhotos[i];
                /* v3.22: scheduled photo stays hidden until its publish time */
                if (p && Number(p.publishAt) > Date.now()) continue;
                if (!delPhotos.has(getHePhotoKey(p)) && !rebuiltPhotos.some(x => getHePhotoKey(x) === getHePhotoKey(p))) {
                    rebuiltPhotos.unshift(Object.assign({}, p, { _addedIdx: i }));
                }
            }
        }
      if (Array.isArray(cfg.galleryOrder) && cfg.galleryOrder.length) {
            const orderMap = new Map();
            cfg.galleryOrder.forEach((k, i) => {
                if (typeof k === "string" && !orderMap.has(k)) orderMap.set(k, i);
            });
            rebuiltPhotos.sort((a, b) => {
                const ka = toHeSafeKey(a._baseKey || getHePhotoKey(a));
                const kb = toHeSafeKey(b._baseKey || getHePhotoKey(b));
                const ia = orderMap.has(ka) ? orderMap.get(ka) : -1;
                const ib = orderMap.has(kb) ? orderMap.get(kb) : -1;
                if (ia === -1 && ib === -1) return 0;
                if (ia === -1) return -1;
                if (ib === -1) return 1;
                return ia - ib;
            });
        }
        window.galleryItems.length = 0;
        window.galleryItems.push(...rebuiltPhotos);
        rerenderMainGalleryDom();
        if (typeof window.heSchedArmTimer322 === "function") window.heSchedArmTimer322();
        if (typeof window.heRenderSchedPhotos322 === "function") window.heRenderSchedPhotos322();
    }
    const actLogo = document.getElementById("heActDelBrandLogo");
    if (actLogo && cfg.logoUrl) actLogo.src = cfg.logoUrl;
    const actName = document.getElementById("heActDelBrandName");
    if (actName && (cfg.siteNameLine1 || cfg.siteNameLine2)) {
        actName.innerHTML = `${cfg.siteNameLine1 || "HONEY"}<br>${cfg.siteNameLine2 || "ENTERTAINMENT"}`;
    }
    /* v3.17 loading: activity log / recycle bin render on their tab,
       not at boot (switchHeAdminTab already renders them). */
    if (heAdmOpen317) {
        try { if (typeof renderHeActivityLog === "function") renderHeActivityLog(); } catch (e) { try { console.error("renderHeActivityLog failed", e); } catch (e2) {} }
        try { if (typeof renderHeRecycleBin === "function") renderHeRecycleBin(); } catch (e) { try { console.error("renderHeRecycleBin failed", e); } catch (e2) {} }
    }
    applyHeFontsToSite();
    if (typeof applyHeDynamicFilterBar === "function") applyHeDynamicFilterBar();
    if (typeof applyHeDualButtonStyle === "function") applyHeDualButtonStyle();
    if (typeof applyHeUiStylesToSite === "function") applyHeUiStylesToSite();
    if (typeof applyHeUiStylesToSite === "function") applyHeUiStylesToSite();
    /* v3.17 loading: admin style panels render on their tab / on open. */
    if (heAdmOpen317) {
        if (typeof renderHeFilterStylePanel === "function") renderHeFilterStylePanel();
        if (typeof renderHeDualBtnPanel === "function") renderHeDualBtnPanel();
        if (typeof renderHeUiStylesPanel === "function") renderHeUiStylesPanel();
        refreshOpenHePreviews();
    }
    if (typeof window._heObservePerfCards === "function") window._heObservePerfCards();
}

/* ===== v3.40 Drive Song Library config (Apps Script URL built into code) (synced to all devices) ===== */
function heNormalizeSongLibrary339(raw) {
    const r = (raw && typeof raw === "object") ? raw : {};
    const strMap = v => {
        const out = {};
        if (v && typeof v === "object") Object.keys(v).slice(0, 1000).forEach(k => { if (typeof v[k] === "string" && v[k].trim()) out[k] = v[k].slice(0, 160); });
        return out;
    };
    const cacheRaw = Array.isArray(r.cache) ? r.cache : (r.cache && typeof r.cache === "object" ? Object.values(r.cache) : []);
    const cache = cacheRaw.filter(f => f && f.id && f.name).slice(0, 500).map(f => ({ id: String(f.id), name: String(f.name), size: Number(f.size) || 0 }));
    return {
        folderId: (typeof r.folderId === "string" && r.folderId.trim()) ? r.folderId.trim() : "12wiB75cjRzBIn_-VlMG1pOvFIAaoeaSl",
        appsScriptUrl: (typeof r.appsScriptUrl === "string" && r.appsScriptUrl.trim()) ? r.appsScriptUrl.trim() : "https://script.google.com/macros/s/AKfycbwSAQwCsJg8Zivz1qQJH1G3QInX4WimHWocH8o1p1o8FZm6cWj15BK-Ym_g-_zm0u-mKA/exec", /* v3.40 built-in */
        apiKey: typeof r.apiKey === "string" ? r.apiKey.trim() : "",
        names: strMap(r.names),
        namesByFile: strMap(r.namesByFile),
        cache: cache,
        cacheAt: Number(r.cacheAt) || 0,
        cacheSource: typeof r.cacheSource === "string" ? r.cacheSource : ""
    };
}
/* honey-ui.js logo normalize only knows yt/fb; restore drive/upload song fields after it */
function heMergeLogoSong339(normalized, rawLogo) {
    const out = (normalized && typeof normalized === "object") ? normalized : {};
    const rawSong = (rawLogo && rawLogo.song && typeof rawLogo.song === "object") ? rawLogo.song : null;
    if (rawSong && (rawSong.source === "drive" || rawSong.source === "upload")) {
        out.song = {
            source: rawSong.source,
            ytId: "", fbEmbed: "",
            start: Math.max(0, parseInt(rawSong.start, 10) || 0),
            end: Math.max(0, parseInt(rawSong.end, 10) || 0),
            driveFileId: typeof rawSong.driveFileId === "string" ? rawSong.driveFileId : "",
            driveName: typeof rawSong.driveName === "string" ? rawSong.driveName : "",
            uploadName: typeof rawSong.uploadName === "string" ? rawSong.uploadName : "",
            uploadData: typeof rawSong.uploadData === "string" ? rawSong.uploadData : ""
        };
    }
    return out;
}
function normalizeHeConfig(raw) {
    const r = (raw && typeof raw === "object") ? raw : {};
    const toArr = v => Array.isArray(v) ? v : (v && typeof v === "object" ? Object.values(v) : []);
    return {
        pinV: hePinNorm(r),
        logoUrl: r.logoUrl || "",
        siteNameLine1: r.siteNameLine1 || "",
        siteNameLine2: r.siteNameLine2 || "",
        coverUrl: r.coverUrl || "",
        coverFsEnabled: r.coverFsEnabled !== false,
        wallpapers: normalizeHeWallpapers(r.wallpapers, r.coverUrl || ""),
        addedShorts: toArr(r.addedShorts),
        deletedShorts: toArr(r.deletedShorts),
        editedShorts: sanitizeHeKeyMap(r.editedShorts),
        addedFullEpisodes: toArr(r.addedFullEpisodes),
        deletedFullEpisodes: toArr(r.deletedFullEpisodes),
        editedFullEpisodes: sanitizeHeKeyMap(r.editedFullEpisodes),
        fullEpNewOverrides: sanitizeHeKeyMap(r.fullEpNewOverrides),
        addedBaahubaliShorts: toArr(r.addedBaahubaliShorts),
        deletedBaahubaliShorts: toArr(r.deletedBaahubaliShorts),
        editedBaahubaliShorts: sanitizeHeKeyMap(r.editedBaahubaliShorts),
      baahubaliFullEmbed: typeof r.baahubaliFullEmbed === "string" ? r.baahubaliFullEmbed : "",
        baahubaliFullThumb: typeof r.baahubaliFullThumb === "string" ? r.baahubaliFullThumb : "",
        rockSongEmbed: typeof r.rockSongEmbed === "string" ? r.rockSongEmbed : "",
        rockSongThumb: typeof r.rockSongThumb === "string" ? r.rockSongThumb : "",
        rockVideos: toArr(r.rockVideos),
        bhFullFullscreenEnabled: r.bhFullFullscreenEnabled !== false,
        bhFullPopupEnabled: r.bhFullPopupEnabled !== false,
        rockFullscreenEnabled: Boolean(r.rockFullscreenEnabled),
        rockPopupEnabled: Boolean(r.rockPopupEnabled),
        rockIsNew: Boolean(r.rockIsNew),
        customTitles: (r.customTitles && typeof r.customTitles === "object") ? r.customTitles : {},
        addedPhotos: toArr(r.addedPhotos),
        deletedPhotos: toArr(r.deletedPhotos),
        editedPhotos: sanitizeHeKeyMap(r.editedPhotos),
       photoMeta: sanitizeHeKeyMap(r.photoMeta),
        galleryOrder: toArr(r.galleryOrder),
        shortsOrder: toArr(r.shortsOrder),
        fullEpOrder: toArr(r.fullEpOrder),
        baahubaliOrder: toArr(r.baahubaliOrder),
        searchPlaceholderEn: typeof r.searchPlaceholderEn === "string" ? r.searchPlaceholderEn : "",
        searchPlaceholderBn: typeof r.searchPlaceholderBn === "string" ? r.searchPlaceholderBn : "",
        filterBar: toArr(r.filterBar),
        dualBtnStyle: (r.dualBtnStyle && typeof r.dualBtnStyle === "object") ? r.dualBtnStyle : {},
        uiStyles: (r.uiStyles && typeof r.uiStyles === "object") ? r.uiStyles : {},
        activityLog: toArr(r.activityLog),
        recycleBin: toArr(r.recycleBin),
        binMoveCounts: sanitizeHeKeyMap(r.binMoveCounts),
        fonts: {
            EN: (r.fonts && r.fonts.EN && typeof r.fonts.EN === "object") ? r.fonts.EN : {},
            BN: (r.fonts && r.fonts.BN && typeof r.fonts.BN === "object") ? r.fonts.BN : {},
            APP_EN: (r.fonts && r.fonts.APP_EN && typeof r.fonts.APP_EN === "object") ? r.fonts.APP_EN : {},
            APP_BN: (r.fonts && r.fonts.APP_BN && typeof r.fonts.APP_BN === "object") ? r.fonts.APP_BN : {}
        },
        logoCrop: (typeof normalizeHeLogoCrop === "function")
            ? normalizeHeLogoCrop(r.logoCrop)
            : { zoom: 1.5, x: 50, y: 50 },
        logoSpotlight: heMergeLogoSong339((typeof normalizeHeLogoSpotlightConfig === "function")
            ? normalizeHeLogoSpotlightConfig(r.logoSpotlight)
            : (r.logoSpotlight && typeof r.logoSpotlight === "object" ? r.logoSpotlight : {}), r.logoSpotlight),
        songLibrary: heNormalizeSongLibrary339(r.songLibrary),
            seasonalModes: {
            winter: Boolean(r.seasonalModes && r.seasonalModes.winter),
            newYear: Boolean(r.seasonalModes && r.seasonalModes.newYear),
            newYearTarget: (r.seasonalModes && parseInt(r.seasonalModes.newYearTarget, 10)) || (new Date().getFullYear() + 1),
            newYearAnims: (r.seasonalModes && Array.isArray(r.seasonalModes.newYearAnims))
                ? r.seasonalModes.newYearAnims
                : ((r.seasonalModes && r.seasonalModes.newYearAnims && typeof r.seasonalModes.newYearAnims === "object")
                    ? Object.values(r.seasonalModes.newYearAnims)
                    : ["fw_gold", "sf_gold", "gl_amber"]),
            newYearMsgEn: (r.seasonalModes && typeof r.seasonalModes.newYearMsgEn === "string")
                ? r.seasonalModes.newYearMsgEn
                : ("Welcome to " + ((r.seasonalModes && parseInt(r.seasonalModes.newYearTarget, 10)) || (new Date().getFullYear() + 1))),
            newYearMsgBn: (r.seasonalModes && typeof r.seasonalModes.newYearMsgBn === "string")
                ? r.seasonalModes.newYearMsgBn
                : ("নতুন বছরকে স্বাগতম " + ((r.seasonalModes && parseInt(r.seasonalModes.newYearTarget, 10)) || (new Date().getFullYear() + 1))),
            snowAmount: heSnowNum(r.seasonalModes && r.seasonalModes.snowAmount, 1, 10, 5),
            snowSpeed: heSnowSpeedPct(r.seasonalModes && r.seasonalModes.snowSpeed),
            snowMaxHeight: heSnowNum(r.seasonalModes && r.seasonalModes.snowMaxHeight, 6, 40, 16),
            snowPlay: !(r.seasonalModes && r.seasonalModes.snowPlay === false),
            ...(r.seasonalModes && typeof r.seasonalModes.nyBarEnabled === "boolean" ? { nyBarEnabled: r.seasonalModes.nyBarEnabled } : {}),
            ...heNyExtraNormalize(r.seasonalModes)
        }
    };
}
function getHeFirebaseEndpoints(pathSuffix) {
    const base = (HONEY_FIREBASE_DB_URL || "").replace(/\/$/, "");
    if (!base) return [];
    const list = [base + pathSuffix];
    const alt = base.replace(/\.[a-z0-9-]+\.firebasedatabase\.app$/i, ".firebaseio.com");
    if (alt !== base) list.push(alt + pathSuffix);
    return list;
}

async function saveHeLiveConfig() {
    const t = getHeAdminLang();
    if (hePinNeedsMigration()) { window._heSaveInFlight = true; await hePinMigrateBeforeSave(); }
    heLiveConfig = normalizeHeConfig(heLiveConfig);
    try { localStorage.setItem(HONEY_ADMIN_STORAGE_KEY, JSON.stringify(heLiveConfig)); } catch (e) {}
    const pill = document.getElementById("heSyncStatusPill");
    if (HONEY_FIREBASE_DB_URL && HONEY_FIREBASE_DB_URL.startsWith("http")) {
        const endpoints = getHeFirebaseEndpoints("/honey_entertainment_config.json");
        let lastStatus = 0;
        let lastReason = "";
        const isBNSave = (typeof currentLang !== "undefined" && currentLang === "BN");
        const payload = JSON.stringify(heLiveConfig);
        window._heSaveInFlight = true;
        for (let i = 0; i < endpoints.length; i++) {
            const ctrl = (typeof AbortController !== "undefined") ? new AbortController() : null;
            const timer = ctrl ? setTimeout(() => { try { ctrl.abort(); } catch (e) {} }, 25000) : null;
            try {
                const res = await fetch(endpoints[i], {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: payload,
                    signal: ctrl ? ctrl.signal : undefined
                });
                if (res.ok) {
                    if (pill) pill.textContent = t.syncCloud;
                    window._heSaveInFlight = false;
                    window._heLocalUnsynced = false;
                    window._heLastSyncFailReason = "";
                    return true;
                }
                lastStatus = res.status;
                lastReason = "";
                try { const errBody = await res.json(); if (errBody && errBody.error) lastReason = String(errBody.error); } catch (e) {}
                if (res.status !== 404) break;
            } catch (e) {
                lastReason = (e && e.name === "AbortError")
                    ? (isBNSave ? "ইন্টারনেট খুব ধীর, সময় শেষ হয়ে গেছে" : "Connection too slow, request timed out")
                    : (isBNSave ? "ইন্টারনেট সংযোগ নেই বা সার্ভারে পৌঁছানো যায়নি" : "No internet or server unreachable");
                if (e && e.name === "AbortError") break;
            } finally {
                if (timer) clearTimeout(timer);
            }
        }
        if (lastStatus === 401 || lastStatus === 403) {
            lastReason = isBNSave
                ? `Firebase লেখার অনুমতি দেয়নি (${lastStatus} Permission denied) — Firebase Console-এ Realtime Database Rules দেখুন`
                : `Firebase denied the write (${lastStatus} Permission denied) — check Realtime Database Rules in Firebase Console`;
        } else if (lastStatus) {
            lastReason = `HTTP ${lastStatus}${lastReason ? " — " + lastReason : ""}`;
        }
        window._heSaveInFlight = false;
        window._heLocalUnsynced = true;
        window._heLastSyncFailReason = (isBNSave ? "এই পরিবর্তন অন্য ডিভাইসে যায়নি। কারণ: " : "This change did NOT reach other devices. Reason: ") + (lastReason || (isBNSave ? "অজানা" : "unknown"));
        if (pill) pill.textContent = lastStatus ? `${t.syncFail} (${lastStatus})` : t.syncFail;
        return false;
    } else {
        if (pill) pill.textContent = t.syncLocal;
        return true;
    }
}
async function loadHeLiveConfigOnBoot() {
    const t = getHeAdminLang();
    const pill = document.getElementById("heSyncStatusPill");
    let appliedLocalJson = "";
    try {
        const local = localStorage.getItem(HONEY_ADMIN_STORAGE_KEY);
        if (local) {
            heLiveConfig = normalizeHeConfig(JSON.parse(local));
            appliedLocalJson = JSON.stringify(heLiveConfig);
            applyHeLiveConfigToSite(heLiveConfig);
            applyHeAdminLanguageUI();
            document.documentElement.classList.remove("he-booting");
        }
    } catch (e) {}

    if (HONEY_FIREBASE_DB_URL && HONEY_FIREBASE_DB_URL.startsWith("http")) {
        try {
            let remote = null;
            if (window._heBootConfigPromise) {
                remote = await window._heBootConfigPromise;
                window._heBootConfigPromise = null;
            }
            if (!remote) {
                const endpoints = getHeFirebaseEndpoints("/honey_entertainment_config.json?t=" + Date.now());
                let lastStatus = 0;
                for (let i = 0; i < endpoints.length; i++) {
                    const ctrl = (typeof AbortController !== "undefined") ? new AbortController() : null;
                    const timer = ctrl ? setTimeout(() => { try { ctrl.abort(); } catch (e) {} }, 5000) : null;
                    try {
                        const res = await fetch(endpoints[i], {
                            cache: "no-store",
                            signal: ctrl ? ctrl.signal : undefined
                        });
                        if (res.ok) {
                            remote = await res.json();
                            break;
                        }
                        lastStatus = res.status;
                        if (res.status !== 404) break;
                    } finally {
                        if (timer) clearTimeout(timer);
                    }
                }
                if (!remote && lastStatus && pill) {
                    pill.textContent = `${t.syncFail} (${lastStatus})`;
                }
            }
            if (remote && typeof remote === "object") {
                const normalizedRemote = normalizeHeConfig(remote);
                const remoteJson = JSON.stringify(normalizedRemote);
                heLiveConfig = normalizedRemote;
                if (pill) pill.textContent = t.syncCloud;
                if (remoteJson !== appliedLocalJson) {
                    try { localStorage.setItem(HONEY_ADMIN_STORAGE_KEY, remoteJson); } catch (e) {}
                    applyHeLiveConfigToSite(heLiveConfig);
                    applyHeAdminLanguageUI();
                }
                document.documentElement.classList.remove("he-booting");
                return;
            }
        } catch (e) {
            if (pill) pill.textContent = t.syncFail;
        }
    }
    try {
        if (!appliedLocalJson) {
            applyHeLiveConfigToSite(heLiveConfig);
            applyHeAdminLanguageUI();
        }
    } finally {
        document.documentElement.classList.remove("he-booting");
        if (typeof heFetchGlobalAnalytics === "function") heFetchGlobalAnalytics();
        if (typeof fitHeTripleSwitchText === "function") setTimeout(fitHeTripleSwitchText, 80);
    }
}
// ===== LIVE CONFIG SYNC (FIX): অ্যাডমিন এক ডিভাইসে আপডেট দিলে খোলা থাকা অন্য সব ডিভাইসে রিফ্রেশ ছাড়াই পৌঁছাবে =====
// শুধু পড়ে (GET), কখনো লেখে না। অ্যাডমিন প্যানেল খোলা থাকলে বা ভিডিও/পপআপ চললে অপেক্ষা করে, যাতে চলমান কাজ নষ্ট না হয়।
let heLiveSyncBusy = false;
let heLiveSyncLastFullAt = Date.now();
let heLiveSyncPending = false;
function heLiveSyncCanApplyNow() {
    if (window._heSaveInFlight || window._heLocalUnsynced) return false;
    if (document.querySelector(".he-sec-backdrop.active")) return false;
    if (document.fullscreenElement || document.webkitFullscreenElement) return false;
    try {
        if (typeof bhFullPopupActive !== "undefined" && bhFullPopupActive) return false;
        if (typeof rockPopupActive !== "undefined" && rockPopupActive) return false;
        if (typeof isBhReelsOverlayOpen !== "undefined" && isBhReelsOverlayOpen) return false;
        if (typeof isWelcomePopupMode !== "undefined" && isWelcomePopupMode) return false;
        if (typeof welcomeProIsPlaying !== "undefined" && welcomeProIsPlaying) return false;
        if (typeof isYtPlaying !== "undefined" && isYtPlaying) return false;
        if (typeof isZoomingActive !== "undefined" && isZoomingActive) return false;
    } catch (e) {}
    return true;
}
async function heLiveSyncFetchJson(pathSuffix) {
    const endpoints = getHeFirebaseEndpoints(pathSuffix + "?t=" + Date.now());
    for (let i = 0; i < endpoints.length; i++) {
        const ctrl = (typeof AbortController !== "undefined") ? new AbortController() : null;
        const timer = ctrl ? setTimeout(() => { try { ctrl.abort(); } catch (e) {} }, 12000) : null;
        try {
            const res = await fetch(endpoints[i], { cache: "no-store", signal: ctrl ? ctrl.signal : undefined });
            if (res.ok) return { ok: true, data: await res.json() };
            if (res.status !== 404) break;
        } catch (e) {} finally {
            if (timer) clearTimeout(timer);
        }
    }
    return { ok: false, data: null };
}
async function heLiveSyncTick(forceFull) {
    if (heLiveSyncBusy) return;
    if (!(HONEY_FIREBASE_DB_URL && HONEY_FIREBASE_DB_URL.startsWith("http"))) return;
    if (document.hidden || (typeof navigator !== "undefined" && navigator.onLine === false)) return;
    if (window._heSaveInFlight || window._heLocalUnsynced) return;
    heLiveSyncBusy = true;
    try {
        let needFull = Boolean(forceFull) || heLiveSyncPending || (Date.now() - heLiveSyncLastFullAt > 300000);
        if (!needFull) {
            // হালকা চেক: সর্বশেষ অ্যাক্টিভিটির আইডি বদলেছে কি না (মাত্র কয়েক বাইট)
            const probe = await heLiveSyncFetchJson("/honey_entertainment_config/activityLog/0/id.json");
            if (!probe.ok) return;
            const localTop = (heLiveConfig && Array.isArray(heLiveConfig.activityLog) && heLiveConfig.activityLog[0] && heLiveConfig.activityLog[0].id) || "";
            if (String(probe.data || "") !== String(localTop || "")) needFull = true;
        }
        if (!needFull) return;
        if (!heLiveSyncCanApplyNow()) { heLiveSyncPending = true; return; }
        const full = await heLiveSyncFetchJson("/honey_entertainment_config.json");
        if (!full.ok || !full.data || typeof full.data !== "object") return;
        heLiveSyncLastFullAt = Date.now();
        const normalizedRemote = normalizeHeConfig(full.data);
        const remoteJson = JSON.stringify(normalizedRemote);
        if (remoteJson === JSON.stringify(normalizeHeConfig(heLiveConfig))) { heLiveSyncPending = false; return; }
        if (!heLiveSyncCanApplyNow()) { heLiveSyncPending = true; return; }
        heLiveSyncPending = false;
        heLiveConfig = normalizedRemote;
        try { localStorage.setItem(HONEY_ADMIN_STORAGE_KEY, remoteJson); } catch (e) {}
        applyHeLiveConfigToSite(heLiveConfig);
        applyHeAdminLanguageUI();
        const pill = document.getElementById("heSyncStatusPill");
        if (pill) pill.textContent = getHeAdminLang().syncCloud;
    } catch (e) {
        try { console.error("heLiveSyncTick failed", e); } catch (e2) {}
    } finally {
        heLiveSyncBusy = false;
    }
}
setInterval(() => { heLiveSyncTick(false); }, 20000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) setTimeout(() => heLiveSyncTick(false), 800); });
window.addEventListener("online", () => { setTimeout(() => heLiveSyncTick(true), 1500); });
// অ্যাডমিন প্যানেলের কোনো বাটনে অপ্রত্যাশিত এরর হলে আর চুপচাপ থেমে থাকবে না, মেসেজ দেখাবে
window.addEventListener("unhandledrejection", (ev) => {
    try {
        if (!document.querySelector(".he-sec-backdrop.active")) return;
        const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
        const why = (ev && ev.reason && (ev.reason.message || String(ev.reason))) || "";
        showHeAdminFeedback((isBN ? "❌ কাজটি সম্পন্ন হয়নি, একটি এরর হয়েছে: " : "❌ Action failed with an error: ") + why, false);
    } catch (e) {}
});
// ===== ADMIN ACTION HANDLERS =====
async function admSaveLogo() {
    const t = getHeAdminLang();
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const liveImg = document.querySelector(".header-wrapper:not(.he-modal-brand-header) .custom-logo-placeholder img");
    const oldUrl = heLiveConfig.logoUrl || (liveImg ? liveImg.src : "") || "";
    const enteredUrl = (document.getElementById("admLogoUrl")?.value || "").trim();
    const url = enteredUrl || oldUrl;
    if (!url) return showHeAdminFeedback(t.errLogo, false);

    const prevCrop = (typeof normalizeHeLogoCrop === "function") ? normalizeHeLogoCrop(heLiveConfig.logoCrop) : { zoom: 1.5, x: 50, y: 50 };
    const newCrop = (typeof normalizeHeLogoCrop === "function") ? normalizeHeLogoCrop(typeof heLogoDraftCrop !== "undefined" ? heLogoDraftCrop : prevCrop) : prevCrop;

    heLiveConfig.logoUrl = url;
    heLiveConfig.logoCrop = newCrop;

    const urlChanged = url !== oldUrl;
    const cropChanged = (prevCrop.zoom !== newCrop.zoom || prevCrop.x !== newCrop.x || prevCrop.y !== newCrop.y);
    const editDiffs = [];
    if (urlChanged) {
        editDiffs.push({ label: isBN ? "লোগো ছবি" : "Logo Image", before: oldUrl ? "Previous Logo" : "Default Logo", after: "New Logo" });
    }
    if (cropChanged) {
        editDiffs.push({
            label: isBN ? "জুম ও পজিশন" : "Zoom & Position",
            before: `${prevCrop.zoom.toFixed(2)}× (${prevCrop.x}%, ${prevCrop.y}%)`,
            after: `${newCrop.zoom.toFixed(2)}× (${newCrop.x}%, ${newCrop.y}%)`
        });
    }

    if (typeof logHeActivity === "function") {
        logHeActivity(
            "Logo Change",
            "Logo",
            urlChanged ? "Website Logo & Crop Updated" : "Logo Zoom & Position Updated",
            cropChanged ? `Zoom: ${prevCrop.zoom.toFixed(2)}× → ${newCrop.zoom.toFixed(2)}× | Pos: (${prevCrop.x}%,${prevCrop.y}%) → (${newCrop.x}%,${newCrop.y}%)` : "Updated website logo image",
            {
                previewImg: url,
                beforeImg: oldUrl,
                afterImg: url,
                editDiffs: editDiffs,
                logoCropDiff: { before: prevCrop, after: newCrop, beforeImg: oldUrl, afterImg: url }
            }
        );
    }
    applyHeLiveConfigToSite(heLiveConfig);
    const ok = await saveHeLiveConfig();
    showHeAdminFeedback(ok ? t.okLogo : t.syncFail, ok);
}
async function admSaveSiteName() {
    const t = getHeAdminLang();
    const l1 = document.getElementById("admSiteNameLine1").value.trim();
    const l2 = document.getElementById("admSiteNameLine2").value.trim();
    if (!l1 && !l2) return showHeAdminFeedback(t.errName, false);
    const oldName = `${heLiveConfig.siteNameLine1 || "HONEY"} ${heLiveConfig.siteNameLine2 || "ENTERTAINMENT"}`;
    heLiveConfig.siteNameLine1 = l1 || "HONEY";
    heLiveConfig.siteNameLine2 = l2 || "ENTERTAINMENT";
    const newName = `${heLiveConfig.siteNameLine1} ${heLiveConfig.siteNameLine2}`;
    if (typeof logHeActivity === "function") {
        logHeActivity("Site Name Change", "Branding", newName, `${oldName} → ${newName}`);
    }
    applyHeLiveConfigToSite(heLiveConfig);
    const ok = await saveHeLiveConfig();
    showHeAdminFeedback(ok ? t.okName : t.syncFail, ok);
}
const HE_DEFAULT_COVER_URL = "https://scontent.fjsr8-2.fna.fbcdn.net/v/t39.30808-6/858407943_122187448292959514_1999231556524008583_n.jpg?stp=dst-jpg_tt6&cstp=mx1536x1024&ctp=s960x960&_nc_cat=105&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=7Qd2WxRM8XYQ7kNvwHIooqK&_nc_oc=AdoyyQkcRq_jWRp_qHjiKjAnLm6yv87lz-OrLHdmCaZHOXprq56TCVNhGLQC_sYT3VY&_nc_zt=23&_nc_ht=scontent.fjsr8-2.fna&_nc_gid=tKMzj5co8DWcf_Y4phRw0A&_nc_ss=7b2a8&oh=00_AQTKD3PIJA6R7b6rh0ogkh0f4Slvp4l2LQwCeb_Gcbe2EA&oe=6B0326D4";
window._heWpAdminMode = "honey";
window._heWallpaperTimer = null;
window._heWallpaperSlideIdx = 0;

function normalizeHeWallpapers(rawWp, legacyCoverUrl) {
    const modes = ["honey", "dark", "light"];
    const src = (rawWp && typeof rawWp === "object") ? rawWp : {};
    const out = {};
    modes.forEach(m => {
        const item = (src[m] && typeof src[m] === "object") ? src[m] : {};
        const arr = Array.isArray(item.slides) ? item.slides : (item.slides && typeof item.slides === "object" ? Object.values(item.slides) : []);
        let single = String(item.single || "").trim();
        if (m === "honey" && !single && legacyCoverUrl) single = String(legacyCoverUrl).trim();
        out[m] = {
            single,
            customEnabled: Boolean(item.customEnabled),
            slides: [0, 1, 2].map(i => String(arr[i] || "").trim()),
            intervalSec: Math.max(1, Math.min(120, Number(item.intervalSec) || 5))
        };
    });
    return out;
}

function getHeActiveSiteMode() {
    if (document.body.classList.contains("dark-mode")) return "dark";
    if (document.body.classList.contains("light-mode")) return "light";
    return "honey";
}

function setHeCoverImageSrc(url) {
    const imgA = document.getElementById("heCoverImgA");
    const imgB = document.getElementById("heCoverImgB");
    const targetUrl = url || HE_DEFAULT_COVER_URL;
    if (!imgA || !imgB) {
        const cov = document.querySelector(".bottom-cover-photo-wrap img");
        if (cov && cov.src !== targetUrl) cov.src = targetUrl;
        syncHeAdminWallpaperBg();
        return;
    }
    const active = imgA.classList.contains("he-slide-active") ? imgA : imgB;
    const inactive = (active === imgA) ? imgB : imgA;
    if (active.getAttribute("src") === targetUrl && active.src) {
        syncHeAdminWallpaperBg();
        return;
    }
    const swap = () => {
        inactive.classList.remove("he-slide-hidden");
        inactive.classList.add("he-slide-active");
        active.classList.remove("he-slide-active");
        active.classList.add("he-slide-hidden");
        syncHeAdminWallpaperBg();
    };
    inactive.onload = swap;
    inactive.onerror = () => {
        if (targetUrl !== HE_DEFAULT_COVER_URL) inactive.src = HE_DEFAULT_COVER_URL;
        swap();
    };
    inactive.src = targetUrl;
    if (inactive.complete && inactive.naturalWidth > 0) swap();
}

function applyHeActiveWallpaper() {
    if (window._heWallpaperTimer) {
        clearInterval(window._heWallpaperTimer);
        window._heWallpaperTimer = null;
    }
    const mode = getHeActiveSiteMode();
    const wps = normalizeHeWallpapers(heLiveConfig.wallpapers, heLiveConfig.coverUrl);
    const cfg = wps[mode] || wps.honey;
    const activeSlides = cfg.customEnabled ? cfg.slides.filter(u => u && u.trim()) : [];
    if (activeSlides.length > 1) {
        window._heWallpaperSlideIdx = 0;
        setHeCoverImageSrc(activeSlides[0]);
        const ms = Math.max(1, Number(cfg.intervalSec) || 5) * 1000;
        window._heWallpaperTimer = setInterval(() => {
            window._heWallpaperSlideIdx = (window._heWallpaperSlideIdx + 1) % activeSlides.length;
            setHeCoverImageSrc(activeSlides[window._heWallpaperSlideIdx]);
        }, ms);
    } else if (activeSlides.length === 1) {
        setHeCoverImageSrc(activeSlides[0]);
    } else {
        const fallback = cfg.single || (mode === "honey" ? heLiveConfig.coverUrl : "") || HE_DEFAULT_COVER_URL;
        setHeCoverImageSrc(fallback);
    }
}

function toggleHeWpCustomBox() {
    const chk = document.getElementById("admWpCustomEnable");
    const box = document.getElementById("admWpCustomBox");
    if (box) box.classList.toggle("open", !!(chk && chk.checked));
}

function selectHeWpAdminMode(mode) {
    const valid = (mode === "dark" || mode === "light") ? mode : "honey";
    window._heWpAdminMode = valid;
    ["honey", "dark", "light"].forEach(m => {
        const btn = document.getElementById("admWpModeBtn" + m.charAt(0).toUpperCase() + m.slice(1));
        if (btn) btn.classList.toggle("active", m === valid);
    });
    const wps = normalizeHeWallpapers(heLiveConfig.wallpapers, heLiveConfig.coverUrl);
    const cfg = wps[valid];
    const singleInp = document.getElementById("admCoverUrl");
    const customChk = document.getElementById("admWpCustomEnable");
    const s1 = document.getElementById("admWpSlide1");
    const s2 = document.getElementById("admWpSlide2");
    const s3 = document.getElementById("admWpSlide3");
    const iv = document.getElementById("admWpInterval");
    if (singleInp) singleInp.value = cfg.single || "";
    if (customChk) customChk.checked = !!cfg.customEnabled;
    if (s1) s1.value = cfg.slides[0] || "";
    if (s2) s2.value = cfg.slides[1] || "";
    if (s3) s3.value = cfg.slides[2] || "";
    if (iv) iv.value = cfg.intervalSec || 5;
    toggleHeWpCustomBox();
}
async function admSaveCoverPhoto() {
    const t = getHeAdminLang();
    const mode = window._heWpAdminMode || "honey";
    const single = document.getElementById("admCoverUrl").value.trim();
    const customEnabled = !!(document.getElementById("admWpCustomEnable")?.checked);
    const slides = [
        (document.getElementById("admWpSlide1")?.value || "").trim(),
        (document.getElementById("admWpSlide2")?.value || "").trim(),
        (document.getElementById("admWpSlide3")?.value || "").trim()
    ];
    const intervalSec = Number(document.getElementById("admWpInterval")?.value) || 5;
    if (customEnabled && intervalSec < 1) return showHeAdminFeedback(t.errWpInterval, false);
    const hasSlide = slides.some(Boolean);
    if (!single && (!customEnabled || !hasSlide)) return showHeAdminFeedback(t.errWpEmpty, false);

    const safeSec = Math.max(1, Math.min(120, intervalSec));
    heLiveConfig.wallpapers = normalizeHeWallpapers(heLiveConfig.wallpapers, heLiveConfig.coverUrl);
    heLiveConfig.wallpapers[mode] = {
        single,
        customEnabled,
        slides,
        intervalSec: safeSec
    };
    if (mode === "honey") heLiveConfig.coverUrl = single;

    const modeNames = { honey: "Default", dark: "🌙 Dark Mode", light: "☀️ Light Mode" };
    const modeLabel = modeNames[mode] || mode;
    const validSlides = slides.filter(Boolean);
    const previewList = customEnabled && validSlides.length ? validSlides : (single ? [single] : []);
    const wpDetails = (customEnabled && validSlides.length)
        ? `3-Wallpaper Slideshow (${validSlides.length} image(s), ${safeSec}s per slide)`
        : `Single Wallpaper (${safeSec}s setting)`;

    if (typeof logHeActivity === "function") {
        logHeActivity(
            "Wallpaper Change",
            `Wallpaper (${modeLabel})`,
            customEnabled ? `${modeLabel} Slideshow` : `${modeLabel} Single Wallpaper`,
            wpDetails,
            { previewImg: previewList[0] || "", previewImgs: previewList }
        );
    }

    applyHeLiveConfigToSite(heLiveConfig);
    const ok = await saveHeLiveConfig();
    showHeAdminFeedback(ok ? t.okWpSaved : t.syncFail, ok);
}

async function admResetModeWallpaper() {
    const t = getHeAdminLang();
    const mode = window._heWpAdminMode || "honey";
    heLiveConfig.wallpapers = normalizeHeWallpapers(heLiveConfig.wallpapers, heLiveConfig.coverUrl);
    heLiveConfig.wallpapers[mode] = { single: "", customEnabled: false, slides: ["", "", ""], intervalSec: 5 };
    if (mode === "honey") heLiveConfig.coverUrl = "";

    const modeNames = { honey: "Default", dark: "🌙 Dark Mode", light: "☀️ Light Mode" };
    const modeLabel = modeNames[mode] || mode;
    if (typeof logHeActivity === "function") {
        logHeActivity("Wallpaper Reset", `Wallpaper (${modeLabel})`, `${modeLabel} Reset`, "Reset wallpaper to default");
    }

    selectHeWpAdminMode(mode);
    applyHeLiveConfigToSite(heLiveConfig);
    const ok = await saveHeLiveConfig();
    showHeAdminFeedback(ok ? t.okWpReset : t.syncFail, ok);
}
async function admAddShortVideo() {
    const t = getHeAdminLang();
    const fbEmbed = document.getElementById("admShortYt").value.trim();
    const fbHref = (typeof extractFbVideoHref === "function") ? extractFbVideoHref(fbEmbed) : "";
    const thumb = document.getElementById("admShortThumb").value.trim();
    const title = document.getElementById("admShortTitle").value.trim();
    const pos = Number(document.getElementById("admShortPos").value) || 0;
    const isNew = document.getElementById("admShortIsNew").checked;
    if (!fbHref || !thumb || !title) return showHeAdminFeedback(t.errShort, false);

   const keywords318 = (typeof heReadKeywords318 === "function") ? heReadKeywords318("admShortKeywords") : "";
   heLiveConfig.addedShorts.push({ fbEmbed, thumb, title, pos, isNew, keywords: keywords318 });
logHeActivity("Add", "Reels Video", title, "Added new Reels video" + (keywords318 ? " | Keywords: " + keywords318 : ""), { previewImg: thumb, videoEmbed: fbEmbed, videoType: "facebook", keywords: keywords318 });
    applyHeLiveConfigToSite(heLiveConfig);
    const ok = await saveHeLiveConfig();
    populateAdminControls();
    showHeAdminFeedback(ok ? t.okShort : t.syncFail, ok);
}

async function admAddFullEpisode() {
    const t = getHeAdminLang();
    const fbEmbed = document.getElementById("admFullEpYt").value.trim();
    const fbHref = (typeof extractFbVideoHref === "function") ? extractFbVideoHref(fbEmbed) : "";
    const thumb = document.getElementById("admFullEpThumb").value.trim();
    const title = (document.getElementById("admFullEpTitle")?.value || "").trim();
    const isNew = document.getElementById("admFullEpIsNew").checked;
    if (!fbHref) return showHeAdminFeedback(t.errFullEp, false);

    const id = "fb_" + btoa(unescape(encodeURIComponent(fbHref))).replace(/[^a-zA-Z0-9]/g, "").slice(-16);
  const keywords318 = (typeof heReadKeywords318 === "function") ? heReadKeywords318("admFullEpKeywords") : "";
  heLiveConfig.addedFullEpisodes.unshift({ id, type: "facebook", fbEmbed, thumb, title, isNew, keywords: keywords318 });
logHeActivity("Add", "Full Episodes", title || id, "Added new Full Episode" + (keywords318 ? " | Keywords: " + keywords318 : ""), { previewImg: thumb, videoEmbed: fbEmbed, videoType: "facebook", keywords: keywords318 });
    applyHeLiveConfigToSite(heLiveConfig);
    const ok = await saveHeLiveConfig();
    populateAdminControls();
    showHeAdminFeedback(ok ? t.okFullEp : t.syncFail, ok);
}
async function admToggleExistingFullEpNew(videoId, checked) {
    const t = getHeAdminLang();
    heLiveConfig.fullEpNewOverrides[videoId] = !!checked;
    if (typeof logHeActivity === "function") {
        logHeActivity("Edit", "Full Episodes", videoId, checked ? "NEW badge turned ON" : "NEW badge turned OFF");
    }
    applyHeLiveConfigToSite(heLiveConfig);
    const ok = await saveHeLiveConfig();
    showHeAdminFeedback(ok ? t.okToggleNew : t.syncFail, ok);
}
async function admAddBaahubaliShort() {
    const t = getHeAdminLang();
    const thumb = document.getElementById("admBhThumb").value.trim();
    const caption = document.getElementById("admBhTitle").value.trim();
    const embedCode = document.getElementById("admBhEmbed").value.trim();
    if (!thumb || !embedCode) return showHeAdminFeedback(t.errBhShort, false);

    const keywords318 = (typeof heReadKeywords318 === "function") ? heReadKeywords318("admBhKeywords") : "";
    heLiveConfig.addedBaahubaliShorts.push({ thumb, caption: caption || "Baahubali Short", embedCode, keywords: keywords318 });
logHeActivity("Add", "Baahubali 2D", caption || "Baahubali Short", "Added Baahubali 2D video" + (keywords318 ? " | Keywords: " + keywords318 : ""), { previewImg: thumb, videoEmbed: embedCode, videoType: "facebook", keywords: keywords318 });
    applyHeLiveConfigToSite(heLiveConfig);
    const ok = await saveHeLiveConfig();
    showHeAdminFeedback(ok ? t.okBhShort : t.syncFail, ok);
}
function renderHeAdminAnalyticsBoxes() {
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const draw = (boxId, key) => {
        const box = document.getElementById(boxId);
        if (!box) return;
        const st = heGlobalAnalytics[key] || { views: 0, totalWatchSec: 0 };
        const avg = st.views > 0 ? (st.totalWatchSec / st.views) : 0;
        box.innerHTML = `
            <span class="he-analytics-pill">👁️ ${isBN ? "ভিউ" : "Views"}: <strong>${st.views}</strong></span>
            <span class="he-analytics-pill">⏱️ ${isBN ? "গড় দেখার সময়" : "Avg Watch"}: <strong>${formatHeWatchTime(avg)}</strong></span>
        `;
    };
    draw("admBhFullAnalyticsBox", "bhFull");
}
window._heAdmInlineControllers = window._heAdmInlineControllers || {};
window._heAdmInlinePlaying = window._heAdmInlinePlaying || {};
window._heAdmInlineBound = false;
window._heActiveAdmInlineKey = "";
window._heAdmInlineHideTimers = window._heAdmInlineHideTimers || {};
window._heAdmInlineScrubbing = window._heAdmInlineScrubbing || {};
function heWakeAdmInlineBar(k) {
    const bar = document.getElementById('heAdmInlineBottomBar_' + k);
    if (bar) bar.classList.remove('hidden-ctrl');
    if (window._heAdmInlineHideTimers[k]) { clearTimeout(window._heAdmInlineHideTimers[k]); window._heAdmInlineHideTimers[k] = null; }
    if (!window._heAdmInlineScrubbing[k]) {
        window._heAdmInlineHideTimers[k] = setTimeout(() => {
            if (!window._heAdmInlineScrubbing[k]) {
                const b = document.getElementById('heAdmInlineBottomBar_' + k);
                if (b) b.classList.add('hidden-ctrl');
            }
        }, 5000);
    }
}
function heEnsureAdmInlineFbBound() {
    if (window._heAdmInlineBound || !window.FB || !window.FB.Event) return;
    window._heAdmInlineBound = true;
    window.FB.Event.subscribe('xfbml.ready', function(msg) {
        if (!msg || msg.type !== 'video' || !msg.id) return;
        ["bhFull", "rockSong"].forEach(k => {
            if (msg.id === 'heAdmInlineFb_' + k) {
                window._heAdmInlineControllers[k] = msg.instance;
                try { msg.instance.unmute(); msg.instance.setVolume(1); msg.instance.play(); } catch(e) {}
                try {
                    msg.instance.subscribe('startedPlaying', () => { try { msg.instance.unmute(); msg.instance.setVolume(1); } catch(e) {} window._heAdmInlinePlaying[k] = true; heWakeAdmInlineBar(k); });
                    msg.instance.subscribe('paused', () => { window._heAdmInlinePlaying[k] = false; heWakeAdmInlineBar(k); });
                } catch(e) {}
            }
        });
    });
}
function heAdmInlineTogglePlay(k) {
    window._heActiveAdmInlineKey = k;
    const c = window._heAdmInlineControllers[k];
    if (!c) return;
    try {
        if (c.isMuted && c.isMuted()) { c.unmute(); c.setVolume(1); }
        if (window._heAdmInlinePlaying[k]) { c.pause(); window._heAdmInlinePlaying[k] = false; }
        else { c.play(); window._heAdmInlinePlaying[k] = true; }
    } catch(e) {}
}
function heAdmInlineSeek(k, delta) {
    window._heActiveAdmInlineKey = k;
    const c = window._heAdmInlineControllers[k];
    if (!c) return;
    try {
        const cur = Number(c.getCurrentPosition() || 0);
        c.seek(Math.max(0, cur + delta));
    } catch(e) {}
}
function heMountAdmInlinePlayer(key, embed) {
    const stage = document.getElementById('heAdmInlineStage_' + key);
    if (!stage || !embed) return;
    window._heActiveAdmInlineKey = key;
    window._heAdmInlineControllers[key] = null;
    const href = (typeof extractFbVideoHref === 'function') ? extractFbVideoHref(embed) : '';
    stage.innerHTML = `
        <div id="heAdmInlineSlot_${key}" style="width:100%;height:100%;"></div>
        <div class="bh-full-top-blocker" onclick="event.stopPropagation()"></div>
        <div class="bh-full-tap-shield" id="heAdmInlineShield_${key}" title="Tap to Play/Pause, double-tap left/right to skip"></div>
        <div class="he-pro-bottom-bar" id="heAdmInlineBottomBar_${key}" onclick="event.stopPropagation()">
            <button type="button" class="he-pro-mini-play" id="heAdmInlinePlayBtn_${key}" onclick="heAdmInlineTogglePlay('${key}'); heWakeAdmInlineBar('${key}');">❚❚</button>
            <div class="he-pro-scrub-track" id="heAdmInlineScrub_${key}">
                <div class="he-pro-scrub-fill" id="heAdmInlineFill_${key}"><div class="he-pro-scrub-thumb"></div></div>
            </div>
            <span class="he-pro-time-text" id="heAdmInlineTime_${key}">0:00 / 0:00</span>
        </div>
    `;
    stage.addEventListener('mousemove', () => heWakeAdmInlineBar(key));
    stage.addEventListener('pointerdown', () => heWakeAdmInlineBar(key));
    let lastTap = 0, lastSide = '', tapTimer = null;
    const shield = document.getElementById('heAdmInlineShield_' + key);
    if (shield) {
        shield.addEventListener('pointerup', (e) => {
            heWakeAdmInlineBar(key);
            const r = shield.getBoundingClientRect();
            const cx = (e.changedTouches && e.changedTouches.length) ? e.changedTouches[0].clientX : e.clientX;
            const side = (cx - r.left) < (r.width / 2) ? 'left' : 'right';
            const now = Date.now();
            if (now - lastTap < 360 && side === lastSide) {
                if (tapTimer) { clearTimeout(tapTimer); tapTimer = null; }
                lastTap = now;
                heAdmInlineSeek(key, side === 'right' ? 5 : -5);
                return;
            }
            lastTap = now; lastSide = side;
            if (tapTimer) clearTimeout(tapTimer);
            tapTimer = setTimeout(() => { tapTimer = null; heAdmInlineTogglePlay(key); }, 230);
        });
    }
    window._heAdmInlineScrubbing[key] = false;
    heBindProScrubber('heAdmInlineScrub_' + key, () => {
        const c = window._heAdmInlineControllers[key];
        try { return c ? Number(c.getDuration() || 0) : 0; } catch(e) { return 0; }
    }, (sec) => {
        const c = window._heAdmInlineControllers[key];
        if (c) { try { c.seek(sec); } catch(e) {} }
    }, (isScrub) => {
        window._heAdmInlineScrubbing[key] = isScrub;
        heWakeAdmInlineBar(key);
    });
    heWakeAdmInlineBar(key);
    if (window['_heAdmInt_' + key]) clearInterval(window['_heAdmInt_' + key]);
    window['_heAdmInt_' + key] = setInterval(() => {
        const c = window._heAdmInlineControllers[key];
        if (!c) return;
        let cur = 0, dur = 0;
        try { cur = Number(c.getCurrentPosition() || 0); dur = Number(c.getDuration() || 0); } catch(e) {}
        const fill = document.getElementById('heAdmInlineFill_' + key);
        const timeEl = document.getElementById('heAdmInlineTime_' + key);
        const pBtn = document.getElementById('heAdmInlinePlayBtn_' + key);
        if (fill && dur > 0) fill.style.width = Math.min(100, Math.max(0, (cur / dur) * 100)) + '%';
        if (timeEl) timeEl.textContent = `${heProFmtTime(cur)} / ${heProFmtTime(dur)}`;
        if (pBtn) pBtn.textContent = window._heAdmInlinePlaying[key] ? '❚❚' : '▶';
    }, 500);
    const slot = document.getElementById('heAdmInlineSlot_' + key);
    if (slot && window.FB && window.FB.XFBML && href) {
        heEnsureAdmInlineFbBound();
        slot.innerHTML = `<div class="fb-video" id="heAdmInlineFb_${key}" data-href="${href}" data-width="${stage.clientWidth || 360}" data-autoplay="true" data-allowfullscreen="false" data-show-text="false" data-lazy="false"></div>`;
        try { window.FB.XFBML.parse(slot); } catch(e) { slot.innerHTML = prepareFacebookEmbedHtml(embed, 0); }
    } else if (slot) {
        slot.innerHTML = prepareFacebookEmbedHtml(embed, 0);
    }
}

function renderHeSingleVideoAdminPreviews() {
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const renderOne = (key, boxId, embed, thumb, title, delFn) => {
        const box = document.getElementById(boxId);
        if (!box) return;
        if (!embed || !embed.trim()) { box.innerHTML = ""; return; }
        const href = (typeof extractFbVideoHref === "function") ? extractFbVideoHref(embed) : "";
        const safeThumb = (thumb || "").trim();
        box.innerHTML = `
            <div class="he-single-vid-preview-card">
                <div class="he-single-vid-preview-top">
                    <span style="font-size:12px;font-weight:800;opacity:0.9;">🎬 ${title}</span>
                    <div class="he-single-vid-actions">
                        <button type="button" class="he-mini-btn" onclick="openHeEditModal('${key}', 0)" title="${isBN ? 'এডিট করুন' : 'Edit'}">✏️</button>
                        <button type="button" class="he-mini-btn danger" onclick="${delFn}" title="${isBN ? 'রিসাইকেল বিনে সরান' : 'Move to Recycle Bin'}">♻️</button>
                    </div>
                </div>
                <div class="he-adm-inline-stage" id="heAdmInlineStage_${key}">
                    ${safeThumb ? `<img src="${safeThumb.replace(/"/g, '&quot;')}" alt="Thumbnail" style="width:100%;height:100%;object-fit:cover;display:block;">` : `<div style="width:100%;height:100%;background:#111;"></div>`}
                    <button type="button" class="bh-full-center-btn" style="width:48px;height:48px;font-size:18px;" onclick="event.stopPropagation(); heMountAdmInlinePlayer('${key}', ${key === 'bhFull' ? 'BAAHUBALI_FULL_EPISODE_EMBED_CODE' : 'ROCK_SONG_EMBED_CODE'})" title="${isBN ? 'এখানেই প্লে করুন' : 'Play Inline'}">▶</button>
                </div>
            </div>
        `;
    };
    renderOne("bhFull", "admBhFullSavedPreview", BAAHUBALI_FULL_EPISODE_EMBED_CODE, BAAHUBALI_FULL_EPISODE_THUMB, isBN ? "বাহুবলী 2D ফুল এপিসোড" : "Baahubali 2D Full Episode", "admDeleteBaahubaliFullEp()");
    renderOne("rockSong", "admRockSavedPreview", ROCK_SONG_EMBED_CODE, ROCK_SONG_THUMB, isBN ? "কমিক রক সং" : "Comic Rock Song", "admDeleteRockSong()");
    renderHeAdminAnalyticsBoxes();
}
function openHeAdminRockPreview() {
    if (!ROCK_SONG_EMBED_CODE) return;
    const modal = document.getElementById("welcomeVideoModal");
    const content = document.getElementById("welcomeVideoModalContent");
    const holder = document.getElementById("welcomeIframeHolder");
    if (!modal || !content || !holder) return;
    if (modal.parentElement !== document.body) document.body.appendChild(modal);
    isWelcomePopupMode = false;
    modal.classList.remove("popup-mode");
    modal.classList.add("he-preview-on-top", "active");
    content.classList.remove("fullscreen-mode");
    if (typeof resetWelcomePopupInlineStyles === "function") resetWelcomePopupInlineStyles(content);
    holder.innerHTML = prepareFacebookEmbedHtml(ROCK_SONG_EMBED_CODE, 0);
    if (typeof showHePreviewBanner === "function") showHePreviewBanner(true);
}

async function admSaveBaahubaliFullEp() {
    const t = getHeAdminLang();
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const embed = document.getElementById("admBhFullEmbed").value.trim();
    const thumb = (document.getElementById("admBhFullThumb")?.value || "").trim();
    if (!embed) return showHeAdminFeedback(t.errBhFull, false);
    if (typeof window.hasHePendingImgbbFile === "function" && window.hasHePendingImgbbFile("admBhFullThumb")) {
        return showHeAdminFeedback(isBN ? "⚠️ আগে থাম্বনেইল ছবির পাশের ✓ (সবুজ টিক) বাটনে চাপ দিয়ে আপলোড কনফার্ম করুন!" : "⚠️ Please click the ✓ button next to the Thumbnail first to confirm upload!", false);
    }
    if (!thumb) {
        return showHeAdminFeedback(isBN ? "⚠️ দয়া করে আগে একটি থাম্বনেইল ছবি আপলোড বা লিংক দিন!" : "⚠️ Please upload or enter a Thumbnail URL before saving!", false);
    }
    heLiveConfig.baahubaliFullEmbed = embed;
    heLiveConfig.baahubaliFullThumb = thumb;
    heLiveConfig.bhFullFullscreenEnabled = Boolean(document.getElementById("admBhFullFsToggle")?.checked);
    heLiveConfig.bhFullPopupEnabled = Boolean(document.getElementById("admBhFullPopupToggle")?.checked);
    if (typeof logHeActivity === "function") {
        logHeActivity("Save", "Baahubali Full Episode", "Baahubali Full Episode Embed", "Updated Baahubali Full Episode embed & settings", { videoEmbed: embed, videoType: "facebook", previewImg: thumb });
    }
    applyHeLiveConfigToSite(heLiveConfig);
    const ok = await saveHeLiveConfig();
    showHeAdminFeedback(ok ? t.okBhFull : t.syncFail, ok);
}
async function admSaveCustomTitles() {
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const gv = id => (document.getElementById(id)?.value || "").trim();
    const rockLabelEn = gv("admTitleRockLabelEn");
    const rockLabelBn = gv("admTitleRockLabelBn");
    heLiveConfig.customTitles = Object.assign({}, heLiveConfig.customTitles || {}, { /* v3.36 keep game settings/logo/billboards/games list */
        bhHeadingEn: gv("admTitleBhHeadingEn"),
        bhHeadingBn: gv("admTitleBhHeadingBn"),
        bhLabelEn: gv("admTitleBhLabelEn"),
        bhLabelBn: gv("admTitleBhLabelBn"),
        rockHeadingEn: gv("admTitleRockHeadingEn"),
        rockHeadingBn: gv("admTitleRockHeadingBn"),
        rockLabelEn: rockLabelEn,
        rockLabelBn: rockLabelBn,
        welHeadingEn: gv("admTitleWelHeadingEn"),
        welHeadingBn: gv("admTitleWelHeadingBn")
    });
    if (Array.isArray(heLiveConfig.rockVideos) && heLiveConfig.rockVideos.length > 0 && (rockLabelEn || rockLabelBn)) {
        heLiveConfig.rockVideos = heLiveConfig.rockVideos.map((v, i) => {
            if (i !== 0) return v;
            return Object.assign({}, v, {
                labelEn: rockLabelEn || v.labelEn || "Rock Song",
                labelBn: rockLabelBn || v.labelBn || "রক সং"
            });
        });
    }
    if (typeof rockPlayerMounted !== "undefined" && rockPlayerMounted && typeof rockPopupActive !== "undefined" && !rockPopupActive) {
        rockPlayerMounted = false;
    }
    const rockDrawer = document.getElementById("heRockTitlesDrawer");
    if (rockDrawer) rockDrawer.classList.remove("open");
    if (typeof logHeActivity === "function") {
        logHeActivity("Save", "Titles & Labels", "Global Page Titles", "Updated custom page titles & pill labels");
    }
    applyHeLiveConfigToSite(heLiveConfig);
    const ok = await saveHeLiveConfig();
    showHeAdminFeedback(ok ? (isBN ? "✅ সব টাইটেল ও লেবেল গ্লোবালি সেভ হয়েছে!" : "✅ All titles & labels saved globally!") : getHeAdminLang().syncFail, ok);
}
async function admSaveRockSong() {
    const t = getHeAdminLang();
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const embed = (document.getElementById("admRockEmbed")?.value || "").trim();
    const thumb = (document.getElementById("admRockThumb")?.value || "").trim();
    const allowFs = Boolean(document.getElementById("admRockFsToggle")?.checked);
    const allowPop = Boolean(document.getElementById("admRockPopupToggle")?.checked);
    const isNew = Boolean(document.getElementById("admRockIsNewToggle")?.checked);
    if (!embed) return showHeAdminFeedback(isBN ? "⚠️ রক সং ভিডিওর Facebook Embed কোড দিন!" : "⚠️ Please paste the Rock Song Facebook Embed code!", false);
    if (typeof window.hasHePendingImgbbFile === "function" && window.hasHePendingImgbbFile("admRockThumb")) {
        return showHeAdminFeedback(isBN ? "⚠️ আগে রক সং থাম্বনেইলের ✓ বাটনে চাপ দিয়ে আপলোড কনফার্ম করুন!" : "⚠️ Please click the ✓ button next to the Rock Song Thumbnail first!", false);
    }
    if (!thumb) return showHeAdminFeedback(isBN ? "⚠️ দয়া করে রক সং থাম্বনেইল ছবি আপলোড বা লিংক দিন!" : "⚠️ Please upload or enter a Rock Song Thumbnail URL!", false);

    heLiveConfig.rockSongEmbed = embed;
    heLiveConfig.rockSongThumb = thumb;
    heLiveConfig.rockFullscreenEnabled = allowFs;
    heLiveConfig.rockPopupEnabled = allowPop;
    heLiveConfig.rockIsNew = isNew;
    const vList = getHeRockVideosList().map(x => Object.assign({}, x));
    const ct = heLiveConfig.customTitles || {};
    if (vList.length) {
        vList[0] = Object.assign({}, vList[0], { embed, thumb, allowFs, allowPopup, isNew });
    } else {
        vList.push({ id: "rock_0", embed, thumb, labelEn: ct.rockLabelEn || "Rock Song", labelBn: ct.rockLabelBn || "রক সং", allowFs, allowPopup, isNew });
    }
    heLiveConfig.rockVideos = vList;
    if (typeof logHeActivity === "function") {
        logHeActivity("Save", "Rock Song", "Comic Rock Song", "Updated Rock Song video & settings", { videoEmbed: embed, videoType: "facebook", previewImg: thumb });
    }
    applyHeLiveConfigToSite(heLiveConfig);
    const ok = await saveHeLiveConfig();
    showHeAdminFeedback(ok ? (isBN ? "✅ রক সং সেভ ও পাবলিশ হয়েছে!" : "✅ Rock Song saved & published!") : t.syncFail, ok);
}
async function admAddNewRockVideo() {
    const t = getHeAdminLang();
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const labelEn = (document.getElementById("admRockNewLabelEn")?.value || "").trim() || "Rock Song";
    const labelBn = (document.getElementById("admRockNewLabelBn")?.value || "").trim() || "রক সং";
    const embed = (document.getElementById("admRockNewEmbed")?.value || "").trim();
    if (!embed) return showHeAdminFeedback(isBN ? "⚠️ নতুন ভিডিওর Facebook Embed কোড দিন!" : "⚠️ Please paste the Facebook Embed code!", false);
    if (typeof window.hasHePendingImgbbFile === "function" && window.hasHePendingImgbbFile("admRockNewThumb") && typeof window.uploadHePendingImgbbFile === "function") {
        const uploadedUrl = await window.uploadHePendingImgbbFile("admRockNewThumb");
        if (!uploadedUrl) return showHeAdminFeedback(isBN ? "⚠️ থাম্বনেইল আপলোড ব্যর্থ হয়েছে, আবার চেষ্টা করুন!" : "⚠️ Thumbnail upload failed, please try again!", false);
    }
    const thumb = (document.getElementById("admRockNewThumb")?.value || "").trim();
    const allowFs = Boolean(document.getElementById("admRockNewFsToggle")?.checked);
    const allowPop = Boolean(document.getElementById("admRockNewPopupToggle")?.checked);
    const isNew = Boolean(document.getElementById("admRockNewBadgeToggle")?.checked);
    const vList = getHeRockVideosList().map(x => Object.assign({}, x));
    const keywords318 = (typeof heReadKeywords318 === "function") ? heReadKeywords318("admRockNewKeywords") : "";
    vList.unshift({ id: "rock_" + Date.now(), embed, thumb, labelEn, labelBn, allowFs, allowPopup: allowPop, isNew, keywords: keywords318 });
    heLiveConfig.rockVideos = vList;
    heLiveConfig.rockSongEmbed = embed;
    heLiveConfig.rockSongThumb = thumb;
    heLiveConfig.rockFullscreenEnabled = allowFs;
    heLiveConfig.rockPopupEnabled = allowPop;
    heLiveConfig.rockIsNew = isNew;
    ROCK_SONG_EMBED_CODE = embed;
    ROCK_SONG_THUMB = thumb;
    if (typeof rockPlayerMounted !== "undefined" && rockPlayerMounted) {
        if (typeof rockFbController !== "undefined" && rockFbController) { try { rockFbController.pause(); } catch(e){} rockFbController = null; }
        rockPlayerMounted = false;
        rockSavedTime = 0;
        rockActiveIdx = 0;
    }
    ["admRockNewLabelEn", "admRockNewLabelBn", "admRockNewEmbed", "admRockNewThumb"].forEach(id => {
        const el = document.getElementById(id); if (el) el.value = "";
    });
    if (typeof window.clearHeImgbbPreview === "function") window.clearHeImgbbPreview("admRockNewThumb");
    const drawer = document.getElementById("heRockAddVideoDrawer");
    if (drawer) drawer.classList.remove("open");
    if (typeof logHeActivity === "function") {
        logHeActivity("Add", "Rock Song", labelEn, "Added new Rock Song video" + (keywords318 ? " | Keywords: " + keywords318 : ""), { videoEmbed: embed, videoType: "facebook", previewImg: thumb, keywords: keywords318 });
    }
    applyHeLiveConfigToSite(heLiveConfig);
    const ok = await saveHeLiveConfig();
    showHeAdminFeedback(ok ? (isBN ? "✅ নতুন রক সং ভিডিও উপরে যোগ ও পাবলিশ হয়েছে!" : "✅ New Rock Song video published at the top!") : t.syncFail, ok);
}
function admDeleteRockVideoAt(idx) {
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const vList = getHeRockVideosList().map(x => Object.assign({}, x));
    if (idx < 0 || idx >= vList.length) return;
    requestHeDeleteWithConfirm(async () => {
        const removed = vList.splice(idx, 1)[0];
        heLiveConfig.rockVideos = vList;
        if (vList.length) {
            heLiveConfig.rockSongEmbed = vList[0].embed || "";
            heLiveConfig.rockSongThumb = vList[0].thumb || "";
            heLiveConfig.rockFullscreenEnabled = Boolean(vList[0].allowFs);
            heLiveConfig.rockPopupEnabled = Boolean(vList[0].allowPopup);
            heLiveConfig.rockIsNew = Boolean(vList[0].isNew);
        } else {
            heLiveConfig.rockSongEmbed = "";
            heLiveConfig.rockSongThumb = "";
        }
        ROCK_SONG_EMBED_CODE = heLiveConfig.rockSongEmbed;
        ROCK_SONG_THUMB = heLiveConfig.rockSongThumb;
        if (typeof logHeActivity === "function") {
            logHeActivity("Delete", "Rock Song", (removed && removed.labelEn) || "Rock Song", "Removed Rock Song video", { previewImg: removed && removed.thumb });
        }
        applyHeLiveConfigToSite(heLiveConfig);
        const ok = await saveHeLiveConfig();
        showHeAdminFeedback(ok ? (isBN ? "✅ রক সং ভিডিও মুছে ফেলা হয়েছে!" : "✅ Rock Song video removed!") : getHeAdminLang().syncFail, ok);
    });
}

function renderHeRockAdminLivePreview() {
    const box = document.getElementById("heRockAdminLivePreview");
    if (!box) return;
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const ct = (typeof heLiveConfig !== "undefined" && heLiveConfig.customTitles) ? heLiveConfig.customTitles : {};
    const liveH = isBN
        ? ((document.getElementById("admTitleRockHeadingBn")?.value || "").trim() || ct.rockHeadingBn || ct.rockHeadingEn || "কমিক রক সং")
        : ((document.getElementById("admTitleRockHeadingEn")?.value || "").trim() || ct.rockHeadingEn || ct.rockHeadingBn || "COMIC ROCK SONG");
    const vList = getHeRockVideosList();
    const livePillEn = (document.getElementById("admTitleRockLabelEn")?.value || "").trim();
    const livePillBn = (document.getElementById("admTitleRockLabelBn")?.value || "").trim();
    const cardsHtml = vList.length ? vList.map((item, i) => {
        const pill = isBN
            ? ((i === 0 && livePillBn) ? livePillBn : (item.labelBn || item.labelEn || ct.rockLabelBn || "রক সং"))
            : ((i === 0 && livePillEn) ? livePillEn : (item.labelEn || item.labelBn || ct.rockLabelEn || "Rock Song"));
        const safeThumb = (item.thumb || "").replace(/"/g, "&quot;");
        const newBadge = item.isNew ? `<div class="rock-song-new-badge" style="transform:scale(0.85);transform-origin:top right;"><span class="rock-song-new-star">✦</span><span>${isBN ? "নতুন" : "NEW"}</span></div>` : "";
        return `
            <div class="he-rock-admin-card" data-rock-idx="${i}">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap;">
                    <div style="display:flex;align-items:center;gap:8px;">
                       <div class="bh-full-ep-label" style="margin:0;display:inline-flex;">${String(pill).replace(/</g, "&lt;")}</div>
                        <button type="button" class="he-icon-action-btn" onclick="openHeEditModal('rockSong', ${i})" title="${isBN ? "এই ভিডিও এডিট করুন" : "Edit this video"}">✏️</button>
                        ${vList.length > 1 ? `<button type="button" class="he-drag-handle" style="position:relative;top:auto;left:auto;flex:0 0 auto;" onclick="event.stopPropagation();" title="${isBN ? "টেনে ধরে স্থান পরিবর্তন করুন" : "Drag to reorder"}" aria-label="${isBN ? "টেনে ধরে স্থান পরিবর্তন করুন" : "Drag to reorder"}">⠿</button>` : ""}
                    </div>
                    <button type="button" class="he-mini-btn danger" onclick="admDeleteRockVideoAt(${i})" title="${isBN ? "মুছে ফেলুন" : "Delete"}">🗑️</button>
                </div>
                <div style="position:relative;width:100%;aspect-ratio:16/9;border-radius:12px;overflow:hidden;background:#050505;">
                    ${safeThumb ? `<img src="${safeThumb}" style="width:100%;height:100%;object-fit:cover;display:block;">` : ""}
                    ${newBadge}
                    <div class="bh-full-center-btn" style="width:46px;height:46px;font-size:18px;pointer-events:none;">▶</div>
                </div>
            </div>
        `;
    }).join("") : `<div style="text-align:center;padding:18px;opacity:0.75;font-size:13px;">${isBN ? "এখনো কোনো রক সং ভিডিও যোগ করা হয়নি" : "No Rock Song videos added yet"}</div>`;

    box.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
            <span style="font-size:11px;font-weight:800;opacity:0.8;text-transform:uppercase;letter-spacing:0.8px;">👁️ ${isBN ? "ওয়েবসাইট লাইভ প্রিভিউ (টেনে ক্রম সাজান)" : "Website Live Preview (Drag to Reorder)"}</span>
        </div>
        <div style="display:flex;align-items:center;justify-content:center;gap:8px;margin-bottom:12px;">
            <div class="rock-comic-title" style="font-size:20px;margin:0;width:auto;">${String(liveH).replace(/</g, "&lt;")}</div>
            <button type="button" class="he-icon-action-btn" onclick="document.getElementById('heRockTitlesDrawer').classList.add('open');document.getElementById('${isBN ? "admTitleRockHeadingBn" : "admTitleRockHeadingEn"}')?.focus();" title="${isBN ? "হেডিং এডিট করুন" : "Edit heading"}">✏️</button>
        </div>
        <div id="heRockPreviewList">${cardsHtml}</div>
    `;
    bindHeRockMoveDrag();
}

function bindHeRockDragDrop() {
    const listEl = document.getElementById("heRockPreviewList");
    if (!listEl || listEl.dataset.heRockDragBound === "1") return;
    listEl.dataset.heRockDragBound = "1";
    let dragState = null;

    const cleanup = () => {
        if (!dragState) return;
        if (dragState.src) dragState.src.classList.remove("is-dragging");
        if (dragState.over) dragState.over.classList.remove("drag-over");
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        window.removeEventListener("pointercancel", onUp);
        dragState = null;
    };
    const onMove = (e) => {
        if (!dragState || e.pointerId !== dragState.pid) return;
        const el = document.elementFromPoint(e.clientX, e.clientY);
        const card = el ? el.closest(".he-rock-admin-card") : null;
        if (dragState.over && dragState.over !== card) dragState.over.classList.remove("drag-over");
        if (card && card !== dragState.src) {
            dragState.over = card;
            card.classList.add("drag-over");
        } else {
            dragState.over = null;
        }
    };
    const onUp = async () => {
        if (!dragState) return;
        const fromIdx = Number(dragState.src?.dataset?.rockIdx);
        const toIdx = dragState.over ? Number(dragState.over.dataset.rockIdx) : -1;
        cleanup();
        if (!isNaN(fromIdx) && !isNaN(toIdx) && toIdx >= 0 && fromIdx !== toIdx) {
            const vList = getHeRockVideosList().map(x => Object.assign({}, x));
            const [moved] = vList.splice(fromIdx, 1);
            vList.splice(toIdx, 0, moved);
            heLiveConfig.rockVideos = vList;
            if (vList[0]) {
                heLiveConfig.rockSongEmbed = vList[0].embed || "";
                heLiveConfig.rockSongThumb = vList[0].thumb || "";
                heLiveConfig.rockFullscreenEnabled = Boolean(vList[0].allowFs);
                heLiveConfig.rockPopupEnabled = Boolean(vList[0].allowPopup);
                heLiveConfig.rockIsNew = Boolean(vList[0].isNew);
                ROCK_SONG_EMBED_CODE = heLiveConfig.rockSongEmbed;
                ROCK_SONG_THUMB = heLiveConfig.rockSongThumb;
            }
            applyHeLiveConfigToSite(heLiveConfig);
            await saveHeLiveConfig();
        }
    };
    listEl.addEventListener("pointerdown", (e) => {
        const handle = e.target.closest(".he-rock-drag-handle");
        if (!handle) return;
        const card = handle.closest(".he-rock-admin-card");
        if (!card) return;
        e.preventDefault();
        dragState = { pid: e.pointerId, src: card, over: null };
        card.classList.add("is-dragging");
        window.addEventListener("pointermove", onMove, { passive: false });
        window.addEventListener("pointerup", onUp);
        window.addEventListener("pointercancel", onUp);
    });
}
function admDeleteRockSong() {
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const currentEmbed = (heLiveConfig && heLiveConfig.rockSongEmbed) ? heLiveConfig.rockSongEmbed.trim() : ROCK_SONG_EMBED_CODE.trim();
    if (!currentEmbed) return showHeAdminFeedback(isBN ? "ℹ️ রিসাইকেল বিনে সরানোর মতো কোনো রক সং নেই।" : "ℹ️ No Rock Song is set.", false);
    requestHeDeleteWithConfirm(async () => {
        const currentThumb = (heLiveConfig && heLiveConfig.rockSongThumb) ? heLiveConfig.rockSongThumb.trim() : ROCK_SONG_THUMB.trim();
        moveItemToHeRecycleBin("rockSong", { title: "Comic Rock Song", embedCode: currentEmbed, thumb: currentThumb });
        heLiveConfig.rockSongEmbed = "";
        heLiveConfig.rockSongThumb = "";
        const ta = document.getElementById("admRockEmbed"); if (ta) ta.value = "";
        const th = document.getElementById("admRockThumb"); if (th) th.value = "";
        if (typeof logHeActivity === "function") {
            logHeActivity("Moved to Recycle Bin", "Rock Song", "Comic Rock Song", "Moved to Recycle Bin", { videoEmbed: currentEmbed, videoType: "facebook" });
        }
        applyHeLiveConfigToSite(heLiveConfig);
        const ok = await saveHeLiveConfig();
        showHeAdminFeedback(ok ? (isBN ? "✅ রক সং রিসাইকেল বিনে পাঠানো হয়েছে!" : "✅ Rock Song moved to Recycle Bin!") : getHeAdminLang().syncFail, ok);
    });
}
function updateHeGalleryLiveCardPreview() {
    const box = document.getElementById("heGalleryLiveCardPreview");
    if (!box) return;
    const inp = document.getElementById("admPhotoImg");
    const img = ((inp?.value || "").trim()) || ((inp?.dataset?.heStagedUrl || "").trim());
    const cap = (document.getElementById("admPhotoCap")?.value || "").trim();
    const date = (document.getElementById("admPhotoDate")?.value || "").trim();
    const time = (document.getElementById("admPhotoTime")?.value || "").trim();
    if (!img && !cap && !date && !time) {
        box.style.display = "none";
        box.innerHTML = "";
        return;
    }
    box.style.display = "block";
    const safeImg = img ? `<div class="collection-card" onclick="openHeDraftFullscreen('photo')" title="Click to preview fullscreen &amp; test music" style="width:100%;max-width:260px;height:auto;margin:0 auto 10px auto;cursor:pointer;"><div class="inner-img" style="height:auto;"><img src="${img.replace(/"/g, "&quot;")}" alt="Preview" style="width:100%;height:auto;max-height:260px;object-fit:contain;display:block;" onerror="this.closest('.collection-card').style.display='none'"></div></div>` : "";
    const safeCap = cap ? `<div class="post-caption" style="display:block;width:100%;max-width:100%;box-sizing:border-box;white-space:normal;overflow-wrap:anywhere;word-break:break-word;margin-bottom:6px;text-align:left;cursor:default;">${cap.replace(/</g, "&lt;")}</div>` : "";
    const safeDate = date ? `<span class="post-date">${date.replace(/</g, "&lt;")}</span>` : "";
    const safeTime = time ? `<span class="post-time">${time.replace(/</g, "&lt;")}</span>` : "";
    const safeDt = (safeDate || safeTime) ? `<div class="post-datetime" style="text-align:left;max-width:100%;overflow-wrap:anywhere;">${safeDate}${safeTime}</div>` : "";
    box.innerHTML = `<div style="width:100%;max-width:340px;margin:0 auto;text-align:left;">${safeImg}${safeCap}${safeDt}</div>`;
}
function openHeGalleryStep2() {
    const t = getHeAdminLang();
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const img = (document.getElementById("admPhotoImg")?.value || "").trim();
    const cap = (document.getElementById("admPhotoCap")?.value || "").trim();
    if (!img || !cap) return showHeAdminFeedback(t.errPhoto, false);
    const box = document.getElementById("heGalleryStep2Filters");
    if (box && typeof getHeFilterBarConfig === "function") {
        const filters = getHeFilterBarConfig().filter(f => f.id !== "all");
        box.innerHTML = filters.map(f => `
            <label class="he-check-row" style="margin:0;padding:6px 12px;border-radius:999px;background:rgba(128,128,128,0.14);border:1px solid rgba(255,255,255,0.22);cursor:pointer;">
                <input type="checkbox" class="he-gstep2-filt-cb" value="${String(f.id).replace(/"/g, "&quot;")}">
                <span>${isBN ? (f.labelBn || f.labelEn || f.id) : (f.labelEn || f.labelBn || f.id)}</span>
            </label>
        `).join("");
    }
    const modal = document.getElementById("heGalleryStep2Modal");
    if (modal) modal.classList.add("active");
}

function closeHeGalleryStep2() {
    const modal = document.getElementById("heGalleryStep2Modal");
    if (modal) modal.classList.remove("active");
}

let heGallerySongSource = "upload";
function selectHeGallerySongSource(src) {
    heGallerySongSource = (["upload", "drive", "yt", "fb"].indexOf(src) >= 0) ? src : "yt";
    if (typeof window.heSong339SyncForm === "function") window.heSong339SyncForm("add", heGallerySongSource);
}

let heEditGallerySongSource = "yt";
function selectHeEditGallerySongSource(src) {
    heEditGallerySongSource = (["upload", "drive", "yt", "fb"].indexOf(src) >= 0) ? src : "yt";
    if (typeof window.heSong339SyncForm === "function") { window.heSong339SyncForm("edit", heEditGallerySongSource); return; }
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const ytBtn = document.getElementById("heEditGalSrcYtBtn");
    const fbBtn = document.getElementById("heEditGalSrcFbBtn");
    const codeLbl = document.getElementById("heEditCodeLabel");
    const codeInp = document.getElementById("heEditCodeInput");
    if (ytBtn) ytBtn.classList.toggle("active", heEditGallerySongSource === "yt");
    if (fbBtn) fbBtn.classList.toggle("active", heEditGallerySongSource === "fb");
    if (codeLbl) {
        codeLbl.textContent = (heEditGallerySongSource === "fb")
            ? (isBN ? "Facebook গানের Embed কোড (<iframe ...>)" : "Facebook Song Embed Code (<iframe ...>)")
            : (isBN ? "গানের YouTube ID / লিংক" : "Song YouTube ID or Link");
    }
    if (codeInp) {
        codeInp.placeholder = (heEditGallerySongSource === "fb")
            ? "Paste Facebook <iframe ...></iframe> code"
            : "e.g. ebZj_nrmH-c";
    }
}

async function admAddNewPhoto() {
    const t = getHeAdminLang();
    const img = document.getElementById("admPhotoImg").value.trim();
    const cap = document.getElementById("admPhotoCap").value.trim();
    let date = document.getElementById("admPhotoDate").value.trim();
    let time = document.getElementById("admPhotoTime").value.trim();
    const keywords = (typeof heNormalizeKeywords318 === "function") ? heNormalizeKeywords318(document.getElementById("admPhotoKeywords")?.value || "") : (document.getElementById("admPhotoKeywords")?.value || "").trim();
    const contentBtn = (document.getElementById("admPhotoContentBtn")?.value || "").trim();
    const publishAt = (typeof window.heSchedParseDhaka322 === "function") ? window.heSchedParseDhaka322(document.getElementById("admPhotoPublishAt")?.value || "") : 0;
    const assignedFilters = Array.from(document.querySelectorAll(".he-gstep2-filt-cb:checked")).map(cb => cb.value);
    const isFbSong = (heGallerySongSource === "fb");
    const galForm339 = (typeof window.heSong339GetForm === "function") ? window.heSong339GetForm("add") : {};
    const ytId = heGallerySongSource === "yt" ? extractYtIdSmart(document.getElementById("admPhotoYt").value) : "";
    const fbEmbed = isFbSong ? (document.getElementById("admPhotoFbEmbed")?.value || "").trim() : "";
    const start = Number(document.getElementById("admPhotoStart").value) || 0;
    const end = Number(document.getElementById("admPhotoEnd").value) || 30;
    if (!img || !cap) return showHeAdminFeedback(t.errPhoto, false);
    const now = new Date();
    if (!date) {
        const y = now.getFullYear();
        const m = String(now.getMonth() + 1).padStart(2, "0");
        const d = String(now.getDate()).padStart(2, "0");
        date = `${y}-${m}-${d}`;
    }
    if (!time) {
        let h = now.getHours();
        const min = String(now.getMinutes()).padStart(2, "0");
        const ampm = h >= 12 ? "PM" : "AM";
        h = h % 12 || 12;
        time = `${h}:${min} ${ampm}`;
    }
    const newPhoto322 = { img, cap, date, time, songSource: heGallerySongSource, ytId, fbEmbed, driveFileId: heGallerySongSource === "drive" ? (galForm339.driveFileId || "") : "", driveName: heGallerySongSource === "drive" ? (galForm339.driveName || "") : "", uploadName: heGallerySongSource === "upload" ? (galForm339.uploadName || "") : "", uploadData: heGallerySongSource === "upload" ? (galForm339.uploadData || "") : "", start, end, keywords, contentBtn, assignedFilters };
    if (publishAt > 0 && publishAt <= Date.now()) {
        /* v3.25: a set schedule in the past must NEVER silently publish now */
        return showHeAdminFeedback((typeof currentLang !== "undefined" && currentLang === "BN")
            ? "⚠️ শিডিউলের সময় পেরিয়ে গেছে — ভবিষ্যতের সময় বেছে নিন। ছবি প্রকাশ হয়নি।"
            : "⚠️ Schedule time is in the past — pick a future time. Photo was NOT published.", false);
    }
    if (publishAt > Date.now()) newPhoto322.publishAt = publishAt;
    heLiveConfig.addedPhotos.unshift(newPhoto322);
    closeHeGalleryStep2();
  if (newPhoto322.publishAt) {
        logHeActivity("Schedule", "Gallery", cap, `Scheduled photo — publishes ${window.heSchedFmtDhaka322(newPhoto322.publishAt)} (Dhaka) | Display date: ${date} ${time} | Filters: [${assignedFilters.join(", ") || "All"}]`, { previewImg: img, keywords: keywords });
    } else {
        logHeActivity("Add", "Gallery", cap, `Added photo (${date} ${time}) | Filters: [${assignedFilters.join(", ") || "All"}]`, { previewImg: img, keywords: keywords });
    }
    applyHeLiveConfigToSite(heLiveConfig);
    const ok = await saveHeLiveConfig();
    const isBN322 = (typeof currentLang !== "undefined" && currentLang === "BN");
    showHeAdminFeedback(ok ? (newPhoto322.publishAt
        ? (isBN322 ? `🕒 ছবি শিডিউল হয়েছে — ${window.heSchedFmtDhaka322(newPhoto322.publishAt)}-এ প্রকাশ হবে (ঢাকার সময়)।` : `🕒 Photo scheduled — publishes ${window.heSchedFmtDhaka322(newPhoto322.publishAt)} (Dhaka time).`)
        : t.okPhoto) : t.syncFail, ok);
    if (ok && newPhoto322.publishAt) { const sEl = document.getElementById("admPhotoPublishAt"); if (sEl) sEl.value = ""; }
}
async function admChangePin() {
    const t = getHeAdminLang();
    const oldPin = document.getElementById("admOldPin").value;
    const master = document.getElementById("admMasterKey").value;
    const newPin = document.getElementById("admNewPin").value;
    const msg = document.getElementById("admPinChangeMsg");
    if (!(await hePinMatches(oldPin, false))) {
        msg.style.color = "#ef4444";
        msg.textContent = t.errOldPin;
        return showHeAdminFeedback(t.errOldPin, false);
    }
    if (!(await heVerifierCheck(HONEY_MASTER_V, master, false))) {
        msg.style.color = "#ef4444";
        msg.textContent = t.errMaster;
        return showHeAdminFeedback(t.errMaster, false);
    }
    if (!newPin || newPin.length > 20) {
        msg.style.color = "#ef4444";
        msg.textContent = t.errNewPin;
        return showHeAdminFeedback(t.errNewPin, false);
    }
    heLiveConfig.pinV = await heVerifierMake(newPin);
    if (typeof logHeActivity === "function") {
        logHeActivity("PIN Change", "Security", "Admin PIN Updated", "Security PIN was changed (PIN hidden for security)");
    }
    const ok = await saveHeLiveConfig();
    msg.style.color = ok ? "#22c55e" : "#ef4444";
    msg.textContent = ok ? t.okPinChanged : t.syncFail;
    showHeAdminFeedback(ok ? t.okPinChanged : t.syncFail, ok);
    if (ok) {
        document.getElementById("admOldPin").value = "";
        document.getElementById("admMasterKey").value = "";
        document.getElementById("admNewPin").value = "";
    }
}
/* ===== ADMIN FULL-PAGE WALLPAPER + DRAFT PREVIEW SYSTEM ===== */
function syncHeAdminWallpaperBg() {
    const bgImg = document.getElementById("heAdminBgWallpaper");
    const mainCover = document.querySelector(".bottom-cover-photo-wrap img.he-slide-active") || document.querySelector(".bottom-cover-photo-wrap img");
    if (bgImg && mainCover && mainCover.src) {
        bgImg.src = mainCover.src;
    }
}
function showHePreviewBanner(isVideo) {
    const banner = document.getElementById("hePreviewModeBanner");
    const txt = document.getElementById("hePreviewModeBannerText");
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    if (txt) {
        txt.textContent = isVideo
            ? (isBN ? "প্রিভিউ ভিডিও" : "Preview Video")
            : (isBN ? "প্রিভিউ" : "Preview");
    }
    if (banner) banner.classList.add("active");
    document.body.classList.add("he-preview-active");
}

function hideHePreviewBanner() {
    const banner = document.getElementById("hePreviewModeBanner");
    if (banner) banner.classList.remove("active");
    document.body.classList.remove("he-preview-active");
}
function updateHeDraftPreviewButtonsVisibility() {
    const check = (cond, btnId, rowId, boxId) => {
        const btn = document.getElementById(btnId);
        const row = document.getElementById(rowId);
        const box = document.getElementById(boxId);
        if (btn) btn.classList.toggle("visible", !!cond);
        if (row) row.classList.toggle("has-preview", !!cond);
        if (!cond && box) {
            box.classList.remove("open");
            box.innerHTML = "";
        }
    };
const sFb = (typeof extractFbVideoHref === "function") ? extractFbVideoHref(document.getElementById("admShortYt")?.value || "") : "";
    const sTh = (document.getElementById("admShortThumb")?.value || "").trim();
    const sTi = (document.getElementById("admShortTitle")?.value || "").trim();
    check(sFb && sTh && sTi, "admBtnDraftPrevShort", "heRowShortBtn", "heDraftPreviewShort");

    const fFb = (typeof extractFbVideoHref === "function") ? extractFbVideoHref(document.getElementById("admFullEpYt")?.value || "") : "";
    const fTh = (document.getElementById("admFullEpThumb")?.value || "").trim();
    check(fFb && fTh, "admBtnDraftPrevFullEp", "heRowFullEpBtn", "heDraftPreviewFullEp");
    const bhTh = (document.getElementById("admBhThumb")?.value || "").trim();
    const bhTi = (document.getElementById("admBhTitle")?.value || "").trim();
    const bhEm = (document.getElementById("admBhEmbed")?.value || "").trim();
    check(bhTh && bhTi && bhEm, "admBtnDraftPrevBhShort", "heRowBhShortBtn", "heDraftPreviewBhShort");
}
function toggleHeDraftPreview(type) {
    const map = {
        short: "heDraftPreviewShort",
        fullEp: "heDraftPreviewFullEp",
        bhShort: "heDraftPreviewBhShort",
        photo: "heDraftPreviewPhoto"
    };
    const box = document.getElementById(map[type]);
    if (!box) return;
    if (box.classList.contains("open")) {
        box.classList.remove("open");
        return;
    }
    renderHeDraftPreviewCard(type, box);
    box.classList.add("open");
}

function renderHeDraftPreviewCard(type, box) {
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const clickHint = isBN ? "ফুলস্ক্রিন প্রিভিউ দেখতে ক্লিক করুন" : "Click to view fullscreen preview";

    if (type === "short") {
        const thumb = document.getElementById("admShortThumb").value.trim();
        const title = document.getElementById("admShortTitle").value.trim();
        const isNew = document.getElementById("admShortIsNew").checked;
        box.innerHTML = `
            <div class="he-draft-preview-hint">▶ ${clickHint}</div>
            <div class="feed-item" style="margin:4px auto;transform:scale(1);opacity:1;" onclick="openHeDraftFullscreen('short')">
            <img src="${thumb}" alt="Preview">
                ${isNew ? `<div class="new-badge">${isBN ? 'নতুন' : 'NEW'}</div>` : ''}
                <div class="feed-item-title">${title}</div>
            </div>
        `;
    } else if (type === "fullEp") {
        const thumb = document.getElementById("admFullEpThumb").value.trim();
        const isNew = document.getElementById("admFullEpIsNew").checked;
        box.innerHTML = `
            <div class="he-draft-preview-hint">▶ ${clickHint}</div>
            <div class="welcome-video-card" style="width:100%;max-width:300px;" onclick="openHeDraftFullscreen('fullEp')">
                <img class="welcome-video-thumbnail" src="${thumb}" alt="Preview">
                ${isNew ? `<div class="new-badge">${isBN ? 'নতুন' : 'NEW'}</div>` : ''}
                <div class="welcome-video-play-icon" style="opacity:1;"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div>
            </div>
        `;
    } else if (type === "bhShort") {
        const thumb = document.getElementById("admBhThumb").value.trim();
        const title = document.getElementById("admBhTitle").value.trim();
        box.innerHTML = `
            <div class="he-draft-preview-hint">▶ ${clickHint}</div>
            <div class="baahubali-stack-layer layer-1" style="position:relative;width:170px;height:260px;cursor:pointer;" onclick="openHeDraftFullscreen('bhShort')">
                <img src="${thumb}" alt="Preview">
                <div class="baahubali-stack-play"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div>
                <div class="baahubali-stack-footer">${title}</div>
            </div>
        `;
    } else if (type === "bhFull") {
        const embed = document.getElementById("admBhFullEmbed").value.trim();
        box.innerHTML = `
            <div class="he-draft-preview-hint">▶ ${clickHint}</div>
            <div class="baahubali-full-ep-box has-video" style="max-width:360px;cursor:pointer;" onclick="openHeDraftFullscreen('bhFull')">
                ${prepareFacebookEmbedHtml(embed)}
            </div>
            <button type="button" class="he-draft-preview-btn visible" style="max-width:260px;" onclick="openHeDraftFullscreen('bhFull')">⛶ ${isBN ? 'ফুলস্ক্রিনে দেখুন' : 'View Fullscreen'}</button>
        `;
    } else if (type === "photo") {
        const img = document.getElementById("admPhotoImg").value.trim();
        const cap = document.getElementById("admPhotoCap").value.trim();
        const date = document.getElementById("admPhotoDate").value.trim();
        const time = document.getElementById("admPhotoTime").value.trim();
        const dateDisplay = date ? `<span class="post-date">${formatDate(date)}</span>` : "";
        const timeDisplay = time ? `<span class="post-time">${time}</span>` : "";
        const dtHtml = (dateDisplay || timeDisplay) ? `<div class="post-datetime">${dateDisplay}${timeDisplay}</div>` : "";
        box.innerHTML = `
            <div class="he-draft-preview-hint">🖼️ ${clickHint}</div>
            <div class="flex flex-col gap-2" style="width:170px;cursor:pointer;" onclick="openHeDraftFullscreen('photo')">
                <p class="post-caption" style="pointer-events:none;">${cap}</p>
                ${dtHtml}
                <div class="collection-card">
                    <div class="inner-img"><img src="${img}" alt="Preview"></div>
                </div>
            </div>
        `;
    }
}

let heActiveDraftPreviewType = null;

function openHeDraftFullscreen(type) {
    heActiveDraftPreviewType = type;
if (type === "short") {
        const fbCode = document.getElementById("admShortYt").value.trim();
        const title = document.getElementById("admShortTitle").value.trim();
        const videoHref = (typeof extractFbVideoHref === "function") ? extractFbVideoHref(fbCode) : "";
        const overlay = document.getElementById("videoOverlay");
        if (!overlay) return;
        overlay.classList.add("he-preview-on-top", "active");
        const wrapper = overlay.querySelector(".short-player-wrapper");
        if (wrapper) wrapper.classList.remove("is-paused");
        const iframeContainer = document.getElementById("videoFeedIframeContainer");
        if (iframeContainer) {
            if (window.FB && window.FB.XFBML && videoHref) {
                const stageWidth = iframeContainer.clientWidth > 200 ? iframeContainer.clientWidth : 380;
                iframeContainer.innerHTML = `<div class="fb-video" id="feedActiveFbVideoPlayer" data-href="${videoHref}" data-width="${stageWidth}" data-autoplay="true" data-allowfullscreen="true" data-show-text="false" data-lazy="false"></div>`;
                try { window.FB.XFBML.parse(iframeContainer); } catch (e) { iframeContainer.innerHTML = prepareFacebookEmbedHtml(fbCode); }
            } else {
                iframeContainer.innerHTML = prepareFacebookEmbedHtml(fbCode);
            }
        }
        if (typeof animateShortCaption === "function") animateShortCaption(title);
        const counter = document.getElementById("shortVideoCounter");
        if (counter) counter.textContent = "PREVIEW";
        showHePreviewBanner(true);
    } else if (type === "fullEp" || type === "bhFull") {
        const modal = document.getElementById("welcomeVideoModal");
        const content = document.getElementById("welcomeVideoModalContent");
        const holder = document.getElementById("welcomeIframeHolder");
        if (!modal || !content || !holder) return;
        if (modal.parentElement !== document.body) document.body.appendChild(modal);
        isWelcomePopupMode = false;
        modal.classList.remove("popup-mode");
        modal.classList.add("he-preview-on-top", "active");
        content.classList.remove("fullscreen-mode");
        if (typeof resetWelcomePopupInlineStyles === "function") resetWelcomePopupInlineStyles(content);
        if (type === "fullEp") {
            const embed = document.getElementById("admFullEpYt").value.trim();
            holder.innerHTML = prepareFacebookEmbedHtml(embed);
        } else {
            const embed = document.getElementById("admBhFullEmbed").value.trim();
            holder.innerHTML = prepareFacebookEmbedHtml(embed);
        }
        showHePreviewBanner(true);
    } else if (type === "bhShort") {
        const embedCode = document.getElementById("admBhEmbed").value.trim();
        const thumb = document.getElementById("admBhThumb").value.trim();
        const caption = document.getElementById("admBhTitle").value.trim();
        const overlay = document.getElementById("baahubaliReelsOverlay");
        if (!overlay) return;
        overlay.classList.add("he-preview-on-top", "active");
        isBhReelsOverlayOpen = true;
        const counter = document.getElementById("bhReelCounter");
        const capBar = document.getElementById("bhReelCaptionBar");
        if (counter) counter.textContent = "PREVIEW";
        if (capBar) capBar.textContent = caption;
        if (typeof renderAndAutoplayBhReel === "function") renderAndAutoplayBhReel({ embedCode, thumb, caption });
        showHePreviewBanner(true);
    } else if (type === "photo") {
        const photoInp = document.getElementById("admPhotoImg");
        const draftImgUrl = ((photoInp?.value || "").trim()) || ((photoInp?.dataset?.heStagedUrl || "").trim());
        if (!draftImgUrl) return;
        const draftItem = {
            img: draftImgUrl,
            cap: document.getElementById("admPhotoCap").value.trim(),
            date: document.getElementById("admPhotoDate").value.trim(),
            time: document.getElementById("admPhotoTime").value.trim(),
            ytId: extractYtIdSmart(document.getElementById("admPhotoYt").value),
            start: Number(document.getElementById("admPhotoStart").value) || 0,
            end: Number(document.getElementById("admPhotoEnd").value) || 30
        };
        window.galleryItems.unshift(draftItem);
        const fo = document.getElementById("fullscreenOverlay");
        const pm = document.getElementById("photoDetailsMenu");
        if (fo) fo.classList.add("he-preview-on-top");
        if (pm) pm.classList.add("he-preview-menu-on-top");
        openFull(0);
        showHePreviewBanner(false);
    }
}

(function hookHeDraftPreviewSystem() {
    const _origOpenAdm = window.openHeAdminDashboard;
    if (typeof _origOpenAdm === "function") {
        window.openHeAdminDashboard = function() {
            try { syncHeAdminWallpaperBg(); } catch (e) { console.error("syncHeAdminWallpaperBg failed:", e); }
            _origOpenAdm();
            try { updateHeDraftPreviewButtonsVisibility(); } catch (e) { console.error("updateHeDraftPreviewButtonsVisibility failed:", e); }
        };
    }
    const _origApplyLang = window.applyHeAdminLanguageUI;
    if (typeof _origApplyLang === "function") {
        window.applyHeAdminLanguageUI = function() {
            _origApplyLang();
            const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
            document.querySelectorAll(".he-draft-prev-lbl").forEach(el => {
                el.textContent = isBN ? "প্রিভিউ" : "Preview";
            });
            if (heActiveDraftPreviewType) {
                showHePreviewBanner(heActiveDraftPreviewType !== "photo");
            }
        };
    }
    const _origCloseShort = window.closeVideoFeed;
    if (typeof _origCloseShort === "function") {
        window.closeVideoFeed = function() {
            _origCloseShort();
            const vo = document.getElementById("videoOverlay");
            if (vo) vo.classList.remove("he-preview-on-top");
            if (heActiveDraftPreviewType === "short") { heActiveDraftPreviewType = null; hideHePreviewBanner(); }
        };
    }
    const _origCloseWelcome = window.closeWelcomeVideoModal;
    if (typeof _origCloseWelcome === "function") {
        window.closeWelcomeVideoModal = function() {
            _origCloseWelcome();
            const wm = document.getElementById("welcomeVideoModal");
            if (wm) wm.classList.remove("he-preview-on-top");
            if (heActiveDraftPreviewType === "fullEp" || heActiveDraftPreviewType === "bhFull") { heActiveDraftPreviewType = null; hideHePreviewBanner(); }
        };
    }
    const _origCloseBh = window.closeBaahubaliReels;
    if (typeof _origCloseBh === "function") {
        window.closeBaahubaliReels = function() {
            _origCloseBh();
            const bo = document.getElementById("baahubaliReelsOverlay");
            if (bo) bo.classList.remove("he-preview-on-top");
            if (heActiveDraftPreviewType === "bhShort") { heActiveDraftPreviewType = null; hideHePreviewBanner(); }
        };
    }
    const _origCloseFull = window.closeFull;
    if (typeof _origCloseFull === "function") {
        window.closeFull = function() {
            const wasPhotoDraft = (heActiveDraftPreviewType === "photo");
            _origCloseFull();
            const fo = document.getElementById("fullscreenOverlay");
            const pm = document.getElementById("photoDetailsMenu");
            if (fo) fo.classList.remove("he-preview-on-top");
            if (pm) pm.classList.remove("he-preview-menu-on-top");
            if (wasPhotoDraft) {
                window.galleryItems.shift();
                heActiveDraftPreviewType = null;
                hideHePreviewBanner();
            }
        };
    }

    document.addEventListener("DOMContentLoaded", () => {
        ["admShortYt", "admShortThumb", "admShortTitle", "admFullEpYt", "admFullEpThumb", "admBhThumb", "admBhTitle", "admBhEmbed", "admBhFullEmbed", "admPhotoImg", "admPhotoCap", "admPhotoDate", "admPhotoTime", "admPhotoYt"].forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                el.addEventListener("input", updateHeDraftPreviewButtonsVisibility);
                el.addEventListener("change", updateHeDraftPreviewButtonsVisibility);
            }
        });
        syncHeAdminWallpaperBg();
    });
})();
/* ===== ACTIVITY LOG & RECYCLE BIN ENGINE ===== */
let heSelectedActRange = "5h";
let heSelectedBinRange = "5h";
let hePendingBinAction = null;
function escHeHtml(str) {
    return String(str == null ? "" : str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}
window._heIsBrave = false;
window._heFormFactor = "";
window._heModelName = "";
window._hePlatformVer = "";

(function detectHeClientHints() {
    try {
        if (navigator.brave && typeof navigator.brave.isBrave === "function") {
            navigator.brave.isBrave().then(res => { window._heIsBrave = !!res; }).catch(() => {});
        }
    } catch (e) {}
    try {
        if (navigator.userAgentData && typeof navigator.userAgentData.getHighEntropyValues === "function") {
            navigator.userAgentData.getHighEntropyValues(["model", "platform", "platformVersion"]).then(hints => {
                if (hints && hints.model) window._heModelName = String(hints.model).trim();
                if (hints && hints.platformVersion) window._hePlatformVer = String(hints.platformVersion).trim();
            }).catch(() => {});
        }
    } catch (e) {}
    try {
        if (navigator.getBattery && typeof navigator.getBattery === "function") {
            navigator.getBattery().then(bat => {
                if (bat && bat.charging && bat.chargingTime === 0 && bat.dischargingTime === Infinity) {
                    window._heFormFactor = "Desktop";
                } else if (bat) {
                    window._heFormFactor = "Laptop";
                }
            }).catch(() => {});
        }
    } catch (e) {}
})();

function getHeDeviceDetails() {
    const ua = navigator.userAgent || "";
    const uad = navigator.userAgentData || null;
    const brands = (uad && Array.isArray(uad.brands)) ? uad.brands.map(b => (b.brand || "").toLowerCase()) : [];

    let browser = "Unknown Browser";
    let browserIcon = "🌐";

    if (/HoneyEntertainmentApp/i.test(ua)) {
        browser = "Honey App";
        browserIcon = "📱";
    } else if (window._heIsBrave || (navigator.brave && typeof navigator.brave.isBrave === "function") || brands.some(b => b.includes("brave")) || /brave/i.test(ua)) {
        browser = "Brave";
        browserIcon = "🦁";
    } else if (/fban|fbav|fb_iab/i.test(ua)) {
        browser = "Facebook App";
        browserIcon = "📘";
    } else if (/instagram/i.test(ua)) {
        browser = "Instagram App";
        browserIcon = "📸";
    } else if (/bytedancewebview|musical_ly|tiktok/i.test(ua)) {
        browser = "TikTok App";
        browserIcon = "🎵";
    } else if (/edg|edga|edgios/i.test(ua) || brands.some(b => b.includes("edge"))) {
        browser = "Microsoft Edge";
        browserIcon = "🔷";
    } else if (/opr\/|opera|opt\//i.test(ua) || brands.some(b => b.includes("opera"))) {
        browser = "Opera";
        browserIcon = "🅾️";
    } else if (/vivaldi/i.test(ua)) {
        browser = "Vivaldi";
        browserIcon = "🔴";
    } else if (/samsungbrowser/i.test(ua)) {
        browser = "Samsung Internet";
        browserIcon = "🪐";
    } else if (/ucbrowser/i.test(ua)) {
        browser = "UC Browser";
        browserIcon = "🐿️";
    } else if (/duckduckgo/i.test(ua)) {
        browser = "DuckDuckGo";
        browserIcon = "🦆";
    } else if (/miuibrowser/i.test(ua)) {
        browser = "Mi Browser";
        browserIcon = "📱";
    } else if (/huaweibrowser/i.test(ua)) {
        browser = "Huawei Browser";
        browserIcon = "🌺";
    } else if (/heytapbrowser/i.test(ua)) {
        browser = "Oppo/Realme Browser";
        browserIcon = "📱";
    } else if (/vivobrowser/i.test(ua)) {
        browser = "Vivo Browser";
        browserIcon = "📱";
    } else if (/yabrowser/i.test(ua)) {
        browser = "Yandex Browser";
        browserIcon = "🟡";
    } else if (/firefox|fxios/i.test(ua)) {
        browser = "Firefox";
        browserIcon = "🦊";
    } else if (/chrome|crios|chromium/i.test(ua) || brands.some(b => b.includes("chrome") || b.includes("chromium"))) {
        browser = "Chrome";
        browserIcon = "🟢";
    } else if (/safari/i.test(ua)) {
        browser = "Safari";
        browserIcon = "🧭";
    }

    let os = "Unknown Device";
    let osIcon = "💻";
    const isTouch = (navigator.maxTouchPoints || 0) > 0;

    if (/android/i.test(ua)) {
        osIcon = "🤖";
        const verMatch = ua.match(/Android\s+([0-9.]+)/i);
        const ver = window._hePlatformVer ? ` ${window._hePlatformVer.split('.')[0]}` : (verMatch ? ` ${verMatch[1]}` : "");
        let model = window._heModelName ? ` (${window._heModelName})` : "";
        if (!model) {
            const mMatch = ua.match(/Android[^;)]*;\s*([^;)]+?)(?:\s*Build\/|\))/i);
            const rawModel = mMatch && mMatch[1] ? mMatch[1].trim() : "";
            if (rawModel && rawModel !== "K" && !/wv|linux|u;|mobile/i.test(rawModel)) {
                model = ` (${rawModel})`;
            }
        }
        const isTablet = !/mobile/i.test(ua) && Math.min(screen.width || 0, screen.height || 0) >= 600;
        os = `Android${ver} ${isTablet ? "Tablet" : "Phone"}${model}`;
    } else if (/iphone/i.test(ua)) {
        osIcon = "🍎";
        os = "Apple iPhone";
    } else if (/ipad/i.test(ua) || (/macintosh/i.test(ua) && isTouch && navigator.maxTouchPoints > 1)) {
        osIcon = "🍎";
        os = "Apple iPad";
    } else if (/cros/i.test(ua)) {
        osIcon = "💻";
        os = "Chromebook (ChromeOS)";
    } else if (/windows/i.test(ua)) {
        osIcon = "🪟";
        const majorWin = window._hePlatformVer ? parseInt(window._hePlatformVer.split('.')[0], 10) : 0;
        const winVer = majorWin >= 13 ? " 11" : (majorWin >= 1 ? " 10" : "");
        const form = window._heFormFactor || (isTouch ? "Laptop" : "PC");
        os = `Microsoft Windows${winVer} ${form}`;
    } else if (/mac os x|macintosh/i.test(ua)) {
        osIcon = "🍎";
        const form = window._heFormFactor === "Desktop" ? "Desktop (iMac/Mac)" : "MacBook / Mac";
        os = `Apple ${form}`;
    } else if (/linux/i.test(ua)) {
        osIcon = "🐧";
        const form = window._heFormFactor || "PC";
        os = `Linux ${form}`;
    }

    return {
        os,
        osIcon,
        browser,
        browserIcon,
        label: `${os} • ${browser}`
    };
}

function getHeDeviceName() {
    return getHeDeviceDetails().label;
}

function inferHeEntryDeviceParts(entry) {
    const raw = String((entry && entry.device) || "Unknown Device");
    if (entry && entry.deviceOs && entry.deviceBrowser) {
        return {
            os: entry.deviceOs,
            osIcon: entry.deviceIcon || "💻",
            browser: entry.deviceBrowser,
            browserIcon: entry.browserIcon || "🌐"
        };
    }
    let os = raw;
    let browser = "";
    const dotSplit = raw.split(" • ");
    if (dotSplit.length >= 2) {
        os = dotSplit[0].trim();
        browser = dotSplit.slice(1).join(" • ").trim();
    } else {
        const parenMatch = raw.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
        if (parenMatch) {
            os = parenMatch[1].trim();
            browser = parenMatch[2].trim();
        }
    }
    let osIcon = (entry && entry.deviceIcon) || "💻";
    if (!entry || !entry.deviceIcon) {
        if (/android/i.test(os)) osIcon = "🤖";
        else if (/iphone|ipad|apple|mac/i.test(os)) osIcon = "🍎";
        else if (/windows/i.test(os)) osIcon = "🪟";
        else if (/linux/i.test(os)) osIcon = "🐧";
    }
    let browserIcon = (entry && entry.browserIcon) || "🌐";
    if (!entry || !entry.browserIcon) {
        if (/brave/i.test(browser)) browserIcon = "🦁";
        else if (/chrome/i.test(browser)) browserIcon = "🟢";
        else if (/edge/i.test(browser)) browserIcon = "🔷";
        else if (/opera/i.test(browser)) browserIcon = "🅾️";
        else if (/firefox/i.test(browser)) browserIcon = "🦊";
        else if (/safari/i.test(browser)) browserIcon = "🧭";
        else if (/samsung/i.test(browser)) browserIcon = "🪐";
        else if (/uc/i.test(browser)) browserIcon = "🐿️";
        else if (/vivaldi/i.test(browser)) browserIcon = "🔴";
        else if (/duckduckgo/i.test(browser)) browserIcon = "🦆";
        else if (/facebook/i.test(browser)) browserIcon = "📘";
        else if (/instagram/i.test(browser)) browserIcon = "📸";
        else if (/tiktok/i.test(browser)) browserIcon = "🎵";
    }
    return { os, osIcon, browser, browserIcon };
}
















function formatHeActTime(ts) {
    if (!ts) return "";
    const d = new Date(ts);
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    try {
        return d.toLocaleString(isBN ? "bn-BD" : "en-US", {
            year: "numeric", month: "short", day: "numeric",
            hour: "numeric", minute: "2-digit", second: "2-digit", hour12: true
        });
    } catch (e) {
        return d.toLocaleString();
    }
}
function logHeActivity(action, category, itemTitle, details, extra) {
    if (!heLiveConfig || typeof heLiveConfig !== "object") return;
    if (!Array.isArray(heLiveConfig.activityLog)) heLiveConfig.activityLog = [];
    const ex = (extra && typeof extra === "object") ? extra : {};
    const devInfo = getHeDeviceDetails();
    const previewImgs = Array.isArray(ex.previewImgs) ? ex.previewImgs.filter(Boolean) : [];
    const screenRes = (window.screen && window.screen.width) ? `${window.screen.width}×${window.screen.height}` : "";
    const uiLang = (typeof currentLang !== "undefined" && currentLang) ? currentLang : "EN";
    heLiveConfig.activityLog.unshift({
        id: "act_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
        timestamp: Date.now(),
        action: String(action || "Action"),
        category: String(category || "General"),
        itemTitle: String(itemTitle || ""),
        details: String(details || ""),
        device: devInfo.label,
        deviceOs: devInfo.os,
        deviceIcon: devInfo.osIcon,
        deviceBrowser: devInfo.browser,
        browserIcon: devInfo.browserIcon,
        screenRes: screenRes,
        uiLang: uiLang,
        wrongPin: ex.wrongPin !== undefined ? String(ex.wrongPin) : "",
        attemptCount: ex.attemptCount ? Number(ex.attemptCount) : 0,
        lockLevel: ex.lockLevel ? Number(ex.lockLevel) : 0,
        loginStatus: ex.loginStatus ? String(ex.loginStatus) : "",
        previewImg: ex.previewImg ? String(ex.previewImg) : "",
        previewImgs: previewImgs
    });
    if (heLiveConfig.activityLog.length > 500) {
        heLiveConfig.activityLog.length = 500;
    }
    if (typeof renderHeActivityLog === "function") renderHeActivityLog();
}

function renderHeActivityLog() {
    const listEl = document.getElementById("heActivityLogList");
    if (!listEl) return;
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const logs = Array.isArray(heLiveConfig.activityLog) ? heLiveConfig.activityLog : [];

    if (!logs.length) {
        listEl.innerHTML = `<div class="he-empty-state">${isBN ? "এখনো কোনো অ্যাক্টিভিটি রেকর্ড নেই।" : "No activity records yet."}</div>`;
        return;
    }

    listEl.innerHTML = logs.map(entry => {
        const isWrongPin = entry.action === "Wrong PIN" || (entry.wrongPin !== undefined && entry.wrongPin !== "");
        const isFirstLogin = entry.loginStatus === "first";
        const isMultiLogin = entry.loginStatus === "multi";
        let cardClass = "he-act-item";
        let badgeStyle = "background:rgba(59,130,246,0.16);color:#2563eb;border:1px solid rgba(59,130,246,0.35);";
        let badgeIcon = "";

        if (isWrongPin) {
            cardClass += " is-warn-login";
            badgeStyle = "background:rgba(239,68,68,0.18);color:#dc2626;border:1px solid rgba(239,68,68,0.42);";
            badgeIcon = "⚠️ ";
        } else if (isMultiLogin) {
            cardClass += " is-warn-login";
            badgeStyle = "background:rgba(239,68,68,0.2);color:#dc2626;border:1px solid rgba(239,68,68,0.48);";
            badgeIcon = "🔴 ";
        } else if (isFirstLogin) {
            cardClass += " is-success-login";
            badgeStyle = "background:rgba(34,197,94,0.2);color:#16a34a;border:1px solid rgba(34,197,94,0.48);";
            badgeIcon = "🟢 ";
        }

        const dev = inferHeEntryDeviceParts(entry);
        const wrongPinRow = isWrongPin
            ? `<div class="he-act-item-meta" style="margin-top:5px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;" onclick="event.stopPropagation()">
                    <span>${isBN ? "ভুল পিন:" : "Entered PIN:"}</span>
                    <code class="he-wrong-pin-mask" data-wrongpin-id="${escHeHtml(entry.id)}" data-raw="${escHeHtml(entry.wrongPin || "")}" data-shown="0" onclick="toggleHeWrongPinReveal('${escHeHtml(entry.id)}', event)" style="cursor:pointer;padding:2px 8px;border-radius:6px;background:rgba(239,68,68,0.16);color:#dc2626;font-weight:700;letter-spacing:1.5px;" title="${isBN ? "দেখতে ট্যাপ করুন" : "Tap to reveal"}">••••••••</code>
                    <button type="button" onclick="toggleHeWrongPinReveal('${escHeHtml(entry.id)}', event)" style="background:none;border:none;cursor:pointer;font-size:13px;padding:0 4px;" title="${isBN ? "দেখুন/লুকান" : "Show/Hide"}">👁️</button>
               </div>`
            : "";

        return `
            <div class="${cardClass}" onclick="openHeActivityDetailModal('${escHeHtml(entry.id)}')">
                <div class="he-act-item-main">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                        <span style="font-size:11px;font-weight:800;padding:2px 8px;border-radius:999px;${badgeStyle}">${badgeIcon}${escHeHtml(entry.action)} • ${escHeHtml(entry.category)}</span>
                        <span class="he-act-item-meta" style="margin-top:0;">${escHeHtml(formatHeActTime(entry.timestamp))}</span>
                    </div>
                    <div class="he-act-item-title" style="margin-top:5px;">${escHeHtml(entry.itemTitle || entry.details || "-")}</div>
                    ${entry.details && entry.itemTitle ? `<div class="he-act-item-meta">${escHeHtml(entry.details)}</div>` : ""}
                    <div class="he-act-device-row">
                        <span class="he-act-device-chip">${dev.osIcon} ${escHeHtml(dev.os)}</span>
                        ${dev.browser ? `<span class="he-act-device-chip">${dev.browserIcon} ${escHeHtml(dev.browser)}</span>` : ""}
                        ${entry.screenRes ? `<span class="he-act-device-chip">📐 ${escHeHtml(entry.screenRes)}</span>` : ""}
                        ${entry.uiLang ? `<span class="he-act-device-chip">🌐 ${escHeHtml(entry.uiLang)}</span>` : ""}
                    </div>
                    ${wrongPinRow}
                </div>
            </div>
        `;
    }).join("");
}
const heWrongPinHideTimers = {};
function toggleHeWrongPinReveal(entryId, ev) {
    if (ev && typeof ev.stopPropagation === "function") ev.stopPropagation();
    const els = document.querySelectorAll(`[data-wrongpin-id="${CSS.escape(String(entryId))}"]`);
    if (!els.length) return;
    const isCurrentlyShown = els[0].getAttribute("data-shown") === "1";
    if (heWrongPinHideTimers[entryId]) {
        clearTimeout(heWrongPinHideTimers[entryId]);
        delete heWrongPinHideTimers[entryId];
    }
    if (isCurrentlyShown) {
        els.forEach(el => {
            el.textContent = "••••••••";
            el.setAttribute("data-shown", "0");
            el.style.letterSpacing = "1.5px";
        });
    } else {
        els.forEach(el => {
            const raw = el.getAttribute("data-raw") || "";
            el.textContent = raw || "—";
            el.setAttribute("data-shown", "1");
            el.style.letterSpacing = "0.5px";
        });
        
        heWrongPinHideTimers[entryId] = setTimeout(() => {
            document.querySelectorAll(`[data-wrongpin-id="${CSS.escape(String(entryId))}"]`).forEach(el => {
                el.textContent = "••••••••";
                el.setAttribute("data-shown", "0");
                el.style.letterSpacing = "1.5px";
            });
            delete heWrongPinHideTimers[entryId];
        }, 5000);
    }
}

function formatHeActTime(ts) {
    if (!ts) return "";
    const d = new Date(ts);
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    try {
        return d.toLocaleString(isBN ? "bn-BD" : "en-US", {
            weekday: "long",
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "numeric",
            minute: "2-digit",
            hour12: true
        });
    } catch (e) {
        return d.toLocaleString();
    }
}
function logHeActivity(action, category, itemTitle, details, extra) {
    if (!heLiveConfig || typeof heLiveConfig !== "object") return;
    if (!Array.isArray(heLiveConfig.activityLog)) heLiveConfig.activityLog = [];
    const ex = (extra && typeof extra === "object") ? extra : {};
    const devInfo = getHeDeviceDetails();
    const previewImgs = Array.isArray(ex.previewImgs) ? ex.previewImgs.filter(Boolean) : [];
    const screenRes = (window.screen && window.screen.width) ? `${window.screen.width}×${window.screen.height}` : "";
    const uiLang = (typeof currentLang !== "undefined" && currentLang) ? currentLang : "EN";
    heLiveConfig.activityLog.unshift({
        id: "act_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
        timestamp: Date.now(),
        action: String(action || "Action"),
        category: String(category || "General"),
        itemTitle: String(itemTitle || ""),
        details: String(details || ""),
        device: devInfo.label,
        deviceOs: devInfo.os,
        deviceIcon: devInfo.osIcon,
        deviceBrowser: devInfo.browser,
        browserIcon: devInfo.browserIcon,
        screenRes: screenRes,
        uiLang: uiLang,
        wrongPin: ex.wrongPin !== undefined ? String(ex.wrongPin) : "",
        attemptCount: ex.attemptCount ? Number(ex.attemptCount) : 0,
        lockLevel: ex.lockLevel ? Number(ex.lockLevel) : 0,
        loginStatus: ex.loginStatus ? String(ex.loginStatus) : "",
        previewImg: ex.previewImg ? String(ex.previewImg) : "",
        previewImgs: previewImgs,
        keywords: ex.keywords ? String(ex.keywords) : "",
        keywordDiff: (ex.keywordDiff && typeof ex.keywordDiff === "object") ? {
            before: Array.isArray(ex.keywordDiff.before) ? ex.keywordDiff.before.map(String) : [],
            after: Array.isArray(ex.keywordDiff.after) ? ex.keywordDiff.after.map(String) : [],
            added: Array.isArray(ex.keywordDiff.added) ? ex.keywordDiff.added.map(String) : [],
            removed: Array.isArray(ex.keywordDiff.removed) ? ex.keywordDiff.removed.map(String) : []
        } : null,
        seasonalDiff: (ex.seasonalDiff && typeof ex.seasonalDiff === "object") ? ex.seasonalDiff : null,
        videoEmbed: ex.videoEmbed ? String(ex.videoEmbed) : "",
        videoType: ex.videoType ? String(ex.videoType) : "",
        videoId: ex.videoId ? String(ex.videoId) : "",
        uiTarget: ex.uiTarget ? String(ex.uiTarget) : "",
        prevStyleId: ex.prevStyleId ? String(ex.prevStyleId) : "",
        newStyleId: ex.newStyleId ? String(ex.newStyleId) : "",
        beforeImg: ex.beforeImg ? String(ex.beforeImg) : "",
        afterImg: ex.afterImg ? String(ex.afterImg) : "",
        editDiffs: Array.isArray(ex.editDiffs) ? ex.editDiffs.map(d => ({
            label: String(d.label || ""),
            before: String(d.before || ""),
            after: String(d.after || "")
        })) : []
    });
    // অ্যাডমিন নিজে ডিলিট না করা পর্যন্ত অ্যাক্টিভিটি লগ স্থায়ীভাবে সেভ থাকবে (কোনো অটো ডিলিট লিমিট নেই)
    if (typeof renderHeActivityLog === "function") renderHeActivityLog();
}

function parseHeKeywordsList(kwStr) {
    if (Array.isArray(kwStr)) {
        return Array.from(new Set(kwStr.map(s => String(s || "").trim()).filter(Boolean)));
    }
    if (!kwStr || !String(kwStr).trim()) return [];
    return Array.from(new Set(String(kwStr).split(/[,;\n]+/).map(s => s.trim()).filter(Boolean)));
}

function buildHeKeywordDiff(oldKwStr, newKwStr) {
    const before = parseHeKeywordsList(oldKwStr);
    const after = parseHeKeywordsList(newKwStr);
    const beforeSet = new Set(before.map(s => s.toLowerCase()));
    const afterSet = new Set(after.map(s => s.toLowerCase()));
    const added = after.filter(s => !beforeSet.has(s.toLowerCase()));
    const removed = before.filter(s => !afterSet.has(s.toLowerCase()));
    return { before, after, added, removed };
}

function renderHeActKeywordChipsHtml(kwStr, entry) {
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const kdRaw = entry && entry.keywordDiff;
    // FIX: Firebase খালি অ্যারে ([]) সেভ করে না, তাই ক্লাউড থেকে আসা ডেটায় added/removed/before/after অনুপস্থিত থাকতে পারে
    const kdArr = (v) => Array.isArray(v) ? v : ((v && typeof v === "object") ? Object.values(v) : []);
    const kd = (kdRaw && typeof kdRaw === "object") ? { before: kdArr(kdRaw.before), after: kdArr(kdRaw.after), added: kdArr(kdRaw.added), removed: kdArr(kdRaw.removed) } : null;
    if (kd && (kd.added.length || kd.removed.length || kd.after.length || kd.before.length)) {
        let html = `<div style="margin-top:6px;display:flex;flex-direction:column;gap:5px;" onclick="event.stopPropagation()">`;
        if (kd.added.length) {
            html += `<div><small style="font-weight:800;opacity:0.85;">${isBN ? "নতুন যোগ করা কিওয়ার্ড" : "Added Keywords"} (${kd.added.length}):</small><div class="he-act-kw-wrap">${kd.added.map(t => `<span class="he-act-kw-chip is-added">+ ${escHeHtml(t)}</span>`).join("")}</div></div>`;
        }
        if (kd.removed.length) {
            html += `<div><small style="font-weight:800;opacity:0.85;">${isBN ? "বাদ দেওয়া কিওয়ার্ড" : "Removed Keywords"} (${kd.removed.length}):</small><div class="he-act-kw-wrap">${kd.removed.map(t => `<span class="he-act-kw-chip is-removed">− ${escHeHtml(t)}</span>`).join("")}</div></div>`;
        }
        if (kd.after.length) {
            html += `<div><small style="font-weight:800;opacity:0.85;">${isBN ? "বর্তমান সব কিওয়ার্ড" : "All Active Keywords"} (${kd.after.length}):</small><div class="he-act-kw-wrap">${kd.after.map(t => `<span class="he-act-kw-chip">#${escHeHtml(t)}</span>`).join("")}</div></div>`;
        }
        html += `</div>`;
        return html;
    }
    const tags = parseHeKeywordsList(kwStr);
    if (!tags.length) return "";
    return `<div style="margin-top:6px;"><small style="font-weight:800;opacity:0.85;">${isBN ? "সব কিওয়ার্ড" : "All Keywords"} (${tags.length}):</small><div class="he-act-kw-wrap">${tags.map(t => `<span class="he-act-kw-chip">#${escHeHtml(t)}</span>`).join("")}</div></div>`;
}

function renderHeActSeasonalChipList(arr, clsName) {
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    if (!Array.isArray(arr) || !arr.length) return "";
    return `<div class="he-act-season-tpl-list">${arr.map(t => {
        const label = typeof t === "string" ? t : (isBN ? (t.nameBn || t.nameEn || t.id) : (t.nameEn || t.nameBn || t.id));
        const col = (t && typeof t === "object" && t.color) ? t.color : "#f59e0b";
        return `<span class="he-act-season-tpl-chip ${clsName || ""}"><span style="width:8px;height:8px;border-radius:50%;background:${escHeHtml(col)};flex-shrink:0;"></span><span>${escHeHtml(label)}</span></span>`;
    }).join("")}</div>`;
}

function renderHeActSeasonalBadgeHtml(entry, isBN) {
    const sd = entry && entry.seasonalDiff;
    if (!sd || typeof sd !== "object") return "";
    const parts = [];
    if (sd.beforeWinter !== sd.afterWinter) parts.push(`${isBN ? "শীত মোড" : "Winter"}: ${sd.beforeWinter ? "ON" : "OFF"} → ${sd.afterWinter ? "ON" : "OFF"}`);
    if (sd.beforeNewYear !== sd.afterNewYear) parts.push(`${isBN ? "নিউ ইয়ার" : "New Year"}: ${sd.beforeNewYear ? "ON" : "OFF"} → ${sd.afterNewYear ? "ON" : "OFF"}`);
    if (sd.beforeTarget !== sd.afterTarget) parts.push(`${isBN ? "টার্গেট সাল" : "Year"}: ${sd.beforeTarget} → ${sd.afterTarget}`);
    if (Array.isArray(sd.addedAnims) && sd.addedAnims.length) parts.push(`+${sd.addedAnims.length} ${isBN ? "টেমপ্লেট যোগ" : "added"}`);
    if (Array.isArray(sd.removedAnims) && sd.removedAnims.length) parts.push(`−${sd.removedAnims.length} ${isBN ? "টেমপ্লেট বাদ" : "removed"}`);
    const totalNow = Array.isArray(sd.activeAnims) ? sd.activeAnims.length : 0;
    return `
        <div class="he-act-season-box" onclick="event.stopPropagation()">
            <div style="font-weight:800;">${escHeHtml(parts.join(" • ") || (isBN ? "সিজনাল সেটিংস আপডেট" : "Seasonal settings updated"))}</div>
            <div class="he-act-season-preview-banner">
                <div>HAPPY NEW YEAR ${escHeHtml(String(sd.afterTarget || ""))}</div>
                <div style="font-size:10.5px;opacity:0.88;margin-top:2px;">${escHeHtml(isBN ? (sd.afterMsgBn || "") : (sd.afterMsgEn || ""))}</div>
            </div>
            ${Array.isArray(sd.addedAnims) && sd.addedAnims.length ? `<div><small style="font-weight:800;color:#4ade80;">${isBN ? "নতুন যোগ করা অ্যানিমেশন:" : "Added Animations:"}</small>${renderHeActSeasonalChipList(sd.addedAnims, "is-added")}</div>` : ""}
            ${Array.isArray(sd.removedAnims) && sd.removedAnims.length ? `<div><small style="font-weight:800;color:#f87171;">${isBN ? "বাদ দেওয়া অ্যানিমেশন:" : "Removed Animations:"}</small>${renderHeActSeasonalChipList(sd.removedAnims, "is-removed")}</div>` : ""}
            <div style="font-size:10.5px;opacity:0.82;">${isBN ? `মোট চালু অ্যানিমেশন: ${totalNow}টি` : `Total Active Animations: ${totalNow}`}</div>
        </div>
    `;
}

function renderHeActSeasonalDetailHtml(entry, isBN) {
    const sd = entry && entry.seasonalDiff;
    if (!sd || typeof sd !== "object") return "";
    return `
        <div class="he-act-detail-row">
            <strong>${isBN ? "সিজনাল লাইভ প্রিভিউ (সম্পূর্ণ বিবরণ):" : "Seasonal Live Preview (Full Details):"}</strong>
            <div class="he-act-season-box">
                <div class="he-act-season-preview-banner">
                    <div>HAPPY NEW YEAR ${escHeHtml(String(sd.afterTarget || ""))}</div>
                    <div style="font-size:10.5px;opacity:0.9;margin-top:3px;">${escHeHtml(isBN ? (sd.afterMsgBn || "") : (sd.afterMsgEn || ""))}</div>
                </div>
                <div><strong>${isBN ? "শীত মোড (Winter Mode):" : "Winter Mode:"}</strong> ${sd.beforeWinter ? "ON" : "OFF"} → <span style="color:#22c55e;font-weight:800;">${sd.afterWinter ? "ON" : "OFF"}</span></div>
                <div><strong>${isBN ? "নিউ ইয়ার মোড (New Year Mode):" : "New Year Mode:"}</strong> ${sd.beforeNewYear ? "ON" : "OFF"} → <span style="color:#22c55e;font-weight:800;">${sd.afterNewYear ? "ON" : "OFF"}</span></div>
                <div><strong>${isBN ? "টার্গেট সাল:" : "Target Year:"}</strong> ${escHeHtml(String(sd.beforeTarget || ""))} → <span style="color:#22c55e;font-weight:800;">${escHeHtml(String(sd.afterTarget || ""))}</span></div>
                <div><strong>${isBN ? "স্বাগত লেখা (EN):" : "Arrival Message (EN):"}</strong> ${escHeHtml(sd.beforeMsgEn || "—")} → <span style="color:#22c55e;font-weight:800;">${escHeHtml(sd.afterMsgEn || "—")}</span></div>
                <div><strong>${isBN ? "স্বাগত লেখা (BN):" : "Arrival Message (BN):"}</strong> ${escHeHtml(sd.beforeMsgBn || "—")} → <span style="color:#22c55e;font-weight:800;">${escHeHtml(sd.afterMsgBn || "—")}</span></div>
                ${Array.isArray(sd.addedAnims) && sd.addedAnims.length ? `<div><strong>${isBN ? `যোগ করা অ্যানিমেশন (${sd.addedAnims.length}টি):` : `Added Animations (${sd.addedAnims.length}):`}</strong>${renderHeActSeasonalChipList(sd.addedAnims, "is-added")}</div>` : ""}
                ${Array.isArray(sd.removedAnims) && sd.removedAnims.length ? `<div><strong>${isBN ? `বাদ দেওয়া অ্যানিমেশন (${sd.removedAnims.length}টি):` : `Removed Animations (${sd.removedAnims.length}):`}</strong>${renderHeActSeasonalChipList(sd.removedAnims, "is-removed")}</div>` : ""}
                ${Array.isArray(sd.activeAnims) && sd.activeAnims.length ? `<div><strong>${isBN ? `বর্তমান সব চালু অ্যানিমেশন (${sd.activeAnims.length}টি):` : `All Active Animations (${sd.activeAnims.length}):`}</strong>${renderHeActSeasonalChipList(sd.activeAnims, "")}</div>` : `<div><strong>${isBN ? "বর্তমান চালু অ্যানিমেশন:" : "Active Animations:"}</strong> 0</div>`}
            </div>
        </div>
    `;
}
function renderHeActStyleChipBox(target, tplId, labelTag) {
    if (!tplId || tplId === "default") {
        return `<div style="display:inline-flex;flex-direction:column;align-items:center;gap:3px;"><div style="padding:6px 10px;border-radius:12px;border:1px solid rgba(255,255,255,0.28);background:rgba(255,255,255,0.08);font-size:11px;font-weight:700;">Default</div><small style="font-size:9px;opacity:0.7;">${escHeHtml(labelTag)}</small></div>`;
    }
    let list = (typeof getHeUiTemplateListForTarget === "function") ? getHeUiTemplateListForTarget(target) : [];
    const idx = list.findIndex(x => x.id === tplId);
    const tpl = idx >= 0 ? list[idx] : null;
    if (!tpl) {
        return `<div style="display:inline-flex;flex-direction:column;align-items:center;gap:3px;"><div style="padding:6px 10px;border-radius:12px;border:1px solid currentColor;font-size:11px;">${escHeHtml(tplId)}</div><small style="font-size:9px;opacity:0.7;">${escHeHtml(labelTag)}</small></div>`;
    }
    let inner = escHeHtml(tpl.nameEn || tpl.id);
    if (target === "topMenu" && typeof getHeMenuIconForTplIdx === "function") {
        inner = `<span class="he-tpl-mini-icon">${getHeMenuIconForTplIdx(idx).svg}</span>`;
    } else if (target === "backToTop" && typeof HE_BTT_ICON_SVGS !== "undefined" && tpl.icon) {
        inner = `<span class="he-tpl-mini-icon">${HE_BTT_ICON_SVGS[tpl.icon] || ""}</span>`;
    } else if (target === "searchBar" && typeof HE_SEARCH_ICON_SVGS !== "undefined" && tpl.icon) {
        inner = `<span class="he-tpl-mini-icon">${HE_SEARCH_ICON_SVGS[tpl.icon] || ""}</span>`;
    }
    return `<div style="display:inline-flex;flex-direction:column;align-items:center;gap:3px;"><div style="min-width:44px;min-height:36px;padding:6px 10px;display:inline-flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.12);border:${tpl.borderStyle || "1px solid"} currentColor;border-radius:${tpl.radius || "12px"};${tpl.clip ? "clip-path:" + tpl.clip + ";" : ""}${tpl.extra || ""}" title="${escHeHtml(tpl.nameEn || tpl.id)}">${inner}</div><small style="font-size:9px;opacity:0.7;">${escHeHtml(labelTag)}</small></div>`;
}

function renderHeActStyleCompareHtml(entry, isBN) {
    if (!entry.uiTarget || (!entry.prevStyleId && !entry.newStyleId)) return "";
    return `<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:8px;" onclick="event.stopPropagation()">${renderHeActStyleChipBox(entry.uiTarget, entry.prevStyleId || "default", isBN ? "আগে" : "Before")}<span style="font-weight:900;font-size:15px;">→</span>${renderHeActStyleChipBox(entry.uiTarget, entry.newStyleId || "default", isBN ? "এখন" : "Now")}</div>`;
}
function buildHeActVideoIframeSrc(entry) {
    if (!entry) return "";
    if (entry.videoType === "youtube" && entry.videoId) {
        return `https://www.youtube.com/embed/${encodeURIComponent(entry.videoId)}?rel=0`;
    }
    if (entry.videoEmbed) {
        if (typeof extractFbVideoHref === "function") {
            const href = extractFbVideoHref(entry.videoEmbed);
            if (href) return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(href)}&show_text=false&width=260`;
        }
        const m = String(entry.videoEmbed).match(/src=["']([^"']+)["']/i);
        if (m && m[1]) return m[1];
    }
    return "";
}

function renderHeActInlineVideoToggle(entry, isBN) {
    const src = buildHeActVideoIframeSrc(entry);
    if (!src) return "";
    const playerId = "heActVid_" + escHeHtml(entry.id);
    return `<div style="margin-top:8px;" onclick="event.stopPropagation()">
        <button type="button" class="he-btn-primary" style="padding:5px 12px;font-size:11px;" onclick="var b=document.getElementById('${playerId}');if(!b)return;if(b.dataset.loaded!=='1'){b.innerHTML='<div class=\\'he-act-video-box\\'><iframe src=\\'${escHeHtml(src)}\\' allowfullscreen allow=\\'autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share\\'></iframe></div>';b.dataset.loaded='1';b.style.display='block';}else{b.style.display=b.style.display==='none'?'block':'none';}">▶ ${isBN ? "লাইভ ভিডিও দেখুন" : "Play Live Video"}</button>
        <div id="${playerId}" style="display:none;margin-top:6px;"></div>
    </div>`;
}
function renderHeActEditDiffsHtml(entry, isBN) {
    const diffs = Array.isArray(entry.editDiffs) ? entry.editDiffs : [];
    const hasBeforeAfterImg = entry.beforeImg && entry.afterImg && entry.beforeImg !== entry.afterImg;
    if (!diffs.length && !hasBeforeAfterImg) return "";
    let html = `<div style="margin-top:8px;padding:8px 10px;border-radius:10px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.14);display:flex;flex-direction:column;gap:6px;" onclick="event.stopPropagation()">`;
    if (hasBeforeAfterImg) {
        html += `<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <div style="text-align:center;"><img src="${escHeHtml(entry.beforeImg)}" style="width:64px;height:64px;object-fit:cover;border-radius:8px;border:1px solid rgba(255,255,255,0.25);" alt="Before"><div style="font-size:9px;opacity:0.75;margin-top:2px;">${isBN ? "আগে" : "Before"}</div></div>
            <span style="font-weight:900;font-size:15px;">→</span>
            <div style="text-align:center;"><img src="${escHeHtml(entry.afterImg)}" style="width:64px;height:64px;object-fit:cover;border-radius:8px;border:1.5px solid #22c55e;" alt="After"><div style="font-size:9px;color:#22c55e;font-weight:700;margin-top:2px;">${isBN ? "এখন" : "Now"}</div></div>
        </div>`;
    }
    diffs.forEach(d => {
        html += `<div style="font-size:11.5px;line-height:1.4;"><strong>${escHeHtml(d.label)}:</strong> <span style="opacity:0.7;text-decoration:line-through;">${escHeHtml(d.before || "—")}</span> <span style="font-weight:800;">→</span> <span style="color:#22c55e;font-weight:700;">${escHeHtml(d.after || "—")}</span></div>`;
    });
    html += `</div>`;
    return html;
}

function renderHeActCardThumbHtml(entry) {
    if (entry.beforeImg && entry.afterImg && entry.beforeImg !== entry.afterImg) return "";
    const imgs = [];
    if (entry.previewImg) imgs.push(entry.previewImg);
    if (Array.isArray(entry.previewImgs)) {
        entry.previewImgs.forEach(u => { if (u && !imgs.includes(u)) imgs.push(u); });
    }
    if (!imgs.length) return "";
    return `<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:7px;">${imgs.slice(0, 4).map(u => `<img src="${escHeHtml(u)}" alt="Preview" style="width:54px;height:54px;object-fit:cover;border-radius:8px;border:1px solid rgba(255,255,255,0.22);">`).join("")}</div>`;
}
function getHeActActionLabel(action, isBN) {
    if (!isBN) return action || "";
    const map = {
        "Moved to Recycle Bin": "রিসাইকেল বিনে সরানো হয়েছে",
        "Bulk → Recycle Bin": "একাধিক → রিসাইকেল বিন",
        "Delete": "ডিলিট",
        "Bulk Delete": "বাল্ক ডিলিট",
        "Delete Forever": "চিরতরে ডিলিট",
        "Deleted Forever": "চিরতরে ডিলিট",
        "Restore": "রিস্টোর",
        "Restored": "রিস্টোর",
        "Save": "সেভ",
        "Add": "যোগ",
        "Edit": "এডিট",
        "Wrong PIN": "ভুল পিন",
        "Login": "লগইন"
    };
    return map[action] || action || "";
}

function renderHeActivityLog() {
    const listEl = document.getElementById("heActivityLogList");
    if (!listEl) return;
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const logs = Array.isArray(heLiveConfig.activityLog) ? heLiveConfig.activityLog : [];

    if (!logs.length) {
        listEl.innerHTML = `<div class="he-empty-state">${isBN ? "এখনো কোনো অ্যাক্টিভিটি রেকর্ড নেই।" : "No activity records yet."}</div>`;
        return;
    }

    listEl.innerHTML = logs.map(entry => {
        const isWrongPin = entry.action === "Wrong PIN" || (entry.wrongPin !== undefined && entry.wrongPin !== "");
        const isFirstLogin = entry.loginStatus === "first";
        const isMultiLogin = entry.loginStatus === "multi";
        let cardClass = "he-act-item";
        let badgeStyle = "background:rgba(59,130,246,0.16);color:#2563eb;border:1px solid rgba(59,130,246,0.35);";
        let badgeIcon = "";

        if (isWrongPin) {
            cardClass += " is-warn-login";
            badgeStyle = "background:rgba(239,68,68,0.18);color:#dc2626;border:1px solid rgba(239,68,68,0.42);";
            badgeIcon = "⚠️ ";
        } else if (isMultiLogin) {
            cardClass += " is-warn-login";
            badgeStyle = "background:rgba(239,68,68,0.2);color:#dc2626;border:1px solid rgba(239,68,68,0.48);";
            badgeIcon = "🔴 ";
        } else if (isFirstLogin) {
            cardClass += " is-success-login";
            badgeStyle = "background:rgba(34,197,94,0.2);color:#16a34a;border:1px solid rgba(34,197,94,0.48);";
            badgeIcon = "🟢 ";
        }

        const dev = inferHeEntryDeviceParts(entry);
        const wrongPinRow = isWrongPin
            ? `<div class="he-act-item-meta" style="margin-top:5px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;" onclick="event.stopPropagation()">
                    <span>${isBN ? "ভুল পিন:" : "Entered PIN:"}</span>
                    <code class="he-wrong-pin-mask" data-wrongpin-id="${escHeHtml(entry.id)}" data-raw="${escHeHtml(entry.wrongPin || "")}" data-shown="0" onclick="toggleHeWrongPinReveal('${escHeHtml(entry.id)}', event)" style="cursor:pointer;padding:2px 8px;border-radius:6px;background:rgba(239,68,68,0.16);color:#dc2626;font-weight:700;letter-spacing:1.5px;" title="${isBN ? "দেখতে ট্যাপ করুন" : "Tap to reveal"}">••••••••</code>
                    <button type="button" onclick="toggleHeWrongPinReveal('${escHeHtml(entry.id)}', event)" style="background:none;border:none;cursor:pointer;font-size:13px;padding:0 4px;" title="${isBN ? "দেখুন/লুকান" : "Show/Hide"}">👁️</button>
               </div>`
            : "";

        return `
            <div class="${cardClass}" onclick="openHeActivityDetailModal('${escHeHtml(entry.id)}')">
            <div class="he-act-item-main">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                        <span style="font-size:11px;font-weight:800;padding:2px 8px;border-radius:999px;${badgeStyle}">${badgeIcon}${escHeHtml(getHeActActionLabel(entry.action, isBN))} • ${escHeHtml(entry.category)}</span>
                        <span class="he-act-item-meta" style="margin-top:0;">${escHeHtml(formatHeActTime(entry.timestamp))}</span>
                    </div>
                    <div class="he-act-item-title" style="margin-top:5px;">${escHeHtml(entry.itemTitle || entry.details || "-")}</div>
                    ${entry.details && entry.itemTitle ? `<div class="he-act-item-meta">${escHeHtml(entry.details)}</div>` : ""}
                    ${renderHeActKeywordChipsHtml(entry.keywords, entry)}
                    ${renderHeActStyleCompareHtml(entry, isBN)}
                    ${renderHeActEditDiffsHtml(entry, isBN)}
                    ${renderHeActSeasonalBadgeHtml(entry, isBN)}
                    ${typeof renderHeActLogoFxBadgeHtml === "function" ? renderHeActLogoFxBadgeHtml(entry, isBN) : ""}
                    ${renderHeActCardThumbHtml(entry)}
                    ${renderHeActInlineVideoToggle(entry, isBN)}
                    <div class="he-act-device-row">
                        <span class="he-act-device-chip">${dev.osIcon} ${escHeHtml(dev.os)}</span>
                        ${dev.browser ? `<span class="he-act-device-chip">${dev.browserIcon} ${escHeHtml(dev.browser)}</span>` : ""}
                        ${entry.screenRes ? `<span class="he-act-device-chip">📐 ${escHeHtml(entry.screenRes)}</span>` : ""}
                        ${entry.uiLang ? `<span class="he-act-device-chip">🌐 ${escHeHtml(entry.uiLang)}</span>` : ""}
                    </div>
                    ${wrongPinRow}
                </div>
            </div>
        `;
    }).join("");
}

function openHeActivityDetailModal(actId) {
    const modal = document.getElementById("heActivityDetailModal");
    const body = document.getElementById("heActDetailBody");
    if (!modal || !body) return;
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const logs = Array.isArray(heLiveConfig.activityLog) ? heLiveConfig.activityLog : [];
    const entry = logs.find(x => x.id === actId);
    if (!entry) return;

    const dev = inferHeEntryDeviceParts(entry);
    const isWrongPin = entry.action === "Wrong PIN" || (entry.wrongPin !== undefined && entry.wrongPin !== "");
    const isCorrectLogin = !isWrongPin && (entry.loginStatus === "first" || entry.loginStatus === "multi");
    const imgs = [];
    if (entry.previewImg) imgs.push(entry.previewImg);
    if (Array.isArray(entry.previewImgs)) {
        entry.previewImgs.forEach(u => { if (u && !imgs.includes(u)) imgs.push(u); });
    }
    const videoSrc = buildHeActVideoIframeSrc(entry);

    let rowsHtml = `
        <div class="he-act-detail-row"><strong>${isBN ? "অ্যাকশন:" : "Action:"}</strong><span>${escHeHtml(getHeActActionLabel(entry.action, isBN))}</span></div>
        <div class="he-act-detail-row"><strong>${isBN ? "ক্যাটাগরি:" : "Category:"}</strong><span>${escHeHtml(entry.category)}</span></div>
        <div class="he-act-detail-row"><strong>${isBN ? "আইটেম:" : "Item:"}</strong><span>${escHeHtml(entry.itemTitle || "-")}</span></div>
        <div class="he-act-detail-row"><strong>${isBN ? "বিস্তারিত:" : "Details:"}</strong><span>${escHeHtml(entry.details || "-")}</span></div>
        ${(entry.keywords || entry.keywordDiff) ? `<div class="he-act-detail-row"><strong>${isBN ? "কিওয়ার্ড (সম্পূর্ণ বিবরণ):" : "Keywords (Full Details):"}</strong>${renderHeActKeywordChipsHtml(entry.keywords, entry)}</div>` : ""}
        ${entry.seasonalDiff ? renderHeActSeasonalDetailHtml(entry, isBN) : ""}
        ${(entry.uiTarget && (entry.prevStyleId || entry.newStyleId)) ? `<div class="he-act-detail-row"><strong>${isBN ? "স্টাইল পরিবর্তন (আগে → এখন):" : "Style Change (Before → Now):"}</strong>${renderHeActStyleCompareHtml(entry, isBN)}</div>` : ""}
        ${(typeof renderHeActLogoDetailHtml === "function" && (entry.logoFxDiff || entry.logoCropDiff || entry.logoFxSnapshot)) ? renderHeActLogoDetailHtml(entry, isBN) : ""}
        ${((Array.isArray(entry.editDiffs) && entry.editDiffs.length) || (entry.beforeImg && entry.afterImg && entry.beforeImg !== entry.afterImg)) ? `<div class="he-act-detail-row"><strong>${isBN ? "পরিবর্তনের বিবরণ (আগে → এখন):" : "Edit Changes (Before → Now):"}</strong>${renderHeActEditDiffsHtml(entry, isBN)}</div>` : ""}
        <div class="he-act-detail-row"><strong>${isBN ? "ডিভাইস ও ব্রাউজার:" : "Device & Browser:"}</strong>
            <div class="he-act-device-row" style="margin-top:4px;">
                <span class="he-act-device-chip">${dev.osIcon} ${escHeHtml(dev.os)}</span>
                ${dev.browser ? `<span class="he-act-device-chip">${dev.browserIcon} ${escHeHtml(dev.browser)}</span>` : ""}
                ${entry.screenRes ? `<span class="he-act-device-chip">📐 ${escHeHtml(entry.screenRes)}</span>` : ""}
                ${entry.uiLang ? `<span class="he-act-device-chip">🌐 ${escHeHtml(entry.uiLang)}</span>` : ""}
            </div>
        </div>
        <div class="he-act-detail-row"><strong>${isBN ? "সময়:" : "Time:"}</strong><span>${escHeHtml(formatHeActTime(entry.timestamp))}</span></div>
    `;

    if (isCorrectLogin) {
        rowsHtml += `<div class="he-act-detail-row"><strong>${isBN ? "পিন স্ট্যাটাস:" : "PIN Status:"}</strong><span>🔒 ${isBN ? "সঠিক পিন ভেরিফায়েড (নিরাপত্তার জন্য পিন গোপন রাখা হয়েছে)" : "Verified (Correct PIN is hidden for security)"}</span></div>`;
    }

    if (entry.attemptCount && !isWrongPin) {
        rowsHtml += `<div class="he-act-detail-row"><strong>${isBN ? "লগইন এটেম্পট:" : "Login Attempt:"}</strong><span>${escHeHtml(entry.attemptCount)} (${entry.loginStatus === "first" ? (isBN ? "১ম বারেই সফল 🟢" : "1st Attempt Success 🟢") : (isBN ? "একাধিক এটেম্পটের পর সফল 🔴" : "Multiple Attempts 🔴")})</span></div>`;
    }

   if (videoSrc) {
        rowsHtml += `
            <div class="he-act-detail-row">
                <strong>${isBN ? "ভিডিও লাইভ প্লেব্যাক:" : "Live Video Playback:"}</strong>
                <div class="he-act-video-box">
                    <iframe src="${escHeHtml(videoSrc)}" allowfullscreen allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"></iframe>
                </div>
            </div>
        `;
    }
    if (imgs.length > 0) {
        rowsHtml += `
            <div class="he-act-detail-row">
                <strong>${isBN ? "ছবির লাইভ প্রিভিউ:" : "Image Live Preview:"}</strong>
                <div class="he-act-preview-grid">
                    ${imgs.map(u => `<img class="he-act-preview-img" src="${escHeHtml(u)}" alt="Preview">`).join("")}
                </div>
            </div>
        `;
    }

    if (isWrongPin) {
        rowsHtml += `
            <div class="he-act-detail-row">
                <strong>${isBN ? "ভুল পিন:" : "Wrong PIN:"}</strong>
                <span style="display:inline-flex;align-items:center;gap:6px;">
                    <code data-wrongpin-id="${escHeHtml(entry.id)}" data-raw="${escHeHtml(entry.wrongPin || "")}" data-shown="0" onclick="toggleHeWrongPinReveal('${escHeHtml(entry.id)}', event)" style="cursor:pointer;padding:2px 8px;border-radius:6px;background:rgba(239,68,68,0.16);color:#dc2626;font-weight:700;letter-spacing:1.5px;">••••••••</code>
                    <button type="button" onclick="toggleHeWrongPinReveal('${escHeHtml(entry.id)}', event)" style="background:none;border:none;cursor:pointer;font-size:14px;">👁️</button>
                </span>
            </div>
        `;
        if (entry.attemptCount) {
            rowsHtml += `<div class="he-act-detail-row"><strong>${isBN ? "চেষ্টা সংখ্যা:" : "Attempt #:"}</strong><span>${escHeHtml(entry.attemptCount)}${entry.lockLevel ? (isBN ? ` (লক লেভেল ${entry.lockLevel})` : ` (Lock Level ${entry.lockLevel})`) : ""}</span></div>`;
        }
    }

    body.innerHTML = rowsHtml;
    modal.classList.add("active");
}
function closeHeActivityDetailModal() {
    const modal = document.getElementById("heActivityDetailModal");
    if (modal) modal.classList.remove("active");
}

function openHeActivityDeleteModal() {
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const logs = Array.isArray(heLiveConfig.activityLog) ? heLiveConfig.activityLog : [];
    if (!logs.length) {
        const msg = isBN ? "ℹ️ এখানে ডিলিট করার মতো কোনো অ্যাক্টিভিটি নেই।" : "ℹ️ There is nothing to delete in Activity Log.";
        if (typeof showHeAdminFeedback === "function") showHeAdminFeedback(msg, false);
        else if (typeof showToast === "function") showToast(msg, 3000);
        return;
    }

    heSelectedActRange = "5h";
    const grid = document.getElementById("heActRangeGrid");
    if (grid) {
        grid.querySelectorAll(".he-act-range-btn").forEach(b => {
            b.classList.toggle("active", b.getAttribute("data-range") === "5h");
        });
    }
    const cw = document.getElementById("heActCustomWrap");
    if (cw) cw.style.display = "none";
    const msgEl = document.getElementById("heActDelMsg");
    if (msgEl) msgEl.textContent = "";
    const modal = document.getElementById("heActivityDeleteModal");
    if (modal) modal.classList.add("active");
}

function closeHeActivityDeleteModal() {
    const modal = document.getElementById("heActivityDeleteModal");
    if (modal) modal.classList.remove("active");
}

function selectHeActRange(range, btn) {
    heSelectedActRange = range;
    const grid = document.getElementById("heActRangeGrid");
    if (grid) {
        grid.querySelectorAll(".he-act-range-btn").forEach(b => b.classList.remove("active"));
    }
    if (btn) btn.classList.add("active");
    const cw = document.getElementById("heActCustomWrap");
    if (cw) cw.style.display = (range === "custom") ? "block" : "none";
    const msgEl = document.getElementById("heActDelMsg");
    if (msgEl) msgEl.textContent = "";
}

async function confirmHeActivityDelete() {
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const msgEl = document.getElementById("heActDelMsg");
    const logs = Array.isArray(heLiveConfig.activityLog) ? heLiveConfig.activityLog : [];

    if (!logs.length) {
        if (msgEl) {
            msgEl.style.color = "#f59e0b";
            msgEl.textContent = isBN ? "ℹ️ এখানে ডিলিট করার মতো কোনো অ্যাক্টিভিটি নেই।" : "ℹ️ There is nothing to delete in Activity Log.";
        }
        return;
    }

    const FOUR_HOURS_MS = 4 * 60 * 60 * 1000;
    const now = Date.now();
    let windowMs = 0;

    if (heSelectedActRange === "5h") windowMs = 5 * 60 * 60 * 1000;
    else if (heSelectedActRange === "24h") windowMs = 24 * 60 * 60 * 1000;
    else if (heSelectedActRange === "7d") windowMs = 7 * 24 * 60 * 60 * 1000;
    else if (heSelectedActRange === "all") windowMs = Infinity;
    else if (heSelectedActRange === "custom") {
        const hrs = parseFloat((document.getElementById("heActCustomHours") || {}).value || "0");
        if (isNaN(hrs) || hrs < 5) {
            if (msgEl) {
                msgEl.style.color = "#ef4444";
                msgEl.textContent = isBN
                    ? "🔒 আপনি গত ৪ ঘণ্টার ভেতরের অ্যাক্টিভিটি ডিলিট করতে পারবেন না! (কমপক্ষে ৫ ঘণ্টা দিন)"
                    : "🔒 You cannot delete activity from the last 4 hours! (Minimum 5 hours)";
            }
            return;
        }
        windowMs = hrs * 60 * 60 * 1000;
    }

    let removedCount = 0;
    const kept = logs.filter(entry => {
        const age = now - Number(entry.timestamp || 0);
        if (age < FOUR_HOURS_MS) return true;
        if (windowMs === Infinity || age <= windowMs) {
            removedCount++;
            return false;
        }
        return true;
    });

    if (removedCount === 0) {
        if (msgEl) {
            msgEl.style.color = "#ef4444";
            msgEl.textContent = isBN
                ? "🔒 আপনি গত ৪ ঘণ্টার ভেতরের অ্যাক্টিভিটি ডিলিট করতে পারবেন না!"
                : "🔒 You cannot delete activity from the last 4 hours!";
        }
        return;
    }

    heLiveConfig.activityLog = kept;
    renderHeActivityLog();
    closeHeActivityDeleteModal();
    const ok = await saveHeLiveConfig();
    if (typeof showHeAdminFeedback === "function") {
        showHeAdminFeedback(
            ok
                ? (isBN ? `✅ ${removedCount}টি পুরোনো অ্যাক্টিভিটি ডিলিট হয়েছে!` : `✅ Deleted ${removedCount} older activity record(s)!`)
                : getHeAdminLang().syncFail,
            ok
        );
    }
}

function getHeBinItemStableKey(type, item) {
    if (!item || typeof item !== "object") return String(type || "item") + ":unknown";
    if (type === "shorts") return "shorts:" + (item._baseKey || item.ytId || item.fbEmbed || item.title || item.thumb || "");
    if (type === "fullEp") return "fullEp:" + (item.id || item.fbEmbed || item.title || "");
    if (type === "baahubali") return "baahubali:" + (item._baseKey || item.embedCode || item.caption || item.thumb || "");
    if (type === "baahubaliFull") return "baahubaliFull:" + (item.embedCode || "main");
    if (type === "gallery") return "gallery:" + (item._baseKey || item.img || item.cap || "");
    return String(type || "item") + ":" + (item.id || item.title || item.cap || "");
}

function getHeBinItemThumb(entry) {
    if (!entry || !entry.item) return "";
    const it = entry.item;
    if (entry.type === "gallery") return it.img || "";
    if (entry.type === "fullEp" && typeof getWelcomeThumb === "function") return getWelcomeThumb(it) || it.thumb || "";
    return it.thumb || it.img || "";
}
function buildHeBinVideoIframeSrc(entry) {
    if (!entry || !entry.item) return "";
    const it = entry.item;
    if (entry.type === "shorts") {
        if (it.fbEmbed) {
            if (typeof extractFbVideoHref === "function") {
                const href = extractFbVideoHref(it.fbEmbed);
                if (href) return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(href)}&show_text=false&width=260`;
            }
            const m = String(it.fbEmbed).match(/src=["']([^"']+)["']/i);
            if (m && m[1]) return m[1];
        }
        if (it.ytId) return `https://www.youtube.com/embed/${encodeURIComponent(it.ytId)}?rel=0`;
    } else if (entry.type === "fullEp") {
        if (it.fbEmbed) {
            if (typeof extractFbVideoHref === "function") {
                const href = extractFbVideoHref(it.fbEmbed);
                if (href) return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(href)}&show_text=false&width=260`;
            }
            const m = String(it.fbEmbed).match(/src=["']([^"']+)["']/i);
            if (m && m[1]) return m[1];
        }
        if (it.type !== "facebook" && it.id) return `https://www.youtube.com/embed/${encodeURIComponent(it.id)}?rel=0`;
    } else if (entry.type === "baahubali" || entry.type === "baahubaliFull") {
        const emb = it.embedCode || it.fbEmbed || "";
        if (emb) {
            if (typeof extractFbVideoHref === "function") {
                const href = extractFbVideoHref(emb);
                if (href) return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(href)}&show_text=false&width=260`;
            }
            const m = String(emb).match(/src=["']([^"']+)["']/i);
            if (m && m[1]) return m[1];
        }
    }
    return "";
}
function buildHeBinAudioIframeSrc(entry) {
    if (!entry || entry.type !== "gallery" || !entry.item || !entry.item.ytId) return "";
    const it = entry.item;
    let url = `https://www.youtube.com/embed/${encodeURIComponent(it.ytId)}?rel=0&autoplay=1`;
    if (it.start !== undefined && it.start !== "" && !isNaN(Number(it.start))) url += `&start=${Math.max(0, Math.floor(Number(it.start)))}`;
    if (it.end !== undefined && it.end !== "" && !isNaN(Number(it.end))) url += `&end=${Math.max(0, Math.floor(Number(it.end)))}`;
    return url;
}

function toggleHeBinDetailThumbZoom(imgEl) {
    if (!imgEl) return;
    const isZoomed = imgEl.dataset.zoomed === "1";
    if (isZoomed) {
        imgEl.style.width = "88px";
        imgEl.style.height = "88px";
        imgEl.style.maxHeight = "";
        imgEl.style.objectFit = "cover";
        imgEl.dataset.zoomed = "0";
    } else {
        imgEl.style.width = "100%";
        imgEl.style.height = "auto";
        imgEl.style.maxHeight = "340px";
        imgEl.style.objectFit = "contain";
        imgEl.dataset.zoomed = "1";
    }
}

function toggleHeBinDetailVideo(btnEl, boxId, encodedSrc) {
    const box = document.getElementById(boxId);
    if (!box) return;
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    if (box.style.display === "block") {
        box.innerHTML = "";
        box.style.display = "none";
        if (btnEl) btnEl.textContent = isBN ? "🎬 ভিডিও দেখুন" : "🎬 Video";
    } else {
        const src = decodeURIComponent(encodedSrc || "");
        if (!src) return;
        box.innerHTML = `<div class="he-act-video-box"><iframe src="${escHeHtml(src)}" allowfullscreen allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"></iframe></div>`;
        box.style.display = "block";
        if (btnEl) btnEl.textContent = isBN ? "✖ ভিডিও বন্ধ করুন" : "✖ Hide Video";
    }
}

function toggleHeBinDetailAudio(btnEl, boxId, encodedSrc) {
    const box = document.getElementById(boxId);
    if (!box) return;
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    if (box.style.display === "block") {
        box.innerHTML = "";
        box.style.display = "none";
        if (btnEl) btnEl.textContent = isBN ? "🎵 গান / অডিও শুনুন" : "🎵 Song / Audio Preview";
    } else {
        const src = decodeURIComponent(encodedSrc || "");
        if (!src) return;
        box.innerHTML = `<iframe src="${escHeHtml(src)}" style="width:100%;height:140px;border:none;border-radius:12px;" allow="autoplay; encrypted-media"></iframe>`;
        box.style.display = "block";
        if (btnEl) btnEl.textContent = isBN ? "✖ গান বন্ধ করুন" : "✖ Hide Song";
    }
}

function openHeRecycleBinDetailModal(binId) {
    const modal = document.getElementById("heRecycleBinDetailModal");
    const body = document.getElementById("heBinDetailBody");
    const titleEl = document.getElementById("heBinDetailTitle");
    const restoreBtn = document.getElementById("heBinDetailRestoreBtn");
    const purgeBtn = document.getElementById("heBinDetailPurgeBtn");
    const closeBtn = document.getElementById("heBinDetailCloseBtn");
    if (!modal || !body) return;

    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const bin = Array.isArray(heLiveConfig.recycleBin) ? heLiveConfig.recycleBin : [];
    const entry = bin.find(x => x.id === binId);
    if (!entry) return;

    const it = entry.item || {};
    const typeLbl = getHeBinTypeLabel(entry.type, isBN);
    const itemTitle = getHeBinItemTitle(entry);
    const movedCount = Number(entry.movedCount || 1);
    const thumb = getHeBinItemThumb(entry);
    const videoSrc = buildHeBinVideoIframeSrc(entry);
    const audioSrc = buildHeBinAudioIframeSrc(entry);

    if (titleEl) titleEl.textContent = isBN ? "রিসাইকেল বিন আইটেমের বিস্তারিত" : "Recycle Bin Item Details";
    if (restoreBtn) {
        restoreBtn.textContent = isBN ? "♻️ রিস্টোর" : "♻️ Restore";
        restoreBtn.title = isBN ? "সাইটে ফিরিয়ে আনুন" : "Restore this item to the site";
        restoreBtn.onclick = () => { closeHeRecycleBinDetailModal(); openHeBinActionModal(entry.id, "restore"); };
    }
    if (purgeBtn) {
        purgeBtn.textContent = isBN ? "🗑️ চিরতরে ডিলিট" : "🗑️ Delete Forever";
        purgeBtn.title = isBN ? "চিরতরে মুছে ফেলুন" : "Delete this item permanently";
        purgeBtn.onclick = () => { closeHeRecycleBinDetailModal(); openHeBinActionModal(entry.id, "deleteForever"); };
    }
    if (closeBtn) {
        closeBtn.textContent = isBN ? "বন্ধ করুন" : "Close";
        closeBtn.title = isBN ? "বিস্তারিত বন্ধ করুন" : "Close details";
    }

    let rowsHtml = `
        <div class="he-act-detail-row"><strong>${isBN ? "ক্যাটাগরি:" : "Category:"}</strong><span>${escHeHtml(typeLbl)}</span></div>
        <div class="he-act-detail-row"><strong>${isBN ? "নাম / ক্যাপশন:" : "Title / Caption:"}</strong><span>${escHeHtml(itemTitle)}</span></div>
        <div class="he-act-detail-row"><strong>${isBN ? "রিসাইকেল বিনে সরানোর সময়:" : "Moved to Recycle Bin:"}</strong><span>${escHeHtml(formatHeActTime(entry.deletedAt))}</span></div>
        <div class="he-act-detail-row"><strong>${isBN ? "কতবার রিসাইকেল বিনে এসেছে:" : "Times Moved to Recycle Bin:"}</strong><span>${isBN ? `${movedCount} বার` : `${movedCount} ${movedCount === 1 ? "time" : "times"}`}</span></div>
    `;

    if (entry.type === "gallery" && (it.date || it.time)) {
        const dtStr = [it.date || "", it.time || ""].filter(Boolean).join(" • ");
        rowsHtml += `<div class="he-act-detail-row"><strong>${isBN ? "ছবির তারিখ ও সময়:" : "Photo Date & Time:"}</strong><span>${escHeHtml(dtStr)}</span></div>`;
    }
    if (it.keywords) {
        rowsHtml += `<div class="he-act-detail-row"><strong>${isBN ? "কিওয়ার্ড:" : "Keywords:"}</strong>${renderHeActKeywordChipsHtml(it.keywords)}</div>`;
    }
    if (thumb) {
        rowsHtml += `
            <div class="he-act-detail-row">
                <strong>${isBN ? "লাইভ থাম্বনেইল (ক্লিক করে বড়/ছোট করুন):" : "Live Thumbnail (Click to Zoom):"}</strong>
                <div style="margin-top:6px;">
                    <img src="${escHeHtml(thumb)}" alt="Preview" data-zoomed="0" onclick="toggleHeBinDetailThumbZoom(this)" title="${isBN ? "বড় বা ছোট করতে ক্লিক করুন" : "Click to expand or shrink"}" style="width:88px;height:88px;object-fit:cover;border-radius:10px;border:1px solid rgba(255,255,255,0.25);cursor:pointer;transition:all 0.2s ease;">
                </div>
            </div>
        `;
    }
    if (videoSrc) {
        const vBoxId = "heBinDetailVid_" + escHeHtml(entry.id);
        rowsHtml += `
            <div class="he-act-detail-row">
                <strong>${isBN ? "ভিডিও প্রিভিউ:" : "Video Preview:"}</strong>
                <div style="margin-top:6px;">
                    <button type="button" class="he-btn-primary" style="padding:6px 12px;font-size:12px;" onclick="toggleHeBinDetailVideo(this, '${vBoxId}', '${encodeURIComponent(videoSrc)}')" title="${isBN ? "ভিডিও চালান বা লুকান" : "Play or hide video"}">${isBN ? "🎬 ভিডিও দেখুন" : "🎬 Video"}</button>
                    <div id="${vBoxId}" style="display:none;margin-top:8px;"></div>
                </div>
            </div>
        `;
    }
    if (audioSrc) {
        const aBoxId = "heBinDetailAud_" + escHeHtml(entry.id);
        rowsHtml += `
            <div class="he-act-detail-row">
                <strong>${isBN ? "গান / অডিও প্রিভিউ:" : "Song / Audio Preview:"}</strong>
                <div style="margin-top:6px;">
                    <button type="button" class="he-btn-primary" style="padding:6px 12px;font-size:12px;" onclick="toggleHeBinDetailAudio(this, '${aBoxId}', '${encodeURIComponent(audioSrc)}')" title="${isBN ? "গান শুনুন বা বন্ধ করুন" : "Play or hide song"}">${isBN ? "🎵 গান / অডিও শুনুন" : "🎵 Song / Audio Preview"}</button>
                    <div id="${aBoxId}" style="display:none;margin-top:8px;"></div>
                </div>
            </div>
        `;
    }

    body.innerHTML = rowsHtml;
    modal.classList.add("active");
}

function closeHeRecycleBinDetailModal() {
    const modal = document.getElementById("heRecycleBinDetailModal");
    const body = document.getElementById("heBinDetailBody");
    if (body) body.querySelectorAll("iframe").forEach(f => f.remove());
    if (modal) modal.classList.remove("active");
}

function moveItemToHeRecycleBin(type, item) {
    if (!heLiveConfig || typeof heLiveConfig !== "object") return;
    if (!Array.isArray(heLiveConfig.recycleBin)) heLiveConfig.recycleBin = [];
    if (!heLiveConfig.binMoveCounts || typeof heLiveConfig.binMoveCounts !== "object") heLiveConfig.binMoveCounts = {};
    if (!item || typeof item !== "object") return;
    const cleanItem = Object.assign({}, item);
    const rawStableKey = getHeBinItemStableKey(type, cleanItem);
    const stableKey = /[.#$\[\]\/]/.test(rawStableKey) ? toHeSafeKey(rawStableKey) : rawStableKey;
    const nextCount = (Number(heLiveConfig.binMoveCounts[stableKey]) || 0) + 1;
    heLiveConfig.binMoveCounts[stableKey] = nextCount;
    heLiveConfig.recycleBin.unshift({
        id: "bin_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7),
        type: String(type || "gallery"),
        deletedAt: Date.now(),
        movedCount: nextCount,
        item: cleanItem
    });
    if (heLiveConfig.recycleBin.length > 300) {
        heLiveConfig.recycleBin.length = 300;
    }
    if (typeof renderHeRecycleBin === "function") renderHeRecycleBin();
}

function getHeBinTypeLabel(type, isBN) {
    if (type === "shorts") return isBN ? "Reels ভিডিও" : "Reels Video";
    if (type === "fullEp") return isBN ? "ফুল এপিসোড" : "Full Episode";
    if (type === "baahubali") return isBN ? "বাহুবলী 2D রিলস" : "Baahubali 2D Reels";
  if (type === "baahubaliFull") return isBN ? "বাহুবলী 2D ফুল এপিসোড" : "Baahubali 2D Full Episode";
    if (type === "rockSong") return isBN ? "রক সং" : "Rock Song";
    if (type === "gallery") return isBN ? "গ্যালারি ছবি" : "Gallery Photo";
    return type || "Item";
}

function getHeBinItemTitle(entry) {
    const it = entry && entry.item ? entry.item : {};
    return it.title || it.caption || it.cap || it.ytId || it.id || "Deleted Item";
}
function renderHeRecycleBin() {
    const listEl = document.getElementById("heRecycleBinList");
    if (!listEl) return;
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const bin = Array.isArray(heLiveConfig.recycleBin) ? heLiveConfig.recycleBin : [];

    if (!bin.length) {
        listEl.innerHTML = `<div class="he-empty-state">${isBN ? "রিসাইকেল বিন খালি আছে।" : "Recycle Bin is empty."}</div>`;
        return;
    }

    const restoreTip = isBN ? "সাইটে ফিরিয়ে আনুন" : "Restore to site";
    const purgeTip = isBN ? "চিরতরে ডিলিট করুন" : "Delete permanently";
    const openTip = isBN ? "বিস্তারিত ও লাইভ প্রিভিউ দেখতে ক্লিক করুন" : "Click to view full details & live preview";

    listEl.innerHTML = bin.map(entry => {
        const typeLbl = getHeBinTypeLabel(entry.type, isBN);
        const title = getHeBinItemTitle(entry);
        const thumb = getHeBinItemThumb(entry);
        const movedCount = Number(entry.movedCount || 1);
        const countTxt = isBN ? `${movedCount} বার` : `${movedCount}x`;
        return `
            <div class="he-bin-item" style="cursor:pointer;" onclick="openHeRecycleBinDetailModal('${escHeHtml(entry.id)}')" title="${openTip}">
                ${thumb ? `<img src="${escHeHtml(thumb)}" alt="Preview" style="width:46px;height:46px;object-fit:cover;border-radius:8px;border:1px solid rgba(255,255,255,0.22);flex-shrink:0;">` : ""}
                <div class="he-bin-info">
                    <div class="he-bin-meta">${escHeHtml(typeLbl)} • ${escHeHtml(formatHeActTime(entry.deletedAt))} • <span style="opacity:0.85;">♻️ ${escHeHtml(countTxt)}</span></div>
                    <div class="he-bin-title">${escHeHtml(title)}</div>
                </div>
                <div class="he-bin-actions" onclick="event.stopPropagation()">
                    <button type="button" class="he-bin-btn restore" onclick="openHeBinActionModal('${escHeHtml(entry.id)}', 'restore')" title="${restoreTip}">${isBN ? "রিস্টোর" : "Restore"}</button>
                    <button type="button" class="he-bin-btn purge" onclick="openHeBinActionModal('${escHeHtml(entry.id)}', 'deleteForever')" title="${purgeTip}">${isBN ? "চিরতরে ডিলিট" : "Delete Forever"}</button>
                </div>
            </div>
        `;
    }).join("");
}
function openHeBinActionModal(binId, actionType) {
    if (typeof syncHeModalBranding === "function") syncHeModalBranding();
    const modal = document.getElementById("heBinActionModal");
    const titleEl = document.getElementById("heBinModalTitle");
    const subEl = document.getElementById("heBinModalSub");
    const pinWrap = document.getElementById("heBinPinWrap");
    const pinInp = document.getElementById("heBinPinInput");
    const errEl = document.getElementById("heBinModalErr");
    const confirmBtn = document.getElementById("heBinModalConfirmBtn");
    if (!modal) return;

    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const bin = Array.isArray(heLiveConfig.recycleBin) ? heLiveConfig.recycleBin : [];
    const entry = bin.find(x => x.id === binId);
    if (!entry) return;

    hePendingBinAction = { binId, actionType };
    if (errEl) errEl.textContent = "";
    if (pinInp) pinInp.value = "";
    if (confirmBtn) {
        confirmBtn.disabled = false;
        confirmBtn.style.opacity = "";
        confirmBtn.style.cursor = "";
    }

    const itemTitle = getHeBinItemTitle(entry);
    if (actionType === "restore") {
        if (titleEl) titleEl.textContent = isBN ? "আইটেম রিস্টোর করবেন?" : "Restore Item?";
        if (subEl) subEl.textContent = isBN ? `"${itemTitle}" আবার ওয়েবসাইটে ফিরিয়ে আনা হবে।` : `"${itemTitle}" will be restored back to the site.`;
        if (pinWrap) pinWrap.style.display = "none";
        if (confirmBtn) {
            confirmBtn.className = "he-btn-primary";
            confirmBtn.textContent = isBN ? "হ্যাঁ, রিস্টোর করুন" : "Yes, Restore";
        }
    } else {
        const FOUR_HOURS_MS = 4 * 60 * 60 * 1000;
        const isLocked4h = (Date.now() - Number(entry.deletedAt || 0)) < FOUR_HOURS_MS;
        if (titleEl) titleEl.textContent = isBN ? "চিরতরে ডিলিট করবেন?" : "Delete Forever?";
        if (subEl) subEl.textContent = isBN ? `"${itemTitle}" চিরতরে মুছে যাবে এবং আর ফেরত আনা যাবে না।` : `"${itemTitle}" will be permanently deleted and cannot be recovered.`;
        if (isLocked4h) {
            if (pinWrap) pinWrap.style.display = "none";
            if (errEl) {
                errEl.style.color = "#ef4444";
                errEl.textContent = isBN
                    ? "🔒 গত ৪ ঘণ্টার ভেতরে ডিলিট করা আইটেম চিরতরে মুছে ফেলা যাবে না!"
                    : "🔒 Items deleted in the last 4 hours cannot be permanently deleted!";
            }
            if (confirmBtn) {
                confirmBtn.className = "he-btn-danger";
                confirmBtn.textContent = isBN ? "চিরতরে ডিলিট" : "Delete Forever";
                confirmBtn.disabled = true;
                confirmBtn.style.opacity = "0.5";
                confirmBtn.style.cursor = "not-allowed";
            }
        } else {
            if (pinWrap) pinWrap.style.display = "block";
            if (confirmBtn) {
                confirmBtn.className = "he-btn-danger";
                confirmBtn.textContent = isBN ? "চিরতরে ডিলিট" : "Delete Forever";
            }
        }
    }
    modal.classList.add("active");
}

function closeHeBinActionModal() {
    const modal = document.getElementById("heBinActionModal");
    if (modal) modal.classList.remove("active");
    hePendingBinAction = null;
}

function openHeBinDeleteModal() {
    if (typeof syncHeModalBranding === "function") syncHeModalBranding();
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const bin = Array.isArray(heLiveConfig.recycleBin) ? heLiveConfig.recycleBin : [];
    if (!bin.length) {
        const msg = isBN ? "ℹ️ রিসাইকেল বিনে ডিলিট করার মতো কোনো আইটেম নেই।" : "ℹ️ There are no items to delete in Recycle Bin.";
        if (typeof showHeAdminFeedback === "function") showHeAdminFeedback(msg, false);
        else if (typeof showToast === "function") showToast(msg, 3000);
        return;
    }

    heSelectedBinRange = "5h";
    const grid = document.getElementById("heBinRangeGrid");
    if (grid) {
        grid.querySelectorAll(".he-act-range-btn").forEach(b => {
            b.classList.toggle("active", b.getAttribute("data-range") === "5h");
        });
    }
    const cw = document.getElementById("heBinCustomWrap");
    if (cw) cw.style.display = "none";
    const pinInp = document.getElementById("heBinDelPinInput");
    if (pinInp) pinInp.value = "";
    const msgEl = document.getElementById("heBinDelMsg");
    if (msgEl) msgEl.textContent = "";
    const modal = document.getElementById("heBinDeleteModal");
    if (modal) modal.classList.add("active");
}

function closeHeBinDeleteModal() {
    const modal = document.getElementById("heBinDeleteModal");
    if (modal) modal.classList.remove("active");
}

function selectHeBinRange(range, btn) {
    heSelectedBinRange = range;
    const grid = document.getElementById("heBinRangeGrid");
    if (grid) {
        grid.querySelectorAll(".he-act-range-btn").forEach(b => b.classList.remove("active"));
    }
    if (btn) btn.classList.add("active");
    const cw = document.getElementById("heBinCustomWrap");
    if (cw) cw.style.display = (range === "custom") ? "block" : "none";
    const msgEl = document.getElementById("heBinDelMsg");
    if (msgEl) msgEl.textContent = "";
}

async function confirmHeBinDelete() {
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const msgEl = document.getElementById("heBinDelMsg");
    const bin = Array.isArray(heLiveConfig.recycleBin) ? heLiveConfig.recycleBin : [];

    if (!bin.length) {
        if (msgEl) {
            msgEl.style.color = "#f59e0b";
            msgEl.textContent = isBN ? "ℹ️ রিসাইকেল বিনে ডিলিট করার মতো কোনো আইটেম নেই।" : "ℹ️ There are no items to delete in Recycle Bin.";
        }
        return;
    }

    const FOUR_HOURS_MS = 4 * 60 * 60 * 1000;
    const now = Date.now();
    let windowMs = 0;

    if (heSelectedBinRange === "5h") windowMs = 5 * 60 * 60 * 1000;
    else if (heSelectedBinRange === "24h") windowMs = 24 * 60 * 60 * 1000;
    else if (heSelectedBinRange === "7d") windowMs = 7 * 24 * 60 * 60 * 1000;
    else if (heSelectedBinRange === "all") windowMs = Infinity;
    else if (heSelectedBinRange === "custom") {
        const hrs = parseFloat((document.getElementById("heBinCustomHours") || {}).value || "0");
        if (isNaN(hrs) || hrs < 5) {
            if (msgEl) {
                msgEl.style.color = "#ef4444";
                msgEl.textContent = isBN
                    ? "🔒 আপনি গত ৪ ঘণ্টার ভেতরের আইটেম ডিলিট করতে পারবেন না! (কমপক্ষে ৫ ঘণ্টা দিন)"
                    : "🔒 You cannot delete items from the last 4 hours! (Minimum 5 hours)";
            }
            return;
        }
        windowMs = hrs * 60 * 60 * 1000;
    }

    const pinInp = document.getElementById("heBinDelPinInput");
    const entered = pinInp ? pinInp.value : "";
    if (!(await hePinMatches(entered, false))) {
        logHeActivity("Wrong PIN", "Recycle Bin", "Bulk Delete Forever", "Wrong PIN on Recycle Bin bulk delete", { wrongPin: entered });
        saveHeLiveConfig();
        if (msgEl) {
            msgEl.style.color = "#ef4444";
            msgEl.textContent = isBN ? "❌ ভুল অ্যাডমিন পিন!" : "❌ Wrong Admin PIN!";
        }
        return;
    }

    let removedCount = 0;
    const kept = bin.filter(entry => {
        const age = now - Number(entry.deletedAt || 0);
        if (age < FOUR_HOURS_MS) return true;
        if (windowMs === Infinity || age <= windowMs) {
            removedCount++;
            return false;
        }
        return true;
    });

    if (removedCount === 0) {
        if (msgEl) {
            msgEl.style.color = "#ef4444";
            msgEl.textContent = isBN
                ? "🔒 গত ৪ ঘণ্টার ভেতরে ডিলিট করা আইটেম চিরতরে মুছে ফেলা যাবে না!"
                : "🔒 Items deleted in the last 4 hours cannot be permanently deleted!";
        }
        return;
    }

    heLiveConfig.recycleBin = kept;
    logHeActivity("Delete Forever", "Recycle Bin", `${removedCount} item(s)`, "Bulk permanently deleted from Recycle Bin");
    renderHeRecycleBin();
    closeHeBinDeleteModal();
    const ok = await saveHeLiveConfig();
    if (typeof showHeAdminFeedback === "function") {
        showHeAdminFeedback(
            ok
                ? (isBN ? `✅ ${removedCount}টি পুরোনো আইটেম চিরতরে ডিলিট হয়েছে!` : `✅ Permanently deleted ${removedCount} older item(s)!`)
                : getHeAdminLang().syncFail,
            ok
        );
    }
}

async function executeHeBinModalAction() {
    if (!hePendingBinAction) return;
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const { binId, actionType } = hePendingBinAction;
    const bin = Array.isArray(heLiveConfig.recycleBin) ? heLiveConfig.recycleBin : [];
    const idx = bin.findIndex(x => x.id === binId);
    if (idx === -1) { closeHeBinActionModal(); return; }

    const entry = bin[idx];
    const item = entry.item;
    const itemTitle = getHeBinItemTitle(entry);

    if (actionType === "deleteForever") {
        const FOUR_HOURS_MS = 4 * 60 * 60 * 1000;
        const errEl = document.getElementById("heBinModalErr");
        if ((Date.now() - Number(entry.deletedAt || 0)) < FOUR_HOURS_MS) {
            if (errEl) {
                errEl.style.color = "#ef4444";
                errEl.textContent = isBN
                    ? "🔒 গত ৪ ঘণ্টার ভেতরে ডিলিট করা আইটেম চিরতরে মুছে ফেলা যাবে না!"
                    : "🔒 Items deleted in the last 4 hours cannot be permanently deleted!";
            }
            return;
        }
        const pinInp = document.getElementById("heBinPinInput");
        const entered = pinInp ? pinInp.value : "";
        if (!(await hePinMatches(entered, false))) {
            logHeActivity("Wrong PIN", "Recycle Bin", itemTitle, "Wrong PIN on Delete Forever", { wrongPin: entered });
            saveHeLiveConfig();
            if (errEl) {
                errEl.style.color = "#ef4444";
                errEl.textContent = isBN ? "❌ ভুল অ্যাডমিন পিন!" : "❌ Wrong Admin PIN!";
            }
            return;
        }
        const actExtra = {
            previewImg: getHeBinItemThumb(entry),
            videoEmbed: (item && (item.fbEmbed || item.embedCode)) ? (item.fbEmbed || item.embedCode) : "",
            videoType: (item && (item.fbEmbed || item.embedCode)) ? "facebook" : ((item && (item.ytId || (entry.type === "fullEp" && item.type !== "facebook" && item.id))) ? "youtube" : ""),
            videoId: (item && (item.ytId || (entry.type === "fullEp" && item.type !== "facebook" && item.id))) ? (item.ytId || item.id) : "",
            keywords: (item && item.keywords) ? item.keywords : ""
        };
        bin.splice(idx, 1);
        logHeActivity("Deleted Forever", getHeBinTypeLabel(entry.type, false), itemTitle, "Permanently deleted from Recycle Bin", actExtra);
        closeHeBinActionModal();
        renderHeRecycleBin();
        const ok = await saveHeLiveConfig();
        if (typeof showHeAdminFeedback === "function") {
            showHeAdminFeedback(ok ? (isBN ? "✅ চিরতরে ডিলিট হয়েছে!" : "✅ Permanently deleted!") : getHeAdminLang().syncFail, ok);
        }
        return;
    }
    if (entry.type === "shorts") {
        if (typeof item._addedIdx === "number") {
            const clean = Object.assign({}, item);
            delete clean._addedIdx;
            if (!Array.isArray(heLiveConfig.addedShorts)) heLiveConfig.addedShorts = [];
            heLiveConfig.addedShorts.push(clean);
        } else {
            const key = item._baseKey || (typeof getHeShortKey === "function" ? getHeShortKey(item) : "");
            heLiveConfig.deletedShorts = (heLiveConfig.deletedShorts || []).filter(k => k !== key);
        }
    } else if (entry.type === "fullEp") {
        if (typeof item._addedIdx === "number") {
            const clean = Object.assign({}, item);
            delete clean._addedIdx;
            if (!Array.isArray(heLiveConfig.addedFullEpisodes)) heLiveConfig.addedFullEpisodes = [];
            heLiveConfig.addedFullEpisodes.push(clean);
        }
        if (item.id) {
            heLiveConfig.deletedFullEpisodes = (heLiveConfig.deletedFullEpisodes || []).filter(k => k !== item.id);
        }
    } else if (entry.type === "baahubali") {
        if (typeof item._addedIdx === "number") {
            const clean = Object.assign({}, item);
            delete clean._addedIdx;
            if (!Array.isArray(heLiveConfig.addedBaahubaliShorts)) heLiveConfig.addedBaahubaliShorts = [];
            heLiveConfig.addedBaahubaliShorts.push(clean);
        } else {
            const key = item._baseKey || (typeof getHeBhKey === "function" ? getHeBhKey(item) : "");
            heLiveConfig.deletedBaahubaliShorts = (heLiveConfig.deletedBaahubaliShorts || []).filter(k => k !== key);
        }
    } else if (entry.type === "baahubaliFull") {
        heLiveConfig.baahubaliFullEmbed = (item && item.embedCode) ? item.embedCode : "";
        heLiveConfig.baahubaliFullThumb = (item && item.thumb) ? item.thumb : "";
        const ta = document.getElementById("admBhFullEmbed");
        if (ta) ta.value = heLiveConfig.baahubaliFullEmbed;
        const th = document.getElementById("admBhFullThumb");
        if (th) th.value = heLiveConfig.baahubaliFullThumb;
    } else if (entry.type === "rockSong") {
        heLiveConfig.rockSongEmbed = (item && item.embedCode) ? item.embedCode : "";
        heLiveConfig.rockSongThumb = (item && item.thumb) ? item.thumb : "";
        const ta = document.getElementById("admRockEmbed");
        if (ta) ta.value = heLiveConfig.rockSongEmbed;
        const th = document.getElementById("admRockThumb");
        if (th) th.value = heLiveConfig.rockSongThumb;
    } else if (entry.type === "gallery") {
        if (typeof item._addedIdx === "number") {
            const clean = Object.assign({}, item);
            delete clean._addedIdx;
            if (!Array.isArray(heLiveConfig.addedPhotos)) heLiveConfig.addedPhotos = [];
            heLiveConfig.addedPhotos.push(clean);
        } else {
            const key = item._baseKey || (typeof getHePhotoKey === "function" ? getHePhotoKey(item) : "");
            heLiveConfig.deletedPhotos = (heLiveConfig.deletedPhotos || []).filter(k => k !== key);
        }
    }

    const restoreExtra = {
        previewImg: getHeBinItemThumb(entry),
        videoEmbed: (item && (item.fbEmbed || item.embedCode)) ? (item.fbEmbed || item.embedCode) : "",
        videoType: (item && (item.fbEmbed || item.embedCode)) ? "facebook" : ((item && (item.ytId || (entry.type === "fullEp" && item.type !== "facebook" && item.id))) ? "youtube" : ""),
        videoId: (item && (item.ytId || (entry.type === "fullEp" && item.type !== "facebook" && item.id))) ? (item.ytId || item.id) : "",
        keywords: (item && item.keywords) ? item.keywords : ""
    };
    bin.splice(idx, 1);
    logHeActivity("Restored", getHeBinTypeLabel(entry.type, false), itemTitle, "Restored from Recycle Bin", restoreExtra);
    closeHeBinActionModal();
    applyHeLiveConfigToSite(heLiveConfig);
    if (typeof populateAdminControls === "function") populateAdminControls();
    if (typeof refreshOpenHePreviews === "function") refreshOpenHePreviews();
    const ok = await saveHeLiveConfig();
    if (typeof showHeAdminFeedback === "function") {
        showHeAdminFeedback(ok ? (isBN ? "✅ আইটেম রিস্টোর হয়েছে!" : "✅ Item restored!") : getHeAdminLang().syncFail, ok);
    }
}
function updateHeActivityAndBinLangUI() {
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const setTxt = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
    const setPh = (id, txt) => { const el = document.getElementById(id); if (el) el.placeholder = txt; };

    setTxt("heTabActivityLog", isBN ? "📜 অ্যাক্টিভিটি লগ" : "📜 Activity Log");
    setTxt("heTabRecycleBin", isBN ? "🗑️ রিসাইকেল বিন" : "🗑️ Recycle Bin");
    setTxt("admTitleActivityLog", isBN ? "📜 অ্যাক্টিভিটি লগ" : "📜 Activity Log");
    setTxt("admTitleRecycleBin", isBN ? "🗑️ রিসাইকেল বিন" : "🗑️ Recycle Bin");
    const dustBtn = document.getElementById("admBtnOpenActDelete");
    if (dustBtn) dustBtn.setAttribute("title", isBN ? "অ্যাক্টিভিটি লগ ডিলিট করুন" : "Delete Activity Log");
    const binDustBtn = document.getElementById("admBtnOpenBinDelete");
    if (binDustBtn) binDustBtn.setAttribute("title", isBN ? "রিসাইকেল বিন ডিলিট করুন" : "Delete Recycle Bin Items");

    setTxt("heActDetailTitle", isBN ? "অ্যাক্টিভিটির বিস্তারিত" : "Activity Details");
    setTxt("heActDetailCloseBtn", isBN ? "বন্ধ করুন" : "Close");

    setTxt("heActDelTitle", isBN ? "অ্যাক্টিভিটি লগ ডিলিট" : "Delete Activity Log");
    setTxt("heActDelSub", isBN ? "পুরোনো অ্যাক্টিভিটি মুছতে সময়সীমা বেছে নিন।" : "Choose a time range to clear older activity records.");
    setTxt("heActDelProtectNote", isBN ? "🔒 গত ৪ ঘণ্টার ভেতরের অ্যাক্টিভিটি ডিলিট করা যাবে না।" : "🔒 Activity from the last 4 hours cannot be deleted.");
    setTxt("heActRange5h", isBN ? "গত ৫ ঘণ্টা" : "Last 5 Hours");
    setTxt("heActRange24h", isBN ? "গত ২৪ ঘণ্টা" : "Last 24 Hours");
    setTxt("heActRange7d", isBN ? "গত ৭ দিন" : "Last 7 Days");
    setTxt("heActRangeAll", isBN ? "সব সময়" : "All Time");
    setTxt("heActRangeCustom", isBN ? "কাস্টম সময় (কমপক্ষে ৫ ঘণ্টা)" : "Custom Range (Min 5 Hours)");
    setTxt("heActCustomLbl", isBN ? "ঘণ্টা (কমপক্ষে ৫ ঘণ্টা)" : "Hours (Minimum 5 Hours)");
    setTxt("heActDelCancelBtn", isBN ? "বাতিল" : "Cancel");
    setTxt("heActDelConfirmBtn", isBN ? "ডিলিট" : "Delete");

    setTxt("heBinDelTitle", isBN ? "রিসাইকেল বিন ডিলিট" : "Delete Recycle Bin Items");
    setTxt("heBinDelSub", isBN ? "পুরোনো ডিলিট করা আইটেম চিরতরে মুছতে সময়সীমা বেছে নিন।" : "Choose a time range to permanently delete older items.");
    setTxt("heBinDelProtectNote", isBN ? "🔒 গত ৪ ঘণ্টার ভেতরে ডিলিট করা আইটেম চিরতরে মুছে ফেলা যাবে না।" : "🔒 Items deleted in the last 4 hours cannot be permanently deleted.");
    setTxt("heBinRange5h", isBN ? "গত ৫ ঘণ্টা" : "Last 5 Hours");
    setTxt("heBinRange24h", isBN ? "গত ২৪ ঘণ্টা" : "Last 24 Hours");
    setTxt("heBinRange7d", isBN ? "গত ৭ দিন" : "Last 7 Days");
    setTxt("heBinRangeAll", isBN ? "সব সময়" : "All Time");
    setTxt("heBinRangeCustom", isBN ? "কাস্টম সময় (কমপক্ষে ৫ ঘণ্টা)" : "Custom Range (Min 5 Hours)");
    setTxt("heBinCustomLbl", isBN ? "ঘণ্টা (কমপক্ষে ৫ ঘণ্টা)" : "Hours (Minimum 5 Hours)");
    setTxt("heBinDelPinLbl", isBN ? "অ্যাডমিন পিন" : "Admin PIN");
    setPh("heBinDelPinInput", isBN ? "অ্যাডমিন পিন লিখুন" : "Enter Admin PIN");
    setTxt("heBinDelCancelBtn", isBN ? "বাতিল" : "Cancel");
    setTxt("heBinDelConfirmBtn", isBN ? "চিরতরে ডিলিট" : "Delete Forever");
setTxt("heBinPinLbl", isBN ? "অ্যাডমিন পিন" : "Admin PIN");
    setPh("heBinPinInput", isBN ? "অ্যাডমিন পিন লিখুন" : "Enter Admin PIN");
    setTxt("heBinModalCancelBtn", isBN ? "বাতিল" : "Cancel");

    setTxt("heBinDetailTitle", isBN ? "রিসাইকেল বিন আইটেমের বিস্তারিত" : "Recycle Bin Item Details");
    setTxt("heBinDetailRestoreBtn", isBN ? "♻️ রিস্টোর" : "♻️ Restore");
    setTxt("heBinDetailPurgeBtn", isBN ? "🗑️ চিরতরে ডিলিট" : "🗑️ Delete Forever");
    setTxt("heBinDetailCloseBtn", isBN ? "বন্ধ করুন" : "Close");

    /* v3.17 loading: log/bin render on their tab, not at boot */
    if (document.body.classList.contains("admin-panel-open")) {
        renderHeActivityLog();
        renderHeRecycleBin();
    }
}
/* ===== AUTO-CLOSE ADMIN PANEL & PIN MODAL AFTER 5 MINUTES AWAY ===== */
const HE_ADMIN_LEAVE_GRACE_MS = 5 * 60 * 1000;
let heAdminHiddenAt = null;
let heAdminLeaveTimer = null;

function isHeSecurityModalOpen() {
    const adm = document.getElementById("heAdminDashboardModal");
    const pin = document.getElementById("hePinModal");
    return Boolean((adm && adm.classList.contains("active")) || (pin && pin.classList.contains("active")));
}

function forceCloseHeSecurityOnLeave() {
    const adm = document.getElementById("heAdminDashboardModal");
    if (adm && adm.classList.contains("active")) {
        closeHeAdminDashboard();
    }
    const pin = document.getElementById("hePinModal");
    if (pin && pin.classList.contains("active")) {
        closeHePinModal();
    }
    heAdminHiddenAt = null;
    if (heAdminLeaveTimer) {
        clearTimeout(heAdminLeaveTimer);
        heAdminLeaveTimer = null;
    }
}

document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
        if (!isHeSecurityModalOpen()) return;
        if (heAdminHiddenAt === null) heAdminHiddenAt = Date.now();
        clearTimeout(heAdminLeaveTimer);
        heAdminLeaveTimer = setTimeout(() => {
            if (document.hidden && isHeSecurityModalOpen()) {
                forceCloseHeSecurityOnLeave();
            }
        }, HE_ADMIN_LEAVE_GRACE_MS);
    } else {
        clearTimeout(heAdminLeaveTimer);
        heAdminLeaveTimer = null;
        if (heAdminHiddenAt !== null && (Date.now() - heAdminHiddenAt >= HE_ADMIN_LEAVE_GRACE_MS)) {
            forceCloseHeSecurityOnLeave();
        }
        heAdminHiddenAt = null;
    }
});
// ===== HOOK LANGUAGE SWITCH, PHONE BACK / ESC & HOVER SOUNDS =====
(function hookHeAdminSystem() {
    const _origToggleLang = window.toggleLang;
    if (typeof _origToggleLang === "function") {
        window.toggleLang = function() {
            _origToggleLang();
            applyHeAdminLanguageUI();
        };
    }
    const _origTooltips = window.updateAllButtonTooltips;
    if (typeof _origTooltips === "function") {
        window.updateAllButtonTooltips = function() {
            _origTooltips();
            applyHeAdminLanguageUI();
        };
    }
    const _origBackAction = window.handleUniversalBackAction;
    if (typeof _origBackAction === "function") {
        window.handleUniversalBackAction = function() {
            const admModal = document.getElementById("heAdminDashboardModal");
            if (admModal && admModal.classList.contains("active")) {
                closeHeAdminDashboard();
                return true;
            }
            const pinModal = document.getElementById("hePinModal");
            if (pinModal && pinModal.classList.contains("active")) {
                closeHePinModal();
                return true;
            }
            return _origBackAction();
        };
    }
    document.addEventListener("DOMContentLoaded", () => {
        loadHeLiveConfigOnBoot();
        
document.querySelectorAll("#hePinModal button, #heAdminDashboardModal button, #heAdminLockBtn").forEach(btn => {
            btn.addEventListener("mouseenter", () => {  });
        });
    });
})();

/* ===== v3.19: Admin panel separate-page accordion + settings search =====
   Every section, sub-section and sub-sub-section has ONE button, named
   after itself (Logo, Light & FX, Winter Mode …) — no separate Edit
   button. All sections start CLOSED; the named button opens/closes,
   and opening one closes the previously open one at the same level.
   A settings search (Bengali / English / Roman Bengali) brings any
   setting in front of the admin: tab switch + open chain + scroll + flash. */
(function () {
    "use strict";
    function isBN318() { return (typeof currentLang !== "undefined" && currentLang === "BN"); }

    /* Short name of a section from its own title text (EN or BN):
       "3. Mode-Wise Wallpaper & …" -> "Mode-Wise Wallpaper" */
    function shortName318(text) {
        var t = String(text || "").replace(/\s+/g, " ").trim();
        t = t.replace(/^[\d০-৯\s.\-–—]+/, "");
        t = t.replace(/^[^\p{L}\p{N}]+/u, "");
        t = t.split(/[,(&:]/)[0].split(/\s+(after|before|when)\s+/i)[0].trim();
        var words = t.split(" ").filter(Boolean);
        while (words.length && /^(after|and|the|of|ও|এবং)$/i.test(words[words.length - 1])) words.pop();
        if (words.length > 4) words = words.slice(0, 4);
        t = words.join(" ");
        if (t.length > 30) t = words.slice(0, 3).join(" ");
        return t || (isBN318() ? "সেকশন" : "Section");
    }
    function namedBtnTitle() {
        return isBN318() ? "এই সেকশন খুলুন / বন্ধ করুন" : "Open / close this section";
    }
    /* Create the ONE named button for a section that has none yet.
       Its label follows the section title element (language switch too). */
    function makeNamedBtn(labelEl, onToggle) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "he-acc-toggle-btn";
        if (labelEl && labelEl.id) b.dataset.heLabelSrc = labelEl.id;
        b.innerHTML = '<span class="he-acc-btn-txt">' +
            shortName318(labelEl ? labelEl.textContent : "") +
            '</span><span class="he-acc-chev">▼</span>';
        b.title = namedBtnTitle();
        b.addEventListener("click", function (e) { e.stopPropagation(); onToggle(); });
        return b;
    }
    /* Turn an existing named header button (Logo / Light & FX / …) into
       the section's single toggle: its own action still runs, and the
       accordion opens/closes with it. Any drawer inside follows. */
    function adoptNamedBtn(btn, unit, siblingsFn) {
        btn.classList.add("he-acc-toggle-btn");
        if (!btn.querySelector(".he-acc-chev")) {
            var chev = document.createElement("span");
            chev.className = "he-acc-chev";
            chev.textContent = "▼";
            btn.appendChild(chev);
        }
        btn.addEventListener("click", function () {
            var willOpen = accToggle(unit, siblingsFn());
            var drawer = unit.querySelector(".he-logo-drawer");
            if (drawer) setTimeout(function () {
                drawer.classList.toggle("open", willOpen);
            }, 0);
        });
        return btn;
    }

    /* Close siblings at the same level, then toggle this one. */
    function accToggle(unit, siblings) {
        var willOpen = !unit.classList.contains("he-acc-open");
        siblings.forEach(function (s) { if (s !== unit) s.classList.remove("he-acc-open"); });
        unit.classList.toggle("he-acc-open", willOpen);
        return willOpen;
    }
    function siblingUnits(unit, selector) {
        var parent = unit.parentElement;
        if (!parent) return [unit];
        return Array.prototype.slice.call(parent.querySelectorAll(":scope > " + selector));
    }

    function wrapBody(unit, keepEls) {
        var body = document.createElement("div");
        body.className = "he-acc-body";
        var inner = document.createElement("div");
        inner.className = "he-acc-inner";
        body.appendChild(inner);
        var kids = Array.prototype.slice.call(unit.childNodes);
        kids.forEach(function (k) {
            if (keepEls.indexOf(k) === -1) inner.appendChild(k);
        });
        unit.appendChild(body);
        return body;
    }

    var built318 = false;
    function buildAccordion318() {
        if (built318) return;
        var modal = document.getElementById("heAdminDashboardModal");
        if (!modal) return;
        built318 = true;

        /* --- sub-sub level first: New Year template bars + their grid --- */
        modal.querySelectorAll(".he-ny-tpl-bar").forEach(function (bar) {
            var next = bar.nextElementSibling;
            if (!next || bar.dataset.heAcc318) return;
            bar.dataset.heAcc318 = "1";
            var unit = document.createElement("div");
            unit.className = "he-acc-unit he-acc-sub2";
            bar.parentNode.insertBefore(unit, bar);
            unit.appendChild(bar);
            var body = document.createElement("div");
            body.className = "he-acc-body";
            var inner = document.createElement("div");
            inner.className = "he-acc-inner";
            inner.appendChild(next);
            body.appendChild(inner);
            unit.appendChild(body);
            bar.appendChild(makeNamedBtn(bar.querySelector("label, .he-ny-label, span"), function () {
                accToggle(unit, siblingUnits(unit, ".he-acc-sub2"));
            }));
        });

        /* --- sub level: Winter / New Year season boxes --- */
        modal.querySelectorAll(".he-season-box").forEach(function (box) {
            if (box.dataset.heAcc318) return;
            box.dataset.heAcc318 = "1";
            box.classList.add("he-acc-unit", "he-acc-sub");
            var head = box.querySelector(":scope > .he-season-head");
            var keep = head ? [head] : [];
            wrapBody(box, keep);
            if (head) head.appendChild(makeNamedBtn(head.querySelector(".he-season-name, span"), function () {
                accToggle(box, siblingUnits(box, ".he-acc-sub"));
            }));
        });

        /* --- top level: every admin card in every tab --- */
        modal.querySelectorAll(".he-tab-pane").forEach(function (pane) {
            var cards = Array.prototype.slice.call(pane.querySelectorAll(".he-admin-card"));
            cards.forEach(function (card) {
                if (card.dataset.heAcc318) return;
                card.dataset.heAcc318 = "1";
                card.classList.add("he-acc-unit", "he-acc-card");
                var title = card.querySelector(":scope > .he-admin-card-title");
                var head;
                if (title && title.tagName === "DIV") {
                    head = title;
                    head.classList.add("he-acc-head");
                    var firstSpan = head.querySelector(":scope > span");
                    if (firstSpan) firstSpan.classList.add("he-acc-title");
                } else {
                    head = document.createElement("div");
                    head.className = "he-acc-head";
                    if (title) { title.classList.add("he-acc-title"); head.appendChild(title); }
                    card.insertBefore(head, card.firstChild);
                }
                var body = wrapBody(card, [head]);
                /* ONE button per section, named after itself. An existing
                   named header button (Logo / Light & FX / Wallpaper …)
                   becomes that toggle; secondary header buttons (Reset,
                   clear …) move inside the section body, still working. */
                var headBtns = Array.prototype.slice.call(head.querySelectorAll("button"));
                var primary = null;
                headBtns.forEach(function (btn) {
                    var t = (btn.textContent || "").trim();
                    if (!primary && t && !/reset|✕|🗑/i.test(t)) primary = btn;
                });
                var extras = headBtns.filter(function (btn) { return btn !== primary; });
                if (extras.length) {
                    var actRow = document.createElement("div");
                    actRow.className = "he-acc-head-actions";
                    extras.forEach(function (btn) { actRow.appendChild(btn); });
                    var inner = body.querySelector(".he-acc-inner");
                    if (inner) inner.insertBefore(actRow, inner.firstChild);
                }
                if (primary) {
                    adoptNamedBtn(primary, card, function () { return cards; });
                } else {
                    var titleEl = head.querySelector(".he-acc-title, span, label");
                    head.appendChild(makeNamedBtn(titleEl, function () {
                        accToggle(card, cards);
                    }));
                }
                /* Default: every section starts closed. */
                card.classList.remove("he-acc-open");
                card.querySelectorAll(".he-logo-drawer.open").forEach(function (d) {
                    d.classList.remove("open");
                });
            });
        });

        injectKeywordInputs318();
        buildAdminSearch318();
        refreshAdmin318Texts();
    }

    /* ===== Optional search-keyword inputs on the add forms ===== */
    function kwField(id) {
        var wrap = document.createElement("div");
        wrap.className = "he-kw-add-wrap";
        wrap.innerHTML = '<label class="he-label he-kw-add-label"></label>' +
            '<input type="text" id="' + id + '" class="he-input he-kw-add-input" placeholder="e.g. honey, #romantic, cute">';
        return wrap;
    }
    function injectKeywordInputs318() {
        var spots = [
            ["admShortTitle", "admShortKeywords"],
            ["admFullEpTitle", "admFullEpKeywords"],
            ["admBhTitle", "admBhKeywords"],
            ["admRockNewLabelBn", "admRockNewKeywords"]
        ];
        spots.forEach(function (pair) {
            var anchor = document.getElementById(pair[0]);
            if (!anchor || document.getElementById(pair[1])) return;
            var host = anchor.closest("div") || anchor.parentElement;
            if (host && host.parentElement) host.parentElement.insertBefore(kwField(pair[1]), host.nextSibling);
        });
    }
    /* Normalise "a, #b c" -> "a, b, c" (comma or hashtag, both fine). */
    window.heNormalizeKeywords318 = function (raw) {
        var seen = {}, out = [];
        String(raw || "").split(/[,\n]+/).forEach(function (part) {
            part.trim().split(/\s+/).forEach(function (w) {
                var t = w.replace(/^#+/, "").trim();
                if (!t) return;
                var k = t.toLowerCase();
                if (seen[k]) return;
                seen[k] = 1; out.push(t);
            });
        });
        return out.join(", ");
    };
    window.heReadKeywords318 = function (id) {
        var el = document.getElementById(id);
        return el ? window.heNormalizeKeywords318(el.value) : "";
    };

    /* ===== Admin settings search ===== */
    /* Synonym dictionary: English + Bengali + Roman Bengali for every area. */
    var SYN318 = [
        ["website name title brand", "ওয়েবসাইটের নাম টাইটেল ব্র্যান্ডিং", "website er naam title branding"],
        ["wallpaper cover slideshow background", "ওয়ালপেপার কভার স্লাইডশো ব্যাকগ্রাউন্ড ছবি", "wallpaper cover chobi background"],
        ["seasonal winter snow snowfall", "সিজনাল শীত বরফ তুষার স্নো", "shit borof snow winter"],
        ["new year countdown celebration fireworks greeting glass bar", "নতুন বছর নিউ ইয়ার কাউন্টডাউন উদযাপন আতশবাজি", "notun bochor new year countdown udjapon"],
        ["logo light fx animation spotlight", "লোগো আলো অ্যানিমেশন লাইট", "logo alo animation light"],
        ["reels short video add preview", "রিলস শর্ট ভিডিও যোগ প্রিভিউ", "reels short video jog preview"],
        ["full episode welcome video", "ফুল এপিসোড সম্পূর্ণ পর্ব ভিডিও", "full episode sompurno porbo"],
        ["baahubali 2d short full episode", "বাহুবলী শর্ট ফুল এপিসোড", "bahubali baahubali short"],
        ["rock song comic video", "রক সং গান ভিডিও", "rock song gaan"],
        ["gallery photo picture collection caption", "গ্যালারি ছবি কালেকশন ক্যাপশন", "gallery chobi caption"],
        ["schedule scheduled publish later photo", "শিডিউল নির্ধারিত প্রকাশ পরে ছবি", "schedule pore prokash chobi"],
        ["filter bar keyword assign create", "ফিল্টার বার কিওয়ার্ড তৈরি", "filter keyword toiri"],
        ["button style switch label shape template", "বাটন স্টাইল সুইচ লেবেল আকার", "button style label akar"],
        ["ui style search placeholder thank you menu", "ইউআই স্টাইল সার্চ ধন্যবাদ মেনু", "ui style search dhonnobad menu"],
        ["font fonts typography letter", "ফন্ট লেখার স্টাইল অক্ষর", "font lekha okkhor"],
        ["activity log history record", "অ্যাক্টিভিটি লগ ইতিহাস রেকর্ড", "activity log itihas"],
        ["recycle bin deleted restore trash", "রিসাইকেল বিন ডিলিট ফিরিয়ে আনা", "recycle bin delete firiye"],
        ["security pin password master key lock", "সিকিউরিটি পিন পাসওয়ার্ড মাস্টার কি লক", "security pin password lock"],
        ["keyword keywords search tag hashtag", "কিওয়ার্ড সার্চ ট্যাগ হ্যাশট্যাগ", "keyword search tag"],
        ["sound voice music audio", "সাউন্ড ভয়েস গান অডিও", "sound voice gaan audio"],
        ["template style design look", "টেমপ্লেট স্টাইল ডিজাইন", "template style design"],
        ["fullscreen cover photo right click long press", "ফুলস্ক্রিন কভার ছবি লং প্রেস", "fullscreen cover chobi"]
    ];
    function tokens318(text) {
        return String(text || "").toLowerCase().split(/[^\p{L}\p{M}\p{N}]+/u).filter(Boolean);
    }
    function tokenHit318(tokens, w) {
        return tokens.some(function (t) { return t === w || (w.length >= 4 && t.indexOf(w) === 0); });
    }
    function expandSyn318(text) {
        var tokens = tokens318(text);
        var extra = [];
        SYN318.forEach(function (row) {
            var hit = row.some(function (cell) {
                return cell.split(/\s+/).some(function (w) { return w.length > 2 && tokenHit318(tokens, w); });
            });
            if (hit) extra.push(row.join(" "));
        });
        return (text + " " + extra.join(" ")).toLowerCase();
    }

    var searchIndex318 = null;
    function buildSearchIndex318() {
        var modal = document.getElementById("heAdminDashboardModal");
        var entries = [];
        modal.querySelectorAll(".he-tab-pane").forEach(function (pane) {
            var tabBtn = document.querySelector('#heAdminTabs .he-tab-btn[onclick*="\'' + paneTabName318(pane.id) + '\'"]');
            var tabName = tabBtn ? tabBtn.textContent.trim() : pane.id;
            pane.querySelectorAll(".he-admin-card").forEach(function (card) {
                var titleEl = card.querySelector(".he-admin-card-title, .he-acc-title");
                var title = titleEl ? titleEl.textContent.replace(/✏️\s*(Edit|এডিট)\s*▼?/g, "").trim() : tabName;
                entries.push({ label: title, tab: tabName, pane: pane, card: card, sub: null,
                    hay: expandSyn318(title + " " + tabName) });
                /* sub-sections + every labelled setting inside the card */
                card.querySelectorAll(".he-season-box, .he-acc-sub2").forEach(function (sub) {
                    var st = sub.querySelector(".he-season-name, .he-ny-label");
                    var sTitle = st ? st.textContent.trim() : "";
                    if (sTitle) entries.push({ label: sTitle, tab: tabName, pane: pane, card: card, sub: sub,
                        hay: expandSyn318(sTitle + " " + title + " " + tabName) });
                });
                card.querySelectorAll("label, .he-ny-label").forEach(function (lab) {
                    var lt = lab.textContent.trim().replace(/\s+/g, " ");
                    if (lt.length < 3 || lt.length > 90) return;
                    var sub = lab.closest(".he-season-box, .he-acc-sub2");
                    entries.push({ label: lt, tab: tabName, pane: pane, card: card, sub: sub,
                        hay: expandSyn318(lt + " " + title + " " + tabName) });
                });
            });
        });
        /* de-duplicate identical labels keeping the first */
        var seen = {};
        searchIndex318 = entries.filter(function (e) {
            var k = e.label.toLowerCase() + "|" + e.tab;
            if (seen[k]) return false;
            seen[k] = 1; return true;
        });
        return searchIndex318;
    }
    function paneTabName318(paneId) {
        var map = { hePaneBrand: "brand", hePaneLogo: "logo", hePaneVideos: "videos",
            hePaneBaahubali: "baahubali", hePaneRockSong: "rockSong", hePaneGallery: "gallery",
            hePaneFilters: "filters", hePaneDualBtn: "dualBtn", hePaneUiStyles: "uiStyles",
            hePaneFonts: "fonts", hePaneActivityLog: "activityLog",
            hePaneRecycleBin: "recycleBin", hePaneSecurity: "security" };
        return map[paneId] || "";
    }

    function gotoSetting318(entry) {
        var tabName = paneTabName318(entry.pane.id);
        var btn = document.querySelector('#heAdminTabs .he-tab-btn[onclick*="\'' + tabName + '\'"]');
        if (typeof switchHeAdminTab === "function") switchHeAdminTab(tabName, btn);
        /* open the chain: card, then sub-section */
        entry.pane.querySelectorAll(".he-admin-card").forEach(function (c) {
            c.classList.toggle("he-acc-open", c === entry.card);
        });
        if (entry.sub) {
            var parent = entry.sub.parentElement;
            if (parent) parent.querySelectorAll(":scope > .he-acc-unit").forEach(function (s) {
                s.classList.toggle("he-acc-open", s === entry.sub);
            });
            entry.sub.classList.add("he-acc-open");
            /* open any drawer hiding it */
            var drawer = entry.sub.closest(".he-logo-drawer");
            if (drawer) drawer.classList.add("open");
        }
        var target = entry.sub || entry.card;
        setTimeout(function () {
            target.scrollIntoView({ behavior: "smooth", block: "start" });
            target.classList.remove("he-acc-flash");
            void target.offsetWidth;
            target.classList.add("he-acc-flash");
            setTimeout(function () { target.classList.remove("he-acc-flash"); }, 3200);
        }, 120);
        hideSearchResults318();
    }

    var resultsBox318 = null;
    function hideSearchResults318() { if (resultsBox318) resultsBox318.style.display = "none"; }

    function suggestionKeywords318() {
        var pool = isBN318()
            ? ["ওয়ালপেপার", "লোগো", "নতুন বছর", "বরফ", "রিলস ভিডিও", "ফুল এপিসোড", "বাহুবলী", "রক সং", "গ্যালারি ছবি", "ফিল্টার", "বাটন স্টাইল", "ফন্ট", "পাসওয়ার্ড", "কিওয়ার্ড"]
            : ["Wallpaper", "Logo", "New Year", "Snow", "Reels Video", "Full Episode", "Baahubali", "Rock Song", "Gallery Photo", "Filter", "Button Style", "Fonts", "Password", "Keywords"];
        var copy = pool.slice();
        for (var i = copy.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var t = copy[i]; copy[i] = copy[j]; copy[j] = t;
        }
        return copy.slice(0, 3);
    }

    function runAdminSearch318(query) {
        if (!resultsBox318) return;
        var q = String(query || "").trim().toLowerCase();
        if (!q) { hideSearchResults318(); return; }
        var idx = searchIndex318 || buildSearchIndex318();
        var words = q.split(/\s+/).filter(Boolean);
        var scored = [];
        idx.forEach(function (e) {
            var score = 0;
            var hayTokens = e.hayTokens || (e.hayTokens = tokens318(e.hay));
            words.forEach(function (w) {
                if (e.label.toLowerCase().indexOf(w) !== -1) score += 3;
                else if (tokenHit318(hayTokens, w)) score += 1;
            });
            if (score >= words.length) scored.push({ e: e, score: score });
        });
        scored.sort(function (a, b) { return b.score - a.score; });
        resultsBox318.innerHTML = "";
        if (!scored.length) {
            var none = document.createElement("div");
            none.className = "he-adm-search-none";
            none.innerHTML = (isBN318()
                ? "আপনার search দেওয়া জিনিসটি খুঁজে পাইনি। নিচের keyword দিয়ে চেষ্টা করুন:"
                : "Could not find what you searched for. Try one of these keywords:");
            var chips = document.createElement("div");
            chips.className = "he-kw-chips";
            suggestionKeywords318().forEach(function (kw) {
                var chip = document.createElement("button");
                chip.type = "button";
                chip.className = "he-kw-chip";
                chip.textContent = kw;
                chip.addEventListener("click", function () {
                    var inp = document.getElementById("heAdmSearchInput");
                    if (inp) { inp.value = kw; runAdminSearch318(kw); inp.focus(); }
                });
                chips.appendChild(chip);
            });
            none.appendChild(chips);
            resultsBox318.appendChild(none);
        } else {
            scored.slice(0, 12).forEach(function (s) {
                var item = document.createElement("button");
                item.type = "button";
                item.className = "he-adm-search-item";
                item.innerHTML = "<span></span><span class=\"he-adm-search-tab\"></span>";
                item.children[0].textContent = s.e.label;
                item.children[1].textContent = s.e.tab;
                item.addEventListener("click", function () { gotoSetting318(s.e); });
                resultsBox318.appendChild(item);
            });
        }
        resultsBox318.style.display = "block";
    }

    function buildAdminSearch318() {
        if (document.getElementById("heAdmSearchInput")) return;
        var tabs = document.getElementById("heAdminTabs");
        if (!tabs) return;
        var wrap = document.createElement("div");
        wrap.className = "he-adm-search-wrap";
        wrap.innerHTML =
            '<div class="he-adm-search-box"><span class="he-adm-search-ico">🔍</span>' +
            '<input type="text" id="heAdmSearchInput" autocomplete="off">' +
            '<button type="button" class="he-adm-search-clear" id="heAdmSearchClear"></button></div>' +
            '<div class="he-adm-search-results" id="heAdmSearchResults"></div>';
        tabs.parentNode.insertBefore(wrap, tabs.nextSibling);
        resultsBox318 = wrap.querySelector("#heAdmSearchResults");
        var inp = wrap.querySelector("#heAdmSearchInput");
        var clear = wrap.querySelector("#heAdmSearchClear");
        var timer = null;
        inp.addEventListener("input", function () {
            clear.style.display = inp.value ? "block" : "none";
            clearTimeout(timer);
            timer = setTimeout(function () { runAdminSearch318(inp.value); }, 160);
        });
        inp.addEventListener("keydown", function (e) {
            if (e.key === "Enter") {
                var first = resultsBox318.querySelector(".he-adm-search-item");
                if (first) first.click();
            } else if (e.key === "Escape") { hideSearchResults318(); }
        });
        clear.addEventListener("click", function () {
            inp.value = ""; clear.style.display = "none";
            hideSearchResults318(); inp.focus();
        });
        document.addEventListener("click", function (e) {
            if (!wrap.contains(e.target)) hideSearchResults318();
        });
    }

    function refreshAdmin318Texts() {
        var inp = document.getElementById("heAdmSearchInput");
        if (inp) inp.placeholder = isBN318()
            ? "সেটিং খুঁজুন… (বাংলা / English যেভাবেই লিখুন)"
            : "Search settings… (Bengali or English)";
        var clear = document.getElementById("heAdmSearchClear");
        if (clear) clear.textContent = isBN318() ? "মুছুন" : "Clear";
        document.querySelectorAll(".he-acc-toggle-btn[data-he-label-src]").forEach(function (b) {
            var src = document.getElementById(b.dataset.heLabelSrc);
            var txt = b.querySelector(".he-acc-btn-txt");
            if (src && txt) txt.textContent = shortName318(src.textContent);
            b.title = namedBtnTitle();
        });
        document.querySelectorAll(".he-kw-add-label").forEach(function (s) {
            s.textContent = isBN318()
                ? "সার্চ কিওয়ার্ড (ঐচ্ছিক — কমা বা # দিয়ে)"
                : "Search Keywords (optional — comma or #)";
        });
        var kwLbl = document.getElementById("heEditKeywordsLabel");
        if (kwLbl) kwLbl.textContent = isBN318()
            ? "সার্চ কিওয়ার্ড (ঐচ্ছিক — কমা বা # দিয়ে, ওয়েবসাইটে দেখাবে না)"
            : "Search Keywords (optional — comma or #, hidden on website)";
        searchIndex318 = null; /* labels may have changed language */
        /* v3.20: open admin-search results switch language instantly too */
        if (resultsBox318 && resultsBox318.style.display === "block" && inp && inp.value.trim()) {
            runAdminSearch318(inp.value);
        }
    }
    window.heRefreshAdmin318Texts = refreshAdmin318Texts;

    /* Build when the dashboard opens (password screen untouched). */
    var origOpen318 = window.openHeAdminDashboard;
    if (typeof origOpen318 === "function") {
        window.openHeAdminDashboard = function () {
            var r = origOpen318.apply(this, arguments);
            try { buildAccordion318(); refreshAdmin318Texts(); } catch (e) {}
            return r;
        };
    }
    var origToggleLang318 = window.toggleLang;
    if (typeof origToggleLang318 === "function") {
        window.toggleLang = function () {
            var r = origToggleLang318.apply(this, arguments);
            setTimeout(refreshAdmin318Texts, 60);
            return r;
        };
    }
    var origLang318 = window.heAdmToggleLang;
    if (typeof origLang318 === "function") {
        window.heAdmToggleLang = function () {
            var r = origLang318.apply(this, arguments);
            setTimeout(refreshAdmin318Texts, 60);
            return r;
        };
    }
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", function () { try { buildAccordion318(); } catch (e) {} });
    } else {
        try { buildAccordion318(); } catch (e) {}
    }
})();

/* ===== v3.22: Scheduled photo publish =====
   A photo added with a schedule date+time (Dhaka wall-clock) is saved in
   addedPhotos with publishAt (epoch ms) and stays hidden from the public
   gallery/search until that moment; then it appears automatically on every
   device (page load after the time, or the lightweight timer below if the
   page is already open). The optional display date/time on the photo is a
   separate thing and is never changed by scheduling. Photos only. */
(function () {
    "use strict";
    function isBN322() { return (typeof currentLang !== "undefined" && currentLang === "BN"); }
    function esc322(s) {
        return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
            .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    }
    /* "2027-01-01T19:11" (Dhaka wall-clock) -> epoch ms. Dhaka is UTC+6, no DST. */
    window.heSchedParseDhaka322 = function (v) {
        var m = String(v || "").match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
        if (!m) return 0;
        return Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]) - 6 * 3600000;
    };
    /* epoch ms -> "2027-01-01T19:11" Dhaka wall-clock (for datetime-local) */
    function toDhakaInput322(epoch) {
        var d = new Date(Number(epoch) + 6 * 3600000);
        var p = function (n) { return String(n).padStart(2, "0"); };
        return d.getUTCFullYear() + "-" + p(d.getUTCMonth() + 1) + "-" + p(d.getUTCDate()) +
            "T" + p(d.getUTCHours()) + ":" + p(d.getUTCMinutes());
    }
    window.heSchedFmtDhaka322 = function (epoch) {
        try {
            return new Intl.DateTimeFormat(isBN322() ? "bn-BD" : "en-GB", {
                timeZone: "Asia/Dhaka", day: "numeric", month: "short", year: "numeric",
                hour: "numeric", minute: "2-digit", hour12: true
            }).format(new Date(Number(epoch)));
        } catch (e) { return new Date(Number(epoch)).toLocaleString(); }
    };
    function schedList322() {
        var arr = (typeof heLiveConfig !== "undefined" && Array.isArray(heLiveConfig.addedPhotos)) ? heLiveConfig.addedPhotos : [];
        var now = Date.now();
        return arr.map(function (p, i) { return { p: p, i: i }; })
            .filter(function (x) { return x.p && Number(x.p.publishAt) > now; })
            .sort(function (a, b) { return Number(a.p.publishAt) - Number(b.p.publishAt); });
    }
    function filterLabels322(p) {
        var ids = Array.isArray(p.assignedFilters) ? p.assignedFilters : [];
        if (!ids.length) return isBN322() ? "সব ফিল্টার" : "All filters";
        var cfg = (typeof getHeFilterBarConfig === "function") ? getHeFilterBarConfig() : [];
        return ids.map(function (id) {
            var f = cfg.find(function (x) { return x.id === id; });
            return f ? (isBN322() ? (f.labelBn || f.labelEn || id) : (f.labelEn || f.labelBn || id)) : id;
        }).join(", ");
    }
    window.heRenderSchedPhotos322 = function () {
        var box = document.getElementById("heSchedList322");
        if (!box) return;
        var bn = isBN322();
        var title = document.getElementById("admTitleSchedPhotos");
        if (title) title.textContent = bn ? "৮. শিডিউল করা ছবি (এখনো প্রকাশ হয়নি)" : "8. Scheduled Photos (Not Published Yet)";
        var lbl = document.getElementById("admLblPhotoPublishAt");
        if (lbl) lbl.textContent = bn ? "🕒 শিডিউল প্রকাশের তারিখ ও সময় (ঐচ্ছিক — ঢাকার সময়)" : "🕒 Schedule Publish Date & Time (Optional — Dhaka time)";
        var hint = document.getElementById("admHintPhotoPublishAt");
        if (hint) hint.textContent = bn
            ? "চাপ দিয়ে তারিখ ও সময় বেছে নিন — লিখতে হবে না। না দিলে এখনই প্রকাশ হবে। সময় দিলে ওই সময়ের আগে ছবি ওয়েবসাইটে দেখা যাবে না। উপরের তারিখ/সময় শুধু ছবিতে দেখানোর জন্য — শিডিউলের সাথে সম্পর্ক নেই।"
            : "Tap to pick a date & time — no typing. Leave unset to publish now; with a time set, the photo stays hidden until then. The date/time above is only shown on the photo — separate from scheduling.";
        var list = schedList322();
        if (!list.length) {
            box.innerHTML = '<div class="he-sched-empty322">' + (bn
                ? "কোনো শিডিউল করা ছবি নেই। উপরে ছবি যোগ করার সময় শিডিউল সময় দিলে এখানে দেখা যাবে।"
                : "No scheduled photos. Set a schedule time when adding a photo above and it will appear here.") + "</div>";
            if (typeof window.heRenderSchedFilters325 === "function") window.heRenderSchedFilters325();
            return;
        }
        box.innerHTML = list.map(function (x) {
            var p = x.p;
            return '<div class="he-sched-row322" data-sched-idx="' + x.i + '">' +
                '<img class="he-sched-thumb322" src="' + esc322(p.img) + '" alt="">' +
                '<div class="he-sched-meta322">' +
                    '<div class="he-sched-cap322">' + esc322(p.cap || "") + "</div>" +
                    '<div class="he-sched-state322">⏳ ' + (bn ? "এখনো প্রকাশ হয়নি" : "Not published yet") +
                        " • " + (bn ? "প্রকাশ হবে: " : "Publishes: ") + esc322(window.heSchedFmtDhaka322(p.publishAt)) +
                        (bn ? " (ঢাকার সময়)" : " (Dhaka time)") + "</div>" +
                    '<div class="he-sched-sub322">' + (bn ? "ফিল্টার: " : "Filter: ") + esc322(filterLabels322(p)) +
                        (p.date ? " • " + (bn ? "দেখানো তারিখ: " : "Display date: ") + esc322(p.date) + (p.time ? " " + esc322(p.time) : "") : "") + "</div>" +
                    '<div class="he-sched-actions322">' +
                        '<button type="button" class="he-sched-btn322 primary" data-act="now" title="' + (bn ? "এখনই ওয়েবসাইটে প্রকাশ করুন" : "Publish on the website right now") + '">🚀 ' + (bn ? "এখনই প্রকাশ করুন" : "Publish Now") + "</button>" +
                        '<button type="button" class="he-sched-btn322" data-act="edit" title="' + (bn ? "শিডিউলের সময় বদলান" : "Change the scheduled time") + '">🕒 ' + (bn ? "সময় বদলান" : "Edit Time") + "</button>" +
                        '<button type="button" class="he-sched-btn322" data-act="fulledit" title="' + (bn ? "ক্যাপশন, কিওয়ার্ড, গান, ফিল্টার, তারিখ — সব এডিট করুন" : "Edit caption, keywords, song, filter, date — everything") + '">✏️ ' + (bn ? "সব এডিট" : "Edit All") + "</button>" +
                        '<button type="button" class="he-sched-btn322 danger" data-act="del" title="' + (bn ? "রিসাইকেল বিনে পাঠান" : "Move to Recycle Bin") + '">🗑️ ' + (bn ? "মুছুন" : "Delete") + "</button>" +
                    "</div>" +
                    '<div class="he-sched-edit325" data-editform></div>' +
                "</div></div>";
        }).join("");
        box.querySelectorAll(".he-sched-row322").forEach(function (row) {
            var idx = Number(row.dataset.schedIdx);
            row.querySelectorAll("[data-act]").forEach(function (btn) {
                btn.addEventListener("click", function () {
                    var act = btn.dataset.act;
                    if (act === "edit") {
                        var cur = heLiveConfig.addedPhotos[idx];
                        if (typeof window.heOpenDtPicker323 === "function") {
                            window.heOpenDtPicker323({
                                mode: "schedule",
                                initialEpoch: cur ? Number(cur.publishAt) : 0,
                                onConfirm: function (epoch) { heSchedEditTime322(idx, toDhakaInput322(epoch)); },
                                onCancel: function () { heSchedPublishNow322(idx); }
                            });
                        }
                    } else if (act === "now") { heSchedPublishNow322(idx); }
                    else if (act === "fulledit") { heSchedFullEdit325(idx, row); }
                    else if (act === "del") { heSchedDelete322(idx); }
                });
            });
        });
        if (typeof window.heRenderSchedFilters325 === "function") window.heRenderSchedFilters325();
    };
    async function heSchedAfterChange322(feedbackEn, feedbackBn) {
        applyHeLiveConfigToSite(heLiveConfig);
        var ok = await saveHeLiveConfig();
        var bn = isBN322();
        showHeAdminFeedback(ok ? (bn ? feedbackBn : feedbackEn) : getHeAdminLang().syncFail, ok);
        window.heRenderSchedPhotos322();
    }
    async function heSchedPublishNow322(idx) {
        var p = heLiveConfig.addedPhotos[idx];
        if (!p) return;
        delete p.publishAt;
        logHeActivity("Publish Now", "Gallery", p.cap || "Photo", "Scheduled photo published immediately", { previewImg: p.img || "", keywords: p.keywords || "" });
        await heSchedAfterChange322("✅ Photo published now!", "✅ ছবি এখনই প্রকাশ হয়েছে!");
    }
    async function heSchedEditTime322(idx, value) {
        var p = heLiveConfig.addedPhotos[idx];
        if (!p) return;
        var epoch = window.heSchedParseDhaka322(value);
        if (!epoch) {
            showHeAdminFeedback(isBN322() ? "⚠️ সঠিক তারিখ ও সময় দিন।" : "⚠️ Please enter a valid date and time.", false);
            return;
        }
        if (epoch <= Date.now()) {
            delete p.publishAt;
            logHeActivity("Publish Now", "Gallery", p.cap || "Photo", "Schedule edited to a past time — published immediately", { previewImg: p.img || "", keywords: p.keywords || "" });
            await heSchedAfterChange322("✅ Time is in the past — photo published now!", "✅ সময় পেরিয়ে গেছে — ছবি এখনই প্রকাশ হয়েছে!");
        } else {
            p.publishAt = epoch;
            logHeActivity("Schedule Edit", "Gallery", p.cap || "Photo", "Schedule changed — publishes " + window.heSchedFmtDhaka322(epoch) + " (Dhaka)", { previewImg: p.img || "", keywords: p.keywords || "" });
            await heSchedAfterChange322("🕒 Schedule updated — publishes " + window.heSchedFmtDhaka322(epoch) + " (Dhaka time).",
                "🕒 শিডিউল বদলানো হয়েছে — " + window.heSchedFmtDhaka322(epoch) + "-এ প্রকাশ হবে (ঢাকার সময়)।");
        }
    }
    function heSchedDelete322(idx) {
        var p = heLiveConfig.addedPhotos[idx];
        if (!p) return;
        var doDelete = async function () {
            if (typeof moveItemToHeRecycleBin === "function") moveItemToHeRecycleBin("gallery", p);
            heLiveConfig.addedPhotos.splice(idx, 1);
            logHeActivity("Moved to Recycle Bin", "Gallery", p.cap || "Photo", "Scheduled photo moved to Recycle Bin", { previewImg: p.img || "", keywords: p.keywords || "" });
            await heSchedAfterChange322("✅ Scheduled photo moved to Recycle Bin!", "✅ শিডিউল করা ছবি রিসাইকেল বিনে পাঠানো হয়েছে!");
        };
        if (typeof requestHeDeleteWithConfirm === "function") requestHeDeleteWithConfirm(doDelete);
        else doDelete();
    }
    /* Lightweight auto-publish: one timer to the next due photo; when it
       fires, re-apply config so the photo appears without refresh. */
    var schedTimer322 = null;
    window.heSchedArmTimer322 = function () {
        if (schedTimer322) { clearTimeout(schedTimer322); schedTimer322 = null; }
        var list = schedList322();
        var fList = (typeof heLiveConfig !== "undefined" && Array.isArray(heLiveConfig.filterBar))
            ? heLiveConfig.filterBar.filter(function (f) { return f && Number(f.publishAt) > Date.now(); }) : [];
        var nextAt = Math.min(list.length ? Number(list[0].p.publishAt) : Infinity,
                              fList.length ? Math.min.apply(null, fList.map(function (f) { return Number(f.publishAt); })) : Infinity);
        if (!isFinite(nextAt)) return;
        var delay = nextAt - Date.now();
        if (delay <= 0) return;
        schedTimer322 = setTimeout(function () {
            schedTimer322 = null;
            try { applyHeLiveConfigToSite(heLiveConfig); } catch (e) {}
        }, Math.min(delay + 250, 2147483000));
    };
    document.addEventListener("visibilitychange", function () {
        if (!document.hidden) {
            var list = schedList322();
            var arr = (typeof heLiveConfig !== "undefined" && Array.isArray(heLiveConfig.addedPhotos)) ? heLiveConfig.addedPhotos : [];
            var dueHidden = arr.some(function (p) { return p && Number(p.publishAt) > 0 && Number(p.publishAt) <= Date.now() &&
                !(window.galleryItems || []).some(function (g) { return g.img === p.img && g.cap === p.cap; }); }) ||
                ((typeof heLiveConfig !== "undefined" && Array.isArray(heLiveConfig.filterBar)) &&
                 heLiveConfig.filterBar.some(function (f) { return f && Number(f.publishAt) > 0 && Number(f.publishAt) <= Date.now(); }));
            if (dueHidden) { try { applyHeLiveConfigToSite(heLiveConfig); } catch (e) {} }
            window.heSchedArmTimer322();
        }
    });
    /* Language switch: scheduled list + labels change instantly in place. */
    ["toggleLang", "heAdmToggleLang"].forEach(function (name) {
        var orig = window[name];
        if (typeof orig === "function" && !orig._heSched322) {
            var wrapped = function () {
                var r = orig.apply(this, arguments);
                setTimeout(function () { try { window.heRenderSchedPhotos322(); } catch (e) {} }, 80);
                return r;
            };
            wrapped._heSched322 = true;
            window[name] = wrapped;
        }
    });
    var origOpen322 = window.openHeAdminDashboard;
    if (typeof origOpen322 === "function" && !origOpen322._heSched322) {
        var wrappedOpen = function () {
            var r = origOpen322.apply(this, arguments);
            setTimeout(function () { try { window.heRenderSchedPhotos322(); } catch (e) {} }, 60);
            return r;
        };
        wrappedOpen._heSched322 = true;
        window.openHeAdminDashboard = wrappedOpen;
    }

    /* ===== v3.25: full edit while scheduled + scheduled filter bar ===== */
    function heSchedFullEdit325(idx, row) {
        var p = heLiveConfig.addedPhotos[idx]; if (!p || !row) return;
        var bn = isBN322();
        var form = row.querySelector("[data-editform]");
        if (!form) return;
        if (form.classList.contains("open")) { form.classList.remove("open"); form.innerHTML = ""; return; }
        var filters = (typeof getHeFilterBarConfig === "function") ? getHeFilterBarConfig().filter(function (f) { return f.id !== "all"; }) : [];
        var assigned = Array.isArray(p.assignedFilters) ? p.assignedFilters : [];
        form.innerHTML =
            '<label>' + (bn ? "ক্যাপশন" : "Caption") + '</label><input data-f="cap" value="' + esc322(p.cap || "") + '">' +
            '<label>' + (bn ? "ছবির লিংক" : "Photo URL") + '</label><input data-f="img" value="' + esc322(p.img || "") + '">' +
            '<label>' + (bn ? "কিওয়ার্ড (কমা বা #)" : "Keywords (comma or #)") + '</label><input data-f="keywords" value="' + esc322(p.keywords || "") + '">' +
            '<label>' + (bn ? "গানের ধরন" : "Song type") + '</label><select data-f="songSource"><option value="upload">' + (bn ? "আপলোড করা গান" : "Uploaded song") + '</option><option value="drive">Drive Library</option><option value="yt">YouTube</option><option value="fb">Facebook</option></select>' +
            '<label>' + (bn ? "গান (YouTube ID/লিংক বা FB embed)" : "Song (YouTube ID/link or FB embed)") + '</label><input data-f="song" value="' + esc322(p.songSource === "fb" ? (p.fbEmbed || "") : (p.ytId || "")) + '">' +
            '<label>' + (bn ? "শুরু (সেকেন্ড)" : "Start (sec)") + '</label><input data-f="start" type="number" value="' + (Number(p.start) || 0) + '">' +
            '<label>' + (bn ? "শেষ (সেকেন্ড)" : "End (sec)") + '</label><input data-f="end" type="number" value="' + (Number(p.end) || 30) + '">' +
            '<label>' + (bn ? "কনটেন্ট বাটন" : "Content button") + '</label><select data-f="contentBtn">' +
              '<option value="">' + (bn ? "অটো" : "Auto") + '</option><option value="none">' + (bn ? "কোনোটা নয়" : "None") + '</option>' +
              '<option value="fullEp">' + (bn ? "সম্পূর্ণ পর্ব" : "Full Episode") + '</option><option value="baahubali">Baahubali 2D</option><option value="rockSong">Rock Song</option></select>' +
            '<label>' + (bn ? "ফিল্টার" : "Filters") + '</label><div data-f="filters">' +
              filters.map(function (f) {
                  return '<label style="display:inline-flex;gap:5px;align-items:center;margin:3px 10px 3px 0;font-weight:600"><input type="checkbox" style="width:auto" value="' + esc322(f.id) + '"' +
                      (assigned.indexOf(f.id) >= 0 ? " checked" : "") + '>' + esc322(bn ? (f.labelBn || f.labelEn) : (f.labelEn || f.labelBn)) +
                      (Number(f.publishAt) > Date.now() ? " 🕒" : "") + '</label>';
              }).join("") + '</div>' +
            '<label>' + (bn ? "দেখানো তারিখ (ঐচ্ছিক)" : "Display date (optional)") + '</label>' +
            '<button type="button" class="he-sched-btn322" data-f="dateBtn">' + esc322(p.date || (bn ? "তারিখ বেছে নিন" : "Choose date")) + '</button>' +
            '<label>' + (bn ? "দেখানো সময় (ঐচ্ছিক)" : "Display time (optional)") + '</label>' +
            '<button type="button" class="he-sched-btn322" data-f="timeBtn">' + esc322(p.time || (bn ? "সময় বেছে নিন" : "Choose time")) + '</button>' +
            '<div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap">' +
            '<button type="button" class="he-sched-btn322 primary" data-f="save">💾 ' + (bn ? "সেভ করুন (শিডিউলেই থাকবে)" : "Save (stays scheduled)") + '</button>' +
            '<button type="button" class="he-sched-btn322" data-f="close">' + (bn ? "বন্ধ করুন" : "Close") + '</button></div>';
        form.classList.add("open");
        form.querySelector('[data-f="songSource"]').value = (["upload", "drive", "yt", "fb"].indexOf(p.songSource) >= 0) ? p.songSource : "yt";
        if (p.songSource === "drive") form.querySelector('[data-f="song"]').value = p.driveName || p.driveFileId || "";
        if (p.songSource === "upload") form.querySelector('[data-f="song"]').value = p.uploadName || "";
        form.querySelector('[data-f="contentBtn"]').value = p.contentBtn || "";
        var newDate = p.date || "", newTime = p.time || "";
        form.querySelector('[data-f="dateBtn"]').addEventListener("click", function () {
            if (typeof window.heOpenDtPicker323 !== "function") return;
            window.heOpenDtPicker323({ mode: "date", onConfirm: function (epoch, s) {
                newDate = s.y + "-" + String(s.mo + 1).padStart(2, "0") + "-" + String(s.d).padStart(2, "0");
                form.querySelector('[data-f="dateBtn"]').textContent = newDate;
            }, onCancel: function () { newDate = ""; form.querySelector('[data-f="dateBtn"]').textContent = bn ? "তারিখ বেছে নিন" : "Choose date"; } });
        });
        form.querySelector('[data-f="timeBtn"]').addEventListener("click", function () {
            if (typeof window.heOpenDtPicker323 !== "function") return;
            window.heOpenDtPicker323({ mode: "time", onConfirm: function (epoch, s) {
                var h12 = s.h % 12; if (!h12) h12 = 12;
                newTime = h12 + ":" + String(s.mi).padStart(2, "0") + " " + (s.h >= 12 ? "PM" : "AM");
                form.querySelector('[data-f="timeBtn"]').textContent = newTime;
            }, onCancel: function () { newTime = ""; form.querySelector('[data-f="timeBtn"]').textContent = bn ? "সময় বেছে নিন" : "Choose time"; } });
        });
        form.querySelector('[data-f="close"]').addEventListener("click", function () { form.classList.remove("open"); form.innerHTML = ""; });
        form.querySelector('[data-f="save"]').addEventListener("click", async function () {
            var cap = form.querySelector('[data-f="cap"]').value.trim();
            var img = form.querySelector('[data-f="img"]').value.trim();
            if (!cap || !img) { showHeAdminFeedback(bn ? "⚠️ ক্যাপশন ও ছবির লিংক লাগবে।" : "⚠️ Caption and photo URL are required.", false); return; }
            var src = form.querySelector('[data-f="songSource"]').value;
            var song = form.querySelector('[data-f="song"]').value.trim();
            p.cap = cap; p.img = img;
            p.keywords = (typeof heNormalizeKeywords318 === "function") ? heNormalizeKeywords318(form.querySelector('[data-f="keywords"]').value) : form.querySelector('[data-f="keywords"]').value.trim();
            p.songSource = src;
            if (src === "fb") { p.fbEmbed = song; p.ytId = ""; p.driveFileId = ""; p.uploadData = ""; }
            else if (src === "drive" || src === "upload") { p.ytId = ""; p.fbEmbed = ""; /* driveFileId/uploadData preserved from the photo form */ }
            else { p.ytId = (typeof extractYtIdSmart === "function") ? extractYtIdSmart(song) : song; p.fbEmbed = ""; p.driveFileId = ""; p.uploadData = ""; }
            p.start = Number(form.querySelector('[data-f="start"]').value) || 0;
            p.end = Number(form.querySelector('[data-f="end"]').value) || 30;
            p.contentBtn = form.querySelector('[data-f="contentBtn"]').value;
            p.assignedFilters = Array.from(form.querySelectorAll('[data-f="filters"] input:checked')).map(function (c) { return c.value; });
            p.date = newDate; p.time = newTime;
            /* publishAt untouched: stays unpublished until its time */
            logHeActivity("Schedule Edit", "Gallery", p.cap, "Scheduled photo fully edited (caption/keywords/song/filter/date) — still publishes " + window.heSchedFmtDhaka322(p.publishAt) + " (Dhaka)", { previewImg: p.img, keywords: p.keywords });
            await heSchedAfterChange322("✅ Saved — photo stays scheduled until " + window.heSchedFmtDhaka322(p.publishAt) + ".",
                "✅ সেভ হয়েছে — ছবি " + window.heSchedFmtDhaka322(p.publishAt) + " পর্যন্ত শিডিউলেই থাকবে।");
        });
    }

    /* Scheduled filter bar: create now, appears publicly only at its time */
    window.heRenderSchedFilters325 = function () {
        var box = document.getElementById("heSchedFilter325");
        if (!box) return;
        var bn = isBN322();
        var list = (typeof heLiveConfig !== "undefined" && Array.isArray(heLiveConfig.filterBar))
            ? heLiveConfig.filterBar.map(function (f, i) { return { f: f, i: i }; })
                .filter(function (x) { return x.f && Number(x.f.publishAt) > Date.now(); }) : [];
        box.innerHTML = '<div class="he-sched-filt325">' +
            '<div style="font-weight:900;margin-bottom:8px">🕒 ' + (bn ? "শিডিউল করা ফিল্টার (এখনো প্রকাশ হয়নি)" : "Scheduled filters (not published yet)") + '</div>' +
            (list.length ? list.map(function (x) {
                var f = x.f;
                return '<div class="he-sched-row322" data-filt-idx="' + x.i + '"><div class="he-sched-meta322">' +
                    '<div class="he-sched-cap322">' + esc322(bn ? (f.labelBn || f.labelEn) : (f.labelEn || f.labelBn)) + '</div>' +
                    '<div class="he-sched-state322">⏳ ' + (bn ? "এখনো প্রকাশ হয়নি • প্রকাশ হবে: " : "Not published yet • Publishes: ") +
                        esc322(window.heSchedFmtDhaka322(f.publishAt)) + (bn ? " (ঢাকার সময়)" : " (Dhaka time)") + '</div>' +
                    '<div class="he-sched-edit325 open" style="border:none;padding:6px 0">' +
                    '<label>' + (bn ? "ইংরেজি নাম" : "English name") + '</label><input data-ff="en" value="' + esc322(f.labelEn || "") + '">' +
                    '<label>' + (bn ? "বাংলা নাম" : "Bangla name") + '</label><input data-ff="bn" value="' + esc322(f.labelBn || "") + '">' +
                    '<label>' + (bn ? "কিওয়ার্ড" : "Keywords") + '</label><input data-ff="kw" value="' + esc322(f.keywords || "") + '">' +
                    '<label>' + (bn ? "পজিশন (ফিল্টার বারে কোথায় থাকবে)" : "Position (where in the filter bar)") + '</label>' +
                    '<select data-ff="pos">' + heLiveConfig.filterBar.map(function (pf, pIdx) {
                        return '<option value="' + pIdx + '"' + (pIdx === x.i ? " selected" : "") + '>' +
                            (bn ? "পজিশন #" : "Position #") + (pIdx + 1) + " — " + esc322(bn ? (pf.labelBn || pf.labelEn) : (pf.labelEn || pf.labelBn)) + '</option>';
                    }).join("") + '</select>' +
                    '<label>' + (bn ? "ছবি সিলেক্ট করুন (শিডিউল ছবিসহ)" : "Select photos (scheduled photos included)") + '</label>' +
                    '<button type="button" class="he-sched-btn322" data-fa="photos" title="' + (bn ? "এই ফিল্টারের ছবি বেছে নিন" : "Choose photos for this filter") + '">🖼️ ' + (bn ? "ছবি সিলেক্ট" : "Select Photos") + '</button>' +
                    '<div class="he-filt-photos327" data-filtphotos style="display:none"></div></div>' +
                    '<div class="he-sched-actions322">' +
                    '<button type="button" class="he-sched-btn322 primary" data-fa="now" title="' + (bn ? "এখনই প্রকাশ করুন" : "Publish right now") + '">🚀 ' + (bn ? "এখনই প্রকাশ" : "Publish Now") + '</button>' +
                    '<button type="button" class="he-sched-btn322" data-fa="save" title="' + (bn ? "নাম/কিওয়ার্ড সেভ করুন" : "Save name/keywords") + '">💾 ' + (bn ? "সেভ" : "Save") + '</button>' +
                    '<button type="button" class="he-sched-btn322" data-fa="time" title="' + (bn ? "সময় বদলান" : "Change time") + '">🕒 ' + (bn ? "সময় বদলান" : "Edit Time") + '</button>' +
                    '<button type="button" class="he-sched-btn322 danger" data-fa="cancel" title="' + (bn ? "শিডিউল বাতিল করে ফিল্টার মুছুন" : "Cancel schedule and delete filter") + '">🗑️ ' + (bn ? "বাতিল" : "Cancel") + '</button>' +
                    '</div></div></div>';
            }).join("") : '<div class="he-sched-empty322">' + (bn ? "কোনো শিডিউল করা ফিল্টার বার নেই।" : "No scheduled filter bars.") + '</div>') +
            '</div>';
        box.querySelectorAll("[data-filt-idx]").forEach(function (row) {
            var idx = Number(row.dataset.filtIdx);
            row.querySelectorAll("[data-fa]").forEach(function (btn) {
                btn.addEventListener("click", async function () {
                    var f = heLiveConfig.filterBar[idx]; if (!f) return;
                    var act = btn.dataset.fa;
                    if (act === "now") {
                        delete f.publishAt;
                        logHeActivity("Publish Now", "Filter Bar", f.labelEn || f.id, "Scheduled filter bar published immediately");
                        await heSchedAfterChange322("✅ Filter bar published now!", "✅ ফিল্টার বার এখনই প্রকাশ হয়েছে!");
                    } else if (act === "photos") {
                        var pbox = row.querySelector("[data-filtphotos]");
                        if (pbox) {
                            var showP = pbox.style.display === "none";
                            pbox.style.display = showP ? "block" : "none";
                            if (showP && typeof window.heRenderFilterPhotoGrid327 === "function") window.heRenderFilterPhotoGrid327(pbox, f.id);
                        }
                    } else if (act === "save") {
                        f.labelEn = row.querySelector('[data-ff="en"]').value.trim() || f.labelEn;
                        f.labelBn = row.querySelector('[data-ff="bn"]').value.trim() || f.labelBn;
                        f.keywords = row.querySelector('[data-ff="kw"]').value.trim();
                        var posSel = row.querySelector('[data-ff="pos"]');
                        var wantPos = posSel ? Number(posSel.value) : idx;
                        if (!isNaN(wantPos) && wantPos !== idx && wantPos >= 0 && wantPos < heLiveConfig.filterBar.length) {
                            heLiveConfig.filterBar.splice(idx, 1);
                            heLiveConfig.filterBar.splice(wantPos, 0, f);
                        }
                        logHeActivity("Schedule Edit", "Filter Bar", f.labelEn || f.id, "Scheduled filter bar edited — still publishes " + window.heSchedFmtDhaka322(f.publishAt) + " (Dhaka)");
                        await heSchedAfterChange322("✅ Saved — filter stays scheduled.", "✅ সেভ হয়েছে — ফিল্টার শিডিউলেই থাকবে।");
                    } else if (act === "time") {
                        if (typeof window.heOpenDtPicker323 === "function") window.heOpenDtPicker323({
                            mode: "schedule", initialEpoch: Number(f.publishAt),
                            onConfirm: async function (epoch) {
                                if (epoch <= Date.now()) { showHeAdminFeedback(bn ? "⚠️ ভবিষ্যতের সময় বেছে নিন।" : "⚠️ Pick a future time.", false); return; }
                                f.publishAt = epoch;
                                logHeActivity("Schedule Edit", "Filter Bar", f.labelEn || f.id, "Filter schedule changed — publishes " + window.heSchedFmtDhaka322(epoch) + " (Dhaka)");
                                await heSchedAfterChange322("🕒 Filter schedule updated.", "🕒 ফিল্টারের শিডিউল বদলানো হয়েছে।");
                            },
                            onCancel: async function () {
                                delete f.publishAt;
                                logHeActivity("Publish Now", "Filter Bar", f.labelEn || f.id, "Filter schedule cancelled — published immediately");
                                await heSchedAfterChange322("✅ Schedule cancelled — filter published now!", "✅ শিডিউল বাতিল — ফিল্টার এখনই প্রকাশ হয়েছে!");
                            }
                        });
                    } else if (act === "cancel") {
                        heLiveConfig.filterBar.splice(idx, 1);
                        (heLiveConfig.addedPhotos || []).forEach(function (p) {
                            if (p && Array.isArray(p.assignedFilters)) p.assignedFilters = p.assignedFilters.filter(function (id) { return id !== f.id; });
                        });
                        logHeActivity("Schedule Cancel", "Filter Bar", f.labelEn || f.id, "Scheduled filter bar cancelled and deleted");
                        await heSchedAfterChange322("✅ Scheduled filter cancelled.", "✅ শিডিউল করা ফিল্টার বাতিল হয়েছে।");
                    }
                });
            });
        });
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", function () {
            try { window.heRenderSchedPhotos322(); window.heSchedArmTimer322(); } catch (e) {}
        });
    } else {
        try { window.heRenderSchedPhotos322(); window.heSchedArmTimer322(); } catch (e) {}
    }
})();


/* ===== v3.23: Facebook-style date/time dropdown picker =====
   No typing anywhere for date/time: tap a field, a dropdown drops down,
   tap-tap to choose date + hour/minute/AM-PM. Schedule picker opens with
   the current Dhaka moment pre-selected and keeps ticking up with real
   time until the admin picks something himself. Cancel button cancels
   the schedule (back to publish-now / clears the optional value). */
(function () {
    "use strict";
    function bn323() { return (typeof currentLang !== "undefined" && currentLang === "BN"); }
    function p2(n) { return String(n).padStart(2, "0"); }
    /* Dhaka wall-clock parts for an epoch (UTC+6, no DST) */
    function dhakaParts323(epoch) {
        var d = new Date(Number(epoch) + 6 * 3600000);
        return { y: d.getUTCFullYear(), mo: d.getUTCMonth(), d: d.getUTCDate(),
                 h: d.getUTCHours(), mi: d.getUTCMinutes() };
    }
    function epochOf323(s) {
        return Date.UTC(s.y, s.mo, s.d, s.h, s.mi) - 6 * 3600000;
    }
    function fmt323(epoch, mode) {
        var bn = bn323();
        try {
            var o = { timeZone: "Asia/Dhaka" };
            if (mode !== "time") { o.day = "numeric"; o.month = "short"; o.year = "numeric"; o.weekday = "short"; }
            if (mode !== "date") { o.hour = "numeric"; o.minute = "2-digit"; o.hour12 = true; }
            return new Intl.DateTimeFormat(bn ? "bn-BD" : "en-GB", o).format(new Date(Number(epoch)));
        } catch (e) { return new Date(Number(epoch)).toLocaleString(); }
    }
    window.heDtFmt323 = fmt323;

    window.heOpenDtPicker323 = function (opts) {
        opts = opts || {};
        var mode = opts.mode || "schedule"; /* schedule | date | time */
        var bn = bn323();
        var hasInitial = Number(opts.initialEpoch) > 0;
        var sel = dhakaParts323(hasInitial ? Number(opts.initialEpoch) : Date.now());
        var touched = hasInitial; /* ticking only while untouched */
        var viewY = sel.y, viewMo = sel.mo;
        var T = bn ? {
            title: mode === "schedule" ? "শিডিউল করুন (ঢাকার সময়)" : mode === "date" ? "তারিখ বেছে নিন" : "সময় বেছে নিন",
            cancel: mode === "schedule" ? "শিডিউল বাতিল করুন" : "বাতিল করুন",
            ok: mode === "schedule" ? "শিডিউল করুন" : "ঠিক আছে",
            live: "⏱️ এখনকার সময় চলছে — নিজে বেছে নিলে থেমে যাবে",
            past: "⚠️ অতীতের সময় শিডিউল করা যাবে না — ভবিষ্যতের সময় বেছে নিন।",
            dow: ["রবি", "সোম", "মঙ্গল", "বুধ", "বৃহঃ", "শুক্র", "শনি"],
            months: ["জানুয়ারি","ফেব্রুয়ারি","মার্চ","এপ্রিল","মে","জুন","জুলাই","আগস্ট","সেপ্টেম্বর","অক্টোবর","নভেম্বর","ডিসেম্বর"]
        } : {
            title: mode === "schedule" ? "Schedule (Dhaka time)" : mode === "date" ? "Choose Date" : "Choose Time",
            cancel: mode === "schedule" ? "Cancel Schedule" : "Cancel",
            ok: mode === "schedule" ? "Schedule" : "Done",
            live: "⏱️ Live current time — stops when you pick your own",
            past: "⚠️ Cannot schedule in the past — pick a future time.",
            dow: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
            months: ["January","February","March","April","May","June","July","August","September","October","November","December"]
        };

        var back = document.createElement("div");
        back.className = "he-dt-back323";
        back.innerHTML =
            '<div class="he-dt-panel323" role="dialog" aria-modal="true">' +
              '<div class="he-dt-title323"><span>' + T.title + '</span>' +
              '<button type="button" class="he-dt-x323" data-dt="close" title="' + (bn ? "বন্ধ করুন" : "Close") + '">✕</button></div>' +
              '<div class="he-dt-sum323" data-dt="sum"></div>' +
              '<div class="he-dt-live323" data-dt="live" style="display:none;">' + T.live + '</div>' +
              (mode !== "time" ?
              '<div class="he-dt-row323">' +
                '<button type="button" class="he-dt-nav323" data-dt="prev" title="' + (bn ? "আগের মাস" : "Previous month") + '">‹</button>' +
                '<select data-dt="month" title="' + (bn ? "মাস" : "Month") + '"></select>' +
                '<select data-dt="year" title="' + (bn ? "সাল" : "Year") + '"></select>' +
                '<button type="button" class="he-dt-nav323" data-dt="next" title="' + (bn ? "পরের মাস" : "Next month") + '">›</button>' +
              '</div><div class="he-dt-grid323" data-dt="grid"></div>' : "") +
              (mode !== "date" ?
              '<div class="he-dt-row323">' +
                '<select data-dt="hour" title="' + (bn ? "ঘণ্টা" : "Hour") + '"></select>' +
                '<select data-dt="minute" title="' + (bn ? "মিনিট" : "Minute") + '"></select>' +
                '<select data-dt="ampm" title="AM/PM"><option value="AM">AM</option><option value="PM">PM</option></select>' +
              '</div>' : "") +
              '<div class="he-dt-err323" data-dt="err">' + T.past + '</div>' +
              '<div class="he-dt-actions323">' +
                '<button type="button" class="he-dt-cancel323" data-dt="cancel">' + T.cancel + '</button>' +
                '<button type="button" class="he-dt-ok323" data-dt="ok">' + T.ok + '</button>' +
              '</div></div>';
        document.body.appendChild(back);
        var q = function (n) { return back.querySelector('[data-dt="' + n + '"]'); };

        var monthSel = q("month"), yearSel = q("year"), hourSel = q("hour"), minSel = q("minute"), ampmSel = q("ampm");
        if (monthSel) T.months.forEach(function (m, i) { monthSel.add(new Option(m, i)); });
        if (yearSel) {
            var nowY = dhakaParts323(Date.now()).y;
            for (var y = nowY - 30; y <= nowY + 15; y++) yearSel.add(new Option(String(y), y));
        }
        if (hourSel) for (var h = 1; h <= 12; h++) hourSel.add(new Option(String(h), h));
        if (minSel) for (var mi = 0; mi < 60; mi++) minSel.add(new Option(p2(mi), mi));

        function render() {
            q("sum").textContent = fmt323(epochOf323(sel), mode) +
                (mode === "schedule" ? (bn ? " (ঢাকার সময়)" : " (Dhaka time)") : "");
            q("live").style.display = (!touched && mode === "schedule") ? "block" : "none";
            if (monthSel) { monthSel.value = viewMo; yearSel.value = viewY; }
            if (hourSel) {
                var h12 = sel.h % 12; if (h12 === 0) h12 = 12;
                hourSel.value = h12; minSel.value = sel.mi;
                ampmSel.value = sel.h >= 12 ? "PM" : "AM";
            }
            var grid = q("grid");
            if (grid) {
                var today = dhakaParts323(Date.now());
                var firstDow = new Date(Date.UTC(viewY, viewMo, 1)).getUTCDay();
                var days = new Date(Date.UTC(viewY, viewMo + 1, 0)).getUTCDate();
                var html = T.dow.map(function (d) { return '<div class="he-dt-dow323">' + d + "</div>"; }).join("");
                for (var b = 0; b < firstDow; b++) html += '<button type="button" class="he-dt-day323 blank" disabled></button>';
                for (var d = 1; d <= days; d++) {
                    var isSel = (d === sel.d && viewMo === sel.mo && viewY === sel.y);
                    var isToday = (d === today.d && viewMo === today.mo && viewY === today.y);
                    var pastDay = mode === "schedule" &&
                        (viewY < today.y || (viewY === today.y && (viewMo < today.mo || (viewMo === today.mo && d < today.d))));
                    html += '<button type="button" class="he-dt-day323' + (isSel ? " sel" : "") +
                        (isToday ? " today" : "") + '" data-day="' + d + '"' + (pastDay ? " disabled" : "") + ">" + d + "</button>";
                }
                grid.innerHTML = html;
                grid.querySelectorAll("[data-day]").forEach(function (btn) {
                    btn.addEventListener("click", function () {
                        touched = true;
                        sel.y = viewY; sel.mo = viewMo; sel.d = Number(btn.dataset.day);
                        q("err").style.display = "none"; render();
                    });
                });
            }
        }
        function touch() { touched = true; q("err").style.display = "none"; }
        if (monthSel) monthSel.addEventListener("change", function () { touch(); viewMo = Number(monthSel.value); render(); });
        if (yearSel) yearSel.addEventListener("change", function () { touch(); viewY = Number(yearSel.value); render(); });
        if (hourSel) {
            var timeChange = function () {
                touch();
                var h12 = Number(hourSel.value) % 12;
                sel.h = h12 + (ampmSel.value === "PM" ? 12 : 0);
                sel.mi = Number(minSel.value);
                render();
            };
            hourSel.addEventListener("change", timeChange);
            minSel.addEventListener("change", timeChange);
            ampmSel.addEventListener("change", timeChange);
        }
        var prev = q("prev"), next = q("next");
        if (prev) prev.addEventListener("click", function () {
            touch(); viewMo--; if (viewMo < 0) { viewMo = 11; viewY--; } render();
        });
        if (next) next.addEventListener("click", function () {
            touch(); viewMo++; if (viewMo > 11) { viewMo = 0; viewY++; } render();
        });

        /* Live ticking default: until the admin picks his own time, the
           pre-selected moment keeps moving up with real time. */
        var timer = null;
        if (mode === "schedule" && !touched) {
            timer = setInterval(function () {
                if (touched) { clearInterval(timer); timer = null; render(); return; }
                sel = dhakaParts323(Date.now());
                viewY = sel.y; viewMo = sel.mo;
                render();
            }, 1000);
        }
        function close() {
            if (timer) clearInterval(timer);
            document.removeEventListener("keydown", onKey, true);
            back.remove();
        }
        function onKey(e) { if (e.key === "Escape") { e.stopPropagation(); close(); } }
        document.addEventListener("keydown", onKey, true);
        back.addEventListener("click", function (e) { if (e.target === back) close(); });
        q("close").addEventListener("click", close);
        q("cancel").addEventListener("click", function () {
            close();
            if (typeof opts.onCancel === "function") opts.onCancel();
        });
        q("ok").addEventListener("click", function () {
            var epoch = epochOf323(sel);
            if (mode === "schedule" && epoch <= Date.now()) { /* v3.25: ticking default is start of current minute (past) — never confirm it */
                q("err").style.display = "block";
                return;
            }
            close();
            if (typeof opts.onConfirm === "function") opts.onConfirm(epoch, sel);
        });
        render();
        return { close: close };
    };

    /* Wire the add-photo fields: button shows value, hidden input keeps
       the exact value format the existing save code expects. */
    function refreshBtn323(btn) {
        var target = document.getElementById(btn.dataset.dtTarget);
        var val = target ? target.value : "";
        var mode = btn.dataset.dtMode, bn = bn323();
        var label;
        if (!val) {
            label = mode === "schedule" ? (bn ? "শিডিউল নেই — এখনই প্রকাশ হবে" : "No schedule — publish now")
                  : mode === "date" ? (bn ? "তারিখ বেছে নিন (ঐচ্ছিক)" : "Choose date (optional)")
                  : (bn ? "সময় বেছে নিন (ঐচ্ছিক)" : "Choose time (optional)");
        } else if (mode === "schedule") {
            label = fmt323(window.heSchedParseDhaka322(val), "schedule") + (bn ? " (ঢাকার সময়)" : " (Dhaka time)");
        } else if (mode === "date") {
            var p = val.split("-");
            label = fmt323(Date.UTC(+p[0], +p[1] - 1, +p[2], 6, 0) - 6 * 3600000, "date");
        } else label = val;
        btn.querySelector(".he-dt-val323").textContent = label;
        btn.title = mode === "schedule"
            ? (bn ? "চাপ দিয়ে শিডিউলের তারিখ ও সময় বেছে নিন" : "Tap to choose schedule date & time")
            : (bn ? "চাপ দিয়ে বেছে নিন" : "Tap to choose");
    }
    window.heRefreshDtBtns323 = function () {
        document.querySelectorAll(".he-dt-btn323").forEach(refreshBtn323);
    };
    function wire323() {
        document.querySelectorAll(".he-dt-btn323").forEach(function (btn) {
            if (btn.dataset.dtWired) { refreshBtn323(btn); return; }
            btn.dataset.dtWired = "1";
            refreshBtn323(btn);
            btn.addEventListener("click", function () {
                var target = document.getElementById(btn.dataset.dtTarget);
                var mode = btn.dataset.dtMode, val = target ? target.value : "";
                var initial = 0;
                if (val && mode === "schedule") initial = window.heSchedParseDhaka322(val);
                else if (val && mode === "date") {
                    var p = val.split("-");
                    initial = Date.UTC(+p[0], +p[1] - 1, +p[2], 6, 0) - 6 * 3600000;
                } else if (val && mode === "time") {
                    var m = val.match(/(\d{1,2}):(\d{2})\s*(AM|PM)?/i);
                    if (m) {
                        var now = dhakaParts323(Date.now());
                        var hh = Number(m[1]) % 12 + ((m[3] || "").toUpperCase() === "PM" ? 12 : 0);
                        initial = epochOf323({ y: now.y, mo: now.mo, d: now.d, h: hh, mi: Number(m[2]) });
                    }
                }
                window.heOpenDtPicker323({
                    mode: mode,
                    initialEpoch: initial,
                    onConfirm: function (epoch, s) {
                        if (!target) return;
                        if (mode === "schedule") {
                            target.value = s.y + "-" + p2(s.mo + 1) + "-" + p2(s.d) + "T" + p2(s.h) + ":" + p2(s.mi);
                        } else if (mode === "date") {
                            target.value = s.y + "-" + p2(s.mo + 1) + "-" + p2(s.d);
                        } else {
                            var h12 = s.h % 12; if (h12 === 0) h12 = 12;
                            target.value = h12 + ":" + p2(s.mi) + " " + (s.h >= 12 ? "PM" : "AM");
                        }
                        refreshBtn323(btn);
                        if (mode !== "schedule" && typeof updateHeGalleryLiveCardPreview === "function") {
                            try { updateHeGalleryLiveCardPreview(); } catch (e) {}
                        }
                    },
                    onCancel: function () {
                        if (target) target.value = "";
                        refreshBtn323(btn);
                        if (mode !== "schedule" && typeof updateHeGalleryLiveCardPreview === "function") {
                            try { updateHeGalleryLiveCardPreview(); } catch (e) {}
                        }
                    }
                });
            });
        });
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wire323);
    else wire323();
    /* Language switch: button labels follow instantly */
    if (typeof window.setHeLanguage === "function" && !window.__heDtLang323) {
        window.__heDtLang323 = true;
        var origLang323 = window.setHeLanguage;
        window.setHeLanguage = function () {
            var r = origLang323.apply(this, arguments);
            setTimeout(window.heRefreshDtBtns323, 60);
            return r;
        };
    }
})();

/* ===== Run game settings (stored in customTitles, synced to all devices) ===== */
function heGameCfg(){ if(!heLiveConfig.customTitles||typeof heLiveConfig.customTitles!=="object")heLiveConfig.customTitles={}; return heLiveConfig.customTitles; }
function heGameRefreshCard(){
    var c=heGameCfg(), bn=(typeof currentLang!=="undefined"&&currentLang==="BN");
    var set=function(id,v){var e=document.getElementById(id);if(e)e.textContent=v;};
    set("admGameTitle",bn?"Run গেম":"Run Game");
    set("admGameLblLogo",bn?"Run Play গেমের লোগো URL (খালি = ডিফল্ট ব্যাজ)":"Run Play game logo URL (empty = default badge)");
    set("admGameLblLogoUpload",bn?"অথবা লোগো ছবি আপলোড করুন":"Or upload logo image");
    set("admGameLogoResetBtn",bn?"ডিফল্ট লোগো ফেরান":"Reset to default logo");
    set("admGameLblPoster",bn?"অ্যাড পোস্টার ছবির URL (খালি = ডিফল্ট গেম পোস্টার)":"Ad Poster Image URL (empty = default game poster)");
    set("admGameLblUpload",bn?"অথবা পোস্টার ছবি আপলোড করুন":"Or upload poster image");
    set("admGameLblAd",bn?"ওয়েবসাইটে ঢুকলে ৩ সেকেন্ডের গেম অ্যাড দেখাও":"Show 3-second game ad on website entry");
    set("admGameLblOn",bn?"গেম চালু রাখো":"Game enabled");
    set("admGameSaveBtn",bn?"গেম সেটিংস সেভ করুন":"Save Game Settings");
    set("admGameLblKw",bn?"সার্চ কিওয়ার্ড (কমা/হ্যাশট্যাগ) — এগুলো লিখলে সার্চে গেম পোস্টার আসবে":"Search keywords (comma/hashtag) — typing these shows the game poster in search");
    var kw=document.getElementById("admGameKeywords"); if(kw&&document.activeElement!==kw)kw.value=c.gameKeywords||"game, গেম, play, খেলা, run";
    var cardEl=document.getElementById("admGameCard");
    if(cardEl&&cardEl.classList.contains("he-acc-open")&&window._heGameCardInit) return;
    window._heGameCardInit=true;
    var lu=document.getElementById("admGameLogoUrl"); if(lu&&document.activeElement!==lu)lu.value=c.gameLogo&&String(c.gameLogo).indexOf("data:")!==0?c.gameLogo:"";
    var lprev=document.getElementById("admGameLogoPrev"); if(lprev){lprev.innerHTML=c.gameLogo?'<img src="'+String(c.gameLogo).replace(/"/g,"&quot;")+'" style="width:72px;height:72px;object-fit:contain;display:block;margin-top:8px">':"";}
    var u=document.getElementById("admGamePosterUrl"); if(u&&document.activeElement!==u)u.value=c.gamePoster&&String(c.gamePoster).indexOf("data:")!==0?c.gamePoster:"";
    var ad=document.getElementById("admGameAdEnable"); if(ad)ad.checked=c.gameAdEnabled!==false;
    var on=document.getElementById("admGameEnable"); if(on)on.checked=c.gameEnabled!==false;
    var prev=document.getElementById("admGamePosterPrev");
    if(prev){ prev.innerHTML=c.gamePoster?'<img src="'+String(c.gamePoster).replace(/"/g,"&quot;")+'" style="max-width:110px;max-height:110px;object-fit:cover;border-radius:12px;display:block;margin-top:8px">':""; }
}
function admGamePosterFile(input){
    var f=input&&input.files&&input.files[0]; if(!f)return;
    var reader=new FileReader();
    reader.onload=function(){
        var img=new Image();
        img.onload=function(){
            var max=720,sc=Math.min(1,max/Math.max(img.width,img.height));
            var cv=document.createElement("canvas"); cv.width=Math.round(img.width*sc); cv.height=Math.round(img.height*sc);
            cv.getContext("2d").drawImage(img,0,0,cv.width,cv.height);
            heGameCfg().gamePoster=cv.toDataURL("image/jpeg",0.82);
            heGameRefreshCard();
        };
        img.src=reader.result;
    };
    reader.readAsDataURL(f);
}
function admGameLogoFile(input){
    var f=input&&input.files&&input.files[0]; if(!f)return;
    var reader=new FileReader();
    reader.onload=function(){
        var img=new Image();
        img.onload=function(){
            var max=512,sc=Math.min(1,max/Math.max(img.width,img.height));
            var cv=document.createElement("canvas"); cv.width=Math.round(img.width*sc); cv.height=Math.round(img.height*sc);
            cv.getContext("2d").drawImage(img,0,0,cv.width,cv.height);
            heGameCfg().gameLogo=cv.toDataURL("image/png");
            window._heGameCardInit=false; heGameRefreshCard();
        };
        img.src=reader.result;
    };
    reader.readAsDataURL(f); input.value="";
}
function admGameLogoReset(){ heGameCfg().gameLogo=""; var lu=document.getElementById("admGameLogoUrl"); if(lu)lu.value=""; window._heGameCardInit=false; heGameRefreshCard(); }
async function admSaveGameSettings(){
    var c=heGameCfg();
    var lu=document.getElementById("admGameLogoUrl");
    if(lu&&lu.value.trim()) c.gameLogo=lu.value.trim();
    else if(lu&&!lu.value.trim()&&c.gameLogo&&String(c.gameLogo).indexOf("data:")!==0) c.gameLogo="";
    var u=document.getElementById("admGamePosterUrl");
    if(u&&u.value.trim()) c.gamePoster=u.value.trim();
    else if(u&&!u.value.trim()&&c.gamePoster&&String(c.gamePoster).indexOf("data:")!==0) c.gamePoster="";
    var kwEl=document.getElementById("admGameKeywords"); if(kwEl)c.gameKeywords=kwEl.value.trim();
    c.gameAdEnabled=!!(document.getElementById("admGameAdEnable")||{}).checked;
    c.gameEnabled=!!(document.getElementById("admGameEnable")||{}).checked;
    if(typeof logHeActivity==="function")logHeActivity("🎮 Game Settings","Game","Run","Poster/ad/game settings updated");
    var ok=await saveHeLiveConfig();
    heGameRefreshCard();
    if(typeof showHeAdminFeedback==="function")showHeAdminFeedback(ok?(typeof currentLang!=="undefined"&&currentLang==="BN"?"✅ গেম সেটিংস সেভ হয়েছে — সব ডিভাইসে পৌঁছাবে":"✅ Game settings saved — will reach all devices"):(typeof currentLang!=="undefined"&&currentLang==="BN"?"❌ সেভ হয়নি — আবার চেষ্টা করুন":"❌ Save failed — please try again"),ok);
}

/* ===== v3.31 Run game City billboards (customTitles.gameBillboards) =====
   Staged in _heBbPending, written only on Save -> saveHeLiveConfig() PUTs the
   whole config to Firebase, so every device reads the same list. */
var _heBbPending=null, _heBbSig="";
function heBbList(){ var c=heGameCfg(); return Array.isArray(c.gameBillboards)?c.gameBillboards.filter(function(x){return typeof x==="string"&&x;}):[]; }
function heBbBn(){ return (typeof currentLang!=="undefined"&&currentLang==="BN"); }
function heGameBbRefresh(){
    var bn=heBbBn(), set=function(id,v){var e=document.getElementById(id);if(e)e.textContent=v;};
    set("admGameBbTitle",bn?"Run গেমের বিলবোর্ড":"Run Game Billboards");
    set("admGameBbHint",bn?"এই ছবিগুলো Run গেমের City ওয়ার্ল্ডের বিলবোর্ডে একটার পর একটা ঘুরে দেখাবে। সর্বোচ্চ ১২টা ছবি।":"These images appear on the billboards inside the City world of the Run game, cycling one after another. Maximum 12 images.");
    set("admGameBbLblUrl",bn?"বিলবোর্ড ছবির URL":"Billboard Image URL");
    set("admGameBbAddUrlBtn",bn?"ছবির URL যোগ করুন":"Add Image URL");
    set("admGameBbLblUpload",bn?"অথবা বিলবোর্ড ছবি আপলোড করুন":"Or upload billboard image");
    set("admGameBbSaveBtn",bn?"বিলবোর্ড সেভ করুন":"Save Billboards");
    if(_heBbPending===null)_heBbPending=heBbList();
    var sig=JSON.stringify(_heBbPending)+"|"+(bn?"BN":"EN");
    if(sig===_heBbSig)return; _heBbSig=sig;
    var host=document.getElementById("admGameBbList"); if(!host)return;
    if(!_heBbPending.length){ host.innerHTML='<span style="opacity:.8;font-size:13px">'+(bn?"এখনো কোনো বিলবোর্ড ছবি নেই — ডিফল্ট বিলবোর্ড দেখাবে।":"No billboard images yet — the default billboards will show.")+'</span>'; return; }
    host.innerHTML=_heBbPending.map(function(u,i){
        return '<span style="position:relative;display:inline-block"><img src="'+String(u).replace(/"/g,"&quot;")+'" style="width:104px;height:66px;object-fit:cover;border-radius:10px;border:2px solid var(--accent);display:block">'
        +'<button type="button" onclick="admGameBbRemove('+i+')" title="'+(bn?"এই ছবি বাদ দিন":"Remove this image")+'" style="position:absolute;top:-8px;right:-8px;width:24px;height:24px;border-radius:50%;border:1px solid var(--accent);background:var(--card-bg,#111);color:inherit;cursor:pointer;font-weight:900;line-height:1">✕</button></span>';
    }).join("");
}
function admGameBbRemove(i){ if(_heBbPending===null)_heBbPending=heBbList(); _heBbPending.splice(i,1); _heBbSig=""; heGameBbRefresh(); }
function admGameBbAddUrl(){
    var bn=heBbBn(), inp=document.getElementById("admGameBbUrl"), u=inp?inp.value.trim():"";
    if(_heBbPending===null)_heBbPending=heBbList();
    if(!u||!/^(https?:\/\/|data:image\/)/i.test(u)){ if(typeof showHeAdminFeedback==="function")showHeAdminFeedback(bn?"❌ সঠিক ছবির URL দিন":"❌ Enter a valid image URL",false); return; }
    if(_heBbPending.length>=12){ if(typeof showHeAdminFeedback==="function")showHeAdminFeedback(bn?"❌ সর্বোচ্চ ১২টা ছবি":"❌ Maximum 12 images",false); return; }
    _heBbPending.push(u); if(inp)inp.value=""; _heBbSig=""; heGameBbRefresh();
    if(typeof showHeAdminFeedback==="function")showHeAdminFeedback(bn?"ছবি যোগ হয়েছে — নিচে ‘বিলবোর্ড সেভ করুন’ চাপ দিন":"Image added — press Save Billboards below",true);
}
function admGameBbFile(input){
    var f=input&&input.files&&input.files[0]; if(!f)return;
    var reader=new FileReader();
    reader.onload=function(){
        var img=new Image();
        img.onload=function(){
            if(_heBbPending===null)_heBbPending=heBbList();
            if(_heBbPending.length>=12){ if(typeof showHeAdminFeedback==="function")showHeAdminFeedback(heBbBn()?"❌ সর্বোচ্চ ১২টা ছবি":"❌ Maximum 12 images",false); return; }
            var max=900,sc=Math.min(1,max/Math.max(img.width,img.height));
            var cv=document.createElement("canvas"); cv.width=Math.round(img.width*sc); cv.height=Math.round(img.height*sc);
            cv.getContext("2d").drawImage(img,0,0,cv.width,cv.height);
            _heBbPending.push(cv.toDataURL("image/jpeg",0.82)); _heBbSig=""; heGameBbRefresh();
            if(typeof showHeAdminFeedback==="function")showHeAdminFeedback(heBbBn()?"ছবি যোগ হয়েছে — নিচে ‘বিলবোর্ড সেভ করুন’ চাপ দিন":"Image added — press Save Billboards below",true);
        };
        img.src=reader.result;
    };
    reader.readAsDataURL(f); input.value="";
}
async function admSaveGameBillboards(){
    var bn=heBbBn();
    if(_heBbPending===null)_heBbPending=heBbList();
    heGameCfg().gameBillboards=_heBbPending.slice(0,12);
    if(typeof logHeActivity==="function")logHeActivity("🖼️ Game Billboards","Game","Run","City billboard images updated ("+heGameCfg().gameBillboards.length+")");
    var ok=await saveHeLiveConfig();
    _heBbPending=heBbList(); _heBbSig=""; heGameBbRefresh();
    if(typeof showHeAdminFeedback==="function")showHeAdminFeedback(ok?(bn?"✅ বিলবোর্ড সেভ হয়েছে — সব ডিভাইসে পৌঁছাবে":"✅ Billboards saved — will reach all devices"):(bn?"❌ সেভ হয়নি — আবার চেষ্টা করুন":"❌ Save failed — please try again"),ok);
}
setInterval(function(){ try{ if(document.getElementById("admGameTitle")) heGameRefreshCard(); if(document.getElementById("admGameBbTitle")) heGameBbRefresh(); }catch(e){} },1600);

