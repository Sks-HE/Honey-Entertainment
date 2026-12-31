/* v3.30: correct honey-ui.js restored — live file had honey-admin.js code pasted into it, which broke UI/admin functions. */
/* ===== HONEY ENTERTAINMENT: FILTER BAR, DUAL BUTTON & GLASS UI STYLE ENGINE ===== */
const HE_DEFAULT_FILTERS = [
    { id: "all", labelEn: "All", labelBn: "সব", keywords: "", builtin: true, visible: true },
    { id: "honey-sticker", labelEn: "Honey Sticker🥀", labelBn: "Honey স্টিকার 🥀", keywords: "honey sticker,honey স্টিকার", builtin: true, visible: true },
    { id: "2026", labelEn: "2026", labelBn: "2026", keywords: "2026", builtin: true, visible: true },
    { id: "2025", labelEn: "2025", labelBn: "2025", keywords: "2025", builtin: true, visible: true },
    { id: "emoji", labelEn: "😃", labelBn: "😃", keywords: "emoji,ইমোজি", builtin: true, visible: true },
    { id: "fifa", labelEn: "FIFA 2026", labelBn: "FIFA 2026", keywords: "fifa,fifa 2026", builtin: true, visible: true }
];
const HE_FILTER_SHAPE_TEMPLATES = [
    { id: "pill_frosted", nameEn: "Frosted Pill", nameBn: "ফ্রস্টেড পিল", radius: "999px", blur: 18, borderStyle: "1px solid", shadow: "0 6px 20px rgba(0,0,0,0.16)", extra: "" },
    { id: "soft_square", nameEn: "Soft Square Glass", nameBn: "সফট স্কয়ার গ্লাস", radius: "10px", blur: 18, borderStyle: "1px solid", shadow: "0 6px 18px rgba(0,0,0,0.16)", extra: "" },
    { id: "sharp_crystal", nameEn: "Sharp Crystal", nameBn: "শার্প ক্রিস্টাল", radius: "2px", blur: 20, borderStyle: "1px solid", shadow: "0 4px 16px rgba(0,0,0,0.18)", extra: "" },
    { id: "beveled_cut", nameEn: "Beveled Diamond Cut", nameBn: "বেভেলড ডায়মন্ড কাট", radius: "0px", blur: 18, borderStyle: "1px solid", shadow: "0 6px 18px rgba(0,0,0,0.18)", extra: "clip-path: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px);" },
    { id: "rhombus_slant", nameEn: "Slanted Rhombus", nameBn: "হেলানো রম্বস", radius: "6px", blur: 16, borderStyle: "1px solid", shadow: "0 6px 18px rgba(0,0,0,0.16)", extra: "transform: skewX(-12deg);" },
    { id: "rhombus_reverse", nameEn: "Reverse Slant", nameBn: "রিভার্স রম্বস", radius: "6px", blur: 16, borderStyle: "1px solid", shadow: "0 6px 18px rgba(0,0,0,0.16)", extra: "transform: skewX(12deg);" },
    { id: "double_rim", nameEn: "Double Rim Glass", nameBn: "ডাবল রিম গ্লাস", radius: "999px", blur: 20, borderStyle: "2px double", shadow: "0 0 0 3px rgba(255,255,255,0.14), 0 8px 20px rgba(0,0,0,0.18)", extra: "" },
    { id: "hex_cut", nameEn: "Hexagon Cut", nameBn: "হেক্সাগন কাট", radius: "0px", blur: 18, borderStyle: "1px solid", shadow: "0 6px 18px rgba(0,0,0,0.18)", extra: "clip-path: polygon(12px 0, calc(100% - 12px) 0, 100% 50%, calc(100% - 12px) 100%, 12px 100%, 0 50%); padding-left: 18px !important; padding-right: 18px !important;" },
    { id: "leaf_curve", nameEn: "Leaf Asymmetric", nameBn: "পাতা আকৃতি", radius: "22px 4px 22px 4px", blur: 18, borderStyle: "1px solid", shadow: "0 6px 20px rgba(0,0,0,0.16)", extra: "" },
    { id: "leaf_mirror", nameEn: "Mirror Leaf", nameBn: "মিরর পাতা", radius: "4px 22px 4px 22px", blur: 18, borderStyle: "1px solid", shadow: "0 6px 20px rgba(0,0,0,0.16)", extra: "" },
    { id: "ticket_notch", nameEn: "Ticket Notch", nameBn: "টিকিট নচ", radius: "8px", blur: 18, borderStyle: "1px dashed", shadow: "0 6px 16px rgba(0,0,0,0.16)", extra: "" },
    { id: "ultra_blur", nameEn: "Deep Frosted Mist", nameBn: "গভীর ঘোলাটে কাঁচ", radius: "18px", blur: 28, borderStyle: "1px solid", shadow: "inset 0 1px 0 rgba(255,255,255,0.35), 0 8px 24px rgba(0,0,0,0.18)", extra: "" },
    { id: "thin_wire", nameEn: "Hairline Wire Glass", nameBn: "সরু ওয়্যার গ্লাস", radius: "999px", blur: 12, borderStyle: "1px solid", shadow: "none", extra: "" },
    { id: "thick_frame", nameEn: "Bold Frame Glass", nameBn: "মোটা ফ্রেম গ্লাস", radius: "14px", blur: 18, borderStyle: "2px solid", shadow: "0 8px 20px rgba(0,0,0,0.18)", extra: "" },
    { id: "floating_3d", nameEn: "3D Floating Pill", nameBn: "থ্রিডি ফ্লোটিং পিল", radius: "999px", blur: 20, borderStyle: "1px solid", shadow: "0 10px 24px rgba(0,0,0,0.24), inset 0 2px 3px rgba(255,255,255,0.35)", extra: "" },
    { id: "inset_press", nameEn: "Inset Engraved", nameBn: "খোদাই করা গ্লাস", radius: "14px", blur: 16, borderStyle: "1px solid", shadow: "inset 0 2px 8px rgba(0,0,0,0.22)", extra: "" },
    { id: "top_arch", nameEn: "Top Arch Dome", nameBn: "টপ আর্চ ডোম", radius: "20px 20px 6px 6px", blur: 18, borderStyle: "1px solid", shadow: "0 6px 18px rgba(0,0,0,0.16)", extra: "" },
    { id: "bottom_arch", nameEn: "Bottom Bowl", nameBn: "বটম বোল", radius: "6px 6px 20px 20px", blur: 18, borderStyle: "1px solid", shadow: "0 6px 18px rgba(0,0,0,0.16)", extra: "" },
    { id: "octagon_prism", nameEn: "Octagon Prism", nameBn: "অষ্টভুজ প্রিজম", radius: "0px", blur: 20, borderStyle: "1px solid", shadow: "0 6px 18px rgba(0,0,0,0.18)", extra: "clip-path: polygon(8px 0, calc(100% - 8px) 0, 100% 8px, 100% calc(100% - 8px), calc(100% - 8px) 100%, 8px 100%, 0 calc(100% - 8px), 0 8px);" },
    { id: "shield_tag", nameEn: "Shield Badge", nameBn: "শিল্ড ব্যাজ", radius: "12px 12px 24px 24px", blur: 18, borderStyle: "1.5px solid", shadow: "0 8px 20px rgba(0,0,0,0.18)", extra: "" },
    { id: "ribbon_tail", nameEn: "Chevron Arrow", nameBn: "শেভরন অ্যারো", radius: "0px", blur: 18, borderStyle: "1px solid", shadow: "0 6px 18px rgba(0,0,0,0.16)", extra: "clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 50%, calc(100% - 10px) 100%, 0 100%, 8px 50%); padding-left: 16px !important; padding-right: 16px !important;" },
    { id: "dotted_halo", nameEn: "Dotted Halo", nameBn: "ডটেড হ্যালো", radius: "999px", blur: 18, borderStyle: "1.5px dotted", shadow: "0 6px 18px rgba(0,0,0,0.14)", extra: "" },
    { id: "crystal_mirror", nameEn: "Crystal Mirror", nameBn: "ক্রিস্টাল মিরর", radius: "16px", blur: 24, borderStyle: "1px solid", shadow: "inset 0 1px 1px rgba(255,255,255,0.45), 0 8px 22px rgba(0,0,0,0.18)", extra: "" },
    { id: "capsule_orbit", nameEn: "Orbit Ring Pill", nameBn: "অরবিট রিং পিল", radius: "999px", blur: 18, borderStyle: "1px solid", shadow: "0 0 0 2px rgba(255,255,255,0.22), 0 8px 22px rgba(0,0,0,0.18)", extra: "" },
    { id: "cyber_chamfer", nameEn: "Cyber Chamfer", nameBn: "সাইবার চ্যাম্ফার", radius: "0px", blur: 18, borderStyle: "1px solid", shadow: "0 6px 18px rgba(0,0,0,0.2)", extra: "clip-path: polygon(14px 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%, 0 14px);" },
    { id: "pill_minimal", nameEn: "Minimal Glass Pill", nameBn: "মিনিমাল গ্লাস পিল", radius: "999px", blur: 14, borderStyle: "1px solid", shadow: "0 4px 12px rgba(0,0,0,0.10)", extra: "" },
    { id: "soft_brick", nameEn: "Soft Brick", nameBn: "সফট ব্রিক", radius: "6px", blur: 18, borderStyle: "1px solid", shadow: "0 6px 16px rgba(0,0,0,0.16)", extra: "" },
    { id: "trapezoid_up", nameEn: "Trapezoid Frame", nameBn: "ট্রাপিজয়েড ফ্রেম", radius: "4px", blur: 18, borderStyle: "1px solid", shadow: "0 6px 18px rgba(0,0,0,0.16)", extra: "clip-path: polygon(8px 0, calc(100% - 8px) 0, 100% 100%, 0 100%); padding-left: 16px !important; padding-right: 16px !important;" },
    { id: "notch_corners", nameEn: "Corner Notched", nameBn: "কোণ কাটা গ্লাস", radius: "0px", blur: 20, borderStyle: "1px solid", shadow: "0 6px 18px rgba(0,0,0,0.18)", extra: "clip-path: polygon(6px 0, calc(100% - 6px) 0, 100% 6px, 100% calc(100% - 6px), calc(100% - 6px) 100%, 6px 100%, 0 calc(100% - 6px), 0 6px);" },
    { id: "diamond_pill", nameEn: "Diamond Edge Pill", nameBn: "ডায়মন্ড এজ পিল", radius: "28px 6px 28px 6px", blur: 20, borderStyle: "1.5px solid", shadow: "0 8px 22px rgba(0,0,0,0.18)", extra: "" },
    { id: "cloud_puff", nameEn: "Cloud Puff Glass", nameBn: "ক্লাউড পাফ গ্লাস", radius: "32px", blur: 26, borderStyle: "1px solid", shadow: "0 10px 28px rgba(0,0,0,0.16), inset 0 1px 0 rgba(255,255,255,0.4)", extra: "" },
    { id: "ridge_border", nameEn: "Ridge Frame Glass", nameBn: "রিজ ফ্রেম গ্লাস", radius: "14px", blur: 18, borderStyle: "2px ridge", shadow: "0 6px 18px rgba(0,0,0,0.16)", extra: "" },
    { id: "groove_frame", nameEn: "Groove Frame Glass", nameBn: "গ্রুভ ফ্রেম গ্লাস", radius: "14px", blur: 18, borderStyle: "2px groove", shadow: "0 6px 18px rgba(0,0,0,0.16)", extra: "" },
    { id: "tab_folder", nameEn: "Folder Tab", nameBn: "ফোল্ডার ট্যাব", radius: "14px 14px 0 0", blur: 18, borderStyle: "1px solid", shadow: "0 4px 14px rgba(0,0,0,0.14)", extra: "" },
    { id: "ticket_stub", nameEn: "Ticket Stub", nameBn: "টিকিট স্টাব", radius: "12px", blur: 18, borderStyle: "1.5px dashed", shadow: "0 6px 18px rgba(0,0,0,0.16)", extra: "" },
    { id: "pulse_float", nameEn: "Soft Pulse Float", nameBn: "সফট পালস ফ্লোট", radius: "999px", blur: 20, borderStyle: "1px solid", shadow: "0 8px 24px rgba(0,0,0,0.20)", extra: "animation: heSoftFloatPulse 3.2s ease-in-out infinite;" },
    { id: "tilt_badge", nameEn: "Gentle Tilt Badge", nameBn: "হালকা টিল্ট ব্যাজ", radius: "14px", blur: 18, borderStyle: "1px solid", shadow: "0 8px 20px rgba(0,0,0,0.18)", extra: "transform: rotate(-1.5deg);" },
    { id: "glass_slab", nameEn: "Thick Glass Slab", nameBn: "মোটা কাঁচের স্ল্যাব", radius: "12px", blur: 24, borderStyle: "1px solid", shadow: "0 12px 26px rgba(0,0,0,0.22), inset 0 1px 0 rgba(255,255,255,0.35)", extra: "" },
    { id: "aero_wing", nameEn: "Aero Wing", nameBn: "অ্যারো উইং", radius: "999px 12px 999px 12px", blur: 20, borderStyle: "1px solid", shadow: "0 8px 20px rgba(0,0,0,0.18)", extra: "" },
    { id: "prism_edge", nameEn: "Prism Edge", nameBn: "প্রিজম এজ", radius: "8px 24px 8px 24px", blur: 22, borderStyle: "1.5px solid", shadow: "0 8px 24px rgba(0,0,0,0.18)", extra: "" }
];

const HE_SEARCH_ICON_SVGS = {
    magnifier: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>',
    binoculars: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 10h4"/><path d="M19 7V4a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3"/><path d="M20 21a2 2 0 0 0 2-2v-3.851c0-1.39-2-2.962-2-4.829V8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v11a2 2 0 0 0 2 2z"/><path d="M 22 16 L 2 16"/><path d="M4 21a2 2 0 0 1-2-2v-3.851c0-1.39 2-2.962 2-4.829V8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2z"/><path d="M9 7V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v3"/></svg>',
    radar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4"/></svg>',
    sparkle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z"/></svg>',
    telescope: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44"/><path d="m13.56 11.747 4.332-.924"/><path d="m16 21-3.105-6.21"/><path d="M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z"/><path d="m6.158 8.633 1.114 4.456"/><path d="m8 21 3.105-6.21"/></svg>'
};

const HE_SEARCH_TEMPLATES = [
    { id: "pill_typing_cursor", nameEn: "Typing Cursor Pill", nameBn: "ব্লিঙ্কিং কার্সর টাইপিং পিল", radius: "999px", blur: 20, icon: "magnifier", anim: "typing", borderStyle: "1px solid" },
    { id: "binoculars_typing", nameEn: "Binoculars + Typing", nameBn: "দূরবীন আইকন + টাইপিং", radius: "999px", blur: 22, icon: "binoculars", anim: "typing", borderStyle: "1.5px solid" },
    { id: "binoculars_glass", nameEn: "Binoculars Frosted Pill", nameBn: "দূরবীন ফ্রস্টেড পিল", radius: "999px", blur: 20, icon: "binoculars", anim: "float", borderStyle: "1px solid" },
    { id: "square_typing", nameEn: "Square Glass + Typing", nameBn: "স্কয়ার গ্লাস + টাইপিং", radius: "10px", blur: 20, icon: "magnifier", anim: "typing", borderStyle: "1px solid" },
    { id: "beveled_binoculars", nameEn: "Beveled + Binoculars", nameBn: "বেভেলড কাট + দূরবীন", radius: "4px", blur: 20, icon: "binoculars", anim: "none", borderStyle: "1px solid", clip: "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)" },
    { id: "radar_scan", nameEn: "Radar Scan Pill", nameBn: "রাডার স্ক্যান পিল", radius: "999px", blur: 22, icon: "radar", anim: "spin", borderStyle: "1px solid" },
    { id: "sparkle_typing", nameEn: "Sparkle + Typing", nameBn: "স্পার্কেল + টাইপিং", radius: "22px", blur: 22, icon: "sparkle", anim: "typing", borderStyle: "1px solid" },
    { id: "telescope_glass", nameEn: "Telescope Discovery", nameBn: "টেলিস্কোপ গ্লাস", radius: "999px", blur: 20, icon: "telescope", anim: "float", borderStyle: "1px solid" },
    { id: "double_ring_pill", nameEn: "Double Ring Glass", nameBn: "ডাবল রিং গ্লাস", radius: "999px", blur: 22, icon: "magnifier", anim: "none", borderStyle: "2px double" },
    { id: "sharp_crystal_bar", nameEn: "Sharp Crystal Bar", nameBn: "শার্প ক্রিস্টাল বার", radius: "2px", blur: 20, icon: "magnifier", anim: "none", borderStyle: "1px solid" },
    { id: "leaf_search", nameEn: "Leaf Asymmetric Bar", nameBn: "পাতা আকৃতির সার্চ", radius: "26px 6px 26px 6px", blur: 20, icon: "sparkle", anim: "none", borderStyle: "1px solid" },
    { id: "mirror_leaf_search", nameEn: "Mirror Leaf Search", nameBn: "মিরর পাতা সার্চ", radius: "6px 26px 6px 26px", blur: 20, icon: "binoculars", anim: "none", borderStyle: "1px solid" },
    { id: "dashed_ticket_search", nameEn: "Dashed Ticket Bar", nameBn: "ড্যাশড টিকিট বার", radius: "14px", blur: 18, icon: "magnifier", anim: "typing", borderStyle: "1.5px dashed" },
    { id: "deep_mist_pill", nameEn: "Deep Frosted Mist", nameBn: "গভীর ঘোলাটে কাঁচ", radius: "999px", blur: 30, icon: "magnifier", anim: "pulse", borderStyle: "1px solid" },
    { id: "orbit_glow_search", nameEn: "Orbit Border Search", nameBn: "অরবিট বর্ডার সার্চ", radius: "999px", blur: 20, icon: "radar", anim: "typing", borderStyle: "1px solid" },
    { id: "rhombus_search", nameEn: "Slanted Rhombus Bar", nameBn: "হেলানো রম্বস বার", radius: "8px", blur: 18, icon: "magnifier", anim: "none", borderStyle: "1px solid", extraCss: "transform: skewX(-8deg);" },
    { id: "hex_search", nameEn: "Hexagon Cut Bar", nameBn: "হেক্সাগন কাট বার", radius: "0px", blur: 20, icon: "radar", anim: "none", borderStyle: "1px solid", clip: "polygon(16px 0, calc(100% - 16px) 0, 100% 50%, calc(100% - 16px) 100%, 16px 100%, 0 50%)" },
    { id: "floating_3d_bar", nameEn: "3D Floating Bar", nameBn: "থ্রিডি ফ্লোটিং বার", radius: "999px", blur: 22, icon: "binoculars", anim: "float", borderStyle: "1px solid" },
    { id: "inset_glass_bar", nameEn: "Engraved Glass Bar", nameBn: "খোদাই করা কাঁচ বার", radius: "18px", blur: 18, icon: "magnifier", anim: "none", borderStyle: "1px solid" },
    { id: "thin_wire_bar", nameEn: "Minimal Hairline Bar", nameBn: "মিনিমাল সরু বার", radius: "999px", blur: 12, icon: "magnifier", anim: "typing", borderStyle: "1px solid" },
    { id: "bold_frame_bar", nameEn: "Bold Glass Frame", nameBn: "মোটা ফ্রেম গ্লাস", radius: "16px", blur: 20, icon: "binoculars", anim: "none", borderStyle: "2px solid" },
    { id: "dotted_halo_bar", nameEn: "Dotted Halo Bar", nameBn: "ডটেড হ্যালো বার", radius: "999px", blur: 18, icon: "sparkle", anim: "none", borderStyle: "1.5px dotted" },
    { id: "ridge_search", nameEn: "Ridge Frame Bar", nameBn: "রিজ ফ্রেম বার", radius: "16px", blur: 18, icon: "magnifier", anim: "none", borderStyle: "2px ridge" },
    { id: "arch_top_search", nameEn: "Top Dome Search", nameBn: "টপ ডোম সার্চ", radius: "24px 24px 8px 8px", blur: 20, icon: "telescope", anim: "typing", borderStyle: "1px solid" },
    { id: "cloud_puff_search", nameEn: "Cloud Puff Search", nameBn: "ক্লাউড পাফ সার্চ", radius: "34px", blur: 28, icon: "sparkle", anim: "pulse", borderStyle: "1px solid" },
    { id: "octagon_search", nameEn: "Octagon Glass Bar", nameBn: "অষ্টভুজ গ্লাস বার", radius: "0px", blur: 20, icon: "radar", anim: "typing", borderStyle: "1px solid", clip: "polygon(10px 0, calc(100% - 10px) 0, 100% 10px, 100% calc(100% - 10px), calc(100% - 10px) 100%, 10px 100%, 0 calc(100% - 10px), 0 10px)" },
    { id: "shield_search", nameEn: "Shield Curve Bar", nameBn: "শিল্ড কার্ভ বার", radius: "14px 14px 26px 26px", blur: 20, icon: "binoculars", anim: "none", borderStyle: "1.5px solid" },
    { id: "aero_wing_search", nameEn: "Aero Wing Bar", nameBn: "অ্যারো উইং বার", radius: "999px 14px 999px 14px", blur: 22, icon: "telescope", anim: "float", borderStyle: "1px solid" },
    { id: "pulse_radar_search", nameEn: "Pulse Radar + Typing", nameBn: "পালস রাডার + টাইপিং", radius: "999px", blur: 22, icon: "radar", anim: "typing", borderStyle: "1.5px solid" },
    { id: "prism_crystal_search", nameEn: "Prism Crystal Bar", nameBn: "প্রিজম ক্রিস্টাল বার", radius: "10px 26px 10px 26px", blur: 24, icon: "sparkle", anim: "typing", borderStyle: "1.5px solid" }
];

const HE_BTT_ICON_SVGS = {
    arrow_up: '<svg viewBox="0 0 24 24"><path d="M12 19V5M5 12l7-7 7 7"/></svg>',
    winged_arrow: '<svg viewBox="0 0 24 24"><path d="M12 19V5M8 9l4-4 4 4"/><path d="M3 13c2.5-2.5 5-2 7-1M21 13c-2.5-2.5-5-2-7-1"/></svg>',
    double_chevron: '<svg viewBox="0 0 24 24"><path d="M17 11l-5-5-5 5M17 18l-5-5-5 5"/></svg>',
    triple_chevron: '<svg viewBox="0 0 24 24"><path d="M16 9l-4-4-4 4M16 14l-4-4-4 4M16 19l-4-4-4 4"/></svg>',
    rocket: '<svg viewBox="0 0 24 24"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/></svg>',
    feather_wing: '<svg viewBox="0 0 24 24"><path d="M12 20V4M6 10l6-6 6 6"/><path d="M4 16q4-3 8 0q4-3 8 0"/></svg>',
    paper_plane: '<svg viewBox="0 0 24 24"><path d="M12 3l8 17-8-4-8 4 8-17z"/></svg>',
    crown_up: '<svg viewBox="0 0 24 24"><path d="M12 18V6M7 11l5-5 5 5M5 20h14"/></svg>',
    spark_up: '<svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6M4 17l2-2M20 17l-2-2"/></svg>',
    orbit_up: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 16V8M8 12l4-4 4 4"/></svg>'
};

const HE_BTT_TEMPLATES = (function() {
    const shapes = [
        { s: "circle", nEn: "Circle", nBn: "গোল", r: "50%", clip: "" },
        { s: "squircle", nEn: "Squircle", nBn: "স্কুইর্কল", r: "16px", clip: "" },
        { s: "square", nEn: "Sharp Square", nBn: "স্কয়ার", r: "4px", clip: "" },
        { s: "diamond", nEn: "Diamond Cut", nBn: "ডায়মন্ড", r: "0px", clip: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" },
        { s: "hexagon", nEn: "Hexagon", nBn: "হেক্সাগন", r: "0px", clip: "polygon(25% 4%, 75% 4%, 100% 50%, 75% 96%, 25% 96%, 0% 50%)" }
    ];
    const styles = [
        { k: "winged_float", icon: "winged_arrow", anim: "heBttFly 2s ease-in-out infinite", lEn: "Winged Flying", lBn: "ডানাওয়ালা উড়ন্ত" },
        { k: "rocket_launch", icon: "rocket", anim: "heBttRocket 1.8s ease-in-out infinite", lEn: "Rocket Launch", lBn: "রকেট লঞ্চ" },
        { k: "double_bounce", icon: "double_chevron", anim: "heBttBounce 1.6s ease-in-out infinite", lEn: "Double Chevron", lBn: "ডাবল শেভরন" },
        { k: "triple_climb", icon: "triple_chevron", anim: "heBttBounce 1.4s ease-in-out infinite", lEn: "Triple Climb", lBn: "ট্রিপল ক্লাইম্ব" },
        { k: "feather_glide", icon: "feather_wing", anim: "heBttFly 2.2s ease-in-out infinite", lEn: "Feather Glide", lBn: "পালক গ্লাইড" },
        { k: "paper_jet", icon: "paper_plane", anim: "heBttRocket 2s ease-in-out infinite", lEn: "Paper Jet", lBn: "পেপার জেট" },
        { k: "spark_lift", icon: "spark_up", anim: "heSoftFloatPulse 2.4s ease-in-out infinite", lEn: "Spark Lift", lBn: "স্পার্ক লিফট" },
        { k: "orbit_ring", icon: "orbit_up", anim: "heBttBounce 2s ease-in-out infinite", lEn: "Orbit Ring", lBn: "অরবিট রিং" },
        { k: "crown_top", icon: "crown_up", anim: "heSoftFloatPulse 2.6s ease-in-out infinite", lEn: "Crown Top", lBn: "ক্রাউন টপ" },
        { k: "classic_glass", icon: "arrow_up", anim: "none", lEn: "Crystal Classic", lBn: "ক্রিস্টাল ক্লাসিক" }
    ];
    const out = [];
    styles.forEach(st => {
        shapes.forEach(sh => {
            out.push({
                id: `btt_${st.k}_${sh.s}`,
                nameEn: `${st.lEn} (${sh.nEn})`,
                nameBn: `${st.lBn} (${sh.nBn})`,
                icon: st.icon,
                anim: st.anim,
                radius: sh.r,
                clip: sh.clip
            });
        });
    });
    return out;
})();
const HE_DUAL_TEMPLATES = HE_FILTER_SHAPE_TEMPLATES.slice(0, 24);
(function expandHeDualTemplates() {
    const radii = ["4px", "10px", "16px", "22px", "999px", "24px 6px 24px 6px", "6px 24px 6px 24px", "18px 18px 4px 4px", "4px 4px 18px 18px", "30px"];
    const borders = ["1px solid", "2px solid", "1.5px dashed", "2px double", "1.5px dotted"];
    const blurs = [8, 14, 18, 22, 26];
    const accents = ["rgba(245,158,11,0.34)", "rgba(56,189,248,0.34)", "rgba(236,72,153,0.34)", "rgba(16,185,129,0.32)", "rgba(168,85,247,0.34)", "rgba(255,255,255,0.24)"];
    let n = HE_DUAL_TEMPLATES.length + 1;
    while (HE_DUAL_TEMPLATES.length < 54) {
        const i = HE_DUAL_TEMPLATES.length;
        HE_DUAL_TEMPLATES.push({
            id: "dual_pro_" + n,
            nameEn: "Pro Glass #" + n,
            nameBn: "প্রো গ্লাস #" + n,
            radius: radii[i % radii.length],
            blur: blurs[i % blurs.length],
            borderStyle: borders[i % borders.length],
            shadow: `0 10px 28px ${accents[i % accents.length]}, inset 0 1px 0 rgba(255,255,255,0.35)`,
            extra: i % 3 === 0 ? "letter-spacing:0.6px;" : ""
        });
        n++;
    }
})();
const HE_MENU_THANK_TEMPLATES = HE_FILTER_SHAPE_TEMPLATES.slice(0, 24);
const HE_TOP_MENU_TEMPLATES = (function() {
    const shapes = [
        { id: "pill", nEn: "Frosted Pill", nBn: "ফ্রস্টেড পিল", r: "999px", blur: 18, bs: "1px solid", sh: "0 6px 20px rgba(0,0,0,0.16)", ex: "" },
        { id: "squircle", nEn: "Squircle Glass", nBn: "স্কুইর্কল গ্লাস", r: "16px", blur: 18, bs: "1px solid", sh: "0 6px 18px rgba(0,0,0,0.16)", ex: "" },
        { id: "crystal", nEn: "Sharp Crystal", nBn: "শার্প ক্রিস্টাল", r: "4px", blur: 20, bs: "1px solid", sh: "0 4px 16px rgba(0,0,0,0.18)", ex: "" },
        { id: "bevel", nEn: "Beveled Cut", nBn: "বেভেলড কাট", r: "0px", blur: 18, bs: "1px solid", sh: "0 6px 18px rgba(0,0,0,0.18)", ex: "clip-path: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px);" },
        { id: "leaf", nEn: "Leaf Asymmetric", nBn: "পাতা আকৃতি", r: "22px 6px 22px 6px", blur: 18, bs: "1px solid", sh: "0 6px 20px rgba(0,0,0,0.16)", ex: "" },
        { id: "mirror", nEn: "Mirror Leaf", nBn: "মিরর পাতা", r: "6px 22px 6px 22px", blur: 18, bs: "1px solid", sh: "0 6px 20px rgba(0,0,0,0.16)", ex: "" },
        { id: "double", nEn: "Double Rim", nBn: "ডাবল রিম", r: "20px", blur: 20, bs: "2px double", sh: "0 0 0 3px rgba(255,255,255,0.14), 0 8px 20px rgba(0,0,0,0.18)", ex: "" },
        { id: "dome", nEn: "Top Dome", nBn: "টপ ডোম", r: "24px 24px 8px 8px", blur: 20, bs: "1px solid", sh: "0 6px 18px rgba(0,0,0,0.16)", ex: "" },
        { id: "shield", nEn: "Shield Curve", nBn: "শিল্ড কার্ভ", r: "10px 10px 24px 24px", blur: 18, bs: "1.5px solid", sh: "0 8px 20px rgba(0,0,0,0.18)", ex: "" },
        { id: "mist", nEn: "Deep Mist", nBn: "গভীর কুয়াশা", r: "18px", blur: 28, bs: "1px solid", sh: "inset 0 1px 0 rgba(255,255,255,0.35), 0 8px 24px rgba(0,0,0,0.18)", ex: "" }
    ];
    const styles = [
        { k: "classic", lEn: "Classic", lBn: "ক্লাসিক", bs: null, ex: "" },
        { k: "glow", lEn: "Neon Glow", lBn: "নিয়ন গ্লো", bs: "1.5px solid", ex: "box-shadow: 0 0 18px var(--glow-color), 0 8px 24px rgba(0,0,0,0.2);" },
        { k: "dashed", lEn: "Dashed Rim", lBn: "ড্যাশড রিম", bs: "1.5px dashed", ex: "" },
        { k: "dotted", lEn: "Dotted Halo", lBn: "ডটেড হ্যালো", bs: "1.5px dotted", ex: "" },
        { k: "slab", lEn: "3D Slab", lBn: "থ্রিডি স্ল্যাব", bs: "2px solid", ex: "box-shadow: 0 10px 26px rgba(0,0,0,0.24), inset 0 2px 3px rgba(255,255,255,0.35);" }
    ];
    const out = [];
    styles.forEach(st => {
        shapes.forEach(sh => {
            out.push({
                id: `menu_${st.k}_${sh.id}`,
                nameEn: `${sh.nEn} • ${st.lEn}`,
                nameBn: `${sh.nBn} • ${st.lBn}`,
                radius: sh.r,
                blur: sh.blur,
                borderStyle: st.bs || sh.bs,
                shadow: sh.sh,
                extra: st.ex || sh.ex
            });
        });
    });
    return out;
})();
function getHeFilterBarConfig() {
    return (typeof heLiveConfig !== "undefined" && Array.isArray(heLiveConfig.filterBar) && heLiveConfig.filterBar.length)
        ? heLiveConfig.filterBar
        : HE_DEFAULT_FILTERS.map(f => Object.assign({}, f));
}

function applyHeDynamicFilterBar() {
    const bar = document.getElementById("filterBar");
    if (!bar) return;
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const list = getHeFilterBarConfig();
    const activeF = (typeof currentFilter !== "undefined" && currentFilter) ? currentFilter : "all";
    bar.innerHTML = list.filter(f => f.visible !== false && !(Number(f.publishAt) > Date.now())).map(f => { /* v3.25 scheduled filter hidden until its time */
        const label = isBN ? (f.labelBn || f.labelEn || f.id) : (f.labelEn || f.labelBn || f.id);
        const isAct = (f.id === activeF) ? " active" : "";
        return `<button class="filter-btn${isAct}" data-filter="${String(f.id).replace(/"/g, "&quot;")}" onclick="applyFilter('${String(f.id).replace(/'/g, "\\'")}', this)">${label}</button>`;
    }).join("");
    renderHeFilterLivePreview();
}

/* ===== FILTER + CAPTION + DATE SHAPE TEMPLATES (SELECT -> OK) ===== */
let heFilterStyleSubTarget = "filterBtn";
let hePendingFilterTplId = "";

function selectHeFilterStyleSub(sub, btn) {
    heFilterStyleSubTarget = sub;
    hePendingFilterTplId = "";
    const btns = btn?.parentElement?.querySelectorAll(".he-wp-mode-tab");
    if (btns) btns.forEach(b => b.classList.remove("active"));
    if (btn) btn.classList.add("active");
    renderHeFilterStylePanel();
}
function renderHeFilterLivePreview() {
    const stage = document.getElementById("heFilterLivePreviewStage");
    if (!stage) return;
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const ui = (heLiveConfig && heLiveConfig.uiStyles) ? heLiveConfig.uiStyles : {};
    if (heFilterStyleSubTarget === "captionDate") {
        const cCfg = ui.captionDate || {};
        const cTpl = HE_FILTER_SHAPE_TEMPLATES.find(x => x.id === (hePendingFilterTplId || cCfg.templateId));
        const capCss = cTpl ? `border-radius:${cTpl.radius};backdrop-filter:blur(${cTpl.blur}px);border:${cTpl.borderStyle} currentColor;box-shadow:${cTpl.shadow};${cTpl.extra}` : "border-radius:12px;border:1px solid currentColor;";
        stage.innerHTML = `
            <div style="display:flex;flex-direction:column;align-items:center;gap:6px;width:100%;">
                <div style="padding:7px 14px;font-size:13px;font-weight:700;background:rgba(255,255,255,0.12);${capCss}">${isBN ? "হানি এন্টারটেইনমেন্ট স্পেশাল মোমেন্ট ✨" : "Honey Entertainment Special Moment ✨"}</div>
                <div style="padding:4px 11px;font-size:11px;font-weight:600;opacity:0.85;background:rgba(255,255,255,0.08);${capCss}">2026-12-05 • 6:30 PM</div>
            </div>
        `;
        return;
    }
    const list = getHeFilterBarConfig().filter(f => f.visible !== false && !(Number(f.publishAt) > Date.now())).slice(0, 5);
    const fCfg = ui.filterBtn || {};
    const fTpl = HE_FILTER_SHAPE_TEMPLATES.find(x => x.id === (hePendingFilterTplId || fCfg.templateId));
    const btnCss = fTpl ? `border-radius:${fTpl.radius};backdrop-filter:blur(${fTpl.blur}px);border:${fTpl.borderStyle} currentColor;box-shadow:${fTpl.shadow};${fTpl.extra}` : "border-radius:999px;border:1px solid currentColor;";
    stage.innerHTML = list.map((f, i) => `
        <span style="padding:6px 13px;font-size:12px;font-weight:700;display:inline-block;background:rgba(255,255,255,0.12);${btnCss}${i === 0 ? "box-shadow:0 0 0 1px currentColor;" : ""}">${isBN ? (f.labelBn || f.labelEn) : (f.labelEn || f.labelBn)}</span>
    `).join("");
}

function renderHeFilterStylePanel() {
    const grid = document.getElementById("heFilterStyleTemplatesGrid");
    const okBtn = document.getElementById("heBtnApplyFilterStyleOk");
    const lbl = document.getElementById("heFilterStylePendingLabel");
    if (!grid) return;
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const ui = (heLiveConfig && heLiveConfig.uiStyles) ? heLiveConfig.uiStyles : {};
    const curId = (ui[heFilterStyleSubTarget] && ui[heFilterStyleSubTarget].templateId) || "";
    grid.innerHTML = HE_FILTER_SHAPE_TEMPLATES.map(p => {
        const isSel = hePendingFilterTplId === p.id;
        const isApp = curId === p.id;
        return `
            <button type="button" class="he-tpl-chip ${isSel ? "selected" : ""} ${isApp ? "applied" : ""}" onclick="selectHeFilterTemplate('${p.id}')" style="border-radius:${p.radius};border-style:${p.borderStyle.replace(/^[0-9.]+px\s*/, "")};" title="${isBN ? p.nameBn : p.nameEn}">
                <span class="he-tpl-shape-mini" style="border-radius:${p.radius};border:${p.borderStyle} currentColor;${p.extra || ""}"></span>
                <span>${isBN ? p.nameBn : p.nameEn}</span>
                ${isApp ? '<small style="font-size:10px;opacity:0.85;">✓ Active</small>' : ""}
            </button>
        `;
    }).join("");
    if (okBtn) okBtn.disabled = !hePendingFilterTplId;
    if (lbl) {
        const selTpl = HE_FILTER_SHAPE_TEMPLATES.find(x => x.id === hePendingFilterTplId);
        lbl.textContent = selTpl ? (isBN ? `সিলেক্টেড: ${selTpl.nameBn} — সেভ করতে OK চাপুন` : `Selected: ${selTpl.nameEn} — Press OK to apply`) : (isBN ? "যেকোনো টেমপ্লেট সিলেক্ট করে OK চাপুন" : "Select any template, then press OK");
    }
    renderHeFilterLivePreview();
}
function selectHeFilterTemplate(tplId) {
    hePendingFilterTplId = tplId;
    renderHeFilterStylePanel();
}

async function confirmHeFilterStyleOk() {
    if (!hePendingFilterTplId) return;
    const tpl = HE_FILTER_SHAPE_TEMPLATES.find(x => x.id === hePendingFilterTplId);
    if (!tpl) return;
    if (!heLiveConfig.uiStyles || typeof heLiveConfig.uiStyles !== "object") heLiveConfig.uiStyles = {};
    const prev = heLiveConfig.uiStyles[heFilterStyleSubTarget]?.templateId || "default";
    heLiveConfig.uiStyles[heFilterStyleSubTarget] = { enabled: true, templateId: tpl.id };
    if (typeof logHeActivity === "function") {
        logHeActivity("Style", heFilterStyleSubTarget === "filterBtn" ? "Filter Bar Shape" : "Caption & Date Shape", tpl.nameEn, `${prev} -> ${tpl.id}`);
    }
    hePendingFilterTplId = "";
    renderHeAllDynamicCss();
    renderHeFilterStylePanel();
    const ok = await saveHeLiveConfig();
    showHeAdminFeedback(ok ? "✅ Shape template saved globally!" : getHeAdminLang().syncFail, ok);
}

async function heResetFilterCaptionStyle() {
    if (!heLiveConfig.uiStyles) heLiveConfig.uiStyles = {};
    delete heLiveConfig.uiStyles.filterBtn;
    delete heLiveConfig.uiStyles.captionDate;
    hePendingFilterTplId = "";
    if (typeof logHeActivity === "function") logHeActivity("Reset", "Filter & Caption Shape", "Default", "Reset to default shape");
    renderHeAllDynamicCss();
    renderHeFilterStylePanel();
    const ok = await saveHeLiveConfig();
    showHeAdminFeedback(ok ? "✅ Reset to default!" : getHeAdminLang().syncFail, ok);
}


/* ===== v3.27: filter photo selection incl. scheduled photos =====
   Scheduled (unpublished) photos are shown marked and selectable in every
   filter create/edit photo picker. Selecting one never publishes it early:
   only its assignedFilters change; publishAt is untouched, so it appears
   in the filter only after its own schedule time. */
function heFilterPhotoEntries327() {
    /* v3.29: scheduled photos FIRST (were buried at the end of the grid,
       so they looked missing), with publish time shown. */
    const bn = (typeof currentLang !== "undefined" && currentLang === "BN");
    const sched = [], out = [];
    const rawAdded = (typeof heLiveConfig !== "undefined" && heLiveConfig.addedPhotos) || [];
    const addedArr = Array.isArray(rawAdded) ? rawAdded : Object.values(rawAdded || {});
    addedArr.forEach((p, i) => {
        if (p && Number(p.publishAt) > Date.now()) sched.push({
            key: "s:" + i, img: p.img || "", cap: p.cap || "Photo",
            date: (bn ? "প্রকাশ: " : "Publishes: ") + (window.heSchedFmtDhaka322 ? window.heSchedFmtDhaka322(Number(p.publishAt)) : ""),
            time: bn ? "(ঢাকার সময়)" : "(Dhaka time)", scheduled: true,
            galleryIdx: -1, addedIdx: i,
            schedLabel: bn ? "⏳ শিডিউল" : "⏳ Scheduled"
        });
    });
    sched.sort((a, b) => Number(addedArr[a.addedIdx].publishAt) - Number(addedArr[b.addedIdx].publishAt));
    (window.galleryItems || []).forEach((p, i) => out.push({
        key: "g:" + i, img: p.img || "", cap: p.cap || "Photo",
        date: p.date || "", time: p.time || "", scheduled: false,
        galleryIdx: i, addedIdx: (typeof p._addedIdx === "number") ? p._addedIdx : -1
    }));
    return sched.concat(out);
}
function heFilterPhotoAssigned327(entry, fid) {
    if (!entry) return false;
    if (entry.addedIdx >= 0 && heLiveConfig.addedPhotos && heLiveConfig.addedPhotos[entry.addedIdx]) {
        const arr = heLiveConfig.addedPhotos[entry.addedIdx].assignedFilters;
        return Array.isArray(arr) && arr.includes(fid);
    }
    const item = (window.galleryItems || [])[entry.galleryIdx];
    if (!item) return false;
    const key = toHeSafeKey(item._baseKey || getHePhotoKey(item));
    const meta = (heLiveConfig.photoMeta && heLiveConfig.photoMeta[key]) || {};
    const arr = Array.isArray(item.assignedFilters || meta.assignedFilters) ? (item.assignedFilters || meta.assignedFilters) : [];
    return arr.includes(fid);
}
function heFilterPhotoSet327(entry, fid, on) {
    if (!entry) return;
    if (entry.addedIdx >= 0 && heLiveConfig.addedPhotos && heLiveConfig.addedPhotos[entry.addedIdx]) {
        const p = heLiveConfig.addedPhotos[entry.addedIdx];
        let arr = Array.isArray(p.assignedFilters) ? p.assignedFilters.slice() : [];
        arr = on ? (arr.includes(fid) ? arr : arr.concat(fid)) : arr.filter(x => x !== fid);
        p.assignedFilters = arr; /* publishAt untouched: no early publish */
        return;
    }
    const item = (window.galleryItems || [])[entry.galleryIdx];
    if (!item) return;
    if (!heLiveConfig.photoMeta || typeof heLiveConfig.photoMeta !== "object") heLiveConfig.photoMeta = {};
    const key = toHeSafeKey(item._baseKey || getHePhotoKey(item));
    const cur = heLiveConfig.photoMeta[key] || {};
    let arr = Array.isArray(cur.assignedFilters || item.assignedFilters) ? (cur.assignedFilters || item.assignedFilters).slice() : [];
    arr = on ? (arr.includes(fid) ? arr : arr.concat(fid)) : arr.filter(x => x !== fid);
    heLiveConfig.photoMeta[key] = { assignedFilters: arr, keywords: cur.keywords || item.keywords || "" };
}
window.heRenderFilterPhotoGrid327 = function (box, fid) {
    if (!box) return;
    const bn = (typeof currentLang !== "undefined" && currentLang === "BN");
    const entries = heFilterPhotoEntries327();
    box.innerHTML = '<div class="he-wizard-photo-grid" style="max-height:300px">' + entries.map(e => {
        const picked = heFilterPhotoAssigned327(e, fid);
        return `<button type="button" class="he-wizard-photo-card ${picked ? "is-picked" : ""}" data-fpkey="${e.key}" title="${bn ? "এই ফিল্টারে রাখতে/সরাতে চাপ দিন" : "Tap to add/remove from this filter"}">
            <img src="${String(e.img).replace(/"/g, "&quot;")}" alt="">
            ${e.scheduled ? `<div class="he-sched-badge327">${e.schedLabel}</div>` : ""}
            <div class="he-wizard-photo-cap">${String(e.cap).replace(/</g, "&lt;")}</div>
            <div class="he-wizard-photo-date">${String(e.date)} ${String(e.time)}</div>
        </button>`;
    }).join("") + "</div>";
    box.querySelectorAll("[data-fpkey]").forEach(btn => btn.addEventListener("click", async () => {
        const entry = entries.find(e => e.key === btn.dataset.fpkey);
        if (!entry) return;
        const on = !heFilterPhotoAssigned327(entry, fid);
        heFilterPhotoSet327(entry, fid, on);
        btn.classList.toggle("is-picked", on);
        if (typeof logHeActivity === "function") logHeActivity("Edit", "Filter Bar Photos", entry.cap,
            (on ? "Added to" : "Removed from") + " filter " + fid + (entry.scheduled ? " (scheduled photo, still unpublished)" : ""));
        applyHeLiveConfigToSite(heLiveConfig);
        const ok = await saveHeLiveConfig();
        showHeAdminFeedback(ok ? (bn ? "✅ সেভ হয়েছে!" : "✅ Saved!") : getHeAdminLang().syncFail, ok);
        window.heRenderFilterPhotoGrid327(box, fid);
    }));
};
function heToggleFilterPhotos327(idx, btn) {
    const f = heLiveConfig.filterBar && heLiveConfig.filterBar[idx];
    const box = document.getElementById("heFiltPhotos327_" + idx);
    if (!f || !box) return;
    const show = box.style.display === "none";
    box.style.display = show ? "block" : "none";
    if (show) window.heRenderFilterPhotoGrid327(box, f.id);
}

/* ===== STEP-BY-STEP ADD NEW FILTER WIZARD (+) ===== */
let heWizPickedPhotos = new Set();
let heWizSchedAt326 = 0;
function heWizSchedBtn326() {
    const b = document.getElementById("heWizSchedBtn326");
    if (!b) return;
    const bn = (typeof currentLang !== "undefined" && currentLang === "BN");
    b.textContent = heWizSchedAt326
        ? ("🕒 " + (window.heSchedFmtDhaka322 ? window.heSchedFmtDhaka322(heWizSchedAt326) : "") + (bn ? " (ঢাকার সময়) — বদলাতে চাপ দিন" : " (Dhaka time) — tap to change"))
        : (bn ? "🕒 শিডিউল (ঐচ্ছিক) — টাইম দিলে ওই সময়ে লাইভ হবে" : "🕒 Schedule (optional) — set a time to go live then");
    b.title = bn ? "ঐচ্ছিক শিডিউল: টাইম না দিলে এখনই লাইভ হবে" : "Optional schedule: no time = live immediately";
}
function heWizPickSched326() {
    if (typeof window.heOpenDtPicker323 !== "function") return;
    window.heOpenDtPicker323({ mode: "schedule", initialEpoch: heWizSchedAt326 || 0,
        onConfirm: function (epoch) { heWizSchedAt326 = epoch; heWizSchedBtn326(); },
        onCancel: function () { heWizSchedAt326 = 0; heWizSchedBtn326(); } });
}
function openHeFilterWizard() {
    heWizPickedPhotos = new Set();
    heWizSchedAt326 = 0;
    const m = document.getElementById("heFilterWizardModal");
    if (!m) return;
    document.getElementById("heWizNameEn").value = "";
    document.getElementById("heWizNameBn").value = "";
    document.getElementById("heWizKeywords").value = "";
    goHeWizStep(1);
    heWizSchedBtn326();
    m.classList.add("active");
}
function closeHeFilterWizard() {
    const m = document.getElementById("heFilterWizardModal");
    if (m) m.classList.remove("active");
}
function goHeWizStep(step, isSkipKw) {
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    if (step === 2) {
        const en = (document.getElementById("heWizNameEn")?.value || "").trim();
        const bn = (document.getElementById("heWizNameBn")?.value || "").trim();
        if (!en && !bn) return showHeAdminFeedback(isBN ? "ফিল্টারের নাম দিন!" : "Enter filter name!", false);
        renderHeWizPhotoGrid();
    }
    if (step === 4) {
        if (isSkipKw) document.getElementById("heWizKeywords").value = "";
        const sel = document.getElementById("heWizPositionSelect");
        const list = getHeFilterBarConfig();
        if (sel) {
            sel.innerHTML = list.map((f, i) => `<option value="${i}">${isBN ? `${f.labelBn || f.labelEn}-এর আগে` : `Before "${f.labelEn || f.labelBn}"`}</option>`).join("")
                + `<option value="${list.length}" selected>${isBN ? "সবার শেষে (End)" : "At the end"}</option>`;
        }
    }
    [1, 2, 3, 4].forEach(n => {
        const el = document.getElementById(`heWizStep${n}`);
        if (el) el.style.display = (n === step) ? "block" : "none";
    });
    heWizSchedBtn326();
    const tEl = document.getElementById("heWizTitle");
    if (tEl) tEl.textContent = isBN ? `➕ নতুন ফিল্টার তৈরি করুন (ধাপ ${step}/৪)` : `➕ Create New Filter (Step ${step}/4)`;
}
function renderHeWizPhotoGrid() {
    const grid = document.getElementById("heWizPhotoGrid");
    const cnt = document.getElementById("heWizPickedCount");
    if (!grid) return;
    grid.innerHTML = heFilterPhotoEntries327().map(e => {
        const picked = heWizPickedPhotos.has(e.key);
        return `
            <button type="button" class="he-wizard-photo-card ${picked ? "is-picked" : ""}" onclick="toggleHeWizPhoto('${e.key}')">
                <img src="${String(e.img || "").replace(/"/g, "&quot;")}" alt="">
                ${e.scheduled ? `<div class="he-sched-badge327">${e.schedLabel}</div>` : ""}
                <div class="he-wizard-photo-cap">${String(e.cap || "Photo").replace(/</g, "&lt;")}</div>
                <div class="he-wizard-photo-date">${String(e.date || "")} ${String(e.time || "")}</div>
            </button>
        `;
    }).join("");
    if (cnt) cnt.textContent = String(heWizPickedPhotos.size);
}
function toggleHeWizPhoto(key) {
    if (heWizPickedPhotos.has(key)) heWizPickedPhotos.delete(key);
    else heWizPickedPhotos.add(key);
    renderHeWizPhotoGrid();
}
async function publishHeWizardFilter() {
    const en = (document.getElementById("heWizNameEn")?.value || "").trim();
    const bn = (document.getElementById("heWizNameBn")?.value || "").trim();
    const kw = (document.getElementById("heWizKeywords")?.value || "").trim();
    const pos = Number(document.getElementById("heWizPositionSelect")?.value);
    if (!Array.isArray(heLiveConfig.filterBar) || !heLiveConfig.filterBar.length) {
        heLiveConfig.filterBar = HE_DEFAULT_FILTERS.map(f => Object.assign({}, f));
    }
    const baseName = en || bn;
    const slug = "custom-" + baseName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + "-" + Date.now().toString(36).slice(-4);
    const newFilter = { id: slug, labelEn: en || bn, labelBn: bn || en, keywords: kw, builtin: false, visible: true };
    if (heWizSchedAt326 > Date.now()) newFilter.publishAt = heWizSchedAt326;
    else if (heWizSchedAt326 > 0) {
        return showHeAdminFeedback((typeof currentLang !== "undefined" && currentLang === "BN")
            ? "⚠️ শিডিউলের সময় অতীতে — ভবিষ্যতের সময় বেছে নিন, ফিল্টার প্রকাশ হয়নি।"
            : "⚠️ Schedule time is in the past — pick a future time. Filter was NOT published.", false);
    }
    const insertAt = (!isNaN(pos) && pos >= 0 && pos <= heLiveConfig.filterBar.length) ? pos : heLiveConfig.filterBar.length;
    heLiveConfig.filterBar.splice(insertAt, 0, newFilter);

    if (heWizPickedPhotos.size > 0) {
        const entries327 = heFilterPhotoEntries327();
        heWizPickedPhotos.forEach(key => {
            const entry = entries327.find(e => e.key === key);
            if (entry) heFilterPhotoSet327(entry, slug, true); /* scheduled stays unpublished */
        });
    }

    if (typeof logHeActivity === "function") {
        logHeActivity(newFilter.publishAt ? "Schedule" : "Add", "Filter Bar (Wizard)", newFilter.labelEn,
            newFilter.publishAt
                ? `Scheduled at #${insertAt + 1} with ${heWizPickedPhotos.size} photo(s) — publishes ${window.heSchedFmtDhaka322 ? window.heSchedFmtDhaka322(newFilter.publishAt) : ""} (Dhaka)`
                : `Added at #${insertAt + 1} with ${heWizPickedPhotos.size} photo(s)`);
    }
    closeHeFilterWizard();
    applyHeLiveConfigToSite(heLiveConfig);
    renderHeFiltersManager();
    const ok = await saveHeLiveConfig();
    const bn326 = (typeof currentLang !== "undefined" && currentLang === "BN");
    showHeAdminFeedback(ok
        ? (newFilter.publishAt
            ? (bn326 ? `🕒 ফিল্টার শিডিউল হয়েছে — ${window.heSchedFmtDhaka322(newFilter.publishAt)}-এ লাইভ হবে (ঢাকার সময়)।` : `🕒 Filter scheduled — goes live ${window.heSchedFmtDhaka322(newFilter.publishAt)} (Dhaka time).`)
            : "✅ New filter published globally!")
        : getHeAdminLang().syncFail, ok);
    if (typeof window.heRenderSchedFilters325 === "function") window.heRenderSchedFilters325();
    if (typeof window.heSchedArmTimer322 === "function") window.heSchedArmTimer322();
}

/* ===== EXISTING FILTER ROW MANAGEMENT ===== */
function renderHeFiltersManager() {
    const box = document.getElementById("heFiltersListWrap");
    if (!box) return;
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    if (!Array.isArray(heLiveConfig.filterBar) || !heLiveConfig.filterBar.length) {
        heLiveConfig.filterBar = HE_DEFAULT_FILTERS.map(f => Object.assign({}, f));
    }
    const list = heLiveConfig.filterBar;
    box.innerHTML = list.map((f, idx) => {
        const posOpts = list.map((_, pIdx) => `<option value="${pIdx}" ${pIdx === idx ? "selected" : ""}>${isBN ? `পজিশন #${pIdx + 1}` : `Position #${pIdx + 1}`}</option>`).join("");
        return `
        <div class="he-filter-row" data-idx="${idx}">
            <div class="he-filter-row-top">
                <span class="he-filter-pos-badge">#${idx + 1} (${f.id})</span>
                <div class="he-filter-row-btns">
                    <select class="he-select" style="width:auto;padding:4px 10px;font-size:12px;" onchange="heMoveFilterTo(${idx}, Number(this.value))" title="${isBN ? "পজিশন পরিবর্তন করুন" : "Change Filter Position"}">${posOpts}</select>
                    ${f.builtin ? "" : `<button type="button" class="he-mini-btn danger" onclick="heDeleteCustomFilter(${idx})" title="${isBN ? "ফিল্টার ডিলিট করুন" : "Delete Custom Filter"}">🗑️</button>`}
                </div>
            </div>
            <div class="he-field-grid two-col">
                <div><label class="he-label">${isBN ? "ইংরেজি নাম (EN)" : "English Label"}</label><input type="text" class="he-input" id="heFiltEn_${idx}" value="${String(f.labelEn || "").replace(/"/g, "&quot;")}"></div>
                <div><label class="he-label">${isBN ? "বাংলা নাম (BN)" : "Bangla Label"}</label><input type="text" class="he-input" id="heFiltBn_${idx}" value="${String(f.labelBn || "").replace(/"/g, "&quot;")}"></div>
            </div>
            <div style="margin-top:6px;">
                <label class="he-label">${isBN ? "সার্চ কিওয়ার্ড (কমা দিয়ে)" : "Search Keywords (comma-separated)"}</label>
                <div class="he-action-btn-row" style="margin-top:2px;">
                    <input type="text" class="he-input" id="heFiltKw_${idx}" value="${String(f.keywords || "").replace(/"/g, "&quot;")}" placeholder="e.g. romantic, love, honey">
                    <button type="button" class="he-btn-primary" style="width:auto;padding:8px 14px;" onclick="heSaveFilterRow(${idx})" title="${isBN ? "ফিল্টার সেভ করুন" : "Save Filter"}">${isBN ? "সেভ" : "Save"}</button>
                    <button type="button" class="he-mini-btn" onclick="heToggleFilterPhotos327(${idx}, this)" title="${isBN ? "এই ফিল্টারের ছবি বেছে নিন (শিডিউল ছবিসহ)" : "Select photos for this filter (scheduled included)"}">🖼️ ${isBN ? "ছবি" : "Photos"}</button>
                </div>
            </div>
            <div id="heFiltPhotos327_${idx}" style="display:none"></div>
        </div>
        `;
    }).join("");
    renderHeFilterStylePanel();
    renderHePhotoFilterAssignList();
}

async function heMoveFilterTo(fromIdx, toIdx) {
    const list = heLiveConfig.filterBar || [];
    if (fromIdx === toIdx || toIdx < 0 || toIdx >= list.length) return;
    const [moved] = list.splice(fromIdx, 1);
    list.splice(toIdx, 0, moved);
    if (typeof logHeActivity === "function") logHeActivity("Reorder", "Filter Bar", moved.labelEn || moved.id, `Position #${fromIdx + 1} -> #${toIdx + 1}`);
    applyHeDynamicFilterBar();
    renderHeFiltersManager();
    const ok = await saveHeLiveConfig();
    showHeAdminFeedback(ok ? "✅ Filter position updated!" : getHeAdminLang().syncFail, ok);
}
function renderHePhotoFilterAssignList() {
    const sel = document.getElementById("heAssignPhotoSelect");
    const checks = document.getElementById("heAssignFilterCheckboxes");
    const kwInp = document.getElementById("heAssignPhotoKeywords");
    if (!sel || !checks || !kwInp || !window.galleryItems) return;
    const prevIdx = Number(sel.value) || 0;
    sel.innerHTML = window.galleryItems.map((p, i) => `<option value="${i}">#${i + 1}: ${(p.cap || "Photo").substring(0, 38)}</option>`).join("");
    if (prevIdx < window.galleryItems.length) sel.value = String(prevIdx);
    const item = window.galleryItems[Number(sel.value) || 0];
    if (!item) return;
    const key = toHeSafeKey(getHePhotoKey(item));
    const meta = (heLiveConfig.photoMeta && heLiveConfig.photoMeta[key]) ? heLiveConfig.photoMeta[key] : {};
    const assigned = Array.isArray(item.assignedFilters || meta.assignedFilters) ? (item.assignedFilters || meta.assignedFilters) : [];
    kwInp.value = item.keywords || meta.keywords || "";
    const filters = getHeFilterBarConfig().filter(f => f.id !== "all");
    checks.innerHTML = filters.map(f => `
        <label class="he-check-row" style="margin:0;padding:5px 10px;border-radius:999px;background:rgba(128,128,128,0.12);">
            <input type="checkbox" class="he-assign-filt-cb" value="${String(f.id).replace(/"/g, "&quot;")}" ${assigned.includes(f.id) ? "checked" : ""}>
            <span>${f.labelEn || f.id}</span>
        </label>
    `).join("");
}

async function heMoveFilter(idx, dir) {
    const list = heLiveConfig.filterBar || [];
    const target = idx + dir;
    if (target < 0 || target >= list.length) return;
    const [moved] = list.splice(idx, 1);
    list.splice(target, 0, moved);
    if (typeof logHeActivity === "function") logHeActivity("Reorder", "Filter Bar", moved.labelEn || moved.id, `Position #${idx + 1} -> #${target + 1}`);
    applyHeDynamicFilterBar();
    renderHeFiltersManager();
    const ok = await saveHeLiveConfig();
    showHeAdminFeedback(ok ? "✅ Filter order updated!" : getHeAdminLang().syncFail, ok);
}

async function heToggleFilterVis(idx, visible) {
    const f = heLiveConfig.filterBar && heLiveConfig.filterBar[idx];
    if (!f) return;
    const oldVal = f.visible !== false;
    f.visible = !!visible;
    if (typeof logHeActivity === "function") logHeActivity("Edit", "Filter Bar", f.labelEn || f.id, `Visibility: ${oldVal} -> ${f.visible}`);
    applyHeDynamicFilterBar();
    const ok = await saveHeLiveConfig();
    showHeAdminFeedback(ok ? "✅ Filter visibility updated!" : getHeAdminLang().syncFail, ok);
}

async function heSaveFilterRow(idx) {
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const f = heLiveConfig.filterBar && heLiveConfig.filterBar[idx];
    if (!f) return;
    const enVal = (document.getElementById(`heFiltEn_${idx}`)?.value || "").trim();
    const bnVal = (document.getElementById(`heFiltBn_${idx}`)?.value || "").trim();
    const kwVal = (document.getElementById(`heFiltKw_${idx}`)?.value || "").trim();
    if (!enVal && !bnVal) return showHeAdminFeedback(isBN ? "ফিল্টারের নাম খালি রাখা যাবে না!" : "Filter label cannot be empty!", false);
    const before = `${f.labelEn} / ${f.labelBn}`;
    f.labelEn = enVal || f.labelEn;
    f.labelBn = bnVal || f.labelEn;
    f.keywords = kwVal;
    if (typeof logHeActivity === "function") logHeActivity("Edit", "Filter Bar", f.id, `${before} -> ${f.labelEn} / ${f.labelBn}`);
    applyHeDynamicFilterBar();
    renderHeFiltersManager();
    const ok = await saveHeLiveConfig();
    showHeAdminFeedback(ok ? "✅ Filter updated & synced!" : getHeAdminLang().syncFail, ok);
}

async function heDeleteCustomFilter(idx) {
    const list = heLiveConfig.filterBar || [];
    const f = list[idx];
    if (!f || f.builtin) return;
    list.splice(idx, 1);
    if (typeof logHeActivity === "function") logHeActivity("Delete", "Filter Bar", f.labelEn || f.id, "Removed custom filter");
    applyHeDynamicFilterBar();
    renderHeFiltersManager();
    const ok = await saveHeLiveConfig();
    showHeAdminFeedback(ok ? "✅ Custom filter deleted!" : getHeAdminLang().syncFail, ok);
}
async function heSavePhotoFilterMeta() {
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const sel = document.getElementById("heAssignPhotoSelect");
    const kwInp = document.getElementById("heAssignPhotoKeywords");
    if (!sel || !window.galleryItems) return;
    const item = window.galleryItems[Number(sel.value) || 0];
    if (!item) return;

    const safeKey = toHeSafeKey(item._baseKey || getHePhotoKey(item));
    const prevMeta = (heLiveConfig.photoMeta && heLiveConfig.photoMeta[safeKey]) ? heLiveConfig.photoMeta[safeKey] : {};
    const prevFilters = Array.isArray(item.assignedFilters || prevMeta.assignedFilters) ? (item.assignedFilters || prevMeta.assignedFilters) : [];
    const prevKeywords = String(item.keywords || prevMeta.keywords || "").trim();

    const assigned = Array.from(document.querySelectorAll(".he-assign-filt-cb:checked")).map(cb => cb.value);
    const keywords = (kwInp?.value || "").trim();

    if (typeof item._addedIdx === "number" && heLiveConfig.addedPhotos[item._addedIdx]) {
        heLiveConfig.addedPhotos[item._addedIdx].assignedFilters = assigned;
        heLiveConfig.addedPhotos[item._addedIdx].keywords = keywords;
    } else {
        if (!heLiveConfig.photoMeta || typeof heLiveConfig.photoMeta !== "object") heLiveConfig.photoMeta = {};
        heLiveConfig.photoMeta[safeKey] = { assignedFilters: assigned, keywords };
    }

    const kwDiff = (typeof buildHeKeywordDiff === "function") ? buildHeKeywordDiff(prevKeywords, keywords) : null;
    const editDiffs = [];
    if (prevFilters.join(", ") !== assigned.join(", ")) {
        editDiffs.push({
            label: isBN ? "ফিল্টার" : "Filters",
            before: prevFilters.join(", ") || "All",
            after: assigned.join(", ") || "All"
        });
    }
    if (prevKeywords !== keywords) {
        editDiffs.push({
            label: isBN ? "কিওয়ার্ড (সম্পূর্ণ)" : "Keywords (Full)",
            before: prevKeywords || "—",
            after: keywords || "—"
        });
    }
    if (typeof logHeActivity === "function") {
        logHeActivity(
            "Edit",
            "Photo Filters & Keywords",
            item.cap || "Gallery Photo",
            `Filters: [${assigned.join(", ") || "All"}] | Keywords (${kwDiff ? kwDiff.after.length : 0}): ${keywords || "—"}`,
            {
                previewImg: item.img || "",
                keywords: keywords,
                keywordDiff: kwDiff,
                editDiffs: editDiffs
            }
        );
    }
    applyHeLiveConfigToSite(heLiveConfig);
    const ok = await saveHeLiveConfig();
    showHeAdminFeedback(ok ? (isBN ? "✅ ছবির ফিল্টার ও সব কিওয়ার্ড সেভ হয়েছে!" : "✅ Photo filters & all hidden keywords saved!") : getHeAdminLang().syncFail, ok);
}
/* ===== DUAL BUTTON SHAPE TEMPLATES (SELECT -> OK) ===== */
let hePendingDualTplId = "";
function renderHeDualLivePreview() {
    const stage = document.getElementById("heDualLivePreviewStage");
    if (!stage) return;
    const cfg = (heLiveConfig && heLiveConfig.dualBtnStyle) ? heLiveConfig.dualBtnStyle : {};
    const tpl = HE_DUAL_TEMPLATES.find(x => x.id === (hePendingDualTplId || cfg.templateId));
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const lTxt = isBN ? (cfg.leftTextBn || "সম্পূর্ণ পর্ব দেখুন") : (cfg.leftTextEn || "Watch Full Episode");
    const rTxt = isBN ? (cfg.rightTextBn || "বাহুবলী 2D") : (cfg.rightTextEn || "BAAHUBALI 2D");
    const kTxt = isBN ? (cfg.rockTextBn || "রক সং") : (cfg.rockTextEn || "Rock Song");
    const css = tpl ? `border-radius:${tpl.radius};backdrop-filter:blur(${tpl.blur}px);border:${tpl.borderStyle} currentColor;box-shadow:${tpl.shadow};${tpl.extra}` : "border-radius:999px;border:1px solid currentColor;";
    stage.innerHTML = `
        <div style="display:inline-flex;align-items:center;padding:8px 14px;gap:10px;background:rgba(255,255,255,0.12);font-size:12px;font-weight:800;flex-wrap:wrap;justify-content:center;${css}">
            <span>▶ ${String(lTxt).replace(/</g, "&lt;")}</span>
            <span style="opacity:0.45;">|</span>
            <span>⚔️ ${String(rTxt).replace(/</g, "&lt;")}</span>
            <span style="opacity:0.45;">|</span>
            <span>🎸 ${String(kTxt).replace(/</g, "&lt;")}</span>
        </div>
    `;
}
function renderHeDualBtnPanel() {
    const grid = document.getElementById("heDualBtnTemplatesGrid");
    const okBtn = document.getElementById("heBtnApplyDualOk");
    const lbl = document.getElementById("heDualPendingLabel");
    const cfg = (heLiveConfig && heLiveConfig.dualBtnStyle) ? heLiveConfig.dualBtnStyle : {};
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    if (grid) {
        grid.innerHTML = HE_DUAL_TEMPLATES.map(p => {
            const isSel = hePendingDualTplId === p.id;
            const isApp = cfg.templateId === p.id;
            return `
                <button type="button" class="he-tpl-chip ${isSel ? "selected" : ""} ${isApp ? "applied" : ""}" onclick="selectHeDualTemplate('${p.id}')" style="border-radius:${p.radius};border-style:${p.borderStyle.replace(/^[0-9.]+px\s*/, "")};" title="${isBN ? p.nameBn : p.nameEn}">
                    <span class="he-tpl-shape-mini" style="border-radius:${p.radius};border:${p.borderStyle} currentColor;${p.extra || ""}"></span>
                    <span>${isBN ? p.nameBn : p.nameEn}</span>
                    ${isApp ? '<small style="font-size:10px;opacity:0.85;">✓ Active</small>' : ""}
                </button>
            `;
        }).join("");
    }
    if (okBtn) okBtn.disabled = !hePendingDualTplId;
    if (lbl) {
        const selTpl = HE_DUAL_TEMPLATES.find(x => x.id === hePendingDualTplId);
        lbl.textContent = selTpl ? (isBN ? `সিলেক্টেড: ${selTpl.nameBn} — সেভ করতে OK চাপুন` : `Selected: ${selTpl.nameEn} — Press OK to apply`) : (isBN ? "যেকোনো টেমপ্লেট সিলেক্ট করে OK চাপুন" : "Select any template, then press OK");
    }
    const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v !== undefined ? v : ""; };
    setVal("heDualLeftEn", cfg.leftTextEn || "");
    setVal("heDualLeftBn", cfg.leftTextBn || "");
    setVal("heDualRightEn", cfg.rightTextEn || "");
    setVal("heDualRightBn", cfg.rightTextBn || "");
    setVal("heDualRockEn", cfg.rockTextEn || "");
    setVal("heDualRockBn", cfg.rockTextBn || "");
    renderHeDualLivePreview();
}
function selectHeDualTemplate(tplId) {
    hePendingDualTplId = tplId;
    renderHeDualBtnPanel();
}

async function confirmHeDualStyleOk() {
    if (!hePendingDualTplId) return;
    const p = HE_DUAL_TEMPLATES.find(x => x.id === hePendingDualTplId);
    if (!p) return;
    const prev = heLiveConfig.dualBtnStyle?.templateId || "default";
    heLiveConfig.dualBtnStyle = Object.assign({}, heLiveConfig.dualBtnStyle || {}, { enabled: true, templateId: p.id });
    if (typeof logHeActivity === "function") logHeActivity("Style", "Dual Button Shape", p.nameEn, `${prev} -> ${p.id}`);
    hePendingDualTplId = "";
    applyHeDualButtonStyle();
    renderHeDualBtnPanel();
    const ok = await saveHeLiveConfig();
    showHeAdminFeedback(ok ? "✅ Dual Button shape saved globally!" : getHeAdminLang().syncFail, ok);
}
async function heSaveDualBtnTexts() {
    const leftTextEn = (document.getElementById("heDualLeftEn")?.value || "").trim();
    const leftTextBn = (document.getElementById("heDualLeftBn")?.value || "").trim();
    const rightTextEn = (document.getElementById("heDualRightEn")?.value || "").trim();
    const rightTextBn = (document.getElementById("heDualRightBn")?.value || "").trim();
    const rockTextEn = (document.getElementById("heDualRockEn")?.value || "").trim();
    const rockTextBn = (document.getElementById("heDualRockBn")?.value || "").trim();
    heLiveConfig.dualBtnStyle = Object.assign({}, heLiveConfig.dualBtnStyle || {}, { leftTextEn, leftTextBn, rightTextEn, rightTextBn, rockTextEn, rockTextBn });
    if (typeof logHeActivity === "function") logHeActivity("Edit", "Triple Button Text", "Button Labels", `${leftTextEn || "Default"} | ${rightTextEn || "Default"} | ${rockTextEn || "Default"}`);
    applyHeDualButtonStyle();
    renderHeDualBtnPanel();
    const ok = await saveHeLiveConfig();
    showHeAdminFeedback(ok ? "✅ Button labels saved!" : getHeAdminLang().syncFail, ok);
}

async function heResetDualBtnStyle() {
    heLiveConfig.dualBtnStyle = { enabled: false };
    hePendingDualTplId = "";
    if (typeof logHeActivity === "function") logHeActivity("Reset", "Triple Button", "Button Style", "Reset to default");
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const l = document.getElementById("fullEpisodeBtnText");
    const r = document.getElementById("homeBaahubaliBtnText");
    const k = document.getElementById("homeRockSongBtnText");
    if (l) l.textContent = isBN ? "সম্পূর্ণ পর্ব দেখুন" : "Watch Full Episode";
    if (r) r.textContent = isBN ? "বাহুবলী 2D" : "BAAHUBALI 2D";
    if (k) k.textContent = isBN ? "রক সং" : "Rock Song";
    applyHeDualButtonStyle();
    renderHeDualBtnPanel();
    const ok = await saveHeLiveConfig();
    showHeAdminFeedback(ok ? "✅ Button style reset to default!" : getHeAdminLang().syncFail, ok);
}

function applyHeDualButtonStyle() {
    const cfg = (typeof heLiveConfig !== "undefined" && heLiveConfig.dualBtnStyle) ? heLiveConfig.dualBtnStyle : {};
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const leftEl = document.getElementById("fullEpisodeBtnText");
    const rightEl = document.getElementById("homeBaahubaliBtnText");
    const rockEl = document.getElementById("homeRockSongBtnText");
    if (leftEl && (cfg.leftTextEn || cfg.leftTextBn)) leftEl.textContent = isBN ? (cfg.leftTextBn || cfg.leftTextEn) : (cfg.leftTextEn || cfg.leftTextBn);
    if (rightEl && (cfg.rightTextEn || cfg.rightTextBn)) rightEl.textContent = isBN ? (cfg.rightTextBn || cfg.rightTextEn) : (cfg.rightTextEn || cfg.rightTextBn);
    if (rockEl && (cfg.rockTextEn || cfg.rockTextBn)) rockEl.textContent = isBN ? (cfg.rockTextBn || cfg.rockTextEn) : (cfg.rockTextEn || cfg.rockTextBn);
    renderHeAllDynamicCss();
    if (typeof fitHeTripleSwitchText === "function") setTimeout(fitHeTripleSwitchText, 40);
}
/* ===== UI STYLES: SEARCH BAR (30), BACK-TO-TOP (50), TOP MENU (24), THANK YOU BAR (24) ===== */
let heActiveUiTarget = "searchBar";
let hePendingUiTplId = "";
function selectHeUiTarget(target, btn) {
    heActiveUiTarget = target;
    hePendingUiTplId = "";
    hePendingNewBadgePos = "";
    hePendingNewBadgeColor = "";
    document.querySelectorAll("#heUiTargetTabs .he-wp-mode-tab").forEach(b => b.classList.remove("active"));
    if (btn) btn.classList.add("active");
    renderHeUiStylesPanel();
}
function toggleHeSearchPlaceholderEditor() {
    const box = document.getElementById("heSearchPlaceholderEditorBox");
    if (!box) return;
    const isOpen = box.style.display === "block";
    box.style.display = isOpen ? "none" : "block";
    if (!isOpen && heLiveConfig) {
        document.getElementById("heSearchPhEn").value = heLiveConfig.searchPlaceholderEn || "Search by emoji or text...";
        document.getElementById("heSearchPhBn").value = heLiveConfig.searchPlaceholderBn || "ইমোজি বা লেখা দিয়ে সার্চ করুন...";
    }
}
const HE_SEARCH_TEXT_ANIM_TEMPLATES = [
    { id: "typing_caret", nameEn: "1. Classic Typewriter", nameBn: "১. ক্লাসিক টাইপরাইটার", mode: "typing", speed: 80 },
    { id: "fast_type", nameEn: "2. Rapid Snap Type", nameBn: "২. দ্রুত স্ন্যাপ টাইপ", mode: "typing", speed: 38 },
    { id: "smooth_type", nameEn: "3. Smooth Typewriter", nameBn: "৩. স্মুথ টাইপরাইটার", mode: "smooth_typing", speed: 55 },
    { id: "word_pop", nameEn: "4. Word-by-Word Pop", nameBn: "৪. শব্দে শব্দে পপ", mode: "word_pop", speed: 380 },
    { id: "word_cycle", nameEn: "5. Single Word Spotlight", nameBn: "৫. এক শব্দ স্পটলাইট", mode: "word_cycle", speed: 650 },
    { id: "caret_slide", nameEn: "6. Caret Reveal Slide", nameBn: "৬. কার্সর স্লাইড রিভিল", mode: "caret_slide", speed: 45 },
    { id: "letter_wave", nameEn: "7. Letter Wave Bounce", nameBn: "৭. অক্ষর ওয়েভ বাউন্স", mode: "letter_wave" },
    { id: "pulse_blink", nameEn: "8. Soft Pulse Blink", nameBn: "৮. নরম পালস ব্লিঙ্ক", mode: "css", cssAnim: "hePhPulseBlink 2.0s ease-in-out infinite" },
    { id: "slide_up", nameEn: "9. Slide Up Reveal", nameBn: "৯. নিচ থেকে স্লাইড", mode: "css", cssAnim: "hePhSlideUp 2.4s ease-in-out infinite" },
    { id: "slide_down", nameEn: "10. Slide Down Drop", nameBn: "১০. উপর থেকে ড্রপ", mode: "css", cssAnim: "hePhSlideDown 2.4s ease-in-out infinite" },
    { id: "slide_left", nameEn: "11. Glide From Right", nameBn: "১১. ডান থেকে স্লাইড", mode: "css", cssAnim: "hePhSlideLeft 2.5s ease-in-out infinite" },
    { id: "slide_right", nameEn: "12. Glide From Left", nameBn: "১২. বাম থেকে স্লাইড", mode: "css", cssAnim: "hePhSlideRight 2.5s ease-in-out infinite" },
    { id: "fade_wave", nameEn: "13. Letter Spacing Breathe", nameBn: "১৩. লেটার স্পেসিং ওয়েভ", mode: "css", cssAnim: "hePhFadeWave 2.6s ease-in-out infinite" },
    { id: "shimmer_glow", nameEn: "14. Neon Glow Pulse", nameBn: "১৪. নিয়ন গ্লো পালস", mode: "css", cssAnim: "hePhShimmerGlow 2.0s ease-in-out infinite" },
    { id: "rainbow_shift", nameEn: "15. Rainbow Gradient", nameBn: "১৫. রেইনবো গ্রেডিয়েন্ট", mode: "css_class", cssClass: "he-ph-rainbow" },
    { id: "gold_shine", nameEn: "16. Gold Metallic Shine", nameBn: "১৬. গোল্ডেন শাইন", mode: "css_class", cssClass: "he-ph-gold" },
    { id: "blur_focus", nameEn: "17. Blur-to-Sharp Focus", nameBn: "১৭. ব্লার থেকে শার্প", mode: "css", cssAnim: "hePhBlurFocus 2.6s ease-in-out infinite" },
    { id: "zoom_breathe", nameEn: "18. Zoom Scale Breathe", nameBn: "১৮. জুম স্কেল ব্রিদ", mode: "css", cssAnim: "hePhZoomBreathe 2.3s ease-in-out infinite" },
    { id: "elastic_pop", nameEn: "19. Elastic Spring Pop", nameBn: "১৯. ইলাস্টিক স্প্রিং পপ", mode: "css", cssAnim: "hePhElasticPop 2.2s cubic-bezier(0.34,1.56,0.64,1) infinite" },
    { id: "glitch_flicker", nameEn: "20. Cyber Glitch Flicker", nameBn: "২০. সাইবার গ্লিচ ফ্লিকার", mode: "css", cssAnim: "hePhGlitch 2.2s steps(2, end) infinite" },
    { id: "flip_x", nameEn: "21. 3D Flip Horizontal", nameBn: "২১. থ্রিডি ফ্লিপ X", mode: "css", cssAnim: "hePhFlipX 3.0s ease-in-out infinite" },
    { id: "tilt_swing", nameEn: "22. Pendulum Tilt Swing", nameBn: "২২. পেন্ডুলাম টিল্ট সুইং", mode: "css", cssAnim: "hePhTiltSwing 2.4s ease-in-out infinite" },
    { id: "skew_dash", nameEn: "23. Kinetic Skew Dash", nameBn: "২৩. কাইনেটিক স্কিউ ড্যাশ", mode: "css", cssAnim: "hePhSkewDash 2.2s ease-in-out infinite" },
    { id: "heartbeat", nameEn: "24. Heartbeat Pulse", nameBn: "২৪. হার্টবিট পালস", mode: "css", cssAnim: "hePhHeartbeat 1.8s ease-in-out infinite" },
    { id: "float_hover", nameEn: "25. Zero-G Float Hover", nameBn: "২৫. জিরো-জি ফ্লোট", mode: "css", cssAnim: "hePhFloatHover 2.6s ease-in-out infinite" },
    { id: "flash_neon", nameEn: "26. Neon Sign Flicker", nameBn: "২৬. নিয়ন সাইন ফ্লিকার", mode: "css", cssAnim: "hePhNeonFlicker 2.4s linear infinite" },
    { id: "drop_bounce", nameEn: "27. Gravity Drop Bounce", nameBn: "২৭. গ্র্যাভিটি ড্রপ বাউন্স", mode: "css", cssAnim: "hePhDropBounce 2.4s ease-in-out infinite" },
    { id: "accordion", nameEn: "28. Accordion Expand", nameBn: "২৮. অ্যাকর্ডিয়ন এক্সপ্যান্ড", mode: "css", cssAnim: "hePhAccordion 2.6s ease-in-out infinite" },
    { id: "marquee_nudge", nameEn: "29. Marquee Nudge", nameBn: "২৯. মার্কি নাজ", mode: "css", cssAnim: "hePhMarqueeNudge 2.8s ease-in-out infinite" },
    { id: "static_clean", nameEn: "30. Static Clean (None)", nameBn: "৩০. স্থির ও পরিষ্কার (অ্যানিমেশন ছাড়া)", mode: "static" }
];
let hePendingSearchTextAnimId = "";

function getHeActiveSearchTextAnimTpl() {
    const ui = (typeof heLiveConfig !== "undefined" && heLiveConfig && heLiveConfig.uiStyles) ? heLiveConfig.uiStyles : {};
    const cfg = ui.searchTextAnim || {};
    const activeId = hePendingSearchTextAnimId || cfg.templateId || "";
    if (activeId) {
        return HE_SEARCH_TEXT_ANIM_TEMPLATES.find(x => x.id === activeId) || HE_SEARCH_TEXT_ANIM_TEMPLATES[0];
    }
    const sTpl = HE_SEARCH_TEMPLATES.find(x => x.id === (ui.searchBar && ui.searchBar.templateId));
    if (sTpl && sTpl.anim === "typing") return HE_SEARCH_TEXT_ANIM_TEMPLATES[0];
    return HE_SEARCH_TEXT_ANIM_TEMPLATES.find(x => x.id === "static_clean") || HE_SEARCH_TEXT_ANIM_TEMPLATES[0];
}

function selectHeSearchTextAnim(tplId) {
    hePendingSearchTextAnimId = tplId;
    renderHeUiStylesPanel();
}

async function confirmHeSearchTextAnimOk() {
    if (!hePendingSearchTextAnimId) return;
    const p = HE_SEARCH_TEXT_ANIM_TEMPLATES.find(x => x.id === hePendingSearchTextAnimId);
    if (!p) return;
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    if (!heLiveConfig.uiStyles || typeof heLiveConfig.uiStyles !== "object") heLiveConfig.uiStyles = {};
    const prev = heLiveConfig.uiStyles.searchTextAnim?.templateId || "default";
    heLiveConfig.uiStyles.searchTextAnim = { enabled: true, templateId: p.id };
    if (typeof logHeActivity === "function") logHeActivity("Style", "Search Placeholder Animation", p.nameEn, `${prev} -> ${p.id}`);
    hePendingSearchTextAnimId = "";
    applyHeUiStylesToSite();
    renderHeUiStylesPanel();
    const ok = await saveHeLiveConfig();
    showHeAdminFeedback(ok ? (isBN ? "✅ সার্চ টেক্সট অ্যানিমেশন গ্লোবালি সেভ হয়েছে!" : "✅ Search text animation saved globally!") : getHeAdminLang().syncFail, ok);
}

async function heResetSearchTextAnim() {
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    if (!heLiveConfig.uiStyles || typeof heLiveConfig.uiStyles !== "object") heLiveConfig.uiStyles = {};
    delete heLiveConfig.uiStyles.searchTextAnim;
    hePendingSearchTextAnimId = "";
    if (typeof logHeActivity === "function") logHeActivity("Reset", "Search Placeholder Animation", "Default", "Reset search text animation to default");
    applyHeUiStylesToSite();
    renderHeUiStylesPanel();
    const ok = await saveHeLiveConfig();
    showHeAdminFeedback(ok ? (isBN ? "✅ সার্চ টেক্সট অ্যানিমেশন ডিফল্টে ফিরে গেছে!" : "✅ Search text animation reset to default!") : getHeAdminLang().syncFail, ok);
}

async function saveHeSearchPlaceholderDone() {
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const en = (document.getElementById("heSearchPhEn")?.value || "").trim();
    const bn = (document.getElementById("heSearchPhBn")?.value || "").trim();
    const before = heLiveConfig.searchPlaceholderEn || "Search by emoji or text...";
    heLiveConfig.searchPlaceholderEn = en || "Search by emoji or text...";
    heLiveConfig.searchPlaceholderBn = bn || "ইমোজি বা লেখা দিয়ে সার্চ করুন...";
    if (typeof logHeActivity === "function") logHeActivity("Edit", "Search Placeholder", "Placeholder Text", `${before} -> ${heLiveConfig.searchPlaceholderEn}`);
    document.getElementById("heSearchPlaceholderEditorBox").style.display = "none";
    applyHeSearchBarEnhancements();
    renderHeUiLivePreview();
    const ok = await saveHeLiveConfig();
    showHeAdminFeedback(ok ? (isBN ? "✅ সার্চ প্লেসহোল্ডার লেখা গ্লোবালি সেভ হয়েছে!" : "✅ Search placeholder saved globally!") : getHeAdminLang().syncFail, ok);
}
function buildHe60Templates(prefix, enBase, bnBase, configFn) {
    const out = [];
    for (let i = 0; i < 60; i++) {
        out.push(Object.assign({ id: `${prefix}_${i + 1}`, nameEn: `${enBase} #${i + 1}`, nameBn: `${bnBase} #${i + 1}` }, configFn(i)));
    }
    return out;
}

// ===== 1. PLAY BUTTONS: 20 DISTINCT SVG ICONS x 3 GLASS FRAMES = 60 UNIQUE DESIGNS (FROSTED WHITE GLASS) =====
const HE_PLAY_BTN_SVGS = [
    { label: "Classic Play", svg: '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg>' },
    { label: "Rounded Soft", svg: '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M7.5 5.65c0-1.15 1.26-1.86 2.25-1.26l9.65 5.85c.94.57.94 1.95 0 2.52L9.75 18.61c-.99.6-2.25-.11-2.25-1.26V5.65z"/></svg>' },
    { label: "Hollow Stroke", svg: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><polygon points="7,4 20,12 7,20"/></svg>' },
    { label: "Double Ring", svg: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9.5"/><polygon points="10,8 17,12 10,16" fill="currentColor" stroke="none"/></svg>' },
    { label: "Cinema Bevel", svg: '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M6 4.5l14 7.5-14 7.5V4.5zm2 3.3v8.4l7.8-4.2L8 7.8z"/></svg>' },
    { label: "Split Beam", svg: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 5v14"/><polygon points="10,6 20,12 10,18" fill="currentColor" stroke="none"/></svg>' },
    { label: "Fast Chevron", svg: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="7 5 15 12 7 19"/><polyline points="13 7 19 12 13 17"/></svg>' },
    { label: "Sparkle Core", svg: '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M8 5l11 7-11 7V5z"/><circle cx="5" cy="6" r="1.4"/><circle cx="5" cy="18" r="1.4"/></svg>' },
    { label: "Diamond Play", svg: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.9"><polygon points="12,2 22,12 12,22 2,12"/><polygon points="10,8.5 16,12 10,15.5" fill="currentColor" stroke="none"/></svg>' },
    { label: "Hexagon Play", svg: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.9"><polygon points="12,2.5 20.5,7.2 20.5,16.8 12,21.5 3.5,16.8 3.5,7.2"/><polygon points="10,8.5 16.5,12 10,15.5" fill="currentColor" stroke="none"/></svg>' },
    { label: "Shield Play", svg: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 3l8 3v6c0 5-3.4 8.5-8 9.8C7.4 20.5 4 17 4 12V6l8-3z"/><polygon points="10,8.5 16,12 10,15.5" fill="currentColor" stroke="none"/></svg>' },
    { label: "Film Reel", svg: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="16" rx="3"/><polygon points="10,8.5 16.5,12 10,15.5" fill="currentColor" stroke="none"/></svg>' },
    { label: "Waveform Play", svg: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="4" y1="9" x2="4" y2="15"/><line x1="7" y1="6" x2="7" y2="18"/><polygon points="11,6.5 20,12 11,17.5" fill="currentColor" stroke="none"/></svg>' },
    { label: "Capsule Play", svg: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="6" width="18" height="12" rx="6"/><polygon points="10,9 16,12 10,15" fill="currentColor" stroke="none"/></svg>' },
    { label: "Star Halo", svg: '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><polygon points="9,6 18,12 9,18"/><path d="M5 4l.8 1.8L7.5 6.5l-1.7.7L5 9l-.8-1.8L2.5 6.5l1.7-.7z"/></svg>' },
    { label: "Pulse Arcs", svg: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polygon points="7,7.5 15,12 7,16.5" fill="currentColor" stroke="none"/><path d="M17.5 8.5a5 5 0 0 1 0 7"/><path d="M20 6a8.5 8.5 0 0 1 0 12"/></svg>' },
    { label: "Glass Prism", svg: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="6,4 19,12 6,20"/><line x1="6" y1="4" x2="12" y2="12"/><line x1="6" y1="20" x2="12" y2="12"/><line x1="12" y1="12" x2="19" y2="12"/></svg>' },
    { label: "Thin Sleek", svg: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><polygon points="8,5 19,12 8,19"/></svg>' },
    { label: "Orbit Play", svg: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="4 2.5"><circle cx="12" cy="12" r="9.5"/><polygon points="9.5,8 16.5,12 9.5,16" fill="currentColor" stroke="none"/></svg>' },
    { label: "Twin Arrow", svg: '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><polygon points="5,6 13,12 5,18"/><polygon points="12,6 20,12 12,18"/></svg>' }
];
const HE_PLAY_BTN_TEMPLATES = buildHe60Templates("play_tpl", "Play Glass", "প্লে গ্লাস", (i) => {
    const svgObj = HE_PLAY_BTN_SVGS[i % HE_PLAY_BTN_SVGS.length];
    const mode = Math.floor(i / HE_PLAY_BTN_SVGS.length);
    const radii = ["50%", "20px", "28% 72% 70% 30% / 30% 30% 70% 70%"];
    const borders = [
        "2px solid rgba(255,255,255,0.88)",
        "2.5px double rgba(255,255,255,0.92)",
        "2px solid rgba(255,255,255,0.78)"
    ];
    const anims = ["none", "none", "heSoftFloatPulse 2.8s ease-in-out infinite"];
    return {
        nameEn: `${svgObj.label} #${i + 1}`,
        nameBn: `${svgObj.label} #${i + 1}`,
        svg: svgObj.svg,
        radius: radii[mode % radii.length],
        borderFull: borders[mode % borders.length],
        borderStyle: "2px solid",
        blur: 10 + (mode * 4),
        shadow: "0 8px 28px rgba(255,255,255,0.34), inset 0 1px 0 rgba(255,255,255,0.65)",
        anim: anims[mode % anims.length]
    };
});

// ===== 2. POPUP PLAYER FRAMES (60 DESIGNS) =====
const HE_POPUP_TEMPLATES = buildHe60Templates("pop_tpl", "Popup Frame", "পপআপ ফ্রেম", (i) => {
    const radii = ["18px", "24px", "10px", "28px", "24px 6px 24px 6px", "14px"];
    const borders = ["1.5px solid", "2px solid", "1.5px dashed", "3px double", "2px dotted"];
    const glows = ["rgba(245,158,11,0.38)", "rgba(56,189,248,0.38)", "rgba(236,72,153,0.38)", "rgba(16,185,129,0.36)", "rgba(255,255,255,0.28)"];
    return {
        radius: radii[i % radii.length],
        borderStyle: borders[i % borders.length],
        blur: 14 + (i % 4) * 3,
        shadow: `0 18px 46px ${glows[i % glows.length]}, inset 0 1px 0 rgba(255,255,255,0.28)`
    };
});

// ===== 3. BACK BUTTON: 20 DISTINCT SVG ARROWS x 3 FRAMES = 60 UNIQUE DESIGNS =====
const HE_BACK_BTN_SVGS = [
    { label: "Classic Stem", svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>' },
    { label: "Sleek Chevron", svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>' },
    { label: "Double Chevron", svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="12 17 7 12 12 7"/><polyline points="18 17 13 12 18 7"/></svg>' },
    { label: "Curved Return", svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5v0a5.5 5.5 0 0 1-5.5 5.5H11"/></svg>' },
    { label: "Circle Arrow", svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 8 8 12 12 16"/><line x1="16" y1="12" x2="8" y2="12"/></svg>' },
    { label: "Triangle Back", svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><polygon points="16,5 6,12 16,19"/></svg>' },
    { label: "Long Tail", svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="21" y1="12" x2="3" y2="12"/><polyline points="8 7 3 12 8 17"/></svg>' },
    { label: "Step Back", svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="6" x2="5" y2="18"/><polygon points="18,6 9,12 18,18" fill="currentColor" stroke="none"/></svg>' },
    { label: "Bracket Arrow", svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 4H5v16h5"/><polyline points="14 8 10 12 14 16"/><line x1="10" y1="12" x2="20" y2="12"/></svg>' },
    { label: "Dotted Tail", svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polyline points="11 7 6 12 11 17"/><line x1="6" y1="12" x2="14" y2="12"/><circle cx="18" cy="12" r="1.4" fill="currentColor" stroke="none"/></svg>' },
    { label: "Split Wing", svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6l-6 6 6 6"/><path d="M12 6l-6 6 6 6"/></svg>' },
    { label: "Boxed Back", svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><polyline points="14 8 9 12 14 16"/></svg>' },
    { label: "Loop U-Turn", svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 10L4 15l5 5"/><path d="M20 4v7a4 4 0 0 1-4 4H4"/></svg>' },
    { label: "Spear Back", svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12l7-6v4h9v4h-9v4z"/></svg>' },
    { label: "Thin Minimal", svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12H4M10 18l-6-6 6-6"/></svg>' },
    { label: "Corner Exit", svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="12 16 7 12 12 8"/><line x1="7" y1="12" x2="21" y2="12"/></svg>' },
    { label: "Hollow Arrow", svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="19,9 11,9 11,5 4,12 11,19 11,15 19,15"/></svg>' },
    { label: "Ribbon Back", svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M20 11H8.83l4.58-4.59L12 5l-7 7 7 7 1.41-1.41L8.83 13H20v-2z"/></svg>' },
    { label: "Capsule Chevron", svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="7"/><polyline points="13.5 8.5 9.5 12 13.5 15.5"/></svg>' },
    { label: "Arc Glide", svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M18 18C18 12 14 9 6 9"/><polyline points="10 5 6 9 10 13"/></svg>' }
];
const HE_BACK_BTN_TEMPLATES = buildHe60Templates("back_tpl", "Back Button", "ব্যাক বাটন", (i) => {
    const svgObj = HE_BACK_BTN_SVGS[i % HE_BACK_BTN_SVGS.length];
    const mode = Math.floor(i / HE_BACK_BTN_SVGS.length);
    const radii = ["50%", "14px", "20px 6px 20px 6px"];
    const borders = ["2px solid", "2px solid", "2.5px double"];
    return {
        nameEn: `${svgObj.label} #${i + 1}`,
        nameBn: `${svgObj.label} #${i + 1}`,
        svg: svgObj.svg,
        radius: radii[mode % radii.length],
        borderStyle: borders[mode % borders.length],
        blur: 12 + mode * 3,
        shadow: mode === 2 ? "0 8px 24px var(--glow-color)" : "0 4px 20px rgba(0,0,0,0.22)"
    };
});

// ===== 4. CLOSE (×) BUTTONS: 20 DISTINCT CROSS SVGs x 3 FRAMES = 60 UNIQUE DESIGNS =====
const HE_CLOSE_BTN_SVGS = [
    { label: "Thin Cross", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>' },
    { label: "Bold Rounded", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><line x1="17" y1="7" x2="7" y2="17"/><line x1="7" y1="7" x2="17" y2="17"/></svg>' },
    { label: "Circle X", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>' },
    { label: "Square X", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="4"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>' },
    { label: "Diamond X", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><polygon points="12,2 22,12 12,22 2,12"/><line x1="14.5" y1="9.5" x2="9.5" y2="14.5"/><line x1="9.5" y1="9.5" x2="14.5" y2="14.5"/></svg>' },
    { label: "Double X", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/></svg>' },
    { label: "Broken Cross", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><line x1="5" y1="5" x2="9.5" y2="9.5"/><line x1="14.5" y1="14.5" x2="19" y2="19"/><line x1="19" y1="5" x2="14.5" y2="9.5"/><line x1="9.5" y1="14.5" x2="5" y2="19"/></svg>' },
    { label: "Bracket X", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M7 4H4v16h3M17 4h3v16h-3"/><line x1="9" y1="9" x2="15" y2="15"/><line x1="15" y1="9" x2="9" y2="15"/></svg>' },
    { label: "Hexagon X", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><polygon points="12,2.5 20.5,7.2 20.5,16.8 12,21.5 3.5,16.8 3.5,7.2"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>' },
    { label: "Sparkle X", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/><circle cx="12" cy="4" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="20" r="1.2" fill="currentColor" stroke="none"/></svg>' },
    { label: "Pinwheel X", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l6 6-6 6"/><path d="M18 6l-6 6 6 6"/></svg>' },
    { label: "Orbit X", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9.5" stroke-dasharray="4 3"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>' },
    { label: "Shield X", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M12 3l7 3v6c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6l7-3z"/><line x1="14.5" y1="9.5" x2="9.5" y2="14.5"/><line x1="9.5" y1="9.5" x2="14.5" y2="14.5"/></svg>' },
    { label: "Slash Cross", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="5" y1="19" x2="19" y2="5"/><line x1="7" y1="7" x2="17" y2="17"/></svg>' },
    { label: "4-Dot X", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="7" y1="7" x2="17" y2="17"/><line x1="17" y1="7" x2="7" y2="17"/><circle cx="12" cy="5" r="1.1" fill="currentColor" stroke="none"/><circle cx="12" cy="19" r="1.1" fill="currentColor" stroke="none"/><circle cx="5" cy="12" r="1.1" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.1" fill="currentColor" stroke="none"/></svg>' },
    { label: "Corner X", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/><line x1="9" y1="9" x2="15" y2="15"/><line x1="15" y1="9" x2="9" y2="15"/></svg>' },
    { label: "Petal X", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M18.3 5.71a1 1 0 0 0-1.41 0L12 10.59 7.11 5.7A1 1 0 0 0 5.7 7.11L10.59 12 5.7 16.89a1 1 0 1 0 1.41 1.41L12 13.41l4.89 4.89a1 1 0 0 0 1.41-1.41L13.41 12l4.89-4.89a1 1 0 0 0 0-1.4z"/></svg>' },
    { label: "Minimal Hairline", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><line x1="19" y1="5" x2="5" y2="19"/><line x1="5" y1="5" x2="19" y2="19"/></svg>' },
    { label: "Octagon X", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><polygon points="8,3 16,3 21,8 21,16 16,21 8,21 3,16 3,8"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>' },
    { label: "Twin Blade", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/><circle cx="12" cy="12" r="4"/></svg>' }
];
const HE_CLOSE_BTN_TEMPLATES = buildHe60Templates("close_tpl", "Close Button", "ক্লোজ বাটন", (i) => {
    const svgObj = HE_CLOSE_BTN_SVGS[i % HE_CLOSE_BTN_SVGS.length];
    const mode = Math.floor(i / HE_CLOSE_BTN_SVGS.length);
    const radii = ["50%", "14px", "18px 4px 18px 4px"];
    const borders = ["2px solid", "2px solid", "2.5px double"];
    return {
        nameEn: `${svgObj.label} #${i + 1}`,
        nameBn: `${svgObj.label} #${i + 1}`,
        svg: svgObj.svg,
        radius: radii[mode % radii.length],
        borderStyle: borders[mode % borders.length],
        blur: 12 + mode * 3,
        shadow: mode === 2 ? "0 0 24px var(--accent)" : "0 4px 18px rgba(0,0,0,0.28)"
    };
});

// ===== 5. PHOTO NAV ARROWS: 20 DISTINCT PREV/NEXT SVG PAIRS x 3 FRAMES = 60 UNIQUE DESIGNS =====
const HE_NAV_ARROW_SVGS = [
    { label: "Sleek Chevron", prev: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>', next: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>' },
    { label: "Thin Hairline", prev: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 20 8 12 16 4"/></svg>', next: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="8 20 16 12 8 4"/></svg>' },
    { label: "Double Chevron", prev: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polyline points="12 17 7 12 12 7"/><polyline points="18 17 13 12 18 7"/></svg>', next: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 17 11 12 6 7"/><polyline points="12 17 17 12 12 7"/></svg>' },
    { label: "Classic Stem", prev: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>', next: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>' },
    { label: "Circle Arrow", prev: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="14 8 10 12 14 16"/></svg>', next: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="10 8 14 12 10 16"/></svg>' },
    { label: "Solid Triangle", prev: '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><polygon points="16,5 6,12 16,19"/></svg>', next: '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><polygon points="8,5 18,12 8,19"/></svg>' },
    { label: "Hollow Triangle", prev: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"><polygon points="16,5 6,12 16,19"/></svg>', next: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"><polygon points="8,5 18,12 8,19"/></svg>' },
    { label: "Bracket Arrow", prev: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M9 5H5v14h4"/><polyline points="15 8 10 12 15 16"/></svg>', next: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M15 5h4v14h-4"/><polyline points="9 8 14 12 9 16"/></svg>' },
    { label: "Long Glide", prev: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="21" y1="12" x2="3" y2="12"/><polyline points="8 7 3 12 8 17"/></svg>', next: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><polyline points="16 7 21 12 16 17"/></svg>' },
    { label: "Dotted Trail", prev: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><polyline points="11 7 6 12 11 17"/><line x1="6" y1="12" x2="14" y2="12"/><circle cx="18" cy="12" r="1.4" fill="currentColor" stroke="none"/></svg>', next: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><polyline points="13 7 18 12 13 17"/><line x1="18" y1="12" x2="10" y2="12"/><circle cx="6" cy="12" r="1.4" fill="currentColor" stroke="none"/></svg>' },
    { label: "Capsule Nav", prev: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="14" rx="7"/><polyline points="14 8.5 10 12 14 15.5"/></svg>', next: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="14" rx="7"/><polyline points="10 8.5 14 12 10 15.5"/></svg>' },
    { label: "Diamond Nav", prev: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><polygon points="12,2 22,12 12,22 2,12"/><polyline points="14 8.5 10 12 14 15.5"/></svg>', next: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><polygon points="12,2 22,12 12,22 2,12"/><polyline points="10 8.5 14 12 10 15.5"/></svg>' },
    { label: "Spear Head", prev: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="4,12 12,6 10,12 12,18"/></svg>', next: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="20,12 12,6 14,12 12,18"/></svg>' },
    { label: "Step Skip", prev: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="6" y1="6" x2="6" y2="18"/><polygon points="18,6 10,12 18,18" fill="currentColor" stroke="none"/></svg>', next: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="18" y2="18"/><polygon points="6,6 14,12 6,18" fill="currentColor" stroke="none"/></svg>' },
    { label: "Arc Wing", prev: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M16 4C11 7 8 9.5 8 12s3 5 8 8"/></svg>', next: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M8 4c5 3 8 5.5 8 8s-3 5-8 8"/></svg>' },
    { label: "Hexagon Nav", prev: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><polygon points="12,2.5 20.5,7.2 20.5,16.8 12,21.5 3.5,16.8 3.5,7.2"/><polyline points="14 8.5 10 12 14 15.5"/></svg>', next: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><polygon points="12,2.5 20.5,7.2 20.5,16.8 12,21.5 3.5,16.8 3.5,7.2"/><polyline points="10 8.5 14 12 10 15.5"/></svg>' },
    { label: "Feather Tip", prev: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M17 4L7 12l10 8M17 9l-5 3 5 3"/></svg>', next: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M7 4l10 8-10 8M7 9l5 3-5 3"/></svg>' },
    { label: "Boxed Chevron", prev: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="4"/><polyline points="14 8 9 12 14 16"/></svg>', next: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="4"/><polyline points="10 8 15 12 10 16"/></svg>' },
    { label: "Twin Bar", prev: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><line x1="18" y1="7" x2="18" y2="17"/><polyline points="13 7 7 12 13 17"/></svg>', next: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><line x1="6" y1="7" x2="6" y2="17"/><polyline points="11 7 17 12 11 17"/></svg>' },
    { label: "Bold Block", prev: '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg>', next: '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M8.59 16.59L10 18l6-6-6-6-1.41 1.41L13.17 12z"/></svg>' }
];
const HE_NAV_ARROW_TEMPLATES = buildHe60Templates("nav_tpl", "Nav Arrow", "নেভ অ্যারো", (i) => {
    const svgObj = HE_NAV_ARROW_SVGS[i % HE_NAV_ARROW_SVGS.length];
    const mode = Math.floor(i / HE_NAV_ARROW_SVGS.length);
    const finishes = ["floating", "glass-circle", "glass-pill"];
    return {
        nameEn: `${svgObj.label} #${i + 1}`,
        nameBn: `${svgObj.label} #${i + 1}`,
        prevSvg: svgObj.prev,
        nextSvg: svgObj.next,
        finish: finishes[mode % finishes.length],
        radius: mode === 1 ? "50%" : (mode === 2 ? "14px" : "10px")
    };
});

// ===== 6. PHOTO THREE-DOT MENU & BOX: 20 TRIGGER SVGs x 3 MENU BOX STYLES = 60 UNIQUE DESIGNS =====
const HE_PHOTO_MENU_SVGS = [
    { label: "3-Dot Vertical", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="12" cy="5" r="2.1"/><circle cx="12" cy="12" r="2.1"/><circle cx="12" cy="19" r="2.1"/></svg>' },
    { label: "3-Dot Horizontal", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="5" cy="12" r="2.1"/><circle cx="12" cy="12" r="2.1"/><circle cx="19" cy="12" r="2.1"/></svg>' },
    { label: "Info Circle", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><line x1="12" y1="16" x2="12" y2="11"/><circle cx="12" cy="8" r="1" fill="currentColor" stroke="none"/></svg>' },
    { label: "3-Bar Menu", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>' },
    { label: "Bento 4-Grid", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/></svg>' },
    { label: "Diamond Dots", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="12" cy="4.5" r="2"/><circle cx="19.5" cy="12" r="2"/><circle cx="12" cy="19.5" r="2"/><circle cx="4.5" cy="12" r="2"/></svg>' },
    { label: "Vertical Pills", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><rect x="10" y="3.5" width="4" height="4.5" rx="2"/><rect x="10" y="9.8" width="4" height="4.5" rx="2"/><rect x="10" y="16" width="4" height="4.5" rx="2"/></svg>' },
    { label: "Sliders", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><circle cx="9" cy="7" r="2" fill="currentColor"/><line x1="4" y1="17" x2="20" y2="17"/><circle cx="15" cy="17" r="2" fill="currentColor"/></svg>' },
    { label: "Ring 3-Dots", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="9.5"/><circle cx="8" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="16" cy="12" r="1.4" fill="currentColor"/></svg>' },
    { label: "Sparkle Dots", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z"/></svg>' },
    { label: "9-Dot Matrix", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="5.5" cy="5.5" r="1.7"/><circle cx="12" cy="5.5" r="1.7"/><circle cx="18.5" cy="5.5" r="1.7"/><circle cx="5.5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="18.5" cy="12" r="1.7"/><circle cx="5.5" cy="18.5" r="1.7"/><circle cx="12" cy="18.5" r="1.7"/><circle cx="18.5" cy="18.5" r="1.7"/></svg>' },
    { label: "Square 3-Dots", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="12" cy="8" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="16" r="1.4" fill="currentColor"/></svg>' },
    { label: "Eye Details", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>' },
    { label: "Layers", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="12,3 21,8 12,13 3,8"/><polyline points="3 12 12 17 21 12"/><polyline points="3 16 12 21 21 16"/></svg>' },
    { label: "Music Info", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>' },
    { label: "Hexa Dots", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="12" cy="4.5" r="1.8"/><circle cx="18.5" cy="8.2" r="1.8"/><circle cx="18.5" cy="15.8" r="1.8"/><circle cx="12" cy="19.5" r="1.8"/><circle cx="5.5" cy="15.8" r="1.8"/><circle cx="5.5" cy="8.2" r="1.8"/></svg>' },
    { label: "Wave Dots", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="5" cy="14" r="2.1"/><circle cx="12" cy="9.5" r="2.1"/><circle cx="19" cy="14" r="2.1"/></svg>' },
    { label: "Plus Details", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>' },
    { label: "Bookmark", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 4h12v16l-6-4-6 4V4z"/></svg>' },
    { label: "Crown Dots", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="5" cy="10" r="1.8"/><circle cx="12" cy="6" r="2.2"/><circle cx="19" cy="10" r="1.8"/><rect x="5" y="15" width="14" height="3" rx="1.5"/></svg>' }
];
const HE_PHOTO_MENU_TEMPLATES = buildHe60Templates("pmenu_tpl", "Photo Menu", "ফটো মেনু", (i) => {
    const svgObj = HE_PHOTO_MENU_SVGS[i % HE_PHOTO_MENU_SVGS.length];
    const mode = Math.floor(i / HE_PHOTO_MENU_SVGS.length);
    const btnRadii = ["50%", "14px", "18px 4px 18px 4px"];
    const boxRadii = ["0 16px 0 0", "18px", "22px 22px 0 0"];
    return {
        nameEn: `${svgObj.label} #${i + 1}`,
        nameBn: `${svgObj.label} #${i + 1}`,
        svg: svgObj.svg,
        radius: btnRadii[mode % btnRadii.length],
        boxRadius: boxRadii[mode % boxRadii.length],
        blur: 14 + mode * 4,
        borderStyle: mode === 2 ? "2px double" : "2px solid"
    };
});

// ===== 7. PHOTO CAPTION: 60 DISTINCT CAPTION DISPLAY STYLES =====
const HE_CAPTION_STYLE_VARIANTS = [
    { label: "Frosted Pill", bg: "rgba(255,255,255,0.14)", border: "1.5px solid rgba(255,255,255,0.45)", radius: "999px", shadow: "0 6px 20px rgba(0,0,0,0.35)" },
    { label: "Neon Edge", bg: "rgba(15,23,42,0.55)", border: "1.5px solid var(--accent)", radius: "14px", shadow: "0 0 18px var(--accent)" },
    { label: "Quote Accent", bg: "rgba(255,255,255,0.1)", border: "none", borderLeft: "4px solid var(--accent)", radius: "6px 16px 16px 6px", shadow: "0 4px 16px rgba(0,0,0,0.3)" },
    { label: "Crystal Glass", bg: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.65)", radius: "18px 4px 18px 4px", shadow: "0 8px 26px rgba(255,255,255,0.18)" },
    { label: "Minimal Shadow", bg: "transparent", border: "none", radius: "0px", shadow: "none", textShadow: "0 2px 12px rgba(0,0,0,0.9)" },
    { label: "Double Rim", bg: "rgba(15,23,42,0.48)", border: "3px double rgba(255,255,255,0.6)", radius: "16px", shadow: "0 6px 22px rgba(0,0,0,0.4)" },
    { label: "Gradient Badge", bg: "linear-gradient(135deg, rgba(244,114,182,0.28), rgba(251,146,60,0.28))", border: "1.5px solid rgba(255,255,255,0.5)", radius: "22px", shadow: "0 6px 20px rgba(244,114,182,0.3)" },
    { label: "Underline Glow", bg: "rgba(0,0,0,0.35)", border: "none", borderBottom: "2.5px solid var(--accent)", radius: "10px 10px 4px 4px", shadow: "0 4px 14px rgba(0,0,0,0.35)" },
    { label: "Dashed Frame", bg: "rgba(255,255,255,0.12)", border: "1.5px dashed rgba(255,255,255,0.65)", radius: "12px", shadow: "0 4px 16px rgba(0,0,0,0.28)" },
    { label: "Royal Halo", bg: "rgba(15,23,42,0.62)", border: "1.5px solid #fde047", radius: "999px", shadow: "0 0 20px rgba(253,224,71,0.35)" }
];
const HE_PHOTO_CAPTION_TEMPLATES = buildHe60Templates("pcap_tpl", "Photo Caption", "ফটো ক্যাপশন", (i) => {
    const v = HE_CAPTION_STYLE_VARIANTS[i % HE_CAPTION_STYLE_VARIANTS.length];
    const tier = Math.floor(i / HE_CAPTION_STYLE_VARIANTS.length);
    const letterSpacings = ["0px", "0.5px", "1px", "0.3px", "0.8px", "1.2px"];
    const blurs = [8, 12, 16, 20, 10, 14];
    return {
        nameEn: `${v.label} #${i + 1}`,
        nameBn: `${v.label} #${i + 1}`,
        bg: v.bg,
        border: v.border,
        borderLeft: v.borderLeft || "",
        borderBottom: v.borderBottom || "",
        radius: v.radius,
        shadow: v.shadow,
        textShadow: v.textShadow || "0 1px 4px rgba(0,0,0,0.5)",
        letterSpacing: letterSpacings[tier % letterSpacings.length],
        blur: blurs[tier % blurs.length]
    };
});

// ===== 8. SWIPE ANIMATION: 15 DISTINCT ANIMATED HINT DESIGNS x 4 SPEEDS/STYLES = 60 UNIQUE ANIMATIONS =====
const HE_SWIPE_ANIM_VARIANTS = [
    { label: "Hand Slide", animName: "heSwipeGlide", svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-4 0v5M14 10V4a2 2 0 0 0-4 0v6M10 10.5V6a2 2 0 0 0-4 0v8l-1.5-1.5a2 2 0 0 0-2.8 2.8l4.8 4.8A4 4 0 0 0 9.3 21H15a4 4 0 0 0 4-4v-4a2 2 0 0 0-2-2h-1z"/></svg>' },
    { label: "Arrow Glide", animName: "heSwipeGlide", svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>' },
    { label: "Twin Chevron", animName: "heSwipeFlow", svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 7 11 12 6 17"/><polyline points="13 7 18 12 13 17"/></svg>' },
    { label: "Bidirectional", animName: "heSwipeBounce", svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="7 8 3 12 7 16"/><line x1="3" y1="12" x2="21" y2="12"/><polyline points="17 8 21 12 17 16"/></svg>' },
    { label: "Wave Trail", animName: "heSwipeWave", svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M3 12c2.5-3 4.5 3 7 0s4.5-3 7 0"/><polyline points="15 8 20 12 15 16"/></svg>' },
    { label: "Pulse Ripple", animName: "heSwipePulse", svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4" fill="currentColor"/><circle cx="12" cy="12" r="8.5" stroke-dasharray="3 3"/></svg>' },
    { label: "Dot Trail", animName: "heSwipeGlide", svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="5" cy="12" r="1.5" fill="currentColor"/><circle cx="10" cy="12" r="1.5" fill="currentColor"/><polyline points="14 7 19 12 14 17"/></svg>' },
    { label: "Elastic Pull", animName: "heSwipeElastic", svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 12h12"/><polygon points="15,7 21,12 15,17" fill="currentColor" stroke="none"/></svg>' },
    { label: "Sparkle Sweep", animName: "heSwipeFloat", svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/></svg>' },
    { label: "Pendulum", animName: "heSwipePendulum", svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 16a8 8 0 0 1 12 0"/><polyline points="15 13 18 16 14 18"/></svg>' },
    { label: "Capsule Glide", animName: "heSwipeFlow", svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="6" width="18" height="12" rx="6"/><polyline points="10 9 14 12 10 15"/></svg>' },
    { label: "Zigzag Slide", animName: "heSwipeBounce", svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 14 8 10 12 14 16 10 20 14"/></svg>' },
    { label: "Infinity Glide", animName: "heSwipeWave", svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M18.18 8c5.1 0 5.1 8 0 8-5.1 0-7.13-8-12.74-8-4.58 0-4.58 8 0 8 5.61 0 7.64-8 12.74-8z"/></svg>' },
    { label: "Orbit Slide", animName: "heSwipePulse", svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="8"/><path d="M9 12h6M13 9l3 3-3 3"/></svg>' },
    { label: "Neon Streak", animName: "heSwipeElastic", svg: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="3" y1="9" x2="15" y2="9"/><line x1="6" y1="15" x2="19" y2="15"/><polyline points="15 11 19 15 15 19"/></svg>' }
];
const HE_SWIPE_ANIM_TEMPLATES = buildHe60Templates("swipe_tpl", "Swipe Anim", "সোয়াইপ অ্যানিমেশন", (i) => {
    const v = HE_SWIPE_ANIM_VARIANTS[i % HE_SWIPE_ANIM_VARIANTS.length];
    const tier = Math.floor(i / HE_SWIPE_ANIM_VARIANTS.length);
    const durations = ["1.2s", "1.6s", "2.1s", "0.95s"];
    const pillRadii = ["999px", "14px", "18px 4px 18px 4px", "10px"];
    return {
        nameEn: `${v.label} #${i + 1}`,
        nameBn: `${v.label} #${i + 1}`,
        svg: v.svg,
        animName: v.animName,
        duration: durations[tier % durations.length],
        radius: pillRadii[tier % pillRadii.length]
    };
});

// ===== 9. HOME HEADING INDICATOR ICON: 20 DISTINCT SVGs x 3 ANIMATIONS = 60 UNIQUE DESIGNS (ONLY THE INDICATOR SPAN!) =====
const HE_HEADING_ICON_SVGS = [
    { label: "Classic Play", svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>' },
    { label: "Sleek Chevron", svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 6 16 12 9 18"/></svg>' },
    { label: "Double Chevron", svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 7 11 12 6 17"/><polyline points="13 7 18 12 13 17"/></svg>' },
    { label: "Lightning Bolt", svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><polygon points="13,2 4,14 11,14 10,22 20,10 13,10"/></svg>' },
    { label: "4-Pt Sparkle", svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z"/></svg>' },
    { label: "Diamond Gem", svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><polygon points="12,2 21,12 12,22 3,12"/></svg>' },
    { label: "Star Pulse", svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><polygon points="12,2 15.1,8.5 22,9.3 17,14.1 18.2,21 12,17.7 5.8,21 7,14.1 2,9.3 8.9,8.5"/></svg>' },
    { label: "Flame Tip", svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2c1.5 4 5 6 5 10.5A5.5 5.5 0 0 1 6.5 18C6.5 13 10 9.5 12 2z"/></svg>' },
    { label: "Arrow Pointer", svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/></svg>' },
    { label: "Orbit Dot", svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>' },
    { label: "Hexagon Play", svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12,2.5 20.5,7.2 20.5,16.8 12,21.5 3.5,16.8 3.5,7.2"/><polygon points="10,8.5 16,12 10,15.5" fill="currentColor" stroke="none"/></svg>' },
    { label: "Rocket Tip", svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M4 12l16-7-4 7 4 7-16-7z"/></svg>' },
    { label: "Prism Triangle", svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><polygon points="6,4 20,12 6,20"/></svg>' },
    { label: "Wave Arrow", svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M3 12c2.5-3 4.5 3 7 0s4.5-3 7 0"/><polyline points="15 8 20 12 15 16"/></svg>' },
    { label: "Target Ring", svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>' },
    { label: "Crown Tip", svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M3 18h18v2H3v-2zm0-2l2-9 5 4 2-6 2 6 5-4 2 9H3z"/></svg>' },
    { label: "Infinity", svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M18.18 8c5.1 0 5.1 8 0 8-5.1 0-7.13-8-12.74-8-4.58 0-4.58 8 0 8 5.61 0 7.64-8 12.74-8z"/></svg>' },
    { label: "Equalizer", svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><line x1="6" y1="19" x2="6" y2="10"/><line x1="12" y1="19" x2="12" y2="4"/><line x1="18" y1="19" x2="18" y2="13"/></svg>' },
    { label: "Ring Play", svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9.5"/><polygon points="10,8 16.5,12 10,16" fill="currentColor" stroke="none"/></svg>' },
    { label: "Ribbon Pointer", svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M4 6h10l6 6-6 6H4l5-6-5-6z"/></svg>' }
];
const HE_HOME_HEADING_ICON_TEMPLATES = buildHe60Templates("hicon_tpl", "Heading Icon", "হেডিং আইকন", (i) => {
    const svgObj = HE_HEADING_ICON_SVGS[i % HE_HEADING_ICON_SVGS.length];
    const mode = Math.floor(i / HE_HEADING_ICON_SVGS.length);
    const anims = [
        "heSwipeGlide 1.6s ease-in-out infinite",
        "heSoftFloatPulse 1.8s ease-in-out infinite",
        "heSwipeBounce 1.4s ease-in-out infinite"
    ];
    return {
        nameEn: `${svgObj.label} #${i + 1}`,
        nameBn: `${svgObj.label} #${i + 1}`,
        svg: svgObj.svg,
        anim: anims[mode % anims.length]
    };
});
const HE_NEW_BADGE_COLORS = [
    { id: "classic_red", en: "Classic Red", bn: "ক্লাসিক লাল", bg: "linear-gradient(135deg,#ef4444,#b91c1c)", color: "#ffffff", glow: "rgba(239,68,68,0.65)", dot: "#ef4444" },
    { id: "crimson_rose", en: "Crimson Rose", bn: "ক্রিমসন রোজ", bg: "linear-gradient(135deg,#f43f5e,#be123c)", color: "#ffffff", glow: "rgba(244,63,94,0.65)", dot: "#f43f5e" },
    { id: "sunset_orange", en: "Sunset Orange", bn: "সানসেট অরেঞ্জ", bg: "linear-gradient(135deg,#fb923c,#ea580c)", color: "#ffffff", glow: "rgba(249,115,22,0.65)", dot: "#f97316" },
    { id: "royal_gold", en: "Royal Gold", bn: "রয়্যাল গোল্ড", bg: "linear-gradient(135deg,#fbbf24,#d97706)", color: "#111827", glow: "rgba(245,158,11,0.7)", dot: "#f59e0b" },
    { id: "electric_lime", en: "Electric Lime", bn: "ইলেকট্রিক লাইম", bg: "linear-gradient(135deg,#a3e635,#65a30d)", color: "#0f172a", glow: "rgba(132,204,22,0.7)", dot: "#84cc16" },
    { id: "emerald_green", en: "Emerald Green", bn: "এমেরাল্ড গ্রিন", bg: "linear-gradient(135deg,#10b981,#047857)", color: "#ffffff", glow: "rgba(16,185,129,0.65)", dot: "#10b981" },
    { id: "electric_cyan", en: "Electric Cyan", bn: "ইলেকট্রিক সায়ান", bg: "linear-gradient(135deg,#22d3ee,#0284c7)", color: "#0f172a", glow: "rgba(6,182,212,0.7)", dot: "#06b6d4" },
    { id: "royal_blue", en: "Royal Blue", bn: "রয়্যাল ব্লু", bg: "linear-gradient(135deg,#3b82f6,#1d4ed8)", color: "#ffffff", glow: "rgba(59,130,246,0.65)", dot: "#3b82f6" },
    { id: "deep_indigo", en: "Deep Indigo", bn: "ডিপ ইন্ডিগো", bg: "linear-gradient(135deg,#6366f1,#4338ca)", color: "#ffffff", glow: "rgba(99,102,241,0.65)", dot: "#6366f1" },
    { id: "neon_purple", en: "Neon Purple", bn: "নিয়ন পার্পল", bg: "linear-gradient(135deg,#c084fc,#7e22ce)", color: "#ffffff", glow: "rgba(168,85,247,0.7)", dot: "#a855f7" },
    { id: "hot_pink", en: "Hot Pink", bn: "হট পিংক", bg: "linear-gradient(135deg,#ec4899,#be185d)", color: "#ffffff", glow: "rgba(236,72,153,0.65)", dot: "#ec4899" },
    { id: "midnight_black", en: "Midnight Black", bn: "মিডনাইট ব্ল্যাক", bg: "linear-gradient(135deg,#334155,#020617)", color: "#f8fafc", glow: "rgba(15,23,42,0.75)", dot: "#0f172a" },
    { id: "crisp_white", en: "Crisp White", bn: "ক্রিস্প হোয়াইট", bg: "linear-gradient(135deg,#ffffff,#e2e8f0)", color: "#0f172a", glow: "rgba(255,255,255,0.7)", dot: "#ffffff" },
    { id: "rose_gold", en: "Rose Gold", bn: "রোজ গোল্ড", bg: "linear-gradient(135deg,#fda4af,#e11d48,#fbbf24)", color: "#111827", glow: "rgba(251,113,133,0.65)", dot: "#fb7185" }
];
const HE_NEW_BADGE_TEMPLATES = (() => {
    function makeBurst(points, innerR, outerR) {
        const pts = [];
        for (let i = 0; i < points * 2; i++) {
            const r = (i % 2 === 0) ? outerR : innerR;
            const ang = (Math.PI * i) / points - Math.PI / 2;
            const x = (50 + r * Math.cos(ang)).toFixed(1);
            const y = (50 + r * Math.sin(ang)).toFixed(1);
            pts.push(`${x}% ${y}%`);
        }
        return `polygon(${pts.join(",")})`;
    }
    const shapes = [
        { key: "stamp_circle", en: "Serrated Stamp", bn: "কাটা গোল স্ট্যাম্প", clip: makeBurst(16, 42, 50), radius: "0", pad: "11px 11px", minW: "44px", minH: "44px", inset: true },
        { key: "starburst_12", en: "12-Pt Starburst", bn: "১২-কোনা স্টারবার্স্ট", clip: makeBurst(12, 38, 50), radius: "0", pad: "12px 12px", minW: "46px", minH: "46px", inset: true },
        { key: "starburst_8", en: "8-Pt Burst", bn: "৮-কোনা বার্স্ট", clip: makeBurst(8, 37, 50), radius: "0", pad: "12px 12px", minW: "46px", minH: "46px", inset: true },
        { key: "scallop_seal", en: "Scallop Seal", bn: "ঢেউখেলানো সিল", clip: makeBurst(20, 44, 50), radius: "0", pad: "11px 12px", minW: "44px", minH: "44px", inset: true },
        { key: "notched_ticket", en: "Notched Ticket", bn: "খাঁজকাটা টিকিট", clip: "polygon(0 0,100% 0,100% 34%,90% 50%,100% 66%,100% 100%,0 100%,0 66%,10% 50%,0 34%)", radius: "0", pad: "6px 14px", minW: "0", minH: "0", inset: true },
        { key: "ribbon_flag", en: "Swallowtail Ribbon", bn: "ফিতা ব্যানার", clip: "polygon(0 0,100% 0,88% 50%,100% 100%,0 100%)", radius: "0", pad: "6px 16px 6px 12px", minW: "0", minH: "0", inset: true },
        { key: "double_ribbon", en: "Double Ribbon", bn: "ডাবল ফিতা", clip: "polygon(0 0,100% 0,90% 50%,100% 100%,0 100%,10% 50%)", radius: "0", pad: "6px 16px", minW: "0", minH: "0", inset: true },
        { key: "chevron_arrow", en: "Chevron Arrow", bn: "শেভরন অ্যারো", clip: "polygon(0 0,84% 0,100% 50%,84% 100%,0 100%,12% 50%)", radius: "0", pad: "6px 16px", minW: "0", minH: "0", inset: true },
        { key: "bookmark_drop", en: "Bookmark Drop", bn: "বুকমার্ক ড্রপ", clip: "polygon(0 0,100% 0,100% 100%,50% 76%,0 100%)", radius: "0", pad: "6px 12px 12px 12px", minW: "0", minH: "0", inset: false },
        { key: "hexagon_cut", en: "Hexagon Badge", bn: "ষড়ভুজ ব্যাজ", clip: "polygon(14% 0,86% 0,100% 50%,86% 100%,14% 100%,0 50%)", radius: "0", pad: "6px 16px", minW: "0", minH: "0", inset: true },
        { key: "octagon_gem", en: "Octagon Gem", bn: "অষ্টভুজ জেম", clip: "polygon(18% 0,82% 0,100% 30%,100% 70%,82% 100%,18% 100%,0 70%,0 30%)", radius: "0", pad: "6px 14px", minW: "0", minH: "0", inset: true },
        { key: "diamond_kite", en: "Diamond Kite", bn: "ডায়মন্ড কাইট", clip: "polygon(50% 0,100% 50%,50% 100%,0 50%)", radius: "0", pad: "13px 16px", minW: "50px", minH: "42px", inset: true },
        { key: "chamfer_cyber", en: "Cyber Chamfer", bn: "সাইবার চ্যাম্ফার", clip: "polygon(14% 0,100% 0,100% 70%,86% 100%,0 100%,0 30%)", radius: "0", pad: "6px 14px", minW: "0", minH: "0", inset: true },
        { key: "shield_crest", en: "Shield Crest", bn: "শিল্ড ক্রেস্ট", clip: "polygon(0 0,100% 0,100% 62%,50% 100%,0 62%)", radius: "0", pad: "6px 13px 11px 13px", minW: "0", minH: "0", inset: true },
        { key: "slant_forward", en: "Slant Forward", bn: "বাঁকা প্যারালেলোগ্রাম", clip: "polygon(14% 0,100% 0,86% 100%,0 100%)", radius: "0", pad: "6px 16px", minW: "0", minH: "0", inset: true },
        { key: "slant_reverse", en: "Slant Reverse", bn: "উল্টো বাঁকা", clip: "polygon(0 0,86% 0,100% 100%,14% 100%)", radius: "0", pad: "6px 16px", minW: "0", minH: "0", inset: true },
        { key: "trapezoid_up", en: "Trapezoid Crown", bn: "ট্রাপিজয়েড", clip: "polygon(14% 0,86% 0,100% 100%,0 100%)", radius: "0", pad: "6px 15px", minW: "0", minH: "0", inset: true },
        { key: "trapezoid_down", en: "Inverted Tab", bn: "উল্টো ট্যাব", clip: "polygon(0 0,100% 0,86% 100%,14% 100%)", radius: "0", pad: "6px 15px", minW: "0", minH: "0", inset: false },
        { key: "speech_bubble", en: "Speech Bubble", bn: "স্পিচ বাবল", clip: "polygon(0 0,100% 0,100% 74%,38% 74%,18% 100%,22% 74%,0 74%)", radius: "0", pad: "6px 12px 11px 12px", minW: "0", minH: "0", inset: true },
        { key: "zigzag_tag", en: "Zigzag Stamp", bn: "জিগজ্যাগ ট্যাগ", clip: "polygon(8% 0,100% 0,92% 33%,100% 66%,92% 100%,0 100%,8% 66%,0 33%)", radius: "0", pad: "6px 14px", minW: "0", minH: "0", inset: true },
        { key: "crown_top", en: "Crown Top", bn: "ক্রাউন টপ", clip: "polygon(0 28%,22% 0,50% 24%,78% 0,100% 28%,100% 100%,0 100%)", radius: "0", pad: "10px 12px 6px 12px", minW: "0", minH: "0", inset: true },
        { key: "corner_fold", en: "Corner Fold", bn: "কর্নার ফোল্ড", clip: "polygon(0 0,82% 0,100% 36%,100% 100%,0 100%)", radius: "0", pad: "6px 14px 6px 11px", minW: "0", minH: "0", inset: true },
        { key: "price_tag", en: "Price Tag", bn: "প্রাইস ট্যাগ", clip: "polygon(20% 0,100% 0,100% 100%,20% 100%,0 50%)", radius: "0", pad: "6px 12px 6px 16px", minW: "0", minH: "0", inset: true },
        { key: "leaf_petal", en: "Leaf Petal", bn: "পাতা শেপ", clip: "", radius: "18px 2px 18px 2px", pad: "6px 13px", minW: "0", minH: "0", inset: true },
        { key: "floating_pill", en: "Floating Pill", bn: "ফ্লোটিং পিল", clip: "", radius: "999px", pad: "6px 14px", minW: "0", minH: "0", inset: true },
        { key: "round_coin", en: "Round Coin", bn: "গোল কয়েন", clip: "", radius: "50%", pad: "0", minW: "42px", minH: "42px", inset: true },
        { key: "flush_corner", en: "Flush Corner", bn: "ফ্লাশ কর্নার", clip: "", radius: "flush", pad: "6px 14px", minW: "0", minH: "0", inset: false }
    ];
    const styles = [
        { key: "shimmer", en: "Shimmer", bn: "শিমার", anim: "newBadgeShine 2.2s linear infinite", glowMul: 1 },
        { key: "glow", en: "Neon Glow", bn: "নিয়ন গ্লো", anim: "heRockNewSparkle 1.9s ease-in-out infinite", glowMul: 1.4 },
        { key: "float", en: "Float Lift", bn: "ফ্লোট লিফট", anim: "heSwipeFloat 2.3s ease-in-out infinite", glowMul: 1.1 },
        { key: "crisp", en: "Crisp", bn: "ক্রিস্প", anim: "none", glowMul: 0.85 }
    ];
    const out = [];
    for (let i = 0; i < 108; i++) {
        const shp = shapes[i % shapes.length];
        const st = styles[Math.floor(i / shapes.length) % styles.length];
        out.push({
            id: `new_badge_${i + 1}`,
            nameEn: `${i + 1}. ${shp.en} · ${st.en}`,
            nameBn: `${i + 1}. ${shp.bn} · ${st.bn}`,
            shapeKey: shp.key,
            clip: shp.clip,
            radius: shp.radius,
            pad: shp.pad,
            minW: shp.minW,
            minH: shp.minH,
            inset: shp.inset,
            anim: st.anim,
            glowMul: st.glowMul
        });
    }
    return out;
})();

let hePendingNewBadgePos = "";
let hePendingNewBadgeColor = "";
function getHeNewBadgeColorObj(colorId) {
    return HE_NEW_BADGE_COLORS.find(c => c.id === colorId) || HE_NEW_BADGE_COLORS[0];
}
function selectHeNewBadgeColor(colorId, btn) {
    hePendingNewBadgeColor = colorId;
    document.querySelectorAll("#heNewBadgeColorTabs .he-nb-color-dot").forEach(b => b.classList.toggle("active", b.dataset.color === colorId));
    const okBtn = document.getElementById("heBtnApplyUiOk");
    if (okBtn) okBtn.disabled = false;
    renderHeUiStylesPanel();
}
function selectHeNewBadgePos(pos, btn) {
    hePendingNewBadgePos = pos;
    document.querySelectorAll("#heNewBadgePosTabs .he-wp-mode-tab").forEach(b => b.classList.toggle("active", b.dataset.pos === pos));
    const okBtn = document.getElementById("heBtnApplyUiOk");
    if (okBtn) okBtn.disabled = false;
    renderHeUiLivePreview();
}
function getHeUiTemplateListForTarget(target) {
    if (target === "searchBar") return HE_SEARCH_TEMPLATES;
    if (target === "backToTop") return HE_BTT_TEMPLATES;
    if (target === "topMenu") return HE_TOP_MENU_TEMPLATES;
    if (target === "playBtn") return HE_PLAY_BTN_TEMPLATES;
    if (target === "popupPlayer") return HE_POPUP_TEMPLATES;
    if (target === "backBtn") return HE_BACK_BTN_TEMPLATES;
    if (target === "closeBtn") return HE_CLOSE_BTN_TEMPLATES;
    if (target === "navArrow") return HE_NAV_ARROW_TEMPLATES;
    if (target === "photoMenuBtn") return HE_PHOTO_MENU_TEMPLATES;
    if (target === "photoCaption") return HE_PHOTO_CAPTION_TEMPLATES;
    if (target === "swipeAnim") return HE_SWIPE_ANIM_TEMPLATES;
    if (target === "homeHeadingIcon" || target === "homeHeadings") return HE_HOME_HEADING_ICON_TEMPLATES;
    if (target === "newBadge") return HE_NEW_BADGE_TEMPLATES;
    return HE_MENU_THANK_TEMPLATES;
}
const HE_MENU_ICON_SVGS = [
    { id: "3bar", label: "3-Bar Classic", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>' },
    { id: "3dot_v", label: "3-Dot Vertical", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>' },
    { id: "3dot_h", label: "3-Dot Horizontal", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>' },
    { id: "grid_bento", label: "Bento 4-Grid", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/></svg>' },
    { id: "diamond_menu", label: "Diamond Dots", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="12" cy="4.5" r="2"/><circle cx="19.5" cy="12" r="2"/><circle cx="12" cy="19.5" r="2"/><circle cx="4.5" cy="12" r="2"/></svg>' },
    { id: "2bar_minimal", label: "Minimal 2-Bar", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="15" y2="15"/></svg>' },
    { id: "stagger_left", label: "Stagger Left", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="4" y1="6" x2="18" y2="6"/><line x1="8" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="14" y2="18"/></svg>' },
    { id: "stagger_right", label: "Stagger Right", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="6" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="16" y2="12"/><line x1="10" y1="18" x2="20" y2="18"/></svg>' },
    { id: "pyramid_bars", label: "Pyramid Bars", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="9" y1="6" x2="15" y2="6"/><line x1="6" y1="12" x2="18" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>' },
    { id: "funnel_bars", label: "Funnel Bars", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="6" y1="12" x2="18" y2="12"/><line x1="10" y1="18" x2="14" y2="18"/></svg>' },
    { id: "9dot_matrix", label: "9-Dot Matrix", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="5" cy="5" r="1.8"/><circle cx="12" cy="5" r="1.8"/><circle cx="19" cy="5" r="1.8"/><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/><circle cx="5" cy="19" r="1.8"/><circle cx="12" cy="19" r="1.8"/><circle cx="19" cy="19" r="1.8"/></svg>' },
    { id: "ring_dots", label: "Ring 4-Dots", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="8" cy="8" r="2.5"/><circle cx="16" cy="8" r="2.5"/><circle cx="8" cy="16" r="2.5"/><circle cx="16" cy="16" r="2.5"/></svg>' },
    { id: "hex_menu", label: "Hexagon Menu", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5"/><line x1="8" y1="12" x2="16" y2="12"/></svg>' },
    { id: "circle_3bar", label: "Circle 3-Bar", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><line x1="8" y1="9" x2="16" y2="9"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="8" y1="15" x2="16" y2="15"/></svg>' },
    { id: "squircle_3bar", label: "Box 3-Bar", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="5"/><line x1="7.5" y1="9" x2="16.5" y2="9"/><line x1="7.5" y1="12" x2="16.5" y2="12"/><line x1="7.5" y1="15" x2="16.5" y2="15"/></svg>' },
    { id: "plus_cross", label: "Crystal Plus", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="12" y1="4" x2="12" y2="20"/><line x1="4" y1="12" x2="20" y2="12"/></svg>' },
    { id: "star_4pt", label: "Sparkle Menu", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l2.3 6.7L21 12l-6.7 2.3L12 21l-2.3-6.7L3 12l6.7-2.3z"/></svg>' },
    { id: "compass_dot", label: "Compass Orbit", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/></svg>' },
    { id: "slant_bars", label: "Slanted Bars", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="6" y1="6" x2="20" y2="6"/><line x1="5" y1="12" x2="19" y2="12"/><line x1="4" y1="18" x2="18" y2="18"/></svg>' },
    { id: "wave_lines", label: "Wave Menu", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7c3-2 5 2 8 0s5-2 8 0"/><path d="M4 12c3-2 5 2 8 0s5-2 8 0"/><path d="M4 17c3-2 5 2 8 0s5-2 8 0"/></svg>' },
    { id: "capsule_bars", label: "Capsule Stack", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><rect x="4" y="5" width="16" height="3.2" rx="1.6"/><rect x="4" y="10.4" width="12" height="3.2" rx="1.6"/><rect x="4" y="15.8" width="16" height="3.2" rx="1.6"/></svg>' },
    { id: "dot_bar_combo", label: "Bullet Lines", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="5" cy="7" r="1.5" fill="currentColor"/><line x1="9" y1="7" x2="20" y2="7"/><circle cx="5" cy="12" r="1.5" fill="currentColor"/><line x1="9" y1="12" x2="20" y2="12"/><circle cx="5" cy="17" r="1.5" fill="currentColor"/><line x1="9" y1="17" x2="20" y2="17"/></svg>' },
    { id: "chevron_menu", label: "Chevron Stack", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><polyline points="6 8 12 13 18 8"/><polyline points="6 14 12 19 18 14"/></svg>' },
    { id: "window_pane", label: "Window Pane", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><line x1="12" y1="4" x2="12" y2="20"/><line x1="4" y1="12" x2="20" y2="12"/></svg>' },
    { id: "equalizer", label: "Equalizer", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="6" y1="19" x2="6" y2="10"/><line x1="12" y1="19" x2="12" y2="5"/><line x1="18" y1="19" x2="18" y2="13"/></svg>' },
    { id: "sliders_h", label: "Control Sliders", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><circle cx="9" cy="7" r="2" fill="currentColor"/><line x1="4" y1="17" x2="20" y2="17"/><circle cx="15" cy="17" r="2" fill="currentColor"/></svg>' },
    { id: "tri_dots", label: "Triangle Dots", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="12" cy="5.5" r="2.2"/><circle cx="6" cy="17" r="2.2"/><circle cx="18" cy="17" r="2.2"/></svg>' },
    { id: "double_ring", label: "Double Ring", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/></svg>' },
    { id: "crown_menu", label: "Crown Menu", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 17L6 7l6 5 6-5 2 10z"/><line x1="4" y1="20" x2="20" y2="20"/></svg>' },
    { id: "honeycomb", label: "Honeycomb", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9"><polygon points="12,3 17,6 17,11 12,14 7,11 7,6"/><polygon points="7,11 12,14 12,19 7,22 2,19 2,14"/><polygon points="17,11 22,14 22,19 17,22 12,19 12,14"/></svg>' },
    { id: "target_grid", label: "Crosshair Menu", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="7"/><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/></svg>' },
    { id: "corner_4", label: "4-Corner Focus", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>' },
    { id: "gem_cut", label: "Crystal Gem", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="6,4 18,4 21,9 12,20 3,9"/><line x1="3" y1="9" x2="21" y2="9"/></svg>' },
    { id: "arrow_bars", label: "Arrow Drawer", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="4" y1="7" x2="15" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="15" y2="17"/><polyline points="17 9 20 12 17 15"/></svg>' },
    { id: "shield_bars", label: "Shield Drawer", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3l7 3v6c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6l7-3z"/><line x1="9" y1="11" x2="15" y2="11"/><line x1="9" y1="14" x2="15" y2="14"/></svg>' },
    { id: "leaf_menu", label: "Leaf Menu", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 19C5 10 11 4 20 4c0 9-6 15-15 15z"/><line x1="5" y1="19" x2="13" y2="11"/></svg>' },
    { id: "layers_3", label: "3D Layers", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="12,3 21,8 12,13 3,8"/><polyline points="3 12 12 17 21 12"/><polyline points="3 16 12 21 21 16"/></svg>' },
    { id: "orbit_3", label: "Atom Orbit", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9"><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(45 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(-45 12 12)"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/></svg>' },
    { id: "dots_x", label: "X-Dots Grid", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="6" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="12" cy="12" r="2.2"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg>' },
    { id: "bars_split", label: "Split Bars", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="4" y1="7" x2="10" y2="7"/><line x1="14" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="10" y2="17"/><line x1="14" y1="17" x2="20" y2="17"/></svg>' },
    { id: "4_pills", label: "4-Pill Grid", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><rect x="4" y="5" width="7" height="5" rx="2.5"/><rect x="13" y="5" width="7" height="5" rx="2.5"/><rect x="4" y="14" width="7" height="5" rx="2.5"/><rect x="13" y="14" width="7" height="5" rx="2.5"/></svg>' },
    { id: "sun_burst", label: "Sunburst Menu", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/><line x1="4.9" y1="4.9" x2="7.1" y2="7.1"/><line x1="16.9" y1="16.9" x2="19.1" y2="19.1"/><line x1="19.1" y1="4.9" x2="16.9" y2="7.1"/><line x1="7.1" y1="16.9" x2="4.9" y2="19.1"/></svg>' },
    { id: "zig_zag", label: "Pulse Line", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 12 7 6 11 18 15 8 18 14 21 12"/></svg>' },
    { id: "ribbon_menu", label: "Bookmark Menu", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 4h12v16l-6-4-6 4V4z"/></svg>' },
    { id: "infinity_menu", label: "Infinity Loop", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.74-8z"/></svg>' },
    { id: "dot_ring_6", label: "Hexa Dots", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="12" cy="4.5" r="1.9"/><circle cx="18.5" cy="8.2" r="1.9"/><circle cx="18.5" cy="15.8" r="1.9"/><circle cx="12" cy="19.5" r="1.9"/><circle cx="5.5" cy="15.8" r="1.9"/><circle cx="5.5" cy="8.2" r="1.9"/></svg>' },
    { id: "dock_bars", label: "App Dock", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="14" rx="4"/><line x1="8" y1="15" x2="16" y2="15"/></svg>' },
    { id: "spiral_menu", label: "Vortex Swirl", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 12a2 2 0 1 0-2-2 4 4 0 1 0 4 4 6 6 0 1 0-6-6 8 8 0 1 0 8 8"/></svg>' },
    { id: "chevron_r", label: "Double Arrow", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><polyline points="7 7 12 12 7 17"/><polyline points="13 7 18 12 13 17"/></svg>' },
    { id: "crown_dots", label: "Royal 5-Dots", svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="5" cy="10" r="1.8"/><circle cx="12" cy="6" r="2.2"/><circle cx="19" cy="10" r="1.8"/><rect x="5" y="15" width="14" height="3" rx="1.5"/></svg>' }
];

function getHeMenuIconForTplIdx(idx) {
    return HE_MENU_ICON_SVGS[idx % HE_MENU_ICON_SVGS.length];
}
let heUiPreviewAnimTimer = null;
function renderHeUiLivePreview() {
    if (heUiPreviewAnimTimer) { clearInterval(heUiPreviewAnimTimer); heUiPreviewAnimTimer = null; }
    const stage = document.getElementById("heUiLivePreviewStage");
    const editBtn = document.getElementById("heBtnEditSearchPlaceholder");
    if (!stage) return;
    if (editBtn) editBtn.style.display = (heActiveUiTarget === "searchBar") ? "inline-flex" : "none";
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const ui = (heLiveConfig && heLiveConfig.uiStyles) ? heLiveConfig.uiStyles : {};
    const cur = ui[heActiveUiTarget] || {};
    const activeId = hePendingUiTplId || cur.templateId;
    const isPreviewing = !!(hePendingUiTplId || (heActiveUiTarget === "searchBar" && hePendingSearchTextAnimId));
    const statusBadge = `<div style="width:100%;text-align:center;margin-top:6px;font-size:10px;font-weight:700;opacity:0.75;">${isPreviewing ? (isBN ? "⏳ প্রিভিউ চলছে — সেভ করতে OK চাপুন" : "⏳ Previewing — Press OK to apply") : (isBN ? "✓ বর্তমানে ওয়েবসাইটে এটি চালু আছে" : "✓ Currently Active on Website")}</div>`;

    if (heActiveUiTarget === "searchBar") {
        const tpl = HE_SEARCH_TEMPLATES.find(x => x.id === activeId) || HE_SEARCH_TEMPLATES[0];
        const ph = isBN ? (heLiveConfig.searchPlaceholderBn || "ইমোজি বা লেখা দিয়ে সার্চ করুন...") : (heLiveConfig.searchPlaceholderEn || "Search by emoji or text...");
        const svg = HE_SEARCH_ICON_SVGS[tpl.icon] || HE_SEARCH_ICON_SVGS.magnifier;
        const tAnim = getHeActiveSearchTextAnimTpl();
        const showCaret = (tAnim.mode === "typing" || tAnim.mode === "smooth_typing" || tAnim.mode === "caret_slide");
        const txtAnimStyle = tAnim.mode === "css" ? `animation:${tAnim.cssAnim};display:inline-block;` : "display:inline-block;";
        const cls = tAnim.mode === "css_class" ? tAnim.cssClass : "";
        stage.innerHTML = `
            <div style="display:flex;align-items:center;justify-content:space-between;width:100%;max-width:340px;padding:8px 14px;background:rgba(255,255,255,0.12);border:${tpl.borderStyle} currentColor;border-radius:${tpl.radius};backdrop-filter:blur(${tpl.blur}px);overflow:hidden;${tpl.clip ? "clip-path:" + tpl.clip + ";" : ""}${tpl.extraCss || ""}">
                <span style="font-size:12px;opacity:0.9;white-space:nowrap;overflow:hidden;"><span id="heUiPrevAnimTxt" class="${cls}" style="${txtAnimStyle}">${tAnim.mode === "letter_wave" ? Array.from(ph).map((ch, i) => `<span class="he-ph-char-wave" style="animation-delay:${(i * 0.05).toFixed(2)}s">${ch === " " ? "&nbsp;" : ch.replace(/</g, "&lt;")}</span>`).join("") : String(ph).replace(/</g, "&lt;")}</span>${showCaret ? '<span class="he-typing-caret"></span>' : ""}</span>
                <span class="he-tpl-mini-icon">${svg}</span>
            </div>
            ${statusBadge}
        `;
        const prevTxtEl = document.getElementById("heUiPrevAnimTxt");
        if (prevTxtEl && showCaret) {
            let idx = 1, dir = 1, pause = 0;
            prevTxtEl.textContent = ph.slice(0, idx);
            heUiPreviewAnimTimer = setInterval(() => {
                if (!document.body.contains(prevTxtEl)) { clearInterval(heUiPreviewAnimTimer); return; }
                if (pause > 0) { pause--; return; }
                idx += dir;
                if (idx >= ph.length) { idx = ph.length; dir = -1; pause = 10; }
                else if (idx <= 0) { idx = 0; dir = 1; pause = 3; }
                prevTxtEl.textContent = ph.slice(0, idx);
            }, tAnim.speed || 60);
        } else if (prevTxtEl && (tAnim.mode === "word_pop" || tAnim.mode === "word_cycle")) {
            const words = ph.split(/\s+/).filter(Boolean);
            let w = 1;
            prevTxtEl.textContent = words[0] || ph;
            heUiPreviewAnimTimer = setInterval(() => {
                if (!document.body.contains(prevTxtEl)) { clearInterval(heUiPreviewAnimTimer); return; }
                w = (w % Math.max(1, words.length)) + 1;
                prevTxtEl.textContent = (tAnim.mode === "word_cycle") ? words[w - 1] : words.slice(0, w).join(" ");
            }, tAnim.speed || 380);
        }
    } else if (heActiveUiTarget === "backToTop") {
        const tpl = HE_BTT_TEMPLATES.find(x => x.id === activeId) || HE_BTT_TEMPLATES[0];
        const svg = HE_BTT_ICON_SVGS[tpl.icon] || HE_BTT_ICON_SVGS.arrow_up;
        stage.innerHTML = `
            <div style="width:48px;height:48px;display:inline-flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.14);border:1px solid currentColor;border-radius:${tpl.radius};backdrop-filter:blur(18px);${tpl.clip ? "clip-path:" + tpl.clip + ";" : ""}animation:${tpl.anim || "none"};">
                <span class="he-tpl-mini-icon">${svg}</span>
            </div>
            ${statusBadge}
        `;
    } else if (heActiveUiTarget === "topMenu") {
        const idx = Math.max(0, HE_TOP_MENU_TEMPLATES.findIndex(x => x.id === activeId));
        const tpl = HE_TOP_MENU_TEMPLATES[idx] || HE_TOP_MENU_TEMPLATES[0];
        const mIcon = getHeMenuIconForTplIdx(idx);
        stage.innerHTML = `
            <div style="display:inline-flex;align-items:center;gap:10px;padding:9px 16px;font-size:12px;font-weight:700;background:rgba(255,255,255,0.12);border:${tpl.borderStyle} currentColor;border-radius:${tpl.radius};backdrop-filter:blur(${tpl.blur}px);${tpl.extra || ""}">
                <span class="he-tpl-mini-icon">${mIcon.svg}</span>
                <span>${isBN ? `টপ মেনু (${mIcon.label})` : `Top Menu (${mIcon.label})`}</span>
            </div>
            ${statusBadge}
        `;
    } else if (heActiveUiTarget === "playBtn") {
        const tpl = HE_PLAY_BTN_TEMPLATES.find(x => x.id === activeId) || HE_PLAY_BTN_TEMPLATES[0];
        stage.innerHTML = `
            <div style="position:relative;width:190px;height:106px;border-radius:12px;overflow:hidden;background:linear-gradient(135deg,#0f172a,#7c2d12,#be185d);display:flex;align-items:center;justify-content:center;border:1px solid rgba(255,255,255,0.22);">
                <div style="width:54px;height:54px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.22);border:${tpl.borderFull || "2px solid rgba(255,255,255,0.85)"};border-radius:${tpl.radius};backdrop-filter:blur(${tpl.blur}px);color:#fff;box-shadow:${tpl.shadow};animation:${tpl.anim || "none"};">${tpl.svg}</div>
            </div>
            ${statusBadge}
        `;
    } else if (heActiveUiTarget === "popupPlayer") {
        const tpl = HE_POPUP_TEMPLATES.find(x => x.id === activeId) || HE_POPUP_TEMPLATES[0];
        stage.innerHTML = `
            <div style="width:220px;padding:8px;background:rgba(15,23,42,0.55);border:${tpl.borderStyle} rgba(255,255,255,0.45);border-radius:${tpl.radius};backdrop-filter:blur(${tpl.blur}px);box-shadow:${tpl.shadow};">
                <div style="display:flex;justify-content:space-between;align-items:center;font-size:10px;font-weight:800;margin-bottom:6px;padding:0 4px;">
                    <span>❐ ${isBN ? "পপআপ প্লেয়ার" : "Popup Player"}</span>
                    <span>✕</span>
                </div>
                <div style="width:100%;height:68px;border-radius:8px;background:linear-gradient(135deg,#1e293b,#f59e0b);display:flex;align-items:center;justify-content:center;color:#fff;font-size:18px;">▶</div>
            </div>
            ${statusBadge}
        `;
    } else if (heActiveUiTarget === "backBtn") {
        const tpl = HE_BACK_BTN_TEMPLATES.find(x => x.id === activeId) || HE_BACK_BTN_TEMPLATES[0];
        stage.innerHTML = `
            <div style="width:50px;height:50px;display:inline-flex;align-items:center;justify-content:center;background:var(--card-bg, rgba(255,255,255,0.16));border:${tpl.borderStyle} var(--accent, currentColor);color:var(--accent, #f59e0b);border-radius:${tpl.radius};backdrop-filter:blur(${tpl.blur}px);box-shadow:${tpl.shadow};">${tpl.svg}</div>
            ${statusBadge}
        `;
    } else if (heActiveUiTarget === "closeBtn") {
        const tpl = HE_CLOSE_BTN_TEMPLATES.find(x => x.id === activeId) || HE_CLOSE_BTN_TEMPLATES[0];
        stage.innerHTML = `
            <div style="width:50px;height:50px;display:inline-flex;align-items:center;justify-content:center;background:linear-gradient(135deg, rgba(244,114,182,0.3), rgba(251,146,60,0.3));border:${tpl.borderStyle} var(--accent, #fff);color:#fff;border-radius:${tpl.radius};backdrop-filter:blur(${tpl.blur}px);box-shadow:${tpl.shadow};">${tpl.svg}</div>
            ${statusBadge}
        `;
    } else if (heActiveUiTarget === "navArrow") {
        const tpl = HE_NAV_ARROW_TEMPLATES.find(x => x.id === activeId) || HE_NAV_ARROW_TEMPLATES[0];
        const boxCss = tpl.finish === "floating"
            ? "padding:8px;color:#fff;"
            : `width:44px;height:44px;background:rgba(255,255,255,0.16);border:1.5px solid rgba(255,255,255,0.55);border-radius:${tpl.radius};backdrop-filter:blur(10px);color:#fff;`;
        stage.innerHTML = `
            <div style="display:flex;align-items:center;justify-content:space-between;width:220px;padding:12px 14px;border-radius:14px;background:linear-gradient(135deg,#0f172a,#312e81);">
                <span style="display:inline-flex;align-items:center;justify-content:center;${boxCss}">${tpl.prevSvg}</span>
                <span style="font-size:11px;opacity:0.75;color:#fff;">${isBN ? "ছবি প্রিভিউ" : "Photo"}</span>
                <span style="display:inline-flex;align-items:center;justify-content:center;${boxCss}">${tpl.nextSvg}</span>
            </div>
            ${statusBadge}
        `;
    } else if (heActiveUiTarget === "photoMenuBtn") {
        const tpl = HE_PHOTO_MENU_TEMPLATES.find(x => x.id === activeId) || HE_PHOTO_MENU_TEMPLATES[0];
        stage.innerHTML = `
            <div style="display:flex;align-items:center;gap:14px;">
                <div style="width:46px;height:46px;display:inline-flex;align-items:center;justify-content:center;background:linear-gradient(135deg, rgba(244,114,182,0.3), rgba(251,146,60,0.3));border:${tpl.borderStyle} var(--accent, #fff);color:#fff;border-radius:${tpl.radius};backdrop-filter:blur(${tpl.blur}px);">${tpl.svg}</div>
                <div style="width:130px;padding:8px 10px;background:var(--bg-color, rgba(15,23,42,0.8));border:2px solid var(--accent, #f59e0b);border-radius:${tpl.boxRadius};backdrop-filter:blur(${tpl.blur}px);font-size:11px;font-weight:700;">
                    <div>${isBN ? "মেনু বক্স" : "Menu Box"}</div>
                    <div style="font-size:9px;opacity:0.7;margin-top:2px;">Date · Audio · Save</div>
                </div>
            </div>
            ${statusBadge}
        `;
    } else if (heActiveUiTarget === "photoCaption") {
        const tpl = HE_PHOTO_CAPTION_TEMPLATES.find(x => x.id === activeId) || HE_PHOTO_CAPTION_TEMPLATES[0];
        stage.innerHTML = `
            <div style="padding:7px 16px;font-size:12px;font-weight:700;color:#fff;background:${tpl.bg};border:${tpl.border};${tpl.borderLeft ? "border-left:" + tpl.borderLeft + ";" : ""}${tpl.borderBottom ? "border-bottom:" + tpl.borderBottom + ";" : ""}border-radius:${tpl.radius};backdrop-filter:blur(${tpl.blur}px);box-shadow:${tpl.shadow};text-shadow:${tpl.textShadow};letter-spacing:${tpl.letterSpacing};">
                ${isBN ? "হানি এন্টারটেইনমেন্ট — ক্যাপশন" : "Honey Entertainment — Caption"}
            </div>
            ${statusBadge}
        `;
    } else if (heActiveUiTarget === "swipeAnim") {
        const tpl = HE_SWIPE_ANIM_TEMPLATES.find(x => x.id === activeId) || HE_SWIPE_ANIM_TEMPLATES[0];
        stage.innerHTML = `
            <div style="display:inline-flex;align-items:center;gap:8px;padding:7px 16px;border-radius:${tpl.radius};background:rgba(15,23,42,0.55);border:1.5px solid rgba(255,255,255,0.45);color:#fff;font-size:12px;font-weight:700;">
                <span>${isBN ? "সোয়াইপ" : "Swipe"}</span>
                <span style="display:inline-flex;align-items:center;animation:${tpl.animName} ${tpl.duration} ease-in-out infinite;">${tpl.svg}</span>
            </div>
            ${statusBadge}
        `;
    } else if (heActiveUiTarget === "homeHeadingIcon" || heActiveUiTarget === "homeHeadings") {
        const tpl = HE_HOME_HEADING_ICON_TEMPLATES.find(x => x.id === activeId) || HE_HOME_HEADING_ICON_TEMPLATES[0];
        stage.innerHTML = `
            <div style="display:inline-flex;align-items:center;gap:10px;font-size:15px;font-weight:900;">
                <span style="display:inline-flex;align-items:center;color:var(--accent, #f59e0b);animation:${tpl.anim};">${tpl.svg}</span>
                <span>${isBN ? "রিলস ভিডিও :-" : "Reels Video :-"}</span>
            </div>
            ${statusBadge}
        `;
    } else if (heActiveUiTarget === "newBadge") {
        const tpl = HE_NEW_BADGE_TEMPLATES.find(x => x.id === activeId) || HE_NEW_BADGE_TEMPLATES[0];
        const col = getHeNewBadgeColorObj(hePendingNewBadgeColor || cur.colorId || "classic_red");
        const pos = hePendingNewBadgePos || cur.position || "top-right";
        const offset = tpl.inset ? "8px" : "0px";
        const posCss = pos === "top-left" ? `top:${offset};left:${offset};`
            : pos === "bottom-right" ? `bottom:${offset};right:${offset};`
            : pos === "bottom-left" ? `bottom:${offset};left:${offset};`
            : `top:${offset};right:${offset};`;
        let rad = tpl.radius;
        if (rad === "flush") {
            rad = (pos === "top-left" || pos === "bottom-right") ? "14px 0 14px 0" : "0 14px 0 14px";
        }
        const clipCss = tpl.clip ? `clip-path:${tpl.clip};` : "";
        const sizeCss = (tpl.minW && tpl.minW !== "0") ? `min-width:${tpl.minW};min-height:${tpl.minH};` : "";
        stage.innerHTML = `
            <div style="position:relative;width:230px;height:126px;border-radius:14px;overflow:hidden;background:linear-gradient(135deg,#0f172a,#1e293b,#312e81);border:1px solid rgba(255,255,255,0.2);display:flex;align-items:center;justify-content:center;color:#fff;font-size:12px;font-weight:700;">
                <span style="opacity:0.7;">▶ ${isBN ? "ভিডিও প্রিভিউ" : "Video Card"}</span>
                <div style="position:absolute;${posCss}display:inline-flex;align-items:center;justify-content:center;padding:${tpl.pad};${sizeCss}background:${col.bg};background-size:200% auto;color:${col.color};border-radius:${rad};${clipCss}filter:drop-shadow(0 3px 8px ${col.glow});font-size:10px;font-weight:900;letter-spacing:0.8px;line-height:1;animation:${tpl.anim};">${isBN ? "নতুন" : "NEW"}</div>
            </div>
            ${statusBadge}
        `;
    } else {
        const tpl = HE_MENU_THANK_TEMPLATES.find(x => x.id === activeId) || HE_MENU_THANK_TEMPLATES[0];
        stage.innerHTML = `
            <div style="padding:10px 18px;font-size:12px;font-weight:700;background:rgba(255,255,255,0.12);border:${tpl.borderStyle} currentColor;border-radius:${tpl.radius};backdrop-filter:blur(${tpl.blur}px);${tpl.extra || ""}">
                ${isBN ? "💖 ধন্যবাদ বার প্রিভিউ" : "💖 Thank You Bar Preview"}
            </div>
            ${statusBadge}
        `;
    }
}

function renderHeUiStylesPanel() {
    const grid = document.getElementById("heUiTemplatesGrid");
    const okBtn = document.getElementById("heBtnApplyUiOk");
    const lbl = document.getElementById("heUiPendingLabel");
    const ui = (heLiveConfig && heLiveConfig.uiStyles) ? heLiveConfig.uiStyles : {};
    const cur = ui[heActiveUiTarget] || {};
    const list = getHeUiTemplateListForTarget(heActiveUiTarget);
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    if (grid) {
        grid.innerHTML = list.map((p, idx) => {
            const isSel = hePendingUiTplId === p.id;
            const isApp = cur.templateId === p.id;
            let iconHtml = `<span class="he-tpl-shape-mini" style="border-radius:${p.radius || "16px"};border:${p.borderStyle || "1px solid"} currentColor;${p.clip ? "clip-path:" + p.clip + ";" : ""}"></span>`;
            if (heActiveUiTarget === "searchBar" && p.icon) iconHtml = `<span class="he-tpl-mini-icon">${HE_SEARCH_ICON_SVGS[p.icon] || ""}</span>`;
            else if (heActiveUiTarget === "backToTop" && p.icon) iconHtml = `<span class="he-tpl-mini-icon" style="animation:${p.anim || "none"};">${HE_BTT_ICON_SVGS[p.icon] || ""}</span>`;
            else if (heActiveUiTarget === "topMenu") {
                const mIcon = getHeMenuIconForTplIdx(idx);
                iconHtml = `<span class="he-tpl-mini-icon">${mIcon.svg}</span>`;
            } else if (heActiveUiTarget === "playBtn" || heActiveUiTarget === "backBtn" || heActiveUiTarget === "closeBtn" || heActiveUiTarget === "photoMenuBtn") {
                iconHtml = `<span class="he-tpl-mini-icon">${p.svg || ""}</span>`;
            } else if (heActiveUiTarget === "navArrow") {
                iconHtml = `<span class="he-tpl-mini-icon" style="gap:2px;">${p.prevSvg || ""}${p.nextSvg || ""}</span>`;
            } else if (heActiveUiTarget === "swipeAnim") {
                iconHtml = `<span class="he-tpl-mini-icon" style="animation:${p.animName} ${p.duration} ease-in-out infinite;">${p.svg || ""}</span>`;
            } else if (heActiveUiTarget === "homeHeadingIcon" || heActiveUiTarget === "homeHeadings") {
                iconHtml = `<span class="he-tpl-mini-icon" style="animation:${p.anim};">${p.svg || ""}</span>`;
            } else if (heActiveUiTarget === "photoCaption") {
                iconHtml = `<span style="display:inline-block;padding:2px 8px;font-size:10px;background:${p.bg};border:${p.border};border-radius:${p.radius};">Aa</span>`;
            } else if (heActiveUiTarget === "newBadge") {
                const activeCol = getHeNewBadgeColorObj(hePendingNewBadgeColor || cur.colorId || "classic_red");
                const chipRad = (p.radius === "flush") ? "0 10px 0 10px" : (p.radius || "0");
                const chipClip = p.clip ? `clip-path:${p.clip};` : "";
                const chipMin = (p.minW && p.minW !== "0") ? "min-width:36px;min-height:36px;padding:4px;" : "padding:5px 10px;";
                iconHtml = `<span style="display:inline-flex;align-items:center;justify-content:center;${chipMin}font-size:8px;font-weight:900;line-height:1;background:${activeCol.bg};color:${activeCol.color};border-radius:${chipRad};${chipClip}filter:drop-shadow(0 2px 5px ${activeCol.glow});">${isBN ? "নতুন" : "NEW"}</span>`;
            }
            const safeChipRadius = (heActiveUiTarget === "newBadge" || p.radius === "flush" || p.radius === "tab") ? "14px" : (p.radius || "16px");
            const outerClip = (heActiveUiTarget === "newBadge" || !p.clip) ? "" : `clip-path:${p.clip};`;
            return `
                <button type="button" class="he-tpl-chip ${isSel ? "selected" : ""} ${isApp ? "applied" : ""}" onclick="selectHeUiTemplate('${p.id}')" style="border-radius:${safeChipRadius};${outerClip}" title="${isBN ? p.nameBn : p.nameEn}">
                    ${iconHtml}
                    <span>${isBN ? p.nameBn : p.nameEn}</span>
                    ${isApp ? `<small style="font-size:10px;opacity:0.85;">${isBN ? "✓ চালু" : "✓ Active"}</small>` : ""}
                </button>
            `;
        }).join("");
    }
    const posBox = document.getElementById("heNewBadgePosBox");
    if (posBox) {
        posBox.style.display = (heActiveUiTarget === "newBadge") ? "block" : "none";
        if (heActiveUiTarget === "newBadge") {
            const activeColor = hePendingNewBadgeColor || cur.colorId || "classic_red";
            const colorTabs = document.getElementById("heNewBadgeColorTabs");
            if (colorTabs) {
                colorTabs.innerHTML = HE_NEW_BADGE_COLORS.map(c => {
                    const act = c.id === activeColor;
                    return `<button type="button" class="he-nb-color-dot ${act ? "active" : ""}" data-color="${c.id}" onclick="selectHeNewBadgeColor('${c.id}', this)" title="${isBN ? c.bn : c.en}" style="display:inline-flex;align-items:center;gap:5px;padding:4px 9px;border-radius:999px;border:${act ? "2px solid #fbbf24" : "1px solid rgba(148,163,184,0.45)"};background:${act ? "rgba(251,191,36,0.18)" : "rgba(15,23,42,0.22)"};color:inherit;font-size:11px;font-weight:700;cursor:pointer;"><span style="width:13px;height:13px;border-radius:50%;background:${c.bg};border:1px solid rgba(255,255,255,0.65);box-shadow:0 0 6px ${c.glow};display:inline-block;"></span><span>${isBN ? c.bn : c.en}</span></button>`;
                }).join("");
            }
            const activePos = hePendingNewBadgePos || cur.position || "top-right";
            document.querySelectorAll("#heNewBadgePosTabs .he-wp-mode-tab").forEach(b => b.classList.toggle("active", b.dataset.pos === activePos));
        }
    }
    if (okBtn) okBtn.disabled = !(hePendingUiTplId || (heActiveUiTarget === "newBadge" && (hePendingNewBadgePos || hePendingNewBadgeColor)));
    if (lbl) {
        const selTpl = list.find(x => x.id === hePendingUiTplId);
        lbl.textContent = selTpl ? (isBN ? `সিলেক্টেড: ${selTpl.nameBn} — সেভ করতে OK চাপুন` : `Selected: ${selTpl.nameEn} — Press OK to apply`) : (heActiveUiTarget === "newBadge" && (hePendingNewBadgePos || hePendingNewBadgeColor) ? (isBN ? "নতুন রঙ বা কোণা সিলেক্ট করা হয়েছে — সেভ করতে OK চাপুন" : "New color or corner selected — Press OK to apply") : (isBN ? "যেকোনো টেমপ্লেট সিলেক্ট করে OK চাপুন" : "Select any template, then press OK"));
    }
    const txtSec = document.getElementById("heSearchTextAnimSection");
    if (txtSec) {
        txtSec.style.display = (heActiveUiTarget === "searchBar") ? "block" : "none";
        if (heActiveUiTarget === "searchBar") {
            const tGrid = document.getElementById("heSearchTextAnimGrid");
            const tOk = document.getElementById("heBtnApplySearchTextAnimOk");
            const tLbl = document.getElementById("heSearchTextAnimPendingLabel");
            const activeTextId = (ui.searchTextAnim && ui.searchTextAnim.templateId) || "";
            if (tGrid) {
                tGrid.innerHTML = HE_SEARCH_TEXT_ANIM_TEMPLATES.map(p => {
                    const isSel = hePendingSearchTextAnimId === p.id;
                    const isApp = activeTextId === p.id;
                    return `
                        <button type="button" class="he-tpl-chip ${isSel ? "selected" : ""} ${isApp ? "applied" : ""}" onclick="selectHeSearchTextAnim('${p.id}')" title="${isBN ? p.nameBn : p.nameEn}">
                            <span>Aa</span>
                            <span>${isBN ? p.nameBn : p.nameEn}</span>
                            ${isApp ? `<small style="font-size:10px;opacity:0.85;">${isBN ? "✓ চালু" : "✓ Active"}</small>` : ""}
                        </button>
                    `;
                }).join("");
            }
            if (tOk) tOk.disabled = !hePendingSearchTextAnimId;
            if (tLbl) {
                const selT = HE_SEARCH_TEXT_ANIM_TEMPLATES.find(x => x.id === hePendingSearchTextAnimId);
                tLbl.textContent = selT ? (isBN ? `সিলেক্টেড: ${selT.nameBn} — সেভ করতে OK চাপুন` : `Selected: ${selT.nameEn} — Press OK to apply`) : (isBN ? "যেকোনো টেক্সট অ্যানিমেশন সিলেক্ট করে OK চাপুন" : "Select any text animation, then press OK");
            }
        }
    }
    renderHeUiLivePreview();
}
function selectHeUiTemplate(tplId) {
    hePendingUiTplId = tplId;
    renderHeUiStylesPanel();
}
async function confirmHeUiStyleOk() {
    if (!hePendingUiTplId && !(heActiveUiTarget === "newBadge" && (hePendingNewBadgePos || hePendingNewBadgeColor))) return;
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const list = getHeUiTemplateListForTarget(heActiveUiTarget);
    if (!heLiveConfig.uiStyles || typeof heLiveConfig.uiStyles !== "object") heLiveConfig.uiStyles = {};
    const curObj = heLiveConfig.uiStyles[heActiveUiTarget] || {};
    const p = hePendingUiTplId ? list.find(x => x.id === hePendingUiTplId) : (list.find(x => x.id === curObj.templateId) || list[0]);
    if (!p) return;
    const prev = curObj.templateId || "default";
    const nextCfg = { enabled: true, templateId: p.id };
    if (heActiveUiTarget === "newBadge") {
        nextCfg.position = hePendingNewBadgePos || curObj.position || "top-right";
        nextCfg.colorId = hePendingNewBadgeColor || curObj.colorId || "classic_red";
    }
    heLiveConfig.uiStyles[heActiveUiTarget] = nextCfg;
    if (typeof logHeActivity === "function") logHeActivity("Style", "UI Shape/Icon", `${heActiveUiTarget}: ${p.nameEn}`, `${prev} -> ${p.id}`, { uiTarget: heActiveUiTarget, prevStyleId: prev, newStyleId: p.id });
    hePendingUiTplId = "";
    hePendingNewBadgePos = "";
    hePendingNewBadgeColor = "";
    applyHeUiStylesToSite();
    renderHeUiStylesPanel();
    const ok = await saveHeLiveConfig();
    showHeAdminFeedback(ok ? (isBN ? "✅ স্টাইল গ্লোবালি সেভ ও সিঙ্ক হয়েছে!" : "✅ Style saved & synced globally!") : getHeAdminLang().syncFail, ok);
}
async function heResetUiTarget(resetAll) {
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    if (!heLiveConfig.uiStyles || typeof heLiveConfig.uiStyles !== "object") heLiveConfig.uiStyles = {};
    hePendingUiTplId = "";
    hePendingSearchTextAnimId = "";
    if (resetAll) {
        heLiveConfig.uiStyles = {};
        if (typeof logHeActivity === "function") logHeActivity("Reset", "UI Styles", "All UI Areas", "Reset all to default");
    } else {
        delete heLiveConfig.uiStyles[heActiveUiTarget];
        if (heActiveUiTarget === "searchBar") delete heLiveConfig.uiStyles.searchTextAnim;
        if (typeof logHeActivity === "function") logHeActivity("Reset", "UI Styles", heActiveUiTarget, "Reset target to default");
    }
    applyHeUiStylesToSite();
    renderHeUiStylesPanel();
    const ok = await saveHeLiveConfig();
    showHeAdminFeedback(ok ? (isBN ? "✅ রিসেট সম্পন্ন হয়েছে!" : "✅ Reset complete!") : getHeAdminLang().syncFail, ok);
}
let heSearchTypingTimer = null;
function applyHeSearchBarEnhancements() {
    const inp = document.getElementById("searchInput");
    const btn = document.getElementById("searchBtn");
    const wrap = inp ? inp.closest(".search-wrapper") : null;
    if (!inp || !wrap) return;

    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const phText = isBN
        ? ((heLiveConfig && heLiveConfig.searchPlaceholderBn) || "ইমোজি বা লেখা দিয়ে সার্চ করুন...")
        : ((heLiveConfig && heLiveConfig.searchPlaceholderEn) || "Search by emoji or text...");

    const ui = (typeof heLiveConfig !== "undefined" && heLiveConfig.uiStyles) ? heLiveConfig.uiStyles : {};
    const sCfg = ui.searchBar || {};
    const tpl = HE_SEARCH_TEMPLATES.find(x => x.id === sCfg.templateId);

    if (btn) {
        const iconKey = (tpl && tpl.icon) ? tpl.icon : "magnifier";
        btn.innerHTML = HE_SEARCH_ICON_SVGS[iconKey] || HE_SEARCH_ICON_SVGS.magnifier;
    }

    let ov = document.getElementById("heSearchTypingOverlay");
    if (!ov) {
        ov = document.createElement("div");
        ov.id = "heSearchTypingOverlay";
        ov.className = "he-search-typing-overlay";
        ov.innerHTML = '<span id="heSearchTypingText"></span><span class="he-typing-caret"></span>';
        wrap.appendChild(ov);
    }

    if (heSearchTypingTimer) { clearInterval(heSearchTypingTimer); heSearchTypingTimer = null; }

    const tAnimCfg = ui.searchTextAnim || {};
    const tAnimId = tAnimCfg.templateId || ((tpl && tpl.anim === "typing") ? "typing_caret" : "static_clean");
    const tAnimTpl = HE_SEARCH_TEXT_ANIM_TEMPLATES.find(x => x.id === tAnimId) || HE_SEARCH_TEXT_ANIM_TEMPLATES[HE_SEARCH_TEXT_ANIM_TEMPLATES.length - 1];

    const txtEl = document.getElementById("heSearchTypingText");
    const caretEl = ov.querySelector(".he-typing-caret");
    if (txtEl) {
        txtEl.style.animation = "none";
        txtEl.className = "";
        txtEl.textContent = "";
    }
    if (caretEl) caretEl.style.display = "none";

    const syncOverlayVis = () => {
        if (!ov) return;
        const shouldShow = !inp.value && document.activeElement !== inp;
        ov.classList.toggle("is-active", shouldShow);
    };
    inp.onfocus = syncOverlayVis;
    inp.onblur = syncOverlayVis;
    if (!inp.dataset.hePhBound) {
        inp.dataset.hePhBound = "1";
        inp.addEventListener("input", syncOverlayVis);
    }

    if (tAnimTpl.mode === "typing" || tAnimTpl.mode === "smooth_typing" || tAnimTpl.mode === "caret_slide") {
        inp.placeholder = "";
        if (caretEl) caretEl.style.display = "inline-block";
        syncOverlayVis();
        let charIdx = 1, dir = 1, pauseTicks = 0;
        if (txtEl) txtEl.textContent = phText.slice(0, charIdx);
        heSearchTypingTimer = setInterval(() => {
            syncOverlayVis();
            if (!ov.classList.contains("is-active") || !txtEl) return;
            if (pauseTicks > 0) { pauseTicks--; return; }
            charIdx += dir;
            if (charIdx >= phText.length) { charIdx = phText.length; dir = -1; pauseTicks = 14; }
            else if (charIdx <= 0) { charIdx = 0; dir = 1; pauseTicks = 4; }
            txtEl.textContent = phText.slice(0, charIdx);
        }, tAnimTpl.speed || 65);
    } else if (tAnimTpl.mode === "word_pop" || tAnimTpl.mode === "word_cycle") {
        inp.placeholder = "";
        syncOverlayVis();
        const words = phText.split(/\s+/).filter(Boolean);
        let wIdx = 1;
        if (txtEl) txtEl.textContent = words[0] || phText;
        heSearchTypingTimer = setInterval(() => {
            syncOverlayVis();
            if (!ov.classList.contains("is-active") || !txtEl) return;
            wIdx = (wIdx % Math.max(1, words.length)) + 1;
            txtEl.textContent = (tAnimTpl.mode === "word_cycle") ? words[wIdx - 1] : words.slice(0, wIdx).join(" ");
        }, tAnimTpl.speed || 380);
    } else if (tAnimTpl.mode === "letter_wave") {
        inp.placeholder = "";
        if (txtEl) {
            txtEl.innerHTML = Array.from(phText).map((ch, i) => `<span class="he-ph-char-wave" style="animation-delay:${(i * 0.05).toFixed(2)}s">${ch === " " ? "&nbsp;" : ch.replace(/</g, "&lt;")}</span>`).join("");
        }
        syncOverlayVis();
    } else if (tAnimTpl.mode === "css_class") {
        inp.placeholder = "";
        if (txtEl) {
            txtEl.textContent = phText;
            txtEl.className = tAnimTpl.cssClass;
        }
        syncOverlayVis();
    } else if (tAnimTpl.mode === "css") {
        inp.placeholder = "";
        if (txtEl) {
            txtEl.textContent = phText;
            txtEl.style.animation = tAnimTpl.cssAnim;
        }
        syncOverlayVis();
    } else {
        ov.classList.remove("is-active");
        inp.placeholder = phText;
    }
}
function applyHeBackToTopEnhancements() {
    const btn = document.getElementById("backToTopBtn");
    if (!btn) return;
    const ui = (typeof heLiveConfig !== "undefined" && heLiveConfig.uiStyles) ? heLiveConfig.uiStyles : {};
    const bCfg = ui.backToTop || {};
    const tpl = HE_BTT_TEMPLATES.find(x => x.id === bCfg.templateId);
    const iconKey = (tpl && tpl.icon) ? tpl.icon : "arrow_up";
    btn.innerHTML = HE_BTT_ICON_SVGS[iconKey] || HE_BTT_ICON_SVGS.arrow_up;
}

function ensureHeCustomStyleTag() {
    let tag = document.getElementById("heLiveCustomUiStyles");
    if (!tag) {
        tag = document.createElement("style");
        tag.id = "heLiveCustomUiStyles";
        document.head.appendChild(tag);
    }
    return tag;
}

function renderHeAllDynamicCss() {
    const tag = ensureHeCustomStyleTag();
    let css = `
    @keyframes heSwipeGlide { 0%,100%{transform:translateX(0);opacity:0.75} 50%{transform:translateX(10px);opacity:1} }
    @keyframes heSwipeFlow { 0%{transform:translateX(-6px);opacity:0.4} 50%{transform:translateX(6px);opacity:1} 100%{transform:translateX(12px);opacity:0.4} }
    @keyframes heSwipeBounce { 0%,100%{transform:translateX(-5px)} 50%{transform:translateX(7px)} }
    @keyframes heSwipeWave { 0%,100%{transform:translate(0,0)} 25%{transform:translate(5px,-3px)} 75%{transform:translate(-4px,3px)} }
    @keyframes heSwipePulse { 0%,100%{transform:scale(0.92);opacity:0.7} 50%{transform:scale(1.14);opacity:1} }
    @keyframes heSwipeElastic { 0%,100%{transform:translateX(0) scaleX(1)} 45%{transform:translateX(10px) scaleX(1.12)} }
    @keyframes heSwipeFloat { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-4px) rotate(10deg)} }
    @keyframes heSwipePendulum { 0%,100%{transform:rotate(-10deg)} 50%{transform:rotate(10deg)} }
    `;
    const dual = (typeof heLiveConfig !== "undefined" && heLiveConfig.dualBtnStyle) ? heLiveConfig.dualBtnStyle : null;
    if (dual && dual.enabled && dual.templateId) {
        const t = HE_DUAL_TEMPLATES.find(x => x.id === dual.templateId);
        if (t) {
            css += `
            body .he-dual-switch-shell {
                border-radius: ${t.radius} !important;
                backdrop-filter: blur(${t.blur}px) saturate(160%) !important;
                -webkit-backdrop-filter: blur(${t.blur}px) saturate(160%) !important;
                border-style: ${t.borderStyle.replace(/^[0-9.]+px\s*/, "")} !important;
                box-shadow: ${t.shadow} !important;
                ${t.extra}
            }`;
        }
    }
    const ui = (typeof heLiveConfig !== "undefined" && heLiveConfig.uiStyles) ? heLiveConfig.uiStyles : {};
    if (ui.filterBtn && ui.filterBtn.enabled && ui.filterBtn.templateId) {
        const t = HE_FILTER_SHAPE_TEMPLATES.find(x => x.id === ui.filterBtn.templateId);
        if (t) {
            css += `
            body .filter-btn {
                border-radius: ${t.radius} !important;
                backdrop-filter: blur(${t.blur}px) saturate(160%) !important;
                -webkit-backdrop-filter: blur(${t.blur}px) saturate(160%) !important;
                border-style: ${t.borderStyle.replace(/^[0-9.]+px\s*/, "")} !important;
                box-shadow: ${t.shadow} !important;
                ${t.extra}
            }`;
        }
    }
    if (ui.captionDate && ui.captionDate.enabled && ui.captionDate.templateId) {
        const t = HE_FILTER_SHAPE_TEMPLATES.find(x => x.id === ui.captionDate.templateId);
        if (t) {
            css += `
            body .post-caption, body .post-datetime {
                border-radius: ${t.radius} !important;
                backdrop-filter: blur(${t.blur}px) !important;
                -webkit-backdrop-filter: blur(${t.blur}px) !important;
                padding: 4px 10px !important;
                border-style: ${t.borderStyle.replace(/^[0-9.]+px\s*/, "")} !important;
            }`;
        }
    }
    if (ui.searchBar && ui.searchBar.enabled && ui.searchBar.templateId) {
        const t = HE_SEARCH_TEMPLATES.find(x => x.id === ui.searchBar.templateId);
        if (t) {
            css += `
            body .search-wrapper {
                border-radius: ${t.radius} !important;
                backdrop-filter: blur(${t.blur}px) saturate(165%) !important;
                -webkit-backdrop-filter: blur(${t.blur}px) saturate(165%) !important;
                border-style: ${t.borderStyle.replace(/^[0-9.]+px\s*/, "")} !important;
                ${t.clip ? "clip-path: " + t.clip + " !important;" : ""}
                ${t.extraCss || ""}
            }`;
            if (t.anim === "spin") css += `body .search-btn svg { animation: heSearchSpin 5s linear infinite; }`;
            if (t.anim === "float" || t.anim === "pulse") css += `body .search-wrapper { animation: heSoftFloatPulse 3.2s ease-in-out infinite; }`;
        }
    }
    if (ui.backToTop && ui.backToTop.enabled && ui.backToTop.templateId) {
        const t = HE_BTT_TEMPLATES.find(x => x.id === ui.backToTop.templateId);
        if (t) {
            css += `
            body .back-to-top-btn {
                border-radius: ${t.radius} !important;
                ${t.clip ? "clip-path: " + t.clip + " !important;" : ""}
            }
            body .back-to-top-btn svg {
                animation: ${t.anim || "none"} !important;
            }`;
        }
    }
    if (ui.topMenu && ui.topMenu.enabled && ui.topMenu.templateId) {
        const t = HE_TOP_MENU_TEMPLATES.find(x => x.id === ui.topMenu.templateId) || HE_MENU_THANK_TEMPLATES.find(x => x.id === ui.topMenu.templateId);
        if (t) {
            css += `
            body .dropdown-menu {
                border-radius: ${t.radius} !important;
                backdrop-filter: blur(${t.blur}px) saturate(165%) !important;
                -webkit-backdrop-filter: blur(${t.blur}px) saturate(165%) !important;
                border-style: ${t.borderStyle.replace(/^[0-9.]+px\s*/, "")} !important;
                box-shadow: ${t.shadow} !important;
            }`;
        }
    }
    if (ui.thankYouBar && ui.thankYouBar.enabled && ui.thankYouBar.templateId) {
        const t = HE_MENU_THANK_TEMPLATES.find(x => x.id === ui.thankYouBar.templateId);
        if (t) {
            css += `
            body .thank-you-bar {
                border-radius: ${t.radius} !important;
                backdrop-filter: blur(${t.blur}px) saturate(165%) !important;
                -webkit-backdrop-filter: blur(${t.blur}px) saturate(165%) !important;
                border-style: ${t.borderStyle.replace(/^[0-9.]+px\s*/, "")} !important;
                box-shadow: ${t.shadow} !important;
            }`;
        }
    }
    if (ui.playBtn && ui.playBtn.enabled && ui.playBtn.templateId) {
        const t = HE_PLAY_BTN_TEMPLATES.find(x => x.id === ui.playBtn.templateId);
        if (t) {
            css += `
            body .bh-full-center-btn {
                border-radius: ${t.radius} !important;
                border: ${t.borderFull || "2px solid rgba(255,255,255,0.85)"} !important;
                backdrop-filter: blur(${t.blur}px) !important;
                -webkit-backdrop-filter: blur(${t.blur}px) !important;
                box-shadow: ${t.shadow} !important;
                animation: ${t.anim || "none"} !important;
            }`;
        }
    }
    if (ui.popupPlayer && ui.popupPlayer.enabled && ui.popupPlayer.templateId) {
        const t = HE_POPUP_TEMPLATES.find(x => x.id === ui.popupPlayer.templateId);
        if (t) {
            css += `
            body .bh-popup-card, body #welcomeVideoModal.popup-mode .welcome-video-content, body #bhFullPopupModal, body #rockPopupModal {
                border-radius: ${t.radius} !important;
                border-style: ${t.borderStyle.replace(/^[0-9.]+px\s*/, "")} !important;
                backdrop-filter: blur(${t.blur}px) saturate(160%) !important;
                -webkit-backdrop-filter: blur(${t.blur}px) saturate(160%) !important;
                box-shadow: ${t.shadow} !important;
            }`;
        }
    }
    if (ui.backBtn && ui.backBtn.enabled && ui.backBtn.templateId) {
        const t = HE_BACK_BTN_TEMPLATES.find(x => x.id === ui.backBtn.templateId);
        if (t) {
            css += `
            body .back-button {
                border-radius: ${t.radius} !important;
                border-style: ${t.borderStyle.replace(/^[0-9.]+px\s*/, "")} !important;
                backdrop-filter: blur(${t.blur}px) !important;
                -webkit-backdrop-filter: blur(${t.blur}px) !important;
                box-shadow: ${t.shadow} !important;
            }`;
        }
    }
    if (ui.closeBtn && ui.closeBtn.enabled && ui.closeBtn.templateId) {
        const t = HE_CLOSE_BTN_TEMPLATES.find(x => x.id === ui.closeBtn.templateId);
        if (t) {
            css += `
            body #fullscreenOverlay .close-btn,
            body .close-video-btn,
            body .welcome-video-modal-close,
            body #bhFullPopupCloseBtn,
            body #rockPopupCloseBtn,
            body #popupMiniCloseBtn {
                border-radius: ${t.radius} !important;
                border-style: ${t.borderStyle.replace(/^[0-9.]+px\s*/, "")} !important;
                backdrop-filter: blur(${t.blur}px) !important;
                -webkit-backdrop-filter: blur(${t.blur}px) !important;
                box-shadow: ${t.shadow} !important;
                display: inline-flex !important;
                align-items: center !important;
                justify-content: center !important;
            }`;
        }
    }
    if (ui.navArrow && ui.navArrow.enabled && ui.navArrow.templateId) {
        const t = HE_NAV_ARROW_TEMPLATES.find(x => x.id === ui.navArrow.templateId);
        if (t) {
            css += `
            body #fullscreenOverlay .nav-btn {
                transform: translateY(-50%) scaleX(1) !important;
                display: inline-flex !important;
                align-items: center !important;
                justify-content: center !important;
                border-radius: ${t.radius} !important;
                ${t.finish !== "floating" ? "width:46px !important;height:46px !important;padding:0 !important;background:rgba(255,255,255,0.16) !important;border:1.5px solid rgba(255,255,255,0.5) !important;backdrop-filter:blur(10px) !important;-webkit-backdrop-filter:blur(10px) !important;" : ""}
            }
            body #fullscreenOverlay .nav-btn:hover {
                transform: translateY(-50%) scale(1.12) !important;
            }`;
        }
    }
    if (ui.newBadge && ui.newBadge.enabled && ui.newBadge.templateId) {
        const nb = HE_NEW_BADGE_TEMPLATES.find(x => x.id === ui.newBadge.templateId);
        if (nb) {
            const col = getHeNewBadgeColorObj(ui.newBadge.colorId || "classic_red");
            const pos = ui.newBadge.position || "top-right";
            const off = nb.inset ? "8px" : "0px";
            const posRules = pos === "top-left" ? `top: ${off} !important; left: ${off} !important; right: auto !important; bottom: auto !important;`
                : pos === "bottom-right" ? `bottom: ${off} !important; right: ${off} !important; top: auto !important; left: auto !important;`
                : pos === "bottom-left" ? `bottom: ${off} !important; left: ${off} !important; top: auto !important; right: auto !important;`
                : `top: ${off} !important; right: ${off} !important; bottom: auto !important; left: auto !important;`;
            let rad = nb.radius;
            if (rad === "flush") {
                rad = (pos === "top-left" || pos === "bottom-right") ? "15px 0 15px 0" : "0 15px 0 15px";
            }
            const clipCss = nb.clip ? `clip-path: ${nb.clip} !important;` : "clip-path: none !important;";
            const sizeCss = (nb.minW && nb.minW !== "0") ? `min-width: ${nb.minW} !important; min-height: ${nb.minH} !important;` : "min-width: 0 !important; min-height: 0 !important;";
            css += `
            body .new-badge, body .rock-song-new-badge {
                ${posRules}
                display: inline-flex !important;
                align-items: center !important;
                justify-content: center !important;
                padding: ${nb.pad} !important;
                ${sizeCss}
                background: ${col.bg} !important;
                background-size: 200% auto !important;
                color: ${col.color} !important;
                border: none !important;
                border-radius: ${rad} !important;
                ${clipCss}
                box-shadow: none !important;
                filter: drop-shadow(0 3px 10px ${col.glow}) !important;
                line-height: 1 !important;
                animation: ${nb.anim} !important;
            }`;
        }
    }
    if (ui.photoMenuBtn && ui.photoMenuBtn.enabled && ui.photoMenuBtn.templateId) {
        const t = HE_PHOTO_MENU_TEMPLATES.find(x => x.id === ui.photoMenuBtn.templateId);
        if (t) {
            css += `
            body #fullscreenOverlay .three-dot-btn {
                border-radius: ${t.radius} !important;
                border-style: ${t.borderStyle.replace(/^[0-9.]+px\s*/, "")} !important;
                backdrop-filter: blur(${t.blur}px) !important;
                -webkit-backdrop-filter: blur(${t.blur}px) !important;
                color: var(--text-color) !important;
            }
            body #photoDetailsMenu {
                border-top-right-radius: ${t.boxRadius.split(" ")[1] || "16px"} !important;
                border-radius: ${t.boxRadius} !important;
                backdrop-filter: blur(${t.blur}px) !important;
                -webkit-backdrop-filter: blur(${t.blur}px) !important;
            }`;
        }
    }
    if (ui.photoCaption && ui.photoCaption.enabled && ui.photoCaption.templateId) {
        const t = HE_PHOTO_CAPTION_TEMPLATES.find(x => x.id === ui.photoCaption.templateId);
        if (t) {
            css += `
            body #fullscreenOverlay #fullscreenCaption {
                background: ${t.bg} !important;
                border: ${t.border} !important;
                ${t.borderLeft ? "border-left: " + t.borderLeft + " !important;" : ""}
                ${t.borderBottom ? "border-bottom: " + t.borderBottom + " !important;" : ""}
                border-radius: ${t.radius} !important;
                backdrop-filter: blur(${t.blur}px) !important;
                -webkit-backdrop-filter: blur(${t.blur}px) !important;
                box-shadow: ${t.shadow} !important;
                text-shadow: ${t.textShadow} !important;
                letter-spacing: ${t.letterSpacing} !important;
            }`;
        }
    }
    if (ui.swipeAnim && ui.swipeAnim.enabled && ui.swipeAnim.templateId) {
        const t = HE_SWIPE_ANIM_TEMPLATES.find(x => x.id === ui.swipeAnim.templateId);
        if (t) {
            css += `
            body #swipeHint {
                border-radius: ${t.radius} !important;
            }
            body #swipeHint .arrow-wrapper {
                animation: ${t.animName} ${t.duration} ease-in-out infinite !important;
                display: inline-flex !important;
                align-items: center !important;
            }`;
        }
    }
    const hCfg = ui.homeHeadingIcon || ui.homeHeadings;
    if (hCfg && hCfg.enabled && hCfg.templateId) {
        const t = HE_HOME_HEADING_ICON_TEMPLATES.find(x => x.id === hCfg.templateId);
        if (t) {
            css += `
            body .animated-title > span:first-child {
                animation: ${t.anim} !important;
                display: inline-flex !important;
                align-items: center !important;
                justify-content: center !important;
            }`;
        }
    }
    tag.textContent = css;
}

function applyHeSvgIconsToSite() {
    const ui = (typeof heLiveConfig !== "undefined" && heLiveConfig.uiStyles) ? heLiveConfig.uiStyles : {};

    // 1. Back buttons
    const bCfg = ui.backBtn || {};
    const bTpl = (bCfg.enabled && bCfg.templateId) ? HE_BACK_BTN_TEMPLATES.find(x => x.id === bCfg.templateId) : null;
    const defaultBackSvg = '<svg viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>';
    document.querySelectorAll(".back-button").forEach(btn => {
        btn.innerHTML = bTpl ? bTpl.svg : defaultBackSvg;
    });

    // 2. Close (×) buttons across the site
    const cCfg = ui.closeBtn || {};
    const cTpl = (cCfg.enabled && cCfg.templateId) ? HE_CLOSE_BTN_TEMPLATES.find(x => x.id === cCfg.templateId) : null;
    const closeSel = "#fullscreenOverlay .close-btn, .close-video-btn, .welcome-video-modal-close, #bhFullPopupCloseBtn, #rockPopupCloseBtn, #popupMiniCloseBtn";
    document.querySelectorAll(closeSel).forEach(btn => {
        if (cTpl) {
            btn.innerHTML = cTpl.svg;
        } else {
            btn.textContent = (btn.id === "popupMiniCloseBtn") ? "✕" : "×";
        }
    });

    // 3. Photo Nav Arrows
    const nCfg = ui.navArrow || {};
    const nTpl = (nCfg.enabled && nCfg.templateId) ? HE_NAV_ARROW_TEMPLATES.find(x => x.id === nCfg.templateId) : null;
    document.querySelectorAll("#fullscreenOverlay .nav-btn.prev").forEach(btn => {
        btn.innerHTML = nTpl ? nTpl.prevSvg : "❮";
    });
    document.querySelectorAll("#fullscreenOverlay .nav-btn.next").forEach(btn => {
        btn.innerHTML = nTpl ? nTpl.nextSvg : "❯";
    });

    // 4. Photo Three-Dot Menu button
    const pmCfg = ui.photoMenuBtn || {};
    const pmTpl = (pmCfg.enabled && pmCfg.templateId) ? HE_PHOTO_MENU_TEMPLATES.find(x => x.id === pmCfg.templateId) : null;
    document.querySelectorAll("#fullscreenOverlay .three-dot-btn").forEach(btn => {
        btn.innerHTML = pmTpl ? pmTpl.svg : '<span class="dot"></span><span class="dot"></span><span class="dot"></span>';
    });

    // 5. Swipe Hint SVG
    const swCfg = ui.swipeAnim || {};
    const swTpl = (swCfg.enabled && swCfg.templateId) ? HE_SWIPE_ANIM_TEMPLATES.find(x => x.id === swCfg.templateId) : null;
    const swWrap = document.querySelector("#swipeHint .arrow-wrapper");
    if (swWrap) {
        swWrap.innerHTML = swTpl ? swTpl.svg : '<svg class="arrow-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    }

    // 6. Home Heading Indicator Span ONLY (.animated-title > span:first-child)
    const hCfg = ui.homeHeadingIcon || ui.homeHeadings || {};
    const hTpl = (hCfg.enabled && hCfg.templateId) ? HE_HOME_HEADING_ICON_TEMPLATES.find(x => x.id === hCfg.templateId) : null;
    document.querySelectorAll(".animated-title > span:first-child").forEach(sp => {
        sp.innerHTML = hTpl ? hTpl.svg : "▶";
    });

    // 7. Play Buttons (.bh-full-center-btn excluding replay/pause)
    const pCfg = ui.playBtn || {};
    const pTpl = (pCfg.enabled && pCfg.templateId) ? HE_PLAY_BTN_TEMPLATES.find(x => x.id === pCfg.templateId) : null;
    document.querySelectorAll(".bh-full-center-btn").forEach(btn => {
        if (btn.id === "welcomeProReplayBtn" || btn.textContent.indexOf("↻") !== -1) return;
        if (btn.textContent.indexOf("❚") !== -1 || btn.textContent.indexOf("⏸") !== -1) return;
        btn.innerHTML = pTpl ? pTpl.svg : "▶";
    });
    if (!window._hePlayBtnObs && document.body && typeof MutationObserver !== "undefined") {
        window._hePlayBtnObs = new MutationObserver(() => {
            const curP = (heLiveConfig && heLiveConfig.uiStyles && heLiveConfig.uiStyles.playBtn) || {};
            if (!curP.enabled || !curP.templateId) return;
            const curTpl = HE_PLAY_BTN_TEMPLATES.find(x => x.id === curP.templateId);
            if (!curTpl) return;
            document.querySelectorAll(".bh-full-center-btn").forEach(btn => {
                if (btn.id === "welcomeProReplayBtn" || btn.textContent.indexOf("↻") !== -1) return;
                if (btn.textContent.indexOf("❚") !== -1 || btn.textContent.indexOf("⏸") !== -1) return;
                if (!btn.querySelector("svg")) btn.innerHTML = curTpl.svg;
            });
        });
        window._hePlayBtnObs.observe(document.body, { childList: true, subtree: true });
    }
}

function applyHeTopMenuIconEnhancement() {
    const btn = document.getElementById("menuBtn");
    if (!btn) return;
    const ui = (typeof heLiveConfig !== "undefined" && heLiveConfig.uiStyles) ? heLiveConfig.uiStyles : {};
    const mCfg = ui.topMenu || {};
    if (mCfg.enabled && mCfg.templateId) {
        const idx = Math.max(0, HE_TOP_MENU_TEMPLATES.findIndex(x => x.id === mCfg.templateId));
        const mIcon = getHeMenuIconForTplIdx(idx);
        if (mIcon.id === "3bar") {
            btn.innerHTML = '<div class="bar"></div><div class="bar"></div><div class="bar"></div>';
        } else {
            btn.innerHTML = mIcon.svg;
        }
    } else {
        btn.innerHTML = '<div class="bar"></div><div class="bar"></div><div class="bar"></div>';
    }
}

function applyHeUiStylesToSite() {
    renderHeAllDynamicCss();
    applyHeSearchBarEnhancements();
    applyHeBackToTopEnhancements();
    applyHeTopMenuIconEnhancement();
    applyHeSvgIconsToSite();
}
function applyHeNewTabsLangUI() {
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const setTxt = (id, en, bn) => { const el = document.getElementById(id); if (el) el.textContent = isBN ? bn : en; };
    const setTip = (id, txt) => { const el = document.getElementById(id); if (el) el.setAttribute("title", txt); };
    setTxt("heTabFilters", "🎛️ Filter Bar", "🎛️ ফিল্টার বার");
    setTxt("heTabDualBtn", "🔘 Button Style", "🔘 বাটন স্টাইল");
    setTxt("heTabUiStyles", "✨ UI Styles", "✨ ইউআই স্টাইল");
    setTxt("heUiTabPlayBtn", "▶️ Play Buttons (60)", "▶️ প্লে বাটন (৬০)");
    setTxt("heUiTabPopup", "❐ Popup Player (60)", "❐ পপআপ প্লেয়ার (৬০)");
    setTxt("heUiTabBackBtn", "⬅️ Back Button (60)", "⬅️ ব্যাক বাটন (৬০)");
    setTxt("heUiTabCloseBtn", "✕ Close (×) Buttons (60)", "✕ ক্লোজ (×) বাটন (৬০)");
    setTxt("heUiTabNavArrow", "❮❯ Photo Arrows (60)", "❮❯ ফটো অ্যারো (৬০)");
    setTxt("heUiTabPhotoMenu", "⋮ Photo Menu (60)", "⋮ ফটো মেনু (৬০)");
    setTxt("heUiTabPhotoCaption", "💬 Photo Caption (60)", "💬 ফটো ক্যাপশন (৬০)");
    setTxt("heUiTabSwipeAnim", "👆 Swipe Animation (60)", "👆 সোয়াইপ অ্যানিমেশন (৬০)");
  setTxt("heUiTabHeadings", "▶ Heading Icon (60)", "▶ হেডিং আইকন (৬০)");
  setTxt("heUiTabNewBadge", "🏷️ NEW Badge (108)", "🏷️ NEW ব্যাজ (১০৮)");
    setTxt("heNewBadgeColorLabel", "1. Select Badge Color (14 Colors):", "১. ব্যাজের রঙ নির্বাচন করুন (১৪টি রঙ):");
    setTxt("heNewBadgePosLabel", "2. Badge Corner Position:", "২. ব্যাজের কোণা নির্বাচন করুন:");
    const nbPosMap = { "top-right": ["↗ Top Right", "↗ ডান উপরে"], "top-left": ["↖ Top Left", "↖ বাম উপরে"], "bottom-right": ["↘ Bottom Right", "↘ ডান নিচে"], "bottom-left": ["↙ Bottom Left", "↙ বাম নিচে"] };
    document.querySelectorAll("#heNewBadgePosTabs .he-wp-mode-tab").forEach(b => {
        const pair = nbPosMap[b.dataset.pos];
        if (pair) b.textContent = isBN ? pair[1] : pair[0];
    });
    setTxt("admTitleDualBtn", "🔘 54 Home Triple-Switch Glass & Shape Templates", "🔘 ৫৪টি হোম ট্রিপল-সুইচ গ্লাস ও শেপ টেমপ্লেট");
    setTxt("admRockAddBtnText", "Add New Video", "নতুন ভিডিও যোগ");
    setTxt("admRockAddFormTitle", "➕ Add New Rock Song Video", "➕ নতুন রক সং ভিডিও যোগ করুন");
    setTxt("admLblRockNewLabelEn", "Top-Left Pill Title (EN)", "উপরের বাম পিল টাইটেল (EN)");
    setTxt("admLblRockNewLabelBn", "Top-Left Pill Title (BN)", "উপরের বাম পিল টাইটেল (BN)");
    setTxt("admLblRockNewEmbed", "Facebook Embed Code (<iframe ...>)", "Facebook Embed কোড (<iframe ...>)");
    setTxt("admLblRockNewThumb", "Thumbnail URL", "থাম্বনেইল লিংক");
    setTxt("admLblRockNewFs", "Allow Fullscreen", "ফুলস্ক্রিন অনুমতি দিন");
    setTxt("admLblRockNewPopup", "Allow Popup", "পপআপ অনুমতি দিন");
    setTxt("admLblRockNewBadge", "Show NEW Badge", "NEW ব্যাজ দেখান");
    setTxt("admLblRockIsNew", "Show NEW Badge", "NEW ব্যাজ দেখান");
    setTxt("admBtnAddRockVideo", "Publish Rock Song Video", "রক সং ভিডিও পাবলিশ করুন");
    setTxt("admLblPhotoSongSource", "Photo Song Source (YouTube or Facebook)", "ছবির গানের সোর্স (YouTube বা Facebook)");
    setTxt("admLblPhotoFb", "Facebook Song Embed Code (<iframe ...>)", "Facebook গানের Embed কোড (<iframe ...>)");
    setTxt("admWpBtnText", "Wallpaper", "ওয়ালপেপার");
    setTxt("admShortBtnText", "Add Reels", "রিলস যোগ");
    setTxt("admFullEpBtnText", "Add Episode", "পর্ব যোগ");
   setTxt("admBhShortBtnText", "Short Video", "শর্ট ভিডিও");
    setTxt("admBhFullBtnText", "Full Episode", "সম্পূর্ণ পর্ব");
    setTxt("admGlobalTitlesBtnText", "Titles & Labels", "টাইটেল ও লেবেল");
    setTxt("admWelTitlesBtnText", "Titles & Labels", "টাইটেল ও লেবেল");
    setTxt("admRockTitlesBtnText", "Titles & Labels", "টাইটেল ও লেবেল");
    setTxt("admLblTitleBhHeadingEn", "Baahubali Page Heading (EN)", "বাহুবলী পেজ হেডিং (EN)");
    setTxt("admLblTitleBhHeadingBn", "Baahubali Page Heading (BN)", "বাহুবলী পেজ হেডিং (BN)");
    setTxt("admLblTitleBhLabelEn", "Baahubali Pill Label (EN)", "বাহুবলী পিল লেবেল (EN)");
    setTxt("admLblTitleBhLabelBn", "Baahubali Pill Label (BN)", "বাহুবলী পিল লেবেল (BN)");
    setTxt("admLblTitleRockHeadingEn", "Rock Song Page Heading (EN)", "রক সং পেজ হেডিং (EN)");
    setTxt("admLblTitleRockHeadingBn", "Rock Song Page Heading (BN)", "রক সং পেজ হেডিং (BN)");
    setTxt("admLblTitleRockLabelEn", "Rock Song Pill Label (EN)", "রক সং পিল লেবেল (EN)");
    setTxt("admLblTitleRockLabelBn", "Rock Song Pill Label (BN)", "রক সং পিল লেবেল (BN)");
    setTxt("admLblTitleWelHeadingEn", "Full Episode Videos Title (EN)", "সম্পূর্ণ পর্বের ভিডিও টাইটেল (EN)");
    setTxt("admLblTitleWelHeadingBn", "Full Episode Videos Title (BN)", "সম্পূর্ণ পর্বের ভিডিও টাইটেল (BN)");
    setTxt("admBtnSaveCustomTitles", "Save Titles & Labels", "টাইটেল ও লেবেল সেভ করুন");
    setTxt("admBtnSaveWelTitles", "Save Titles & Labels", "টাইটেল ও লেবেল সেভ করুন");
    setTxt("admBtnSaveRockTitles", "Save Titles & Labels", "টাইটেল ও লেবেল সেভ করুন");
    setTxt("admTitleRock", "🎸 Rock Song Manager", "🎸 রক সং ম্যানেজার");
    setTxt("admRockDrawerBtnText", "Manage Rock Song", "রক সং ম্যানেজ");
    setTxt("admLblRockEmbed", "Rock Song Facebook Embed Code (<iframe ...>)", "রক সং Facebook Embed কোড (<iframe ...>)");
    setTxt("admLblRockThumb", "Rock Song Thumbnail URL", "রক সং থাম্বনেইল লিংক (URL)");
    setTxt("admLblRockFs", "Allow Fullscreen", "ফুলস্ক্রিন অনুমতি দিন");
    setTxt("admLblRockPopup", "Allow Popup", "পপআপ অনুমতি দিন");
setTxt("admBtnSaveRock", "Save Rock Song", "রক সং সেভ করুন");
    setTip("admRockAddBtn", isBN ? "নতুন রক সং ভিডিও যোগ করুন" : "Add a new Rock Song video");
    setTip("admRockDrawerBtn", isBN ? "মূল রক সং এডিট করুন" : "Edit main Rock Song");
    setTip("admRockTitlesDrawerBtn", isBN ? "রক সং টাইটেল ও লেবেল এডিট করুন" : "Edit Rock Song Titles & Labels");
    setTip("admBtnAddRockVideo", isBN ? "নতুন রক সং ভিডিও পাবলিশ করুন" : "Publish Rock Song Video");
    setTip("admBtnSaveRockTitles", isBN ? "রক সং টাইটেল ও লেবেল সেভ করুন" : "Save Titles & Labels");
    setTip("admBtnSaveRock", isBN ? "রক সং সেভ করুন" : "Save Rock Song");
    setTxt("admLblBhFullFs", "Allow Fullscreen", "ফুলস্ক্রিন অনুমতি দিন");
    setTxt("admLblBhFullPopup", "Allow Popup", "পপআপ অনুমতি দিন");
    setTxt("admLblPhotoContentBtn", "Content Button on Photo (Optional)", "ছবিতে কনটেন্ট বাটন (ঐচ্ছিক)");
    const gStep2Sel = document.getElementById("admPhotoContentBtn");
    if (gStep2Sel && gStep2Sel.options && gStep2Sel.options.length >= 5) {
        gStep2Sel.options[0].textContent = isBN ? "অটো (ডিফল্ট)" : "Auto (Default)";
        gStep2Sel.options[1].textContent = isBN ? "কোনো বাটন নয় (লুকান)" : "None (Hide Button)";
        gStep2Sel.options[2].textContent = isBN ? "সম্পূর্ণ পর্ব দেখুন" : "Watch Full Episode";
        gStep2Sel.options[3].textContent = isBN ? "বাহুবলী 2D" : "Baahubali 2D";
        gStep2Sel.options[4].textContent = isBN ? "রক সং" : "Rock Song";
    }
    if (typeof heFetchGlobalAnalytics === "function") heFetchGlobalAnalytics();;
    setTxt("admTagOptDate", "(Optional)", "(ঐচ্ছিক)");
    setTxt("admTagOptTime", "(Optional)", "(ঐচ্ছিক)");
    setTxt("admLblPhotoKeywords", "Hidden Search Keywords (Optional — hidden from site)", "হিডেন সার্চ কিওয়ার্ড (ঐচ্ছিক — সাইটে দেখাবে না)");
    setTxt("heGStep2Title", "🖼️ Step 2: Select Filters & Keywords", "🖼️ ধাপ ২: ফিল্টার ও কিওয়ার্ড বাছুন");
    setTxt("heGStep2LblFilters", "Which Filter(s) should this photo appear in?", "এই ছবিটি কোন কোন ফিল্টারে দেখাবে?");
    setTxt("heGStep2BackBtn", "← Back", "← পিছনে");
    setTxt("heGStep2PublishBtn", "Add New Photo ✓", "নতুন ছবি যোগ করুন ✓");
    setTxt("heFilterLivePreviewTitle", "👁️ Live Preview on Website", "👁️ এখন সাইটে যেমন দেখাচ্ছে (Live Preview)");
    setTxt("admTitleFilterBar", "🎛️ Filter Bar, Caption & Date-Time Glass Shapes (40 Templates)", "🎛️ ফিল্টার বার, ক্যাপশন ও ডেট-টাইম গ্লাস শেপ (৪০টি)");
    setTxt("heBtnResetFilterStyle", "Reset Default", "ডিফল্ট রিসেট");
    setTxt("heSubTabFilterBtn", "🔘 Filter Button Shape", "🔘 ফিল্টার বাটন শেপ");
    setTxt("heSubTabCaptionDate", "📝 Caption & Date-Time Shape", "📝 ক্যাপশন ও ডেট-টাইম শেপ");
    setTxt("admTitleFilterOrder", "↕️ Filter Order & Labels", "↕️ ফিল্টার পজিশন ও নাম");
    setTxt("admTitleAssignFilterMeta", "🖼️ Assign Filters & Hidden Keywords to Existing Photo", "🖼️ ছবিতে ফিল্টার ও হিডেন কিওয়ার্ড সেট করুন");
    setTxt("heLblAssignSelectPhoto", "Select Photo", "ছবি সিলেক্ট করুন");
    setTxt("heLblAssignWhichFilters", "Which Filter(s) should this photo appear in?", "এই ছবিটি কোন কোন ফিল্টারে দেখাবে?");
    setTxt("heLblAssignHiddenKw", "Hidden Search Keywords (Used only for search & filter)", "হিডেন সার্চ কিওয়ার্ড (শুধু সার্চ ও ফিল্টারে কাজ করবে)");
    setTxt("heBtnSavePhotoMeta", "Save Photo Meta", "সেভ করুন");
    setTxt("heWizLbl1", "1. Enter Filter Name (English & Bangla):", "১. ফিল্টারের নাম লিখুন (ইংরেজি ও বাংলা):");
    setTxt("heWizBtnNext1", "Next: Select Photos →", "পরবর্তী: ছবি বাছুন →");
    setTxt("heWizLbl2", "2. Select photos for this filter:", "২. এই ফিল্টারের জন্য ছবি সিলেক্ট করুন:");
    setTxt("heWizSelectedTxt", "selected", "টি সিলেক্টেড");
    setTxt("heWizBtnNext2", "Next: Keywords →", "পরবর্তী: কিওয়ার্ড →");
    setTxt("heWizLbl3", "3. Search Keywords (Optional)", "৩. সার্চ কিওয়ার্ড (ঐচ্ছিক)");
    setTxt("heWizLbl4", "4. Choose Filter Position:", "৪. ফিল্টার কোথায় বসবে বাছুন:");
    setTxt("heWizPublishBtn", "Publish & Done ✓", "পাবলিশ করুন ✓");
    setTxt("heDualLiveTitle", "👁️ Live Preview: Watch Full Episode & Baahubali 2D", "👁️ Watch Full Episode & Baahubali 2D প্রিভিউ");
    setTxt("admTitleDualBtn", "🔘 24 Dual Button Glass & Shape Templates", "🔘 ২৪টি ডুয়াল বাটন গ্লাস ও শেপ টেমপ্লেট");
    setTxt("heBtnResetDual", "Reset Default", "ডিফল্ট রিসেট");
    setTxt("admTitleDualText", "✏️ Edit Button Labels (Optional)", "✏️ বাটনের লেখা পরিবর্তন (ঐচ্ছিক)");
    setTxt("heBtnSaveDualText", "Save Button Text (OK)", "বাটনের লেখা সেভ করুন (OK)");
    setTxt("admTitleUiStyles", "✨ Search Bar, Back-to-Top (50), Top Menu & Thank You Bar", "✨ সার্চ বার, ব্যাক-টু-টপ (৫০), টপ মেনু ও থ্যাংক ইউ বার");
    setTxt("heBtnResetAllUi", "Reset All", "সব রিসেট");
    setTxt("heBtnResetThisUi", "Reset This", "এটি রিসেট");
    setTxt("heUiTabSearch", "🔍 Search Bar (30)", "🔍 সার্চ বার (৩০)");
    setTxt("heUiTabBtt", "⬆️ Back-to-Top (50)", "⬆️ ব্যাক-টু-টপ (৫০)");
   setTxt("heUiTabMenu", "☰ Top Menu Bar (50)", "☰ টপ মেনু বার (৫০)");
    setTxt("heUiTabThank", "💖 Thank You Bar (24)", "💖 থ্যাংক ইউ বার (২৪)");
    setTxt("heUiLivePreviewTitle", "👁️ Live Preview on Website", "👁️ এখন সাইটে যেমন দেখাচ্ছে (Live Preview)");
    setTxt("heUiTplCountLabel", "Templates (Select one, then press OK):", "টেমপ্লেট লিস্ট (সিলেক্ট করে OK চাপুন):");
 setTxt("heSearchTextAnimTitle", "✨ Search Placeholder Text Animation (30 Templates)", "✨ সার্চ প্লেসহোল্ডার টেক্সট অ্যানিমেশন (৩০টি)");
    setTxt("heBtnResetSearchTextAnim", "Reset Default", "ডিফল্ট রিসেট");
    /* v3.17 loading: admin panels render when the dashboard is open,
       not on every visitor's page load (open/tab-switch renders them) */
    if (document.body.classList.contains("admin-panel-open")) {
        if (typeof renderHeFilterStylePanel === "function") renderHeFilterStylePanel();
        if (typeof renderHeFiltersManager === "function") renderHeFiltersManager();
        if (typeof renderHeDualBtnPanel === "function") renderHeDualBtnPanel();
        if (typeof renderHeUiStylesPanel === "function") renderHeUiStylesPanel();
    }
}

document.addEventListener("DOMContentLoaded", () => {
    if (typeof window.applyHeAdminLanguageUI === "function") {
        const _origAdmLang = window.applyHeAdminLanguageUI;
        window.applyHeAdminLanguageUI = function() {
            const res = _origAdmLang.apply(this, arguments);
            applyHeNewTabsLangUI();
            return res;
        };
    }
    if (typeof window.toggleLang === "function") {
        const _origToggleLang = window.toggleLang;
        window.toggleLang = function() {
            const res = _origToggleLang.apply(this, arguments);
            applyHeDynamicFilterBar();
            applyHeDualButtonStyle();
            applyHeSearchBarEnhancements();
          applyHeNewTabsLangUI();
            if (typeof applyHeAdminLanguageUI === "function") applyHeAdminLanguageUI();
            const _nbTxt = (typeof currentLang !== "undefined" && currentLang === "BN") ? "নতুন" : "NEW";
            document.querySelectorAll(".new-badge").forEach(el => { el.textContent = _nbTxt; });
            if (typeof renderRockSongSection === "function") renderRockSongSection();
            if (typeof renderHeRockAdminLivePreview === "function") renderHeRockAdminLivePreview();
            if (typeof renderHeUiLivePreview === "function") renderHeUiLivePreview();
            return res;
        };
    }
    applyHeDynamicFilterBar();
    applyHeDualButtonStyle();
    applyHeUiStylesToSite();
    applyHeNewTabsLangUI();
initHeLogoSpotlight();
});
const HE_LOGO_TEMPLATES = [
    { id: "cinematic-beam", en: "Cinematic Beam", bn: "সিনেমাটিক বিম", from: "translate3d({DX}px,{DY}px,0) scale(1)", ease: "cubic-bezier(0.22,1,0.36,1)", dur: 760, loop: "" },
    { id: "velvet-glide", en: "Velvet Glide", bn: "ভেলভেট গ্লাইড", from: "translate3d({DX}px,{DY}px,0) scale(0.9)", ease: "cubic-bezier(0.16,1,0.3,1)", dur: 820, loop: "" },
    { id: "elastic-pop", en: "Elastic Pop", bn: "ইলাস্টিক পপ", from: "translate3d({DX}px,{DY}px,0) scale(0.65)", ease: "cubic-bezier(0.34,1.56,0.64,1)", dur: 780, loop: "" },
    { id: "spring-bounce", en: "Spring Bounce", bn: "স্প্রিং বাউন্স", from: "translate3d({DX}px,{DY}px,0) scale(0.45)", ease: "cubic-bezier(0.175,0.885,0.32,1.45)", dur: 850, loop: "" },
    { id: "crystal-zoom", en: "Crystal Zoom", bn: "ক্রিস্টাল জুম", from: "translate3d(0,0,0) scale(0.2)", ease: "cubic-bezier(0.22,1,0.36,1)", dur: 680, loop: "" },
    { id: "comet-rush", en: "Comet Rush", bn: "ধূমকেতু ছুট", from: "translate3d({DX}px,{DY}px,0) scale(0.75) rotate(-18deg)", ease: "cubic-bezier(0.19,1,0.22,1)", dur: 700, loop: "" },
    { id: "prism-unfold", en: "Prism Unfold", bn: "প্রিজম আনফোল্ড", from: "translate3d({DX}px,{DY}px,0) scale(0.5) rotate(16deg)", ease: "cubic-bezier(0.25,1,0.5,1)", dur: 760, loop: "" },
    { id: "spiral-in", en: "Spiral Spin", bn: "স্পাইরাল স্পিন", from: "translate3d({DX}px,{DY}px,0) scale(0.35) rotate(-180deg)", ease: "cubic-bezier(0.22,1,0.36,1)", dur: 860, loop: "" },
    { id: "reverse-spiral", en: "Reverse Spiral", bn: "রিভার্স স্পাইরাল", from: "translate3d({DX}px,{DY}px,0) scale(0.35) rotate(180deg)", ease: "cubic-bezier(0.22,1,0.36,1)", dur: 860, loop: "" },
    { id: "flip-3d-y", en: "3D Flip Horizontal", bn: "৩ডি ফ্লিপ অনুভূমিক", from: "translate3d({DX}px,{DY}px,0) perspective(900px) rotateY(90deg) scale(1)", ease: "cubic-bezier(0.22,1,0.36,1)", dur: 820, loop: "" },
    { id: "flip-3d-x", en: "3D Flip Vertical", bn: "৩ডি ফ্লিপ উল্লম্ব", from: "translate3d({DX}px,{DY}px,0) perspective(900px) rotateX(90deg) scale(1)", ease: "cubic-bezier(0.22,1,0.36,1)", dur: 820, loop: "" },
    { id: "card-swing", en: "Card Swing", bn: "কার্ড সুইং", from: "translate3d({DX}px,{DY}px,0) perspective(800px) rotateY(-45deg) rotateZ(-10deg) scale(0.8)", ease: "cubic-bezier(0.34,1.35,0.64,1)", dur: 820, loop: "" },
    { id: "tilt-rise", en: "Tilt Rise", bn: "টিল্ট রাইজ", from: "translate3d(0,80px,0) scale(0.75) rotate(-8deg)", ease: "cubic-bezier(0.22,1,0.36,1)", dur: 720, loop: "" },
    { id: "royal-curtain", en: "Royal Curtain", bn: "রয়্যাল কার্টেন", from: "translate3d(0,-70px,0) scale(0.85)", ease: "cubic-bezier(0.16,1,0.3,1)", dur: 800, loop: "" },
    { id: "silk-float", en: "Silk Float", bn: "সিল্ক ফ্লোট", from: "translate3d({DX}px,{DY}px,0) scale(0.95)", ease: "cubic-bezier(0.25,0.8,0.25,1)", dur: 880, loop: "he-spot-loop-float" },
    { id: "levitate-glow", en: "Levitate Glow", bn: "লেভিটেট গ্লো", from: "translate3d(0,45px,0) scale(0.9)", ease: "cubic-bezier(0.22,1,0.36,1)", dur: 780, loop: "he-spot-loop-float" },
    { id: "meteor-drop", en: "Meteor Drop", bn: "উল্কা পতন", from: "translate3d(-120px,-160px,0) scale(0.6) rotate(-25deg)", ease: "cubic-bezier(0.19,1,0.22,1)", dur: 740, loop: "" },
    { id: "zenith-lift", en: "Zenith Lift", bn: "জেনিথ লিফট", from: "translate3d(0,140px,0) scale(0.6)", ease: "cubic-bezier(0.22,1,0.36,1)", dur: 760, loop: "" },
    { id: "nebula-bloom", en: "Nebula Bloom", bn: "নেবুলা ব্লুম", from: "translate3d({DX}px,{DY}px,0) scale(0.3)", ease: "cubic-bezier(0.16,1,0.3,1)", dur: 900, loop: "he-spot-loop-pulse" },
    { id: "aurora-sweep", en: "Aurora Sweep", bn: "অরোরা সুইপ", from: "translate3d(-160px,{DY}px,0) scale(0.8) skewX(10deg)", ease: "cubic-bezier(0.22,1,0.36,1)", dur: 780, loop: "" },
    { id: "starlight-burst", en: "Starlight Burst", bn: "স্টারলাইট বার্স্ট", from: "translate3d(0,0,0) scale(0.1) rotate(45deg)", ease: "cubic-bezier(0.34,1.4,0.64,1)", dur: 720, loop: "he-spot-loop-pulse" },
    { id: "prism-twist", en: "Prism Twist", bn: "প্রিজম টুইস্ট", from: "translate3d({DX}px,{DY}px,0) scale(0.7) rotate(90deg)", ease: "cubic-bezier(0.22,1,0.36,1)", dur: 790, loop: "" },
    { id: "rubber-snap", en: "Rubber Snap", bn: "রাবার স্ন্যাপ", from: "translate3d({DX}px,{DY}px,0) scaleX(1.35) scaleY(0.65)", ease: "cubic-bezier(0.34,1.56,0.64,1)", dur: 760, loop: "" },
    { id: "silk-pendulum", en: "Silk Pendulum", bn: "সিল্ক পেন্ডুলাম", from: "translate3d({DX}px,{DY}px,0) scale(0.85) rotate(-32deg)", ease: "cubic-bezier(0.34,1.4,0.64,1)", dur: 840, loop: "" },
    { id: "horizon-slide", en: "Horizon Slide", bn: "দিগন্ত স্লাইড", from: "translate3d(180px,0,0) scale(0.85)", ease: "cubic-bezier(0.22,1,0.36,1)", dur: 720, loop: "" },
    { id: "diagonal-dash", en: "Diagonal Dash", bn: "কোণাকুণি ড্যাশ", from: "translate3d({DX}px,{DY}px,0) scale(0.82)", ease: "cubic-bezier(0.12,0.9,0.24,1)", dur: 640, loop: "" },
    { id: "quantum-fade", en: "Quantum Fade", bn: "কোয়ান্টাম ফেড", from: "translate3d(0,0,0) scale(1.25)", ease: "cubic-bezier(0.22,1,0.36,1)", dur: 660, loop: "" },
    { id: "mirror-flip", en: "Mirror Flip", bn: "মিরর ফ্লিপ", from: "translate3d({DX}px,{DY}px,0) perspective(900px) rotateY(-180deg) scale(0.85)", ease: "cubic-bezier(0.22,1,0.36,1)", dur: 880, loop: "" },
    { id: "halo-expand", en: "Halo Expand", bn: "হ্যালো এক্সপ্যান্ড", from: "translate3d({DX}px,{DY}px,0) scale(0.55)", ease: "cubic-bezier(0.16,1,0.3,1)", dur: 820, loop: "he-spot-loop-pulse" },
    { id: "prism-orbit", en: "Prism Orbit", bn: "প্রিজম অরবিট", from: "translate3d({DX}px,{DY}px,0) scale(0.6) rotate(-120deg)", ease: "cubic-bezier(0.22,1,0.36,1)", dur: 840, loop: "" },
    { id: "velvet-drop", en: "Velvet Drop", bn: "ভেলভেট ড্রপ", from: "translate3d(0,-130px,0) scale(1.1)", ease: "cubic-bezier(0.22,1,0.36,1)", dur: 760, loop: "" },
    { id: "feather-land", en: "Feather Land", bn: "পালকের মতো নামা", from: "translate3d(40px,-90px,0) scale(1.05) rotate(8deg)", ease: "cubic-bezier(0.16,1,0.3,1)", dur: 900, loop: "he-spot-loop-float" },
    { id: "turbo-zoom", en: "Turbo Zoom", bn: "টার্বো জুম", from: "translate3d({DX}px,{DY}px,0) scale(0.4)", ease: "cubic-bezier(0.19,1,0.22,1)", dur: 540, loop: "" },
    { id: "slow-cinema", en: "Slow Cinema", bn: "স্লো সিনেমা", from: "translate3d({DX}px,{DY}px,0) scale(0.92)", ease: "cubic-bezier(0.25,0.8,0.25,1)", dur: 1050, loop: "" },
    { id: "royal-seal", en: "Royal Seal", bn: "রাজকীয় সীল", from: "translate3d(0,0,0) scale(3.8)", ease: "cubic-bezier(0.22,1,0.36,1)", dur: 700, loop: "" },
    { id: "pulse-bloom", en: "Pulse Bloom", bn: "পালস ব্লুম", from: "translate3d({DX}px,{DY}px,0) scale(0.72)", ease: "cubic-bezier(0.34,1.45,0.64,1)", dur: 780, loop: "he-spot-loop-pulse" },
    { id: "diamond-tilt", en: "Diamond Tilt", bn: "ডায়মন্ড টিল্ট", from: "translate3d({DX}px,{DY}px,0) scale(0.75) rotate(45deg)", ease: "cubic-bezier(0.22,1,0.36,1)", dur: 760, loop: "" },
    { id: "wave-glide", en: "Wave Glide", bn: "ওয়েভ গ্লাইড", from: "translate3d(-120px,60px,0) scale(0.8) rotate(-12deg)", ease: "cubic-bezier(0.22,1,0.36,1)", dur: 800, loop: "he-spot-loop-float" },
    { id: "orbit-snap", en: "Orbit Snap", bn: "অরবিট স্ন্যাপ", from: "translate3d(120px,-100px,0) scale(0.55) rotate(60deg)", ease: "cubic-bezier(0.34,1.3,0.64,1)", dur: 780, loop: "" },
    { id: "sunbeam-rise", en: "Sunbeam Rise", bn: "সূর্যরশ্মি উদয়", from: "translate3d(0,110px,0) scale(0.85)", ease: "cubic-bezier(0.16,1,0.3,1)", dur: 820, loop: "he-spot-loop-pulse" },
    { id: "moonbeam-drift", en: "Moonbeam Drift", bn: "চন্দ্ররশ্মি ভাসা", from: "translate3d(-70px,-50px,0) scale(0.95)", ease: "cubic-bezier(0.25,0.8,0.25,1)", dur: 880, loop: "he-spot-loop-float" },
    { id: "cyber-snap", en: "Cyber Snap", bn: "সাইবার স্ন্যাপ", from: "translate3d({DX}px,{DY}px,0) scale(0.8) skewY(-8deg)", ease: "cubic-bezier(0.19,1,0.22,1)", dur: 600, loop: "" },
    { id: "neon-surge", en: "Neon Surge", bn: "নিয়ন সার্জ", from: "translate3d({DX}px,{DY}px,0) scale(0.65)", ease: "cubic-bezier(0.22,1,0.36,1)", dur: 690, loop: "he-spot-loop-pulse" },
    { id: "glass-reveal", en: "Glass Reveal", bn: "গ্লাস রিভিল", from: "translate3d(0,28px,0) scale(1.15)", ease: "cubic-bezier(0.22,1,0.36,1)", dur: 760, loop: "" },
    { id: "aero-swoop", en: "Aero Swoop", bn: "অ্যারো সুইপ", from: "translate3d({DX}px,-80px,0) scale(0.75) rotate(-15deg)", ease: "cubic-bezier(0.22,1,0.36,1)", dur: 760, loop: "" },
    { id: "gentle-breathe", en: "Gentle Breathe", bn: "মৃদু শ্বাস", from: "translate3d({DX}px,{DY}px,0) scale(0.96)", ease: "cubic-bezier(0.25,0.8,0.25,1)", dur: 840, loop: "he-spot-loop-pulse" },
    { id: "crown-emerge", en: "Crown Emerge", bn: "মুকুট উদয়", from: "translate3d(0,-50px,0) perspective(800px) rotateX(-35deg) scale(0.8)", ease: "cubic-bezier(0.22,1,0.36,1)", dur: 820, loop: "" },
    { id: "spark-flash", en: "Spark Flash", bn: "স্পার্ক ফ্ল্যাশ", from: "translate3d({DX}px,{DY}px,0) scale(0.35)", ease: "cubic-bezier(0.19,1,0.22,1)", dur: 580, loop: "he-spot-loop-pulse" },
    { id: "vortex-pull", en: "Vortex Pull", bn: "ঘূর্ণি টান", from: "translate3d({DX}px,{DY}px,0) scale(0.25) rotate(240deg)", ease: "cubic-bezier(0.22,1,0.36,1)", dur: 880, loop: "" },
    { id: "boomerang-arc", en: "Boomerang Arc", bn: "বুমেরাং আর্ক", from: "translate3d(140px,{DY}px,0) scale(0.7) rotate(35deg)", ease: "cubic-bezier(0.34,1.35,0.64,1)", dur: 820, loop: "" },
    { id: "silk-curtsy", en: "Silk Curtsy", bn: "সিল্ক বাঁক", from: "translate3d({DX}px,{DY}px,0) perspective(800px) rotateX(40deg) scale(0.88)", ease: "cubic-bezier(0.22,1,0.36,1)", dur: 800, loop: "" },
    { id: "prism-rise", en: "Prism Rise", bn: "প্রিজম রাইজ", from: "translate3d(0,95px,0) perspective(800px) rotateY(35deg) scale(0.75)", ease: "cubic-bezier(0.22,1,0.36,1)", dur: 800, loop: "" },
    { id: "star-twirl", en: "Star Twirl", bn: "তারা ঘূর্ণন", from: "translate3d(0,0,0) scale(0.3) rotate(-360deg)", ease: "cubic-bezier(0.22,1,0.36,1)", dur: 900, loop: "" },
    { id: "velvet-pulse", en: "Velvet Pulse", bn: "ভেলভেট পালস", from: "translate3d({DX}px,{DY}px,0) scale(0.84)", ease: "cubic-bezier(0.34,1.4,0.64,1)", dur: 780, loop: "he-spot-loop-pulse" },
    { id: "grand-finale", en: "Grand Finale", bn: "গ্র্যান্ড ফিনালে", from: "translate3d({DX}px,{DY}px,0) perspective(900px) rotateY(45deg) scale(0.55)", ease: "cubic-bezier(0.34,1.45,0.64,1)", dur: 880, loop: "he-spot-loop-float" }
];
function normalizeHeLogoCrop(raw) {
    const r = (raw && typeof raw === "object") ? raw : {};
    const z = Number(r.zoom);
    const x = Number(r.x);
    const y = Number(r.y);
    return {
        zoom: Number.isFinite(z) ? Math.round(Math.min(3.5, Math.max(1, z)) * 100) / 100 : 1.5,
        x: Number.isFinite(x) ? Math.round(Math.min(100, Math.max(0, x)) * 10) / 10 : 50,
        y: Number.isFinite(y) ? Math.round(Math.min(100, Math.max(0, y)) * 10) / 10 : 50
    };
}

let heLogoDraftCrop = { zoom: 1.5, x: 50, y: 50 };

function refreshHeLogoCropPreview() {
    const img = document.getElementById("heLogoCropPreviewImg");
    const zoomInput = document.getElementById("heLogoCropZoom");
    const zoomVal = document.getElementById("heLogoCropZoomVal");
    const coords = document.getElementById("heLogoCropCoords");
    const urlInput = document.getElementById("admLogoUrl");
    const liveLogo = document.querySelector(".header-wrapper:not(.he-modal-brand-header) .custom-logo-placeholder img");
    const srcUrl = (urlInput && urlInput.value.trim()) || (typeof heLiveConfig !== "undefined" && heLiveConfig && heLiveConfig.logoUrl) || (liveLogo ? liveLogo.src : "") || "";
    const c = normalizeHeLogoCrop(heLogoDraftCrop);
    heLogoDraftCrop = c;
    if (img && srcUrl && img.src !== srcUrl) img.src = srcUrl;
    if (img) {
        img.style.objectPosition = `${c.x}% ${c.y}%`;
        img.style.transformOrigin = `${c.x}% ${c.y}%`;
        img.style.transform = `scale(${c.zoom})`;
    }
    if (zoomInput) zoomInput.value = String(c.zoom);
    if (zoomVal) zoomVal.textContent = c.zoom.toFixed(2) + "×";
    if (coords) {
        const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
        coords.textContent = `${isBN ? "অবস্থান" : "Position"}: ${c.x}% × ${c.y}%`;
    }
    const pvOrig = document.getElementById("heLogoPvOriginImg");
    const pvBig = document.getElementById("heLogoPvBigImg");
    [pvOrig, pvBig].forEach(el => {
        if (!el) return;
        if (srcUrl) el.src = srcUrl;
        el.style.objectPosition = `${c.x}% ${c.y}%`;
        el.style.transformOrigin = `${c.x}% ${c.y}%`;
        el.style.transform = `scale(${c.zoom})`;
    });
}

function onHeLogoCropZoomInput(val) {
    heLogoDraftCrop = normalizeHeLogoCrop(Object.assign({}, heLogoDraftCrop, { zoom: parseFloat(val) || 1.5 }));
    refreshHeLogoCropPreview();
}

function resetHeLogoCropDraft() {
    heLogoDraftCrop = { zoom: 1.5, x: 50, y: 50 };
    refreshHeLogoCropPreview();
}

(function bindHeLogoCropDrag() {
    const stage = document.getElementById("heLogoCropStage");
    if (!stage || stage.dataset.heCropBound === "1") return;
    stage.dataset.heCropBound = "1";
    let dragging = false;
    let startX = 0, startY = 0, origX = 50, origY = 50;
    stage.addEventListener("pointerdown", (e) => {
        dragging = true;
        startX = e.clientX;
        startY = e.clientY;
        origX = heLogoDraftCrop.x;
        origY = heLogoDraftCrop.y;
        stage.classList.add("is-dragging");
        try { stage.setPointerCapture(e.pointerId); } catch (err) {}
        e.preventDefault();
    });
    stage.addEventListener("pointermove", (e) => {
        if (!dragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        const sens = Math.max(0.35, 0.9 / Math.max(1, heLogoDraftCrop.zoom * 0.65));
        heLogoDraftCrop.x = Math.round(Math.min(100, Math.max(0, origX - dx * sens)) * 10) / 10;
        heLogoDraftCrop.y = Math.round(Math.min(100, Math.max(0, origY - dy * sens)) * 10) / 10;
        refreshHeLogoCropPreview();
    });
    const endDrag = () => {
        if (!dragging) return;
        dragging = false;
        stage.classList.remove("is-dragging");
    };
    stage.addEventListener("pointerup", endDrag);
    stage.addEventListener("pointercancel", endDrag);
})();

function getHeColorDisplayName(hex, isBN) {
    let h = String(hex || "").replace("#", "").trim().toLowerCase();
    if (h.length === 3) h = h.split("").map(x => x + x).join("");
    if (h.length !== 6) return hex || "";
    const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
    const palette = [
        { rgb: [255, 105, 180], en: "Hot Pink", bn: "হট পিঙ্ক" },
        { rgb: [255, 77, 166], en: "Neon Pink", bn: "নিয়ন পিঙ্ক" },
        { rgb: [236, 72, 153], en: "Rose Pink", bn: "রোজ পিঙ্ক" },
        { rgb: [251, 113, 133], en: "Coral Pink", bn: "কোরাল পিঙ্ক" },
        { rgb: [255, 209, 102], en: "Honey Gold", bn: "হানি গোল্ড" },
        { rgb: [245, 158, 11], en: "Amber Gold", bn: "অ্যাম্বার গোল্ড" },
        { rgb: [251, 146, 60], en: "Sunset Orange", bn: "সানসেট অরেঞ্জ" },
        { rgb: [239, 68, 68], en: "Crimson Red", bn: "ক্রিমসন রেড" },
        { rgb: [56, 189, 248], en: "Sky Blue", bn: "স্কাই ব্লু" },
        { rgb: [59, 130, 246], en: "Royal Blue", bn: "রয়েল ব্লু" },
        { rgb: [34, 211, 238], en: "Electric Cyan", bn: "ইলেকট্রিক সায়ান" },
        { rgb: [168, 85, 247], en: "Vivid Purple", bn: "ভিভিড পার্পল" },
        { rgb: [34, 197, 94], en: "Emerald Green", bn: "এমারেল্ড গ্রিন" },
        { rgb: [255, 255, 255], en: "Pure White", bn: "পিওর হোয়াইট" },
        { rgb: [15, 23, 42], en: "Midnight Dark", bn: "মিডনাইট ডার্ক" }
    ];
    let best = palette[0], minDist = Infinity;
    for (let i = 0; i < palette.length; i++) {
        const p = palette[i].rgb;
        const d = (r - p[0]) ** 2 + (g - p[1]) ** 2 + (b - p[2]) ** 2;
        if (d < minDist) { minDist = d; best = palette[i]; }
    }
    return isBN ? best.bn : best.en;
}

function getDefaultHeLogoSpotlightConfig() {
    return {
        lightEnabled: true,
        density: 80,
        templateId: "cinematic-beam",
        cycleEnabled: false,
        cycleSec: 2.5,
        song: { ytId: "", start: 0, end: 0 },
        modes: {
            honey: { color: "#ff69b4", cycleColors: ["#ff69b4", "#ffd166", "#ff4da6"] },
            dark: { color: "#38bdf8", cycleColors: ["#38bdf8", "#a855f7", "#22d3ee"] },
            light: { color: "#f59e0b", cycleColors: ["#f59e0b", "#ec4899", "#fb7185"] }
        }
    };
}

function normalizeHeLogoSpotlightConfig(raw) {
    const def = getDefaultHeLogoSpotlightConfig();
    const r = (raw && typeof raw === "object") ? raw : {};
    const normMode = (mKey) => {
        const src = (r.modes && r.modes[mKey] && typeof r.modes[mKey] === "object") ? r.modes[mKey] : {};
        const d = def.modes[mKey];
        let arr = Array.isArray(src.cycleColors) ? src.cycleColors : (src.cycleColors && typeof src.cycleColors === "object" ? Object.values(src.cycleColors) : d.cycleColors);
        arr = arr.map(c => String(c || "").trim()).filter(c => /^#[0-9a-fA-F]{3,8}$/.test(c));
        if (!arr.length) arr = d.cycleColors.slice();
        const col = /^#[0-9a-fA-F]{3,8}$/.test(String(src.color || "").trim()) ? String(src.color).trim() : d.color;
        return { color: col, cycleColors: arr };
    };
    const dens = Number(r.density);
    const cyc = Number(r.cycleSec);
    const rawSong = (r.song && typeof r.song === "object") ? r.song : {};
    const rawYt = String(rawSong.ytId || "").trim();
    const cleanYt = (typeof extractYtIdSmart === "function" && rawYt) ? (extractYtIdSmart(rawYt) || rawYt) : rawYt;
    const rawFb = String(rawSong.fbEmbed || "").trim();
    const sSource = (rawSong.source === "fb" || (!rawSong.source && rawFb && !cleanYt)) ? "fb" : "yt";
    const sStart = Math.max(0, parseInt(rawSong.start, 10) || 0);
    const sEnd = Math.max(0, parseInt(rawSong.end, 10) || 0);
    return {
        lightEnabled: r.lightEnabled !== false,
        density: Number.isFinite(dens) ? Math.min(100, Math.max(10, dens)) : def.density,
        templateId: HE_LOGO_TEMPLATES.some(t => t.id === r.templateId) ? r.templateId : def.templateId,
        cycleEnabled: Boolean(r.cycleEnabled),
        cycleSec: Number.isFinite(cyc) ? Math.min(30, Math.max(0.5, cyc)) : def.cycleSec,
        song: { source: sSource, ytId: cleanYt, fbEmbed: rawFb, start: sStart, end: sEnd },
        modes: {
            honey: normMode("honey"),
            dark: normMode("dark"),
            light: normMode("light")
        }
    };
}
function getActiveHeThemeModeKey() {
    const b = document.body;
    if (b && b.classList.contains("dark-mode")) return "dark";
    if (b && b.classList.contains("light-mode")) return "light";
    return "honey";
}

function heHexToRgba(hex, alpha) {
    let h = String(hex || "#ff69b4").replace("#", "").trim();
    if (h.length === 3) h = h.split("").map(x => x + x).join("");
    if (h.length !== 6) h = "ff69b4";
    const r = parseInt(h.slice(0, 2), 16) || 255;
    const g = parseInt(h.slice(2, 4), 16) || 105;
    const b = parseInt(h.slice(4, 6), 16) || 180;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

let heLogoAdminMode = "honey";
let heLogoDraftFx = null;
let heLogoPvCycleTimer = null;
let heLogoPvCycleIdx = 0;

function ensureHeLogoDraftFx() {
    if (!heLogoDraftFx) {
        heLogoDraftFx = normalizeHeLogoSpotlightConfig((typeof heLiveConfig !== "undefined" && heLiveConfig) ? heLiveConfig.logoSpotlight : {});
    }
    return heLogoDraftFx;
}

function selectHeLogoAdminMode(modeKey) {
    heLogoAdminMode = (modeKey === "dark" || modeKey === "light") ? modeKey : "honey";
    ["Honey", "Dark", "Light"].forEach(n => {
        const b = document.getElementById("heLogoModeBtn" + n);
        if (b) b.classList.toggle("active", n.toLowerCase() === heLogoAdminMode);
    });
    renderHeLogoAdminPanel();
    replayHeLogoAdminPreview(false);
}

function onHeLogoModeColorInput(val) {
    const fx = ensureHeLogoDraftFx();
    const clean = String(val || "").trim();
    if (/^#[0-9a-fA-F]{6}$/.test(clean)) {
        fx.modes[heLogoAdminMode].color = clean;
        const p = document.getElementById("heLogoModeColorPicker");
        const t = document.getElementById("heLogoModeColorHex");
        if (p) p.value = clean;
        if (t) t.value = clean;
        applyHeLogoPreviewColors(clean);
    }
}

function onHeLogoFxControlChange() {
    const fx = ensureHeLogoDraftFx();
    const lt = document.getElementById("heLogoFxLightToggle");
    const dn = document.getElementById("heLogoFxDensity");
    const cy = document.getElementById("heLogoFxCycleToggle");
    const cs = document.getElementById("heLogoFxCycleSec");
    if (lt) fx.lightEnabled = lt.checked;
    if (dn) {
        fx.density = Math.min(100, Math.max(10, parseInt(dn.value, 10) || 80));
        const dv = document.getElementById("heLogoFxDensityVal");
        if (dv) dv.textContent = fx.density + "%";
    }
    if (cy) fx.cycleEnabled = cy.checked;
    if (cs) fx.cycleSec = Math.min(30, Math.max(0.5, parseFloat(cs.value) || 2.5));
    replayHeLogoAdminPreview(false);
}

function addHeLogoCycleColor() {
    const fx = ensureHeLogoDraftFx();
    const picker = document.getElementById("heLogoCycleAddPicker");
    const col = picker ? picker.value : "#ffd166";
    const list = fx.modes[heLogoAdminMode].cycleColors;
    if (list.length < 10) list.push(col);
    renderHeLogoCycleChips();
    replayHeLogoAdminPreview(false);
}

function removeHeLogoCycleColor(idx) {
    const fx = ensureHeLogoDraftFx();
    const list = fx.modes[heLogoAdminMode].cycleColors;
    if (list.length > 1) {
        list.splice(idx, 1);
        renderHeLogoCycleChips();
        replayHeLogoAdminPreview(false);
    }
}

function renderHeLogoCycleChips() {
    const fx = ensureHeLogoDraftFx();
    const wrap = document.getElementById("heLogoCycleChips");
    if (!wrap) return;
    const list = fx.modes[heLogoAdminMode].cycleColors || [];
    wrap.innerHTML = list.map((c, idx) => `
        <span class="he-logo-color-chip">
            <span class="he-logo-color-dot" style="background:${escHeHtml(c)};"></span>
            <span>${escHeHtml(c)}</span>
            ${list.length > 1 ? `<button type="button" onclick="removeHeLogoCycleColor(${idx})" style="background:none;border:none;color:inherit;cursor:pointer;font-weight:800;padding:0 2px;" title="Remove color">×</button>` : ""}
        </span>
    `).join("");
}

function applyHeLogoPreviewColors(hex) {
    const fx = ensureHeLogoDraftFx();
    const dFactor = fx.lightEnabled ? (fx.density / 100) : 0;
    const s0 = document.getElementById("heLogoPvStop0");
    const s1 = document.getElementById("heLogoPvStop1");
    const s2 = document.getElementById("heLogoPvStop2");
    const poly = document.getElementById("heLogoPvPoly");
    if (s0) s0.setAttribute("stop-opacity", (0.92 * dFactor).toFixed(2));
    if (s1) {
        s1.setAttribute("stop-color", hex);
        s1.setAttribute("stop-opacity", (0.62 * dFactor).toFixed(2));
    }
    if (s2) {
        s2.setAttribute("stop-color", hex);
        s2.setAttribute("stop-opacity", (0.08 * dFactor).toFixed(2));
    }
    if (poly) poly.style.opacity = fx.lightEnabled ? "1" : "0";
    const big = document.getElementById("heLogoPvBigCard");
    if (big) {
        big.style.boxShadow = fx.lightEnabled
            ? `0 10px 28px rgba(0,0,0,0.45), 0 0 ${Math.round(36 * dFactor)}px ${heHexToRgba(hex, 0.72 * dFactor)}`
            : "0 10px 28px rgba(0,0,0,0.45)";
    }
}

function stopHeLogoAdminPreviewTimer() {
    if (heLogoPvCycleTimer) {
        clearInterval(heLogoPvCycleTimer);
        heLogoPvCycleTimer = null;
    }
}

function replayHeLogoAdminPreview(animateCard) {
    const fx = ensureHeLogoDraftFx();
    const stage = document.getElementById("heLogoFxPreviewStage");
    const origImg = document.getElementById("heLogoPvOriginImg");
    const bigImg = document.getElementById("heLogoPvBigImg");
    const bigCard = document.getElementById("heLogoPvBigCard");
    const badge = document.getElementById("heLogoPvBadge");
    if (!stage || !bigCard) return;

    const liveLogo = document.querySelector(".header-wrapper:not(.he-modal-brand-header) .custom-logo-placeholder img");
    const logoSrc = (typeof heLiveConfig !== "undefined" && heLiveConfig.logoUrl) || (liveLogo && liveLogo.src) || "";
    if (origImg && logoSrc) origImg.src = logoSrc;
    if (bigImg && logoSrc) bigImg.src = logoSrc;

    stage.className = "he-logo-preview-stage mode-" + heLogoAdminMode;
    const modeCfg = fx.modes[heLogoAdminMode];
    const tpl = HE_LOGO_TEMPLATES.find(t => t.id === fx.templateId) || HE_LOGO_TEMPLATES[0];
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    if (badge) badge.textContent = isBN ? tpl.bn : tpl.en;

    stopHeLogoAdminPreviewTimer();
    heLogoPvCycleIdx = 0;
    applyHeLogoPreviewColors(modeCfg.color);

    if (fx.lightEnabled && fx.cycleEnabled && modeCfg.cycleColors.length > 1) {
        heLogoPvCycleTimer = setInterval(() => {
            const tabPane = document.getElementById("hePaneLogo");
            if (!tabPane || !tabPane.classList.contains("active")) {
                stopHeLogoAdminPreviewTimer();
                return;
            }
            heLogoPvCycleIdx = (heLogoPvCycleIdx + 1) % modeCfg.cycleColors.length;
            applyHeLogoPreviewColors(modeCfg.cycleColors[heLogoPvCycleIdx]);
        }, Math.max(500, fx.cycleSec * 1000));
    }

    if (animateCard) {
        const fromTf = tpl.from.replace(/\{DX\}/g, "-142").replace(/\{DY\}/g, "-82");
        bigCard.style.transition = "none";
        bigCard.style.transform = fromTf;
        bigCard.style.opacity = "0.2";
        void bigCard.offsetWidth;
        bigCard.style.transition = `transform ${tpl.dur}ms ${tpl.ease}, opacity 0.35s ease, box-shadow 0.4s ease`;
        bigCard.style.transform = "translate3d(0,0,0) scale(1)";
        bigCard.style.opacity = "1";
    }
}function updateHeLogoSongSourceUI(src) {
    const activeSrc = (src === "fb") ? "fb" : "yt";
    const ytBtn = document.getElementById("heLogoSongSrcYtBtn");
    const fbBtn = document.getElementById("heLogoSongSrcFbBtn");
    const ytWrap = document.getElementById("heLogoSongYtWrap");
    const fbWrap = document.getElementById("heLogoSongFbWrap");
    if (ytBtn) ytBtn.classList.toggle("active", activeSrc === "yt");
    if (fbBtn) fbBtn.classList.toggle("active", activeSrc === "fb");
    if (ytWrap) ytWrap.style.display = (activeSrc === "yt") ? "block" : "none";
    if (fbWrap) fbWrap.style.display = (activeSrc === "fb") ? "block" : "none";
}

function selectHeLogoSongSource(src) {
    const fx = ensureHeLogoDraftFx();
    const activeSrc = (src === "fb") ? "fb" : "yt";
    if (!fx.song || typeof fx.song !== "object") fx.song = { source: activeSrc, ytId: "", fbEmbed: "", start: 0, end: 0 };
    fx.song.source = activeSrc;
    updateHeLogoSongSourceUI(activeSrc);
    onHeLogoSongInputChange();
}

function onHeLogoSongInputChange() {
    const fx = ensureHeLogoDraftFx();
    const curSource = (fx.song && fx.song.source === "fb") ? "fb" : "yt";
    const urlVal = (document.getElementById("heLogoSongUrl")?.value || "").trim();
    const ytId = (typeof extractYtIdSmart === "function" && urlVal) ? (extractYtIdSmart(urlVal) || urlVal) : urlVal;
    const fbEmbed = (document.getElementById("heLogoSongFbEmbed")?.value || "").trim();
    const startVal = Math.max(0, parseInt(document.getElementById("heLogoSongStart")?.value, 10) || 0);
    const endVal = Math.max(0, parseInt(document.getElementById("heLogoSongEnd")?.value, 10) || 0);
    fx.song = { source: curSource, ytId, fbEmbed, start: startVal, end: endVal };
}

function clearHeLogoSongInputs() {
    const fx = ensureHeLogoDraftFx();
    const curSource = (fx.song && fx.song.source === "fb") ? "fb" : "yt";
    fx.song = { source: curSource, ytId: "", fbEmbed: "", start: 0, end: 0 };
    const u = document.getElementById("heLogoSongUrl");
    const fb = document.getElementById("heLogoSongFbEmbed");
    const s = document.getElementById("heLogoSongStart");
    const e = document.getElementById("heLogoSongEnd");
    if (u) u.value = "";
    if (fb) fb.value = "";
    if (s) s.value = "0";
    if (e) e.value = "0";
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    if (typeof showHeAdminFeedback === "function") {
        showHeAdminFeedback(isBN ? "🗑️ গান মুছে ফেলা হয়েছে (সেভ করতে 'Save Logo Effects' চাপুন)" : "🗑️ Song cleared (click Save Logo Effects to apply)", true);
    }
}
function renderHeLogoAdminPanel() {
    const fx = ensureHeLogoDraftFx();
    const lt = document.getElementById("heLogoFxLightToggle");
    const dn = document.getElementById("heLogoFxDensity");
    const dv = document.getElementById("heLogoFxDensityVal");
    const cy = document.getElementById("heLogoFxCycleToggle");
    const cs = document.getElementById("heLogoFxCycleSec");
    const mc = fx.modes[heLogoAdminMode];
    const cp = document.getElementById("heLogoModeColorPicker");
    const ch = document.getElementById("heLogoModeColorHex");
    if (lt) lt.checked = fx.lightEnabled;
    if (dn) dn.value = fx.density;
    if (dv) dv.textContent = fx.density + "%";
    if (cy) cy.checked = fx.cycleEnabled;
    if (cs) cs.value = fx.cycleSec;
    if (cp) cp.value = mc.color;
    if (ch) ch.value = mc.color;
const sSrc = (fx.song && fx.song.source === "fb") ? "fb" : "yt";
    updateHeLogoSongSourceUI(sSrc);
    const su = document.getElementById("heLogoSongUrl");
    const sfb = document.getElementById("heLogoSongFbEmbed");
    const ss = document.getElementById("heLogoSongStart");
    const se = document.getElementById("heLogoSongEnd");
    if (su) su.value = (fx.song && fx.song.ytId) ? fx.song.ytId : "";
    if (sfb) sfb.value = (fx.song && fx.song.fbEmbed) ? fx.song.fbEmbed : "";
    if (ss) ss.value = String((fx.song && fx.song.start) || 0);
    if (se) se.value = String((fx.song && fx.song.end) || 0);
    renderHeLogoCycleChips();
    refreshHeLogoCropPreview();

    const grid = document.getElementById("heLogoTplGrid");
    if (grid) {
        const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
        grid.innerHTML = HE_LOGO_TEMPLATES.map((tpl, idx) => `
            <button type="button" class="he-logo-tpl-btn ${fx.templateId === tpl.id ? "active" : ""}" onclick="selectHeLogoTemplate('${tpl.id}')" title="${escHeHtml(isBN ? tpl.bn : tpl.en)}">
                ${idx + 1}. ${escHeHtml(isBN ? tpl.bn : tpl.en)}
            </button>
        `).join("");
    }
}

function selectHeLogoTemplate(tplId) {
    const fx = ensureHeLogoDraftFx();
    fx.templateId = tplId;
    renderHeLogoAdminPanel();
    replayHeLogoAdminPreview(true);
}

function buildHeLogoSnapshotForLog(fx) {
    const tpl = HE_LOGO_TEMPLATES.find(t => t.id === fx.templateId) || HE_LOGO_TEMPLATES[0];
    const activeMode = getActiveHeThemeModeKey();
    return {
        lightEnabled: fx.lightEnabled,
        density: fx.density,
        templateId: tpl.id,
        templateNameEn: tpl.en,
        templateNameBn: tpl.bn,
        cycleEnabled: fx.cycleEnabled,
        cycleSec: fx.cycleSec,
        activeColor: fx.modes[activeMode].color,
        modes: JSON.parse(JSON.stringify(fx.modes)),
       song: fx.song ? { source: fx.song.source === "fb" ? "fb" : "yt", ytId: fx.song.ytId || "", fbEmbed: fx.song.fbEmbed || "", start: fx.song.start || 0, end: fx.song.end || 0 } : { source: "yt", ytId: "", fbEmbed: "", start: 0, end: 0 }
    };
}

async function admSaveLogoSpotlight() {
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    onHeLogoSongInputChange();
    const prevFx = normalizeHeLogoSpotlightConfig(heLiveConfig.logoSpotlight);
    const fx = normalizeHeLogoSpotlightConfig(ensureHeLogoDraftFx());
    heLiveConfig.logoSpotlight = fx;

    const beforeSnap = buildHeLogoSnapshotForLog(prevFx);
    const afterSnap = buildHeLogoSnapshotForLog(fx);
    const tpl = HE_LOGO_TEMPLATES.find(t => t.id === fx.templateId) || HE_LOGO_TEMPLATES[0];

    const editDiffs = [];
    if (beforeSnap.templateId !== afterSnap.templateId) {
        editDiffs.push({ label: isBN ? "অ্যানিমেশন" : "Animation", before: isBN ? beforeSnap.templateNameBn : beforeSnap.templateNameEn, after: isBN ? afterSnap.templateNameBn : afterSnap.templateNameEn });
    }
    if (beforeSnap.lightEnabled !== afterSnap.lightEnabled) {
        editDiffs.push({ label: isBN ? "আলোর রশ্মি" : "Spotlight Beam", before: beforeSnap.lightEnabled ? "ON" : "OFF", after: afterSnap.lightEnabled ? "ON" : "OFF" });
    }
    if (beforeSnap.density !== afterSnap.density) {
        editDiffs.push({ label: isBN ? "আলোর ঘনত্ব" : "Density", before: beforeSnap.density + "%", after: afterSnap.density + "%" });
    }
    if (beforeSnap.cycleEnabled !== afterSnap.cycleEnabled || beforeSnap.cycleSec !== afterSnap.cycleSec) {
        editDiffs.push({
            label: isBN ? "অটো রঙ পরিবর্তন" : "Color Cycle",
            before: beforeSnap.cycleEnabled ? `ON (${beforeSnap.cycleSec}s)` : "OFF",
            after: afterSnap.cycleEnabled ? `ON (${afterSnap.cycleSec}s)` : "OFF"
        });
    }
    ["honey", "dark", "light"].forEach(m => {
        const bCol = beforeSnap.modes[m].color, aCol = afterSnap.modes[m].color;
        if (bCol !== aCol) {
            editDiffs.push({
                label: m.toUpperCase() + (isBN ? " রঙ" : " Color"),
                before: `${getHeColorDisplayName(bCol, isBN)} (${bCol})`,
                after: `${getHeColorDisplayName(aCol, isBN)} (${aCol})`
            });
        }
    });
    const fmtLogoSongLog = (s) => {
        if (!s) return isBN ? "গান নেই" : "No Song";
        if (s.source === "fb" && s.fbEmbed) return `FB Embed (${s.start}s-${s.end || "Full"}s)`;
        if (s.source !== "fb" && s.ytId) return `YT: ${s.ytId} (${s.start}s-${s.end || "Full"}s)`;
        return isBN ? "গান নেই" : "No Song";
    };
    const bSong = fmtLogoSongLog(beforeSnap.song);
    const aSong = fmtLogoSongLog(afterSnap.song);
    if (bSong !== aSong) {
        editDiffs.push({ label: isBN ? "লোগো গান" : "Spotlight Song", before: bSong, after: aSong });
    }

    const liveImg = document.querySelector(".header-wrapper:not(.he-modal-brand-header) .custom-logo-placeholder img");
    const logoImgUrl = heLiveConfig.logoUrl || (liveImg ? liveImg.src : "") || "";

    if (typeof logHeActivity === "function") {
        logHeActivity(
            "Logo Light Update",
            "Logo",
            `${beforeSnap.templateNameEn} → ${afterSnap.templateNameEn} • ${fx.lightEnabled ? "Light ON" : "Light OFF"} (${fx.density}%)`,
            `Cycle: ${fx.cycleEnabled ? `ON (${fx.cycleSec}s)` : "OFF"} | ${editDiffs.length} change(s)`,
            {
                previewImg: logoImgUrl,
                editDiffs: editDiffs,
                logoFxSnapshot: afterSnap,
                logoFxDiff: { before: beforeSnap, after: afterSnap, logoImg: logoImgUrl, logoCrop: normalizeHeLogoCrop(heLiveConfig.logoCrop) }
            }
        );
    }
    applyHeLiveConfigToSite(heLiveConfig);
    const ok = await saveHeLiveConfig();
    if (typeof showHeAdminFeedback === "function") {
        showHeAdminFeedback(ok ? (isBN ? "✅ লোগো লাইট, অ্যানিমেশন ও গান সেভ হয়েছে!" : "✅ Logo Effects & Song Saved!") : (isBN ? "❌ সিঙ্ক ব্যর্থ হয়েছে" : "❌ Sync Failed"), ok);
    }
}

async function admResetLogoSpotlight() {
    const isBN = (typeof currentLang !== "undefined" && currentLang === "BN");
    const prevFx = normalizeHeLogoSpotlightConfig(heLiveConfig.logoSpotlight);
    heLogoDraftFx = getDefaultHeLogoSpotlightConfig();
    const fx = normalizeHeLogoSpotlightConfig(heLogoDraftFx);
    heLiveConfig.logoSpotlight = fx;
    renderHeLogoAdminPanel();
    replayHeLogoAdminPreview(true);

    const beforeSnap = buildHeLogoSnapshotForLog(prevFx);
    const afterSnap = buildHeLogoSnapshotForLog(fx);
    const liveImg = document.querySelector(".header-wrapper:not(.he-modal-brand-header) .custom-logo-placeholder img");
    const logoImgUrl = heLiveConfig.logoUrl || (liveImg ? liveImg.src : "") || "";

    if (typeof logHeActivity === "function") {
        logHeActivity("Logo Light Reset", "Logo", "Logo Light & Animation Reset to Default", "Restored default Cinematic Beam and mode colors", {
            previewImg: logoImgUrl,
            logoFxSnapshot: afterSnap,
            logoFxDiff: { before: beforeSnap, after: afterSnap, logoImg: logoImgUrl, logoCrop: normalizeHeLogoCrop(heLiveConfig.logoCrop) }
        });
    }
    applyHeLiveConfigToSite(heLiveConfig);
    const ok = await saveHeLiveConfig();
    if (typeof showHeAdminFeedback === "function") {
        showHeAdminFeedback(ok ? (isBN ? "↺ ডিফল্ট সেটিংস রিসেট হয়েছে!" : "↺ Reset to Default!") : (isBN ? "❌ সিঙ্ক ব্যর্থ হয়েছে" : "❌ Sync Failed"), ok);
    }
}

function renderHeActSwatchPillHtml(hex, isBN) {
    if (!hex) return "";
    const name = getHeColorDisplayName(hex, isBN);
    return `<span class="he-act-swatch-pill"><span class="he-act-swatch-box" style="background:${escHeHtml(hex)};box-shadow:0 0 8px ${heHexToRgba(hex, 0.55)};"></span><span>${escHeHtml(name)} (${escHeHtml(hex)})</span></span>`;
}

function renderHeActLogoFxBadgeHtml(entry, isBN) {
    if (!entry) return "";
    if (entry.logoFxDiff && entry.logoFxDiff.before && entry.logoFxDiff.after) {
        const b = entry.logoFxDiff.before;
        const a = entry.logoFxDiff.after;
        const bName = isBN ? b.templateNameBn : b.templateNameEn;
        const aName = isBN ? a.templateNameBn : a.templateNameEn;
        return `
            <div style="margin-top:7px;padding:7px 10px;border-radius:10px;background:rgba(255,255,255,0.06);border:1px solid ${escHeHtml(a.activeColor || "#ff69b4")};display:flex;flex-direction:column;gap:5px;font-size:11px;font-weight:700;">
                <div>✨ ${escHeHtml(bName)} → <span style="color:#22c55e;">${escHeHtml(aName)}</span> • ${a.lightEnabled ? (isBN ? "লাইট ON" : "Light ON") : (isBN ? "লাইট OFF" : "Light OFF")} (${a.density}%)</div>
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                    ${renderHeActSwatchPillHtml(b.activeColor, isBN)}
                    <span>→</span>
                    ${renderHeActSwatchPillHtml(a.activeColor, isBN)}
                </div>
            </div>
        `;
    }
    if (!entry.logoFxSnapshot) return "";
    const s = entry.logoFxSnapshot;
    const tplName = isBN ? (s.templateNameBn || s.templateNameEn) : (s.templateNameEn || s.templateId);
    const st = s.lightEnabled ? (isBN ? "লাইট ON" : "Light ON") : (isBN ? "লাইট OFF" : "Light OFF");
    return `
        <div style="margin-top:6px;display:inline-flex;align-items:center;gap:8px;padding:5px 10px;border-radius:10px;background:rgba(255,255,255,0.06);border:1px solid ${escHeHtml(s.activeColor || "#ff69b4")};box-shadow:0 0 12px ${heHexToRgba(s.activeColor || "#ff69b4", 0.32)};font-size:11px;font-weight:700;">
            ${renderHeActSwatchPillHtml(s.activeColor || "#ff69b4", isBN)}
            <span>✨ ${escHeHtml(tplName)} • ${escHeHtml(st)} (${escHeHtml(String(s.density || 80))}%)</span>
        </div>
    `;
}

function replayHeActMiniLogoStage(stageId, tplId) {
    const stage = document.getElementById(stageId);
    if (!stage) return;
    const big = stage.querySelector(".he-act-logo-mini-big");
    if (!big) return;
    const tpl = HE_LOGO_TEMPLATES.find(t => t.id === tplId) || HE_LOGO_TEMPLATES[0];
    const fromTf = tpl.from.replace(/\{DX\}/g, "-72").replace(/\{DY\}/g, "-42");
    big.style.transition = "none";
    big.style.transform = fromTf;
    big.style.opacity = "0.2";
    void big.offsetWidth;
    big.style.transition = `transform ${tpl.dur}ms ${tpl.ease}, opacity 0.35s ease`;
    big.style.transform = "translate3d(0,0,0) scale(1)";
    big.style.opacity = "1";
}

function renderHeActLogoMiniStageHtml(snap, logoImg, crop, stageId, labelText, isBN) {
    const col = snap.activeColor || "#ff69b4";
    const d = snap.lightEnabled ? ((snap.density || 80) / 100) : 0;
    const tplName = isBN ? (snap.templateNameBn || snap.templateNameEn) : (snap.templateNameEn || snap.templateId);
    const imgStyle = crop ? `object-position:${crop.x}% ${crop.y}%;transform-origin:${crop.x}% ${crop.y}%;transform:scale(${crop.zoom});` : "";
    const gradId = "grad_" + stageId;
    return `
        <div class="he-act-logo-mini-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;font-size:11px;font-weight:800;">
                <span>${escHeHtml(labelText)}</span>
                <button type="button" class="he-logo-toggle-btn" style="padding:2px 8px;font-size:10px;" onclick="replayHeActMiniLogoStage('${escHeHtml(stageId)}','${escHeHtml(snap.templateId)}')">▶ ${isBN ? "প্লে" : "Replay"}</button>
            </div>
            <div class="he-act-logo-mini-stage" id="${escHeHtml(stageId)}" onclick="replayHeActMiniLogoStage('${escHeHtml(stageId)}','${escHeHtml(snap.templateId)}')" style="border:1px solid ${heHexToRgba(col, 0.5)};">
                <svg viewBox="0 0 200 112" preserveAspectRatio="none" style="opacity:${snap.lightEnabled ? 1 : 0};">
                    <defs>
                        <linearGradient id="${escHeHtml(gradId)}" x1="22" y1="22" x2="100" y2="58" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stop-color="#ffffff" stop-opacity="${(0.88 * d).toFixed(2)}"/>
                            <stop offset="45%" stop-color="${escHeHtml(col)}" stop-opacity="${(0.58 * d).toFixed(2)}"/>
                            <stop offset="100%" stop-color="${escHeHtml(col)}" stop-opacity="0.06"/>
                        </linearGradient>
                    </defs>
                    <polygon points="34,10 124,34 124,82 76,82 10,34" fill="url(#${escHeHtml(gradId)})"/>
                </svg>
                <div class="he-act-logo-mini-orig"><img src="${escHeHtml(logoImg)}" style="${imgStyle}" alt="Logo"></div>
                <div class="he-act-logo-mini-big" style="box-shadow:0 0 ${Math.round(22 * d)}px ${heHexToRgba(col, 0.75 * d)};"><img src="${escHeHtml(logoImg)}" style="${imgStyle}" alt="Logo"></div>
            </div>
            <div style="margin-top:6px;font-size:11px;font-weight:700;">✨ ${escHeHtml(tplName)}</div>
            <div style="margin-top:4px;">${renderHeActSwatchPillHtml(col, isBN)}</div>
            <div style="margin-top:4px;font-size:10.5px;opacity:0.85;">${snap.lightEnabled ? (isBN ? "আলো ON" : "Light ON") : (isBN ? "আলো OFF" : "Light OFF")} (${snap.density}%) • ${snap.cycleEnabled ? (isBN ? `অটো সাইকেল ${snap.cycleSec}s` : `Cycle ${snap.cycleSec}s`) : (isBN ? "সাইকেল OFF" : "Cycle OFF")}</div>
        </div>
    `;
}

function renderHeActLogoDetailHtml(entry, isBN) {
    let html = "";
    const liveImg = document.querySelector(".header-wrapper:not(.he-modal-brand-header) .custom-logo-placeholder img");
    const fallbackImg = entry.previewImg || (typeof heLiveConfig !== "undefined" && heLiveConfig && heLiveConfig.logoUrl) || (liveImg ? liveImg.src : "") || "";

    if (entry.logoCropDiff) {
        const cd = entry.logoCropDiff;
        const bImg = cd.beforeImg || fallbackImg;
        const aImg = cd.afterImg || fallbackImg;
        const bc = cd.before || { zoom: 1.5, x: 50, y: 50 };
        const ac = cd.after || { zoom: 1.5, x: 50, y: 50 };
        html += `
            <div class="he-act-detail-row">
                <strong>${isBN ? "লোগো ক্রপ ও জুম প্রিভিউ (আগে → এখন):" : "Logo Crop & Zoom Preview (Before → Now):"}</strong>
                <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:8px;">
                    <div style="text-align:center;">
                        <div style="width:72px;height:72px;border-radius:12px;border:1.5px solid rgba(255,255,255,0.3);overflow:hidden;">
                            <img src="${escHeHtml(bImg)}" style="width:100%;height:100%;object-fit:cover;object-position:${bc.x}% ${bc.y}%;transform-origin:${bc.x}% ${bc.y}%;transform:scale(${bc.zoom});" alt="Before Crop">
                        </div>
                        <div style="font-size:10px;opacity:0.8;margin-top:4px;">${isBN ? "আগে" : "Before"}: ${bc.zoom}× (${bc.x}%, ${bc.y}%)</div>
                    </div>
                    <span style="font-weight:900;font-size:16px;">→</span>
                    <div style="text-align:center;">
                        <div style="width:72px;height:72px;border-radius:12px;border:2px solid #22c55e;overflow:hidden;">
                            <img src="${escHeHtml(aImg)}" style="width:100%;height:100%;object-fit:cover;object-position:${ac.x}% ${ac.y}%;transform-origin:${ac.x}% ${ac.y}%;transform:scale(${ac.zoom});" alt="After Crop">
                        </div>
                        <div style="font-size:10px;color:#22c55e;font-weight:700;margin-top:4px;">${isBN ? "এখন" : "Now"}: ${ac.zoom}× (${ac.x}%, ${ac.y}%)</div>
                    </div>
                </div>
            </div>
        `;
    }

    if (entry.logoFxDiff && entry.logoFxDiff.before && entry.logoFxDiff.after) {
        const d = entry.logoFxDiff;
        const imgUrl = d.logoImg || fallbackImg;
        const bId = "heActMiniB_" + entry.id;
        const aId = "heActMiniA_" + entry.id;
        html += `
            <div class="he-act-detail-row">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                    <strong>${isBN ? "অ্যানিমেশন ও আলোর তুলনা (আগে → এখন):" : "Animation & Light Preview (Before → Now):"}</strong>
                    <button type="button" class="he-logo-toggle-btn" style="padding:3px 10px;font-size:11px;" onclick="replayHeActMiniLogoStage('${escHeHtml(bId)}','${escHeHtml(d.before.templateId)}');replayHeActMiniLogoStage('${escHeHtml(aId)}','${escHeHtml(d.after.templateId)}')">▶ ${isBN ? "দুটো একসাথে দেখুন" : "Replay Both"}</button>
                </div>
                <div class="he-act-logo-compare-grid">
                    ${renderHeActLogoMiniStageHtml(d.before, imgUrl, d.logoCrop, bId, isBN ? "আগে (Before)" : "Before", isBN)}
                    ${renderHeActLogoMiniStageHtml(d.after, imgUrl, d.logoCrop, aId, isBN ? "এখন (Now)" : "Now", isBN)}
                </div>
            </div>
        `;
        const modeRows = ["honey", "dark", "light"].map(m => {
            const bm = d.before.modes[m], am = d.after.modes[m];
            const bChips = (bm.cycleColors || []).map(c => renderHeActSwatchPillHtml(c, isBN)).join(" ");
            const aChips = (am.cycleColors || []).map(c => renderHeActSwatchPillHtml(c, isBN)).join(" ");
            return `<div style="margin-top:6px;padding:6px 8px;border-radius:8px;background:rgba(255,255,255,0.04);">
                <div style="font-size:11px;font-weight:800;margin-bottom:4px;">${m.toUpperCase()}</div>
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">${renderHeActSwatchPillHtml(bm.color, isBN)} <span>→</span> ${renderHeActSwatchPillHtml(am.color, isBN)}</div>
                <div style="font-size:10px;opacity:0.8;margin-top:4px;">${isBN ? "সাইকেল রঙ" : "Cycle"}: ${bChips} → ${aChips}</div>
            </div>`;
        }).join("");
        html += `<div class="he-act-detail-row"><strong>${isBN ? "সব মোডের রঙ ও সাইকেল তালিকা:" : "All Mode Colors & Cycle Lists:"}</strong>${modeRows}</div>`;

        const bSong = d.before.song || {};
        const aSong = d.after.song || {};
        if (bSong.ytId || aSong.ytId) {
            const playId = "heActSongPv_" + escHeHtml(entry.id);
            const activeYt = aSong.ytId || bSong.ytId;
            const activeSt = aSong.ytId ? (aSong.start || 0) : (bSong.start || 0);
            html += `
                <div class="he-act-detail-row">
                    <strong>${isBN ? "লোগো গান (আগে → এখন):" : "Spotlight Song (Before → Now):"}</strong>
                    <div style="font-size:11.5px;margin-top:4px;">
                        ${bSong.ytId ? `${escHeHtml(bSong.ytId)} (${bSong.start || 0}s - ${bSong.end || "Full"}s)` : (isBN ? "গান ছিল না" : "No Song")} → 
                        <strong style="color:#22c55e;">${aSong.ytId ? `${escHeHtml(aSong.ytId)} (${aSong.start || 0}s - ${aSong.end || "Full"}s)` : (isBN ? "গান মুছে ফেলা হয়েছে" : "Removed")}</strong>
                    </div>
                    ${activeYt ? `<button type="button" class="he-btn-primary" style="padding:4px 12px;font-size:11px;margin-top:6px;" onclick="var el=document.getElementById('${playId}');if(el){el.innerHTML='<iframe width=\\'100%\\' height=\\'150\\' style=\\'border:none;border-radius:10px;margin-top:6px;\\' src=\\'https://www.youtube.com/embed/${encodeURIComponent(activeYt)}?start=${activeSt}&autoplay=1\\' allow=\\'autoplay\\'></iframe>';el.style.display='block';}">▶ ${isBN ? "গানটি শুনে দেখুন" : "Preview Song"}</button><div id="${playId}" style="display:none;"></div>` : ""}
                </div>
            `;
        }
    }
    return html;
}

function applyHeLogoAdminLanguageUI() {
    const setTxt = (id, en, bn) => {
        const el = document.getElementById(id);
        if (el) el.textContent = (typeof currentLang !== "undefined" && currentLang === "BN") ? bn : en;
    };
    const setTip = (id, en, bn) => {
        const el = document.getElementById(id);
        if (el) el.title = (typeof currentLang !== "undefined" && currentLang === "BN") ? bn : en;
    };
    setTxt("heTabLogo", "✨ Logo", "✨ লোগো");
    setTip("heTabLogo", "Website Logo, Spotlight Light & 55 Animations", "ওয়েবসাইট লোগো, আলোর রশ্মি ও ৫৫টি অ্যানিমেশন");
    setTxt("admLblLogoCropTitle", "Logo Position & Zoom (Drag to Reposition)", "লোগোর অবস্থান ও জুম (টেনে সেট করুন)");
    setTxt("admTxtResetLogoCrop", "Reset Crop", "ক্রপ রিসেট");
    setTxt("admLblLogoZoom", "Zoom", "জুম");
    setTxt("admBtnSaveLogo", "Update Website Logo & Crop", "লোগো ও ক্রপ আপডেট করুন");
    setTxt("admTitleLogoFx", "2. Logo Light, Colors & 55 Animations", "২. লোগোর আলো, রঙ ও ৫৫টি অ্যানিমেশন");
    setTxt("admLogoFxBtnText", "Light & FX", "লাইট ও FX");
    setTxt("admLblLogoPv", "👁️ Live Interactive Preview (Tap Logo or Replay)", "👁️ লাইভ প্রিভিউ (ট্যাপ করে অ্যানিমেশন দেখুন)");
    setTxt("admTxtReplayLogoPv", "Test Animation", "অ্যানিমেশন দেখুন");
    setTxt("admLblLogoLightOn", "Spotlight Light Effect ON", "লোগো আলোর ইফেক্ট চালু (ON)");
    setTxt("admLblLogoDensity", "Light Density / Intensity", "আলোর ঘনত্ব (Density)");
    setTxt("admLblLogoModeSelect", "Mode-Wise Light Color Settings", "মোড অনুযায়ী আলোর রঙ");
    setTxt("heLogoModeBtnHoney", "Default", "ডিফল্ট");
    setTxt("heLogoModeBtnDark", "🌙 Dark Mode", "🌙 ডার্ক মোড");
    setTxt("heLogoModeBtnLight", "☀️ Light Mode", "☀️ লাইট মোড");
    setTxt("admLblLogoModeColor", "Main Light Color (Selected Mode)", "মূল আলোর রঙ (নির্বাচিত মোড)");
    setTxt("admLblLogoCycleOn", "Auto Color Cycling ON", "অটো রঙ পরিবর্তন চালু (ON)");
    setTxt("admLblLogoCycleSec", "Interval (sec):", "সময় (সেকেন্ড):");
    setTxt("admLblLogoCycleList", "Cycle Colors List (Selected Mode)", "পর্যায়ক্রমিক রঙের লিস্ট");
    setTxt("admTxtAddCycleColor", "Add Color", "রঙ যোগ করুন");
    setTxt("admLblLogoTplList", "55 Animation Templates (Click to Preview)", "৫৫টি অ্যানিমেশন টেমপ্লেট (চাপলেই প্রিভিউ হবে)");
    setTxt("admLblLogoSongTitle", "🎵 Spotlight Song on Logo Click (Optional)", "🎵 লোগোতে ক্লিক করলে গান (ঐচ্ছিক)");
    setTxt("admTxtClearLogoSong", "Remove Song", "গান মুছুন");
    setTip("admBtnClearLogoSong", "Remove spotlight song (optional)", "স্পটলাইট গান মুছে ফেলুন (ঐচ্ছিক)");
    setTxt("heLogoSongSrcYtBtn", "▶️ YouTube", "▶️ ইউটিউব");
    setTip("heLogoSongSrcYtBtn", "Use YouTube song link or ID", "ইউটিউব গানের লিংক বা আইডি ব্যবহার করুন");
    setTxt("heLogoSongSrcFbBtn", "📘 Facebook", "📘 ফেসবুক");
    setTip("heLogoSongSrcFbBtn", "Use Facebook embed code", "ফেসবুক এম্বেড কোড ব্যবহার করুন");
    setTxt("admLblLogoSongUrl", "YouTube Song Link or ID (Optional)", "ইউটিউব গানের লিংক বা আইডি (ঐচ্ছিক)");
    setTip("heLogoSongUrl", "Optional YouTube song to play invisibly when logo is clicked", "লোগোতে ক্লিক করলে অদৃশ্যভাবে ইউটিউব গান বাজবে");
    setTxt("admLblLogoSongFb", "Facebook Song Embed Code (<iframe ...>)", "ফেসবুক গানের এম্বেড কোড (<iframe ...>)");
    setTip("heLogoSongFbEmbed", "Optional Facebook video/song embed code to play invisibly when logo is clicked", "লোগোতে ক্লিক করলে অদৃশ্যভাবে ফেসবুক গান বাজবে");
    setTxt("admLblLogoSongStart", "Start (Sec)", "শুরু (সেকেন্ড)");
    setTip("heLogoSongStart", "Start time in seconds", "কত সেকেন্ড থেকে শুরু হবে");
    setTxt("admLblLogoSongEnd", "End (Sec, 0 = Full)", "শেষ (সেকেন্ড, ০ = পুরো)");
    setTip("heLogoSongEnd", "End time in seconds (0 plays full song)", "কত সেকেন্ডে শেষ হবে (০ দিলে পুরো গান বাজবে)");
    setTxt("admBtnSaveLogoFx", "Save Logo Effects", "লোগো ইফেক্ট সেভ করুন");
    setTxt("admTxtResetLogoFx", "Reset Default", "ডিফল্ট রিসেট");
    if (document.getElementById("hePaneLogo")?.classList.contains("active")) {
        renderHeLogoAdminPanel();
    }
}

(function hookHeLogoSectionIntegrations() {
    if (typeof window.switchHeAdminTab === "function" && !window._heLogoTabHooked) {
        window._heLogoTabHooked = true;
        const origSwitch = window.switchHeAdminTab;
        window.switchHeAdminTab = function(tabName, btnEl) {
            const res = origSwitch.apply(this, arguments);
            if (tabName === "logo") {
                heLogoDraftFx = normalizeHeLogoSpotlightConfig((typeof heLiveConfig !== "undefined" && heLiveConfig) ? heLiveConfig.logoSpotlight : {});
                heLogoDraftCrop = normalizeHeLogoCrop((typeof heLiveConfig !== "undefined" && heLiveConfig) ? heLiveConfig.logoCrop : {});
                renderHeLogoAdminPanel();
                applyHeLogoAdminLanguageUI();
                replayHeLogoAdminPreview(true);
            } else {
                stopHeLogoAdminPreviewTimer();
            }
            return res;
        };
    }
    if (typeof window.applyHeNewTabsLangUI === "function" && !window._heLogoLangHooked) {
        window._heLogoLangHooked = true;
        const origLang = window.applyHeNewTabsLangUI;
        window.applyHeNewTabsLangUI = function() {
            const res = origLang.apply(this, arguments);
            applyHeLogoAdminLanguageUI();
            return res;
        };
    }
    if (typeof window.applyHeLiveConfigToSite === "function" && !window._heLogoCfgHooked) {
        window._heLogoCfgHooked = true;
        const origApply = window.applyHeLiveConfigToSite;
        window.applyHeLiveConfigToSite = function(cfg) {
            const res = origApply.apply(this, arguments);
            if (cfg && cfg.logoSpotlight) {
                heLogoDraftFx = normalizeHeLogoSpotlightConfig(cfg.logoSpotlight);
                if (document.getElementById("hePaneLogo")?.classList.contains("active")) {
                    renderHeLogoAdminPanel();
                    replayHeLogoAdminPreview(false);
                }
            }
            return res;
        };
    }
})();

let heLogoSpotlightBusy = false;
let heLogoSpotlightTimer = null;
let heLogoCycleTimer = null;
let heLogoCycleIdx = 0;
let heLogoSpotlightOrigin = { dx: 0, dy: 0 };
let heLogoPrevOverflow = null;

function preventHeLogoBgScroll(e) {
    const overlay = document.getElementById("heLogoSpotlightOverlay");
    if (overlay && overlay.classList.contains("active")) {
        e.preventDefault();
    }
}

function lockHeLogoScroll() {
    if (!heLogoPrevOverflow) {
        heLogoPrevOverflow = {
            html: document.documentElement.style.overflow,
            body: document.body.style.overflow
        };
    }
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    window.addEventListener("wheel", preventHeLogoBgScroll, { passive: false });
    window.addEventListener("touchmove", preventHeLogoBgScroll, { passive: false });
}

function unlockHeLogoScroll() {
    window.removeEventListener("wheel", preventHeLogoBgScroll);
    window.removeEventListener("touchmove", preventHeLogoBgScroll);
    if (heLogoPrevOverflow) {
        document.documentElement.style.overflow = heLogoPrevOverflow.html;
        document.body.style.overflow = heLogoPrevOverflow.body;
        heLogoPrevOverflow = null;
    } else {
        document.documentElement.style.overflow = "";
        document.body.style.overflow = "";
    }
}

function applyHeSpotlightBeamColors(hex, fx) {
    const overlay = document.getElementById("heLogoSpotlightOverlay");
    const aura = document.getElementById("heLogoSpotlightOriginAura");
    const card = document.getElementById("heLogoSpotlightCard");
    const beamSvg = document.getElementById("heLogoBeamSvg");
    const cStop0 = document.getElementById("heLogoBeamCoreStop0");
    const cStop1 = document.getElementById("heLogoBeamCoreStop1");
    const cStop2 = document.getElementById("heLogoBeamCoreStop2");
    const oStop0 = document.getElementById("heLogoBeamOuterStop0");
    const oStop1 = document.getElementById("heLogoBeamOuterStop1");
    const oStop2 = document.getElementById("heLogoBeamOuterStop2");

    const d = fx.lightEnabled ? (fx.density / 100) : 0;
    if (beamSvg) beamSvg.style.display = fx.lightEnabled ? "block" : "none";
    if (aura) {
        aura.style.display = fx.lightEnabled ? "block" : "none";
        aura.style.background = `radial-gradient(circle, rgba(255,255,255,${(0.85 * d).toFixed(2)}) 0%, ${heHexToRgba(hex, 0.5 * d)} 30%, ${heHexToRgba(hex, 0.16 * d)} 58%, ${heHexToRgba(hex, 0)} 78%)`;
    }
    if (cStop0) cStop0.setAttribute("stop-opacity", (0.9 * d).toFixed(2));
    if (cStop1) { cStop1.setAttribute("stop-color", hex); cStop1.setAttribute("stop-opacity", (0.58 * d).toFixed(2)); }
    if (cStop2) { cStop2.setAttribute("stop-color", hex); cStop2.setAttribute("stop-opacity", (0.14 * d).toFixed(2)); }
    if (oStop0) { oStop0.setAttribute("stop-color", hex); oStop0.setAttribute("stop-opacity", (0.45 * d).toFixed(2)); }
    if (oStop1) { oStop1.setAttribute("stop-color", hex); oStop1.setAttribute("stop-opacity", (0.28 * d).toFixed(2)); }
    if (oStop2) { oStop2.setAttribute("stop-color", hex); oStop2.setAttribute("stop-opacity", (0.04 * d).toFixed(2)); }
    if (overlay) overlay.style.setProperty("--he-spot-glow", heHexToRgba(hex, 0.85 * d));
    if (card) {
        card.style.boxShadow = fx.lightEnabled
            ? `0 24px 65px rgba(0,0,0,0.6), 0 0 ${Math.round(52 * d)}px ${heHexToRgba(hex, 0.72 * d)}, 0 0 ${Math.round(92 * d)}px ${heHexToRgba(hex, 0.35 * d)}`
            : "0 24px 65px rgba(0,0,0,0.6)";
    }
}

function initHeLogoSpotlight() {
    const logos = document.querySelectorAll(".header-wrapper:not(.he-modal-brand-header) .custom-logo-placeholder");
    logos.forEach((logoEl) => {
        if (logoEl.dataset.heSpotlightBound === "1") return;
        logoEl.dataset.heSpotlightBound = "1";
        logoEl.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            openHeLogoSpotlight(logoEl);
        });
    });
    const overlay = document.getElementById("heLogoSpotlightOverlay");
    if (overlay && overlay.dataset.heSpotlightBound !== "1") {
        overlay.dataset.heSpotlightBound = "1";
        overlay.addEventListener("click", () => closeHeLogoSpotlight());
    }
    applyHeLogoAdminLanguageUI();
}

function openHeLogoSpotlight(logoEl) {
    const overlay = document.getElementById("heLogoSpotlightOverlay");
    const aura = document.getElementById("heLogoSpotlightOriginAura");
    const beamSvg = document.getElementById("heLogoBeamSvg");
    const beamGradCore = document.getElementById("heLogoBeamGradCore");
    const beamGradOuter = document.getElementById("heLogoBeamGradOuter");
    const beamCore = document.getElementById("heLogoBeamCore");
    const beamOuter = document.getElementById("heLogoBeamOuter");
    const originCard = document.getElementById("heLogoSpotlightOriginCard");
    const originImg = document.getElementById("heLogoSpotlightOriginImg");
    const card = document.getElementById("heLogoSpotlightCard");
    const cardImg = document.getElementById("heLogoSpotlightImg");
    if (!overlay || !aura || !beamSvg || !beamCore || !beamOuter || !originCard || !originImg || !card || !cardImg || heLogoSpotlightBusy) return;

    const srcImg = logoEl.querySelector("img");
    if (!srcImg || !srcImg.src) return;

    if (heLogoSpotlightTimer) { clearTimeout(heLogoSpotlightTimer); heLogoSpotlightTimer = null; }
    if (heLogoCycleTimer) { clearInterval(heLogoCycleTimer); heLogoCycleTimer = null; }

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const rect = logoEl.getBoundingClientRect();
    const originX = rect.left + rect.width / 2;
    const originY = rect.top + rect.height / 2;
    const centerX = vw / 2;
    const centerY = vh / 2;
    const dx = originX - centerX;
    const dy = originY - centerY;

    const safeMaxScale = Math.min(3, (Math.min(vw, vh) * 0.72) / rect.width);
    const targetScale = Math.max(1.5, safeMaxScale);
    const bigW = rect.width * targetScale;
    const bigH = rect.height * targetScale;
    const bigLeft = centerX - bigW / 2;
    const bigRight = centerX + bigW / 2;
    const bigTop = centerY - bigH / 2;
    const bigBottom = centerY + bigH / 2;

    // Exact corner-to-corner beam polygon (Small top-right -> Big top-right -> Big bottom-right -> Big bottom-left -> Small bottom-left)
    const pts = `${rect.right.toFixed(1)},${rect.top.toFixed(1)} ${bigRight.toFixed(1)},${bigTop.toFixed(1)} ${bigRight.toFixed(1)},${bigBottom.toFixed(1)} ${bigLeft.toFixed(1)},${bigBottom.toFixed(1)} ${rect.left.toFixed(1)},${rect.bottom.toFixed(1)}`;
    beamSvg.setAttribute("viewBox", `0 0 ${vw} ${vh}`);
    beamSvg.style.transformOrigin = `${originX}px ${originY}px`;
    beamCore.setAttribute("points", pts);
    beamOuter.setAttribute("points", pts);

    [beamGradCore, beamGradOuter].forEach(g => {
        if (!g) return;
        g.setAttribute("x1", originX.toFixed(1));
        g.setAttribute("y1", originY.toFixed(1));
        g.setAttribute("x2", centerX.toFixed(1));
        g.setAttribute("y2", centerY.toFixed(1));
    });

    const fx = normalizeHeLogoSpotlightConfig((typeof heLiveConfig !== "undefined" && heLiveConfig) ? heLiveConfig.logoSpotlight : {});
    const modeCfg = fx.modes[getActiveHeThemeModeKey()];
    const tpl = HE_LOGO_TEMPLATES.find(t => t.id === fx.templateId) || HE_LOGO_TEMPLATES[0];

    heLogoSpotlightOrigin = { dx, dy };
    const computedSrcStyle = window.getComputedStyle(srcImg);
    const imgScale = (computedSrcStyle.transform && computedSrcStyle.transform !== "none") ? computedSrcStyle.transform : "scale(1.5)";
    const imgPos = srcImg.style.objectPosition || computedSrcStyle.objectPosition || "50% 50%";
    const imgOrigin = srcImg.style.transformOrigin || computedSrcStyle.transformOrigin || "50% 50%";
    const logoRadius = window.getComputedStyle(logoEl).borderRadius || "12px";

    originImg.src = srcImg.src;
    originImg.style.objectPosition = imgPos;
    originImg.style.transformOrigin = imgOrigin;
    originImg.style.transform = imgScale;
    originCard.style.left = rect.left + "px";
    originCard.style.top = rect.top + "px";
    originCard.style.width = rect.width + "px";
    originCard.style.height = rect.height + "px";
    originCard.style.borderRadius = logoRadius;
    originCard.style.opacity = "1";

    aura.style.left = originX + "px";
    aura.style.top = originY + "px";

    cardImg.src = srcImg.src;
    cardImg.style.objectPosition = imgPos;
    cardImg.style.transformOrigin = imgOrigin;
    cardImg.style.transform = imgScale;
    card.style.width = rect.width + "px";
    card.style.height = rect.height + "px";
    card.style.marginLeft = (-rect.width / 2) + "px";
    card.style.marginTop = (-rect.height / 2) + "px";
    card.style.borderRadius = logoRadius;

    overlay.classList.remove("visible", "he-spot-loop-float", "he-spot-loop-pulse");
    if (tpl.loop) overlay.classList.add(tpl.loop);

    heLogoCycleIdx = 0;
    applyHeSpotlightBeamColors(modeCfg.color, fx);
    if (fx.lightEnabled && fx.cycleEnabled && modeCfg.cycleColors.length > 1) {
        heLogoCycleTimer = setInterval(() => {
            heLogoCycleIdx = (heLogoCycleIdx + 1) % modeCfg.cycleColors.length;
            applyHeSpotlightBeamColors(modeCfg.cycleColors[heLogoCycleIdx], fx);
        }, Math.max(500, fx.cycleSec * 1000));
    }

    const fromTf = tpl.from.replace(/\{DX\}/g, dx.toFixed(1)).replace(/\{DY\}/g, dy.toFixed(1));
    card.style.transition = "none";
    beamSvg.style.transition = "none";
    card.style.transform = fromTf;
    card.style.opacity = "0.9";
    beamSvg.style.transform = "scale(0.18)";
    beamSvg.style.opacity = "0";

    lockHeLogoScroll();
    overlay.classList.add("active");
    void overlay.offsetWidth;

    card.style.transition = `transform ${tpl.dur}ms ${tpl.ease}, opacity 0.42s ease, box-shadow 0.65s ease`;
    beamSvg.style.transition = "";
    if (typeof hePauseOtherPlayersFor === "function") hePauseOtherPlayersFor("logoSpotlight", true);

    if (typeof pushHeHistoryLayer === "function") pushHeHistoryLayer();
    if (typeof startHeLogoSpotlightSong === "function") startHeLogoSpotlightSong(fx);
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            overlay.classList.add("visible");
            card.style.transform = `translate3d(0px, 0px, 0) scale(${targetScale})`;
            card.style.opacity = "1";
            beamSvg.style.transform = "scale(1)";
            beamSvg.style.opacity = "1";
        });
    });
}

let heLogoYtPlayer = null;
let heLogoYtPoll = null;
let heLogoFbPoll = null;
let heLogoFbController = null;
let heLogoFbEventBound = false;
let heLogoFbTargetRange = { start: 0, end: 0 };

function ensureHeLogoFbBinding() {
    if (heLogoFbEventBound) return;
    if (window.FB && window.FB.Event) {
        heLogoFbEventBound = true;
        window.FB.Event.subscribe("xfbml.ready", function(msg) {
            if (msg && msg.type === "video" && msg.id === "heLogoFbAudioPlayer") {
                heLogoFbController = msg.instance;
                const sSec = heLogoFbTargetRange.start || 0;
                const eSec = heLogoFbTargetRange.end || 0;
                if (typeof heBindFbAutoplayWithSound === "function") {
                    heBindFbAutoplayWithSound(msg.instance, sSec, () => heLogoFbController === msg.instance);
                } else {
                    if (sSec > 0) { try { msg.instance.seek(sSec); } catch (e) {} }
                    try { msg.instance.play(); msg.instance.unmute(); msg.instance.setVolume(1); } catch (e) {}
                }
                try {
                    msg.instance.subscribe("finishedPlaying", function() {
                        if (heLogoFbController !== msg.instance) return;
                        try { msg.instance.seek(sSec); msg.instance.play(); } catch (e) {}
                    });
                } catch (e) {}
                if (heLogoFbPoll) clearInterval(heLogoFbPoll);
                if (eSec > sSec) {
                    heLogoFbPoll = setInterval(() => {
                        if (heLogoFbController !== msg.instance) return;
                        try {
                            const pos = msg.instance.getCurrentPosition();
                            if (typeof pos === "number" && pos >= eSec) {
                                msg.instance.seek(sSec);
                                msg.instance.play();
                            }
                        } catch (e) {}
                    }, 350);
                }
            }
        });
    }
}

function startHeLogoSpotlightSong(fx) {
    stopHeLogoSpotlightSong();
    const song = fx && fx.song;
    if (!song) return;
    const srcType = (song.source === "fb") ? "fb" : "yt";
    const startSec = Math.max(0, parseInt(song.start, 10) || 0);
    const endSec = Math.max(0, parseInt(song.end, 10) || 0);

    if (srcType === "fb") {
        if (!song.fbEmbed) return;
        const videoHref = (typeof extractFbVideoHref === "function") ? extractFbVideoHref(song.fbEmbed) : "";
        if (!videoHref) return;
        const wave = document.getElementById("heLogoSoundWave");
        if (wave) wave.classList.add("active");
        const fbHost = document.getElementById("heLogoFbPlayerHost");
        if (!fbHost) return;
        heLogoFbTargetRange = { start: startSec, end: endSec };
        if (window.FB && window.FB.XFBML) {
            ensureHeLogoFbBinding();
            fbHost.innerHTML = `<div class="fb-video" id="heLogoFbAudioPlayer" data-href="${videoHref}" data-width="320" data-autoplay="true" data-allowfullscreen="false" data-show-text="false" data-lazy="false"></div>`;
            try {
                window.FB.XFBML.parse(fbHost);
            } catch (e) {
                fbHost.innerHTML = (typeof prepareFacebookEmbedHtml === "function") ? prepareFacebookEmbedHtml(song.fbEmbed) : "";
            }
        } else {
            fbHost.innerHTML = (typeof prepareFacebookEmbedHtml === "function") ? prepareFacebookEmbedHtml(song.fbEmbed) : "";
        }
        return;
    }

    if (!song.ytId) return;
    const wave = document.getElementById("heLogoSoundWave");
    if (wave) wave.classList.add("active");
    const host = document.getElementById("heLogoYtPlayerHost");
    if (!host) return;

    const playViaApi = () => {
        if (heLogoYtPlayer && typeof heLogoYtPlayer.loadVideoById === "function") {
            try {
                heLogoYtPlayer.loadVideoById({ videoId: song.ytId, startSeconds: startSec });
                heLogoYtPlayer.playVideo();
            } catch (e) {}
        } else if (window.YT && window.YT.Player && location.protocol !== "file:") {
            host.innerHTML = '<div id="heLogoYtInner"></div>';
            heLogoYtPlayer = new window.YT.Player("heLogoYtInner", {
                height: "1",
                width: "1",
                videoId: song.ytId,
                playerVars: { autoplay: 1, controls: 0, start: startSec, playsinline: 1, rel: 0 },
                events: {
                    onReady: (ev) => { try { ev.target.setVolume(100); ev.target.playVideo(); } catch (e) {} },
                    onStateChange: (ev) => {
                        if (ev.data === window.YT.PlayerState.ENDED) {
                            try { ev.target.seekTo(startSec, true); ev.target.playVideo(); } catch (e) {}
                        }
                    }
                }
            });
        } else {
            host.innerHTML = `<iframe width="1" height="1" src="https://www.youtube.com/embed/${encodeURIComponent(song.ytId)}?autoplay=1&start=${startSec}&loop=1&playlist=${encodeURIComponent(song.ytId)}" allow="autoplay"></iframe>`;
        }
        if (endSec > startSec) {
            heLogoYtPoll = setInterval(() => {
                if (heLogoYtPlayer && typeof heLogoYtPlayer.getCurrentTime === "function") {
                    try {
                        if (heLogoYtPlayer.getCurrentTime() >= endSec) {
                            heLogoYtPlayer.seekTo(startSec, true);
                        }
                    } catch (e) {}
                }
            }, 350);
        }
    };
    playViaApi();
}

function stopHeLogoSpotlightSong() {
    if (heLogoYtPoll) { clearInterval(heLogoYtPoll); heLogoYtPoll = null; }
    if (heLogoFbPoll) { clearInterval(heLogoFbPoll); heLogoFbPoll = null; }
    const wave = document.getElementById("heLogoSoundWave");
    if (wave) wave.classList.remove("active");
    if (heLogoYtPlayer && typeof heLogoYtPlayer.stopVideo === "function") {
        try { heLogoYtPlayer.stopVideo(); } catch (e) {}
    } else {
        const host = document.getElementById("heLogoYtPlayerHost");
        if (host) host.innerHTML = "";
    }
    if (heLogoFbController) {
        try { heLogoFbController.pause(); } catch (e) {}
        heLogoFbController = null;
    }
    const fbHost = document.getElementById("heLogoFbPlayerHost");
    if (fbHost) fbHost.innerHTML = "";
}
function closeHeLogoSpotlight() {
    const overlay = document.getElementById("heLogoSpotlightOverlay");
    const beamSvg = document.getElementById("heLogoBeamSvg");
    const originCard = document.getElementById("heLogoSpotlightOriginCard");
    const card = document.getElementById("heLogoSpotlightCard");
    if (!overlay || !overlay.classList.contains("active") || heLogoSpotlightBusy) return;

    heLogoSpotlightBusy = true;
    if (heLogoCycleTimer) { clearInterval(heLogoCycleTimer); heLogoCycleTimer = null; }
    stopHeLogoSpotlightSong();
    
    const { dx, dy } = heLogoSpotlightOrigin;
    overlay.classList.remove("visible", "he-spot-loop-float", "he-spot-loop-pulse");
    if (card) {
        card.style.transition = "transform 0.56s cubic-bezier(0.22,1,0.36,1), opacity 0.42s ease";
        card.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(1)`;
        card.style.opacity = "0";
    }
    if (beamSvg) {
        beamSvg.style.transform = "scale(0.18)";
        beamSvg.style.opacity = "0";
    }
    if (originCard) originCard.style.opacity = "0";
heLogoSpotlightTimer = setTimeout(() => {
        overlay.classList.remove("active");
        unlockHeLogoScroll();
        heLogoSpotlightBusy = false;
        heLogoSpotlightTimer = null;
        if (typeof popHeHistoryIfManual === "function") popHeHistoryIfManual();
        if (typeof heResumeInterruptedPopup === "function") heResumeInterruptedPopup("logoSpotlight");
    }, 600);
}
