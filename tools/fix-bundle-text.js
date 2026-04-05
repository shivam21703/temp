const fs = require('fs');

const path = 'F:\\Softwares\\New project1\\dist\\assets\\index-DN1g4RZa.js';
let source = fs.readFileSync(path, 'utf8');

function replace(pattern, value) {
  source = source.replace(pattern, value);
}

function replaceBlock(startMarker, endMarker, replacement) {
  const start = source.indexOf(startMarker);
  const end = source.indexOf(endMarker, start + startMarker.length);
  if (start === -1 || end === -1) {
    throw new Error(`Could not find block: ${startMarker} -> ${endMarker}`);
  }
  source = source.slice(0, start) + replacement + source.slice(end);
}

replaceBlock(
  'function PatrioticTicker() {',
  'function AboutSection() {',
  `function PatrioticTicker() {
  const quotes = [
    "Jai Hind",
    "Satyameva Jayate",
    "Vande Mataram",
    "Vasudhaiva Kutumbakam",
    "Jai Bharat",
    "Bharat Mata Ki Jai",
    "Viksit Bharat 2047"
  ];
  const text = quotes.join("   *   ");
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "overflow-hidden bg-navy-dark py-3 border-y border-saffron/30",
      style: { backgroundColor: "oklch(0.15 0.06 258)" },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "animate-marquee whitespace-nowrap flex gap-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-saffron font-semibold text-sm tracking-widest", children: [
        text,
        "   *   ",
        text
      ] }) })
    }
  );
}
function AboutSection() {
`
);

replace(
  /function HeroSection\(\) \{[\s\S]*?\nconst SPOKE_ANGLES =/s,
  `function HeroSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "home", className: "relative min-h-screen overflow-hidden section-reveal", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0", style: { backgroundImage: "url('/assets/generated/hero-viksit-bharat-new.dim_1920x800.jpg')", backgroundSize: "cover", backgroundPosition: "center" } }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0", style: { background: "linear-gradient(to right, rgba(15,25,60,0.88) 0%, rgba(15,25,60,0.75) 50%, rgba(15,25,60,0.45) 100%)" } }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute right-8 top-1/2 -translate-y-1/2 opacity-10 pointer-events-none", style: { width: 480, height: 480 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(AshokaSvg, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute left-0 top-0 bottom-0 w-1.5 flex flex-col", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 bg-saffron" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 bg-white" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 bg-india-green" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative container mx-auto px-6 lg:px-16 pt-32 pb-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-6 bg-saffron/20 text-saffron border-saffron/30 text-xs font-semibold tracking-widest", children: "VIKSIT BHARAT MISSION 2047" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-bold text-white text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight mb-6 uppercase tracking-tight", children: [
        "Forging India's",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-saffron block", children: "Ascension:" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/90 text-3xl md:text-4xl lg:text-5xl font-semibold", children: "A Developed Nation by 2047" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 text-lg md:text-xl font-body mb-10 leading-relaxed max-w-xl", children: "Apex Advisory and Implementation Agency for Viksit Bharat Mission - Aligned with African Union Agenda 2063 and UN SDG 2030" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { "data-ocid": "hero.primary_button", size: "lg", className: "bg-saffron text-navy-dark hover:bg-saffron/90 font-bold px-8 text-base", onClick: () => { var _a3; return (_a3 = document.querySelector("#about")) == null ? void 0 : _a3.scrollIntoView({ behavior: "smooth" }); }, children: ["OUR VISION 2047 ", /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-2", size: 18 })] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { "data-ocid": "hero.secondary_button", size: "lg", className: "border-2 border-white text-white bg-white/15 hover:bg-white/30 font-bold px-8 text-base backdrop-blur-sm", onClick: () => { var _a3; return (_a3 = document.querySelector("#programs")) == null ? void 0 : _a3.scrollIntoView({ behavior: "smooth" }); }, children: "EXPLORE MISSION" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 italic text-sm tracking-[0.15em] font-light", children: "Sarve Bhavantu Sukhinah - May All Be Happy - Bharata Vishvaguru Bane" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-16 grid grid-cols-3 gap-6 max-w-lg", children: [
        { val: "2047", label: "Target Year" },
        { val: "SDG 17", label: "UN Goals" },
        { val: "AU 2063", label: "Africa Alliance" }
      ].map((s2) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-saffron font-display font-bold text-2xl", children: s2.val }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-white/60 text-xs mt-1", children: s2.label })
      ] }, s2.val)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 left-0 right-0 h-1.5 tricolor-bar" })
  ] });
}
const SPOKE_ANGLES =`
);

replace(
  /function AboutSection\(\) \{[\s\S]*?\nconst PILLARS = \[/s,
  `function AboutSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "about", className: "py-24 bg-white tricolor-border-top", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-6 lg:px-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-16 items-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "section-reveal", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-0.5 bg-saffron" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-saffron font-semibold text-sm tracking-widest uppercase", children: "About VBDF 2047" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-navy text-3xl md:text-4xl mb-6 leading-tight", children: "Shaping India's Future as a Viksit Bharat" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed mb-4", children: "The Viksit Bharat Development Forum 2047 (VBDF 2047) serves as India's premier Apex Advisory and Implementation Agency, spearheading the realization of the Honorable Prime Minister's visionary mandate to transform India into a fully developed nation by 2047 - the centenary of India's independence." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground leading-relaxed mb-4", children: [
        "Under the distinguished leadership of",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-navy", children: "Prof. Ripu Ranjan Sinha" }),
        ", VBDF 2047 bridges policy vision with ground-level implementation, fostering innovation, sustainability, cultural renaissance, economic transformation, and social empowerment across all 28 states and 8 union territories."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed mb-8", children: "Our mandate aligns seamlessly with the African Union's Agenda 2063 and the United Nations Sustainable Development Goals 2030, creating a multilateral framework for South-South cooperation, technology transfer, and inclusive growth." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-4", children: [
        { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Target, { size: 20 }), label: "Policy Advocacy" },
        { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Leaf, { size: 20 }), label: "Sustainable Dev." },
        { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { size: 20 }), label: "Global Alliances" },
        { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { size: 20 }), label: "Knowledge Hub" }
      ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-3 p-3 rounded-lg bg-secondary",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-saffron", children: item.icon }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-navy font-semibold text-sm", children: item.label })
          ]
        },
        item.label
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "section-reveal relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative rounded-2xl overflow-hidden shadow-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "/assets/generated/hero-viksit-bharat-new.dim_1920x800.jpg", alt: "India Development", className: "w-full h-80 object-cover" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-6 left-6 right-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-white/95 rounded-xl p-4 shadow-lg", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 bg-saffron rounded-full flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 18, className: "text-white" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-bold text-navy text-sm", children: "Viksit Bharat 2047" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Apex Advisory & Implementation" })
          ] })
        ] }) }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -bottom-4 -right-4 w-32 h-32 bg-saffron/10 rounded-full -z-10" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-4 -left-4 w-20 h-20 bg-india-green/10 rounded-full -z-10" })
    ] })
  ] }) }) });
}
const PILLARS = [
`
);

replace(
  /function PMVisionSection\(\) \{[\s\S]*?\nconst SPOKE_ANGLES = Array\.from/s,
  `function PMVisionSection() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative py-20 overflow-hidden section-reveal bg-gradient-to-br from-navy-dark via-[oklch(0.15_0.08_258)] to-navy", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none select-none", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-[500px] h-[500px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AshokaSvg, {}) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 left-0 right-0 h-[3px] tricolor-bar" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-6 relative z-10 max-w-4xl text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-saffron/70 font-semibold text-xs tracking-[0.3em] uppercase mb-8", children: "Message from the Honorable Prime Minister" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-6 -left-4 text-saffron font-display text-8xl leading-none opacity-40 select-none", children: \"\\u201C\" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(\"blockquote\", { className: \"font-display text-white text-2xl md:text-3xl lg:text-4xl leading-relaxed font-light italic\", style: { textShadow: \"0 2px 20px rgba(255,153,51,0.2)\" }, children: \"Viksit Bharat 2047 is not just a goal - it is the collective dream of 1.4 billion citizens, a promise to the generations that follow, and India's gift to humanity.\" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(\"span\", { className: \"absolute -bottom-10 -right-4 text-saffron font-display text-8xl leading-none opacity-40 select-none\", children: \"\\u201D\" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(\"div\", { className: \"mt-12 flex items-center justify-center gap-4\", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(\"div\", { className: \"h-[1px] w-16 bg-saffron/40\" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(\"div\", { className: \"flex flex-col items-center\", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(\"span\", { className: \"text-saffron font-bold text-sm tracking-widest\", children: \"Shri Narendra Modi\" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(\"span\", { className: \"text-white/50 text-xs mt-1 tracking-wide\", children: \"Hon. Prime Minister of India\" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(\"div\", { className: \"h-[1px] w-16 bg-saffron/40\" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(\"div\", { className: \"absolute bottom-0 left-0 right-0 h-[3px] tricolor-bar\" })
  ] });
}
const SPOKE_ANGLES = Array.from`
);

replace(
  /function IndiaHeritageBanner\(\) \{[\s\S]*?\nfunction SaptaRishiSection\(\) \{/s,
  `function IndiaHeritageBanner() {
  const items = [
    { icon: \"\\u{1F3DA}\\uFE0F\", number: \"5,000+\", label: \"Years of Civilization\" },
    { icon: \"\\u{1F1EE}\\u{1F1F3}\", number: \"1.4 Billion\", label: \"Citizens\" },
    { icon: \"\\u{1F5FA}\\uFE0F\", number: \"28 States + 8 UTs\", label: \"Union Territories\" },
    { icon: \"\\u{1F5E3}\\uFE0F\", number: \"22\", label: \"Official Languages\" },
    { icon: \"\\u{1F680}\", number: \"Ancient to Advanced\", label: \"India's Journey\" }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(\"section\", { className: \"section-reveal py-10 bg-[oklch(0.98_0.01_60)] border-y border-saffron/20\", children: /* @__PURE__ */ jsxRuntimeExports.jsx(\"div\", { className: \"container mx-auto px-6\", children: /* @__PURE__ */ jsxRuntimeExports.jsx(\"div\", { className: \"flex flex-wrap items-center justify-center gap-0\", children: items.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(\"div\", { className: \"flex items-center\", children: [\n    /* @__PURE__ */ jsxRuntimeExports.jsxs(\"div\", { className: \"text-center px-6 py-2\", children: [\n      /* @__PURE__ */ jsxRuntimeExports.jsx(\"div\", { className: \"text-2xl mb-1\", children: item.icon }),\n      /* @__PURE__ */ jsxRuntimeExports.jsx(\"div\", { className: \"font-display font-bold text-navy text-base md:text-lg leading-tight\", style: { textShadow: \"0 1px 0 rgba(255,153,51,0.15)\" }, children: item.number }),\n      /* @__PURE__ */ jsxRuntimeExports.jsx(\"div\", { className: \"text-india-green text-xs font-semibold tracking-wide mt-0.5\", children: item.label })\n    ] }),\n    i < items.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(\"div\", { className: \"hidden md:flex flex-col items-center gap-0.5 px-1\", children: [\n      /* @__PURE__ */ jsxRuntimeExports.jsx(\"div\", { className: \"w-[3px] h-3 bg-saffron rounded-full\" }),\n      /* @__PURE__ */ jsxRuntimeExports.jsx(\"div\", { className: \"w-[3px] h-3 bg-white rounded-full border border-gray-200\" }),\n      /* @__PURE__ */ jsxRuntimeExports.jsx(\"div\", { className: \"w-[3px] h-3 bg-india-green rounded-full\" })\n    ] })\n  ] }, item.label)) }) }) });\n}\nfunction SaptaRishiSection() {\n`
);

replace(
  /function SaptaRishiSection\(\) \{[\s\S]*?\nfunction AppContent\(\) \{/s,
  `function SaptaRishiSection() {\n  const pillars = [\n    { hindi: \"Arthavyavastha\", english: \"Economy\", icon: \"\\u{1F4B0}\" },\n    { hindi: \"Avasarrachna\", english: \"Infrastructure\", icon: \"\\u{1F3D7}\\uFE0F\" },\n    { hindi: \"Navachar\", english: \"Innovation\", icon: \"\\u{1F4A1}\" },\n    { hindi: \"Samavesh\", english: \"Inclusion\", icon: \"\\u{1F91D}\" },\n    { hindi: \"Sthirata\", english: \"Sustainability\", icon: \"\\u{1F33F}\" },\n    { hindi: \"Shasan\", english: \"Governance\", icon: \"\\u{2696}\\uFE0F\" },\n    { hindi: \"Sanskriti\", english: \"Culture\", icon: \"\\u{1F3AD}\" }\n  ];\n  return /* @__PURE__ */ jsxRuntimeExports.jsx(\"section\", { className: \"section-reveal py-16 bg-[oklch(0.97_0.015_55)] tricolor-border-top\", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(\"div\", { className: \"container mx-auto px-6\", children: [\n    /* @__PURE__ */ jsxRuntimeExports.jsxs(\"div\", { className: \"text-center mb-10 section-reveal\", children: [\n      /* @__PURE__ */ jsxRuntimeExports.jsxs(\"div\", { className: \"flex items-center justify-center gap-3 mb-3\", children: [\n        /* @__PURE__ */ jsxRuntimeExports.jsx(\"div\", { className: \"w-16 h-[3px] bg-saffron\" }),\n        /* @__PURE__ */ jsxRuntimeExports.jsx(\"span\", { className: \"text-saffron font-semibold text-sm tracking-widest uppercase\", children: \"SAPTA SHAKTI\" }),\n        /* @__PURE__ */ jsxRuntimeExports.jsx(\"div\", { className: \"w-16 h-[3px] bg-saffron\" })\n      ] }),\n      /* @__PURE__ */ jsxRuntimeExports.jsx(\"h2\", { className: \"font-display font-bold text-navy text-2xl md:text-3xl\", style: { textShadow: \"0 1px 0 rgba(255,153,51,0.15)\" }, children: \"The 7 Pillars of Viksit Bharat \\u2726\" }),\n      /* @__PURE__ */ jsxRuntimeExports.jsx(\"p\", { className: \"text-muted-foreground text-sm mt-2\", children: \"Seven foundations driving India toward an inclusive and developed future.\" })\n    ] }),\n    /* @__PURE__ */ jsxRuntimeExports.jsx(\"div\", { className: \"grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4\", children: pillars.map((p2) => /* @__PURE__ */ jsxRuntimeExports.jsxs(\"div\", { className: \"bg-white rounded-2xl p-4 text-center shadow-card border border-saffron/10 hover:border-saffron/40 hover:shadow-[0_0_20px_rgba(255,153,51,0.2)] transition-all group cursor-default\", children: [\n      /* @__PURE__ */ jsxRuntimeExports.jsx(\"div\", { className: \"text-3xl mb-2\", children: p2.icon }),\n      /* @__PURE__ */ jsxRuntimeExports.jsx(\"div\", { className: \"text-saffron font-bold text-xs tracking-wide mb-1\", children: p2.hindi }),\n      /* @__PURE__ */ jsxRuntimeExports.jsx(\"div\", { className: \"font-display font-bold text-navy text-sm\", style: { textShadow: \"0 1px 0 rgba(255,153,51,0.1)\" }, children: p2.english })\n    ] }, p2.english)) })\n  ] }) });\n}\nfunction AppContent() {\n`
);

replace(/role: "[^"]*Social Development"/g, 'role: "Vice Chairperson - Social Development"');
replace(/role: "[^"]*International Affairs"/g, 'role: "Director - International Affairs"');
replace(/children: "[^"]*VIKSIT BHARAT MISSION 2047"/g, 'children: "VIKSIT BHARAT MISSION 2047"');
replace(/children: "Apex Advisory and Implementation Agency for Viksit Bharat Mission[^"]*2030"/g, 'children: "Apex Advisory and Implementation Agency for Viksit Bharat Mission - Aligned with African Union Agenda 2063 and UN SDG 2030"');
replace(/children: "Viksit Bharat 2047 is not just a goal[^"]*humanity\."/, "children: \"Viksit Bharat 2047 is not just a goal - it is the collective dream of 1.4 billion citizens, a promise to the generations that follow, and India's gift to humanity.\"");
replace(/children: "[^"]*Hon\. Prime Minister of India[^"]*"/g, 'children: "Hon. Prime Minister of India"');
replace(/children: "[^"]*Shri Narendra Modi[^"]*"/g, 'children: "Shri Narendra Modi"');
replace(/children: "Impact Metrics 2024[^"]*2047"/g, 'children: "Impact Metrics 2024-2047"');
replace(/className: "text-saffron font-bold text-sm tracking-widest", children: "[^"]*"/, 'className: "text-saffron font-bold text-sm tracking-widest", children: "Shri Narendra Modi"');
replace(/className: "text-saffron\/70 font-semibold text-xs tracking-\[0\.3em\] uppercase mb-8", children: "[^"]*"/, 'className: "text-saffron/70 font-semibold text-xs tracking-[0.3em] uppercase mb-8", children: "Message from the Honorable Prime Minister"');
replace(/className: "absolute -bottom-10 -right-4 text-saffron font-display text-8xl leading-none opacity-40 select-none", children: "[^"]*"/, 'className: "absolute -bottom-10 -right-4 text-saffron font-display text-8xl leading-none opacity-40 select-none", children: "\\u201D"');
replace(/children: "Â© "/g, 'children: "\\u00A9 "');
replace(/children: "Ã‚Â© "/g, 'children: "\\u00A9 "');
replace(/\u00E2\u20AC\u2122/g, "'");
replace(/\u00E2\u20AC\u0153/g, '"');
replace(/\u00E2\u20AC\u201D/g, '-');
replace(/\u00E2\u20AC\u2013/g, '-');
replace(/\u00E2\u20AC\u2022/g, '*');
replace(/\u00C2\u00A9/g, '\u00A9');
replace(/\u00C2\u00AB/g, '<');
replace(/\u00C2\u00BB/g, '>');

fs.writeFileSync(path, source, 'utf8');
