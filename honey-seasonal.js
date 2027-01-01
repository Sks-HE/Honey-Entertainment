(function () {
    const defaultNextYear = () => (typeof heNyDefaultTargetYear === "function" ? heNyDefaultTargetYear() : new Date().getFullYear() + 1);
    const isBn = () => (typeof currentLang !== "undefined" && currentLang === "BN");
    const toBnDigits = (str) => String(str).replace(/\d/g, d => "০১২৩৪৫৬৭৮৯"[d]);
    const fmtNum = (n, pad = 2) => {
        const s = String(n).padStart(pad, "0");
        return isBn() ? toBnDigits(s) : s;
    };

    /* ===== NEW YEAR v3: CELEBRATION STYLES (replace the old 84 templates) ===== */
    /* pal = indices into NY_COLORS; shells = firework shapes; paper = what falls and settles; extra = special actors */
    const NY_COLORS = {
        bright: ["#ffd166", "#ff6b9d", "#5ee7ff", "#b388ff", "#6ef3a5", "#ffffff", "#ff9f43", "#ff5a5f"],
        deep:   ["#d97706", "#e11d48", "#0284c7", "#7c3aed", "#059669", "#64748b", "#ea580c", "#dc2626"]
    };
    const NY_STYLES = [
        { id: "ny_classic",   en: "Classic Fireworks",  bn: "ক্লাসিক আতশবাজি",   dot: "#ffd166", pal: [0, 1, 2, 3, 4, 6], shells: ["peony", "peony", "saturn"], rate: 1.0, paper: "confetti", paperRate: 0.6 },
        { id: "ny_willow",    en: "Golden Willow",      bn: "সোনালি উইলো",       dot: "#f59e0b", pal: [0, 6],             shells: ["willow"], rate: 0.8, paper: "glitter", paperRate: 0.45 },
        { id: "ny_rings",     en: "Halo Rings",         bn: "রিং আতশবাজি",       dot: "#5ee7ff", pal: [2, 3, 1, 0],       shells: ["ring", "dring", "saturn"], rate: 1.0, paper: "confetti", paperRate: 0.5 },
        { id: "ny_hearts",    en: "Heart Bursts",       bn: "হার্ট আতশবাজি",     dot: "#ff6b9d", pal: [1, 7, 5],          shells: ["heart"], rate: 0.9, paper: "hearts", paperRate: 0.55 },
        { id: "ny_stars",     en: "Star Bursts",        bn: "তারা আতশবাজি",      dot: "#fde68a", pal: [0, 5, 2],          shells: ["star"], rate: 0.9, paper: "starbits", paperRate: 0.55 },
        { id: "ny_crackle",   en: "Crackling Sparkle",  bn: "চটপটি ঝিলিক",       dot: "#fef3c7", pal: [0, 5, 6],          shells: ["crackle"], rate: 1.0, paper: "glitter", paperRate: 0.5 },
        { id: "ny_palm",      en: "Palm Fireworks",     bn: "পাম আতশবাজি",       dot: "#6ef3a5", pal: [4, 0, 6],          shells: ["palm"], rate: 0.85, paper: "confetti", paperRate: 0.45 },
        { id: "ny_spiral",    en: "Spinning Wheels",    bn: "চরকি আতশবাজি",      dot: "#b388ff", pal: [3, 2, 1, 0],       shells: ["spiral"], rate: 0.95, paper: "confetti", paperRate: 0.45 },
        { id: "ny_fountain",  en: "Spark Fountains",    bn: "তুবড়ি ঝরনা",        dot: "#ff9f43", pal: [0, 6, 5],          shells: [], rate: 0, paper: "glitter", paperRate: 0.35, extra: "fountain" },
        { id: "ny_comets",    en: "Shooting Stars",     bn: "উল্কা বৃষ্টি",       dot: "#bae6fd", pal: [5, 2, 0],          shells: [], rate: 0, paper: "starbits", paperRate: 0.45, extra: "comets" },
        { id: "ny_glitter",   en: "Glitter Rain",       bn: "ঝিকিমিকি বৃষ্টি",    dot: "#fcd34d", pal: [0, 5, 6, 1],       shells: [], rate: 0, paper: "glitter", paperRate: 1.6, extra: "twinkle" },
        { id: "ny_cannon",    en: "Confetti Cannons",   bn: "কনফেটি কামান",      dot: "#34d399", pal: [0, 1, 2, 3, 4, 6, 7], shells: [], rate: 0, paper: "confetti", paperRate: 1.0, extra: "cannon" },
        { id: "ny_streamers", en: "Party Streamers",    bn: "রঙিন ফিতা",         dot: "#fb7185", pal: [1, 2, 0, 4, 3],    shells: [], rate: 0, paper: "streamer", paperRate: 1.0, extra: "poppers" },
        { id: "ny_balloons",  en: "Balloons",           bn: "রঙিন বেলুন",        dot: "#f472b6", pal: [1, 2, 0, 3, 4, 7], shells: [], rate: 0, paper: "confetti", paperRate: 0.7, extra: "balloons" },
        { id: "ny_lanterns",  en: "Sky Lanterns",       bn: "ফানুস",             dot: "#fb923c", pal: [6, 0, 7],          shells: [], rate: 0, paper: "glitter", paperRate: 0.3, extra: "lanterns" },
        { id: "ny_bubbles",   en: "Golden Bubbles",     bn: "সোনালি বুদবুদ",      dot: "#fde68a", pal: [0, 5, 6],          shells: [], rate: 0, paper: "glitter", paperRate: 0.4, extra: "bubbles" },
        { id: "ny_finale",    en: "Grand Finale Mix",   bn: "গ্র্যান্ড ফিনালে",    dot: "#c084fc", pal: [0, 1, 2, 3, 4, 5, 6, 7], shells: ["peony", "ring", "willow", "heart", "star", "crackle", "palm", "spiral", "saturn"], rate: 1.25, paper: "confetti", paperRate: 0.9, extra: "poppers" }
    ];
    const NY_STYLE_BY_ID = {};
    NY_STYLES.forEach(s => { NY_STYLE_BY_ID[s.id] = s; });
    const NY_DEFAULT_STYLE = "ny_finale";
    /* Sounds: REAL recorded fireworks (Freesound, CC0), kept in honey-fireworks.js; admin picks one, it syncs to all devices */
    const NY_SOUNDS = [
        { id: "fw_show",    en: "Real Fireworks Show",          bn: "আসল আতশবাজির শো" },
        { id: "fw_finale",  en: "Grand Finale (Real)",          bn: "গ্র্যান্ড ফিনালে (আসল)" },
        { id: "fw_booms",   en: "Close Booms & Crackle (Real)", bn: "কাছের বুম ও চটপট (আসল)" },
        { id: "fw_crackle", en: "Crackling Fireworks (Real)",   bn: "চটপটি আতশবাজি (আসল)" },
        { id: "fw_distant", en: "Distant Fireworks (Real)",     bn: "দূরের আতশবাজি (আসল)" },
        { id: "none",       en: "No Sound",                     bn: "সাউন্ড ছাড়া" }
    ];
    /* Countdown style templates (ten): cd_gold is the original look and the default for old settings */
    const NY_COUNT_STYLES = [
        { id: "cd_gold",    en: "1. Golden Ring (Original)", bn: "১. সোনালি রিং (আগেরটা)", dot: "#f5c542" },
        { id: "cd_spark",   en: "2. Firework Spark",         bn: "২. আতশবাজির ঝিলিক",       dot: "#ff5e7a" },
        { id: "cd_crystal", en: "3. Crystal Minimal",        bn: "৩. ক্রিস্টাল মিনিমাল",     dot: "#a5dcff" },
        { id: "cd_festive", en: "4. Festive Confetti",       bn: "৪. উৎসবের কনফেটি",        dot: "#6ee7a0" },
        { id: "cd_royal",   en: "5. Royal Purple",           bn: "৫. রাজকীয় বেগুনি",        dot: "#c084fc" },
        { id: "cd_neon",    en: "6. Neon Night",             bn: "৬. নিয়ন রাত",             dot: "#22d3ee" },
        { id: "cd_rose",    en: "7. Rose Gold",              bn: "৭. গোলাপি সোনা",           dot: "#fb7185" },
        { id: "cd_emerald", en: "8. Emerald Celebration",    bn: "৮. পান্না উৎসব",           dot: "#34d399" },
        { id: "cd_snowglobe", en: "9. Snow Globe",           bn: "৯. স্নো গ্লোব",            dot: "#bfdbfe" },
        { id: "cd_sunset",  en: "10. Sunset Fire",           bn: "১০. সূর্যাস্তের আগুন",     dot: "#fb923c" }
    ];
    /* Countdown voices: SIXTEEN real human recordings calling 10 down to 1, eight female and
       eight male, every one with celebration excitement that builds toward midnight (a real
       crowd cheer rising under the numbers). Sources in CHANGES.md. Plus No Sound. */
    const NY_COUNT_VOICES = [
        { id: "vc_clear_f", en: "1. Celebration Clear (Female)", bn: "১. উল্লাস স্পষ্ট (মেয়ে)", grp: "f" },
        { id: "vc_studio_f", en: "2. Celebration Studio (Female)", bn: "২. উল্লাস স্টুডিও (মেয়ে)", grp: "f" },
        { id: "vc_cheer_f", en: "3. Celebration Cheerful (Female)", bn: "৩. উল্লাস হাসিখুশি (মেয়ে)", grp: "f" },
        { id: "vc_soft_f", en: "4. Celebration Gentle (Female)", bn: "৪. উল্লাস কোমল (মেয়ে)", grp: "f" },
        { id: "vc_whisper_f", en: "5. Celebration Dreamy (Female)", bn: "৫. উল্লাস স্বপ্নিল (মেয়ে)", grp: "f" },
        { id: "vc_party_f", en: "6. Celebration Party (Female)", bn: "৬. উল্লাস পার্টি (মেয়ে)", grp: "f" },
        { id: "vc_bright_f", en: "7. Celebration Bright (Female)", bn: "৭. উল্লাস উজ্জ্বল (মেয়ে)", grp: "f" },
        { id: "vc_golden_f", en: "8. Celebration Golden (Female)", bn: "৮. উল্লাস সোনালি (মেয়ে)", grp: "f" },
        { id: "vc_announcer_m", en: "1. Celebration Announcer (Male)", bn: "১. উল্লাস ঘোষক (ছেলে)", grp: "m" },
        { id: "vc_deep_m", en: "2. Celebration Deep (Male)", bn: "২. উল্লাস গভীর (ছেলে)", grp: "m" },
        { id: "vc_calm_m", en: "3. Celebration Warm-up (Male)", bn: "৩. উল্লাস ধীরে জ্বলা (ছেলে)", grp: "m" },
        { id: "vc_warm_m", en: "4. Celebration Warm (Male)", bn: "৪. উল্লাস উষ্ণ (ছেলে)", grp: "m" },
        { id: "vc_cinema_m", en: "5. Celebration Cinema (Male)", bn: "৫. উল্লাস সিনেমা (ছেলে)", grp: "m" },
        { id: "vc_hero_m", en: "6. Celebration Hero (Male)", bn: "৬. উল্লাস হিরো (ছেলে)", grp: "m" },
        { id: "vc_bold_m", en: "7. Celebration Bold (Male)", bn: "৭. উল্লাস সাহসী (ছেলে)", grp: "m" },
        { id: "vc_star_m", en: "8. Celebration Star (Male)", bn: "৮. উল্লাস তারকা (ছেলে)", grp: "m" },
        { id: "none", en: "No Sound", bn: "সাউন্ড ছাড়া", grp: "x" }
    ];
    /* Optional greeting voices: real human "Happy New Year" plus the year spoken from the
       Target Year setting, so changing the year changes what is said. Two female, two male. */
    const NY_GREET_VOICES = [
        { id: "gr_celebration_f", en: "1. Celebration Greeting (Female)", bn: "১. উল্লাস শুভেচ্ছা (মেয়ে)", grp: "f" },
        { id: "gr_warm_f", en: "2. Warm Greeting (Female)", bn: "২. উষ্ণ শুভেচ্ছা (মেয়ে)", grp: "f" },
        { id: "gr_announcer_m", en: "1. Announcer Greeting (Male)", bn: "১. ঘোষক শুভেচ্ছা (ছেলে)", grp: "m" },
        { id: "gr_party_m", en: "2. Party Greeting (Male)", bn: "২. পার্টি শুভেচ্ছা (ছেলে)", grp: "m" },
        { id: "none", en: "Off (No Greeting)", bn: "বন্ধ (শুভেচ্ছা নেই)", grp: "x" }
    ];
    const NY_DAY_CHOICES = [
        { d: 1, en: "1 Day", bn: "১ দিন" },
        { d: 2, en: "2 Days", bn: "২ দিন" },
        { d: 3, en: "3 Days", bn: "৩ দিন" },
        { d: 7, en: "1 Week", bn: "১ সপ্তাহ" }
    ];
    /* Old saved ids (firework_gold, fw_gold, sf_gold, gl_amber, confetti_violet ...) -> nearest new style */
    const NY_OLD_FAMILY_MAP = {
        firework: "ny_classic", fw: "ny_classic", confetti: "ny_cannon", cf: "ny_cannon",
        lantern: "ny_lanterns", meteor: "ny_comets", sf: "ny_comets", starfall: "ny_comets",
        sparkle: "ny_glitter", sp: "ny_glitter", bubble: "ny_bubbles", gl: "ny_bubbles",
        diamond: "ny_stars", ring: "ny_rings", ribbon: "ny_streamers", ember: "ny_fountain",
        edge: "ny_crackle", twinkle: "ny_glitter"
    };
    /* Kept under the old name so activity-log helpers keep working: one entry per celebration style */
    const NY_TEMPLATES = NY_STYLES.map(s => ({ id: s.id, family: "style", colorDark: s.dot, colorLight: s.dot, nameEn: s.en, nameBn: s.bn }));
    const VALID_IDS = new Set(NY_STYLES.map(s => s.id));
    const DEFAULT_ANIMS = [NY_DEFAULT_STYLE];

    /* newYearAnims stays an array of strings in the saved config; it holds the celebration
       styles the admin picked (custom multi-select: one, several, or all of them).
       An old config with a single style id loads as that one style selected. */
    function normalizeAnimList(raw) {
        const arr = Array.isArray(raw) ? raw : (raw && typeof raw === "object" ? Object.values(raw) : null);
        if (!arr || !arr.length) return DEFAULT_ANIMS.slice();
        const picked = [];
        for (let i = 0; i < arr.length; i++) {
            if (typeof arr[i] === "string" && VALID_IDS.has(arr[i]) && picked.indexOf(arr[i]) === -1) picked.push(arr[i]);
        }
        if (picked.length) return picked;
        const mapped = [];
        for (let i = 0; i < arr.length; i++) {
            if (typeof arr[i] !== "string") continue;
            const m = NY_OLD_FAMILY_MAP[arr[i].split("_")[0]];
            if (m && mapped.indexOf(m) === -1) mapped.push(m);
        }
        if (mapped.length >= 3) return ["ny_finale"];
        if (mapped.length) return [mapped[0]];
        return DEFAULT_ANIMS.slice();
    }
    function nyExtra(src) {
        const sm = src || ((typeof heLiveConfig === "object" && heLiveConfig && heLiveConfig.seasonalModes) ? heLiveConfig.seasonalModes : null);
        if (typeof heNyExtraNormalize === "function") return heNyExtraNormalize(sm);
        return { nySound: "fw_show", nyCelebDays: 2 };
    }

    /* Winter snow settings (admin-controlled). Missing values fall back to these defaults. */
    const snowNum = (v, min, max, def) => {
        const n = Math.round(Number(v));
        return (isFinite(n) && n >= min && n <= max) ? n : def;
    };
    function normalizeSnow(src) {
        const s = (src && typeof src === "object") ? src : {};
        return {
            snowAmount: snowNum(s.snowAmount, 1, 10, 5),
            snowSpeed: heSnowSpeedPct(s.snowSpeed),
            snowMaxHeight: snowNum(s.snowMaxHeight, 6, 40, 16),
            snowPlay: s.snowPlay !== false
        };
    }

    function getSeasonalState() {
        const sm = (typeof heLiveConfig === "object" && heLiveConfig && heLiveConfig.seasonalModes)
            ? heLiveConfig.seasonalModes : {};
        const yr = parseInt(sm.newYearTarget, 10);
        const safeYr = (!isNaN(yr) && yr >= 2020 && yr <= 2100) ? yr : defaultNextYear();
        const snow = normalizeSnow(sm);
        return {
            snowAmount: snow.snowAmount,
            snowSpeed: snow.snowSpeed,
            snowMaxHeight: snow.snowMaxHeight,
            snowPlay: snow.snowPlay,
            winter: Boolean(sm.winter),
            newYear: Boolean(sm.newYear),
            newYearTarget: safeYr,
            newYearAnims: normalizeAnimList(sm.newYearAnims),
            nyBarEnabled: (typeof sm.nyBarEnabled === "boolean" ? sm.nyBarEnabled : null),
            newYearMsgEn: (typeof sm.newYearMsgEn === "string" && sm.newYearMsgEn.trim()) ? sm.newYearMsgEn.trim() : `Welcome to ${safeYr}`,
            newYearMsgBn: (typeof sm.newYearMsgBn === "string" && sm.newYearMsgBn.trim()) ? sm.newYearMsgBn.trim() : `নতুন বছরকে স্বাগতম ${safeYr}`
        };
    }

    /* glass bar: explicit admin choice wins; no saved choice yet = follows New Year mode (old behaviour) */
    function nyBarVisible(st) { return st.nyBarEnabled === true || (st.nyBarEnabled === null && st.newYear); }
    function ensureSeasonalObject() {
        if (typeof heLiveConfig !== "object" || !heLiveConfig) {
            return { winter: false, newYear: false, newYearTarget: defaultNextYear(), newYearAnims: DEFAULT_ANIMS.slice(), newYearMsgEn: `Welcome to ${defaultNextYear()}`, newYearMsgBn: `নতুন বছরকে স্বাগতম ${defaultNextYear()}` };
        }
        if (!heLiveConfig.seasonalModes || typeof heLiveConfig.seasonalModes !== "object") {
            heLiveConfig.seasonalModes = { winter: false, newYear: false, newYearTarget: defaultNextYear(), newYearAnims: DEFAULT_ANIMS.slice(), newYearMsgEn: `Welcome to ${defaultNextYear()}`, newYearMsgBn: `নতুন বছরকে স্বাগতম ${defaultNextYear()}` };
        }
        return heLiveConfig.seasonalModes;
    }

    let draftAnims = null;
    function getDraftAnims() {
        if (!draftAnims) draftAnims = getSeasonalState().newYearAnims.slice();
        return draftAnims;
    }

    /* ===== DIRECT ATOMIC FIREBASE SYNC (ALL DEVICES) ===== */
    let lastSeasonalSig = "";
    let seasonalSSE = null;

    async function pushSeasonalDirect(sm) {
        const safeYr = parseInt(sm.newYearTarget, 10) || defaultNextYear();
        const snow = normalizeSnow(sm);
        const payload = {
            snowAmount: snow.snowAmount,
            snowSpeed: snow.snowSpeed,
            snowMaxHeight: snow.snowMaxHeight,
            snowPlay: snow.snowPlay,
            winter: Boolean(sm.winter),
            newYear: Boolean(sm.newYear),
            newYearTarget: safeYr,
            newYearAnims: normalizeAnimList(sm.newYearAnims),
            newYearMsgEn: (sm.newYearMsgEn || `Welcome to ${safeYr}`).trim(),
            newYearMsgBn: (sm.newYearMsgBn || `নতুন বছরকে স্বাগতম ${safeYr}`).trim(),
            ...heNyExtraNormalize(sm),
            ...(typeof sm.nyBarEnabled === "boolean" ? { nyBarEnabled: sm.nyBarEnabled } : {}),
            updatedAt: Date.now()
        };
        lastSeasonalSig = JSON.stringify(payload);
        try { localStorage.setItem("he_seasonal_live_v3", lastSeasonalSig); } catch (e) {}
        let ok = false;
        if (typeof getHeFirebaseEndpoints === "function") {
            const urls = getHeFirebaseEndpoints("/honey_entertainment_config/seasonalModes.json");
            for (let i = 0; i < urls.length; i++) {
                try {
                    const res = await fetch(urls[i], {
                        method: "PUT",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(payload)
                    });
                    if (res.ok) { ok = true; break; }
                } catch (e) {}
            }
        }
        if (typeof saveHeLiveConfig === "function") {
            saveHeLiveConfig().catch(() => {});
        }
        return ok;
    }

    function applyIncomingSeasonal(data) {
        if (!data || typeof data !== "object") return;
        const safeYr = parseInt(data.newYearTarget, 10) || defaultNextYear();
        const snow = normalizeSnow(data);
        const next = {
            snowAmount: snow.snowAmount,
            snowSpeed: snow.snowSpeed,
            snowMaxHeight: snow.snowMaxHeight,
            snowPlay: snow.snowPlay,
            winter: Boolean(data.winter),
            newYear: Boolean(data.newYear),
            newYearTarget: safeYr,
            newYearAnims: normalizeAnimList(data.newYearAnims),
            newYearMsgEn: (typeof data.newYearMsgEn === "string" && data.newYearMsgEn.trim()) ? data.newYearMsgEn.trim() : `Welcome to ${safeYr}`,
            newYearMsgBn: (typeof data.newYearMsgBn === "string" && data.newYearMsgBn.trim()) ? data.newYearMsgBn.trim() : `নতুন বছরকে স্বাগতম ${safeYr}`,
            ...heNyExtraNormalize(data),
            ...(typeof data.nyBarEnabled === "boolean" ? { nyBarEnabled: data.nyBarEnabled } : {})
        };
        const sig = `${next.nyBarEnabled}|${next.winter}|${next.newYear}|${next.newYearTarget}|${next.newYearAnims.join(",")}|${next.newYearMsgEn}|${next.newYearMsgBn}|${next.snowAmount}|${next.snowSpeed}|${next.snowMaxHeight}|${next.snowPlay}` + JSON.stringify(heNyExtraNormalize(next));
        if (sig === lastSeasonalSig) return;
        lastSeasonalSig = sig;
        const sm = ensureSeasonalObject();
        Object.assign(sm, next);
        draftAnims = next.newYearAnims.slice();
        draftCountStyle = null; draftCountVoice = null; draftGreetVoice = null;
        snowDraft = null;
        try { localStorage.setItem("he_seasonal_live_v3", JSON.stringify(next)); } catch (e) {}
        applyHeSeasonalModes();
    }

    async function pullSeasonalFromCloud() {
        try {
            if (typeof getHeFirebaseEndpoints !== "function") return;
            const urls = getHeFirebaseEndpoints("/honey_entertainment_config/seasonalModes.json?t=" + Date.now());
            if (!urls || !urls.length) return;
            const res = await fetch(urls[0], { cache: "no-store" });
            if (!res.ok) return;
            const data = await res.json();
            if (data && typeof data === "object") applyIncomingSeasonal(data);
        } catch (e) {}
    }

    function startSeasonalRealtimeStream() {
        if (seasonalSSE || typeof EventSource === "undefined" || typeof getHeFirebaseEndpoints !== "function") return;
        try {
            const urls = getHeFirebaseEndpoints("/honey_entertainment_config/seasonalModes.json");
            if (!urls || !urls.length) return;
            seasonalSSE = new EventSource(urls[0]);
            const onMsg = (ev) => {
                try {
                    const parsed = JSON.parse(ev.data);
                    if (parsed && parsed.path === "/" && parsed.data && typeof parsed.data === "object") {
                        applyIncomingSeasonal(parsed.data);
                    } else if (parsed && parsed.path && parsed.path !== "/") {
                        pullSeasonalFromCloud();
                    }
                } catch (e) {}
            };
            seasonalSSE.addEventListener("put", onMsg);
            seasonalSSE.addEventListener("patch", onMsg);
            seasonalSSE.onerror = () => {
                try { seasonalSSE.close(); } catch (e) {}
                seasonalSSE = null;
            };
        } catch (e) {}
    }

    /* ===== NEW YEAR v3: ADMIN PICKERS (celebration style, sound, length) ===== */
    let previewCelebrateMode = false;
    let draftSound = null, draftDays = null, draftCountStyle = null, draftCountVoice = null, draftGreetVoice = null;
    const getDraftStyles = () => normalizeAnimList(getDraftAnims());
    const getDraftStyle = () => getDraftStyles()[0];
    const getDraftSound = () => draftSound || nyExtra().nySound;
    const getDraftDays = () => draftDays || nyExtra().nyCelebDays;
    const getDraftCountStyle = () => draftCountStyle || nyExtra().nyCountStyle;
    const getDraftCountVoice = () => draftCountVoice || nyExtra().nyCountVoice;
    const getDraftGreetVoice = () => draftGreetVoice || nyExtra().nyGreetVoice;

    function renderTemplateGrid() {
        const bn = isBn();
        const curStyles = getDraftStyles(), curSound = getDraftSound(), curDays = getDraftDays();
        const curCountStyle = getDraftCountStyle(), curCountVoice = getDraftCountVoice(), curGreetVoice = getDraftGreetVoice();
        const setTxt = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };

        const styleLbl = document.getElementById("admNyStyleLabel");
        if (styleLbl) {
            styleLbl.textContent = bn
                ? `উদযাপনের স্টাইল (${toBnDigits(NY_STYLES.length)}টি, যেকোনো কয়েকটা বেছে নিন) — সিলেক্টেড: ${toBnDigits(curStyles.length)}টি`
                : `Celebration Styles (${NY_STYLES.length}, pick any) — Selected: ${curStyles.length}`;
        }
        setTxt("admLblNyBar", bn ? "কাঁচের কাউন্টডাউন বার (ওয়েবসাইটের একদম নিচে)" : "Glass Countdown Bar (bottom of website)");
        const _barChk = document.getElementById("admNyBarEnable");
        if (_barChk) _barChk.checked = nyBarVisible(getSeasonalState());
        const _barRow = document.getElementById("admNyBarRow");
        if (_barRow) _barRow.title = bn ? "ওয়েবসাইটের নিচে ছোট কাঁচের কাউন্টডাউন বার দেখান" : "Show the small glass countdown bar at the bottom of the website";
        setTxt("admNySoundLabel", bn ? "উদযাপনের সাউন্ড (সাইটের সাউন্ড বন্ধ থাকলেও বাজবে):" : "Celebration Sound (plays even when site sound is off):");
        setTxt("admNyDaysLabel", bn ? "নতুন বছর আসার পর উদযাপন কতদিন চলবে:" : "Celebration length after the New Year arrives:");
        setTxt("admNyCountStyleLabel", bn ? "কাউন্টডাউন স্টাইল (১০টি, ১০ থেকে ১):" : "Countdown Style (10 styles, 10 to 1):");
        setTxt("admNyCountVoiceLabel", bn ? "কাউন্টডাউন ভয়েস (১৬টি — ৮ মেয়ে + ৮ ছেলে, উল্লাস ধীরে ধীরে বাড়বে):" : "Countdown Voice (16 voices — 8 female + 8 male, excitement builds):");
        setTxt("admNyGreetLabel", bn ? "Happy New Year শুভেচ্ছা কণ্ঠ (ঐচ্ছিক, সালসহ বলবে):" : "Happy New Year Greeting Voice (optional, says the year):");
        setTxt("admBtnNyFullTest", bn ? "উদযাপন প্রিভিউ" : "Preview Celebration");
        setTxt("admBtnNyCountTest", bn ? "কাউন্টডাউন প্রিভিউ (১০ থেকে ১)" : "Preview Countdown (10 to 1)");

        const grid = document.getElementById("admNyTemplateGrid");
        if (grid) {
            if (!grid.dataset.built) {
                grid.dataset.built = "1";
                grid.innerHTML = NY_STYLES.map(s => `
                <label class="he-ny-tpl-item" data-id="${s.id}" title="${s.en}">
                    <input type="checkbox" name="heNyStylePick" value="${s.id}" onchange="selectHeNyStyle('${s.id}')">
                    <span class="he-ny-tpl-dot" style="background:${s.dot};"></span>
                    <span class="he-ny-tpl-name" data-en="${s.en}" data-bn="${s.bn}">${bn ? s.bn : s.en}</span>
                </label>
            `).join("");
            }
            grid.querySelectorAll(".he-ny-tpl-item").forEach(lbl => {
                const on = curStyles.indexOf(lbl.dataset.id) !== -1;
                const cb = lbl.querySelector("input");
                const nm = lbl.querySelector(".he-ny-tpl-name");
                if (cb) cb.checked = on;
                lbl.classList.toggle("is-checked", on);
                if (nm) { nm.textContent = bn ? nm.dataset.bn : nm.dataset.en; lbl.title = bn ? nm.dataset.bn : nm.dataset.en; }
            });
        }

        const sGrid = document.getElementById("admNySoundGrid");
        if (sGrid) {
            if (!sGrid.dataset.built) {
                sGrid.dataset.built = "1";
                sGrid.innerHTML = NY_SOUNDS.map(s => `
                <label class="he-ny-tpl-item" data-id="${s.id}">
                    <input type="radio" name="heNySoundPick" value="${s.id}" onchange="selectHeNySound('${s.id}')">
                    <span class="he-ny-tpl-name" data-en="${s.en}" data-bn="${s.bn}">${bn ? s.bn : s.en}</span>
                    ${s.id === "none" ? "" : `<button type="button" class="he-ny-mini-btn he-ny-snd-play" onclick="event.preventDefault(); event.stopPropagation(); previewHeNySound('${s.id}')"></button>`}
                </label>
            `).join("");
            }
            sGrid.querySelectorAll(".he-ny-tpl-item").forEach(lbl => {
                const on = lbl.dataset.id === curSound;
                const cb = lbl.querySelector("input");
                const nm = lbl.querySelector(".he-ny-tpl-name");
                const pb = lbl.querySelector(".he-ny-snd-play");
                if (cb) cb.checked = on;
                lbl.classList.toggle("is-checked", on);
                if (nm) nm.textContent = bn ? nm.dataset.bn : nm.dataset.en;
                if (pb) pb.textContent = bn ? "▶ শুনুন" : "▶ Play";
            });
        }

        const csGrid = document.getElementById("admNyCountStyleGrid");
        if (csGrid) {
            if (!csGrid.dataset.built) {
                csGrid.dataset.built = "1";
                csGrid.innerHTML = NY_COUNT_STYLES.map(s => `
                <label class="he-ny-tpl-item" data-id="${s.id}">
                    <input type="radio" name="heNyCountStylePick" value="${s.id}" onchange="selectHeNyCountStyle('${s.id}')">
                    <span class="he-ny-tpl-dot" style="background:${s.dot};"></span>
                    <span class="he-ny-tpl-name" data-en="${s.en}" data-bn="${s.bn}">${bn ? s.bn : s.en}</span>
                </label>
            `).join("");
            }
            csGrid.querySelectorAll(".he-ny-tpl-item").forEach(lbl => {
                const on = lbl.dataset.id === curCountStyle;
                const cb = lbl.querySelector("input");
                const nm = lbl.querySelector(".he-ny-tpl-name");
                if (cb) cb.checked = on;
                lbl.classList.toggle("is-checked", on);
                if (nm) nm.textContent = bn ? nm.dataset.bn : nm.dataset.en;
            });
        }

        const cvGrid = document.getElementById("admNyCountVoiceGrid");
        if (cvGrid) {
            if (!cvGrid.dataset.built) {
                cvGrid.dataset.built = "1";
                let lastGrp = "";
                cvGrid.innerHTML = NY_COUNT_VOICES.map(s => {
                    let head = "";
                    if (s.grp !== lastGrp) {
                        lastGrp = s.grp;
                        const hEn = s.grp === "f" ? "Female Voices — 8" : (s.grp === "m" ? "Male Voices — 8" : "Silent");
                        const hBn = s.grp === "f" ? "মেয়ে কণ্ঠ — ৮টি" : (s.grp === "m" ? "ছেলে কণ্ঠ — ৮টি" : "নীরব");
                        head = `<div class="he-ny-tpl-head" data-en="${hEn}" data-bn="${hBn}">${bn ? hBn : hEn}</div>`;
                    }
                    return head + `
                <label class="he-ny-tpl-item" data-id="${s.id}" title="${s.en}">
                    <input type="radio" name="heNyCountVoicePick" value="${s.id}" onchange="selectHeNyCountVoice('${s.id}')">
                    <span class="he-ny-tpl-name" data-en="${s.en}" data-bn="${s.bn}">${bn ? s.bn : s.en}</span>
                    ${s.id === "none" ? "" : `<button type="button" class="he-ny-mini-btn he-ny-snd-play" onclick="event.preventDefault(); event.stopPropagation(); previewHeNyCountVoice('${s.id}')"></button>`}
                </label>`;
                }).join("");
            }
            cvGrid.querySelectorAll(".he-ny-tpl-head").forEach(h => { h.textContent = bn ? h.dataset.bn : h.dataset.en; });
            cvGrid.querySelectorAll(".he-ny-tpl-item").forEach(lbl => {
                const on = lbl.dataset.id === curCountVoice;
                const cb = lbl.querySelector("input");
                const nm = lbl.querySelector(".he-ny-tpl-name");
                const pb = lbl.querySelector(".he-ny-snd-play");
                if (cb) cb.checked = on;
                lbl.classList.toggle("is-checked", on);
                if (nm) { nm.textContent = bn ? nm.dataset.bn : nm.dataset.en; lbl.title = bn ? nm.dataset.bn : nm.dataset.en; }
                if (pb) pb.textContent = bn ? "▶ শুনুন" : "▶ Play";
            });
        }

        const grGrid = document.getElementById("admNyGreetGrid");
        if (grGrid) {
            if (!grGrid.dataset.built) {
                grGrid.dataset.built = "1";
                let lastGrp = "";
                grGrid.innerHTML = NY_GREET_VOICES.map(s => {
                    let head = "";
                    if (s.grp !== lastGrp) {
                        lastGrp = s.grp;
                        const hEn = s.grp === "f" ? "Female Greetings — 2" : (s.grp === "m" ? "Male Greetings — 2" : "Optional");
                        const hBn = s.grp === "f" ? "মেয়ে শুভেচ্ছা — ২টি" : (s.grp === "m" ? "ছেলে শুভেচ্ছা — ২টি" : "ঐচ্ছিক");
                        head = `<div class="he-ny-tpl-head" data-en="${hEn}" data-bn="${hBn}">${bn ? hBn : hEn}</div>`;
                    }
                    return head + `
                <label class="he-ny-tpl-item" data-id="${s.id}" title="${s.en}">
                    <input type="radio" name="heNyGreetPick" value="${s.id}" onchange="selectHeNyGreetVoice('${s.id}')">
                    <span class="he-ny-tpl-name" data-en="${s.en}" data-bn="${s.bn}">${bn ? s.bn : s.en}</span>
                    ${s.id === "none" ? "" : `<button type="button" class="he-ny-mini-btn he-ny-snd-play" onclick="event.preventDefault(); event.stopPropagation(); previewHeNyGreetVoice('${s.id}')"></button>`}
                </label>`;
                }).join("");
            }
            grGrid.querySelectorAll(".he-ny-tpl-head").forEach(h => { h.textContent = bn ? h.dataset.bn : h.dataset.en; });
            grGrid.querySelectorAll(".he-ny-tpl-item").forEach(lbl => {
                const on = lbl.dataset.id === curGreetVoice;
                const cb = lbl.querySelector("input");
                const nm = lbl.querySelector(".he-ny-tpl-name");
                const pb = lbl.querySelector(".he-ny-snd-play");
                if (cb) cb.checked = on;
                lbl.classList.toggle("is-checked", on);
                if (nm) { nm.textContent = bn ? nm.dataset.bn : nm.dataset.en; lbl.title = bn ? nm.dataset.bn : nm.dataset.en; }
                if (pb) pb.textContent = bn ? "▶ শুনুন" : "▶ Play";
            });
        }

        const dRow = document.getElementById("admNyDaysRow");
        if (dRow) {
            if (!dRow.dataset.built) {
                dRow.dataset.built = "1";
                dRow.innerHTML = NY_DAY_CHOICES.map(c => `<button type="button" class="he-ny-mini-btn" data-d="${c.d}" data-en="${c.en}" data-bn="${c.bn}" onclick="selectHeNyDays(${c.d})"></button>`).join("");
            }
            dRow.querySelectorAll("button").forEach(b => {
                b.textContent = bn ? b.dataset.bn : b.dataset.en;
                b.classList.toggle("is-active", parseInt(b.dataset.d, 10) === curDays);
            });
        }
    }

    window.selectHeNyStyle = function (id) {
        if (!VALID_IDS.has(id)) return;
        const cur = getDraftStyles();
        const at = cur.indexOf(id);
        if (at === -1) cur.push(id);
        else if (cur.length > 1) cur.splice(at, 1);
        else if (typeof showToast === "function") {
            /* the last selected style stays: an empty set would leave the celebration with nothing to show */
            showToast(isBn() ? "অন্তত একটা স্টাইল সিলেক্ট থাকতেই হবে স্যার।" : "At least one style must stay selected.", 3500);
        }
        draftAnims = cur;
        renderTemplateGrid();
        onHeNyAnimPreviewChange();
    };
    window.selectHeNySound = function (id) {
        if (!NY_SOUNDS.some(s => s.id === id)) return;
        draftSound = id;
        renderTemplateGrid();
    };
    window.previewHeNySound = function (id) {
        nySound.sample(id);
        heLoadAudioPack("fw").catch(function () { heAudioPackFailToast("fw"); });
    };
    window.selectHeNyDays = function (d) {
        if (!NY_DAY_CHOICES.some(c => c.d === d)) return;
        draftDays = d;
        renderTemplateGrid();
    };
    window.selectHeNyCountStyle = function (id) {
        if (!NY_COUNT_STYLES.some(s => s.id === id)) return;
        draftCountStyle = id;
        renderTemplateGrid();
    };
    window.selectHeNyCountVoice = function (id) {
        if (!NY_COUNT_VOICES.some(s => s.id === id)) return;
        draftCountVoice = id;
        renderTemplateGrid();
        nyVoice.prepare(id);   /* admin click: decode now so Preview Countdown starts exactly on time */
    };
    window.previewHeNyCountVoice = function (id) {
        nyVoice.sample(id);
        heLoadAudioPack("voice").catch(function () { heAudioPackFailToast("voice"); });
    };
    window.selectHeNyGreetVoice = function (id) {
        if (!NY_GREET_VOICES.some(s => s.id === id)) return;
        draftGreetVoice = id;
        renderTemplateGrid();
        nyGreet.prepare(id);
    };
    window.previewHeNyGreetVoice = function (id) {
        const yrInp = document.getElementById("admNewYearTargetInput");
        const yr = (yrInp && parseInt(yrInp.value, 10)) || getSeasonalState().newYearTarget;
        nyGreet.say(id, yr);
        heLoadAudioPack("greet").catch(function () { heAudioPackFailToast("greet"); });
    };

    window.renderHeSeasonalModeButtons = function () {
        const st = getSeasonalState();
        const bn = isBn();
        const setTxt = (id, en, bnTxt) => { const el = document.getElementById(id); if (el) el.textContent = bn ? bnTxt : en; };

        setTxt("admSeasonTitle", "Seasonal Modes", "সিজনাল মোড");
        setTxt("admSeasonDesc",
            "Toggle global seasonal effects inside the wallpaper layer across every device and theme mode.",
            "সব ডিভাইস এবং সব থিম মোডে ওয়ালপেপারের ভেতরে গ্লোবাল সিজনাল ইফেক্ট চালু বা বন্ধ করুন।"
        );
        setTxt("admWinterLabel", "Winter Mode", "শীত মোড");
        setTxt("admWinterDesc",
            "Snow starts from nothing: falling flakes land and slowly pile up on top of bars and buttons, and can be gathered into snowballs and snowmen.",
            "শুরুতে কোথাও তুষার থাকবে না: পড়তে থাকা তুষার বার ও বাটনের উপরে এসে থেমে ধীরে ধীরে জমবে, আর হাত দিয়ে গুছিয়ে স্নোবল ও স্নোম্যান বানানো যাবে।"
        );
        renderHeSnowControls();

        const wPill = document.getElementById("admWinterPill");
        const wBtn = document.getElementById("admBtnWinterToggle");
        if (wPill) { wPill.textContent = st.winter ? (bn ? "অন" : "ON") : (bn ? "অফ" : "OFF"); wPill.classList.toggle("is-on", st.winter); }
        if (wBtn) { wBtn.textContent = st.winter ? (bn ? "বন্ধ করুন" : "Turn OFF") : (bn ? "চালু করুন" : "Turn ON"); wBtn.classList.toggle("is-active", st.winter); }

        setTxt("admNewYearLabel", "New Year Mode", "নিউ ইয়ার মোড");
        const nyPill = document.getElementById("admNewYearPill");
        const nyBtn = document.getElementById("admBtnNewYearToggle");
        if (nyPill) { nyPill.textContent = st.newYear ? (bn ? "অন" : "ON") : (bn ? "অফ" : "OFF"); nyPill.classList.toggle("is-on", st.newYear); }
        if (nyBtn) { nyBtn.textContent = st.newYear ? (bn ? "বন্ধ করুন" : "Turn OFF") : (bn ? "চালু করুন" : "Turn ON"); nyBtn.classList.toggle("is-active", st.newYear); }

        setTxt("admNewYearTargetLabel", "Target Year:", "টার্গেট সাল:");
        setTxt("admNyMsgEnLabel", "New Year Arrival Message (English):", "নতুন বছরের স্বাগত লেখা (ইংরেজি):");
        setTxt("admNyMsgBnLabel", "New Year Arrival Message (Bangla):", "নতুন বছরের স্বাগত লেখা (বাংলা):");
        setTxt("admNyPreviewTitle", "Live Admin Preview:", "অ্যাডমিন লাইভ প্রিভিউ:");
        setTxt("admBtnSaveNewYearTarget", "Save & Sync All Devices", "সেভ ও সব ডিভাইসে সিঙ্ক করুন");

        const nyInput = document.getElementById("admNewYearTargetInput");
        if (nyInput && document.activeElement !== nyInput) nyInput.value = st.newYearTarget;

        const enInp = document.getElementById("admNyMsgEnInput");
        if (enInp && document.activeElement !== enInp) enInp.value = st.newYearMsgEn;

        const bnInp = document.getElementById("admNyMsgBnInput");
        if (bnInp && document.activeElement !== bnInp) bnInp.value = st.newYearMsgBn;

        const testBtn = document.getElementById("admBtnNyTestCelebrate");
        if (testBtn) {
            testBtn.classList.toggle("is-active", previewCelebrateMode);
            testBtn.textContent = previewCelebrateMode
                ? (bn ? "কাউন্টডাউন প্রিভিউ দেখো" : "Preview Countdown")
                : (bn ? "স্বাগত লেখা প্রিভিউ দেখো" : "Preview Arrival Message");
        }
        renderTemplateGrid();
        updateNyPreviewBanner();
    };
/* ===== WINTER MODE: PHYSICAL SNOW (FLAKES LAND & PILE UP, SCOOP INTO LUMPS, SNOWMEN, POWDER) — RUNS ONLY WHILE WINTER MODE IS ON ===== */
    let wRunning = false;
    function resizeWinter() {}
    function initFlakes() {}
    const heSnow = (function () {
        const CW = 2, PADX = 4, UNDER = 3, KPACK = 0.32, Z = 1500;
        const HOSTS = [
            [".he-dual-switch-shell", "bar", 2], [".search-wrapper", "bar", 1], [".thank-you-bar", "bar", 0.8],
            [".filter-btn", "pill", 0.6], [".btn-premium", "pill", 0.6], [".post-caption", "cap", 0.45],
            [".social-container .social-box", "box", 0.55], [".menu-btn", "round", 0.5], ["#bhReelCloseBtn", "round", 0.5],
            [".header-wrapper:not(.he-modal-brand-header) .custom-logo-placeholder", "box", 0.6]
        ];
        let cfg = { amount: 5, speed: 110, maxH: 16, play: true };
        let on = false, raf = 0, lastT = 0, t0 = 0, now = 0, W = 0, H = 0, dpr = 1;
        let pageLayer = null, fixLayer = null, cv = null, ctx = null, styleEl = null;
        let flakes = [], parts = [], fliers = [], visible = new Set(), all = new Map(), io = null, mo = null, ground = null;
        let scanAt = 0, measureAt = 0, measureUntil = 0, slow = 0, skip = false, lowQ = false, theme = "dark", windPh = 0;
        let obs = [], ro = null, hold = null, ptr = { x: 0, y: 0, vx: 0, vy: 0, t: 0 }, look = { x: 0, y: 0, on: false }, listeners = [], seedN = 1;
        const rnd = (a, b) => a + Math.random() * (b - a);
        const clamp = (v, a, b) => (v < a ? a : (v > b ? b : v));
        const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
        const vnoise = (x, seed) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return hash(i + seed * 57.3) * (1 - u) + hash(i + 1 + seed * 57.3) * u; };
        const reduced = () => { try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } };
        function readTheme() { const c = document.body.classList; theme = c.contains("light-mode") ? "light" : (c.contains("honey-mode") ? "honey" : "dark"); }
        const speedMul = () => cfg.speed / 100;   /* v3.3: cfg.speed is a percentage (110 = 10% faster than the v3.2 default) */
        const flakeTarget = () => { const base = (W * H) / 312000 * (10 + 10 * cfg.amount); return Math.round(clamp(base, 10, 150) * (lowQ ? 0.5 : 1)); };

        /* ---------- surfaces (top edges that catch snow) ---------- */
        function makeSurface(host, kind, mul) {
            const S = { host: host, kind: kind, mul: mul, fixed: false, px: 0, py: 0, w: 0, hh: 0, n: 0, h: null, den: null, e: null, tp: null,
                seed: (seedN++) * 1.37, cv: null, cx: null, ch: 0, strip: null, dirty: true, maxh: 0, items: [], last: 0, vis: false, clipEl: null, gapMax: 1e9, hidden: true };
            let p = host;
            while (p && p !== document.body) {
                const cs = getComputedStyle(p);
                if (cs.position === "fixed") S.fixed = true;
                if (!S.clipEl && p !== host && (cs.overflowX === "auto" || cs.overflowX === "scroll" || cs.overflowX === "hidden") && p.scrollWidth > p.clientWidth + 2) S.clipEl = p;
                p = p.parentElement;
            }
            return S;
        }
        function shapeSurface(S, w, hh) {
            const n = Math.max(2, Math.round(w / CW));
            const oldH = S.h, oldD = S.den, oldN = S.n;
            S.w = w; S.hh = hh; S.n = n; S.h = new Float32Array(n); S.den = new Float32Array(n).fill(KPACK); S.e = new Float32Array(n); S.tp = new Float32Array(n);
            if (oldH) for (let i = 0; i < n; i++) { const j = Math.min(oldN - 1, Math.round(i * oldN / n)); S.h[i] = oldH[j]; S.den[i] = oldD[j]; }
            let rad = 0;
            if (S.kind !== "ground") { rad = parseFloat(getComputedStyle(S.host).borderTopLeftRadius) || 0; rad = Math.min(rad, w / 2, hh / 2); }
            S.rad = rad;
            for (let i = 0; i < n; i++) {
                const x = i * CW + CW / 2, d = Math.min(x, w - x);
                let e = 0, t = 1;
                if (rad > 0.5 && d < rad) { const dx = rad - d; e = rad - Math.sqrt(Math.max(0, rad * rad - dx * dx)); t = clamp(1 - (e / rad) * 1.9, 0, 1); }
                else if (S.kind !== "ground") t = clamp(d / 5, 0.25, 1);
                S.e[i] = e; S.tp[i] = t;
            }
            S.below = UNDER + Math.min(rad * 0.55, 26);
            S.dirty = true;
        }
        function capAt(S, i) {
            const x = i * CW, tt = (now - t0) / 1000;
            const wv = 0.55 * vnoise(x / 58 + tt / 70, S.seed) + 0.3 * vnoise(x / 21 - tt / 110, S.seed + 9) + 0.15 * vnoise(x / 8, S.seed + 4);
            const m = Math.min(cfg.maxH * S.mul, S.gapMax, S.kind === "ground" ? 1e9 : Math.max(5, S.hh * 1.1 + 6) * (S.mul > 1.5 ? 3 : 1));
            return m * S.tp[i] * (0.3 + 0.9 * wv);
        }
        const growRate = () => (flakeTarget() / (W * H || 1)) * 40 * 10 * speedMul() * 1.08;   /* px of height per second (statistical, for off-screen catch-up); v3.2: build-up 8% faster at the same admin setting */
        function catchUp(S, dt) {
            if (dt <= 0.5) return;
            const g = growRate() * dt;
            for (let i = 0; i < S.n; i++) {
                const c = capAt(S, i); if (S.h[i] >= c) continue;
                const u = 0.45 + 1.1 * vnoise(i * CW / 23, S.seed + 31) * vnoise(i * CW / 5, S.seed + 77) * 2;
                S.h[i] = Math.min(c, S.h[i] + g * u);
            }
            S.dirty = true;
        }
        function sx(S) { return S.fixed ? S.px : S.px - window.scrollX; }
        function sy(S) { return S.fixed ? S.py : S.py - window.scrollY; }
        function ensureDom(S) {
            if (S.cv) return;
            const layer = S.fixed ? fixLayer : pageLayer;
            S.cv = document.createElement("canvas"); S.cv.className = "he-sn-band"; S.cx = S.cv.getContext("2d"); layer.appendChild(S.cv);
            S.strip = document.createElement("div"); S.strip.className = "he-sn-strip"; S.strip._S = S; layer.appendChild(S.strip);
            S.strip.addEventListener("pointerdown", onStripDown);
            S.ch = 0; S.dirty = true;
            for (const it of S.items) if (it.el) it.el.style.display = "";
        }
        function dropDom(S) {
            if (S.cv) { S.cv.remove(); S.strip.remove(); S.cv = S.cx = S.strip = null; }
            for (const it of S.items) if (it.el) it.el.style.display = "none";
        }
        function measure(S) {
            if (S.kind === "ground") {
                S.px = 0; S.py = H; if (S.w !== W) shapeSurface(S, W, 40); S.hidden = false; place(S); return;
            }
            const r = S.host.getBoundingClientRect();
            if (r.width < 8 || r.height < 4) { S.hidden = true; if (S.cv) { S.cv.style.display = "none"; S.strip.style.display = "none"; } for (const it of S.items) it.el.style.display = "none"; return; }
            S.hidden = false;
            const px = S.fixed ? r.left : r.left + window.scrollX, py = S.fixed ? r.top : r.top + window.scrollY;
            const radNow = Math.min(parseFloat(getComputedStyle(S.host).borderTopLeftRadius) || 0, r.width / 2, r.height / 2);
            if (Math.abs(r.width - S.w) > 1 || !S.h || Math.abs(radNow - (S.rad || 0)) > 1) shapeSurface(S, r.width, r.height);   /* v3.3: a late-applied UI style changing the corner radius reshapes the pile edge too */
            if (S.mul > 1.5) {   /* the Full Episode / BAAHUBALI 2D / Rock Song bar: may grow up to a little below the reels above it */
                const wrap = S.host.closest(".he-dual-switch-wrap") || S.host; let prev = wrap.previousElementSibling, gap = 60;
                while (prev && prev.getBoundingClientRect().height < 2) prev = prev.previousElementSibling;
                if (prev) gap = r.top - prev.getBoundingClientRect().bottom;
                S.gapMax = clamp(gap - 12, 8, 90);
            }
            let cl = 0, cr = 0;
            if (S.clipEl) { const c = S.clipEl.getBoundingClientRect(); cl = Math.max(0, c.left - (r.left - PADX)); cr = Math.max(0, (r.right + PADX) - c.right); }
            if (px !== S.px || py !== S.py || cl !== S.cl || cr !== S.cr) { S.px = px; S.py = py; S.cl = cl; S.cr = cr; place(S); }
        }
        function place(S) {
            if (!S.cv) return;
            const hc = S.ch, st = S.cv.style;
            st.display = ""; st.left = (S.px - PADX) + "px"; st.top = (S.py - (hc - S.below)) + "px";
            st.clipPath = (S.cl || S.cr) ? ("inset(-200px " + (S.cr || 0) + "px -10px " + (S.cl || 0) + "px)") : "";
            const ss = S.strip.style, sh = S.maxh > 1.5 && cfg.play && S.kind !== "ground" ? Math.ceil(S.maxh) + 5 : 0;
            if (sh) { ss.display = ""; ss.left = (S.px + (S.cl || 0)) + "px"; ss.width = Math.max(0, S.w - (S.cl || 0) - (S.cr || 0)) + "px"; ss.top = (S.py - sh + 2) + "px"; ss.height = (sh + Math.min(5, S.hh * 0.2)) + "px"; }
            else ss.display = "none";
            for (const it of S.items) placeItem(it);
        }
        function draw(S) {
            S.dirty = false;
            const n = S.n, h = S.h; let mx = 0;
            for (let pass = 0; pass < 2; pass++) {   /* loose snow cannot stand steeper than its angle of repose: it slumps sideways */
                for (let i = pass; i < n - 1; i += 1) {
                    const d = h[i] - h[i + 1], lim = 1.5;
                    if (d > lim) { const m = (d - lim) * 0.5; h[i] -= m; h[i + 1] += m * (S.tp[i + 1] > 0.1 ? 1 : 0); }
                    else if (d < -lim) { const m = (-d - lim) * 0.5; h[i + 1] -= m; h[i] += m * (S.tp[i] > 0.1 ? 1 : 0); }
                }
                for (let i = 1; i < n - 1; i++) { const av = (h[i - 1] + h[i + 1]) / 2; if (h[i] > av + 0.35) h[i] -= (h[i] - av - 0.35) * 0.5; }   /* crests are rounded, never pointed */
            }
            const hard = S.kind === "ground" ? cfg.maxH * 1.5 : Math.min(S.gapMax, Math.max(14, cfg.maxH * S.mul * 2));   /* nothing may stand higher than this: the extra slides sideways */
            let carry = 0;
            for (let i = 0; i < n; i++) { const lim = hard * (0.6 + 0.5 * vnoise(i * CW / 34, S.seed + 61)) * (S.tp[i] > 0.1 ? 1 : 0); h[i] += carry * 0.5; carry *= 0.5; if (h[i] > lim) { carry += (h[i] - lim) * 0.5; h[i] -= (h[i] - lim) * 0.5; } }
            carry = 0;
            for (let i = n - 1; i >= 0; i--) { const lim = hard * (0.6 + 0.5 * vnoise(i * CW / 34, S.seed + 61)) * (S.tp[i] > 0.1 ? 1 : 0); h[i] += carry * 0.5; carry *= 0.5; if (h[i] > lim) { carry += h[i] - lim; h[i] = lim; } }
            for (let i = 0; i < n; i++) if (h[i] > mx) mx = h[i];
            S.maxh = mx;
            const need = Math.ceil(mx) + S.below + 4;
            const k = Math.min(dpr, 2);
            /* v3.4: the bitmap must be remade when the draw scale changes too (slow phone drops to
               lowQ, dpr 1.5 -> 1): drawing at the new scale into the old bitmap shrank the band to
               2/3 and lifted its bottom off the element's top edge — the floating snow. */
            if (need > S.ch || need < S.ch - 14 || !S.cv.width || S.k !== k || S.cw !== S.w) {
                S.ch = need + 6; S.k = k; S.cw = S.w; S.cv.width = Math.ceil((S.w + PADX * 2) * k); S.cv.height = Math.ceil(S.ch * k);
                S.cv.style.width = (S.w + PADX * 2) + "px"; S.cv.style.height = S.ch + "px";
            }
            const c = S.cx; c.setTransform(k, 0, 0, k, 0, 0); c.clearRect(0, 0, S.w + PADX * 2, S.ch);
            const by = S.ch - S.below;
            if (mx > 0.12) {   /* v3.2: even the first thin film is drawn, so a landed flake is seen merging into it */
                const g = c.createLinearGradient(0, by - Math.max(8, mx), 0, by + 3); g.addColorStop(0, "#ffffff"); g.addColorStop(0.55, "#ffffff"); g.addColorStop(1, theme === "dark" ? "#d3e0f3" : "#b4c8e4"); c.fillStyle = g;
                c.strokeStyle = theme === "dark" ? "rgba(255,255,255,0)" : "rgba(92,120,168,0.85)"; c.lineWidth = 1.2;
                let i = 0;
                while (i < n) {
                    while (i < n && h[i] <= 0.12) i++;
                    if (i >= n) break;
                    let j = i, smx = 0; while (j < n && h[j] > 0.12) { if (h[j] > smx) smx = h[j]; j++; }
                    const X = (q) => PADX + q * CW + CW / 2, Y = (q) => by + S.e[q] - h[q];
                    c.beginPath();
                    const x0 = X(i) - Math.min(3, 1 + h[i] * 0.5), x1 = X(j - 1) + Math.min(3, 1 + h[j - 1] * 0.5);
                    c.moveTo(x0, by + S.e[i] + 0.5);
                    c.quadraticCurveTo(x0, Y(i), X(i), Y(i));
                    for (let q = i; q < j - 1; q++) c.quadraticCurveTo(X(q), Y(q), (X(q) + X(q + 1)) / 2, (Y(q) + Y(q + 1)) / 2);
                    c.quadraticCurveTo(X(j - 1), Y(j - 1), x1, Y(j - 1) + Math.min(2, h[j - 1]));
                    c.quadraticCurveTo(x1 + 0.5, by + S.e[j - 1], x1, by + S.e[j - 1] + 0.5);
                    if (theme !== "dark" && smx > 0.9) c.stroke();   /* no heavy outline around a still-thin film */
                    for (let q = j - 1; q >= i; q--) { const u = Math.min(UNDER, 0.8 + h[q] * 0.28) * (0.6 + 0.4 * vnoise(q / 9, S.seed + 2)); c.lineTo(X(q), by + S.e[q] + u); }   /* v3.3: even the thinnest film overlaps the edge a little, so it visibly rests on it */
                    c.closePath(); c.fill();
                    i = j;
                }
            }
            place(S);
        }
        function deposit(S, lx, area, den, wide) {   /* one landed flake / crumb adds a small soft heap */
            const tt = (now - t0) / 1000, heavy = 0.35 + 1.5 * vnoise(lx / 38 + tt / 80, S.seed + 50);   /* heavier spots wander along the surface over time */
            /* v3.2: on a still-bare or very thin surface the same snow is gathered into a narrower, taller speck
               (about the same volume), so the very first flakes visibly land and stay instead of vanishing over
               an invisible film. The effect fades out as the layer grows past ~2px; later build-up is unchanged. */
            const thin = clamp(1 - S.h[clamp(Math.floor(lx / CW), 0, S.n - 1)] / 2.2, 0, 1);
            const wpx = (wide || 4) * rnd(2.2, 4.2) * (1 - 0.45 * thin);
            const hc = Math.min(area * heavy / wpx, 1.6 + 4 * (1 - thin) * (1 - thin));   /* one big first flake still cannot spike */
            const i0 = Math.max(0, Math.floor((lx - wpx) / CW)), i1 = Math.min(S.n - 1, Math.ceil((lx + wpx) / CW)); let grew = false;
            for (let q = i0; q <= i1; q++) {
                const d = (q * CW + CW / 2 - lx) / wpx; if (d <= -1 || d >= 1) continue;
                const c = capAt(S, q); if (S.h[q] >= c) continue;
                const k = Math.cos(Math.PI * d / 2);
                S.h[q] = Math.min(c, S.h[q] + hc * k * k); grew = true;
            }
            if (grew) S.dirty = true;
            return grew;
        }
        function addMound(S, lx, vol, spread, den) {    /* loose snow: may stand above the normal cap */
            const area = vol / den, Hm = Math.sqrt(area / spread), Wm = Hm * spread;
            const steps = 9; let k = 0;
            const tick = () => {
                if (!on) return; k++;
                for (let i = 0; i < S.n; i++) {
                    const d = Math.abs(i * CW + CW / 2 - lx); if (d >= Wm) continue;
                    const c = Math.cos(Math.PI * d / (2 * Wm)), add = Hm * c * c / steps * S.tp[i];
                    S.den[i] = (S.h[i] * S.den[i] + add * den) / (S.h[i] + add || 1); S.h[i] += add;
                }
                S.dirty = true; if (k < steps) setTimeout(tick, 26);
            };
            tick();
        }

        /* ---------- air: flakes + loose crumbs / powder ---------- */
        function newFlake(top) {
            const z = Math.random(), s = 0.7 + z * z * 2.3 + (Math.random() < 0.06 ? 1 : 0);
            return { x: rnd(-20, W + 20), y: top ? rnd(-30, -4) : rnd(-10, H), s: s, vy: 16 + s * 9 + rnd(0, 10), vx: rnd(-9, 16), a: clamp(0.28 + z * 0.75, 0.3, 1), ph: rnd(0, 6.28), land: 0 };
        }
        function crumbs(x, y, count, power, color, up) {
            if (parts.length > 260) count = Math.min(count, 6);
            for (let i = 0; i < count; i++) {
                const a = up ? rnd(-Math.PI * 0.95, -Math.PI * 0.05) : rnd(0, Math.PI * 2), v = rnd(0.25, 1) * power;
                parts.push({ x: x + rnd(-4, 4), y: y + rnd(-3, 2), vx: Math.cos(a) * v, vy: Math.sin(a) * v - (up ? power * 0.35 : 0), s: rnd(0.8, color ? 3.2 : 2.8), life: rnd(0.45, 0.95), t: 0, c: color || null, g: 900 });
            }
        }
        function landFlake(f) {
            for (const S of visible) {
                if (S.hidden || !S.h) continue;
                const lx = f.x - sx(S); if (lx < 0 || lx > S.w) continue;
                const i = clamp(Math.floor(lx / CW), 0, S.n - 1), top = sy(S) + S.e[i] - S.h[i];
                if (f.y >= top && f.py < top + 3) {
                    if (S.cl && lx < S.cl) continue; if (S.cr && lx > S.w - S.cr) continue;
                    if (S.tp[i] < 0.12) { f.vx += (lx < S.w / 2 ? -1 : 1) * rnd(14, 26); f.vy *= 0.7; return false; }   /* slides off a steep rounded corner and keeps falling */
                    f.y = top; f.land = 0.001; f.S = S; f.lx = lx;
                    deposit(S, lx, f.s * f.s * 3 * speedMul() * 1.08, KPACK, 4 + f.s);   /* v3.2: build-up 8% faster at the same admin setting */
                    return true;
                }
            }
            return false;
        }
        function stepAir(dt) {
            const want = reduced() ? 0 : flakeTarget();
            while (flakes.length < want) flakes.push(newFlake(flakes.length > want * 0.5 || (now - t0) > 4000));
            if (flakes.length > want + 4) flakes.length = want;
            windPh += dt * 0.11; const wind = Math.sin(windPh) * 7 + Math.sin(windPh * 2.7 + 1) * 4;
            for (let k = 0; k < flakes.length; k++) {
                const f = flakes[k];
                if (f.land) { f.land += dt; if (f.S && !f.S.hidden) { f.x = sx(f.S) + f.lx; f.y = sy(f.S) + f.S.e[clamp(Math.floor(f.lx / CW), 0, f.S.n - 1)] - f.S.h[clamp(Math.floor(f.lx / CW), 0, f.S.n - 1)] + f.s * (0.3 + 0.9 * Math.min(1, f.land / 0.75)); } if (f.land > 0.75) flakes[k] = newFlake(true); continue; }   /* v3.2: a landed flake settles down into the layer instead of fading away above it */
                f.py = f.y; f.y += f.vy * dt; f.x += (f.vx + wind * (0.4 + f.s * 0.15)) * dt;
                if (f.x < -24) f.x = W + 20; else if (f.x > W + 24) f.x = -20;
                if (f.y > -2 && landFlake(f)) continue;
                if (f.y > H + 6) flakes[k] = newFlake(true);
            }
            for (let k = parts.length - 1; k >= 0; k--) {
                const p = parts[k]; p.t += dt;
                if (p.o) { const o = p.o; o.a += o.w * dt; p.py = p.y; p.x = o.cx + Math.cos(o.a) * o.r; p.y = o.cy + Math.sin(o.a) * o.r; if (p.t >= o.t) { const v = o.w * o.r * rnd(1.25, 1.9); p.vx = -Math.sin(o.a) * v + Math.cos(o.a) * 26; p.vy = Math.cos(o.a) * v + Math.sin(o.a) * 26; p.o = null; } continue; }
                p.vy += p.g * dt; p.vx *= (1 - 1.6 * dt); p.py = p.y; p.x += p.vx * dt; p.y += p.vy * dt;
                let dead = p.t > p.life + 0.9 || p.y > H + 10;
                if (!dead && p.vy > 0 && p.t > 0.08 && !p.c) {
                    for (const S of visible) {
                        if (S.hidden || !S.h || S === p.ns) continue; const lx = p.x - sx(S); if (lx < 0 || lx > S.w) continue;
                        const i = clamp(Math.floor(lx / CW), 0, S.n - 1), top = sy(S) + S.e[i] - S.h[i];
                        if (p.y >= top && p.py < top + 4 && S.tp[i] > 0.12) { deposit(S, lx, p.s * p.s * 0.8, KPACK, 1); dead = true; break; }
                    }
                }
                if (dead) { parts[k] = parts[parts.length - 1]; parts.pop(); }
            }
        }
        function drawAir() {
            ctx.clearRect(0, 0, W, H);
            const lightBg = theme !== "dark";
            for (let k = 0; k < flakes.length; k++) {
                const f = flakes[k], a = f.land ? f.a * clamp(1 - Math.max(0, f.land - 0.2) / 0.55, 0, 1) : f.a;   /* stays visible while it settles, then merges */
                if (lightBg) { ctx.globalAlpha = a * 0.55; ctx.fillStyle = theme === "light" ? "#7f9cc4" : "#b89a72"; ctx.beginPath(); ctx.arc(f.x, f.y, f.s + 0.7, 0, 6.2832); ctx.fill(); }
                ctx.globalAlpha = lightBg ? Math.min(1, a + 0.25) : a; ctx.fillStyle = "#ffffff";
                if (f.s < 1.3) ctx.fillRect(f.x - f.s, f.y - f.s, f.s * 2, f.s * 2); else { ctx.beginPath(); ctx.arc(f.x, f.y, f.s, 0, 6.2832); ctx.fill(); }
            }
            for (let k = 0; k < parts.length; k++) {
                const p = parts[k], a = clamp(1 - (p.t - p.life * 0.5) / (p.life * 0.5 + 0.9), 0, 1);
                if (lightBg && !p.c) { ctx.globalAlpha = a * 0.5; ctx.fillStyle = theme === "light" ? "#7f9cc4" : "#b89a72"; ctx.beginPath(); ctx.arc(p.x, p.y, p.s + 0.7, 0, 6.2832); ctx.fill(); }
                ctx.globalAlpha = a; ctx.fillStyle = p.c || "#ffffff"; ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, 6.2832); ctx.fill();
            }
            ctx.globalAlpha = 1;
        }

        /* ---------- lumps, balls, snowmen ---------- */
        function blobPath(R, seed, rough, rot, flat) {
            const N = 18, pts = [];
            for (let k = 0; k < N; k++) {
                const a = k / N * 6.2832, q = ((k + rot * N / 6.2832) % N + N) % N, q0 = Math.floor(q), fr = q - q0;
                const nz = hash(q0 % N + seed * 13.7) * (1 - fr) + hash((q0 + 1) % N + seed * 13.7) * fr;
                const r = R * (1 + rough * (nz - 0.5) * 2); let x = Math.cos(a) * r, y = Math.sin(a) * r;
                if (flat && y > R * 0.84) y = R * 0.84 + (y - R * 0.84) * 0.15;
                pts.push([x, y]);
            }
            let d = "M" + ((pts[0][0] + pts[N - 1][0]) / 2).toFixed(1) + " " + ((pts[0][1] + pts[N - 1][1]) / 2).toFixed(1);
            for (let k = 0; k < N; k++) { const p = pts[k], nx = pts[(k + 1) % N]; d += "Q" + p[0].toFixed(1) + " " + p[1].toFixed(1) + " " + ((p[0] + nx[0]) / 2).toFixed(1) + " " + ((p[1] + nx[1]) / 2).toFixed(1); }
            return d + "Z";
        }
        const GRAD = '<defs><radialGradient id="heSnG" cx="0.36" cy="0.28" r="0.85"><stop offset="0" stop-color="#ffffff"/><stop offset="0.55" stop-color="#f3f7fd"/><stop offset="1" stop-color="#b9cbe6"/></radialGradient></defs>';
        const roughFor = (R) => clamp(0.3 - R * 0.016, 0.05, 0.26);
        function geom(it) {   /* stack exactly in the order and sizes the visitor made */
            const b = it.balls; let cy = 0, top = 0, wmax = 0; it.cy = [];
            for (let j = 0; j < b.length; j++) { cy = j === 0 ? -b[0].r * 0.86 : cy - (b[j - 1].r + b[j].r) * 0.74; it.cy.push(cy); top = cy - b[j].r; wmax = Math.max(wmax, b[j].r); }
            it.top = -top; it.half = wmax;
        }
        function renderItem(it, anim) {
            geom(it);
            const b = it.balls, n = b.length, pad = n > 1 ? Math.max(8, it.half * 0.9) + 4 : 3, hw = it.half + pad, hgt = it.top + 4;
            let s = '<svg xmlns="http://www.w3.org/2000/svg" width="' + (hw * 2).toFixed(1) + '" height="' + (hgt + 3).toFixed(1) + '" viewBox="' + (-hw).toFixed(1) + " " + (-hgt).toFixed(1) + " " + (hw * 2).toFixed(1) + " " + (hgt + 3).toFixed(1) + '" style="display:block;overflow:visible">' + GRAD;
            const fade = (cls, ms) => ' class="he-sn-f ' + cls + '" style="' + (anim ? "animation-delay:" + ms + "ms" : "animation:none;opacity:1") + '"';
            const lag = n === 3 ? 300 : 110;
            if (n > 1) {
                const a = n === 2 ? 0 : 1, r = b[a].r, y = it.cy[a] - r * 0.12, L = clamp(r * 0.95, 6, 24), sw = clamp(r * 0.1, 1, 2.4).toFixed(1);
                s += "<g" + fade("he-sn-arms", lag + 70) + ' fill="none" stroke="#6f5646" stroke-width="' + sw + '" stroke-linecap="round">';
                for (const d of [-1, 1]) { const x0 = d * r * 0.82, x1 = x0 + d * L, y1 = y - L * 0.62; s += '<path d="M' + x0.toFixed(1) + " " + y.toFixed(1) + "L" + x1.toFixed(1) + " " + y1.toFixed(1) + "M" + (x0 + d * L * 0.62).toFixed(1) + " " + (y - L * 0.385).toFixed(1) + "l" + (d * L * 0.1).toFixed(1) + " " + (-L * 0.34).toFixed(1) + "M" + (x0 + d * L * 0.7).toFixed(1) + " " + (y - L * 0.43).toFixed(1) + "l" + (d * L * 0.32).toFixed(1) + " " + (L * 0.02).toFixed(1) + '"/>'; }
                s += "</g>";
            }
            for (let j = 0; j < n; j++) s += '<path class="he-sn-ball" transform="translate(0 ' + it.cy[j].toFixed(1) + ')" d="' + blobPath(b[j].r, b[j].seed, n > 1 ? 0.035 : roughFor(b[j].r) * 0.5, 0, j === 0) + '"/>';
            if (n === 3) {   /* the scarf always comes with the third ball and always sits on the neck, whatever the ball sizes */
                const rt = b[2].r, rm = b[1].r, ny = (it.cy[2] + rt * 0.80 + it.cy[1] - rm * 0.80) / 2, nw = Math.min(rt, rm) * 0.9, sh = Math.max(3, Math.min(rt, rm) * 0.46);
                s += "<g" + fade("he-sn-scarf", lag + 170) + ">" +
                    '<path fill="#e2553a" d="M' + (-nw).toFixed(1) + " " + (ny - sh / 2).toFixed(1) + "Q0 " + (ny - sh / 2 + sh * 0.55).toFixed(1) + " " + nw.toFixed(1) + " " + (ny - sh / 2).toFixed(1) + "L" + nw.toFixed(1) + " " + (ny + sh / 2).toFixed(1) + "Q0 " + (ny + sh / 2 + sh * 0.6).toFixed(1) + " " + (-nw).toFixed(1) + " " + (ny + sh / 2).toFixed(1) + 'Z"/>' +
                    '<path fill="#c9432b" d="M' + (nw * 0.34).toFixed(1) + " " + (ny + sh * 0.3).toFixed(1) + "l" + (sh * 0.95).toFixed(1) + " " + (sh * 0.1).toFixed(1) + "l" + (sh * 0.12).toFixed(1) + " " + (sh * 2.1).toFixed(1) + "l" + (-sh * 1.0).toFixed(1) + " " + (sh * 0.1).toFixed(1) + 'Z"/></g>';
            }
            if (n > 1) {
                const r = b[n - 1].r, y = it.cy[n - 1], er = Math.max(0.9, r * 0.095).toFixed(1);
                s += "<g" + fade("he-sn-eyes", lag) + ' fill="#24242a"><circle cx="0" cy="0" r="' + er + '"/><circle cx="0" cy="0" r="' + er + '"/></g>';
                s += "<path" + fade("he-sn-nose", lag + 35) + ' fill="#f08a2e" d="M0 0"/>';   /* eyes and carrot nose are placed by poseFace(): they look at the pointer */
            }
            it.el.innerHTML = s + "</svg>"; it.hw = hw; it.hgt = hgt;
            if (n > 1) { const g = it.el.querySelector(".he-sn-eyes"); it.eL = g.firstChild; it.eR = g.lastChild; it.nz = it.el.querySelector(".he-sn-nose"); if (it.gx === undefined) { it.gx = 0.6; it.gy = 0.08; } poseFace(it); } else { it.eL = it.eR = it.nz = null; }
        }
        /* ---------- gaze: every snowman looks at the pointer (last touch on phones), each from its own place ---------- */
        function poseFace(it) {
            const n = it.balls.length, r = it.balls[n - 1].r, y = it.cy[n - 1], gx = it.gx, gy = it.gy, sq = 1 - 0.22 * Math.abs(gx);
            const ex = gx * r * 0.26, ey = y - r * 0.2 + gy * r * 0.2, bx = gx * r * 0.24, by = y + r * 0.1 + gy * r * 0.2, br = r * 0.12, m = Math.hypot(gx, gy) || 1e-6;
            const tx = bx + gx * r * 0.62, ty = by + gy * r * 0.62, px = -gy / m * br, py = gx / m * br, f = (v) => v.toFixed(2);
            it.eL.setAttribute("cx", f(ex - r * 0.32 * sq)); it.eL.setAttribute("cy", f(ey)); it.eR.setAttribute("cx", f(ex + r * 0.32 * sq)); it.eR.setAttribute("cy", f(ey));
            it.nz.setAttribute("d", "M" + f(bx - br) + " " + f(by) + "a" + f(br) + " " + f(br) + " 0 1 0 " + f(br * 2) + " 0a" + f(br) + " " + f(br) + " 0 1 0 " + f(-br * 2) + " 0ZM" + f(bx + px) + " " + f(by + py) + "L" + f(tx) + " " + f(ty) + "L" + f(bx - px) + " " + f(by - py) + "Z");
            it.pgx = gx; it.pgy = gy;
        }
        function gazeOne(it, hx, hy, k) {
            if (!it.nz || !look.on) return;
            const n = it.balls.length, r = it.balls[n - 1].r, dx = look.x - hx, dy = look.y - (hy + it.cy[n - 1]), d = Math.hypot(dx, dy), m = d / (d + r * 2.2), q = d > 0.01 ? m / d : 0;
            it.gx += (dx * q - it.gx) * k; it.gy += (clamp(dy * q, -0.75, 0.75) - it.gy) * k;
            if (Math.abs(it.gx - it.pgx) > 0.004 || Math.abs(it.gy - it.pgy) > 0.004) poseFace(it);
        }
        function stepGaze(dt) {
            if (!look.on) return; const k = 1 - Math.exp(-dt * 13);
            for (const S of visible) { if (!S.items.length || S.hidden) continue; for (const it of S.items) if (it.nz) { const p = viewXY(it); gazeOne(it, p[0], p[1], k); } }
            if (hold && hold.it) gazeOne(hold.it, hold.it.x, hold.it.y, k);
            for (let j = 0; j < fliers.length; j++) gazeOne(fliers[j].it, fliers[j].it.x, fliers[j].it.y, k);
        }
        function makeItem(balls) {
            const it = { balls: balls, el: document.createElement("div"), S: null, lx: 0, x: 0, y: 0 };
            it.el.className = "he-sn-item"; it.el._it = it; it.el.addEventListener("pointerdown", onItemDown);
            renderItem(it, false); return it;
        }
        function placeItem(it) {
            const S = it.S; if (!S || !it.el) return;
            if (it.el.parentNode !== (S.fixed ? fixLayer : pageLayer)) (S.fixed ? fixLayer : pageLayer).insertBefore(it.el, (S.fixed ? fixLayer : pageLayer).firstChild);
            const i = clamp(Math.floor(it.lx / CW), 0, S.n - 1);
            it.el.style.display = (S.hidden || !S.vis) ? "none" : "";
            it.el.style.transform = "translate(" + (S.px + it.lx - it.hw).toFixed(1) + "px," + (S.py + S.e[i] - it.hgt + 1).toFixed(1) + "px)";
        }
        function rest(it, S, lx) {
            it.S = S; it.lx = clamp(lx, Math.min(4, S.w / 2), Math.max(S.w - 4, S.w / 2)); it.el.classList.remove("he-sn-air"); it.el.style.pointerEvents = cfg.play ? "" : "none";
            if (S.items.indexOf(it) < 0) S.items.push(it);
            const fp = it.balls[0].r * 0.8, i0 = Math.max(0, Math.floor((it.lx - fp) / CW)), i1 = Math.min(S.n - 1, Math.ceil((it.lx + fp) / CW)); let moved = 0;   /* it presses down into the snow: what was under it is pushed to both sides */
            for (let i = i0; i <= i1; i++) { const keep = Math.min(S.h[i], 1.5); moved += S.h[i] - keep; S.h[i] = keep; }
            for (let k = 1; k <= 7; k++) { if (i0 - k >= 0) S.h[i0 - k] += moved / 14; if (i1 + k < S.n) S.h[i1 + k] += moved / 14; }
            S.dirty = true; placeItem(it);
        }
        function unrest(it) { if (it.S) { const k = it.S.items.indexOf(it); if (k >= 0) it.S.items.splice(k, 1); it.S = null; } }
        const volOf = (it) => it.balls.reduce((a, b) => a + Math.PI * b.r * b.r, 0);
        function viewXY(it) { const S = it.S, i = clamp(Math.floor(it.lx / CW), 0, S.n - 1); return [sx(S) + it.lx, sy(S) + S.e[i]]; }
        function breakInto(it, S, lx, vx, kind) {   /* kind: "mound" (collapse) or "powder" (shatter) */
            const n = it.balls.length, vol = volOf(it), bx = it.S ? viewXY(it) : [it.x, it.y];
            const el = it.el; unrest(it);
            el.style.pointerEvents = "none"; el.classList.add("he-sn-fall");
            el.style.setProperty("--tilt", (vx >= 0 ? 1 : -1) * (kind === "mound" ? 28 : 12) + "deg");
            setTimeout(() => el.remove(), 260);
            for (let j = 0; j < n; j++) crumbs(bx[0], bx[1] + (it.cy ? it.cy[j] : -it.balls[j].r), kind === "powder" ? 12 + Math.round(it.balls[j].r * 0.9) : 4 + Math.round(it.balls[j].r * 0.3), kind === "powder" ? 230 : 140, null, true);
            if (n === 3) crumbs(bx[0], bx[1] + it.cy[2] + it.balls[2].r, 5, 150, "#e2553a", true);
            if (n > 1) crumbs(bx[0], bx[1] + it.cy[n - 1], 2, 120, "#f08a2e", true);
            if (S) addMound(S, lx, vol, kind === "powder" ? 3.4 : 2.0, kind === "powder" ? 1.8 : 1.1);
        }
        function stackOnto(ball, target) {
            const S = target.S, lx = target.lx;
            if (ball.balls.length > 1 || target.balls.length >= 3) {   /* snowman on snowman, or a 4th lump: everything comes down */
                const kind = ball.balls.length > 1 ? "powder" : "mound";
                ball.x = viewXY(target)[0]; ball.y = viewXY(target)[1] - target.top; geom(ball);
                breakInto(target, S, lx, 1, kind); breakInto(ball, S, lx + rnd(-4, 4), -1, kind); return;
            }
            target.balls.push(ball.balls[0]); ball.el.remove();
            renderItem(target, true); placeItem(target);
            target.el.classList.remove("he-sn-join"); void target.el.offsetWidth; target.el.classList.add("he-sn-join");
        }

        /* ---------- hands: scoop, carry, throw ---------- */
        function setHolding(v) { document.documentElement.classList.toggle("he-snow-holding", !!v); }
        function trackPtr(e) { const t = performance.now(), dt = Math.max(1, t - ptr.t); if (dt < 400) { ptr.vx = ptr.vx * 0.5 + ((e.clientX - ptr.x) / dt * 1000) * 0.5; ptr.vy = ptr.vy * 0.5 + ((e.clientY - ptr.y) / dt * 1000) * 0.5; } else { ptr.vx = ptr.vy = 0; } ptr.x = e.clientX; ptr.y = e.clientY; ptr.t = t; }
        function itemAt(S, x, y) {
            for (const it of S.items) { const p = viewXY(it); if (Math.abs(x - p[0]) < it.half + 3 && y < p[1] + 3 && y > p[1] - it.top - 3) return it; }
            return null;
        }
        function onStripDown(e) {
            if (hold || !cfg.play || (e.pointerType === "mouse" && e.button !== 0)) return;
            const S = e.currentTarget._S, it = itemAt(S, e.clientX, e.clientY);
            if (it) { beginCarry(it, e, e.currentTarget); return; }
            trackPtr(e); ptr.vx = ptr.vy = 0;
            hold = { mode: "pre", S: S, el: e.currentTarget, id: e.pointerId, x0: e.clientX, y0: e.clientY, lastLx: e.clientX - sx(S), vol: 0, seed: Math.random() * 99, roll: 0, lump: null, dir: 0 };
            bindHold(e);
        }
        function onItemDown(e) {
            if (hold || !cfg.play || (e.pointerType === "mouse" && e.button !== 0)) return;
            beginCarry(e.currentTarget._it, e, e.currentTarget);
        }
        function bindHold(e) {
            const el = hold.el;
            try { el.setPointerCapture(e.pointerId); } catch (err) {}
            el.addEventListener("pointermove", onHoldMove); el.addEventListener("pointerup", onHoldUp); el.addEventListener("pointercancel", onHoldUp);
            e.stopPropagation();
        }
        function unbindHold() {
            const el = hold.el; el.removeEventListener("pointermove", onHoldMove); el.removeEventListener("pointerup", onHoldUp); el.removeEventListener("pointercancel", onHoldUp);
            try { el.releasePointerCapture(hold.id); } catch (err) {}
        }
        function beginCarry(it, e, el) {
            trackPtr(e); ptr.vx = ptr.vy = 0;
            const p = viewXY(it); unrest(it);
            it.x = p[0]; it.y = p[1]; it.el.classList.add("he-sn-air"); fixLayer.appendChild(it.el);
            hold = { mode: "carry", it: it, el: el, id: e.pointerId, offY: clamp(p[1] - e.clientY, 0, it.top), offX: p[0] - e.clientX, moved: false };
            setHolding(true); bindHold(e); e.preventDefault(); airPlace(it);
        }
        function airPlace(it) { it.el.style.display = ""; it.el.style.transform = "translate(" + (it.x - it.hw).toFixed(1) + "px," + (it.y - it.hgt + 1).toFixed(1) + "px)"; }
        function lumpR() { return Math.sqrt(hold.vol / Math.PI); }
        function drawLump() {
            const R = lumpR(); if (R < 1.6) { if (hold.lump) hold.lump.style.display = "none"; return; }
            if (!hold.lump) { hold.lump = document.createElement("div"); hold.lump.className = "he-sn-item he-sn-lump"; hold.lump.style.pointerEvents = "none"; (hold.S.fixed ? fixLayer : pageLayer).insertBefore(hold.lump, (hold.S.fixed ? fixLayer : pageLayer).firstChild); }
            const S = hold.S, lx = clamp(hold.lastLx + hold.dir * R * 0.35, 0, S.w), i = clamp(Math.floor(lx / CW), 0, S.n - 1), d = R * 1.4 + 3;
            hold.lump.style.display = "";
            hold.lump.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="' + (d * 2).toFixed(1) + '" height="' + (d * 2).toFixed(1) + '" viewBox="' + (-d).toFixed(1) + " " + (-d).toFixed(1) + " " + (d * 2).toFixed(1) + " " + (d * 2).toFixed(1) + '" style="display:block;overflow:visible">' + GRAD + '<path class="he-sn-ball" d="' + blobPath(R, hold.seed, roughFor(R), hold.roll, true) + '"/></svg>';
            hold.lump.style.transform = "translate(" + (S.px + lx - d).toFixed(1) + "px," + (S.py + S.e[i] - R * 0.86 - d + 0.5).toFixed(1) + "px)";
            hold.lumpLx = lx;
        }
        function sweep(S, a, b) {
            const dir = b >= a ? 1 : -1, i0 = clamp(Math.floor(Math.min(a, b) / CW) - 1, 0, S.n - 1), i1 = clamp(Math.floor(Math.max(a, b) / CW) + 1, 0, S.n - 1);
            let got = 0;
            for (let i = i0; i <= i1; i++) {
                const keep = Math.min(S.h[i], 0.5 + 0.5 * hash(i + S.seed)), take = S.h[i] - keep;
                if (take > 0) { got += take * CW * S.den[i]; S.h[i] = keep; S.den[i] = KPACK; }
            }
            const lead = dir > 0 ? i1 : i0, L = 8;   /* rounded shoulder where the untouched snow meets the hand */
            for (let k = 1; k <= L; k++) {
                const i = lead + dir * k; if (i < 0 || i >= S.n) break;
                const lim = Math.max(1.5, S.maxh) * Math.sqrt(1 - Math.pow(1 - k / (L + 1), 2));
                if (S.h[i] > lim) { got += (S.h[i] - lim) * CW * S.den[i]; S.h[i] = lim; }
            }
            if (got > 0) { S.dirty = true; if (Math.random() < 0.3) crumbs(sx(S) + (dir > 0 ? a : b) - dir * 4, sy(S) - 2, 1, 70, null, true); }
            return got;
        }
        function liftLump(e) {
            const R = lumpR(), S = hold.S; unbindHoldLump();
            if (R < 3) { if (hold.vol > 0) deposit(S, hold.lastLx, hold.vol / KPACK * 0.5, KPACK, 2); return false; }
            const it = makeItem([{ r: R, seed: hold.seed }]);
            it.x = sx(S) + (hold.lumpLx || hold.lastLx); it.y = sy(S); it.el.classList.add("he-sn-air"); fixLayer.appendChild(it.el);
            hold.mode = "carry"; hold.it = it; hold.offX = 0; hold.offY = R; hold.moved = true; airPlace(it); return true;
        }
        function unbindHoldLump() { if (hold.lump) { hold.lump.remove(); hold.lump = null; } }
        function onHoldMove(e) {
            if (!hold || e.pointerId !== hold.id) return;
            trackPtr(e);
            if (hold.mode === "pre") {
                if (Math.abs(e.clientX - hold.x0) < 4 && Math.abs(e.clientY - hold.y0) < 6) return;
                hold.mode = "scoop"; setHolding(true);
            }
            if (hold.mode === "scoop") {
                const S = hold.S, lx = e.clientX - sx(S), line = sy(S), R = lumpR();
                const a = hold.lastLx, b = clamp(lx, 0, S.w);
                if (Math.abs(b - a) >= 1) { hold.dir = b > a ? 1 : -1; hold.vol += sweep(S, a, b); hold.roll += (b - a) / Math.max(4, R); hold.lastLx = b; }
                drawLump();
                if (e.clientY < line - (R * 1.5 + 14) || e.clientY > line + R + 34 || lx < -R - 10 || lx > S.w + R + 10) liftLump(e);
                e.preventDefault(); return;
            }
            hold.moved = true; e.preventDefault();
        }
        function onHoldUp(e) {
            if (!hold || e.pointerId !== hold.id) return;
            const h = hold; unbindHold(); hold = null; setHolding(false);
            if (h.mode === "pre") {   /* a plain tap on snow: pass it to whatever is underneath */
                if (e.type === "pointerup") { const st = h.el.style, old = st.pointerEvents; st.pointerEvents = "none"; const under = document.elementFromPoint(e.clientX, e.clientY); st.pointerEvents = old; if (under && under !== document.body && under !== document.documentElement) { try { if (under.focus && /^(INPUT|TEXTAREA|SELECT)$/.test(under.tagName)) under.focus(); under.click(); } catch (err) {} } }
                return;
            }
            if (h.mode === "scoop") {   /* let go while still in the snow: it stays where it is as an uneven heap */
                const R = Math.sqrt(h.vol / Math.PI); if (h.lump) h.lump.remove();
                if (h.vol > 0) { const S = h.S, lx = h.lumpLx || h.lastLx, Wm = Math.max(3, R * 1.2), Hm = R * 1.45, den = h.vol / (Hm * Wm || 1);
                    for (let i = 0; i < S.n; i++) { const d = (i * CW + CW / 2 - lx) / Wm; if (Math.abs(d) >= 1) continue; const add = Hm * Math.pow(Math.cos(Math.PI * d / 2), 1.3) * (0.82 + 0.36 * hash(i * 0.5 + h.seed)); S.den[i] = (S.h[i] * S.den[i] + add * den) / (S.h[i] + add); S.h[i] += add; }
                    S.dirty = true; }
                return;
            }
            release(h.it, e.type === "pointercancel");
        }
        function release(it, cancelled) {
            const vx = cancelled ? 0 : clamp(ptr.vx, -1500, 1500), vy = cancelled ? 0 : clamp(ptr.vy, -1050, 1500), sp = Math.hypot(vx, vy);
            if (performance.now() - ptr.t > 90 || sp < 160) {
                const tg = targetUnder(it, 12); if (tg) { stackOnto(it, tg); return; }
                const land = surfaceUnder(it.x, it.y, 16, 14); if (land) { settle(it, land.S, land.lx, 0); return; }
                fliers.push({ it: it, vx: 0, vy: 0 }); return;
            }
            fliers.push({ it: it, vx: vx, vy: vy });
        }
        function targetUnder(it, tol) {
            for (const S of visible) for (const o of S.items) { if (o === it || S.hidden) continue; const p = viewXY(o); if (Math.abs(it.x - p[0]) < (o.half + it.half) * 0.75 && it.y > p[1] - o.top - tol && it.y < p[1] - o.top + Math.min(o.top, it.balls[0].r * 1.6 + tol)) return o; }
            return null;
        }
        function surfaceUnder(x, y, up, down) {
            let best = null;
            for (const S of visible) { if (S.hidden || !S.h) continue; const lx = x - sx(S); if (lx < 0 || lx > S.w) continue; const i = clamp(Math.floor(lx / CW), 0, S.n - 1), line = sy(S) + S.e[i]; if (S.tp[i] < 0.12) continue; if (y > line - up && y < line + down && (!best || line < best.line)) best = { S: S, lx: lx, line: line }; }
            return best;
        }
        function settle(it, S, lx, speed) {
            if (speed > 520) { it.x = sx(S) + lx; it.y = sy(S); breakInto(it, S, lx, 1, "powder"); return; }
            fixLayer.contains(it.el) && it.el.remove(); rest(it, S, lx);
        }
        function stepFliers(dt) {
            if (hold && hold.mode === "carry") {
                const it = hold.it, tx = ptr.x + hold.offX, ty = ptr.y + hold.offY, k = 1 - Math.exp(-dt * 20);
                it.x += (tx - it.x) * k; it.y += (ty - it.y) * k; airPlace(it);
            }
            for (let k = fliers.length - 1; k >= 0; k--) {
                const f = fliers[k], it = f.it, py = it.y;
                f.vy += 1500 * dt; f.vx *= (1 - 0.5 * dt); it.x += f.vx * dt; it.y += f.vy * dt;
                let done = false; const sp = Math.hypot(f.vx, f.vy);
                if (f.vy > 0) {
                    const tg = targetUnder(it, 6);
                    if (tg) { if (sp > 520) { const S = tg.S, lx = tg.lx; breakInto(tg, S, lx, f.vx, "mound"); it.y = viewXY2(S, lx); breakInto(it, S, lx, -f.vx, "powder"); } else stackOnto(it, tg); done = true; }
                    else { const land = surfaceUnder(it.x, it.y, Math.max(4, it.y - py + 2), 6); if (land) { settle(it, land.S, land.lx, sp); done = true; } }
                }
                if (!done && (it.y > H + 60 || it.x < -80 || it.x > W + 80)) { it.el.remove(); done = true; }
                if (done) { fliers[k] = fliers[fliers.length - 1]; fliers.pop(); } else airPlace(it);
            }
        }
        function viewXY2(S, lx) { return sy(S) + S.e[clamp(Math.floor(lx / CW), 0, S.n - 1)]; }
        function shed(S, dir) {   /* the three-dot button turns: the snow rides round with it and is flung off the way it turned */
            if (!S.h) return; dir = dir < 0 ? -1 : 1; const X = sx(S), Y = sy(S), R = S.w / 2, cx = X + R, cy = Y + R, w = dir * 5.6;
            for (let i = 0; i < S.n; i++) { if (S.h[i] > 0.4) { const c = Math.min(4, Math.ceil(S.h[i] * 0.4)), lead = dir > 0 ? 1 - i / S.n : i / S.n; for (let q = 0; q < c; q++) { const x0 = X + i * CW, y0 = Y + S.e[i] - rnd(0, S.h[i]); parts.push({ x: x0, y: y0, vx: 0, vy: 0, s: rnd(1.1, 2.9), life: 1.6, t: 0, c: null, g: 760, ns: S, o: { cx: cx, cy: cy, r: Math.hypot(x0 - cx, y0 - cy), a: Math.atan2(y0 - cy, x0 - cx), w: w, t: 0.05 + lead * 0.2 + rnd(0, 0.07) } }); } } S.h[i] = 0; S.den[i] = KPACK; }
            for (const it of S.items.slice()) { const p = viewXY(it); unrest(it); it.x = p[0]; it.y = p[1]; it.el.classList.add("he-sn-air"); fixLayer.appendChild(it.el); fliers.push({ it: it, vx: dir * rnd(150, 240), vy: -70 }); }
            S.dirty = true;
        }
        function blow(x, y, vx, vy) {   /* bottom-of-screen pile: the pointer blows it away */
            const S = ground; if (!S || !S.h || y < H - S.maxh - 16) return;
            const r = 22, i0 = clamp(Math.floor((x - r) / CW), 0, S.n - 1), i1 = clamp(Math.floor((x + r) / CW), 0, S.n - 1); let any = false;
            for (let i = i0; i <= i1; i++) {
                const d = Math.abs(i * CW - x) / r, take = S.h[i] * (1 - d * d) * 0.55; if (take < 0.15) continue;
                S.h[i] -= take; any = true;
                if (Math.random() < 0.5) parts.push({ x: i * CW, y: H - S.h[i] - 1, vx: vx * 0.35 + rnd(-60, 60) + (i * CW - x) * 5, vy: -rnd(60, 190) + Math.min(0, vy * 0.2), s: rnd(0.7, 2.2), life: rnd(0.5, 1.1), t: 0, c: "#ffffff", g: 150 });
            }
            if (any) S.dirty = true;
        }

        /* ---------- housekeeping ---------- */
        function scan() {
            for (const [sel, kind, mul] of HOSTS) {
                const l = document.querySelectorAll(sel);
                for (let i = 0; i < l.length; i++) { const el = l[i]; if (!all.has(el)) { const S = makeSurface(el, kind, mul); S.last = t0; all.set(el, S); io.observe(el); if (kind === "round" && typeof MutationObserver !== "undefined") { S.act = el.classList.contains("active"); const m = new MutationObserver(() => { const a = el.classList.contains("active"); if (a !== S.act) { S.act = a; if (on) shed(S, a ? 1 : -1); } }); m.observe(el, { attributes: true, attributeFilter: ["class"] }); obs.push(m); } } }
            }
            const b = document.querySelectorAll(".bubble"); for (let i = 0; i < b.length; i++) b[i].remove();
        }
        function onIO(entries) {
            for (const en of entries) {
                const S = all.get(en.target); if (!S) continue;
                if (en.isIntersecting) { if (!S.vis) { S.vis = true; visible.add(S); ensureDom(S); measure(S); if (!S.hidden) catchUp(S, (now - S.last) / 1000); } }
                else if (S.vis) { S.vis = false; S.last = now; visible.delete(S); dropDom(S); }
            }
        }
        function resize() {
            W = window.innerWidth; H = window.innerHeight; dpr = Math.min(window.devicePixelRatio || 1, lowQ ? 1 : 1.5);
            cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            measureAt = 0;
            for (const S of visible) S.dirty = true;   /* v3.4: redraw bands at the new scale at once */
        }
        function frame(t) {
            if (!on) return; raf = requestAnimationFrame(frame);
            if (document.hidden) { lastT = t; return; }
            let dt = (t - lastT) / 1000; lastT = t; now = performance.now();
            if (dt > 0.1) dt = 0.033; if (dt <= 0) return;
            slow = slow * 0.96 + dt * 0.04;
            if (slow > 0.03 && !lowQ && now - t0 > 6000) { lowQ = true; resize(); }
            if (lowQ) { skip = !skip; if (skip && !hold && !fliers.length) { frame.acc = (frame.acc || 0) + dt; return; } dt += frame.acc || 0; frame.acc = 0; }
            if (now > scanAt) { scanAt = now + 2500; scan(); readTheme(); }
            if (now > measureAt || now < measureUntil) { measureAt = now + 450; for (const S of visible) { measure(S); if (!S.hidden && S.kind !== "ground" && Math.random() < 0.3) for (let q = 0; q < 6; q++) { const i = (Math.random() * S.n) | 0; if (S.h[i] > capAt(S, i) + 1.5 && S.h[i] < cfg.maxH * S.mul * 1.25) { S.h[i] -= 0.3; S.dirty = true; } } } }
            stepAir(dt); stepFliers(dt); stepGaze(dt);
            for (const S of visible) if (S.dirty && S.cv && !S.hidden) draw(S);
            drawAir();
        }
        function listen(target, type, fn, opt) { target.addEventListener(type, fn, opt); listeners.push([target, type, fn, opt]); }
        function start() {
            if (on) return; on = true; wRunning = true;
            t0 = now = performance.now(); lastT = t0; scanAt = 0; measureAt = 0; lowQ = false; slow = 0.016; readTheme();
            pageLayer = document.createElement("div"); pageLayer.id = "heSnowPageLayer"; pageLayer.setAttribute("aria-hidden", "true");
            fixLayer = document.createElement("div"); fixLayer.id = "heSnowFixLayer"; fixLayer.setAttribute("aria-hidden", "true");
            cv = document.createElement("canvas"); cv.id = "heSnowAir"; ctx = cv.getContext("2d");
            document.body.appendChild(pageLayer); document.body.appendChild(fixLayer); fixLayer.appendChild(cv);
            io = new IntersectionObserver(onIO, { rootMargin: "120px 0px 120px 0px" });
            /* v3.3: re-anchor every visible pile the moment the layout shifts (late images/fonts/config
               on a slow phone), instead of waiting for the next timed measure — settled snow must rest
               exactly on the element's top edge, never float above it. */
            if (typeof ResizeObserver !== "undefined") { ro = new ResizeObserver(() => { if (on) for (const S of visible) measure(S); }); ro.observe(document.body); }
            listen(window, "load", () => { measureAt = 0; }, { passive: true });
            listen(document, "load", () => { measureAt = 0; }, { passive: true, capture: true });
            if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { measureAt = 0; });
            resize();
            ground = makeSurface(document.body, "ground", 0.8); ground.fixed = true; ground.vis = true; ground.clipEl = null; visible.add(ground); ensureDom(ground); measure(ground);
            listen(window, "resize", resize, { passive: true });
            listen(document, "scroll", (e) => { if (e.target !== document) measureUntil = performance.now() + 250; }, { passive: true, capture: true });
            listen(document, "pointermove", (e) => { if (!hold) { const ox = ptr.x, ot = ptr.t; trackPtr(e); blow(e.clientX, e.clientY, ptr.vx, ptr.vy); } }, { passive: true });
            listen(document, "touchmove", (e) => { const tt = e.touches[0]; if (tt && !hold) blow(tt.clientX, tt.clientY, 0, -100); }, { passive: true });
            { const lk = (e) => { look.x = e.clientX; look.y = e.clientY; look.on = true; }, lt = (e) => { const tt = e.touches && e.touches[0]; if (tt) { look.x = tt.clientX; look.y = tt.clientY; look.on = true; } };
              listen(document, "pointermove", lk, { passive: true, capture: true }); listen(document, "pointerdown", lk, { passive: true, capture: true });
              listen(document, "touchstart", lt, { passive: true, capture: true }); listen(document, "touchmove", lt, { passive: true, capture: true }); }
            listen(document, "pointerover", () => { measureUntil = performance.now() + 380; }, { passive: true });
            listen(document, "click", () => { measureUntil = performance.now() + 700; scanAt = 0; }, { passive: true, capture: true });
            raf = requestAnimationFrame(frame);
        }
        function stop() {
            if (!on) return; on = false; wRunning = false;
            cancelAnimationFrame(raf); if (hold) { try { unbindHold(); } catch (e) {} hold = null; } setHolding(false);
            for (const l of listeners) l[0].removeEventListener(l[1], l[2], l[3]); listeners = [];
            if (io) io.disconnect(); io = null; if (ro) ro.disconnect(); ro = null; for (const m of obs) m.disconnect(); obs = [];
            if (pageLayer) pageLayer.remove(); if (fixLayer) fixLayer.remove();
            pageLayer = fixLayer = cv = ctx = ground = null; flakes = []; parts = []; fliers = []; visible = new Set(); all = new Map();
        }
        function configure(s) {
            if (!s) return;
            cfg.amount = clamp(+s.snowAmount || 5, 1, 10); cfg.speed = heSnowSpeedPct(s.snowSpeed); cfg.maxH = clamp(+s.snowMaxHeight || 16, 6, 40); cfg.play = s.snowPlay !== false;
            if (on) { for (const S of visible) { S.dirty = true; for (const it of S.items) it.el.style.pointerEvents = cfg.play ? "" : "none"; } }
        }
        return { start: start, stop: stop, configure: configure, _dbg: () => ({ on: on, visible: visible, all: all, flakes: flakes, parts: parts, fliers: fliers, ground: ground, cfg: cfg, lowQ: lowQ, hold: hold }) };
    })();
    window.heSnowDebug = heSnow._dbg;

    function setWinterActive(on) {
        document.body.classList.toggle("he-winter-on", on);
        try {
            if (on) { heSnow.configure(getSeasonalState()); heSnow.start(); }
            else heSnow.stop();
        } catch (e) { try { console.error("snow:", e); } catch (e2) {} }
    }
    /* ===== NEW YEAR v3: CELEBRATION ENGINE (styles, in-front show, settling confetti, sound) ===== */
    const NY_BIG_MS = 15000;      /* length of the big in-front celebration */
    const NY_MSG_MS = 7000;       /* how long the large arrival message stays */
    const NY_LAST_SECS = 10;      /* big numbers for the last N seconds */
    const NY_LATE_SOUND_S = 2.5;  /* short sound if the first tap comes after the big show */
    const nyReduced = () => !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const NY_LEDGE_SEL = ".feed-item,.he-dual-switch-shell,.post-datetime,.post-caption,.collection-card,.custom-logo-placeholder,.he-season-box,.he-admin-card,button,[class*='card'],[class*='-btn']";

    function createNyFx(opts) {
        const isPreview = !!opts.preview;
        let canvas = null, ctx = null, W = 0, H = 0, dpr = 1, S = 1, dprCap = 2;
        let raf = 0, sleepT = 0, last = 0, mode = "off", paused = false;
        let style = NY_STYLE_BY_ID[NY_DEFAULT_STYLE];
        let styleList = [style], styleIdx = 0, styleT = 0;   /* custom multi-select: several styles take turns */
        let bright = true, alphaMul = 1, dimOn = false;
        let q = 1, ema = 16.7, fcount = 0;
        let bursts = [], loose = [], rockets = [], paper = [], floaters = [], ledges = [];
        let accShell = 0, accPaper = 0, accExtra = 0, bigT = 0, volleyT = 0, volleySide = 0;
        let onBigEnd = null, onIdle = null;
        const ptr = { x: -9999, y: -9999, vx: 0, vy: 0, moved: false };
        let scrollDy = 0, lastScrollY = 0, measureAt = 0, listening = false, T = 0, mRow = -1, mFound = [], mSeen = null;
        const buckets = [[], [], [], [], [], [], [], []];

        (function initQuality() {
            const coarse = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
            const cores = navigator.hardwareConcurrency || 4;
            const mem = navigator.deviceMemory || 4;
            q = coarse ? 0.8 : 1;
            if (cores <= 4) q = Math.min(q, 0.7);
            if (mem <= 2) q = Math.min(q, 0.55);
        })();

        function palette() { return bright ? NY_COLORS.bright : NY_COLORS.deep; }
        function rci() { return style.pal[(Math.random() * style.pal.length) | 0]; }
        function sparkCount() { let n = loose.length; for (let i = 0; i < bursts.length; i++) n += bursts[i].n; return n; }
        function isFull() { return mode === "big" || mode === "loop"; }

        function resize() {
            if (!canvas || !ctx) return;
            if (isPreview) {
                const r = canvas.parentElement ? canvas.parentElement.getBoundingClientRect() : { width: 280, height: 185 };
                W = Math.max(120, r.width || 280); H = Math.max(100, r.height || 185);
            } else {
                W = window.innerWidth; H = window.innerHeight;
            }
            dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, dprCap, Math.sqrt(2400000 / (W * H))));
            canvas.width = Math.floor(W * dpr);
            canvas.height = Math.floor(H * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            S = Math.max(0.55, Math.min(1.7, Math.min(W, H) / 420));
            measureAt = 0;
        }

        function refreshTheme() {
            const dark = document.body.classList.contains("dark-mode");
            bright = dark || dimOn;
            alphaMul = mode === "ambient" && !isPreview ? (dark ? 0.62 : 0.55) : (mode === "light" ? 0.9 : 1);
        }

        /* ---------- fireworks ---------- */
        function spawnBurst(x, y, shape, scale) {
            const full = isFull();
            const base = shape === "willow" ? 44 : shape === "palm" ? 35 : (shape === "heart" || shape === "star") ? 42 : 46;
            const n = Math.max(10, Math.round(base * (isPreview ? 0.55 : 1) * (0.4 + 0.6 * q) * (full ? 1 : 0.62)));
            const cap = (isPreview ? 170 : 430) * (0.35 + 0.65 * q);
            if (sparkCount() + n > cap) return;
            const b = {
                n: n, half: n, x: new Float32Array(n), y: new Float32Array(n), vx: new Float32Array(n), vy: new Float32Array(n),
                life: 1, dec: 0.012, drag: 0.962, grav: 0.035 * S, trail: 3, w: 2.4, c1: rci(), c2: rci(), crack: false
            };
            const sp = (4.2 + Math.random() * 1.5) * S * (scale || 1);
            const rot = Math.random() * Math.PI * 2;
            for (let i = 0; i < n; i++) {
                let vx = 0, vy = 0;
                const f = i / n;
                if (shape === "ring" || shape === "dring") {
                    const a = f * Math.PI * 2 * (shape === "dring" ? 2 : 1) + rot;
                    const r = (shape === "dring" && i >= n / 2) ? sp * 0.52 : sp;
                    vx = Math.cos(a) * r; vy = Math.sin(a) * r;
                } else if (shape === "saturn") {
                    if (i < n / 2) {
                        const a = (i / (n / 2)) * Math.PI * 2;
                        const ex = Math.cos(a) * sp * 1.25, ey = Math.sin(a) * sp * 0.34;
                        vx = ex * Math.cos(rot * 0.25 - 0.4) - ey * Math.sin(rot * 0.25 - 0.4);
                        vy = ex * Math.sin(rot * 0.25 - 0.4) + ey * Math.cos(rot * 0.25 - 0.4);
                    } else {
                        const a = Math.random() * Math.PI * 2, r = sp * 0.55 * Math.sqrt(Math.random());
                        vx = Math.cos(a) * r; vy = Math.sin(a) * r;
                    }
                } else if (shape === "heart") {
                    const t = f * Math.PI * 2;
                    const hx = 16 * Math.pow(Math.sin(t), 3);
                    const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
                    const k = (i % 2 ? 1 : 0.62) * sp / 15;
                    vx = hx * k; vy = hy * k;
                } else if (shape === "star") {
                    const seg = f * 10, s0 = Math.floor(seg), fr = seg - s0;
                    const a0 = s0 * Math.PI / 5 - Math.PI / 2, a1 = (s0 + 1) * Math.PI / 5 - Math.PI / 2;
                    const r0 = (s0 % 2 ? 0.42 : 1) * sp * 1.15, r1 = ((s0 + 1) % 2 ? 0.42 : 1) * sp * 1.15;
                    vx = Math.cos(a0) * r0 * (1 - fr) + Math.cos(a1) * r1 * fr;
                    vy = Math.sin(a0) * r0 * (1 - fr) + Math.sin(a1) * r1 * fr;
                } else if (shape === "palm") {
                    const arm = i % 7;
                    const a = arm * Math.PI * 2 / 7 + rot + (Math.random() - 0.5) * 0.07;
                    const r = sp * (0.5 + 0.75 * ((i / 7) | 0) / Math.max(1, (n / 7) | 0));
                    vx = Math.cos(a) * r; vy = Math.sin(a) * r - sp * 0.25;
                } else if (shape === "spiral") {
                    const arm = i % 3;
                    const a = arm * Math.PI * 2 / 3 + f * 4.4 + rot;
                    const r = sp * (0.18 + 0.95 * f);
                    vx = Math.cos(a) * r; vy = Math.sin(a) * r;
                } else if (shape === "willow") {
                    const a = Math.random() * Math.PI * 2, r = sp * 0.8 * (0.45 + 0.55 * Math.random());
                    vx = Math.cos(a) * r; vy = Math.sin(a) * r;
                } else {
                    const a = Math.random() * Math.PI * 2;
                    const r = sp * (Math.random() < 0.72 ? 0.84 + 0.16 * Math.random() : 0.25 + 0.5 * Math.random());
                    vx = Math.cos(a) * r; vy = Math.sin(a) * r;
                }
                b.x[i] = x; b.y[i] = y; b.vx[i] = vx; b.vy[i] = vy;
            }
            if (shape === "willow") { b.dec = 0.0068; b.drag = 0.975; b.grav = 0.06 * S; b.trail = 7; b.w = 1.6; b.c2 = b.c1; }
            else if (shape === "palm") { b.dec = 0.0095; b.drag = 0.972; b.grav = 0.065 * S; b.trail = 8; b.w = 2.5; b.c2 = b.c1; }
            else if (shape === "heart" || shape === "star") { b.dec = 0.011; b.drag = 0.952; b.grav = 0.012 * S; b.c2 = b.c1; }
            else if (shape === "spiral") { b.dec = 0.012; b.drag = 0.965; b.grav = 0.01 * S; b.c2 = b.c1; }
            else if (shape === "crackle") { b.dec = 0.021; b.crack = true; b.c2 = b.c1; }
            else if (shape === "dring" || shape === "saturn") { b.half = Math.floor(n / 2); }
            else if (shape === "ring") { b.c2 = b.c1; }
            else if (Math.random() < 0.5) { b.half = Math.floor(n / 2); }
            else { b.c2 = b.c1; }
            bursts.push(b);
        }

        function addLoose(x, y, vx, vy, dec, ci, g, sz) {
            if (loose.length > (isPreview ? 90 : 240) * (0.35 + 0.65 * q)) return;
            loose.push({ x: x, y: y, vx: vx, vy: vy, life: 1, dec: dec, ci: ci, g: g, sz: sz });
        }

        function launchShell() {
            if (!style.shells.length) return;
            const shape = style.shells[(Math.random() * style.shells.length) | 0];
            const tx = W * (0.12 + Math.random() * 0.76);
            const ty = H * (isFull() ? 0.13 + Math.random() * 0.42 : 0.1 + Math.random() * 0.3);
            const sc = isFull() ? 0.85 + Math.random() * 0.45 : 0.7 + Math.random() * 0.25;
            if (mode !== "ambient" && !isPreview && Math.random() < 0.65 && rockets.length < 5) {
                rockets.push({ x: tx + (Math.random() - 0.5) * 40 * S, y: H + 6, tx: tx, ty: ty, t: 0, dur: 30 + Math.random() * 12, shape: shape, sc: sc, sx: 0, sy: 0 });
            } else {
                spawnBurst(tx, ty, shape, sc);
            }
        }

        /* ---------- paper (confetti / streamers / glitter / hearts / star bits) ---------- */
        function paperCap() {
            if (isPreview) return 46;
            if (mode === "big") return Math.round(150 * (0.4 + 0.6 * q));
            return mode === "light" ? 26 : 16;
        }
        function addPaper(x, y, vx, vy, kind) {
            if (paper.length >= paperCap() + 30) return;
            const k = kind || style.paper;
            paper.push({
                x: x, y: y, py: y, vx: vx, vy: vy, k: k, ci: rci(), st: 0, led: null, lx: 0, ly: 0, age: 0, rest: 0, fade: 1,
                rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.22, ph: Math.random() * 6.28,
                sz: (0.75 + Math.random() * 0.6) * (isPreview ? 0.7 : Math.min(1.25, Math.max(0.85, S))),
                term: (1.0 + Math.random() * 1.1) * (k === "glitter" ? 1.25 : k === "streamer" ? 0.8 : 1)
            });
        }
        function volley(side, count, kind) {
            const n = Math.round(count * (0.4 + 0.6 * q) * (isPreview ? 0.5 : 1));
            const x0 = side ? W + 6 : -6, dir = side ? -1 : 1;
            for (let i = 0; i < n; i++) {
                const a = (-Math.PI / 2) + dir * (0.25 + Math.random() * 0.75);
                const sp = (7 + Math.random() * 9) * Math.sqrt(H / 640) * (isPreview ? 0.55 : 1);
                addPaper(x0, H * (0.82 + Math.random() * 0.16), Math.cos(a) * sp, Math.sin(a) * sp, kind);
            }
        }

        /* ---------- extras ---------- */
        function spawnExtra() {
            const e = style.extra, full = isFull();
            if (e === "fountain") {
                const spots = full ? [0.18, 0.5, 0.82] : [0.3, 0.7];
                const sx = W * spots[(Math.random() * spots.length) | 0];
                const a = -Math.PI / 2 + (Math.random() - 0.5) * 0.5;
                const sp = (6 + Math.random() * 5.5) * Math.sqrt(H / 640) * (isPreview ? 0.55 : 1) * (full ? 1 : 0.8);
                addLoose(sx, H + 2, Math.cos(a) * sp, Math.sin(a) * sp, 0.011 + Math.random() * 0.006, rci(), 0.16, 2.6 * S);
            } else if (e === "comets") {
                if (floaters.length < (full ? 9 : 4)) {
                    const sp = (7 + Math.random() * 5) * S;
                    floaters.push({ k: "comet", x: W * (0.15 + Math.random() * 1.0), y: -20, vx: -sp * 0.62, vy: sp * 0.8, ci: rci(), r: 1.6 + Math.random() * 1.4, ph: 0 });
                }
            } else if (e === "twinkle") {
                if (floaters.length < (full ? 16 : 6)) floaters.push({ k: "flash", x: Math.random() * W, y: Math.random() * H * 0.9, vx: 0, vy: 0, ci: rci(), r: (7 + Math.random() * 11) * S, ph: 0 });
            } else if (e === "balloons") {
                if (floaters.length < (full ? 11 : 4)) floaters.push({ k: "balloon", x: W * (0.06 + Math.random() * 0.88), y: H + 40 * S, vx: 0, vy: -(1.1 + Math.random() * 1.0) * S * (full ? 1.5 : 1), ci: rci(), r: (15 + Math.random() * 9) * S * (isPreview ? 0.7 : 1), ph: Math.random() * 6.28 });
            } else if (e === "lanterns") {
                if (floaters.length < (full ? 10 : 4)) floaters.push({ k: "lantern", x: W * (0.06 + Math.random() * 0.88), y: H + 30 * S, vx: 0, vy: -(0.7 + Math.random() * 0.6) * S * (full ? 1.5 : 1), ci: rci(), r: (9 + Math.random() * 7) * S * (isPreview ? 0.7 : 1), ph: Math.random() * 6.28 });
            } else if (e === "bubbles") {
                if (floaters.length < (full ? 18 : 6)) floaters.push({ k: "bubble", x: Math.random() * W, y: H + 20, vx: 0, vy: -(0.9 + Math.random() * 1.3) * S * (full ? 1.4 : 1), ci: rci(), r: (5 + Math.random() * 11) * S * (isPreview ? 0.7 : 1), ph: Math.random() * 6.28, pop: H * (0.08 + Math.random() * 0.7) });
            } else if (e === "cannon" || e === "poppers") {
                volley(volleySide, full ? 24 : 7, style.paper);
                volleySide = volleySide ? 0 : 1;
            }
        }
        function extraRate() {
            const e = style.extra;
            if (!e) return 0;
            const m = mode === "big" ? 1 : mode === "loop" ? 0.8 : mode === "light" ? 0.3 : 0.22;
            const base = e === "fountain" ? 85 * q : e === "comets" ? 3.2 : e === "twinkle" ? 7 : e === "balloons" ? 1.9 : e === "lanterns" ? 1.5 : e === "bubbles" ? 4.5 : e === "cannon" ? 0.62 : 0.42;
            return base * m * ((e === "cannon" || e === "poppers") && !isFull() ? 0.5 : 1);
        }
        function shellRate() {
            if (!style.shells.length) return 0;
            const m = mode === "big" ? 2.3 : mode === "loop" ? 1.4 : mode === "light" ? 0.42 : (isPreview ? 0.7 : 0.3);
            return style.rate * m;
        }
        function paperRate() {
            const m = mode === "big" ? 20 : mode === "loop" ? 9 : mode === "light" ? 1.3 : 1.0;
            return style.paperRate * m * (0.4 + 0.6 * q);
        }

        /* ---------- ledges: top edges of visible page elements (measured rarely, never per frame) ---------- */
        /* spread over several frames: one row of probe points per frame, so there is never one long pause */
        function measureStep() {
            const cols = 7, rows = 13;
            if (mRow < 0) { mRow = 0; mFound = []; mSeen = new Set(); }
            for (let c = 0; c < cols; c++) {
                const el = document.elementFromPoint((c + 0.5) * W / cols, (mRow + 0.5) * H / rows);
                if (!el || !el.closest) continue;
                const t = el.closest(NY_LEDGE_SEL);
                if (!t || mSeen.has(t)) continue;
                mSeen.add(t); mFound.push(t);
            }
            mRow++;
            if (mRow < rows && mFound.length < 26) return;
            mRow = -1;
            measureAt = T + (mode === "big" ? 2500 : 6000);
            const old = ledges, found = mFound, next = [];
            mFound = []; mSeen = null;
            for (let i = 0; i < found.length; i++) {
                const el = found[i], rc = el.getBoundingClientRect();
                if (rc.width < 40 || rc.top < 8 || rc.top > H - 10 || rc.height < 12) continue;
                let fixed = false, n = el;
                while (n && n.offsetParent) n = n.offsetParent;
                if (n && n !== document.body && n !== document.documentElement) fixed = true;
                let L = null;
                for (let j = 0; j < old.length; j++) if (old[j].el === el) { L = old[j]; break; }
                if (!L) L = { el: el, cnt: 0 };
                const inset = Math.min(12, rc.width * 0.08);
                L.x1 = rc.left + inset; L.x2 = rc.right - inset; L.y = rc.top; L.fixed = fixed; L.ok = true;
                L.max = Math.max(3, Math.round((L.x2 - L.x1) / 7));
                next.push(L);
            }
            for (let j = 0; j < old.length; j++) if (next.indexOf(old[j]) === -1) old[j].ok = false;
            ledges = next;
        }
        function onPtr(e) {
            const t = (e.touches && e.touches[0]) || e;
            const x = t.clientX, y = t.clientY;
            if (typeof x !== "number") return;
            ptr.vx = ptr.x < -9000 ? 0 : x - ptr.x; ptr.vy = ptr.x < -9000 ? 0 : y - ptr.y;
            ptr.x = x; ptr.y = y; ptr.moved = true;
        }
        function onPtrEnd() { ptr.x = -9999; ptr.y = -9999; }
        function onScroll() { const y = window.scrollY || 0; scrollDy += y - lastScrollY; lastScrollY = y; }
        function listen(on) {
            if (!opts.settle || on === listening) return;
            listening = on;
            lastScrollY = window.scrollY || 0; scrollDy = 0;
            const fn = on ? "addEventListener" : "removeEventListener";
            const o = { passive: true };
            window[fn]("pointermove", onPtr, o);
            window[fn]("touchmove", onPtr, o);
            window[fn]("pointerdown", onPtr, o);
            window[fn]("touchend", onPtrEnd, o);
            window[fn]("pointerleave", onPtrEnd, o);
            window[fn]("scroll", onScroll, o);
            if (!on) onPtrEnd();
        }

        /* ---------- frame ---------- */
        function frame(now) {
            raf = 0;
            if (mode === "off" || paused || !ctx) return;
            /* countdown / lighter ongoing modes draw at about half the screen rate to leave the phone free for the page */
            const half = mode === "light" || (mode === "ambient" && !isPreview);
            if (half && now - last < 30 && now >= last) { raf = requestAnimationFrame(frame); return; }
            let rawDt = now - last; last = now;
            if (!(rawDt > 0)) rawDt = 16.7;
            const dt = Math.min(50, rawDt), k = dt / 16.667;
            T += dt;
            ema = ema * 0.9 + Math.min(100, rawDt) * 0.1;
            if (++fcount % 20 === 0) {
                const hz = half ? 2 : 1;
                if (ema > 24 * hz) q = Math.max(0.3, q - 0.12);
                else if (ema < 18.5 * hz && q < 1) q = Math.min(1, q + 0.04);
                if (q <= 0.3 && ema > 40 * hz && dprCap > 1) { dprCap = 1; resize(); }
                if (fcount % 60 === 0) refreshTheme();
            }
            const full = isFull();
            const settleOn = !!opts.settle && mode !== "ambient";

            /* spawning */
            if (mode !== "drain") {
                rotateStyles(dt);
                const sec = dt / 1000;
                accShell += shellRate() * sec; accPaper += paperRate() * sec; accExtra += extraRate() * sec;
                let guard = 0;
                while (accShell >= 1 && guard++ < 3) { accShell -= 1; launchShell(); }
                if (accShell > 3) accShell = 0;
                guard = 0;
                while (accPaper >= 1 && guard++ < 6) {
                    accPaper -= 1;
                    if (paper.length < paperCap()) addPaper(Math.random() * W, -12, (Math.random() - 0.5) * 1.2, 0.6 + Math.random(), null);
                }
                if (accPaper > 6) accPaper = 0;
                guard = 0;
                while (accExtra >= 1 && guard++ < 5) { accExtra -= 1; spawnExtra(); }
                if (accExtra > 5) accExtra = 0;
                if (mode === "big") {
                    bigT += Math.min(300, rawDt); /* wall clock: the show is 15 s even on a slow phone */
                    if (bigT >= NY_BIG_MS) {
                        const cb = onBigEnd; onBigEnd = null; mode = "drain";
                        if (cb) cb();
                        refreshTheme();
                    }
                }
            }

            /* ledges + pointer brushing (site engine only) */
            if (settleOn) {
                if (scrollDy) {
                    for (let i = 0; i < ledges.length; i++) if (!ledges[i].fixed) ledges[i].y -= scrollDy;
                    scrollDy = 0; measureAt = Math.min(measureAt, T + 350);
                }
                if (mRow >= 0 || (T >= measureAt && (paper.length || mode === "big"))) measureStep();
            }

            ctx.clearRect(0, 0, W, H);
            const pal = palette();
            let alive = 0;

            /* floaters */
            for (let i = floaters.length - 1; i >= 0; i--) {
                const f = floaters[i];
                f.ph += 0.05 * k; f.x += f.vx * k; f.y += f.vy * k;
                let dead = false;
                if (f.k === "comet") {
                    dead = f.y > H + 60 || f.x < -80;
                    ctx.strokeStyle = pal[f.ci]; ctx.lineCap = "round";
                    for (let s = 0; s < 3; s++) {
                        ctx.globalAlpha = alphaMul * (s === 0 ? 0.95 : s === 1 ? 0.45 : 0.18);
                        ctx.lineWidth = f.r * (s === 0 ? 1.6 : s === 1 ? 1.1 : 0.7) * S;
                        ctx.beginPath(); ctx.moveTo(f.x - f.vx * (s * 3.2), f.y - f.vy * (s * 3.2)); ctx.lineTo(f.x - f.vx * (s * 3.2 + 3.4), f.y - f.vy * (s * 3.2 + 3.4)); ctx.stroke();
                    }
                    if (Math.random() < 0.25 * k) addLoose(f.x, f.y, (Math.random() - 0.5) * 0.6, Math.random() * 0.5, 0.03, f.ci, 0.02, 2 * S);
                } else if (f.k === "flash") {
                    dead = f.ph > 1.9;
                    const r = f.r * Math.sin(Math.min(1, f.ph / 1.9) * Math.PI), t = r * 0.16;
                    ctx.globalAlpha = alphaMul * 0.95; ctx.fillStyle = pal[f.ci];
                    ctx.beginPath();
                    ctx.moveTo(f.x, f.y - r); ctx.lineTo(f.x + t, f.y - t); ctx.lineTo(f.x + r, f.y); ctx.lineTo(f.x + t, f.y + t);
                    ctx.lineTo(f.x, f.y + r); ctx.lineTo(f.x - t, f.y + t); ctx.lineTo(f.x - r, f.y); ctx.lineTo(f.x - t, f.y - t);
                    ctx.closePath(); ctx.fill();
                } else if (f.k === "balloon") {
                    dead = f.y < -f.r * 3;
                    const bx = f.x + Math.sin(f.ph) * 6 * S, r = f.r;
                    ctx.globalAlpha = alphaMul * 0.55; ctx.strokeStyle = bright ? "#ffffff" : "#475569"; ctx.lineWidth = 1;
                    ctx.beginPath(); ctx.moveTo(bx, f.y + r * 1.25); ctx.quadraticCurveTo(bx + Math.sin(f.ph * 1.3) * 7, f.y + r * 2.1, bx, f.y + r * 3); ctx.stroke();
                    ctx.globalAlpha = alphaMul * 0.93; ctx.fillStyle = pal[f.ci];
                    ctx.beginPath(); ctx.ellipse(bx, f.y, r * 0.86, r * 1.08, 0, 0, 6.2832); ctx.fill();
                    ctx.beginPath(); ctx.moveTo(bx, f.y + r * 1.05); ctx.lineTo(bx - r * 0.16, f.y + r * 1.28); ctx.lineTo(bx + r * 0.16, f.y + r * 1.28); ctx.closePath(); ctx.fill();
                    ctx.globalAlpha = alphaMul * 0.5; ctx.fillStyle = "#ffffff";
                    ctx.beginPath(); ctx.ellipse(bx - r * 0.32, f.y - r * 0.42, r * 0.16, r * 0.3, -0.5, 0, 6.2832); ctx.fill();
                } else if (f.k === "lantern") {
                    dead = f.y < -f.r * 4;
                    const lx = f.x + Math.sin(f.ph * 0.6) * 9 * S, r = f.r, fl = 0.8 + 0.2 * Math.sin(f.ph * 5);
                    ctx.fillStyle = pal[f.ci];
                    ctx.globalAlpha = alphaMul * 0.13 * fl; ctx.beginPath(); ctx.arc(lx, f.y, r * 2.7, 0, 6.2832); ctx.fill();
                    ctx.globalAlpha = alphaMul * 0.2 * fl; ctx.beginPath(); ctx.arc(lx, f.y, r * 1.7, 0, 6.2832); ctx.fill();
                    ctx.globalAlpha = alphaMul * 0.95;
                    ctx.beginPath(); ctx.moveTo(lx - r * 0.62, f.y - r * 1.05); ctx.lineTo(lx + r * 0.62, f.y - r * 1.05);
                    ctx.quadraticCurveTo(lx + r * 1.05, f.y, lx + r * 0.5, f.y + r * 1.05); ctx.lineTo(lx - r * 0.5, f.y + r * 1.05);
                    ctx.quadraticCurveTo(lx - r * 1.05, f.y, lx - r * 0.62, f.y - r * 1.05); ctx.fill();
                    ctx.globalAlpha = alphaMul * 0.9 * fl; ctx.fillStyle = "#fff7c2";
                    ctx.beginPath(); ctx.ellipse(lx, f.y + r * 0.55, r * 0.3, r * 0.42, 0, 0, 6.2832); ctx.fill();
                } else {
                    const bx = f.x + Math.sin(f.ph) * 5 * S;
                    dead = f.y < f.pop;
                    if (dead) { for (let s = 0; s < 6; s++) { const a = s * 1.047; addLoose(bx, f.y, Math.cos(a) * 1.6 * S, Math.sin(a) * 1.6 * S, 0.05, f.ci, 0.02, 2.2 * S); } }
                    ctx.globalAlpha = alphaMul * 0.85; ctx.strokeStyle = pal[f.ci]; ctx.lineWidth = 1.5;
                    ctx.beginPath(); ctx.arc(bx, f.y, f.r, 0, 6.2832); ctx.stroke();
                    ctx.globalAlpha = alphaMul * 0.16; ctx.fillStyle = pal[f.ci]; ctx.fill();
                    ctx.globalAlpha = alphaMul * 0.8; ctx.lineWidth = 1.3; ctx.strokeStyle = bright ? "#ffffff" : pal[f.ci];
                    ctx.beginPath(); ctx.arc(bx, f.y, f.r * 0.62, 3.6, 4.6); ctx.stroke();
                }
                if (dead) floaters.splice(i, 1); else alive++;
            }

            /* rockets */
            if (rockets.length) {
                ctx.lineCap = "round"; ctx.lineWidth = 2 * Math.min(1.3, S); ctx.strokeStyle = bright ? "#fff3c4" : "#b45309";
                ctx.globalAlpha = alphaMul * 0.9; ctx.beginPath();
                for (let i = rockets.length - 1; i >= 0; i--) {
                    const r = rockets[i];
                    r.t += k;
                    const p = Math.min(1, r.t / r.dur), e = 1 - (1 - p) * (1 - p);
                    const nx = r.x + (r.tx - r.x) * p + Math.sin(r.t * 0.5) * 1.2, ny = (H + 6) + (r.ty - (H + 6)) * e;
                    ctx.moveTo(nx, ny + 12 * S * (1 - p * 0.6)); ctx.lineTo(nx, ny);
                    if (p >= 1) { spawnBurst(r.tx, r.ty, r.shape, r.sc); rockets.splice(i, 1); } else alive++;
                }
                ctx.stroke();
            }

            /* bursts: one path per colour per burst */
            ctx.lineCap = "round";
            for (let i = bursts.length - 1; i >= 0; i--) {
                const b = bursts[i];
                const dr = Math.pow(b.drag, k), gk = b.grav * k;
                b.life -= b.dec * k;
                if (b.life <= 0) {
                    if (b.crack) for (let j = 0; j < b.n; j += 2) addLoose(b.x[j], b.y[j], (Math.random() - 0.5) * 2.2, (Math.random() - 0.5) * 2.2, 0.035 + Math.random() * 0.03, 5, 0.03, 2.4 * S);
                    bursts.splice(i, 1); continue;
                }
                alive++;
                ctx.globalAlpha = alphaMul * Math.min(1, b.life * 1.7);
                ctx.lineWidth = b.w * Math.min(1.35, Math.max(0.9, S));
                const tw = b.life < 0.45;
                for (let part = 0; part < 2; part++) {
                    const from = part ? b.half : 0, to = part ? b.n : b.half;
                    if (from >= to) continue;
                    ctx.strokeStyle = pal[part ? b.c2 : b.c1];
                    ctx.beginPath();
                    for (let j = from; j < to; j++) {
                        b.vx[j] *= dr; b.vy[j] = b.vy[j] * dr + gk;
                        b.x[j] += b.vx[j] * k; b.y[j] += b.vy[j] * k;
                        if (tw && Math.random() < 0.3) continue;
                        ctx.moveTo(b.x[j] - b.vx[j] * b.trail, b.y[j] - b.vy[j] * b.trail);
                        ctx.lineTo(b.x[j], b.y[j] + 0.01);
                    }
                    ctx.stroke();
                }
            }

            /* loose sparks */
            if (loose.length) {
                for (let c = 0; c < 8; c++) buckets[c].length = 0;
                for (let i = loose.length - 1; i >= 0; i--) {
                    const p = loose[i];
                    p.life -= p.dec * k;
                    if (p.life <= 0 || p.y > H + 20) { loose.splice(i, 1); continue; }
                    p.vy += p.g * k; p.x += p.vx * k; p.y += p.vy * k;
                    buckets[p.ci].push(p);
                }
                ctx.globalAlpha = alphaMul * 0.95;
                for (let c = 0; c < 8; c++) {
                    const arr = buckets[c];
                    if (!arr.length) continue;
                    ctx.fillStyle = pal[c];
                    ctx.beginPath();
                    for (let j = 0; j < arr.length; j++) {
                        const p = arr[j], s = p.sz * (0.35 + 0.65 * p.life) * (Math.random() < 0.15 ? 1.7 : 1);
                        ctx.rect(p.x - s * 0.5, p.y - s * 0.5, s, s);
                    }
                    ctx.fill();
                }
                alive += loose.length;
            }

            /* paper */
            if (paper.length) {
                const brush = settleOn && ptr.moved;
                for (let c = 0; c < 8; c++) buckets[c].length = 0;
                for (let i = paper.length - 1; i >= 0; i--) {
                    const p = paper[i];
                    p.age += dt;
                    if (p.st === 1) {
                        const L = p.led;
                        if (!L.ok) { p.st = 0; p.led = null; p.vy = 0.4; p.vx = 0; }
                        else {
                            p.x = L.x1 + p.lx; p.y = L.y + p.ly;
                            if (p.y < -20 || p.y > H + 20) { L.cnt--; paper.splice(i, 1); continue; }
                            p.rest -= dt;
                            if (p.rest < 0) { p.fade = 1 + p.rest / 1500; if (p.fade <= 0) { L.cnt--; paper.splice(i, 1); continue; } }
                            if (brush) {
                                const dx = p.x - ptr.x, dy = p.y - ptr.y;
                                if (dx * dx + dy * dy < 900) {
                                    L.cnt--; p.st = 2; p.led = null; p.rest = 900; p.fade = 1;
                                    p.vx = ptr.vx * 0.35 + (dx > 0 ? 1 : -1) * (1 + Math.random() * 2);
                                    p.vy = -2.2 - Math.random() * 3 + Math.min(0, ptr.vy * 0.25);
                                    p.vr = (Math.random() - 0.5) * 0.5;
                                }
                            }
                        }
                    }
                    if (p.st !== 1) {
                        p.py = p.y;
                        p.ph += 0.09 * k; p.rot += p.vr * k;
                        if (p.st === 2) {
                            p.vy += 0.16 * k; p.rest -= dt; p.fade = Math.max(0, p.rest / 900);
                            if (p.fade <= 0) { paper.splice(i, 1); continue; }
                        } else {
                            p.vy += (p.term * S - p.vy) * 0.05 * k;
                            p.vx = p.vx * Math.pow(0.965, k) + Math.sin(p.ph) * 0.035 * k;
                        }
                        p.x += p.vx * k; p.y += p.vy * k;
                        if (p.y > H + 16 || p.x < -40 || p.x > W + 40) { paper.splice(i, 1); continue; }
                        if (settleOn && p.st === 0 && p.vy > 0 && p.age > 500) {
                            for (let j = 0; j < ledges.length; j++) {
                                const L = ledges[j];
                                if (L.ok && p.py <= L.y && p.y > L.y && p.x > L.x1 && p.x < L.x2 && L.cnt < L.max && (i + j) % 5 < 3) {
                                    p.st = 1; p.led = L; L.cnt++;
                                    p.lx = p.x - L.x1; p.ly = -0.6 - Math.random() * 2.6;
                                    p.rot = (Math.random() - 0.5) * 0.5; p.ph = 1.25 + Math.random() * 0.2;
                                    p.rest = 9000 + Math.random() * 9000; p.fade = 1;
                                    p.x = L.x1 + p.lx; p.y = L.y + p.ly;
                                    break;
                                }
                            }
                        }
                    }
                    buckets[p.ci].push(p);
                }
                ptr.moved = false;
                for (let c = 0; c < 8; c++) {
                    const arr = buckets[c];
                    if (!arr.length) continue;
                    ctx.fillStyle = pal[c]; ctx.strokeStyle = pal[c];
                    let hasStroke = false, hasFade = false;
                    ctx.globalAlpha = alphaMul;
                    ctx.beginPath();
                    for (let j = 0; j < arr.length; j++) {
                        const p = arr[j];
                        if (p.fade < 1) { hasFade = true; continue; }
                        if (p.k === "streamer") { hasStroke = true; continue; }
                        paperPath(p);
                    }
                    ctx.fill();
                    if (hasStroke) {
                        ctx.lineWidth = 2.6; ctx.lineCap = "round"; ctx.lineJoin = "round";
                        ctx.beginPath();
                        for (let j = 0; j < arr.length; j++) { const p = arr[j]; if (p.k === "streamer" && p.fade >= 1) streamerPath(p); }
                        ctx.stroke();
                    }
                    if (hasFade) {
                        for (let j = 0; j < arr.length; j++) {
                            const p = arr[j];
                            if (p.fade >= 1) continue;
                            ctx.globalAlpha = alphaMul * Math.max(0, p.fade);
                            ctx.beginPath();
                            if (p.k === "streamer") { ctx.lineWidth = 2.6; streamerPath(p); ctx.stroke(); }
                            else { paperPath(p); ctx.fill(); }
                        }
                    }
                }
                alive += paper.length;
            }
            ctx.globalAlpha = 1;

            /* a callback above may already have stopped or re-armed the loop */
            if (mode === "off" || paused || raf || sleepT) return;
            /* idle handling: stop the loop completely when there is nothing to draw */
            if (mode === "drain" && alive === 0) {
                const cb = onIdle; onIdle = null;
                stop();
                if (cb) cb();
                return;
            }
            if (alive === 0 && (mode === "light" || mode === "ambient")) {
                let wait = 4000;
                const rs = shellRate(), rp = paperRate(), re = extraRate();
                if (rs > 0) wait = Math.min(wait, (1 - accShell) / rs * 1000);
                if (rp > 0) wait = Math.min(wait, (1 - accPaper) / rp * 1000);
                if (re > 0) wait = Math.min(wait, (1 - accExtra) / re * 1000);
                if (wait > 140) {
                    sleepT = setTimeout(function () {
                        sleepT = 0;
                        if (mode === "off" || paused) return;
                        rotateStyles(wait);
                        const sec = wait / 1000;
                        accShell += shellRate() * sec; accPaper += paperRate() * sec; accExtra += extraRate() * sec;
                        last = performance.now(); raf = requestAnimationFrame(frame);
                    }, wait);
                    return;
                }
            }
            raf = requestAnimationFrame(frame);
        }

        function paperPath(p) {
            const s = p.sz;
            if (p.k === "glitter") {
                const g = 2.6 * s * (p.st === 1 ? 0.9 : 0.45 + 0.55 * Math.abs(Math.sin(p.ph * 2.3)));
                ctx.rect(p.x - g * 0.5, p.y - g * 0.5, g, g);
            } else if (p.k === "hearts") {
                const h = 4.6 * s, fx = p.st === 1 ? 1 : Math.max(0.25, Math.abs(Math.cos(p.ph)));
                const y = p.st === 1 ? p.y - h * 0.5 : p.y;
                ctx.moveTo(p.x, y + h * 0.9);
                ctx.bezierCurveTo(p.x - h * 1.4 * fx, y - h * 0.2, p.x - h * 0.6 * fx, y - h * 1.1, p.x, y - h * 0.35);
                ctx.bezierCurveTo(p.x + h * 0.6 * fx, y - h * 1.1, p.x + h * 1.4 * fx, y - h * 0.2, p.x, y + h * 0.9);
            } else if (p.k === "starbits") {
                const r = 5.2 * s * (p.st === 1 ? 0.85 : 0.55 + 0.45 * Math.abs(Math.sin(p.ph * 1.7))), t = r * 0.3;
                const y = p.st === 1 ? p.y - r * 0.4 : p.y;
                ctx.moveTo(p.x, y - r); ctx.lineTo(p.x + t, y - t); ctx.lineTo(p.x + r, y); ctx.lineTo(p.x + t, y + t);
                ctx.lineTo(p.x, y + r); ctx.lineTo(p.x - t, y + t); ctx.lineTo(p.x - r, y); ctx.lineTo(p.x - t, y - t);
                ctx.closePath();
            } else {
                const a = 4.2 * s, bb = Math.max(0.5, 2.7 * s * Math.abs(Math.cos(p.ph)));
                const ux = Math.cos(p.rot), uy = Math.sin(p.rot);
                const ax = ux * a, ay = uy * a, bx = -uy * bb, by = ux * bb;
                ctx.moveTo(p.x - ax - bx, p.y - ay - by); ctx.lineTo(p.x + ax - bx, p.y + ay - by);
                ctx.lineTo(p.x + ax + bx, p.y + ay + by); ctx.lineTo(p.x - ax + bx, p.y - ay + by);
                ctx.closePath();
            }
        }
        function streamerPath(p) {
            const L = 30 * p.sz;
            if (p.st === 1) {
                ctx.moveTo(p.x - L * 0.5, p.y - 0.5);
                ctx.quadraticCurveTo(p.x - L * 0.2, p.y - 3.5, p.x, p.y - 0.8);
                ctx.quadraticCurveTo(p.x + L * 0.25, p.y + 1.6, p.x + L * 0.5, p.y - 1);
            } else {
                ctx.moveTo(p.x + Math.sin(p.ph) * 5, p.y);
                for (let j = 1; j <= 4; j++) ctx.lineTo(p.x + Math.sin(p.ph + j * 0.95) * 5.5, p.y - j * L * 0.25);
            }
        }

        /* several selected styles take turns: about every 2.6 s in the big show and the
           admin preview loop, about every 7 s in the lighter continuing modes.
           One selected style behaves exactly as before. */
        function rotateStyles(ms) {
            if (styleList.length < 2) return;
            styleT += ms;
            const every = (mode === "big" || mode === "loop") ? 2600 : 7000;
            if (styleT < every) return;
            styleT = 0;
            styleIdx = (styleIdx + 1) % styleList.length;
            style = styleList[styleIdx];
            if (accShell < 0.6) accShell = 0.6;
            if (accExtra < 0.6) accExtra = 0.6;
        }
        function kick() {
            if (mode === "off" || paused || raf || !ctx) return;
            if (sleepT) { clearTimeout(sleepT); sleepT = 0; }
            last = performance.now();
            raf = requestAnimationFrame(frame);
        }
        function stop() {
            mode = "off";
            if (raf) { cancelAnimationFrame(raf); raf = 0; }
            if (sleepT) { clearTimeout(sleepT); sleepT = 0; }
            bursts = []; loose = []; rockets = []; paper = []; floaters = []; ledges = [];
            onBigEnd = null; onIdle = null; mRow = -1;
            listen(false);
            if (ctx) ctx.clearRect(0, 0, W, H);
        }

        return {
            attach(c) {
                if (c === canvas || !c) return;
                if (ctx) ctx.clearRect(0, 0, W, H);
                bursts = []; loose = []; rockets = []; paper = []; floaters = []; ledges = [];
                canvas = c; ctx = c.getContext("2d");
                resize();
            },
            setStyles(ids) {
                const list = [];
                (Array.isArray(ids) ? ids : [ids]).forEach(id => {
                    const st = NY_STYLE_BY_ID[id];
                    if (st && list.indexOf(st) === -1) list.push(st);
                });
                if (!list.length) list.push(NY_STYLE_BY_ID[NY_DEFAULT_STYLE]);
                if (list.length === styleList.length && list.every((st, i) => st === styleList[i])) return;
                styleList = list; styleIdx = 0; styleT = 0; style = list[0];
                accShell = 0.6; accPaper = 0; accExtra = 0.6;
                if (isPreview) { bursts = []; loose = []; rockets = []; paper = []; floaters = []; }
                kick();
            },
            setStyle(id) { this.setStyles([id]); },
            setDim(on) { dimOn = !!on; refreshTheme(); },
            setMode(m, idleCb) {
                if (m === "drain") onIdle = idleCb || null;
                if (m === mode) return;
                if (!ctx) return;
                const was = mode;
                mode = m;
                if (was === "off") { resize(); accShell = 0.7; accExtra = 0.7; accPaper = 0; }
                refreshTheme();
                listen(!!opts.settle && (m === "big" || m === "light" || m === "drain"));
                kick();
            },
            startBig(cb) {
                if (!ctx) return;
                if (mode === "off") resize();
                mode = "big"; bigT = 0; onBigEnd = cb || null; onIdle = null;
                accShell = 3; accExtra = style.extra === "cannon" || style.extra === "poppers" ? 0 : 2; accPaper = 0;
                refreshTheme();
                volley(0, 20, style.paper); volley(1, 20, style.paper);
                listen(!!opts.settle);
                measureAt = 0;
                kick();
            },
            refreshTheme: refreshTheme,
            stop: stop,
            pause(p) {
                paused = !!p;
                if (paused) {
                    if (raf) { cancelAnimationFrame(raf); raf = 0; }
                    if (sleepT) { clearTimeout(sleepT); sleepT = 0; }
                } else kick();
            },
            resize() { if (mode !== "off") { resize(); kick(); } },
            mode() { return mode; },
            stats() { return { mode: mode, q: q, ema: ema, dpr: dpr, sparks: sparkCount(), paper: paper.length, settled: paper.filter(p => p.st === 1).length, floaters: floaters.length, ledges: ledges.length, raf: !!raf, sleeping: !!sleepT, listening: listening, style: style.id, styles: styleList.map(st => st.id), frames: fcount }; }
        };
    }

    /* ---------- sound: REAL recorded fireworks (Freesound, CC0 — sources listed in the update notes),
       kept in honey-fireworks.js and loaded + decoded lazily only when a celebration or an admin preview actually plays,
       so page load stays exactly as light as before. Own short-lived AudioContext; never touches site players. ---------- */
    const NY_AUDIO = { fw_show: 1, fw_finale: 1, fw_booms: 1, fw_crackle: 1, fw_distant: 1 };  /* ids only — recordings live in honey-fireworks.js, loaded lazily when a celebration/preview needs them */
    /* Countdown voice recordings (real human voices, base64 m4a), sixteen of them:
       eight female, eight male. Each number starts exactly on its second: 10 at 0s,
       9 at 1s, ... 1 at 9s. Every voice carries celebration excitement that builds:
       the voice grows stronger number by number and a real crowd cheer (Freesound
       365132 by SoundsExciting, CC0) rises underneath, swelling at midnight and
       fading cleanly by 10.75s. Full sources and licences are listed in CHANGES.md. */
    const NY_VOICE_AUDIO = { vc_clear_f: 1, vc_studio_f: 1, vc_cheer_f: 1, vc_soft_f: 1, vc_whisper_f: 1, vc_party_f: 1, vc_bright_f: 1, vc_golden_f: 1, vc_announcer_m: 1, vc_deep_m: 1, vc_calm_m: 1, vc_warm_m: 1, vc_cinema_m: 1, vc_hero_m: 1, vc_bold_m: 1, vc_star_m: 1 };  /* ids only — recordings live in honey-voices.js, loaded lazily when a countdown/preview needs them */
    /* Greeting voice parts: real human "Happy New Year" phrase per voice, plus shared
       year words per gender, assembled at play time so the spoken year follows the
       Target Year setting (twenty twenty-seven, twenty twenty-eight, twenty thirty...).
       A real crowd cheer bed swells underneath. Decoded lazily, only when needed. */
    const NY_GREET_AUDIO = { bed: 1, gr_celebration_f: 1, gr_warm_f: 1, gr_announcer_m: 1, gr_party_m: 1, words_f: 1, words_m: 1 };  /* ids only — recordings live in honey-greeting.js, loaded lazily when a greeting/preview needs them */
    /* ---------- lazy audio packs (v3.7) ----------
       The recordings used to be embedded in index.html, which made the file too big
       for GitHub to display. They now live in three small pack files beside
       index.html and are loaded only when a sound is actually needed (admin
       preview, the last minute before midnight, a celebration) — never at page
       load, so boot stays light. If a pack file is missing or fails to load, the
       sound simply stays silent and everything visual carries on as before. */
    const HE_AUDIO_PACKS = {
        fw:    { file: "honey-fireworks.js", key: "__HE_AUDIO_FW" },
        voice: { file: "honey-voices.js",    key: "__HE_AUDIO_VOICE" },
        greet: { file: "honey-greeting.js",  key: "__HE_AUDIO_GREET" }
    };
    const heAudioPackPromises = {};
    function heLoadAudioPack(name) {
        const pack = HE_AUDIO_PACKS[name];
        if (window[pack.key]) return Promise.resolve(window[pack.key]);
        if (heAudioPackPromises[name]) return heAudioPackPromises[name];
        heAudioPackPromises[name] = new Promise(function (resolve, reject) {
            const s = document.createElement("script");
            s.src = pack.file;   /* relative: works on GitHub Pages and from a local preview folder */
            s.onload = function () {
                if (window[pack.key]) resolve(window[pack.key]);
                else { delete heAudioPackPromises[name]; reject(new Error("pack empty")); }
            };
            s.onerror = function () { delete heAudioPackPromises[name]; reject(new Error("pack load failed")); };
            document.head.appendChild(s);
        });
        return heAudioPackPromises[name];
    }
    function heAudioPackFailToast(name) {
        const f = HE_AUDIO_PACKS[name].file;
        if (typeof showToast === "function") showToast(isBn()
            ? ("⚠️ সাউন্ডের ফাইল লোড হয়নি। " + f + " ফাইলটা index.html-এর পাশে আপলোড করা আছে কি না দেখুন স্যার।")
            : ("⚠️ Sound file could not load. Please check " + f + " is uploaded beside index.html."), 6000);
    }
    function heDecodeB64(ctx, b64) {
        const bin = atob(b64), bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        return new Promise(function (resolve, reject) {
            let p = null;
            try { p = ctx.decodeAudioData(bytes.buffer, resolve, reject); } catch (e) { reject(e); return; }
            if (p && typeof p.then === "function") p.then(resolve, reject);
        });
    }
    const nySound = (function () {

        const AC = window.AudioContext || window.webkitAudioContext;
        const VOL = 0.85;
        const GEST = ["pointerup", "touchend", "mousedown", "keydown", "click"];
        let ctx = null, master = null, closeT = 0, armedFn = null, token = 0, started = 0, buffers = {}, srcNode = null, lastId = null;

        function build() {
            if (ctx) return true;
            if (!AC) return false;
            try {
                ctx = new AC();
                master = ctx.createGain(); master.gain.value = 0.0001;
                const comp = ctx.createDynamicsCompressor();
                master.connect(comp); comp.connect(ctx.destination);
                buffers = {};
            } catch (e) { ctx = null; return false; }
            return true;
        }
        function close() {
            if (closeT) { clearTimeout(closeT); closeT = 0; }
            if (srcNode) { try { srcNode.stop(); } catch (e) {} srcNode = null; }
            if (ctx) { try { ctx.close().catch(function () {}); } catch (e) {} }
            ctx = null; master = null; buffers = {};
        }
        function disarm() {
            if (!armedFn) return;
            for (let i = 0; i < GEST.length; i++) window.removeEventListener(GEST[i], armedFn, true);
            armedFn = null;
        }
        function decode(id) {
            if (buffers[id]) return Promise.resolve(buffers[id]);
            return heLoadAudioPack("fw").then(function (pack) {
                return heDecodeB64(ctx, pack[id]);
            }).then(function (buf) { buffers[id] = buf; return buf; });
        }
        function schedule(id, dur, my, goT) {
            decode(id).then(function (buf) {
                if (my !== token || !ctx) return;
                if (goT) dur = dur - (performance.now() - goT) / 1000;   /* pack load time comes off the show, visuals never wait */
                if (dur < 0.5) { close(); return; }
                const t0 = ctx.currentTime + 0.06, end = t0 + dur;
                try {
                    master.gain.cancelScheduledValues(t0);
                    master.gain.setValueAtTime(VOL, t0);
                    master.gain.setValueAtTime(VOL, Math.max(t0 + 0.1, end - 0.5));
                    master.gain.linearRampToValueAtTime(0.0001, end + 0.9);
                    const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true;
                    s.connect(master); s.start(t0); s.stop(end + 0.95);
                    srcNode = s; lastId = id; started++;
                } catch (e) {}
                if (closeT) clearTimeout(closeT);
                closeT = setTimeout(close, (dur + 1.6) * 1000);
            }).catch(function () { if (my === token) close(); });
        }
        function go(id, dur, my, onFail) {
            if (!build()) return;
            const goT = performance.now();
            let p;
            try { p = ctx.state === "running" ? null : ctx.resume(); } catch (e) { p = null; }
            const run = function () {
                if (my !== token || !ctx) return;
                if (ctx.state !== "running") { close(); if (onFail) onFail(); return; }
                schedule(id, dur, my, goT);
            };
            if (p && typeof p.then === "function") p.then(run, function () { close(); if (onFail) onFail(); }); else run();
        }
        function arm(id, endsAt, my) {
            disarm();
            armedFn = function () {
                disarm();
                if (my !== token) return;
                const left = (endsAt - performance.now()) / 1000;
                go(id, left > 1.5 ? left : NY_LATE_SOUND_S, my, null);
            };
            for (let i = 0; i < GEST.length; i++) window.addEventListener(GEST[i], armedFn, { capture: true, passive: true });
        }
        function stop() { token++; disarm(); close(); }
        return {
            /* play with the big show; if the browser has had no tap yet, wait for the first tap */
            show(id, ms) {
                stop();
                if (!AC || !NY_AUDIO[id]) return;
                const my = token, endsAt = performance.now() + ms;
                const ua = navigator.userActivation;
                if (ua && ua.hasBeenActive) go(id, ms / 1000, my, function () { arm(id, endsAt, my); });
                else arm(id, endsAt, my);
            },
            /* admin preview button: always called from a click */
            sample(id) { stop(); if (!AC || !NY_AUDIO[id]) return; go(id, 4, token, null); },
            stop: stop,
            hidden(h) { if (!ctx) return; try { if (h) ctx.suspend(); else ctx.resume(); } catch (e) {} },
            state() { return { ctx: ctx ? ctx.state : null, armed: !!armedFn, started: started, playing: !!srcNode, id: lastId }; }
        };
    })();

    /* Countdown voice: a real human recording calling 10..1, each number starting on its clock
       second (10 at 23:59:50 ... 1 at 23:59:59). Decoded lazily; "none" never decodes anything.
       Plays even when site sound is off, like the celebration sound; if the browser has had no
       tap yet it waits for the first tap and then joins at the correct number. */
    const nyVoice = (function () {
        const AC = window.AudioContext || window.webkitAudioContext;
        const VOL = 0.95;
        const GEST = ["pointerup", "touchend", "mousedown", "keydown", "click"];
        let ctx = null, master = null, closeT = 0, armedFn = null, token = 0, started = 0, buffers = {}, srcNode = null, lastId = null, lastEnd = 0;

        function build() {
            if (ctx) return true;
            if (!AC) return false;
            try {
                ctx = new AC();
                master = ctx.createGain(); master.gain.value = VOL;
                const comp = ctx.createDynamicsCompressor();
                master.connect(comp); comp.connect(ctx.destination);
                buffers = {};
            } catch (e) { ctx = null; return false; }
            return true;
        }
        function close() {
            if (closeT) { clearTimeout(closeT); closeT = 0; }
            if (srcNode) { try { srcNode.stop(); } catch (e) {} srcNode = null; }
            if (ctx) { try { ctx.close().catch(function () {}); } catch (e) {} }
            ctx = null; master = null; buffers = {}; lastEnd = 0;
        }
        function disarm() {
            if (!armedFn) return;
            for (let i = 0; i < GEST.length; i++) window.removeEventListener(GEST[i], armedFn, true);
            armedFn = null;
        }
        function decode(id) {
            if (buffers[id]) return Promise.resolve(buffers[id]);
            return heLoadAudioPack("voice").then(function (pack) {
                return heDecodeB64(ctx, pack[id]);
            }).then(function (buf) { buffers[id] = buf; return buf; });
        }
        function playAt(id, endAt, my) {
            decode(id).then(function (buf) {
                if (my !== token || !ctx) return;
                /* offset from the real clock at the moment sound starts, so loading
                   the voice pack can never push a number off its second */
                const offset = endAt ? Math.max(0, 10 - (endAt - Date.now()) / 1000) : 0;
                if (endAt && endAt - Date.now() <= 0) return;
                try {
                    const s = ctx.createBufferSource(); s.buffer = buf;
                    s.connect(master);
                    s.start(ctx.currentTime + 0.02, Math.min(Math.max(0, offset), Math.max(0, buf.duration - 0.05)));
                    srcNode = s; lastId = id; started++;
                    if (closeT) clearTimeout(closeT);
                    closeT = setTimeout(close, (buf.duration - offset + 1.2) * 1000);
                } catch (e) {}
            }).catch(function () { if (my === token) close(); });
        }
        function go(id, endAt, my, onFail) {
            if (!build()) return;
            let p;
            try { p = ctx.state === "running" ? null : ctx.resume(); } catch (e) { p = null; }
            const run = function () {
                if (my !== token || !ctx) return;
                if (ctx.state !== "running") { if (onFail) onFail(); return; }
                playAt(id, endAt, my);
            };
            if (p && typeof p.then === "function") p.then(run, function () { if (onFail) onFail(); }); else run();
        }
        function stop() { token++; disarm(); close(); }
        return {
            /* decode ahead of time (last minute before midnight, or admin preview click) */
            prepare(id) {
                if (!AC || !NY_VOICE_AUDIO[id]) return Promise.resolve(false);
                if (!build()) return Promise.resolve(false);
                return decode(id).then(function () { return true; }).catch(function () { return false; });
            },
            /* msToZero: milliseconds until midnight (or until the preview ends).
               Number n starts at offset (10 - n) seconds in the recording, so joining
               mid-countdown still lands every remaining number on its clock second. */
            count(id, msToZero) {
                if (!AC || !NY_VOICE_AUDIO[id]) return;
                const endAt = Date.now() + msToZero;
                if (srcNode && lastId === id && Math.abs(endAt - lastEnd) < 1500) return;   /* already calling this countdown */
                stop();
                const my = token;
                lastEnd = endAt;
                const arm = function () {
                    disarm();
                    armedFn = function () {
                        disarm();
                        if (my !== token) return;
                        if (endAt - Date.now() <= 0) return;
                        go(id, endAt, my, null);
                    };
                    for (let i = 0; i < GEST.length; i++) window.addEventListener(GEST[i], armedFn, { capture: true, passive: true });
                };
                const ua = navigator.userActivation;
                if (ua && ua.hasBeenActive) go(id, endAt, my, arm);
                else arm();
            },
            /* admin preview button: always called from a click, plays the whole 10..1 */
            sample(id) { stop(); if (!AC || !NY_VOICE_AUDIO[id]) return; lastEnd = Date.now() + 10000; go(id, null, token, null); },
            stop: stop,
            state() { return { ctx: ctx ? ctx.state : null, armed: !!armedFn, started: started, playing: !!srcNode, id: lastId, decoded: Object.keys(buffers) }; }
        };
    })();

    /* ---------- greeting voice: "Happy New Year" + the year, at midnight ----------
       Real human phrase + real human year words, assembled when it plays so the
       spoken year always follows the Target Year setting. Optional: "none" is
       fully silent and decodes nothing. Same sound rules as the countdown voice. */
    const nyGreet = (function () {
        const AC = window.AudioContext || window.webkitAudioContext;
        const GEST = ["pointerup", "touchend", "mousedown", "keydown", "click"];
        let ctx = null, master = null, buffers = {}, token = 0, armedFn = null, closeT = 0, started = 0, lastWords = [];
        function build() {
            if (ctx) return true;
            if (!AC) return false;
            try {
                ctx = new AC();
                const comp = ctx.createDynamicsCompressor();
                master = ctx.createGain(); master.gain.value = 0.95;
                master.connect(comp); comp.connect(ctx.destination);
                buffers = {};
            } catch (e) { ctx = null; return false; }
            return true;
        }
        function close() {
            if (closeT) { clearTimeout(closeT); closeT = 0; }
            if (ctx) { try { ctx.close().catch(function () {}); } catch (e) {} }
            ctx = null; master = null; buffers = {};
        }
        function disarm() {
            if (!armedFn) return;
            for (let i = 0; i < GEST.length; i++) window.removeEventListener(GEST[i], armedFn, true);
            armedFn = null;
        }
        function stop() { token++; disarm(); close(); }
        function yearWords(year) {
            const ONES = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
            const TENS = { 2: "twenty", 3: "thirty", 4: "forty", 5: "fifty", 6: "sixty", 7: "seventy", 8: "eighty", 9: "ninety" };
            const y = Math.max(2000, Math.min(2099, parseInt(year, 10) || 2027));
            const hi = Math.floor(y / 100), lo = y % 100, w = [];
            if (TENS[Math.floor(hi / 10)]) w.push(TENS[Math.floor(hi / 10)]);
            if (hi % 10) w.push(ONES[hi % 10]);
            if (lo >= 20) { w.push(TENS[Math.floor(lo / 10)]); if (lo % 10) w.push(ONES[lo % 10]); }
            else if (lo > 0) w.push(ONES[lo]);
            return w;
        }
        function partsFor(id, year) {
            if (!NY_GREET_AUDIO[id]) return null;
            const seq = [{ key: id, word: null }];
            yearWords(year).forEach(function (w) { seq.push({ key: w, word: w }); });
            return seq;
        }
        function decode(key, data) {
            if (buffers[key]) return Promise.resolve(buffers[key]);
            return heDecodeB64(ctx, data).then(function (buf) { buffers[key] = buf; return buf; });
        }
        function loadAll(id, year) {
            const seq = partsFor(id, year);
            if (!seq) return Promise.resolve(null);
            return heLoadAudioPack("greet").then(function (pack) {
                const words = pack[id.slice(-1) === "f" ? "words_f" : "words_m"];
                const jobs = seq.map(function (p) { return decode(p.key, p.word ? words[p.word] : pack[id]); });
                jobs.push(decode("bed", pack.bed));
                return Promise.all(jobs);
            }).then(function (bufs) {
                return { seq: seq, bufs: bufs.slice(0, seq.length), bed: bufs[seq.length] };
            });
        }
        function playLoaded(loaded, my) {
            if (my !== token || !ctx || !loaded) return;
            try {
                const t0 = ctx.currentTime + 0.03;
                /* crowd cheer bed swells under the greeting */
                const bedSrc = ctx.createBufferSource(); bedSrc.buffer = loaded.bed;
                const bedGain = ctx.createGain();
                bedGain.gain.setValueAtTime(0.55, t0);
                bedGain.gain.linearRampToValueAtTime(0.9, t0 + 1.2);
                bedGain.gain.linearRampToValueAtTime(0.0001, t0 + 4.4);
                bedSrc.connect(bedGain); bedGain.connect(master);
                bedSrc.start(t0);
                let t = t0 + 0.12;
                lastWords = loaded.seq.map(function (p) { return p.key; });
                loaded.bufs.forEach(function (buf, i) {
                    const s = ctx.createBufferSource(); s.buffer = buf;
                    const g = ctx.createGain(); g.gain.value = i === 0 ? 1.0 : 0.96;
                    s.connect(g); g.connect(master);
                    s.start(t);
                    t += buf.duration + 0.07;
                });
                started++;
                if (closeT) clearTimeout(closeT);
                closeT = setTimeout(close, Math.max(4600, (t - t0 + 1.2) * 1000));
            } catch (e) {}
        }
        function go(id, year, my) {
            if (!build()) return;
            let p;
            try { p = ctx.state === "running" ? null : ctx.resume(); } catch (e) { p = null; }
            const run = function () {
                if (my !== token || !ctx) return;
                if (ctx.state !== "running") { arm(id, year, my); return; }
                loadAll(id, year).then(function (loaded) { playLoaded(loaded, my); }).catch(function () {});
            };
            if (p && typeof p.then === "function") p.then(run, function () { arm(id, year, my); }); else run();
        }
        function arm(id, year, my) {
            disarm();
            armedFn = function () {
                disarm();
                if (my !== token) return;
                go(id, year, my);
            };
            for (let i = 0; i < GEST.length; i++) window.addEventListener(GEST[i], armedFn, { capture: true, passive: true });
        }
        return {
            prepare(id) {
                if (!AC || !NY_GREET_AUDIO[id]) return Promise.resolve(false);
                if (!build()) return Promise.resolve(false);
                return loadAll(id, getSeasonalState().newYearTarget).then(function () { return true; }).catch(function () { return false; });
            },
            say(id, year) {
                if (!AC || !NY_GREET_AUDIO[id]) return;
                stop();
                const my = token;
                const ua = navigator.userActivation;
                if (ua && ua.hasBeenActive) go(id, year, my);
                else arm(id, year, my);
            },
            stop: stop,
            yearWords: yearWords,
            state() { return { ctx: ctx ? ctx.state : null, armed: !!armedFn, started: started, decoded: Object.keys(buffers), lastWords: lastWords.slice() }; }
        };
    })();

    /* ---------- site controller ---------- */
    const siteFx = createNyFx({ settle: true });
    const prevFx = createNyFx({ preview: true });
    window.heNyDebug = { site: () => siteFx.stats(), preview: () => prevFx.stats() };
    const siteNyEngine = { resize() { siteFx.resize(); } };
    const prevNyEngine = { resize() { prevFx.resize(); } };
    let nyTimerId = null, nyFineT = 0, nyPhase = "off", nyBigKey = null, nyBigRunning = false, nyTestRunning = false;
    let nyDraining = false, nyMsgT = 0, nyEndT = 0, nyTestT = 0, nyLastCount = -1, nyPendingBig = false, nyCountWasLive = false;
    let nyLayer = null, nyFrontCanvas = null, nyMsgEl = null, nyCountEl = null;
    let prevVisible = typeof IntersectionObserver === "undefined", prevIO = null;

    function nySetText(el, txt) { if (el.textContent !== txt) el.textContent = txt; }
    function nyWindow(targetYear) {
        const start = new Date(targetYear, 0, 1, 0, 0, 0).getTime();
        const end = start + nyExtra().nyCelebDays * 24 * 60 * 60 * 1000;
        const now = Date.now();
        return { active: now >= start && now < end, past: now >= end, diff: start - now };
    }

    function nyEnsureLayer() {
        if (nyLayer && nyLayer.isConnected) return;
        nyLayer = document.createElement("div");
        nyLayer.id = "heNyFxLayer";
        nyLayer.setAttribute("aria-hidden", "true");
        const dim = document.createElement("div"); dim.id = "heNyFxDim";
        nyFrontCanvas = document.createElement("canvas"); nyFrontCanvas.id = "heNyFxCanvas";
        nyMsgEl = document.createElement("div"); nyMsgEl.id = "heNyFxMsg";
        nyCountEl = document.createElement("div"); nyCountEl.id = "heNyFxCount";
        nyLayer.appendChild(dim); nyLayer.appendChild(nyFrontCanvas); nyLayer.appendChild(nyMsgEl); nyLayer.appendChild(nyCountEl);
        document.body.appendChild(nyLayer);
    }
    function nyRemoveLayer() {
        if (nyLayer) { try { nyLayer.remove(); } catch (e) {} }
        nyLayer = null; nyFrontCanvas = null; nyMsgEl = null; nyCountEl = null;
    }
    function nySetDim(on) {
        if (nyLayer) nyLayer.classList.toggle("is-dim", !!on);
        siteFx.setDim(on);
    }
    function nyShowMsg(year, msg) {
        if (!nyMsgEl) return;
        nyMsgEl.textContent = "";
        const a = document.createElement("div"); a.className = "he-nyfx-top"; a.textContent = "HAPPY NEW YEAR";
        const b = document.createElement("div"); b.className = "he-nyfx-year"; b.textContent = String(year);
        const c = document.createElement("div"); c.className = "he-nyfx-sub"; c.textContent = msg;
        nyMsgEl.appendChild(a); nyMsgEl.appendChild(b); nyMsgEl.appendChild(c);
        nyMsgEl.classList.remove("is-out");
        nyMsgEl.classList.add("is-on");
    }
    function nyHideMsg() {
        if (nyMsgT) { clearTimeout(nyMsgT); nyMsgT = 0; }
        if (nyMsgEl && nyMsgEl.classList.contains("is-on")) { nyMsgEl.classList.remove("is-on"); nyMsgEl.classList.add("is-out"); }
    }
    function nyShowCount(n, styleId) {
        nyEnsureLayer();
        const cs = NY_COUNT_STYLES.some(s => s.id === styleId) ? styleId : nyExtra().nyCountStyle;
        nyCountEl.classList.remove("cd_gold", "cd_spark", "cd_crystal", "cd_festive", "cd_royal", "cd_neon", "cd_rose", "cd_emerald", "cd_snowglobe", "cd_sunset");
        nyCountEl.classList.add(cs);
        nyCountEl.textContent = isBn() ? toBnDigits(n) : String(n);
        nyCountEl.setAttribute("data-label", isBn() ? "নতুন বছর আসছে" : "NEW YEAR IN");
        nyCountEl.classList.toggle("is-final", n <= 3);
        nyCountEl.classList.add("is-on");
        nyCountEl.classList.remove("is-pop");
        void nyCountEl.offsetWidth;
        nyCountEl.classList.add("is-pop");
        nySetDim(true);
    }
    function nyHideCount() {
        nyLastCount = -1;
        if (nyCountEl) nyCountEl.classList.remove("is-on", "is-pop");
    }
    function nyStopAll() {
        if (nyMsgT) { clearTimeout(nyMsgT); nyMsgT = 0; }
        if (nyEndT) { clearTimeout(nyEndT); nyEndT = 0; }
        if (nyTestT) { clearTimeout(nyTestT); nyTestT = 0; }
        nyBigRunning = false; nyTestRunning = false; nyDraining = false;
        siteFx.setDim(false);
        siteFx.stop();
        nySound.stop();
        nyVoice.stop();
        nyGreet.stop();
        nyRemoveLayer();
    }

    function nyStartBig(o) {
        o = o || {};
        const st = getSeasonalState();
        nyEnsureLayer();
        nyHideCount();
        if (nyEndT) { clearTimeout(nyEndT); nyEndT = 0; }
        nyDraining = false;
        nyBigRunning = true;
        nyTestRunning = !!o.test;
        nyShowMsg(o.year || st.newYearTarget, o.msg || (isBn() ? st.newYearMsgBn : st.newYearMsgEn));
        if (nyMsgT) clearTimeout(nyMsgT);
        nyMsgT = setTimeout(nyHideMsg, NY_MSG_MS);
        nySetDim(true);
        nySound.show(o.soundId || nyExtra().nySound, NY_BIG_MS);
        if (nyReduced()) {
            /* reduced motion: static message only, no canvas animation */
            siteFx.stop();
            nyEndT = setTimeout(nyBigDone, NY_MSG_MS + 50);
            return;
        }
        siteFx.attach(nyFrontCanvas);
        siteFx.setStyles(o.styleIds || st.newYearAnims);
        siteFx.startBig(nyBigDone);
    }
    function nyBigDone() {
        nyEndT = 0;
        if (!nyBigRunning) return;
        nyBigRunning = false; nyTestRunning = false;
        nySetDim(false);
        nyHideMsg();
        const st = getSeasonalState();
        const live = st.newYear && nyWindow(st.newYearTarget).active;
        if (nyReduced()) {
            setTimeout(function () { if (!nyBigRunning && nyLastCount < 0) nyRemoveLayer(); }, 900);
            return;
        }
        if (live) {
            siteFx.setStyles(st.newYearAnims);
            siteFx.setMode("light");
            return;
        }
        /* test preview (or window just closed): let what is on screen settle and fade, then clean up */
        nyDraining = true;
        siteFx.setMode("drain", function () {
            nyDraining = false;
            if (nyBigRunning) return;
            if (nyLastCount < 0) nyRemoveLayer();
            if (getSeasonalState().newYear) updateNewYearCountdown();
        });
    }

    function nyRunPhase(p, st) {
        nyPhase = p;
        document.body.classList.toggle("he-ny-ended", p === "ended");
        if (nyTestRunning) return;
        const styleIds = st.newYearAnims;
        if (p === "countdown") {
            nyBigKey = null;
            if (nyBigRunning) nyStopAll();
            if (nyDraining) return;
            if (nyReduced()) { siteFx.stop(); return; }
            siteFx.attach(document.getElementById("heNewYearCanvas"));
            siteFx.setStyles(styleIds);
            siteFx.setMode("ambient");
        } else if (p === "window") {
            const key = st.newYearTarget + "|" + styleIds.join(",");
            if (nyBigKey === null || nyBigKey.split("|")[0] !== String(st.newYearTarget)) {
                if (document.hidden) { nyPendingBig = true; return; }
                nyPendingBig = false;
                nyBigKey = key;
                /* v3.38: BIG celebration app-only, once per day per device on
                   first entry. Website: no big celebration. Small/normal
                   (light) celebration continues everywhere as before. */
                var heInApp338 = /HoneyEntertainmentApp/.test(navigator.userAgent) || !!window.HoneyApp;
                var heDay338 = new Date(), heDayKey338 = st.newYearTarget + "-" + heDay338.getFullYear() + "-" + (heDay338.getMonth()+1) + "-" + heDay338.getDate();
                var heBigSeen338 = false;
                try { heBigSeen338 = localStorage.getItem("he_ny_big_day338") === heDayKey338; } catch (e) {}
                if (!heInApp338 || heBigSeen338) {
                    nyEnsureLayer();
                    siteFx.attach(nyFrontCanvas);
                    siteFx.setStyles(styleIds);
                    if (!nyReduced() && siteFx.mode() !== "light") siteFx.setMode("light");
                    return;
                }
                try { localStorage.setItem("he_ny_big_day338", heDayKey338); } catch (e) {}
                nyStartBig({});
                /* greeting voice only when the countdown just finished here at midnight,
                   never on a later entry or refresh during the celebration window */
                if (nyCountWasLive) {
                    nyCountWasLive = false;
                    const greetId = nyExtra().nyGreetVoice, greetYear = st.newYearTarget;
                    setTimeout(function () { nyGreet.say(greetId, greetYear); }, 350);
                }
            } else if (!nyBigRunning && !nyReduced()) {
                nyEnsureLayer();
                siteFx.attach(nyFrontCanvas);
                siteFx.setStyles(styleIds);
                if (siteFx.mode() !== "light") siteFx.setMode("light");
            }
        } else {
            /* celebration window is over: everything ends by itself */
            nyBigKey = null;
            if (nyTimerId) { clearInterval(nyTimerId); nyTimerId = null; }
            nyHideCount();
            nyStopAll();
        }
    }

    function updateNewYearCountdown() {
        const st = getSeasonalState();
        if (!st.newYear && !nyBarVisible(st)) return;
        const banner = document.getElementById("heNewYearBanner");
        const textEl = document.getElementById("heNewYearText");
        const timerEl = document.getElementById("heNewYearTimer");
        const subEl = document.getElementById("heNewYearSub");
        const win = nyWindow(st.newYearTarget);
        const bn = isBn();
        const hasBanner = !!(banner && textEl && timerEl && subEl);

        // বাংলায় ট্রান্সলেট করলেও উপরে সবসময় ইংরেজিতে HAPPY NEW YEAR 2027 থাকবে (ইমোজি ছাড়া)
        if (hasBanner) nySetText(textEl, (win.active || win.past)
            ? (bn ? `শুভ নববর্ষ ${toBnDigits(st.newYearTarget)}` : `HAPPY NEW YEAR ${st.newYearTarget}`)
            : (bn ? `নতুন বছর ${toBnDigits(st.newYearTarget)} আসতে বাকি` : `Countdown to New Year ${st.newYearTarget}`));

        if (win.active) {
            if (hasBanner) {
                banner.classList.add("is-celebrating");
                timerEl.style.display = "none";
                subEl.style.display = "block";
                nySetText(subEl, bn ? st.newYearMsgBn : st.newYearMsgEn);
            }
            if (nyLastCount >= 0 && !nyTestRunning) nyHideCount();
            if (st.newYear) nyRunPhase("window", st);
            return;
        }

        if (hasBanner) {
            banner.classList.remove("is-celebrating");
            subEl.style.display = "none";
            timerEl.style.display = "inline-block";
        }

        if (win.past) {
            if (hasBanner) nySetText(timerEl, bn ? st.newYearMsgBn : st.newYearMsgEn);
            if (st.newYear) nyRunPhase("ended", st);
            return;
        }

        const totalSec = Math.ceil(Math.max(0, win.diff) / 1000);   /* seconds still to go, counted like the big numbers: 10 at 23:59:50, 1 at 23:59:59 */
        const days = Math.floor(totalSec / 86400);
        const hrs = Math.floor((totalSec % 86400) / 3600);
        const mins = Math.floor((totalSec % 3600) / 60);
        const secs = totalSec % 60;
        if (hasBanner) nySetText(timerEl, nyMsFormat(win.diff));
        if (st.newYear) nyRunPhase("countdown", st);
        nyMsStart();

        /* last minute: decode the chosen voice ahead of time so "ten" starts exactly on its second */
        if (!nyTestRunning && win.diff > NY_LAST_SECS * 1000 && win.diff <= 70000) {
            nyVoice.prepare(nyExtra().nyCountVoice);
            nyGreet.prepare(nyExtra().nyGreetVoice);
        }
        /* last ten seconds: large numbers, re-timed to land on each second */
        if (!nyTestRunning) {
            if (win.diff > 0 && win.diff <= NY_LAST_SECS * 1000) {
                const n = Math.ceil(win.diff / 1000);
                if (n !== nyLastCount) {
                    nyLastCount = n;
                    nyShowCount(n, nyExtra().nyCountStyle);
                    nyVoice.count(nyExtra().nyCountVoice, win.diff);
                    nyCountWasLive = true;
                }
            } else if (nyLastCount >= 0) {
                nyHideCount(); nySetDim(false);
                if (!nyDraining && !nyBigRunning) nyRemoveLayer();
            }
        }
    }
    /* the clock: one tick per real second, re-aimed at the device clock every time, so it can never drift.
       Each tick lands just after a whole second of the wall clock (..:50.0, ..:51.0 ... 00:00:00.0);
       the number shown is always worked out from the clock itself, never from how many ticks have passed. */
    /* glass bar live milliseconds: DOM writes throttled to ~20/sec, rAF pauses
       by itself when the tab is hidden; stops outside the countdown phase.
       Any unit at zero drops out entirely (days, then hours, then minutes). */
    let nyMsRaf = 0, nyMsLastWrite = 0;
    function nyMsFormat(diff) {
        const bn = isBn();
        const totalMs = Math.max(0, diff);
        const days = Math.floor(totalMs / 86400000);
        const hrs = Math.floor((totalMs % 86400000) / 3600000);
        const mins = Math.floor((totalMs % 3600000) / 60000);
        const secs = Math.floor((totalMs % 60000) / 1000);
        const ms = Math.floor(totalMs % 1000);
        const parts = [];
        if (days > 0) parts.push(bn ? toBnDigits(days) + "দি" : days + "d");
        if (hrs > 0) parts.push(fmtNum(hrs) + (bn ? "ঘ" : "h"));
        if (mins > 0) parts.push(fmtNum(mins) + (bn ? "মি" : "m"));
        parts.push(fmtNum(secs) + (bn ? "সে" : "s"));
        parts.push(fmtNum(ms, 3) + (bn ? "মিসে" : "ms"));
        return parts.join(" : ");
    }
    function nyMsStop() { if (nyMsRaf) cancelAnimationFrame(nyMsRaf); nyMsRaf = 0; }
    function nyMsStart() {
        if (nyMsRaf) return;
        const step = function (now) {
            nyMsRaf = 0;
            const st = getSeasonalState();
            if (!nyBarVisible(st) || document.hidden) return;
            const win = nyWindow(st.newYearTarget);
            if (win.active || win.past || win.diff <= 0) return;
            if (now - nyMsLastWrite >= 50) {
                nyMsLastWrite = now;
                const timerEl = document.getElementById("heNewYearTimer");
                if (timerEl) nySetText(timerEl, nyMsFormat(win.diff));
            }
            nyMsRaf = requestAnimationFrame(step);
        };
        nyMsRaf = requestAnimationFrame(step);
    }
    if (typeof window !== "undefined") window.heNyMsFormat = nyMsFormat;
    function nyArmTick() {
        if (nyTimerId) { clearTimeout(nyTimerId); nyTimerId = null; }
        const st = getSeasonalState();
        if ((!st.newYear && !nyBarVisible(st)) || nyPhase === "ended") return;
        const d = new Date(st.newYearTarget, 0, 1, 0, 0, 0).getTime() - Date.now();
        const wait = d > 0 ? (d % 1000 || 1000) : 1000 - ((-d) % 1000);
        nyTimerId = setTimeout(nyTick, wait + 4);
    }
    function nyTick() {
        nyTimerId = null;
        const _st = getSeasonalState();
        if (!_st.newYear && !nyBarVisible(_st)) return;
        updateNewYearCountdown();
        nyArmTick();
    }

    function updateNyPreviewBanner() {
        const textEl = document.getElementById("heNyPrevText");
        const subEl = document.getElementById("heNyPrevSub");
        if (!textEl || !subEl) return;
        const yrInp = document.getElementById("admNewYearTargetInput");
        const enInp = document.getElementById("admNyMsgEnInput");
        const bnInp = document.getElementById("admNyMsgBnInput");
        const st = getSeasonalState();
        const yr = (yrInp && parseInt(yrInp.value, 10)) || st.newYearTarget;
        const bn = isBn();
        const customMsg = bn ? ((bnInp && bnInp.value.trim()) || st.newYearMsgBn) : ((enInp && enInp.value.trim()) || st.newYearMsgEn);

        textEl.textContent = `HAPPY NEW YEAR ${yr}`;
        if (previewCelebrateMode) {
            subEl.textContent = customMsg;
        } else {
            subEl.textContent = bn ? "০৯দি : ০৫ঘ : ৩১মি : ১২সে" : "09d : 05h : 31m : 12s";
        }
    }

    /* small admin preview box: runs only while it is actually on screen */
    function nySyncPreview() {
        const cv = document.getElementById("heNyPreviewCanvas");
        if (!cv) return;
        if (!prevIO && typeof IntersectionObserver !== "undefined" && cv.parentElement) {
            prevIO = new IntersectionObserver(function (es) {
                prevVisible = es[es.length - 1].isIntersecting;
                nySyncPreview();
            });
            prevIO.observe(cv.parentElement);
        }
        if (prevVisible && !nyReduced() && !document.hidden) {
            prevFx.attach(cv);
            prevFx.setStyles(getDraftStyles());
            prevFx.setMode(previewCelebrateMode ? "loop" : "ambient");
            prevFx.refreshTheme();
        } else {
            prevFx.stop();
        }
    }

    window.onHeNyAnimPreviewChange = function () {
        updateNyPreviewBanner();
        nySyncPreview();
    };

    window.toggleHeNyPreviewMode = function () {
        previewCelebrateMode = !previewCelebrateMode;
        renderHeSeasonalModeButtons();
        nySyncPreview();
    };

    /* admin "Test Full Celebration": plays the draft style + sound + message exactly as visitors get it; saves nothing */
    window.testHeNyCelebration = function () {
        const yrInp = document.getElementById("admNewYearTargetInput");
        const enInp = document.getElementById("admNyMsgEnInput");
        const bnInp = document.getElementById("admNyMsgBnInput");
        const st = getSeasonalState();
        const yr = parseInt(yrInp && yrInp.value, 10);
        const o = {
            test: true,
            styleIds: getDraftStyles(),
            soundId: getDraftSound(),
            year: (!isNaN(yr) && yr >= 2020 && yr <= 2100) ? yr : st.newYearTarget,
            msg: isBn() ? ((bnInp && bnInp.value.trim()) || st.newYearMsgBn) : ((enInp && enInp.value.trim()) || st.newYearMsgEn)
        };
        if (nyTestT) { clearTimeout(nyTestT); nyTestT = 0; }
        if (nyEndT) { clearTimeout(nyEndT); nyEndT = 0; }
        if (nyMsgT) { clearTimeout(nyMsgT); nyMsgT = 0; }
        nySound.stop();
        siteFx.stop();
        nyBigRunning = false; nyDraining = false;
        nyTestRunning = true;
        nyEnsureLayer();
        if (nyMsgEl) nyMsgEl.classList.remove("is-on", "is-out");
        nyHideCount();
        nyStartBig(o);   /* celebration only: the 10-to-1 countdown is a separate thing and has its own preview */
    };

    /* admin "Preview Countdown": the once-only 10 -> 1 countdown exactly as visitors on the site at midnight see it; saves nothing */
    window.previewHeNyCountdown = function () {
        if (nyTestT) { clearTimeout(nyTestT); nyTestT = 0; }
        if (nyEndT) { clearTimeout(nyEndT); nyEndT = 0; }
        if (nyMsgT) { clearTimeout(nyMsgT); nyMsgT = 0; }
        nySound.stop();
        nyVoice.stop();
        siteFx.stop();
        nyBigRunning = false; nyDraining = false;
        nyTestRunning = true;
        nyEnsureLayer();
        if (nyMsgEl) nyMsgEl.classList.remove("is-on", "is-out");
        const countStyleId = getDraftCountStyle(), countVoiceId = getDraftCountVoice(), greetVoiceId = getDraftGreetVoice();
        const yrInp = document.getElementById("admNewYearTargetInput");
        const greetYear = (yrInp && parseInt(yrInp.value, 10)) || getSeasonalState().newYearTarget;
        let endAt = 0;
        const step = function () {
            nyTestT = 0;
            if (!nyTestRunning) return;
            const left = endAt - Date.now(), n = Math.ceil(left / 1000);
            if (left > 0) { if (n !== nyLastCount) { nyLastCount = n; nyShowCount(n, countStyleId); } nyTestT = setTimeout(step, (left % 1000 || 1000) + 4); }
            else {
                nyTestRunning = false;
                nyHideCount();
                /* preview ends like midnight: the greeting text appears and the
                   greeting voice says it with the year, exactly as visitors hear */
                nyEnsureLayer();
                nyShowMsg(greetYear, isBn() ? getSeasonalState().newYearMsgBn : getSeasonalState().newYearMsgEn);
                nySetDim(true);
                setTimeout(function () { nyGreet.say(greetVoiceId, greetYear); }, 350);
                nyMsgT = setTimeout(function () {
                    nyHideMsg(); nySetDim(false);
                    if (!nyBigRunning && !nyDraining) nyRemoveLayer();
                    if (getSeasonalState().newYear) updateNewYearCountdown();
                }, 5200);
            }
        };
        /* decode the voice first (a moment), then numbers and voice start together, like midnight */
        nyGreet.prepare(greetVoiceId);
        nyVoice.prepare(countVoiceId).then(function () {
            if (!nyTestRunning) return;
            endAt = Date.now() + NY_LAST_SECS * 1000;   /* timed from the clock, like the real one: every number stays exactly one real second */
            nyVoice.count(countVoiceId, NY_LAST_SECS * 1000);
            step();
        });
    };

    function setNewYearActive(on) {
        document.body.classList.toggle("he-newyear-on", on);
        document.body.classList.toggle("he-ny-bar-on", nyBarVisible(getSeasonalState()));
        if (!on && nyBarVisible(getSeasonalState())) { updateNewYearCountdown(); if (!nyTimerId) nyArmTick(); }
        if (on) {
            updateNewYearCountdown();
            if (!nyTimerId) nyArmTick();
        } else {
            if (nyTimerId) { clearInterval(nyTimerId); nyTimerId = null; }
            if (nyFineT) { clearTimeout(nyFineT); nyFineT = 0; }
            document.body.classList.remove("he-ny-ended");
            nyPendingBig = false;
            if (nyPhase !== "off" || nyBigKey !== null) {
                nyPhase = "off"; nyBigKey = null;
                /* admin switched it off: stop at once (a running admin test preview is left to finish) */
                if (!nyTestRunning && !nyDraining) { nyHideCount(); nyStopAll(); }
                else if (!nyTestRunning) { /* only fading leftovers of a test on screen */ }
            }
        }
    }

    document.addEventListener("visibilitychange", function () {
        const h = document.hidden;
        if (siteFx.mode() !== "off") siteFx.pause(h);
        nySound.hidden(h);
        if (h) prevFx.stop(); else if (prevFx.mode() === "off" && prevVisible && prevIO) nySyncPreview();
        if (!h && (getSeasonalState().newYear || nyBarVisible(getSeasonalState()))) { updateNewYearCountdown(); if (nyPhase !== "off") nyArmTick(); }   /* back on this tab: show the right number at once and re-aim at the clock */
    });

    window.admToggleNyBar = async function (checked) {
        const on = !!checked;
        const sm = ensureSeasonalObject();
        sm.nyBarEnabled = on;
        if (typeof logHeActivity === "function") {
            logHeActivity("Edit", "New Year Mode", "Glass Countdown Bar",
                on ? "Glass Countdown Bar turned ON (কাঁচের কাউন্টডাউন বার চালু) — small glass bar at the bottom counts down to Target Year " + getSeasonalState().newYearTarget + ", on all devices"
                   : "Glass Countdown Bar turned OFF (কাঁচের কাউন্টডাউন বার বন্ধ) — bottom glass countdown bar hidden, on all devices");
        }
        applyHeSeasonalModes();
        const ok = await pushSeasonalDirect(sm);
        if (typeof showHeAdminFeedback === "function") {
            showHeAdminFeedback(ok
                ? (isBn() ? (on ? "কাঁচের কাউন্টডাউন বার চালু হয়েছে — সব ডিভাইসে সেভ হয়েছে" : "কাঁচের কাউন্টডাউন বার বন্ধ হয়েছে — সব ডিভাইসে সেভ হয়েছে")
                          : (on ? "Glass Countdown Bar turned ON — saved on all devices" : "Glass Countdown Bar turned OFF — saved on all devices"))
                : (isBn() ? "সেভ হয়নি, আবার চেষ্টা করুন" : "Save failed, please try again"), ok);
        }
    };
    window.applyHeSeasonalModes = function () {
        const st = getSeasonalState();
        setWinterActive(st.winter);
        setNewYearActive(st.newYear);
        renderHeSeasonalModeButtons();
        nySyncPreview();
    };
function mapAnimIdsToMeta(ids) {
        const list = Array.isArray(ids) ? ids : [];
        return list.map(id => {
            const tpl = NY_TEMPLATES.find(t => t.id === id);
            return tpl
                ? { id: tpl.id, nameEn: tpl.nameEn, nameBn: tpl.nameBn, color: tpl.colorDark }
                : { id: String(id), nameEn: String(id), nameBn: String(id), color: "#f59e0b" };
        });
    }

    /* ===== GLOBAL TOGGLE & SAVE (WITH FULL A-Z ACTIVITY LOG) ===== */
    window.toggleHeSeasonalMode = async function (modeKey) {
        if (modeKey !== "winter" && modeKey !== "newYear") return;
        const sm = ensureSeasonalObject();
        const before = getSeasonalState();

        sm[modeKey] = !sm[modeKey];
        if (!sm.newYearTarget) sm.newYearTarget = defaultNextYear();
        sm.newYearAnims = normalizeAnimList(sm.newYearAnims);
        const after = getSeasonalState();

        if (typeof logHeActivity === "function") {
            const isWinter = modeKey === "winter";
            const cat = isWinter ? "Winter Mode" : "New Year Mode";
            const prevVal = isWinter ? before.winter : before.newYear;
            const nextVal = isWinter ? after.winter : after.newYear;
            logHeActivity(
                nextVal ? "Turn ON" : "Turn OFF",
                cat,
                `${cat}: ${prevVal ? "ON" : "OFF"} → ${nextVal ? "ON" : "OFF"}`,
                `Target Year: ${after.newYearTarget} | Active Templates: ${after.newYearAnims.length} | EN: "${after.newYearMsgEn}" | BN: "${after.newYearMsgBn}"`,
                {
                    editDiffs: [
                        { label: cat, before: prevVal ? "ON" : "OFF", after: nextVal ? "ON" : "OFF" }
                    ],
                    seasonalDiff: {
                        changedMode: modeKey,
                        beforeWinter: before.winter,
                        afterWinter: after.winter,
                        beforeNewYear: before.newYear,
                        afterNewYear: after.newYear,
                        beforeTarget: before.newYearTarget,
                        afterTarget: after.newYearTarget,
                        beforeMsgEn: before.newYearMsgEn,
                        afterMsgEn: after.newYearMsgEn,
                        beforeMsgBn: before.newYearMsgBn,
                        afterMsgBn: after.newYearMsgBn,
                        addedAnims: [],
                        removedAnims: [],
                        activeAnims: mapAnimIdsToMeta(after.newYearAnims)
                    }
                }
            );
        }

        applyHeSeasonalModes();
        const ok = await pushSeasonalDirect(sm);
        if (typeof saveHeLiveConfig === "function") await saveHeLiveConfig();
        if (typeof showHeAdminFeedback === "function") {
            const bn = isBn();
            const label = modeKey === "winter" ? (bn ? "শীত মোড" : "Winter Mode") : (bn ? "নিউ ইয়ার মোড" : "New Year Mode");
            const stateTxt = sm[modeKey] ? (bn ? "চালু" : "ON") : (bn ? "বন্ধ" : "OFF");
            showHeAdminFeedback(ok ? `${label} ${stateTxt} ও সব ডিভাইসে সিঙ্ক হয়েছে!` : (bn ? "ক্লাউড সিঙ্ক ব্যর্থ হয়েছে।" : "Cloud sync failed."), ok);
        }
    };

    window.saveHeNewYearSettings = async function () {
        const yrInp = document.getElementById("admNewYearTargetInput");
        const enInp = document.getElementById("admNyMsgEnInput");
        const bnInp = document.getElementById("admNyMsgBnInput");
        const val = yrInp ? parseInt(yrInp.value, 10) : defaultNextYear();
        const bn = isBn();
        if (isNaN(val) || val < 2020 || val > 2100) {
            if (typeof showHeAdminFeedback === "function") {
                showHeAdminFeedback(bn ? "২০২০ থেকে ২১০০ এর মধ্যে সঠিক সাল দিন।" : "Enter a valid year between 2020 and 2100.", false);
            }
            return;
        }
        const sm = ensureSeasonalObject();
        const before = getSeasonalState();

        sm.newYearTarget = val;
        const beforeX = nyExtra(sm);
        sm.newYearAnims = getDraftStyles();
        Object.assign(sm, nyExtra({ nySound: getDraftSound(), nyCelebDays: getDraftDays(), nyCountStyle: getDraftCountStyle(), nyCountVoice: getDraftCountVoice(), nyGreetVoice: getDraftGreetVoice() }));
        const afterX = nyExtra(sm);
        draftAnims = null; draftSound = null; draftDays = null; draftCountStyle = null; draftCountVoice = null; draftGreetVoice = null;
        sm.newYearMsgEn = (enInp && enInp.value.trim()) ? enInp.value.trim() : `Welcome to ${val}`;
        sm.newYearMsgBn = (bnInp && bnInp.value.trim()) ? bnInp.value.trim() : `নতুন বছরকে স্বাগতম ${val}`;
        const after = getSeasonalState();

        const beforeSet = new Set(before.newYearAnims);
        const afterSet = new Set(after.newYearAnims);
        const addedIds = after.newYearAnims.filter(id => !beforeSet.has(id));
        const removedIds = before.newYearAnims.filter(id => !afterSet.has(id));

        const editDiffs = [];
        if (before.newYearTarget !== after.newYearTarget) {
            editDiffs.push({ label: bn ? "টার্গেট সাল" : "Target Year", before: String(before.newYearTarget), after: String(after.newYearTarget) });
        }
        if (before.newYearMsgEn !== after.newYearMsgEn) {
            editDiffs.push({ label: bn ? "স্বাগত লেখা (EN)" : "Arrival Message (EN)", before: before.newYearMsgEn, after: after.newYearMsgEn });
        }
        if (before.newYearMsgBn !== after.newYearMsgBn) {
            editDiffs.push({ label: bn ? "স্বাগত লেখা (BN)" : "Arrival Message (BN)", before: before.newYearMsgBn, after: after.newYearMsgBn });
        }
        if (addedIds.length || removedIds.length) {
            const nm = (id) => { const s = NY_STYLE_BY_ID[id]; return s ? (bn ? s.bn : s.en) : String(id || ""); };
            editDiffs.push({ label: bn ? "উদযাপনের স্টাইল" : "Celebration Styles", before: before.newYearAnims.map(nm).join(", "), after: after.newYearAnims.map(nm).join(", ") });
        }
        if (beforeX.nySound !== afterX.nySound) {
            const sn = (id) => { const s = NY_SOUNDS.find(x => x.id === id); return s ? (bn ? s.bn : s.en) : String(id); };
            editDiffs.push({ label: bn ? "উদযাপনের সাউন্ড" : "Celebration Sound", before: sn(beforeX.nySound), after: sn(afterX.nySound) });
        }
        if (beforeX.nyCelebDays !== afterX.nyCelebDays) {
            editDiffs.push({ label: bn ? "উদযাপনের দিন" : "Celebration Days", before: String(beforeX.nyCelebDays), after: String(afterX.nyCelebDays) });
        }
        if (beforeX.nyCountStyle !== afterX.nyCountStyle) {
            const cn = (id) => { const s = NY_COUNT_STYLES.find(x => x.id === id); return s ? (bn ? s.bn : s.en) : String(id); };
            editDiffs.push({ label: bn ? "কাউন্টডাউন স্টাইল" : "Countdown Style", before: cn(beforeX.nyCountStyle), after: cn(afterX.nyCountStyle) });
        }
        if (beforeX.nyCountVoice !== afterX.nyCountVoice) {
            const vn = (id) => { const s = NY_COUNT_VOICES.find(x => x.id === id); return s ? (bn ? s.bn : s.en) : String(id); };
            editDiffs.push({ label: bn ? "কাউন্টডাউন ভয়েস" : "Countdown Voice", before: vn(beforeX.nyCountVoice), after: vn(afterX.nyCountVoice) });
        }
        if (beforeX.nyGreetVoice !== afterX.nyGreetVoice) {
            const gn = (id) => { const s = NY_GREET_VOICES.find(x => x.id === id); return s ? (bn ? s.bn : s.en) : String(id); };
            editDiffs.push({ label: bn ? "শুভেচ্ছা কণ্ঠ" : "Greeting Voice", before: gn(beforeX.nyGreetVoice), after: gn(afterX.nyGreetVoice) });
        }

        if (typeof logHeActivity === "function") {
            logHeActivity(
                "Edit",
                "New Year Settings",
                `New Year ${after.newYearTarget} • Styles: ${after.newYearAnims.map(id => (NY_STYLE_BY_ID[id] || {}).en || id).join(", ")}`,
                `Added: ${addedIds.length} | Removed: ${removedIds.length} | EN: "${after.newYearMsgEn}" | BN: "${after.newYearMsgBn}"`,
                {
                    editDiffs: editDiffs,
                    seasonalDiff: {
                        changedMode: "newYearSettings",
                        beforeWinter: before.winter,
                        afterWinter: after.winter,
                        beforeNewYear: before.newYear,
                        afterNewYear: after.newYear,
                        beforeTarget: before.newYearTarget,
                        afterTarget: after.newYearTarget,
                        beforeMsgEn: before.newYearMsgEn,
                        afterMsgEn: after.newYearMsgEn,
                        beforeMsgBn: before.newYearMsgBn,
                        afterMsgBn: after.newYearMsgBn,
                        addedAnims: mapAnimIdsToMeta(addedIds),
                        removedAnims: mapAnimIdsToMeta(removedIds),
                        activeAnims: mapAnimIdsToMeta(after.newYearAnims)
                    }
                }
            );
        }

        applyHeSeasonalModes();
        const ok = await pushSeasonalDirect(sm);
        if (typeof saveHeLiveConfig === "function") await saveHeLiveConfig();
        if (typeof showHeAdminFeedback === "function") {
            showHeAdminFeedback(
                ok
                    ? (bn ? `নিউ ইয়ার (${val}) সেটিংস সব ডিভাইসে সেভ হয়েছে!` : `New Year (${val}) settings saved on all devices!`)
                    : (bn ? "ক্লাউড সিঙ্ক ব্যর্থ হয়েছে।" : "Cloud sync failed."),
                ok
            );
        }
    };
    /* ===== WINTER SNOW CONTROLS (ADMIN ONLY — SAVED & SYNCED LIKE THE OTHER SEASONAL SETTINGS) ===== */
    let snowDraft = null;
    function readSnowInputs() {
        const num = (id, def) => { const el = document.getElementById(id); return el ? el.value : def; };
        const play = document.getElementById("admSnowPlay");
        return normalizeSnow({
            snowAmount: num("admSnowAmount", 5),
            snowSpeed: num("admSnowSpeed", 110),
            snowMaxHeight: num("admSnowMaxHeight", 16),
            snowPlay: play ? play.checked : true
        });
    }
    function renderHeSnowControls() {
        const bn = isBn();
        const v = snowDraft || normalizeSnow(getSeasonalState());
        const setTxt = (id, en, bnTxt) => { const el = document.getElementById(id); if (el) el.textContent = bn ? bnTxt : en; };
        const setVal = (id, val) => { const el = document.getElementById(id); if (el && document.activeElement !== el) el.value = val; };
        const d = (n) => (bn ? toBnDigits(n) : String(n));
        setTxt("admSnowAmountLabel", "Snowfall amount", "তুষার পড়ার পরিমাণ");
        setTxt("admSnowSpeedLabel", "Build-up speed", "জমার গতি");
        setTxt("admSnowMaxHeightLabel", "Maximum build-up height", "সর্বোচ্চ কতটুকু জমবে");
        setTxt("admSnowPlayLabel", "Let visitors roll snowballs & build snowmen", "ভিজিটররা স্নোবল ও স্নোম্যান বানাতে পারবে");
        setTxt("admBtnSaveSnow", "Save Snow Settings & Sync All Devices", "তুষারের সেটিং সেভ ও সব ডিভাইসে সিঙ্ক করুন");
        setTxt("admSnowAmountVal", `${v.snowAmount} / 10`, `${d(v.snowAmount)} / ${d(10)}`);
        setTxt("admSnowSpeedVal", `${v.snowSpeed}%`, `${d(v.snowSpeed)}%`);
        setTxt("admSnowMaxHeightVal", `${v.snowMaxHeight} px`, `${d(v.snowMaxHeight)} px`);
        setVal("admSnowAmount", v.snowAmount);
        setVal("admSnowSpeed", v.snowSpeed);
        setVal("admSnowMaxHeight", v.snowMaxHeight);
        const play = document.getElementById("admSnowPlay");
        if (play) play.checked = v.snowPlay;
    }
    /* Moving a slider previews the change on this device only; nothing is saved until the Save button. */
    window.onHeSnowSettingInput = function () {
        snowDraft = readSnowInputs();
        renderHeSnowControls();
        try { if (getSeasonalState().winter) heSnow.configure(snowDraft); } catch (e) {}
    };
    window.saveHeSnowSettings = async function () {
        const bn = isBn();
        const sm = ensureSeasonalObject();
        const before = normalizeSnow(getSeasonalState());
        const after = readSnowInputs();
        Object.assign(sm, after);
        snowDraft = null;
        const onOff = (v) => (v ? "ON" : "OFF");
        const editDiffs = [];
        if (before.snowAmount !== after.snowAmount) editDiffs.push({ label: bn ? "তুষার পড়ার পরিমাণ" : "Snowfall amount", before: String(before.snowAmount), after: String(after.snowAmount) });
        if (before.snowSpeed !== after.snowSpeed) editDiffs.push({ label: bn ? "জমার গতি" : "Build-up speed", before: before.snowSpeed + "%", after: after.snowSpeed + "%" });
        if (before.snowMaxHeight !== after.snowMaxHeight) editDiffs.push({ label: bn ? "সর্বোচ্চ উচ্চতা" : "Maximum height", before: before.snowMaxHeight + " px", after: after.snowMaxHeight + " px" });
        if (before.snowPlay !== after.snowPlay) editDiffs.push({ label: bn ? "স্নোবল ও স্নোম্যান" : "Snowballs & snowmen", before: onOff(before.snowPlay), after: onOff(after.snowPlay) });
        if (typeof logHeActivity === "function") {
            logHeActivity(
                "Edit",
                "Winter Snow Settings",
                `Snow ${after.snowAmount}/10 • Build-up ${after.snowSpeed}% • Max ${after.snowMaxHeight}px • Play ${onOff(after.snowPlay)}`,
                `Before: ${before.snowAmount}/10, ${before.snowSpeed}%, ${before.snowMaxHeight}px, Play ${onOff(before.snowPlay)}`,
                { editDiffs: editDiffs }
            );
        }
        applyHeSeasonalModes();
        const ok = await pushSeasonalDirect(sm);
        if (typeof saveHeLiveConfig === "function") await saveHeLiveConfig();
        if (typeof showHeAdminFeedback === "function") {
            showHeAdminFeedback(
                ok
                    ? (bn ? "তুষারের সেটিং সেভ হয়েছে ও সব ডিভাইসে সিঙ্ক হয়েছে!" : "Snow settings saved & synced to all devices!")
                    : (bn ? "ক্লাউড সিঙ্ক ব্যর্থ হয়েছে।" : "Cloud sync failed."),
                ok
            );
        }
    };
    /* ===== SAFETY GUARD: KEEP CLASSES EVEN IF THEME SWITCHES ===== */
    if (typeof MutationObserver !== "undefined" && document.body) {
        let syncingCls = false;
        new MutationObserver(() => {
            if (syncingCls) return;
            const st = getSeasonalState();
            const needW = st.winter && !document.body.classList.contains("he-winter-on");
            const needN = st.newYear && !document.body.classList.contains("he-newyear-on");
            if (needW || needN) {
                syncingCls = true;
                if (needW) document.body.classList.add("he-winter-on");
                if (needN) document.body.classList.add("he-newyear-on");
                syncingCls = false;
            }
        }).observe(document.body, { attributes: true, attributeFilter: ["class"] });
    }

    if (typeof window.toggleLang === "function" && !window._heSeasonLangWrapped) {
        const origToggleLang = window.toggleLang;
        window.toggleLang = function () {
            const ret = origToggleLang.apply(this, arguments);
            try { renderHeSeasonalModeButtons(); if (getSeasonalState().newYear) updateNewYearCountdown(); } catch (e) {}
            return ret;
        };
        window._heSeasonLangWrapped = true;
    }

    window.addEventListener("resize", () => {
        if (wRunning) { resizeWinter(); initFlakes(); }
        siteNyEngine.resize();
        prevNyEngine.resize();
    }, { passive: true });
    window.addEventListener("focus", pullSeasonalFromCloud);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) pullSeasonalFromCloud(); });

    try {
        const cached = localStorage.getItem("he_seasonal_live_v3");
        if (cached) applyIncomingSeasonal(JSON.parse(cached));
    } catch (e) {}

    setInterval(pullSeasonalFromCloud, 5000);
    setTimeout(() => {
        applyHeSeasonalModes();
        pullSeasonalFromCloud();
        startSeasonalRealtimeStream();
    }, 220);
})();
