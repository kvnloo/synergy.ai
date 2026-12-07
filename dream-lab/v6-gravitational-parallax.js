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

const LENS_META = {
  agency: {
    tag: "AGENCY SITREP · L3",
    short: "AGENCY",
    color: "#b8d8ee"
  },
  local: {
    tag: "FIELD RESPONDER · L1",
    short: "FIELD",
    color: "#9be0be"
  },
  resident: {
    tag: "AFFECTED PERSON · L0–L1",
    short: "GROUND",
    color: "#e6cd96"
  }
};

const WELL_PALETTES = {
  vermilion: {
    primary: "#e5522d",
    primaryRgb: [229, 82, 45],
    secondary: "#d99b38",
    halo: "#c084fc",
    coreFill: "rgba(22, 13, 11, 0.84)"
  },
  violet: {
    primary: "#c084fc",
    primaryRgb: [192, 132, 252],
    secondary: "#d99b38",
    halo: "#e5522d",
    coreFill: "rgba(18, 13, 24, 0.84)"
  },
  amber: {
    primary: "#e67b39",
    primaryRgb: [230, 123, 57],
    secondary: "#e5522d",
    halo: "#c084fc",
    coreFill: "rgba(22, 15, 11, 0.84)"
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
    triHolds: document.getElementById("tri-holds"),
    triApart: document.getElementById("tri-apart"),
    triLever: document.getElementById("tri-lever")
  };

  const audio = new ObservatoryAudio();

  const state = {
    caseId: REFRACTION_CASES[0].id,
    caseObj: REFRACTION_CASES[0],
    width: 1200,
    height: 580,
    dpr: Math.min(window.devicePixelRatio || 1, 2.5),
    reducedMotion: reducedMotionQuery.matches,
    feedGravity: 1.0,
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

  /* ─── Build Case Navigation Tabs ─── */
  function renderCaseTabs() {
    dom.caseNav.innerHTML = "";
    for (const c of REFRACTION_CASES) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "case-tab";
      btn.dataset.caseId = c.id;
      btn.textContent = CASE_SHORT_LABELS[c.id] || c.domain;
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
      ? clamp(Math.min(W * 0.116, H * 0.15), 42, 50)
      : clamp(Math.min(W * 0.142, H * 0.195), 62, 108);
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
  function displaceGridPoint(x, y) {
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
          const rgb = WELL_PALETTES[w.palette].primaryRgb;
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
          : [230, 205, 150]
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
      btn.setAttribute("aria-current", star.id === state.selectedStarId ? "true" : "false");
    }

    const activeStar =
      state.stars.find((s) => s.id === state.selectedStarId) ||
      state.stars.find((s) => !s.eclipsed) ||
      state.stars[0];

    if (activeStar) {
      const lensInfo = LENS_META[activeStar.lens] || LENS_META.agency;
      dom.evidenceStatus.dataset.state = activeStar.eclipsed ? "eclipsed" : "revealed";
      dom.evidenceStatus.textContent = activeStar.eclipsed
        ? "ECLIPSED STAR · PEEK OR DEFLATE WELL"
        : "REVEALED PRIMARY STAR · z = 0.15";
      dom.evidenceLens.textContent = lensInfo.tag;
      dom.evidenceTitle.textContent = activeStar.label;
      dom.evidenceQuote.textContent = `“${activeStar.evidence.quote}”`;
      dom.evidenceAttribution.textContent = activeStar.evidence.attribution;
      dom.evidenceLink.href = activeStar.evidence.url;
      dom.evidenceLink.textContent = `${activeStar.evidence.org} ↗`;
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
    if (next === 1 && state.feedGravity < 0.2) {
      state.feedGravity = 1.0;
      dom.gravitySlider.value = "100";
      dom.gravityReadout.textContent = "100%";
    }
    syncActionButtons();
    syncEditorialStrip(false);
    ensureLoopRunning();
  }

  /* ─── 60fps Celestial Lithograph Renderer ─── */
  function renderFrame() {
    const { width: W, height: H, dpr } = state;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // 1. Warm Nocturnal Obsidian Celestial Lithograph Backdrop
    const bgGrad = ctx.createRadialGradient(W * 0.5, H * 0.46, 20, W * 0.5, H * 0.5, Math.max(W, H) * 0.72);
    bgGrad.addColorStop(0, "#151410");
    bgGrad.addColorStop(0.58, "#0d0d0b");
    bgGrad.addColorStop(1, "#090908");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // 2. Deep Background Dust Starfield (z = 0.04) & Astrolabe Meridian Rings (z = 0.08)
    drawBackgroundCosmos(W, H);

    // 3. Real-Time Warped Spacetime Lensing Grid
    drawSpacetimeLensingGrid(W, H);

    // 4. Champagne-Gold Invariant Triangulation Sightlines between Revealed Primary Stars
    drawTriangulationSightlines(W, H);

    // 5. Deep Invariant Primary-Source Fixed Stars (z = 0.15)
    drawPrimaryFixedStars(W, H);

    // 6. Foreground Eclipsing Narrative Gravity Wells (z = 1.0) & Einstein Lensing Rings
    drawGravityWells(W, H);

    // 7. Implosion Shockwave Rings
    drawShockwaves();

    // 8. Zero-Overlap Algorithmic Label Placement Pass (Revealed Stars + Deflated Provenance Cores)
    drawCollisionFreeLabels(W, H);

    // 9. Live Bottom-Edge Azimuth Parallax Compass (DM Mono)
    drawAzimuthCompass(W, H);
  }

  function drawBackgroundCosmos(W, H) {
    const { maxShiftX, maxShiftY } = computeFieldShift();

    // Subtle astrolabe celestial circles (z = 0.08)
    const cx = W * 0.5 + state.px * maxShiftX * 0.08;
    const cy = H * 0.51 + state.py * maxShiftY * 0.08;
    const rOuter = Math.min(W, H) * 0.43;
    const rInner = rOuter * 0.58;

    ctx.save();
    ctx.strokeStyle = "rgba(230, 205, 150, 0.055)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx.stroke();

    ctx.setLineDash([2, 6]);
    ctx.beginPath();
    ctx.arc(cx, cy, rInner, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Fine equatorial degree ticks on outer meridian
    ctx.strokeStyle = "rgba(230, 205, 150, 0.11)";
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
    for (const d of state.dustStars) {
      const x = d.nx * W + shiftX;
      const y = d.ny * H + shiftY;
      if (y > H - 34) continue;
      const shimmer = state.reducedMotion ? 1 : 0.85 + 0.15 * Math.sin(state.time * 0.9 + d.phase);
      ctx.fillStyle = d.warm
        ? `rgba(230, 205, 150, ${(d.alpha * shimmer).toFixed(3)})`
        : `rgba(236, 232, 223, ${(d.alpha * shimmer).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(x, y, d.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawSpacetimeLensingGrid(W, H) {
    const isNarrow = W < 640;
    const spacing = isNarrow ? 44 : 56;
    const step = isNarrow ? 15 : 16;
    const gridBottom = H - 32;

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
      let prev = displaceGridPoint(x0, y0);

      for (let i = 1; i <= segments; i += 1) {
        const t = i / segments;
        const curr = displaceGridPoint(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t);
        const segStrain = Math.max(prev.strain, curr.strain);

        if (segStrain > 0.08) {
          const a = (isMajor ? 0.12 : 0.08) + segStrain * 0.34;
          const [r, g, b] = curr.rgb;
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${a.toFixed(3)})`;
          ctx.lineWidth = isMajor ? 1.15 : 0.85;
        } else {
          ctx.strokeStyle = isMajor ? "rgba(230, 205, 150, 0.115)" : "rgba(236, 232, 223, 0.068)";
          ctx.lineWidth = isMajor ? 0.9 : 0.65;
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

  function drawTriangulationSightlines(W, H) {
    const revealed = state.stars.filter((s) => !s.eclipsed);
    state.triangulationLinks = 0;
    if (revealed.length < 2) return;

    // Build clean non-hairball triangulation graph: each revealed star connects to up to 2 nearest revealed stars
    const edgeMap = new Map();
    for (let i = 0; i < revealed.length; i += 1) {
      const a = revealed[i];
      const neighbors = revealed
        .filter((b) => b.id !== a.id)
        .map((b) => ({ star: b, dist: Math.hypot(b.x - a.x, b.y - a.y) }))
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
    state.triangulationLinks = edges.length;
    const completeness = revealed.length / state.stars.length;
    const baseAlpha = 0.22 + completeness * 0.44;

    ctx.save();
    for (const [a, b] of edges) {
      // Soft champagne-gold glow when sky clears
      if (completeness >= 0.65) {
        ctx.strokeStyle = `rgba(230, 205, 150, ${(baseAlpha * 0.28).toFixed(3)})`;
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Crisp lithograph champagne-gold sightline
      ctx.strokeStyle = `rgba(230, 205, 150, ${baseAlpha.toFixed(3)})`;
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();

      // Delicate surveyor midpoint diamond tick
      const mx = (a.x + b.x) * 0.5;
      const my = (a.y + b.y) * 0.5;
      ctx.fillStyle = `rgba(230, 205, 150, ${(baseAlpha * 0.9).toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(mx, my - 2.3);
      ctx.lineTo(mx + 2.3, my);
      ctx.lineTo(mx, my + 2.3);
      ctx.lineTo(mx - 2.3, my);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function drawPrimaryFixedStars() {
    ctx.save();
    for (const s of state.stars) {
      const lensColor = (LENS_META[s.lens] || LENS_META.agency).color;
      const visibility = clamp(1 - s.eclipseFactor * 0.84, 0.14, 1);
      const isSelected = s.id === state.selectedStarId;
      const isHovered = s.id === state.hoverStarId;

      // When eclipsed behind an active well, project curved Einstein-arc lensed ghosts onto the well's Einstein ring!
      if (s.eclipseFactor > 0.22 && s.eclipsedBy && s.eclipsedBy.inflation > 0.3 && state.feedGravity > 0.15) {
        const w = s.eclipsedBy;
        const ang = Math.atan2(s.y - w.y, s.x - w.x);
        const arcSpan = 0.3 + s.eclipseFactor * 0.38;
        const ringR = w.currentR * 0.94;
        ctx.strokeStyle = `rgba(250, 246, 236, ${(0.3 + s.eclipseFactor * 0.44).toFixed(3)})`;
        ctx.lineWidth = 1.9;
        ctx.beginPath();
        ctx.arc(w.x, w.y, ringR, ang - arcSpan * 0.5, ang + arcSpan * 0.5);
        ctx.stroke();

        // Opposite counter-image arc (authentic gravitational lensing double image!)
        ctx.strokeStyle = `rgba(230, 205, 150, ${(0.18 + s.eclipseFactor * 0.28).toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(w.x, w.y, ringR * 0.87, ang + Math.PI - arcSpan * 0.38, ang + Math.PI + arcSpan * 0.38);
        ctx.stroke();
      }

      const sx = s.apparentX;
      const sy = s.apparentY;
      const coreR = (3.0 + s.magnitude * 2.1) * (isSelected ? 1.2 : 1);
      const spikeLen = (10 + s.magnitude * 9) * visibility * (isSelected || isHovered ? 1.28 : 1);

      // Soft warm starlight corona
      const glowR = coreR * 5.2;
      const halo = ctx.createRadialGradient(sx, sy, 0.5, sx, sy, glowR);
      halo.addColorStop(0, `rgba(236, 232, 223, ${(0.52 * visibility).toFixed(3)})`);
      halo.addColorStop(0.35, `rgba(230, 205, 150, ${(0.22 * visibility).toFixed(3)})`);
      halo.addColorStop(1, "rgba(230, 205, 150, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(sx, sy, glowR, 0, Math.PI * 2);
      ctx.fill();

      // Copperplate 4-point astronomical diffraction spikes
      ctx.strokeStyle = `rgba(236, 232, 223, ${(0.76 * visibility).toFixed(3)})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(sx - spikeLen, sy);
      ctx.lineTo(sx + spikeLen, sy);
      ctx.moveTo(sx, sy - spikeLen);
      ctx.lineTo(sx, sy + spikeLen);
      ctx.stroke();

      // Secondary delicate 45-degree micro-spikes
      const diag = spikeLen * 0.42;
      ctx.strokeStyle = `rgba(230, 205, 150, ${(0.46 * visibility).toFixed(3)})`;
      ctx.lineWidth = 0.75;
      ctx.beginPath();
      ctx.moveTo(sx - diag, sy - diag);
      ctx.lineTo(sx + diag, sy + diag);
      ctx.moveTo(sx + diag, sy - diag);
      ctx.lineTo(sx - diag, sy + diag);
      ctx.stroke();

      // Lens-tinted concentric magnitude ring
      ctx.strokeStyle = lensColor;
      ctx.globalAlpha = 0.65 * visibility;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(sx, sy, coreR + 3.2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;

      // Crisp ivory star nucleus
      ctx.fillStyle = `rgba(255, 252, 244, ${(0.95 * visibility).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, coreR, 0, Math.PI * 2);
      ctx.fill();

      // Brass/gold observatory target reticle on selected or hovered star
      if ((isSelected || isHovered) && !s.eclipsed) {
        const retR = coreR + 11;
        ctx.strokeStyle = isSelected ? "rgba(230, 205, 150, 0.9)" : "rgba(236, 232, 223, 0.52)";
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.arc(sx, sy, retR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }
    ctx.restore();
  }

  function drawGravityWells(W) {
    const isNarrow = W < 640;
    ctx.save();

    for (const w of state.wells) {
      const pal = WELL_PALETTES[w.palette] || WELL_PALETTES.vermilion;
      const isHovered = w.id === state.hoverWellId;
      const pulse = state.reducedMotion ? 0 : Math.sin(state.time * 1.9 + w.phaseOffset);
      const r = w.currentR * (1 + pulse * 0.016 * w.inflation * state.feedGravity);
      const g = 0.25 + 0.75 * state.feedGravity;

      if (w.inflation > 0.28) {
        // ─── INFLATED FOREGROUND GRAVITY WELL ───
        // 1. Outer refractive violet-amber dispersion corona
        const outerGrad = ctx.createRadialGradient(w.x, w.y, r * 0.65, w.x, w.y, r * 1.32);
        outerGrad.addColorStop(0, `rgba(${pal.primaryRgb.join(",")}, ${(0.22 * w.inflation * g).toFixed(3)})`);
        outerGrad.addColorStop(0.65, `rgba(192, 132, 252, ${(0.11 * w.inflation * g).toFixed(3)})`);
        outerGrad.addColorStop(1, "rgba(12, 12, 10, 0)");
        ctx.fillStyle = outerGrad;
        ctx.beginPath();
        ctx.arc(w.x, w.y, r * 1.32, 0, Math.PI * 2);
        ctx.fill();

        // 2. Smoky translucent eclipsing interior (obscures primary stars behind it)
        const bodyGrad = ctx.createRadialGradient(w.x - r * 0.16, w.y - r * 0.18, r * 0.1, w.x, w.y, r);
        bodyGrad.addColorStop(0, `rgba(15, 11, 10, ${(0.84 * w.inflation * g).toFixed(3)})`);
        bodyGrad.addColorStop(0.72, `rgba(22, 14, 13, ${(0.74 * w.inflation * g).toFixed(3)})`);
        bodyGrad.addColorStop(1, `rgba(${pal.primaryRgb.join(",")}, ${(0.22 * w.inflation * g).toFixed(3)})`);
        ctx.fillStyle = bodyGrad;
        ctx.beginPath();
        ctx.arc(w.x, w.y, r, 0, Math.PI * 2);
        ctx.fill();

        // 3. Concentric gravitational potential contours inside well
        ctx.strokeStyle = `rgba(${pal.primaryRgb.join(",")}, ${(0.18 * w.inflation * g).toFixed(3)})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.arc(w.x, w.y, r * 0.66, 0, Math.PI * 2);
        ctx.stroke();

        // 4. Chromatic Refractive Einstein Lensing Rings (3 concentric rings + caustic arcs)
        // Outer violet-amber chromatic ring
        ctx.strokeStyle = pal.halo;
        ctx.globalAlpha = 0.34 * w.inflation * g;
        ctx.lineWidth = 1.0;
        ctx.beginPath();
        ctx.arc(w.x, w.y, r * 1.08, 0, Math.PI * 2);
        ctx.stroke();

        // Main luminous Einstein ring
        ctx.strokeStyle = pal.primary;
        ctx.globalAlpha = (isHovered ? 0.96 : 0.78) * w.inflation * g;
        ctx.lineWidth = isHovered ? 2.0 : 1.45;
        ctx.beginPath();
        ctx.arc(w.x, w.y, r, 0, Math.PI * 2);
        ctx.stroke();

        // Inner amber refractive caustic ring
        ctx.strokeStyle = pal.secondary;
        ctx.globalAlpha = 0.48 * w.inflation * g;
        ctx.lineWidth = 0.95;
        ctx.beginPath();
        ctx.arc(w.x, w.y, r * 0.91, 0, Math.PI * 2);
        ctx.stroke();

        // Rotating caustic arc highlights along Einstein ring
        const rot = state.reducedMotion ? w.phaseOffset : state.time * 0.28 + w.phaseOffset;
        ctx.strokeStyle = "#f4ddaa";
        ctx.globalAlpha = 0.55 * w.inflation * g;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(w.x, w.y, r * 1.01, rot, rot + 0.72);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w.x, w.y, r * 0.99, rot + Math.PI, rot + Math.PI + 0.52);
        ctx.stroke();

        // Hover puncture crosshair ring
        if (isHovered) {
          ctx.strokeStyle = "rgba(236, 232, 223, 0.75)";
          ctx.globalAlpha = 0.85;
          ctx.lineWidth = 1;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.arc(w.x, w.y, r + 9, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
        }
        ctx.globalAlpha = 1;

        // 5. Crisp Lithograph Interior Typography (guaranteed inside circle diameter)
        const textAlpha = smoothstep(0.38, 0.78, w.inflation);
        if (textAlpha > 0.05) {
          ctx.save();
          ctx.globalAlpha = textAlpha;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";

          const maxTextW = r * 1.66;
          const kickerText = w.shellId === "ai" ? "L4 · SYNTHETIC AI" : "L4 · VIRAL FEED";
          ctx.font = `500 ${isNarrow ? 7.5 : 8.5}px "DM Mono", monospace`;
          ctx.fillStyle = pal.primary;
          ctx.fillText(kickerText, w.x, w.y - (isNarrow ? 17 : 24), maxTextW);

          // Main well title (wrap gently to 2 lines if needed)
          const titleFontSize = isNarrow ? 11 : 13.5;
          ctx.font = `500 ${titleFontSize}px "Newsreader", Georgia, serif`;
          ctx.fillStyle = "#ece8df";
          const titleLines = wrapTwoLines(ctx, w.label, maxTextW);
          if (titleLines.length === 1) {
            ctx.fillText(titleLines[0], w.x, w.y - 2, maxTextW);
          } else {
            ctx.fillText(titleLines[0], w.x, w.y - (isNarrow ? 5 : 7), maxTextW);
            ctx.fillText(titleLines[1], w.x, w.y + (isNarrow ? 7 : 9), maxTextW);
          }

          // Subtle live eclipse + tap-to-deflate cue
          const cueText = isHovered
            ? "CLICK TO PUNCTURE"
            : w.eclipsedStarCount > 0 && !isNarrow
              ? `${w.eclipsedStarCount} ECLIPSED · TAP TO DEFLATE`
              : "TAP TO DEFLATE";
          ctx.font = `400 ${isNarrow ? 7.2 : 8.2}px "DM Mono", monospace`;
          ctx.fillStyle = isHovered ? "#e6cd96" : "rgba(236, 232, 223, 0.62)";
          ctx.fillText(cueText, w.x, w.y + (isNarrow ? 19 : 29), maxTextW);
          ctx.restore();
        }
      } else {
        // ─── DEFLATED TINY HONEST PROVENANCE CORE (85% COLLAPSED) ───
        const coreR = Math.max(8, r);

        ctx.strokeStyle = pal.primary;
        ctx.globalAlpha = isHovered ? 0.95 : 0.62;
        ctx.lineWidth = 1.1;
        ctx.setLineDash([2.5, 2.5]);
        ctx.beginPath();
        ctx.arc(w.x, w.y, coreR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Tiny collapsed interior speck
        ctx.fillStyle = `rgba(${pal.primaryRgb.join(",")}, 0.22)`;
        ctx.beginPath();
        ctx.arc(w.x, w.y, coreR * 0.72, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = pal.primary;
        ctx.globalAlpha = 0.9;
        ctx.beginPath();
        ctx.arc(w.x, w.y, 2.4, 0, Math.PI * 2);
        ctx.fill();

        // Tiny cross tick indicating deflated source seed
        ctx.strokeStyle = "rgba(236, 232, 223, 0.45)";
        ctx.lineWidth = 0.75;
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

  function drawShockwaves() {
    if (!state.shockwaves.length) return;
    ctx.save();
    for (const sw of state.shockwaves) {
      const t = clamp(sw.age / sw.duration, 0, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      const r = sw.startR + (sw.endR - sw.startR) * ease;
      const alpha = (1 - t) * 0.78;
      const pal = WELL_PALETTES[sw.palette] || WELL_PALETTES.vermilion;

      ctx.strokeStyle = `rgba(${pal.primaryRgb.join(",")}, ${alpha.toFixed(3)})`;
      ctx.lineWidth = 1.6 * (1 - t * 0.6);
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, r, 0, Math.PI * 2);
      ctx.stroke();

      // Secondary champagne-gold release halo
      ctx.strokeStyle = `rgba(230, 205, 150, ${(alpha * 0.65).toFixed(3)})`;
      ctx.lineWidth = 0.9;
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
   * Algorithmic AABB collision-free label placement solver.
   * Guarantees ZERO overlapping star labels or deflated provenance callouts
   * across 1440px desktop and 390px mobile viewports.
   */
  function drawCollisionFreeLabels(W, H) {
    const isNarrow = W < 640;
    const padX = 10;
    const topSafeY = isNarrow ? 94 : 98;
    const bottomSafeY = H - 38;

    const obstacles = [];
    const placedLabels = [];

    // Reserve inflated gravity well interiors, revealed star nuclei, and deflated core marks as obstacles
    for (const w of state.wells) {
      if (w.inflation > 0.32) {
        const half = w.currentR * 0.84;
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

    const findNonOverlappingBox = (anchorX, anchorY, boxW, boxH, offsetR, preferDir = null) => {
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

      // First pass: zero collision against both placed labels AND star/well obstacles
      for (const c of candidates) {
        const rect = {
          x: clamp(c.x, padX, Math.max(padX, W - padX - boxW)),
          y: clamp(c.y, topSafeY, Math.max(topSafeY, bottomSafeY - boxH)),
          w: boxW,
          h: boxH
        };
        const hitsLabel = placedLabels.some((p) => rectsOverlap(rect, p, 4));
        const hitsObstacle = obstacles.some((o) => rectsOverlap(rect, o, 2));
        if (!hitsLabel && !hitsObstacle) return rect;
      }

      // Second pass: vertical & horizontal search avoiding placed labels and star nuclei
      for (let step = 1; step <= 10; step += 1) {
        const dy = step * 16;
        for (const dir of [1, -1]) {
          for (const dx of [0, 32, -32, 68, -68]) {
            const rect = {
              x: clamp(anchorX - boxW * 0.5 + dx, padX, Math.max(padX, W - padX - boxW)),
              y: clamp(anchorY + dir * (offsetR + dy) - (dir < 0 ? boxH : 0), topSafeY, Math.max(topSafeY, bottomSafeY - boxH)),
              w: boxW,
              h: boxH
            };
            const hitsLabel = placedLabels.some((p) => rectsOverlap(rect, p, 4));
            const hitsObstacle = obstacles.some((o) => rectsOverlap(rect, o, 1));
            if (!hitsLabel && !hitsObstacle) return rect;
          }
        }
      }

      // Third pass: strictly zero label-to-label collision anywhere in safe field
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
    const metaFont = isNarrow ? '400 8px "DM Mono", monospace' : '400 8.5px "DM Mono", monospace';

    for (const s of revealedStars) {
      const text = isNarrow ? s.shortLabel : s.label;
      const lensInfo = LENS_META[s.lens] || LENS_META.agency;
      const isSelected = s.id === state.selectedStarId;

      ctx.font = starFont;
      const textW = ctx.measureText(text).width;
      ctx.font = metaFont;
      const subW = ctx.measureText(lensInfo.short).width;

      const boxW = Math.ceil(Math.max(textW, subW) + 12);
      const boxH = isNarrow ? 24 : 28;
      const rect = findNonOverlappingBox(s.apparentX, s.apparentY, boxW, boxH, isNarrow ? 13 : 16);
      if (!rect) continue;

      placedLabels.push(rect);

      // Subtle hairline leader if nudged away from star
      const cx = rect.x + rect.w * 0.5;
      const cy = rect.y + rect.h * 0.5;
      if (Math.hypot(cx - s.apparentX, cy - s.apparentY) > 26) {
        ctx.strokeStyle = "rgba(230, 205, 150, 0.28)";
        ctx.lineWidth = 0.75;
        ctx.beginPath();
        ctx.moveTo(s.apparentX, s.apparentY);
        ctx.lineTo(cx, rect.y + (cy > s.apparentY ? 0 : rect.h));
        ctx.stroke();
      }

      // Soft nocturnal legibility veil (no SaaS pill border, pure subtle ink lift)
      ctx.fillStyle = "rgba(12, 12, 10, 0.74)";
      ctx.fillRect(rect.x, rect.y, rect.w, rect.h);

      // Selected hairline gold accent bar on left edge
      if (isSelected) {
        ctx.fillStyle = "#e6cd96";
        ctx.fillRect(rect.x, rect.y + 3, 1.5, rect.h - 6);
      }

      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.font = starFont;
      ctx.fillStyle = isSelected ? "#e6cd96" : "#ece8df";
      ctx.fillText(text, rect.x + 6, rect.y + 2);

      ctx.font = metaFont;
      ctx.fillStyle = lensInfo.color;
      ctx.globalAlpha = 0.82;
      ctx.fillText(lensInfo.short, rect.x + 6, rect.y + (isNarrow ? 14 : 16));
      ctx.globalAlpha = 1;
    }

    // 2. Place Deflated Provenance Core Labels ("Collapsed: 10 reposts → 1 unverified root")
    const deflatedWells = state.wells.filter((w) => w.inflation <= 0.28);
    const colFont = isNarrow ? '400 8.5px "DM Mono", monospace' : '400 9.5px "DM Mono", monospace';
    ctx.font = colFont;

    for (const w of deflatedWells) {
      const pal = WELL_PALETTES[w.palette] || WELL_PALETTES.vermilion;
      const label = isNarrow ? w.collapsedShort : w.collapsedText;
      const textW = Math.min(ctx.measureText(label).width, W - 32);
      const boxW = Math.ceil(textW + 10);
      const boxH = isNarrow ? 15 : 17;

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

      const rect = findNonOverlappingBox(w.x, w.y, boxW, boxH, Math.max(15, w.currentR + 7), preferDir);
      if (!rect) continue;

      placedLabels.push(rect);

      const cx = rect.x + rect.w * 0.5;
      const cy = rect.y + rect.h * 0.5;
      ctx.strokeStyle = `rgba(${pal.primaryRgb.join(",")}, 0.42)`;
      ctx.lineWidth = 0.75;
      ctx.beginPath();
      ctx.moveTo(w.x, w.y);
      ctx.lineTo(cx, rect.y + (cy > w.y ? 0 : rect.h));
      ctx.stroke();

      ctx.fillStyle = "rgba(12, 12, 10, 0.84)";
      ctx.fillRect(rect.x, rect.y, rect.w, rect.h);

      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillStyle = `rgba(${pal.primaryRgb.join(",")}, 0.92)`;
      ctx.fillText(label, rect.x + 5, rect.y + rect.h * 0.5, boxW - 8);
    }

    // 3. Collision-checked Plate Caption when >= 5 Primary Stars form the Invariant Constellation
    if (revealedStars.length >= 5) {
      const capText = isNarrow
        ? "INVARIANT CONSTELLATION · WHAT HOLDS"
        : "INVARIANT TRIANGULATION CONSTELLATION · WHAT HOLDS";
      ctx.font = `500 ${isNarrow ? 8.5 : 9.5}px "DM Mono", monospace`;
      const capW = Math.ceil(ctx.measureText(capText).width + 12);
      const capH = 14;
      const capRect = {
        x: Math.round((W - capW) * 0.5),
        y: H - 48,
        w: capW,
        h: capH
      };
      const hitsAny =
        placedLabels.some((p) => rectsOverlap(capRect, p, 4)) ||
        obstacles.some((o) => rectsOverlap(capRect, o, 2));
      if (!hitsAny) {
        placedLabels.push(capRect);
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "rgba(230, 205, 150, 0.56)";
        ctx.fillText(capText, W * 0.5, capRect.y + capH * 0.5);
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

  function drawAzimuthCompass(W, H) {
    const railH = 30;
    const yTop = H - railH;
    const isNarrow = W < 640;

    ctx.save();

    // Subtle dark glass footer band
    ctx.fillStyle = "rgba(12, 12, 10, 0.84)";
    ctx.fillRect(0, yTop, W, railH);

    // Fine top hairline
    ctx.strokeStyle = "rgba(236, 232, 223, 0.14)";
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
    const scaleW = isNarrow ? Math.min(130, W * 0.34) : Math.min(340, W * 0.34);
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
      const tickH = isMajor ? 8 : 4;
      ctx.strokeStyle = deg === 0 ? "rgba(230, 205, 150, 0.72)" : "rgba(236, 232, 223, 0.24)";
      ctx.lineWidth = isMajor ? 1 : 0.7;
      ctx.beginPath();
      ctx.moveTo(tx, yTop + 1);
      ctx.lineTo(tx, yTop + 1 + tickH);
      ctx.stroke();
    }
    ctx.restore();

    // Fixed champagne-gold center index triangle
    ctx.fillStyle = "#e6cd96";
    ctx.beginPath();
    ctx.moveTo(W * 0.5, yTop + 13);
    ctx.lineTo(W * 0.5 - 3.5, yTop + 19);
    ctx.lineTo(W * 0.5 + 3.5, yTop + 19);
    ctx.closePath();
    ctx.fill();

    // Crisp DM Mono telemetry readouts
    ctx.font = `400 ${isNarrow ? 9 : 10}px "DM Mono", monospace`;
    ctx.textBaseline = "middle";
    const midY = yTop + railH * 0.55;

    ctx.textAlign = "left";
    ctx.fillStyle = "rgba(236, 232, 223, 0.76)";
    const leftText = isNarrow
      ? `AZ ${azSign}${azDeg.toFixed(1)}°`
      : `AZIMUTH ${azSign}${azDeg.toFixed(1)}°  ·  ELEV ${elSign}${elDeg.toFixed(1)}°`;
    ctx.fillText(leftText, isNarrow ? 12 : 24, midY);

    ctx.textAlign = "right";
    ctx.fillStyle = "rgba(230, 205, 150, 0.72)";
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

  window.__dreamApi = {
    id: "v6-gravitational-parallax",
    selectCase(id) {
      return selectCase(id);
    },
    setInteractiveDemoState,
    getMetrics
  };

  /* ─── Boot Observatory ─── */
  renderCaseTabs();
  resizeCanvas();
  selectCase(REFRACTION_CASES[0].id);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initObservatory, { once: true });
} else {
  initObservatory();
}
