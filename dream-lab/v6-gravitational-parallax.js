/**
 * Synergy.ai · Dream 06: THE GRAVITATIONAL PARALLAX FIELD
 * Spacetime Einstein lensing, outrage eclipse & tap-to-deflate hype bubbles
 * over deep invariant primary-source fixed stars.
 *
 * Pure zero-dependency ES module grounded directly in ./dream-data.js.
 */

import {
  REFRACTION_CASES,
  OBSERVER_SHELLS,
  PROJECTION_LAYERS,
  articles,
  diversityStats
} from "./dream-data.js";

const CASE_SHORT_LABELS = {
  "sudan-corridor": "Sudan Corridor",
  "night-heat-grid": "Night Heat & Grid",
  "glp1-patent-counterfeit": "GLP-1 & Counterfeits",
  "ai-slop-consensus": "AI Slop Consensus"
};

const CASE_MOBILE_LABELS = {
  "sudan-corridor": "Sudan",
  "night-heat-grid": "Heat",
  "glp1-patent-counterfeit": "GLP-1",
  "ai-slop-consensus": "AI Slop"
};

const LENS_META = {
  agency: {
    tag: "AGENCY SITREP · L3",
    short: "AGENCY",
    shell: "Agency L3",
    color: "#1d5f8a"
  },
  local: {
    tag: "FIELD RESPONDER · L1",
    short: "FIELD",
    shell: "Field L1",
    color: "#1b6f50"
  },
  resident: {
    tag: "AFFECTED PERSON · L0–L1",
    short: "GROUND",
    shell: "Affected L0–L1",
    color: "#94691c"
  }
};

const FALLBACK_BLIND = {
  agency: "named checkpoints, local fees, and block-level power cuts.",
  local: "macro funding totals and national trend lines.",
  resident: "who controls corridor permits, feeder breakers, or supply."
};

const FILTER_LABELS = { triangulate: "Triangulate L3 ∩ L1", agency: "Agency Only", field: "Field Only" };

const STILL_OPEN_BY_CASE = {
  "sudan-corridor": "Who can verify Checkpoint B permits, and will >33M-need funding clear 50% before fuel runs out?",
  "night-heat-grid": "Which feeders trip next, and can cooling centers stay open past 18:00 on 30°C+ nights?",
  "glp1-patent-counterfeit": "How many counterfeit pens are already circulating, and when do patents unlock supply?",
  "ai-slop-consensus": "Which claims have any independent upstream witness beyond the circular citation echo?"
};

function starInUmwelt(s, f) {
  if (f === "agency") return s.lens === "agency";
  if (f === "field") return s.lens === "local";
  return true;
}

/**
 * Dual native canvas palettes — zero CSS invert() hacks!
 * Every text ink clears >= 7.1:1 WCAG AAA contrast against its pill/backdrop.
 */
const CANVAS_THEMES = {
  paper: {
    isPaper: true,
    bgCenter: "#f6f2e8",
    bgMid: "#f3efe4",
    bgEdge: "#e9e2d0",
    frameRule: "rgba(16, 37, 65, 0.14)",
    meridianStroke: "rgba(16, 37, 65, 0.14)",
    meridianInnerStroke: "rgba(16, 37, 65, 0.18)",
    meridianTick: "rgba(16, 37, 65, 0.28)",
    dustWarm: [148, 105, 28],
    dustCool: [16, 37, 65],
    dustAlphaScale: 0.56,
    gridMajor: "rgba(16, 37, 65, 0.17)",
    gridMinor: "rgba(16, 37, 65, 0.09)",
    gridStrainBase: 0.22,
    gridStrainGain: 0.50,
    gridDefaultRgb: [16, 37, 65],
    sightGlow: [148, 105, 28],
    sightGlowScale: 0.18,
    sightLine: [148, 105, 28],
    sightAlphaMin: 0.54,
    sightAlphaGain: 0.40,
    sightWidth: 1.35,
    starHaloClear: "rgba(243, 239, 228, 0.90)",
    starHaloMid: "rgba(243, 239, 228, 0.46)",
    starHaloRim: "rgba(243, 239, 228, 0)",
    starSpike: [16, 37, 65],
    starDiagSpike: [148, 105, 28],
    starCore: [16, 37, 65],
    starPinpoint: "#f6f2e8",
    starReticleSelected: "#7a530d",
    starReticleHover: "rgba(16, 37, 65, 0.68)",
    einsteinGhostPrimary: [16, 37, 65],
    einsteinGhostSecondary: [148, 105, 28],
    lensRing: {
      agency: "#1d5f8a",
      local: "#1b6f50",
      resident: "#94691c"
    },
    lensText: {
      agency: "#12486b",
      local: "#11573e",
      resident: "#6e4408"
    },
    wells: {
      vermilion: {
        ring: "#e5522d",
        ringRgb: [229, 82, 45],
        ink: "#942308",
        secondary: "#94691c",
        halo: "#7b3f96",
        fillCenter: [248, 242, 231],
        fillMid: [242, 227, 212]
      },
      violet: {
        ring: "#7b3f96",
        ringRgb: [123, 63, 150],
        ink: "#5a2373",
        secondary: "#94691c",
        halo: "#e5522d",
        fillCenter: [247, 242, 236],
        fillMid: [236, 225, 233]
      },
      amber: {
        ring: "#c25a18",
        ringRgb: [194, 90, 24],
        ink: "#823606",
        secondary: "#e5522d",
        halo: "#94691c",
        fillCenter: [248, 242, 230],
        fillMid: [241, 228, 210]
      }
    },
    wellCaustic: "#94691c",
    wellTitleText: "#102541",
    wellCueText: "#3a3328",
    wellCueHover: "#942308",
    wellHoverRing: "rgba(16, 37, 65, 0.72)",
    wellCrossTick: "rgba(16, 37, 65, 0.62)",
    shockwaveGold: [148, 105, 28],
    labelPillBg: "rgba(243, 239, 228, 0.98)",
    labelPillBorder: "rgba(16, 37, 65, 0.24)",
    labelPillSelectedBorder: "rgba(148, 105, 28, 0.80)",
    labelAccentSelected: "#94691c",
    labelTitle: "#102541",
    labelTitleSelected: "#102541",
    labelLeader: "rgba(16, 37, 65, 0.36)",
    collapsedPillBg: "rgba(243, 239, 228, 0.98)",
    captionPillBg: "rgba(243, 239, 228, 0.96)",
    captionText: "#66470c",
    compassBg: "rgba(243, 239, 228, 0.96)",
    compassRule: "rgba(16, 37, 65, 0.22)",
    compassTickZero: "#94691c",
    compassTick: "rgba(16, 37, 65, 0.34)",
    compassTriangle: "#94691c",
    compassLeftText: "#102541",
    compassRightText: "#4a4337"
  },
  night: {
    isPaper: false,
    bgCenter: "#15171c",
    bgMid: "#0d0f13",
    bgEdge: "#08090c",
    frameRule: "rgba(236, 232, 223, 0.12)",
    meridianStroke: "rgba(230, 205, 150, 0.08)",
    meridianInnerStroke: "rgba(230, 205, 150, 0.10)",
    meridianTick: "rgba(230, 205, 150, 0.17)",
    dustWarm: [230, 205, 150],
    dustCool: [236, 232, 223],
    dustAlphaScale: 0.92,
    gridMajor: "rgba(230, 205, 150, 0.13)",
    gridMinor: "rgba(236, 232, 223, 0.075)",
    gridStrainBase: 0.14,
    gridStrainGain: 0.38,
    gridDefaultRgb: [230, 205, 150],
    sightGlow: [230, 205, 150],
    sightGlowScale: 0.24,
    sightLine: [230, 205, 150],
    sightAlphaMin: 0.34,
    sightAlphaGain: 0.46,
    sightWidth: 1.15,
    starHaloClear: "rgba(236, 232, 223, 0.42)",
    starHaloMid: "rgba(230, 205, 150, 0.18)",
    starHaloRim: "rgba(230, 205, 150, 0)",
    starSpike: [242, 237, 226],
    starDiagSpike: [230, 205, 150],
    starCore: [255, 252, 244],
    starPinpoint: null,
    starReticleSelected: "#f0d9a3",
    starReticleHover: "rgba(242, 237, 226, 0.65)",
    einsteinGhostPrimary: [250, 246, 236],
    einsteinGhostSecondary: [230, 205, 150],
    lensRing: {
      agency: "#6fb8eb",
      local: "#5cd6a6",
      resident: "#e8b454"
    },
    lensText: {
      agency: "#8ec6ed",
      local: "#78dbaf",
      resident: "#f2be66"
    },
    wells: {
      vermilion: {
        ring: "#e5522d",
        ringRgb: [229, 82, 45],
        ink: "#ff9678",
        secondary: "#e0a94c",
        halo: "#c084fc",
        fillCenter: [18, 13, 13],
        fillMid: [28, 17, 16]
      },
      violet: {
        ring: "#c084fc",
        ringRgb: [192, 132, 252],
        ink: "#d8a8ff",
        secondary: "#e0a94c",
        halo: "#e5522d",
        fillCenter: [17, 14, 24],
        fillMid: [25, 18, 34]
      },
      amber: {
        ring: "#e67b39",
        ringRgb: [230, 123, 57],
        ink: "#ffaf70",
        secondary: "#e5522d",
        halo: "#c084fc",
        fillCenter: [21, 15, 12],
        fillMid: [31, 20, 15]
      }
    },
    wellCaustic: "#f4ddaa",
    wellTitleText: "#f2ede2",
    wellCueText: "#d2ccc0",
    wellCueHover: "#f0d9a3",
    wellHoverRing: "rgba(242, 237, 226, 0.78)",
    wellCrossTick: "rgba(236, 232, 223, 0.62)",
    shockwaveGold: [230, 205, 150],
    labelPillBg: "rgba(18, 20, 26, 0.97)",
    labelPillBorder: "rgba(236, 232, 223, 0.24)",
    labelPillSelectedBorder: "rgba(240, 217, 163, 0.78)",
    labelAccentSelected: "#f0d9a3",
    labelTitle: "#f2ede2",
    labelTitleSelected: "#f0d9a3",
    labelLeader: "rgba(240, 217, 163, 0.42)",
    collapsedPillBg: "rgba(18, 20, 26, 0.97)",
    captionPillBg: "rgba(18, 20, 26, 0.95)",
    captionText: "#f0d9a3",
    compassBg: "rgba(14, 15, 20, 0.95)",
    compassRule: "rgba(236, 232, 223, 0.16)",
    compassTickZero: "#f0d9a3",
    compassTick: "rgba(236, 232, 223, 0.30)",
    compassTriangle: "#f0d9a3",
    compassLeftText: "#ece7dc",
    compassRightText: "#f0d9a3"
  }
};

/**
 * Celestial Observatory blueprints per case in REFRACTION_CASES.
 * Deep plane fixed stars sit at z = 0.15; foreground narrative gravity wells at z = 1.0.
 * Coordinates live in normalized safe sky space: nx ∈ [0.12, 0.88], ny ∈ [0.25, 0.80].
 */
const CELESTIAL_SCENES = {
  "sudan-corridor": {
    flagshipStarId: "diesel",
    stars: [
      {
        id: "port",
        nodeId: "port",
        label: "Port warehouse tonnage",
        shortLabel: "Port warehouse",
        nx: 0.15,
        ny: 0.37,
        lens: "agency",
        magnitude: 0.8,
        sourceMatch: "OCHA",
        quoteOverride: null
      },
      {
        id: "checkpoint",
        nodeId: "checkpoint",
        label: "Checkpoint B permit",
        shortLabel: "Checkpoint B",
        nx: 0.28,
        ny: 0.49,
        lens: "local",
        magnitude: 0.96,
        sourceMatch: "Humanitarian access",
        quoteOverride: null
      },
      {
        id: "kitchen",
        nodeId: "kitchen",
        label: "ERR mutual-aid kitchen",
        shortLabel: "ERR kitchen",
        nx: 0.51,
        ny: 0.31,
        lens: "local",
        magnitude: 0.92,
        sourceMatch: "Localisation",
        quoteOverride: null
      },
      {
        id: "diesel",
        nodeId: "diesel",
        label: "Clinic diesel: 0h",
        shortLabel: "Clinic diesel: 0h",
        nx: 0.54,
        ny: 0.66,
        lens: "local",
        magnitude: 1.0,
        sourceMatch: "MSF",
        quoteOverride: null
      },
      {
        id: "need33m",
        nodeId: null,
        label: ">33M in need · UN OCHA",
        shortLabel: ">33M in need",
        nx: 0.78,
        ny: 0.42,
        lens: "agency",
        magnitude: 0.96,
        sourceMatch: "UN OCHA: Sudan",
        quoteOverride: null
      },
      {
        id: "locked",
        nodeId: null,
        label: "Locked clinic doors",
        shortLabel: "Locked clinic",
        nx: 0.83,
        ny: 0.71,
        lens: "resident",
        magnitude: 0.86,
        sourceMatch: "Core Humanitarian Standard",
        quoteOverride: null
      }
    ],
    wells: [
      {
        id: "sudan-ai",
        shellId: "ai",
        palette: "violet",
        label: "Synthetic AI Summary",
        subLabel: "“Logistical challenges” · 72% warp",
        collapsedText: "Collapsed: smooth prose → hides Checkpoint B & <50% funding",
        collapsedShort: "Collapsed: hides Checkpoint B",
        nx: 0.26,
        ny: 0.48,
        mass: 0.9,
        radiusFactor: 0.96
      },
      {
        id: "sudan-clip",
        shellId: "feed",
        palette: "vermilion",
        label: "Viral Outrage Clip",
        subLabel: "12s partisan smear · L4 feed",
        collapsedText: "Collapsed: 12s smear → 0 verified clinic or ERR logs",
        collapsedShort: "Collapsed: 0 verified logs",
        nx: 0.53,
        ny: 0.65,
        mass: 1.04,
        radiusFactor: 1.04
      },
      {
        id: "sudan-scam",
        shellId: "feed",
        palette: "amber",
        label: "Fake UN Scam Page",
        subLabel: "Forged fee harvest · L4 feed",
        collapsedText: "Collapsed: spoofed Facebook page → 0 UN authorization",
        collapsedShort: "Collapsed: spoofed UN page",
        nx: 0.78,
        ny: 0.43,
        mass: 0.94,
        radiusFactor: 0.98
      }
    ]
  },

  "night-heat-grid": {
    flagshipStarId: "tenement",
    stars: [
      {
        id: "thermometer",
        nodeId: "thermometer",
        label: "Airport peak: 41°C",
        shortLabel: "Airport 41°C",
        nx: 0.15,
        ny: 0.36,
        lens: "agency",
        magnitude: 0.76,
        sourceMatch: "heatstroke",
        quoteOverride: null
      },
      {
        id: "datacenter",
        nodeId: "datacenter",
        label: "30% cooling peak load",
        shortLabel: "30% cooling load",
        nx: 0.28,
        ny: 0.65,
        lens: "agency",
        magnitude: 0.88,
        sourceMatch: "489 000",
        quoteOverride: null
      },
      {
        id: "substation",
        nodeId: "substation",
        label: "Tripped feeder (14h dark)",
        shortLabel: "Feeder: 14h dark",
        nx: 0.36,
        ny: 0.54,
        lens: "local",
        magnitude: 0.96,
        sourceMatch: "physiological",
        quoteOverride: null
      },
      {
        id: "mortality",
        nodeId: null,
        label: "573B work hours lost",
        shortLabel: "573B hrs lost",
        nx: 0.53,
        ny: 0.32,
        lens: "agency",
        magnitude: 0.9,
        sourceMatch: "over 65",
        quoteOverride: null
      },
      {
        id: "tenement",
        nodeId: "tenement",
        label: "Tin-roof 31°C bedroom",
        shortLabel: "31°C bedroom",
        nx: 0.61,
        ny: 0.63,
        lens: "resident",
        magnitude: 1.0,
        sourceMatch: "Vulnerability to heat",
        quoteOverride: null
      },
      {
        id: "clinic",
        nodeId: "clinic",
        label: "04:00 ER & nurse debt",
        shortLabel: "04:00 ER surge",
        nx: 0.78,
        ny: 0.44,
        lens: "local",
        magnitude: 0.94,
        sourceMatch: "Heatstroke",
        quoteOverride: null
      }
    ],
    wells: [
      {
        id: "heat-culture",
        shellId: "feed",
        palette: "amber",
        label: "Grid Culture-War Thread",
        subLabel: "Green-vs-AI blame · 92% warp",
        collapsedText: "Collapsed: partisan blame → hides 14h feeder blackout",
        collapsedShort: "Collapsed: hides 14h blackout",
        nx: 0.33,
        ny: 0.58,
        mass: 0.94,
        radiusFactor: 1.02
      },
      {
        id: "heat-redmap",
        shellId: "feed",
        palette: "vermilion",
        label: "Red-Map Heat Panic",
        subLabel: "Daytime reels · “stay indoors!”",
        collapsedText: "Collapsed: daytime graphic → hides 30°C+ overnight floor",
        collapsedShort: "Collapsed: hides 30°C nights",
        nx: 0.60,
        ny: 0.61,
        mass: 1.04,
        radiusFactor: 1.06
      },
      {
        id: "heat-ai",
        shellId: "ai",
        palette: "violet",
        label: "Synthetic AI Advisory",
        subLabel: "“Visit cooling centers” · L4",
        collapsedText: "Collapsed: generic tip → cooling centers lock at 18:00",
        collapsedShort: "Collapsed: centers close 18:00",
        nx: 0.77,
        ny: 0.45,
        mass: 0.88,
        radiusFactor: 0.96
      }
    ]
  },

  "glp1-patent-counterfeit": {
    flagshipStarId: "counterfeit",
    stars: [
      {
        id: "who-reach",
        nodeId: null,
        label: "WHO: <10% safe reach",
        shortLabel: "WHO <10% reach",
        nx: 0.16,
        ny: 0.36,
        lens: "agency",
        magnitude: 0.9,
        sourceMatch: "Obesity and overweight",
        quoteOverride: null
      },
      {
        id: "foodenv",
        nodeId: "foodenv",
        label: "Obesogenic craving load",
        shortLabel: "Craving load",
        nx: 0.31,
        ny: 0.56,
        lens: "resident",
        magnitude: 0.9,
        sourceMatch: "GLP-1 therapies",
        quoteOverride: null
      },
      {
        id: "counterfeit",
        nodeId: "counterfeit",
        label: "Insulin-laced fake pen",
        shortLabel: "Fake insulin pen",
        nx: 0.56,
        ny: 0.62,
        lens: "local",
        magnitude: 1.0,
        sourceMatch: "FDA",
        quoteOverride: null
      },
      {
        id: "generic",
        nodeId: "generic",
        label: "Mar 2026 generic (IN/BR/CA)",
        shortLabel: "Mar 2026 generic",
        nx: 0.53,
        ny: 0.33,
        lens: "agency",
        magnitude: 0.92,
        sourceMatch: "STEP 1",
        quoteOverride: null
      },
      {
        id: "trials",
        nodeId: null,
        label: "NEJM multi-pathway data",
        shortLabel: "NEJM trial data",
        nx: 0.76,
        ny: 0.41,
        lens: "agency",
        magnitude: 0.86,
        sourceMatch: "SURMOUNT-1",
        quoteOverride: null
      },
      {
        id: "clinicq",
        nodeId: "clinicq",
        label: "Public clinic 4-mo queue",
        shortLabel: "4-mo clinic queue",
        nx: 0.81,
        ny: 0.69,
        lens: "resident",
        magnitude: 0.92,
        sourceMatch: "WHO",
        quoteOverride: null
      }
    ],
    wells: [
      {
        id: "glp-shame",
        shellId: "feed",
        palette: "vermilion",
        label: "Willpower Shaming Reels",
        subLabel: "Celebrity vanity ragebait · L4",
        collapsedText: "Collapsed: moral hot takes → hides biological craving load",
        collapsedShort: "Collapsed: ignores biology",
        nx: 0.30,
        ny: 0.55,
        mass: 0.98,
        radiusFactor: 1.02
      },
      {
        id: "glp-tiktok",
        shellId: "feed",
        palette: "amber",
        label: "$60 DM Peptide Reseller",
        subLabel: "TikTok promo codes · unverified",
        collapsedText: "Collapsed: grey-market pen → insulin-laced ER coma",
        collapsedShort: "Collapsed: counterfeit insulin",
        nx: 0.57,
        ny: 0.61,
        mass: 1.04,
        radiusFactor: 1.06
      },
      {
        id: "glp-ai",
        shellId: "ai",
        palette: "violet",
        label: "Synthetic AI Generic Hype",
        subLabel: "“Shots get cheaper” · 70% warp",
        collapsedText: "Collapsed: flat summary → US/EU patents locked till 2030s",
        collapsedShort: "Collapsed: US/EU locked 2030s",
        nx: 0.75,
        ny: 0.42,
        mass: 0.88,
        radiusFactor: 0.96
      }
    ]
  },

  "ai-slop-consensus": {
    flagshipStarId: "witness",
    stars: [
      {
        id: "rootmemo",
        nodeId: "rootmemo",
        label: "1 unverified upstream memo",
        shortLabel: "1 upstream memo",
        nx: 0.28,
        ny: 0.55,
        lens: "local",
        magnitude: 0.98,
        sourceMatch: "independence",
        quoteOverride: null
      },
      {
        id: "reviewer",
        nodeId: null,
        label: "Named human reviewer",
        shortLabel: "Human reviewer",
        nx: 0.16,
        ny: 0.35,
        lens: "local",
        magnitude: 0.84,
        sourceMatch: "governance",
        quoteOverride: null
      },
      {
        id: "farms",
        nodeId: "farms",
        label: "3,749 AI content farms",
        shortLabel: "3,749 AI farms",
        nx: 0.54,
        ny: 0.38,
        lens: "agency",
        magnitude: 0.94,
        sourceMatch: "Epistemedia",
        quoteOverride: null
      },
      {
        id: "witness",
        nodeId: "witness",
        label: "Primary verbatim span",
        shortLabel: "Verbatim span",
        nx: 0.53,
        ny: 0.68,
        lens: "local",
        magnitude: 1.0,
        sourceMatch: "architecture",
        quoteOverride: null
      },
      {
        id: "trust37",
        nodeId: null,
        label: "37% record-low trust",
        shortLabel: "37% trust floor",
        nx: 0.78,
        ny: 0.36,
        lens: "agency",
        magnitude: 0.86,
        sourceMatch: "Data protection",
        quoteOverride: null
      },
      {
        id: "avoidance",
        nodeId: "avoidance",
        label: "42% exhausted withdrawal",
        shortLabel: "42% avoidance",
        nx: 0.77,
        ny: 0.62,
        lens: "resident",
        magnitude: 0.95,
        sourceMatch: "Psychological first aid",
        quoteOverride: null
      }
    ],
    wells: [
      {
        id: "slop-reposts",
        shellId: "feed",
        palette: "vermilion",
        label: "10 Viral Outrage Reposts",
        subLabel: "Same screenshot · reply heat",
        collapsedText: "Collapsed: 10 reposts → 1 unverified upstream memo",
        collapsedShort: "Collapsed: 10 → 1 root memo",
        nx: 0.30,
        ny: 0.56,
        mass: 1.04,
        radiusFactor: 1.06
      },
      {
        id: "slop-chatbot",
        shellId: "ai",
        palette: "violet",
        label: "Zero-Click Fluent Summary",
        subLabel: "35% false-claim rate · L4",
        collapsedText: "Collapsed: 3,749 AI farms → circular citation echo",
        collapsedShort: "Collapsed: circular AI echo",
        nx: 0.56,
        ny: 0.42,
        mass: 0.94,
        radiusFactor: 1.0
      },
      {
        id: "slop-loop",
        shellId: "feed",
        palette: "amber",
        label: "Synthetic Certainty Flood",
        subLabel: "54% social/video news · L4",
        collapsedText: "Collapsed: engagement loop → 42% exhausted withdrawal",
        collapsedShort: "Collapsed: 42% withdrawal",
        nx: 0.76,
        ny: 0.60,
        mass: 0.92,
        radiusFactor: 0.98
      }
    ]
  }
};

/* ─── Pure Math & Deterministic Helpers ─── */

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0 || 1e-6), 0, 1);
  return t * t * (3 - 2 * t);
}

function hashSeed(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function rectsOverlap(a, b, pad = 2) {
  return !(
    a.x + a.w + pad <= b.x ||
    b.x + b.w + pad <= a.x ||
    a.y + a.h + pad <= b.y ||
    b.y + b.h + pad <= a.y
  );
}

function drawRoundedRect(context, x, y, w, h, radius) {
  const r = Math.min(radius, w * 0.5, h * 0.5);
  context.beginPath();
  context.moveTo(x + r, y);
  context.lineTo(x + w - r, y);
  context.quadraticCurveTo(x + w, y, x + w, y + r);
  context.lineTo(x + w, y + h - r);
  context.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  context.lineTo(x + r, y + h);
  context.quadraticCurveTo(x, y + h, x, y + h - r);
  context.lineTo(x, y + r);
  context.quadraticCurveTo(x, y, x + r, y);
  context.closePath();
}

function normalizeReceiptOrg(source) {
  const raw = (source?.org || (source?.title ? source.title.split(":")[0] : "") || "Source").trim();
  if (/^UN OCHA/i.test(raw) || raw === "OCHA") return "UN OCHA";
  if (/^Core Humanitarian/i.test(raw) || raw === "CHS") return "CHS";
  if (/^WHO\b/i.test(raw)) return "WHO";
  if (/^ICRC\b/i.test(raw)) return "ICRC";
  if (/^MSF\b/i.test(raw)) return "MSF";
  if (/^UNHCR\b/i.test(raw)) return "UNHCR";
  if (/^IASC\b/i.test(raw)) return "IASC";
  if (/^Sphere/i.test(raw)) return "Sphere";
  if (/NIOSH|CDC/i.test(raw)) return "CDC/NIOSH";
  if (/^FDA\b/i.test(raw)) return "FDA";
  if (/^STEP 1/i.test(raw)) return "NEJM STEP 1";
  if (/^SURMOUNT-1/i.test(raw)) return "NEJM SURMOUNT-1";
  if (/^Epistemedia/i.test(raw)) return "Epistemedia";
  return raw.length > 18 ? `${raw.slice(0, 16).trim()}…` : raw;
}

function collectCaseReceipts(caseObj, activeStar) {
  const primaryArticle = articles.find((a) => a.id === caseObj.articleId);
  const secondaryArticle = articles.find((a) => a.id === caseObj.secondaryArticleId);
  const pool = [
    ...(primaryArticle?.slides || []).flatMap((sl) => sl.sources || []),
    ...(secondaryArticle?.slides || []).flatMap((sl) => sl.sources || [])
  ];

  const list = [];
  const seenKey = new Set();
  const pushEntry = (org, url, active) => {
    if (!url || !org) return;
    const key = org.toLowerCase();
    if (seenKey.has(key)) return;
    seenKey.add(key);
    list.push({ org, url, active });
  };

  for (const s of pool) {
    const org = normalizeReceiptOrg(s);
    const active = Boolean(
      activeStar?.evidence &&
        (s.url === activeStar.evidence.url || org.toLowerCase() === normalizeReceiptOrg(activeStar.evidence).toLowerCase())
    );
    pushEntry(org, s.url, active);
    if (list.length >= 5) break;
  }

  if (activeStar?.evidence?.url) {
    const activeOrg = normalizeReceiptOrg(activeStar.evidence);
    const existing = list.find((item) => item.org.toLowerCase() === activeOrg.toLowerCase());
    if (existing) {
      existing.active = true;
    } else {
      list.unshift({ org: activeOrg, url: activeStar.evidence.url, active: true });
      if (list.length > 5) list.pop();
    }
  }
  return list;
}

function findSourceForStar(caseObj, starDef) {
  const primaryArticle = articles.find((a) => a.id === caseObj.articleId);
  const secondaryArticle = articles.find((a) => a.id === caseObj.secondaryArticleId);
  const pool = [
    ...(primaryArticle?.slides || []).flatMap((sl) => sl.sources || []),
    ...(secondaryArticle?.slides || []).flatMap((sl) => sl.sources || [])
  ];

  let matched = null;
  if (starDef.sourceMatch) {
    const q = starDef.sourceMatch.toLowerCase();
    matched = pool.find((s) =>
      `${s.org || ""} ${s.title || ""} ${s.quote || ""} ${s.note || ""}`.toLowerCase().includes(q)
    );
  }
  if (!matched) matched = pool[0] || null;

  const shell = caseObj.shells[starDef.lens] || caseObj.shells.agency;
  const org = matched?.org || (matched?.title ? matched.title.split(":")[0].trim() : "Synergy Brief");
  const primaryText =
    (matched?.quote && matched.quote.trim()) ||
    (shell?.excerpt && shell.excerpt.replace(/^[“"]|[”"]$/g, "").trim()) ||
    matched?.claim ||
    matched?.note ||
    caseObj.physicalGround;

  const secondaryNote =
    matched?.quote && shell?.excerpt
      ? `${org} (${matched.quoteKind === "verbatim" ? "verbatim" : "source brief"}) · ${shell.headline}`
      : `${org} · ${matched?.note || shell?.headline || caseObj.domain}`;

  return {
    org,
    title: matched?.title || primaryArticle?.title || caseObj.title,
    url: matched?.url || "https://kvnloo.github.io/synergy.ai/",
    quote: primaryText,
    attribution: secondaryNote
  };
}

/* ─── Subtle Tactile Web Audio Synthesizer (Gesture-Triggered Only) ─── */

class ObservatoryAudio {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.noiseBuffer = null;
  }

  ensureContext() {
    if (!this.enabled) return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      try {
        this.ctx = new AudioCtx();
      } catch {
        return null;
      }
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    if (!this.noiseBuffer && this.ctx) {
      const length = Math.floor(this.ctx.sampleRate * 0.28);
      const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let last = 0;
      for (let i = 0; i < length; i += 1) {
        const white = Math.random() * 2 - 1;
        last = (last + 0.08 * white) / 1.08;
        data[i] = last * 2.4;
      }
      this.noiseBuffer = buffer;
    }
    return this.ctx;
  }

  playDeflate() {
    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuffer) return;
    const now = ctx.currentTime;

    // 1. Crisp pressurized air-release sweep
    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.setValueAtTime(2.0, now);
    filter.frequency.setValueAtTime(2400, now);
    filter.frequency.exponentialRampToValueAtTime(240, now + 0.21);

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.001, now);
    nGain.gain.linearRampToValueAtTime(0.11, now + 0.012);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.24);

    // 2. Quiet golden starlight harmonic reveal
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(523.25, now + 0.05);
    osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.24);

    const oGain = ctx.createGain();
    oGain.gain.setValueAtTime(0.0001, now + 0.05);
    oGain.gain.linearRampToValueAtTime(0.032, now + 0.08);
    oGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);

    osc.connect(oGain);
    oGain.connect(ctx.destination);
    osc.start(now + 0.05);
    osc.stop(now + 0.44);
  }

  playRestore() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(175, now);
    osc.frequency.exponentialRampToValueAtTime(340, now + 0.16);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.028, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.19);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  playStarSelect() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(784, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.025, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.12);
  }
}

/* ─── Main Celestial Parallax Observatory Controller ─── */

function initObservatory() {
  const canvas = document.getElementById("celestial-canvas");
  const frame = document.getElementById("canvas-frame");
  if (!canvas || !frame) return;

  const ctx = canvas.getContext("2d", { alpha: false });
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  const dom = {
    caseNav: document.getElementById("case-nav"),
    stageKicker: document.getElementById("stage-kicker"),
    stageHeadline: document.getElementById("stage-headline"),
    gravitySlider: document.getElementById("gravity-slider"),
    gravityReadout: document.getElementById("gravity-readout"),
    popToggleBtn: document.getElementById("pop-toggle-btn"),
    recenterBtn: document.getElementById("recenter-btn"),
    soundToggleBtn: document.getElementById("sound-toggle-btn"),
    eclipsedCount: document.getElementById("eclipsed-count"),
    revealedCount: document.getElementById("revealed-count"),
    warpReadout: document.getElementById("warp-readout"),
    diversityReadout: document.getElementById("diversity-readout"),
    starIndex: document.getElementById("star-index"),
    evidenceStatus: document.getElementById("evidence-status"),
    evidenceLens: document.getElementById("evidence-lens"),
    evidenceTitle: document.getElementById("evidence-title"),
    evidenceQuote: document.getElementById("evidence-quote"),
    evidenceAttribution: document.getElementById("evidence-attribution"),
    evidenceLink: document.getElementById("evidence-link"),
    evidenceReceipts: document.getElementById("evidence-receipts"),
    triHolds: document.getElementById("tri-holds"),
    triApart: document.getElementById("tri-apart"),
    triLever: document.getElementById("tri-lever"),
    triOpen: document.getElementById("tri-open"),
    umweltStatus: document.getElementById("umwelt-status"),
    collapseProof: document.getElementById("collapse-proof"),
    plateToggle: document.getElementById("plate-toggle"),
    themeColorMeta: document.querySelector('meta[name="theme-color"]')
  };

  const audio = new ObservatoryAudio();

  const state = {
    caseId: REFRACTION_CASES[0].id,
    caseObj: REFRACTION_CASES[0],
    width: 1200,
    height: 440,
    dpr: Math.min(window.devicePixelRatio || 1, 2.5),
    reducedMotion: reducedMotionQuery.matches,
    feedGravity: 1.0,
    observerFilter: "triangulate",
    plate: "paper",
    sightEdges: [],
    lastCollapsedId: null,
    px: 0,
    py: 0,
    targetPx: 0,
    targetPy: 0,
    dragOffsetX: 0,
    dragOffsetY: 0,
    hoverOffsetX: 0,
    hoverOffsetY: 0,
    pointerDown: false,
    pointerDragged: false,
    pointerStartX: 0,
    pointerStartY: 0,
    pointerLastX: 0,
    pointerLastY: 0,
    hoverWellId: null,
    hoverStarId: null,
    selectedStarId: null,
    stars: [],
    wells: [],
    dustStars: [],
    shockwaves: [],
    time: 0,
    lastFrameTs: 0,
    rafId: null,
    meanWarp: 0,
    triangulationLinks: 0,
    lastLabelOverlaps: 0,
    lastEclipsedSig: "",
    layerCount: PROJECTION_LAYERS.length,
    shellCount: OBSERVER_SHELLS.length
  };

  function getTheme() {
    return state.plate === "night" ? CANVAS_THEMES.night : CANVAS_THEMES.paper;
  }

  /* ─── Build Case Navigation Tabs ─── */
  function renderCaseTabs() {
    dom.caseNav.innerHTML = "";
    for (const c of REFRACTION_CASES) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "case-tab";
      btn.dataset.caseId = c.id;
      const fullLabel = CASE_SHORT_LABELS[c.id] || c.domain;
      const mobLabel = CASE_MOBILE_LABELS[c.id] || fullLabel;
      const deskSpan = document.createElement("span");
      deskSpan.className = "tab-desk";
      deskSpan.textContent = fullLabel;
      const mobSpan = document.createElement("span");
      mobSpan.className = "tab-mob";
      mobSpan.textContent = mobLabel;
      btn.append(deskSpan, mobSpan);
      btn.setAttribute("aria-pressed", String(c.id === state.caseId));
      btn.addEventListener("click", () => selectCase(c.id));
      dom.caseNav.appendChild(btn);
    }
  }

  function updateCaseTabSelection() {
    const tabs = dom.caseNav.querySelectorAll(".case-tab");
    for (const tab of tabs) {
      tab.setAttribute("aria-pressed", String(tab.dataset.caseId === state.caseId));
    }
  }

  /* ─── Load Case Scene & Seeded Background Starfield ─── */
  function buildDustField(caseId) {
    const rng = mulberry32(hashSeed(`celestial-dust-${caseId}`));
    const list = [];
    for (let i = 0; i < 135; i += 1) {
      list.push({
        nx: rng(),
        ny: rng(),
        r: 0.45 + rng() * 1.1,
        alpha: 0.14 + rng() * 0.42,
        warm: rng() > 0.55,
        phase: rng() * Math.PI * 2
      });
    }
    return list;
  }

  function selectCase(id, { preserveParallax = false } = {}) {
    const found = REFRACTION_CASES.find((c) => c.id === id) || REFRACTION_CASES[0];
    const blueprint = CELESTIAL_SCENES[found.id] || CELESTIAL_SCENES["sudan-corridor"];

    state.caseId = found.id;
    state.caseObj = found;
    state.feedGravity = 1.0;
    dom.gravitySlider.value = "100";
    dom.gravityReadout.textContent = "100%";

    if (!preserveParallax) {
      state.px = 0;
      state.py = 0;
      state.targetPx = 0;
      state.targetPy = 0;
      state.dragOffsetX = 0;
      state.dragOffsetY = 0;
      state.hoverOffsetX = 0;
      state.hoverOffsetY = 0;
    }

    state.shockwaves = [];
    state.dustStars = buildDustField(found.id);

    state.stars = blueprint.stars.map((s) => {
      const evidence = findSourceForStar(found, s);
      return {
        ...s,
        evidence,
        x: 0,
        y: 0,
        apparentX: 0,
        apparentY: 0,
        eclipseFactor: 0,
        eclipsed: false,
        eclipsedBy: null
      };
    });

    state.wells = blueprint.wells.map((w, idx) => ({
      ...w,
      inflation: 1.0,
      targetInflation: 1.0,
      x: 0,
      y: 0,
      fullR: 96,
      currentR: 96,
      eclipseR: 96,
      massPxSq: 6000,
      softeningSq: 3500,
      phaseOffset: idx * 2.1
    }));

    // Update top overlay & triangulation copy
    dom.stageKicker.textContent = `${found.domain}  ·  ${found.attentionGap}`;
    dom.stageHeadline.textContent = found.title;
    dom.triHolds.textContent = found.whatHolds;
    dom.triApart.textContent = found.whereTheyPullApart;
    dom.triLever.textContent = found.lever;
    dom.triOpen.textContent = found.stillOpen || found.open || found.stillOpenQuestion || STILL_OPEN_BY_CASE[state.caseId] || "";

    const primaryArticle = articles.find((a) => a.id === found.articleId);
    if (primaryArticle) {
      const stats = diversityStats(primaryArticle);
      const srcWord = stats.sources === 1 ? "source" : "sources";
      const lensWord = stats.lenses === 1 ? "lens" : "lenses";
      dom.diversityReadout.textContent = `${stats.sources} ${srcWord} · ${stats.lenses} ${lensWord}`;
    } else {
      dom.diversityReadout.textContent = "";
    }

    updateCaseTabSelection();
    updateKinematics(0);

    // Default-select the first revealed star on arrival (or flagship if all eclipsed)
    const firstRevealed = state.stars.find((s) => !s.eclipsed);
    state.selectedStarId = firstRevealed ? firstRevealed.id : blueprint.flagshipStarId;

    state.lastEclipsedSig = "";
    syncEditorialStrip(true);
    syncActionButtons();
    renderFrame();
    ensureLoopRunning();

    return getMetrics();
  }

  /* ─── Kinematics, Parallax & Gravitational Lensing Math ─── */
  function computeFieldShift() {
    const isNarrow = state.width < 640;
    const maxShiftX = isNarrow ? Math.min(state.width * 0.34, 148) : Math.min(state.width * 0.25, 290);
    const maxShiftY = isNarrow ? Math.min(state.height * 0.23, 96) : Math.min(state.height * 0.2, 130);
    return { maxShiftX, maxShiftY };
  }

  function updateKinematics(dt) {
    const { width: W, height: H } = state;
    const { maxShiftX, maxShiftY } = computeFieldShift();

    if (state.reducedMotion || dt === 0) {
      state.px = state.targetPx;
      state.py = state.targetPy;
      for (const w of state.wells) {
        w.inflation = w.targetInflation;
      }
      state.shockwaves = [];
    } else {
      const pAlpha = 1 - Math.exp(-dt * 11);
      state.px += (state.targetPx - state.px) * pAlpha;
      state.py += (state.targetPy - state.py) * pAlpha;

      for (const w of state.wells) {
        const speed = w.targetInflation < w.inflation ? 14.5 : 7.5;
        const wAlpha = 1 - Math.exp(-dt * speed);
        w.inflation += (w.targetInflation - w.inflation) * wAlpha;
        if (Math.abs(w.targetInflation - w.inflation) < 0.002) {
          w.inflation = w.targetInflation;
        }
      }

      // Advance implosion shockwave rings
      for (let i = state.shockwaves.length - 1; i >= 0; i -= 1) {
        const sw = state.shockwaves[i];
        sw.age += dt;
        if (sw.age >= sw.duration) {
          state.shockwaves.splice(i, 1);
        }
      }
    }

    // Foreground Narrative Gravity Wells (z = 1.0)
    const isNarrow = W < 640;
    const baseWellR = isNarrow
      ? clamp(Math.min(W * 0.114, H * 0.145), 40, 48)
      : clamp(Math.min(W * 0.135, H * 0.185), 54, 86);
    for (const w of state.wells) {
      w.x = w.nx * W + state.px * maxShiftX * 1.0;
      w.y = w.ny * H + state.py * maxShiftY * 1.0;
      w.fullR = baseWellR * w.radiusFactor;
      // 85% radius deflation down to honest 15% provenance core!
      w.currentR = w.fullR * (0.15 + 0.85 * w.inflation);
      w.eclipseR = w.fullR * (0.14 + 0.88 * w.inflation) * (0.2 + 0.8 * state.feedGravity);
      w.eclipsedStarCount = 0;

      // Guaranteed monotonic non-folding Einstein lens parameters (M < 8 * r0^2)
      const r0 = w.fullR * 0.62;
      w.softeningSq = r0 * r0;
      w.massPxSq = w.fullR * w.fullR * 0.86 * w.mass;
    }

    // Deep Invariant Plane Fixed Stars (z = 0.15)
    let totalWarpAccumulator = 0;
    for (const s of state.stars) {
      s.x = s.nx * W + state.px * maxShiftX * 0.15;
      s.y = s.ny * H + state.py * maxShiftY * 0.15;
      s.eclipseFactor = 0;
      s.eclipsedBy = null;

      let lensDx = 0;
      let lensDy = 0;
      for (const w of state.wells) {
        const dx = s.x - w.x;
        const dy = s.y - w.y;
        const dist = Math.hypot(dx, dy);

        // Gravitational lensing displacement at star position
        const activeMass = w.massPxSq * state.feedGravity * (0.015 + 0.985 * w.inflation * w.inflation);
        const scale = activeMass / (dist * dist + w.softeningSq);
        lensDx += dx * scale * 0.24;
        lensDy += dy * scale * 0.24;

        if (w.inflation > 0.18 && state.feedGravity > 0.08) {
          const occ = (1 - smoothstep(w.eclipseR * 0.3, w.eclipseR * 1.08, dist)) * w.inflation * state.feedGravity;
          if (occ > s.eclipseFactor) {
            s.eclipseFactor = occ;
            s.eclipsedBy = w;
          }
        }
      }

      s.apparentX = s.x + lensDx;
      s.apparentY = s.y + lensDy;
      s.eclipsed = s.eclipseFactor >= 0.36;
      if (s.eclipsed && s.eclipsedBy) {
        s.eclipsedBy.eclipsedStarCount += 1;
      }
      totalWarpAccumulator += Math.hypot(lensDx, lensDy);
    }

    // Aggregate live spacetime curvature metric (0..1)
    let massEnergy = 0;
    for (const w of state.wells) {
      massEnergy += w.inflation * w.inflation * w.mass;
    }
    const maxEnergy = state.wells.reduce((acc, w) => acc + w.mass, 0) || 1;
    state.meanWarp = clamp((massEnergy / maxEnergy) * state.feedGravity, 0, 1);

    // Sync compact DOM telemetry only when signature changes
    const sig = `${state.stars.map((s) => (s.eclipsed ? "1" : "0")).join("")}|${Math.round(state.meanWarp * 100)}|${Math.abs(state.px) > 0.04 || Math.abs(state.py) > 0.04 ? "1" : "0"}`;
    if (sig !== state.lastEclipsedSig) {
      state.lastEclipsedSig = sig;
      syncEditorialStrip(false);
    }
  }

  /**
   * Gravitational lens displacement Δr = Σ (M * d) / (|d|^2 + r0^2)
   * Returns displaced position + local strain & dominant chromatic tint.
   */
  function displaceGridPoint(x, y, theme = getTheme()) {
    let dxSum = 0;
    let dySum = 0;
    let strain = 0;
    let tintR = 0;
    let tintG = 0;
    let tintB = 0;
    let tintWeight = 0;

    const g = state.feedGravity;
    if (g > 0.005) {
      for (const w of state.wells) {
        const infSq = w.inflation * w.inflation;
        const m = w.massPxSq * g * (0.012 + 0.988 * infSq);
        if (m < 4) continue;
        const rx = x - w.x;
        const ry = y - w.y;
        const d2 = rx * rx + ry * ry;
        const factor = m / (d2 + w.softeningSq);
        const px = rx * factor;
        const py = ry * factor;
        dxSum += px;
        dySum += py;

        const mag = Math.hypot(px, py);
        const localStrain = mag / (w.fullR * 0.44);
        if (localStrain > 0.02) {
          strain += localStrain;
          const rgb = (theme.wells[w.palette] || theme.wells.vermilion).ringRgb;
          tintR += rgb[0] * localStrain;
          tintG += rgb[1] * localStrain;
          tintB += rgb[2] * localStrain;
          tintWeight += localStrain;
        }
      }
    }

    return {
      x: x + dxSum,
      y: y + dySum,
      strain: clamp(strain, 0, 1),
      rgb:
        tintWeight > 0.01
          ? [Math.round(tintR / tintWeight), Math.round(tintG / tintWeight), Math.round(tintB / tintWeight)]
          : theme.gridDefaultRgb
    };
  }

  /* ─── Editorial Strip & Controls Synchronization ─── */
  function syncActionButtons() {
    const anyInflated = state.wells.some((w) => w.targetInflation > 0.5);
    if (anyInflated) {
      dom.popToggleBtn.textContent = "Pop All Hype";
      dom.popToggleBtn.classList.add("obs-action-btn--primary");
      dom.popToggleBtn.classList.remove("obs-action-btn--restore");
    } else {
      dom.popToggleBtn.textContent = "Restore Storm";
      dom.popToggleBtn.classList.remove("obs-action-btn--primary");
      dom.popToggleBtn.classList.add("obs-action-btn--restore");
    }

    const shifted = Math.hypot(state.targetPx, state.targetPy) > 0.06;
    dom.recenterBtn.hidden = !shifted;
  }

  function syncEditorialStrip(rebuildStarButtons) {
    const eclipsed = state.stars.filter((s) => s.eclipsed).length;
    const revealed = state.stars.length - eclipsed;

    updateUmweltPanel();
    dom.eclipsedCount.textContent = String(eclipsed);
    dom.revealedCount.textContent = String(revealed);
    dom.warpReadout.textContent = `${Math.round(state.meanWarp * 100)}%`;

    const shifted = Math.hypot(state.targetPx, state.targetPy) > 0.06;
    dom.recenterBtn.hidden = !shifted;

    if (rebuildStarButtons) {
      dom.starIndex.innerHTML = "";
      for (const s of state.stars) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "star-index-btn";
        btn.dataset.starId = s.id;
        btn.textContent = s.shortLabel;
        btn.addEventListener("click", () => {
          selectStar(s.id, true);
        });
        dom.starIndex.appendChild(btn);
      }
    }

    const buttons = dom.starIndex.querySelectorAll(".star-index-btn");
    for (const btn of buttons) {
      const star = state.stars.find((s) => s.id === btn.dataset.starId);
      if (!star) continue;
      btn.dataset.state = star.eclipsed ? "eclipsed" : "revealed";
      btn.dataset.lens = star.lens;
      btn.dataset.umwelt = starInUmwelt(star, state.observerFilter) ? "in" : "out";
      btn.setAttribute("aria-current", star.id === state.selectedStarId ? "true" : "false");
    }

    const activeStar =
      state.stars.find((s) => s.id === state.selectedStarId) ||
      state.stars.find((s) => !s.eclipsed) ||
      state.stars[0];

    if (activeStar) {
      const lensInfo = LENS_META[activeStar.lens] || LENS_META.agency;
      dom.evidenceStatus.dataset.state = activeStar.eclipsed ? "eclipsed" : "revealed";
      const isAgencyEmpirical = activeStar.lens === "agency";
      dom.evidenceStatus.textContent = activeStar.eclipsed
        ? "ECLIPSED NODE · PEEK OR DEFLATE WELL"
        : isAgencyEmpirical
          ? "REVEALED PRIMARY STAR · z = 0.15"
          : `SCENARIO NODE · GROUNDED IN ${String(activeStar.evidence.org || "BRIEF").toUpperCase()} · z = 0.15`;
      dom.evidenceLens.dataset.lens = activeStar.lens;
      dom.evidenceLens.textContent = starInUmwelt(activeStar, state.observerFilter)
        ? lensInfo.tag
        : `${lensInfo.tag} · OUTSIDE ${FILTER_LABELS[state.observerFilter].toUpperCase()} UMWELT`;
      dom.evidenceTitle.textContent = activeStar.label;
      dom.evidenceQuote.textContent = `“${activeStar.evidence.quote}”`;
      dom.evidenceAttribution.textContent = activeStar.evidence.attribution;
      dom.evidenceLink.href = activeStar.evidence.url;
      dom.evidenceLink.textContent = `${activeStar.evidence.org} ↗`;

      if (dom.evidenceReceipts) {
        const receipts = collectCaseReceipts(state.caseObj, activeStar);
        dom.evidenceReceipts.textContent = "";
        const lbl = document.createElement("span");
        lbl.className = "receipts-label";
        lbl.textContent = "Receipts:";
        dom.evidenceReceipts.appendChild(lbl);
        for (const r of receipts) {
          const a = document.createElement("a");
          a.className = "receipt-chip";
          a.href = r.url;
          a.target = "_blank";
          a.rel = "noreferrer";
          a.dataset.active = r.active ? "true" : "false";
          a.textContent = `${r.org} ↗`;
          dom.evidenceReceipts.appendChild(a);
        }
      }
    }
  }

  function selectStar(starId, playSound = false) {
    const star = state.stars.find((s) => s.id === starId);
    if (!star) return;
    state.selectedStarId = star.id;
    if (playSound) audio.playStarSelect();
    syncEditorialStrip(false);
    renderFrame();
  }

  /* ─── Puncture / Deflate Interaction ─── */
  function toggleWell(well, { forceTarget = null, silent = false } = {}) {
    const next = forceTarget !== null ? forceTarget : well.targetInflation > 0.5 ? 0 : 1;
    if (next === well.targetInflation) return;
    well.targetInflation = next;

    if (next === 0) {
      if (!state.reducedMotion) {
        state.shockwaves.push({
          x: well.x,
          y: well.y,
          startR: well.currentR,
          endR: well.fullR * 1.62,
          palette: well.palette,
          age: 0,
          duration: 0.44
        });
      }
      state.lastCollapsedId = well.id;
      if (!silent) audio.playDeflate();

      // Auto-select the closest newly revealed star under this well so the user immediately reads its evidence
      let nearest = null;
      let nearestDist = Infinity;
      for (const s of state.stars) {
        const d = Math.hypot(s.x - well.x, s.y - well.y);
        if (d < nearestDist) {
          nearestDist = d;
          nearest = s;
        }
      }
      if (nearest) {
        state.selectedStarId = nearest.id;
      }
    } else if (!silent) {
      audio.playRestore();
    }

    if (state.wells.every((w) => w.targetInflation <= 0.5)) {
      setFeedGravity(0);
    } else if (next === 1 && state.feedGravity < 0.2) {
      setFeedGravity(1);
    }

    syncActionButtons();
    updateKinematics(0.001);
    syncEditorialStrip(false);
    ensureLoopRunning();
  }

  function toggleAllHype() {
    const anyInflated = state.wells.some((w) => w.targetInflation > 0.5);
    const next = anyInflated ? 0 : 1;
    for (let i = 0; i < state.wells.length; i += 1) {
      toggleWell(state.wells[i], { forceTarget: next, silent: i > 0 });
    }
    if (next === 0) setFeedGravity(0);
    else if (state.feedGravity < 0.2) setFeedGravity(1);
    syncActionButtons();
    syncEditorialStrip(false);
    ensureLoopRunning();
  }

  /* ─── 60fps Dual-Palette Celestial Broadsheet & Observatory Renderer ─── */
  function renderFrame() {
    const { width: W, height: H, dpr } = state;
    const theme = getTheme();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // 1. Archival Rag-Paper Broadsheet (#f3efe4) or Nocturnal Observatory Backdrop
    const bgGrad = ctx.createRadialGradient(W * 0.5, H * 0.46, 20, W * 0.5, H * 0.5, Math.max(W, H) * 0.72);
    bgGrad.addColorStop(0, theme.bgCenter);
    bgGrad.addColorStop(0.62, theme.bgMid);
    bgGrad.addColorStop(1, theme.bgEdge);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle engraved plate border rule on archival paper
    if (theme.isPaper) {
      ctx.save();
      ctx.strokeStyle = theme.frameRule;
      ctx.lineWidth = 1;
      ctx.strokeRect(8.5, 8.5, W - 17, H - 34);
      ctx.restore();
    }

    // 2. Deep Background Dust Starfield (z = 0.04) & Astrolabe Meridian Rings (z = 0.08)
    drawBackgroundCosmos(W, H, theme);

    // 3. Real-Time Warped Spacetime Lensing Grid
    drawSpacetimeLensingGrid(W, H, theme);

    // 4. Antique-Gold Invariant Triangulation Sightlines between Revealed Primary Stars
    drawTriangulationSightlines(W, H, theme);

    // 5. Deep Invariant Primary-Source Fixed Stars (z = 0.15)
    drawPrimaryFixedStars(W, H, theme);

    // 6. Foreground Eclipsing Narrative Gravity Wells (z = 1.0) & Einstein Lensing Rings
    drawGravityWells(W, H, theme);

    // 7. Implosion Shockwave Rings
    drawShockwaves(theme);

    // 8. Zero-Overlap Sightline-Clear Label Placement Pass (Opaque Pill Scrims)
    drawCollisionFreeLabels(W, H, theme);

    // 9. Live Bottom-Edge Azimuth Parallax Compass (DM Mono)
    drawAzimuthCompass(W, H, theme);
  }

  function drawBackgroundCosmos(W, H, theme) {
    const { maxShiftX, maxShiftY } = computeFieldShift();

    // Subtle astrolabe celestial circles (z = 0.08)
    const cx = W * 0.5 + state.px * maxShiftX * 0.08;
    const cy = H * 0.51 + state.py * maxShiftY * 0.08;
    const rOuter = Math.min(W, H) * 0.43;
    const rInner = rOuter * 0.58;

    ctx.save();
    ctx.strokeStyle = theme.meridianStroke;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = theme.meridianInnerStroke;
    ctx.setLineDash([2, 6]);
    ctx.beginPath();
    ctx.arc(cx, cy, rInner, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Fine equatorial degree ticks on outer meridian
    ctx.strokeStyle = theme.meridianTick;
    for (let deg = 0; deg < 360; deg += 15) {
      const a = (deg * Math.PI) / 180;
      const tick = deg % 90 === 0 ? 9 : deg % 45 === 0 ? 5 : 2.5;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * (rOuter - tick), cy + Math.sin(a) * (rOuter - tick));
      ctx.lineTo(cx + Math.cos(a) * (rOuter + 1), cy + Math.sin(a) * (rOuter + 1));
      ctx.stroke();
    }

    // Background distant star dust (z = 0.04)
    const shiftX = state.px * maxShiftX * 0.04;
    const shiftY = state.py * maxShiftY * 0.04;
    const [wr, wg, wb] = theme.dustWarm;
    const [cr, cg, cb] = theme.dustCool;
    for (const d of state.dustStars) {
      const x = d.nx * W + shiftX;
      const y = d.ny * H + shiftY;
      if (y > H - 30) continue;
      const shimmer = state.reducedMotion ? 1 : 0.85 + 0.15 * Math.sin(state.time * 0.9 + d.phase);
      const a = d.alpha * shimmer * theme.dustAlphaScale;
      ctx.fillStyle = d.warm
        ? `rgba(${wr}, ${wg}, ${wb}, ${a.toFixed(3)})`
        : `rgba(${cr}, ${cg}, ${cb}, ${a.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(x, y, theme.isPaper ? Math.max(0.55, d.r * 0.88) : d.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawSpacetimeLensingGrid(W, H, theme) {
    const isNarrow = W < 640;
    const spacing = isNarrow ? 44 : 56;
    const step = isNarrow ? 15 : 16;
    const gridBottom = H - 28;

    const cols = Math.ceil(W / spacing) + 2;
    const rows = Math.ceil(gridBottom / spacing) + 2;
    const offsetX = ((W % spacing) * 0.5) - spacing;
    const offsetY = ((gridBottom % spacing) * 0.5) - spacing;

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, W, gridBottom);
    ctx.clip();

    // Helper to stroke a single lensed coordinate curve with strain-tinted segments
    const strokeLensedLine = (x0, y0, x1, y1, isMajor) => {
      const totalDist = Math.hypot(x1 - x0, y1 - y0);
      const segments = Math.max(8, Math.ceil(totalDist / step));
      let prev = displaceGridPoint(x0, y0, theme);

      for (let i = 1; i <= segments; i += 1) {
        const t = i / segments;
        const curr = displaceGridPoint(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, theme);
        const segStrain = Math.max(prev.strain, curr.strain);

        if (segStrain > 0.08) {
          const a = (isMajor ? theme.gridStrainBase : theme.gridStrainBase * 0.72) + segStrain * theme.gridStrainGain;
          const [r, g, b] = curr.rgb;
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${Math.min(0.86, a).toFixed(3)})`;
          ctx.lineWidth = isMajor ? 1.2 : 0.9;
        } else {
          ctx.strokeStyle = isMajor ? theme.gridMajor : theme.gridMinor;
          ctx.lineWidth = isMajor ? 0.95 : 0.65;
        }

        ctx.beginPath();
        ctx.moveTo(prev.x, prev.y);
        ctx.lineTo(curr.x, curr.y);
        ctx.stroke();
        prev = curr;
      }
    };

    // Vertical right-ascension lines
    for (let c = 0; c <= cols; c += 1) {
      const x = offsetX + c * spacing;
      strokeLensedLine(x, -24, x, gridBottom + 24, c % 3 === 0);
    }

    // Horizontal declination lines
    for (let r = 0; r <= rows; r += 1) {
      const y = offsetY + r * spacing;
      strokeLensedLine(-24, y, W + 24, y, r % 3 === 0);
    }

    ctx.restore();
  }

  function drawTriangulationSightlines(W, H, theme) {
    const revealed = state.stars.filter((s) => !s.eclipsed);
    state.triangulationLinks = 0;
    state.sightEdges = [];
    if (state.observerFilter !== "triangulate" || revealed.length < 2) return;

    // Build clean non-hairball triangulation graph: each revealed star connects to up to 2 nearest revealed stars
    const edgeMap = new Map();
    for (let i = 0; i < revealed.length; i += 1) {
      const a = revealed[i];
      const neighbors = revealed
        .filter((b) => b.id !== a.id)
        .map((b) => ({ star: b, dist: Math.hypot(b.x - a.x, b.y - a.y) * (b.lens === a.lens ? 2.2 : 1) }))
        .sort((u, v) => u.dist - v.dist)
        .slice(0, revealed.length >= 4 ? 2 : 1);

      for (const n of neighbors) {
        const key = a.id < n.star.id ? `${a.id}|${n.star.id}` : `${n.star.id}|${a.id}`;
        if (!edgeMap.has(key)) {
          edgeMap.set(key, [a, n.star, n.dist]);
        }
      }
    }

    const edges = [...edgeMap.values()];
    state.sightEdges = edges.map(([a, b]) => [a.x, a.y, b.x, b.y]);
    state.triangulationLinks = edges.length;
    const completeness = revealed.length / state.stars.length;
    const baseAlpha = theme.sightAlphaMin + completeness * theme.sightAlphaGain;
    const [gr, gg, gb] = theme.sightGlow;
    const [lr, lg, lb] = theme.sightLine;

    ctx.save();
    for (const [a, b] of edges) {
      // Subtle engraved antique-gold shoulder stroke when sky clears (zero neon bloom)
      if (completeness >= 0.65) {
        ctx.strokeStyle = `rgba(${gr}, ${gg}, ${gb}, ${(baseAlpha * theme.sightGlowScale).toFixed(3)})`;
        ctx.lineWidth = theme.isPaper ? 2.8 : 3.2;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Crisp lithograph antique-gold sightline
      ctx.strokeStyle = `rgba(${lr}, ${lg}, ${lb}, ${Math.min(0.95, baseAlpha).toFixed(3)})`;
      ctx.lineWidth = theme.sightWidth;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();

      // Delicate surveyor midpoint diamond tick
      const mx = (a.x + b.x) * 0.5;
      const my = (a.y + b.y) * 0.5;
      ctx.fillStyle = `rgba(${lr}, ${lg}, ${lb}, ${Math.min(0.98, baseAlpha * 0.96).toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(mx, my - 2.6);
      ctx.lineTo(mx + 2.6, my);
      ctx.lineTo(mx, my + 2.6);
      ctx.lineTo(mx - 2.6, my);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function drawPrimaryFixedStars(W, H, theme) {
    const [sr, sg, sb] = theme.starSpike;
    const [dr, dg, db] = theme.starDiagSpike;
    const [cr, cg, cb] = theme.starCore;
    const [gpR, gpG, gpB] = theme.einsteinGhostPrimary;
    const [gsR, gsG, gsB] = theme.einsteinGhostSecondary;

    ctx.save();
    for (const s of state.stars) {
      const lensRingColor = theme.lensRing[s.lens] || theme.lensRing.agency;
      let visibility = clamp(1 - s.eclipseFactor * 0.84, 0.14, 1);
      if (!starInUmwelt(s, state.observerFilter)) visibility *= 0.24;
      const isSelected = s.id === state.selectedStarId;
      const isHovered = s.id === state.hoverStarId;

      // When eclipsed behind an active well, project curved Einstein-arc lensed ghosts onto the well's Einstein ring
      if (s.eclipseFactor > 0.22 && s.eclipsedBy && s.eclipsedBy.inflation > 0.3 && state.feedGravity > 0.15) {
        const w = s.eclipsedBy;
        const ang = Math.atan2(s.y - w.y, s.x - w.x);
        const arcSpan = 0.3 + s.eclipseFactor * 0.38;
        const ringR = w.currentR * 0.94;
        ctx.strokeStyle = `rgba(${gpR}, ${gpG}, ${gpB}, ${(0.34 + s.eclipseFactor * 0.44).toFixed(3)})`;
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.arc(w.x, w.y, ringR, ang - arcSpan * 0.5, ang + arcSpan * 0.5);
        ctx.stroke();

        // Opposite counter-image arc (authentic gravitational lensing double image)
        ctx.strokeStyle = `rgba(${gsR}, ${gsG}, ${gsB}, ${(0.24 + s.eclipseFactor * 0.32).toFixed(3)})`;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.arc(w.x, w.y, ringR * 0.87, ang + Math.PI - arcSpan * 0.38, ang + Math.PI + arcSpan * 0.38);
        ctx.stroke();
      }

      const sx = s.apparentX;
      const sy = s.apparentY;
      const coreR = (3.1 + s.magnitude * 2.1) * (isSelected ? 1.2 : 1);
      const spikeLen = (10 + s.magnitude * 8.5) * visibility * (isSelected || isHovered ? 1.25 : 1);

      // Subtle paper clearance halo (archival) or nocturnal corona (night) — zero neon bloom
      const glowR = coreR * (theme.isPaper ? 3.8 : 4.8);
      const halo = ctx.createRadialGradient(sx, sy, 0.5, sx, sy, glowR);
      halo.addColorStop(0, theme.starHaloClear);
      halo.addColorStop(0.45, theme.starHaloMid);
      halo.addColorStop(1, theme.starHaloRim);
      ctx.save();
      ctx.globalAlpha = visibility;
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(sx, sy, glowR, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Copperplate 4-point astronomical diffraction spikes
      ctx.strokeStyle = `rgba(${sr}, ${sg}, ${sb}, ${(0.84 * visibility).toFixed(3)})`;
      ctx.lineWidth = theme.isPaper ? 1.15 : 1.0;
      ctx.beginPath();
      ctx.moveTo(sx - spikeLen, sy);
      ctx.lineTo(sx + spikeLen, sy);
      ctx.moveTo(sx, sy - spikeLen);
      ctx.lineTo(sx, sy + spikeLen);
      ctx.stroke();

      // Secondary delicate 45-degree micro-spikes
      const diag = spikeLen * 0.44;
      ctx.strokeStyle = `rgba(${dr}, ${dg}, ${db}, ${(0.62 * visibility).toFixed(3)})`;
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(sx - diag, sy - diag);
      ctx.lineTo(sx + diag, sy + diag);
      ctx.moveTo(sx + diag, sy - diag);
      ctx.lineTo(sx - diag, sy + diag);
      ctx.stroke();

      // Lens-coded concentric magnitude ring (Prussian Agency / Verdigris Field / Gold Ground)
      ctx.strokeStyle = lensRingColor;
      ctx.globalAlpha = Math.min(1, 0.96 * visibility);
      ctx.lineWidth = theme.isPaper ? 2.2 : 2.0;
      ctx.beginPath();
      ctx.arc(sx, sy, coreR + 3.4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;

      // Crisp engraved Prussian (paper) or ivory (night) star nucleus
      ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${(0.96 * visibility).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, coreR, 0, Math.PI * 2);
      ctx.fill();

      // Classic Uranometria copperplate pinpoint glint at center of Prussian star
      if (theme.starPinpoint && visibility > 0.35) {
        ctx.fillStyle = theme.starPinpoint;
        ctx.beginPath();
        ctx.arc(sx, sy, Math.max(1.1, coreR * 0.32), 0, Math.PI * 2);
        ctx.fill();
      }

      // Antique-gold observatory target reticle on selected or hovered star
      if ((isSelected || isHovered) && !s.eclipsed) {
        const retR = coreR + 10.5;
        ctx.strokeStyle = isSelected ? theme.starReticleSelected : theme.starReticleHover;
        ctx.lineWidth = isSelected ? 1.25 : 1;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.arc(sx, sy, retR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }
    ctx.restore();
  }

  function drawGravityWells(W, H, theme) {
    const isNarrow = W < 640;
    ctx.save();

    for (const w of state.wells) {
      const pal = theme.wells[w.palette] || theme.wells.vermilion;
      const isHovered = w.id === state.hoverWellId;
      const pulse = state.reducedMotion ? 0 : Math.sin(state.time * 1.9 + w.phaseOffset);
      const r = w.currentR * (1 + pulse * 0.015 * w.inflation * state.feedGravity);
      const g = 0.25 + 0.75 * state.feedGravity;
      const [fcR, fcG, fcB] = pal.fillCenter;
      const [fmR, fmG, fmB] = pal.fillMid;

      if (w.inflation > 0.28) {
        // ─── INFLATED FOREGROUND GRAVITY WELL ───
        // 1. Subtle outer refractive engraving wash (zero neon bloom)
        const outerGrad = ctx.createRadialGradient(w.x, w.y, r * 0.72, w.x, w.y, r * 1.28);
        outerGrad.addColorStop(
          0,
          `rgba(${pal.ringRgb.join(",")}, ${((theme.isPaper ? 0.14 : 0.20) * w.inflation * g).toFixed(3)})`
        );
        outerGrad.addColorStop(
          0.65,
          `rgba(${pal.ringRgb.join(",")}, ${((theme.isPaper ? 0.05 : 0.08) * w.inflation * g).toFixed(3)})`
        );
        outerGrad.addColorStop(1, `rgba(${pal.ringRgb.join(",")}, 0)`);
        ctx.fillStyle = outerGrad;
        ctx.beginPath();
        ctx.arc(w.x, w.y, r * 1.28, 0, Math.PI * 2);
        ctx.fill();

        // 2. Eclipsing lens disc (archival blush vellum on paper; deep smoked interior on night)
        const bodyGrad = ctx.createRadialGradient(w.x - r * 0.16, w.y - r * 0.18, r * 0.08, w.x, w.y, r);
        const centerA = (theme.isPaper ? 0.94 : 0.88) * w.inflation * g;
        const midA = (theme.isPaper ? 0.88 : 0.78) * w.inflation * g;
        bodyGrad.addColorStop(0, `rgba(${fcR}, ${fcG}, ${fcB}, ${centerA.toFixed(3)})`);
        bodyGrad.addColorStop(0.76, `rgba(${fmR}, ${fmG}, ${fmB}, ${midA.toFixed(3)})`);
        bodyGrad.addColorStop(1, `rgba(${pal.ringRgb.join(",")}, ${((theme.isPaper ? 0.18 : 0.24) * w.inflation * g).toFixed(3)})`);
        ctx.fillStyle = bodyGrad;
        ctx.beginPath();
        ctx.arc(w.x, w.y, r, 0, Math.PI * 2);
        ctx.fill();

        // 3. Concentric engraved gravitational potential contour inside well
        ctx.strokeStyle = `rgba(${pal.ringRgb.join(",")}, ${((theme.isPaper ? 0.24 : 0.20) * w.inflation * g).toFixed(3)})`;
        ctx.lineWidth = 0.85;
        ctx.setLineDash(theme.isPaper ? [3, 4] : []);
        ctx.beginPath();
        ctx.arc(w.x, w.y, r * 0.76, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // 4. Concentric Einstein Lensing Rings + Caustic Arcs
        ctx.strokeStyle = pal.halo;
        ctx.globalAlpha = (theme.isPaper ? 0.24 : 0.32) * w.inflation * g;
        ctx.lineWidth = 0.95;
        ctx.beginPath();
        ctx.arc(w.x, w.y, r * 1.07, 0, Math.PI * 2);
        ctx.stroke();

        // Main vermilion / plum / amber Einstein ring
        ctx.strokeStyle = pal.ring;
        ctx.globalAlpha = (isHovered ? 0.98 : theme.isPaper ? 0.90 : 0.82) * w.inflation * g;
        ctx.lineWidth = isHovered ? 2.3 : theme.isPaper ? 1.85 : 1.5;
        ctx.beginPath();
        ctx.arc(w.x, w.y, r, 0, Math.PI * 2);
        ctx.stroke();

        // Inner antique-gold refractive caustic ring
        ctx.strokeStyle = pal.secondary;
        ctx.globalAlpha = (theme.isPaper ? 0.56 : 0.48) * w.inflation * g;
        ctx.lineWidth = 1.0;
        ctx.beginPath();
        ctx.arc(w.x, w.y, r * 0.91, 0, Math.PI * 2);
        ctx.stroke();

        // Rotating caustic arc highlights along Einstein ring
        const rot = state.reducedMotion ? w.phaseOffset : state.time * 0.26 + w.phaseOffset;
        ctx.strokeStyle = theme.isPaper ? pal.ink : theme.wellCaustic;
        ctx.globalAlpha = (theme.isPaper ? 0.65 : 0.58) * w.inflation * g;
        ctx.lineWidth = 1.9;
        ctx.beginPath();
        ctx.arc(w.x, w.y, r * 1.01, rot, rot + 0.72);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w.x, w.y, r * 0.99, rot + Math.PI, rot + Math.PI + 0.52);
        ctx.stroke();

        // Hover puncture crosshair ring
        if (isHovered) {
          ctx.strokeStyle = theme.wellHoverRing;
          ctx.globalAlpha = 0.88;
          ctx.lineWidth = 1.1;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.arc(w.x, w.y, r + 8, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
        }
        ctx.globalAlpha = 1;

        // 5. Crisp Broadsheet Interior Typography (>= 7.3:1 WCAG AAA contrast!)
        const textAlpha = smoothstep(0.38, 0.78, w.inflation);
        if (textAlpha > 0.05) {
          ctx.save();
          ctx.globalAlpha = textAlpha;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";

          const maxTextW = r * 1.64;
          const kickerText = w.shellId === "ai" ? "L4 · SYNTHETIC AI" : "L4 · VIRAL FEED";
          ctx.font = `500 ${isNarrow ? 7.5 : 8.5}px "DM Mono", monospace`;
          ctx.fillStyle = pal.ink;
          ctx.fillText(kickerText, w.x, w.y - (isNarrow ? 15 : 21), maxTextW);

          // Main well title (wrap gently to 2 lines if needed)
          const titleFontSize = isNarrow ? 10.5 : 13;
          ctx.font = `500 ${titleFontSize}px "Newsreader", Georgia, serif`;
          ctx.fillStyle = theme.wellTitleText;
          const titleLines = wrapTwoLines(ctx, w.label, maxTextW);
          if (titleLines.length === 1) {
            ctx.fillText(titleLines[0], w.x, w.y - 1, maxTextW);
          } else {
            ctx.fillText(titleLines[0], w.x, w.y - (isNarrow ? 5 : 6), maxTextW);
            ctx.fillText(titleLines[1], w.x, w.y + (isNarrow ? 6 : 8), maxTextW);
          }

          // Subtle live eclipse + tap-to-deflate cue
          const cueText = isHovered
            ? "CLICK TO PUNCTURE"
            : w.eclipsedStarCount > 0 && !isNarrow
              ? `${w.eclipsedStarCount} ECLIPSED · TAP TO DEFLATE`
              : "TAP TO DEFLATE";
          ctx.font = `500 ${isNarrow ? 7.2 : 8.0}px "DM Mono", monospace`;
          ctx.fillStyle = isHovered ? theme.wellCueHover : theme.wellCueText;
          ctx.fillText(cueText, w.x, w.y + (isNarrow ? 17 : 25), maxTextW);
          ctx.restore();
        }
      } else {
        // ─── DEFLATED TINY HONEST PROVENANCE CORE (85% COLLAPSED) ───
        const coreR = Math.max(8, r);

        ctx.strokeStyle = theme.isPaper ? pal.ink : pal.ring;
        ctx.globalAlpha = isHovered ? 0.98 : 0.78;
        ctx.lineWidth = 1.2;
        ctx.setLineDash([2.5, 2.5]);
        ctx.beginPath();
        ctx.arc(w.x, w.y, coreR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Tiny collapsed interior speck
        ctx.fillStyle = `rgba(${pal.ringRgb.join(",")}, ${theme.isPaper ? 0.16 : 0.24})`;
        ctx.beginPath();
        ctx.arc(w.x, w.y, coreR * 0.72, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = theme.isPaper ? pal.ink : pal.ring;
        ctx.globalAlpha = 0.95;
        ctx.beginPath();
        ctx.arc(w.x, w.y, 2.5, 0, Math.PI * 2);
        ctx.fill();

        // Tiny cross tick indicating deflated source seed
        ctx.strokeStyle = theme.wellCrossTick;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(w.x - 5, w.y);
        ctx.lineTo(w.x + 5, w.y);
        ctx.moveTo(w.x, w.y - 5);
        ctx.lineTo(w.x, w.y + 5);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
    }

    ctx.restore();
  }

  function drawShockwaves(theme) {
    if (!state.shockwaves.length) return;
    const [sgR, sgG, sgB] = theme.shockwaveGold;
    ctx.save();
    for (const sw of state.shockwaves) {
      const t = clamp(sw.age / sw.duration, 0, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      const r = sw.startR + (sw.endR - sw.startR) * ease;
      const alpha = (1 - t) * 0.78;
      const pal = theme.wells[sw.palette] || theme.wells.vermilion;

      ctx.strokeStyle = `rgba(${pal.ringRgb.join(",")}, ${alpha.toFixed(3)})`;
      ctx.lineWidth = 1.7 * (1 - t * 0.55);
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, r, 0, Math.PI * 2);
      ctx.stroke();

      // Secondary antique-gold release halo
      ctx.strokeStyle = `rgba(${sgR}, ${sgG}, ${sgB}, ${(alpha * 0.68).toFixed(3)})`;
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, r * 0.84, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  function wrapTwoLines(context, text, maxWidth) {
    if (context.measureText(text).width <= maxWidth) return [text];
    const words = text.split(" ");
    if (words.length < 2) return [text];
    let bestSplit = 1;
    let bestScore = Infinity;
    for (let i = 1; i < words.length; i += 1) {
      const l1 = words.slice(0, i).join(" ");
      const l2 = words.slice(i).join(" ");
      const w1 = context.measureText(l1).width;
      const w2 = context.measureText(l2).width;
      const score = Math.max(w1, w2) + Math.abs(w1 - w2) * 0.35;
      if (score < bestScore) {
        bestScore = score;
        bestSplit = i;
      }
    }
    return [words.slice(0, bestSplit).join(" "), words.slice(bestSplit).join(" ")];
  }

  /**
   * Algorithmic AABB collision-free & sightline-aware label placement solver.
   * Guarantees ZERO overlapping star labels or deflated provenance callouts,
   * routes labels away from constellation sightlines, and shields every label
   * with a crisp opaque pill scrim (#f3efe4 in Archival / #12141a in Night).
   */
  function drawCollisionFreeLabels(W, H, theme) {
    const isNarrow = W < 640;
    const padX = 12;
    const topSafeY = isNarrow ? 88 : 66;
    const bottomSafeY = H - 32;

    const obstacles = [];
    const placedLabels = [];

    // Reserve inflated gravity well interiors, revealed star nuclei, and deflated core marks as obstacles
    for (const w of state.wells) {
      if (w.inflation > 0.32) {
        const half = w.currentR * 0.86;
        obstacles.push({ x: w.x - half, y: w.y - half, w: half * 2, h: half * 2 });
      } else {
        const corePad = Math.max(12, w.currentR + 4);
        obstacles.push({ x: w.x - corePad, y: w.y - corePad, w: corePad * 2, h: corePad * 2 });
      }
    }
    for (const s of state.stars) {
      if (!s.eclipsed) {
        const starPad = isNarrow ? 14 : 17;
        obstacles.push({
          x: s.apparentX - starPad,
          y: s.apparentY - starPad,
          w: starPad * 2,
          h: starPad * 2
        });
      }
    }

    const findNonOverlappingBox = (anchorX, anchorY, boxW, boxH, offsetR, preferDir = null, avoidSightlines = true) => {
      const baseCandidates = [
        { x: anchorX - boxW * 0.5, y: anchorY + offsetR, dx: 0, dy: 1 },
        { x: anchorX - boxW * 0.5, y: anchorY - offsetR - boxH, dx: 0, dy: -1 },
        { x: anchorX + offsetR, y: anchorY - boxH * 0.5, dx: 1, dy: 0 },
        { x: anchorX - offsetR - boxW, y: anchorY - boxH * 0.5, dx: -1, dy: 0 },
        { x: anchorX + offsetR * 0.72, y: anchorY + offsetR * 0.72, dx: 0.7, dy: 0.7 },
        { x: anchorX + offsetR * 0.72, y: anchorY - offsetR * 0.72 - boxH, dx: 0.7, dy: -0.7 },
        { x: anchorX - offsetR * 0.72 - boxW, y: anchorY + offsetR * 0.72, dx: -0.7, dy: 0.7 },
        { x: anchorX - offsetR * 0.72 - boxW, y: anchorY - offsetR * 0.72 - boxH, dx: -0.7, dy: -0.7 }
      ];

      const candidates = preferDir
        ? [...baseCandidates].sort((a, b) => (b.dx * preferDir.x + b.dy * preferDir.y) - (a.dx * preferDir.x + a.dy * preferDir.y))
        : baseCandidates;

      const makeRect = (x, y) => ({
        x: clamp(x, padX, Math.max(padX, W - padX - boxW)),
        y: clamp(y, topSafeY, Math.max(topSafeY, bottomSafeY - boxH)),
        w: boxW,
        h: boxH
      });

      const isClear = (rect, checkSightline, obsPad = 2) => {
        if (placedLabels.some((p) => rectsOverlap(rect, p, 4))) return false;
        if (obstacles.some((o) => rectsOverlap(rect, o, obsPad))) return false;
        if (checkSightline && labelHitsSightline(rect)) return false;
        return true;
      };

      // Pass 1: Ideal radial spot with ZERO label, obstacle, AND sightline collision
      if (avoidSightlines) {
        for (const c of candidates) {
          const rect = makeRect(c.x, c.y);
          if (isClear(rect, true, 2)) return rect;
        }
        // Pass 2: Gentle nearby nudge that remains completely clear of sightlines
        for (let step = 1; step <= 5; step += 1) {
          const dy = step * 16;
          for (const dir of [1, -1]) {
            for (const dx of [0, 30, -30, 62, -62]) {
              const rect = makeRect(anchorX - boxW * 0.5 + dx, anchorY + dir * (offsetR + dy) - (dir < 0 ? boxH : 0));
              if (isClear(rect, true, 1)) return rect;
            }
          }
        }
      }

      // Pass 3: Closest obstacle-free radial spot (opaque pill scrim shields text cleanly)
      for (const c of candidates) {
        const rect = makeRect(c.x, c.y);
        if (isClear(rect, false, 2)) return rect;
      }

      // Pass 4: Wider obstacle-free search
      for (let step = 1; step <= 10; step += 1) {
        const dy = step * 16;
        for (const dir of [1, -1]) {
          for (const dx of [0, 32, -32, 68, -68]) {
            const rect = makeRect(anchorX - boxW * 0.5 + dx, anchorY + dir * (offsetR + dy) - (dir < 0 ? boxH : 0));
            if (isClear(rect, false, 1)) return rect;
          }
        }
      }

      // Pass 5: Strictly zero label-to-label collision anywhere in safe field
      for (let y = topSafeY; y <= bottomSafeY - boxH; y += boxH + 5) {
        for (const xTry of [
          clamp(anchorX - boxW * 0.5, padX, Math.max(padX, W - padX - boxW)),
          padX,
          Math.max(padX, W - padX - boxW)
        ]) {
          const rect = { x: xTry, y, w: boxW, h: boxH };
          if (!placedLabels.some((p) => rectsOverlap(rect, p, 3))) return rect;
        }
      }
      return null;
    };

    ctx.save();

    // 1. Place Revealed Primary-Source Fixed Star Labels (selected first, then highest magnitude)
    const revealedStars = state.stars
      .filter((s) => !s.eclipsed)
      .sort((a, b) => {
        if (a.id === state.selectedStarId) return -1;
        if (b.id === state.selectedStarId) return 1;
        return b.magnitude - a.magnitude;
      });

    const starFont = isNarrow ? '500 10.5px "DM Sans", sans-serif' : '500 12px "DM Sans", sans-serif';
    const metaFont = isNarrow ? '500 8px "DM Mono", monospace' : '500 8.5px "DM Mono", monospace';

    for (const s of revealedStars) {
      const text = isNarrow ? s.shortLabel : s.label;
      const lensInfo = LENS_META[s.lens] || LENS_META.agency;
      const isSelected = s.id === state.selectedStarId;

      ctx.font = starFont;
      const textW = ctx.measureText(text).width;
      ctx.font = metaFont;
      const subW = ctx.measureText(lensInfo.short).width;

      const boxW = Math.ceil(Math.max(textW, subW) + 16);
      const boxH = isNarrow ? 26 : 30;
      const rect = findNonOverlappingBox(s.apparentX, s.apparentY, boxW, boxH, isNarrow ? 14 : 17, null, true);
      if (!rect) continue;

      placedLabels.push(rect);

      // Subtle hairline leader if nudged away from star (drawn BEFORE opaque pill scrim)
      const cx = rect.x + rect.w * 0.5;
      const cy = rect.y + rect.h * 0.5;
      if (Math.hypot(cx - s.apparentX, cy - s.apparentY) > 25) {
        ctx.strokeStyle = theme.labelLeader;
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        ctx.moveTo(s.apparentX, s.apparentY);
        ctx.lineTo(cx, rect.y + (cy > s.apparentY ? 0 : rect.h));
        ctx.stroke();
      }

      // Opaque rag-paper (#f3efe4) or dark-slate pill scrim so sightlines NEVER slash through label text
      drawRoundedRect(ctx, rect.x, rect.y, rect.w, rect.h, 3);
      ctx.fillStyle = theme.labelPillBg;
      ctx.fill();
      ctx.strokeStyle = isSelected ? theme.labelPillSelectedBorder : theme.labelPillBorder;
      ctx.lineWidth = isSelected ? 1.25 : 0.85;
      ctx.stroke();

      // Selected hairline antique-gold accent bar on left edge
      if (isSelected) {
        ctx.fillStyle = theme.labelAccentSelected;
        ctx.fillRect(rect.x + 1, rect.y + 3, 2.2, rect.h - 6);
      }

      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.font = starFont;
      ctx.fillStyle = isSelected ? theme.labelTitleSelected : theme.labelTitle;
      ctx.fillText(text, rect.x + 8, rect.y + 3);

      // High-contrast (>= 7.3:1 WCAG AAA) AGENCY / FIELD / GROUND sublabel at full opacity
      ctx.font = metaFont;
      ctx.fillStyle = theme.lensText[s.lens] || theme.lensText.agency;
      ctx.fillText(lensInfo.short, rect.x + 8, rect.y + (isNarrow ? 15 : 17.5));
    }

    // 2. Place Deflated Provenance Core Labels ("Collapsed: ...") with opaque pill scrims
    const deflatedWells = state.wells.filter((w) => w.inflation <= 0.28);
    const colFont = isNarrow ? '500 8.5px "DM Mono", monospace' : '500 9.5px "DM Mono", monospace';
    ctx.font = colFont;

    for (const w of deflatedWells) {
      const pal = theme.wells[w.palette] || theme.wells.vermilion;
      const label = isNarrow ? w.collapsedShort : w.collapsedText;
      const textW = Math.min(ctx.measureText(label).width, W - 36);
      const boxW = Math.ceil(textW + 14);
      const boxH = isNarrow ? 18 : 20;

      // Prefer placing collapsed provenance tag opposite the nearest fixed star
      let nearestStar = null;
      let nearestDist = Infinity;
      for (const s of state.stars) {
        const d = Math.hypot(s.apparentX - w.x, s.apparentY - w.y);
        if (d < nearestDist) {
          nearestDist = d;
          nearestStar = s;
        }
      }
      let preferDir = null;
      if (nearestStar && nearestDist > 1) {
        preferDir = {
          x: (w.x - nearestStar.apparentX) / nearestDist,
          y: (w.y - nearestStar.apparentY) / nearestDist
        };
      }

      const rect = findNonOverlappingBox(w.x, w.y, boxW, boxH, Math.max(15, w.currentR + 8), preferDir, true);
      if (!rect) continue;

      placedLabels.push(rect);

      // Leader hairline drawn BEFORE opaque pill scrim
      const cx = rect.x + rect.w * 0.5;
      const cy = rect.y + rect.h * 0.5;
      ctx.strokeStyle = `rgba(${pal.ringRgb.join(",")}, ${theme.isPaper ? 0.52 : 0.48})`;
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(w.x, w.y);
      ctx.lineTo(cx, rect.y + (cy > w.y ? 0 : rect.h));
      ctx.stroke();

      // Opaque rag-paper or dark-slate pill scrim + crisp tinted hairline border
      drawRoundedRect(ctx, rect.x, rect.y, rect.w, rect.h, 3);
      ctx.fillStyle = theme.collapsedPillBg;
      ctx.fill();
      ctx.strokeStyle = `rgba(${pal.ringRgb.join(",")}, ${theme.isPaper ? 0.48 : 0.46})`;
      ctx.lineWidth = 0.9;
      ctx.stroke();

      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillStyle = pal.ink;
      ctx.fillText(label, rect.x + 7, rect.y + rect.h * 0.5 + 0.5, boxW - 12);
    }

    // 3. Collision-checked Plate Caption when >= 5 Primary Stars form the Invariant Constellation
    if (revealedStars.length >= 5) {
      const capText = isNarrow
        ? "INVARIANT CONSTELLATION · WHAT HOLDS"
        : "INVARIANT TRIANGULATION CONSTELLATION · WHAT HOLDS";
      ctx.font = `500 ${isNarrow ? 8.5 : 9.5}px "DM Mono", monospace`;
      const capW = Math.ceil(ctx.measureText(capText).width + 16);
      const capH = 16;
      const capRect = {
        x: Math.round((W - capW) * 0.5),
        y: H - 46,
        w: capW,
        h: capH
      };
      const hitsAny =
        placedLabels.some((p) => rectsOverlap(capRect, p, 4)) ||
        obstacles.some((o) => rectsOverlap(capRect, o, 2));
      if (!hitsAny) {
        placedLabels.push(capRect);
        drawRoundedRect(ctx, capRect.x, capRect.y, capRect.w, capRect.h, 3);
        ctx.fillStyle = theme.captionPillBg;
        ctx.fill();
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = theme.captionText;
        ctx.fillText(capText, W * 0.5, capRect.y + capH * 0.5 + 0.5);
      }
    }

    ctx.restore();

    // Measure exact overlap count for telemetry & automated verification
    let overlaps = 0;
    for (let i = 0; i < placedLabels.length; i += 1) {
      for (let j = i + 1; j < placedLabels.length; j += 1) {
        if (rectsOverlap(placedLabels[i], placedLabels[j], 0)) {
          overlaps += 1;
        }
      }
    }
    state.lastLabelOverlaps = overlaps;
  }

  function drawAzimuthCompass(W, H, theme) {
    const railH = 26;
    const yTop = H - railH;
    const isNarrow = W < 640;

    ctx.save();

    // Crisp archival paper or dark glass footer band
    ctx.fillStyle = theme.compassBg;
    ctx.fillRect(0, yTop, W, railH);

    // Fine top hairline
    ctx.strokeStyle = theme.compassRule;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, yTop + 0.5);
    ctx.lineTo(W, yTop + 0.5);
    ctx.stroke();

    const azDeg = state.px * 42;
    const elDeg = -state.py * 24;
    const azSign = azDeg >= 0 ? "+" : "";
    const elSign = elDeg >= 0 ? "+" : "";

    // Sliding vernier scale along center of bottom rail
    const scaleW = isNarrow ? Math.min(126, W * 0.34) : Math.min(340, W * 0.34);
    const scaleLeft = W * 0.5 - scaleW * 0.5;
    const scaleRight = W * 0.5 + scaleW * 0.5;

    ctx.save();
    ctx.beginPath();
    ctx.rect(scaleLeft, yTop, scaleW, railH);
    ctx.clip();

    const pxPerDeg = scaleW / 90;
    const centerShift = -azDeg * pxPerDeg;
    for (let deg = -90; deg <= 90; deg += 5) {
      const tx = W * 0.5 + deg * pxPerDeg + centerShift;
      if (tx < scaleLeft - 2 || tx > scaleRight + 2) continue;
      const isMajor = deg % 15 === 0;
      const tickH = isMajor ? 7 : 3.5;
      ctx.strokeStyle = deg === 0 ? theme.compassTickZero : theme.compassTick;
      ctx.lineWidth = isMajor ? 1.1 : 0.75;
      ctx.beginPath();
      ctx.moveTo(tx, yTop + 1);
      ctx.lineTo(tx, yTop + 1 + tickH);
      ctx.stroke();
    }
    ctx.restore();

    // Fixed antique-gold center index triangle
    ctx.fillStyle = theme.compassTriangle;
    ctx.beginPath();
    ctx.moveTo(W * 0.5, yTop + 11);
    ctx.lineTo(W * 0.5 - 3.5, yTop + 17);
    ctx.lineTo(W * 0.5 + 3.5, yTop + 17);
    ctx.closePath();
    ctx.fill();

    // Crisp DM Mono telemetry readouts (>= 8:1 contrast)
    ctx.font = `500 ${isNarrow ? 9 : 10}px "DM Mono", monospace`;
    ctx.textBaseline = "middle";
    const midY = yTop + railH * 0.56;

    ctx.textAlign = "left";
    ctx.fillStyle = theme.compassLeftText;
    const leftText = isNarrow
      ? `AZ ${azSign}${azDeg.toFixed(1)}°`
      : `AZIMUTH ${azSign}${azDeg.toFixed(1)}°  ·  ELEV ${elSign}${elDeg.toFixed(1)}°`;
    ctx.fillText(leftText, isNarrow ? 12 : 24, midY);

    ctx.textAlign = "right";
    ctx.fillStyle = theme.compassRightText;
    const rightText = isNarrow
      ? "z 0.15 / 1.00"
      : "PARALLAX PLANES  z=0.15 STARS  /  z=1.00 WELLS";
    ctx.fillText(rightText, W - (isNarrow ? 12 : 24), midY);

    ctx.restore();
  }

  /* ─── Animation Loop Management (Reduced-Motion Compliant) ─── */
  function needsMotionFrame() {
    if (state.shockwaves.length > 0) return true;
    if (Math.hypot(state.targetPx - state.px, state.targetPy - state.py) > 0.002) return true;
    for (const w of state.wells) {
      if (Math.abs(w.targetInflation - w.inflation) > 0.002) return true;
    }
    return !state.reducedMotion;
  }

  function tick(ts) {
    state.rafId = null;
    if (!state.lastFrameTs) state.lastFrameTs = ts;
    const dt = Math.min((ts - state.lastFrameTs) / 1000, 0.05);
    state.lastFrameTs = ts;
    if (!state.reducedMotion) {
      state.time += dt;
    }

    updateKinematics(dt);
    renderFrame();

    if (needsMotionFrame()) {
      state.rafId = window.requestAnimationFrame(tick);
    } else {
      state.lastFrameTs = 0;
    }
  }

  function ensureLoopRunning() {
    if (state.reducedMotion) {
      updateKinematics(0);
      renderFrame();
      return;
    }
    if (state.rafId === null) {
      state.lastFrameTs = 0;
      state.rafId = window.requestAnimationFrame(tick);
    }
  }

  /* ─── Hit Testing & Pointer / Drag / Keyboard Controls ─── */
  function hitTestWell(x, y) {
    // Check topmost inflated wells first, then deflated cores
    const ordered = [...state.wells].sort((a, b) => b.currentR - a.currentR);
    for (const w of ordered) {
      const hitR = Math.max(w.currentR + 6, 22);
      if (Math.hypot(x - w.x, y - w.y) <= hitR) {
        return w;
      }
    }
    return null;
  }

  function hitTestStar(x, y) {
    let best = null;
    let bestDist = 24;
    for (const s of state.stars) {
      if (s.eclipsed) continue;
      const d = Math.hypot(x - s.apparentX, y - s.apparentY);
      if (d < bestDist) {
        bestDist = d;
        best = s;
      }
    }
    return best;
  }

  function canvasPoint(ev) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ev.clientX - rect.left,
      y: ev.clientY - rect.top
    };
  }

  function updateCombinedTargetParallax() {
    state.targetPx = clamp(state.dragOffsetX + state.hoverOffsetX, -1, 1);
    state.targetPy = clamp(state.dragOffsetY + state.hoverOffsetY, -1, 1);
    syncActionButtons();
    ensureLoopRunning();
  }

  canvas.addEventListener("pointerdown", (ev) => {
    const pt = canvasPoint(ev);
    state.pointerDown = true;
    state.pointerDragged = false;
    state.pointerStartX = pt.x;
    state.pointerStartY = pt.y;
    state.pointerLastX = pt.x;
    state.pointerLastY = pt.y;
    try {
      canvas.setPointerCapture(ev.pointerId);
    } catch {
      // ignore synthetic events
    }
  });

  canvas.addEventListener("pointermove", (ev) => {
    const pt = canvasPoint(ev);

    if (state.pointerDown) {
      const movedTotal = Math.hypot(pt.x - state.pointerStartX, pt.y - state.pointerStartY);
      if (movedTotal >= 7) {
        state.pointerDragged = true;
        const dx = pt.x - state.pointerLastX;
        const dy = pt.y - state.pointerLastY;
        const { maxShiftX, maxShiftY } = computeFieldShift();
        state.dragOffsetX = clamp(state.dragOffsetX + (dx / (maxShiftX || 180)) * 1.15, -1, 1);
        state.dragOffsetY = clamp(state.dragOffsetY + (dy / (maxShiftY || 110)) * 1.15, -1, 1);
        updateCombinedTargetParallax();
      }
      state.pointerLastX = pt.x;
      state.pointerLastY = pt.y;
      return;
    }

    // Smooth immediate hover parallax on mouse pointers (lets you peek behind bubbles in <1s)
    if (ev.pointerType === "mouse") {
      const nx = clamp(pt.x / (state.width || 1), 0, 1);
      const ny = clamp(pt.y / (state.height || 1), 0, 1);
      state.hoverOffsetX = (nx - 0.5) * 1.85;
      state.hoverOffsetY = (ny - 0.5) * 1.15;
      updateCombinedTargetParallax();
    }

    const hitW = hitTestWell(pt.x, pt.y);
    const hitS = hitW && hitW.inflation > 0.3 ? null : hitTestStar(pt.x, pt.y);
    state.hoverWellId = hitW ? hitW.id : null;
    state.hoverStarId = hitS ? hitS.id : null;
    canvas.style.cursor = hitW || hitS ? "pointer" : "grab";
    if (state.reducedMotion) renderFrame();
  });

  canvas.addEventListener("pointerup", (ev) => {
    if (!state.pointerDown) return;
    const pt = canvasPoint(ev);
    const wasDrag = state.pointerDragged;
    state.pointerDown = false;
    state.pointerDragged = false;
    try {
      canvas.releasePointerCapture(ev.pointerId);
    } catch {
      // ignore
    }

    if (wasDrag) return;

    // Prioritize puncturing an inflated Gravity Well; otherwise allow selecting a revealed Fixed Star or re-inflating a deflated core
    const hitW = hitTestWell(pt.x, pt.y);
    if (hitW && hitW.inflation > 0.3) {
      toggleWell(hitW);
      return;
    }

    const hitS = hitTestStar(pt.x, pt.y);
    if (hitS) {
      selectStar(hitS.id, true);
      return;
    }

    if (hitW) {
      toggleWell(hitW);
    }
  });

  canvas.addEventListener("pointerleave", () => {
    state.hoverWellId = null;
    state.hoverStarId = null;
    if (!state.pointerDown) {
      state.hoverOffsetX = 0;
      state.hoverOffsetY = 0;
      updateCombinedTargetParallax();
    }
  });

  // Feed Gravity Slider (0% Calm Sky <-> 100% Outrage Storm)
  dom.gravitySlider.addEventListener("input", () => {
    const val = Number(dom.gravitySlider.value);
    state.feedGravity = clamp(val / 100, 0, 1);
    dom.gravityReadout.textContent = `${Math.round(val)}%`;
    updateKinematics(0.001);
    syncEditorialStrip(false);
    renderFrame();
    ensureLoopRunning();
  });

  dom.popToggleBtn.addEventListener("click", () => {
    toggleAllHype();
  });

  dom.recenterBtn.addEventListener("click", () => {
    state.dragOffsetX = 0;
    state.dragOffsetY = 0;
    state.hoverOffsetX = 0;
    state.hoverOffsetY = 0;
    updateCombinedTargetParallax();
  });

  dom.soundToggleBtn.addEventListener("click", () => {
    audio.enabled = !audio.enabled;
    dom.soundToggleBtn.setAttribute("aria-pressed", String(audio.enabled));
    dom.soundToggleBtn.textContent = audio.enabled ? "Audio: On" : "Audio: Off";
  });

  // Keyboard navigation: arrows pan parallax, P pops/restores hype, 1-4 switches cases
  window.addEventListener("keydown", (ev) => {
    if (ev.target && ["INPUT", "TEXTAREA", "SELECT"].includes(ev.target.tagName)) return;
    if (ev.key === "ArrowLeft") {
      ev.preventDefault();
      state.dragOffsetX = clamp(state.dragOffsetX - 0.22, -1, 1);
      updateCombinedTargetParallax();
    } else if (ev.key === "ArrowRight") {
      ev.preventDefault();
      state.dragOffsetX = clamp(state.dragOffsetX + 0.22, -1, 1);
      updateCombinedTargetParallax();
    } else if (ev.key === "ArrowUp") {
      ev.preventDefault();
      state.dragOffsetY = clamp(state.dragOffsetY - 0.22, -1, 1);
      updateCombinedTargetParallax();
    } else if (ev.key === "ArrowDown") {
      ev.preventDefault();
      state.dragOffsetY = clamp(state.dragOffsetY + 0.22, -1, 1);
      updateCombinedTargetParallax();
    } else if (ev.key.toLowerCase() === "p") {
      toggleAllHype();
    } else if (ev.key >= "1" && ev.key <= "4") {
      const idx = Number(ev.key) - 1;
      if (REFRACTION_CASES[idx]) selectCase(REFRACTION_CASES[idx].id);
    }
  });

  reducedMotionQuery.addEventListener("change", (ev) => {
    state.reducedMotion = ev.matches;
    if (state.reducedMotion && state.rafId !== null) {
      window.cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
    updateKinematics(0);
    renderFrame();
    ensureLoopRunning();
  });

  /* ─── Retina Canvas Sizing ─── */
  function resizeCanvas() {
    const rect = frame.getBoundingClientRect();
    const w = Math.max(280, Math.round(rect.width));
    const h = Math.max(320, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);

    state.width = w;
    state.height = h;
    state.dpr = dpr;

    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);

    updateKinematics(0);
    renderFrame();
  }

  const ro = new ResizeObserver(() => resizeCanvas());
  ro.observe(frame);

  /* ─── Required Public Dream Harness API ─── */
  function getMetrics() {
    const eclipsed = state.stars.filter((s) => s.eclipsed).length;
    const revealed = state.stars.length - eclipsed;
    const inflated = state.wells.filter((w) => w.targetInflation > 0.5).length;
    return {
      id: "v6-gravitational-parallax",
      caseId: state.caseId,
      caseTitle: state.caseObj.title,
      feedGravity: Number(state.feedGravity.toFixed(3)),
      observerFilter: state.observerFilter,
      plate: state.plate,
      sightlineEdges: state.sightEdges.length,
      parallax: {
        x: Number(state.px.toFixed(3)),
        y: Number(state.py.toFixed(3)),
        azimuthDeg: Number((state.px * 42).toFixed(1)),
        elevationDeg: Number((-state.py * 24).toFixed(1))
      },
      totalPrimaryFacts: state.stars.length,
      eclipsedCount: eclipsed,
      revealedCount: revealed,
      wellsTotal: state.wells.length,
      wellsInflated: inflated,
      wellsDeflated: state.wells.length - inflated,
      meanSpacetimeWarp: Number(state.meanWarp.toFixed(3)),
      triangulationLinks: state.triangulationLinks,
      selectedStarId: state.selectedStarId,
      labelOverlaps: state.lastLabelOverlaps,
      horizontalOverflowPx: Math.max(0, document.documentElement.scrollWidth - window.innerWidth),
      reducedMotion: state.reducedMotion,
      layersReferenced: state.layerCount,
      shellsReferenced: state.shellCount
    };
  }

  function setInteractiveDemoState() {
    // Punctures all foreground outrage wells and shifts parallax smoothly to showcase
    // cleared golden triangulation sightlines, deflated provenance cores, and live azimuth compass!
    for (const w of state.wells) {
      w.targetInflation = 0;
      w.inflation = 0;
    }
    setFeedGravity(0);
    state.dragOffsetX = 0.42;
    state.dragOffsetY = -0.24;
    state.hoverOffsetX = 0;
    state.hoverOffsetY = 0;
    state.targetPx = 0.42;
    state.targetPy = -0.24;
    state.px = 0.42;
    state.py = -0.24;
    state.shockwaves = [];

    const blueprint = CELESTIAL_SCENES[state.caseId];
    if (blueprint?.flagshipStarId) {
      state.selectedStarId = blueprint.flagshipStarId;
    }

    syncActionButtons();
    updateKinematics(0);
    state.lastEclipsedSig = "";
    syncEditorialStrip(false);
    renderFrame();
    ensureLoopRunning();

    return getMetrics();
  }

  function setFeedGravity(v) {
    state.feedGravity = clamp(v, 0, 1);
    dom.gravitySlider.value = String(Math.round(state.feedGravity * 100));
    dom.gravityReadout.textContent = `${Math.round(state.feedGravity * 100)}%`;
  }

  function labelHitsSightline(r) {
    for (const [x1, y1, x2, y2] of state.sightEdges) {
      for (let i = 0; i <= 24; i += 1) {
        const x = x1 + ((x2 - x1) * i) / 24;
        const y = y1 + ((y2 - y1) * i) / 24;
        if (x > r.x - 5 && x < r.x + r.w + 5 && y > r.y - 5 && y < r.y + r.h + 5) return true;
      }
    }
    return false;
  }

  function appendBlindSpotPair(container, label, body) {
    const strong = document.createElement("strong");
    strong.textContent = label;
    container.appendChild(strong);
    container.appendChild(document.createTextNode(` ${body}`));
  }

  function updateUmweltPanel() {
    const f = state.observerFilter;
    for (const b of document.querySelectorAll(".obs-filter-btn")) {
      b.setAttribute("aria-pressed", String(b.dataset.filter === f));
    }
    if (dom.umweltStatus) {
      dom.umweltStatus.textContent = "";
      if (f === "agency") {
        appendBlindSpotPair(dom.umweltStatus, "Agency L3 blind spot:", `Diplomatic sitreps omit ${FALLBACK_BLIND.agency}`);
      } else if (f === "field") {
        appendBlindSpotPair(dom.umweltStatus, "Field L1 blind spot:", `Spots the broken link first, but lacks ${FALLBACK_BLIND.local}`);
      } else {
        appendBlindSpotPair(dom.umweltStatus, "Agency L3 misses:", FALLBACK_BLIND.agency);
        const sep = document.createElement("span");
        sep.className = "umwelt-sep";
        sep.setAttribute("aria-hidden", "true");
        sep.textContent = "·";
        dom.umweltStatus.appendChild(sep);
        appendBlindSpotPair(dom.umweltStatus, "Field L1 misses:", FALLBACK_BLIND.local);
      }
    }
    if (dom.collapseProof) {
      const deflated = state.wells.filter((w) => w.targetInflation <= 0.5);
      const w = deflated.find((x) => x.id === state.lastCollapsedId) || deflated[0];
      dom.collapseProof.textContent = w ? `10 illustrative clones → 1 shallow root · ${w.collapsedShort || ""}` : "";
    }
  }

  function applyPlate(nextPlate) {
    state.plate = nextPlate === "night" ? "night" : "paper";
    document.body.dataset.plate = state.plate;
    if (dom.themeColorMeta) {
      dom.themeColorMeta.setAttribute("content", state.plate === "paper" ? "#f3efe4" : "#0c0d10");
    }
    if (dom.plateToggle) {
      dom.plateToggle.setAttribute("aria-pressed", String(state.plate === "paper"));
      const nm = dom.plateToggle.querySelector(".plate-name");
      if (nm) nm.textContent = state.plate === "paper" ? "Archival Chart" : "Night Observatory";
    }
    renderFrame();
    return getMetrics();
  }

  document.addEventListener("click", (ev) => {
    const btn = ev.target.closest ? ev.target.closest(".obs-filter-btn") : null;
    if (!btn) return;
    state.observerFilter = btn.dataset.filter;
    syncEditorialStrip(false);
    renderFrame();
    ensureLoopRunning();
  });

  if (dom.plateToggle) {
    dom.plateToggle.addEventListener("click", () => {
      applyPlate(state.plate === "paper" ? "night" : "paper");
    });
  }

  updateUmweltPanel();

  window.__dreamApi = {
    id: "v6-gravitational-parallax",
    selectCase(id) {
      return selectCase(id);
    },
    setPlate(plate) {
      return applyPlate(plate);
    },
    setInteractiveDemoState,
    getMetrics
  };

  /* ─── Boot Observatory ─── */
  applyPlate("paper");
  renderCaseTabs();
  resizeCanvas();
  selectCase(REFRACTION_CASES[0].id);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initObservatory, { once: true });
} else {
  initObservatory();
}
