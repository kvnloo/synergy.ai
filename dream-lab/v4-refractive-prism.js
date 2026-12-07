import {
  REFRACTION_CASES,
  OBSERVER_SHELLS,
  PROJECTION_LAYERS,
  articles,
  diversityStats
} from "./dream-data.js";

const SHELL_PRINT = {
  feed: {
    ink: "#d93d1c",
    textInk: "#b83315",
    glow: "rgba(229, 82, 45, 0.16)",
    short: "VIRAL FEED",
    mobileShort: "FEED",
    layerRole: "L4 ECHO",
    provenance: "Composite lens note",
    corroborates: false,
    n: 1.66
  },
  ai: {
    ink: "#6c3a99",
    textInk: "#5b2e85",
    glow: "rgba(108, 58, 153, 0.14)",
    short: "SYNTHETIC AI",
    mobileShort: "AI",
    layerRole: "L4 SYNTH",
    provenance: "Composite lens note",
    corroborates: false,
    n: 1.60
  },
  agency: {
    ink: "#1e6593",
    textInk: "#17537a",
    glow: "rgba(30, 101, 147, 0.14)",
    short: "AGENCY SITREP",
    mobileShort: "AGENCY",
    layerRole: "L3 AGENCY",
    provenance: "Attributed agency span",
    corroborates: true,
    n: 1.53
  },
  local: {
    ink: "#227a54",
    textInk: "#1b6545",
    glow: "rgba(34, 122, 84, 0.16)",
    short: "FIELD RESPONDER",
    mobileShort: "FIELD",
    layerRole: "L1 FIELD",
    provenance: "Composite lens note",
    corroborates: true,
    n: 1.50
  },
  resident: {
    ink: "#a66d14",
    textInk: "#87560c",
    glow: "rgba(166, 109, 20, 0.15)",
    short: "AFFECTED PERSON",
    mobileShort: "PERSON",
    layerRole: "L0–L1 RESIDENT",
    provenance: "Composite lens note",
    corroborates: true,
    n: 1.48
  }
};

const CASE_RECEIPTS = {
  "sudan-corridor": [
    { label: "UN OCHA Sudan ↗", url: "https://www.unocha.org/sudan" },
    { label: "UNHCR Emergency ↗", url: "https://www.unhcr.org/emergencies/sudan-emergency" },
    { label: "ICRC Sudan ↗", url: "https://www.icrc.org/en/where-we-work/africa/sudan" },
    { label: "MSF Conflict Response ↗", url: "https://www.msf.org/sudan" }
  ],
  "night-heat-grid": [
    { label: "WHO Heat & Health ↗", url: "https://www.who.int/news-room/fact-sheets/detail/climate-change-heat-and-health" },
    { label: "The Lancet Countdown ↗", url: "https://www.thelancet.com/" },
    { label: "IEA Electricity ↗", url: "https://www.iea.org/" },
    { label: "Sphere Shelter & Health ↗", url: "https://spherestandards.org/handbook-2018/" }
  ],
  "glp1-patent-counterfeit": [
    { label: "WHO EML 2025 ↗", url: "https://www.who.int/news/item/05-09-2025-who-updates-list-of-essential-medicines-to-include-key-cancer--diabetes-treatments" },
    { label: "WHO GLP-1 Guideline ↗", url: "https://www.who.int/news/item/01-12-2025-who-issues-global-guideline-on-the-use-of-glp-1-medicines-in-treating-obesity" },
    { label: "WHO Falsified Alert ↗", url: "https://www.who.int/news/item/20-06-2024-who-issues-warning-on-falsified-medicines-used-for-diabetes-treatment-and-weight-loss" },
    { label: "STEP 1 Trial (PubMed) ↗", url: "https://pubmed.ncbi.nlm.nih.gov/33567185/" }
  ],
  "ai-slop-consensus": [
    { label: "Reuters DNR ↗", url: "https://reutersinstitute.politics.ox.ac.uk/digital-news-report" },
    { label: "Epistemedia Invariants ↗", url: "https://github.com/yoheinakajima/epistemedia#repository-invariants" },
    { label: "ICRC Data Protection ↗", url: "https://www.icrc.org/en/publication/4305-handbook-data-protection-humanitarian-action-third-edition" },
    { label: "Epistemedia Governance ↗", url: "https://github.com/yoheinakajima/epistemedia/blob/main/docs/governance.md" }
  ]
};

const LAYER_PRINT_INK = {
  L0: "#1b6545",
  L1: "#17537a",
  L2: "#87560c",
  L3: "#9a5d11",
  L4: "#b83315"
};

const PAPER = "#f3efe4";
const PAPER_LIGHT = "#faf7ef";
const INK = "#102541";
const INK_SOFT = "#516071";
const BRASS = "#966c22";
const VERMILION = "#e5522d";
const SAGE = "#227a54";

const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

const state = {
  caseId: REFRACTION_CASES[0].id,
  prismX: 0.36,
  prismYOffset: 0,
  prismAngleDeg: 0,
  lensActive: false,
  lensLift: 0,
  lensX: 0.67,
  slabDown: false,
  slabHinge: 0,
  isolatedShell: null,
  hoveredShell: null,
  mobileSelectedShell: "agency",
  dragging: null,
  dragStartPointer: null,
  dragStartValues: null,
  hasInteracted: false,
  reducedMotion: motionQuery.matches,
  phase: 0,
  width: 760,
  height: 620,
  dpr: 2,
  isMobile: false,
  plateAnchors: [],
  lastOptics: null
};

const dom = {
  mastheadStats: document.getElementById("masthead-stats"),
  caseIndex: document.getElementById("case-index"),
  caseKicker: document.getElementById("case-kicker"),
  caseTitle: document.getElementById("case-title"),
  caseGap: document.getElementById("case-gap"),
  readoutStatus: document.getElementById("readout-status"),
  readoutMode: document.getElementById("readout-mode"),
  readoutPrism: document.getElementById("readout-prism"),
  readoutSpan: document.getElementById("readout-span"),
  tiltSlider: document.getElementById("tilt-slider"),
  tiltVal: document.getElementById("tilt-val"),
  btnLens: document.getElementById("btn-lens"),
  btnSlab: document.getElementById("btn-slab"),
  btnReset: document.getElementById("btn-reset"),
  mobileSlitHeadline: document.getElementById("mobile-slit-headline"),
  slitHeadline: document.getElementById("slit-headline"),
  stage: document.getElementById("optical-stage"),
  canvasFrame: document.getElementById("optical-canvas-frame"),
  canvas: document.getElementById("optical-canvas"),
  stageCallout: document.getElementById("stage-callout"),
  calloutKicker: document.getElementById("callout-kicker"),
  calloutMetric: document.getElementById("callout-metric"),
  calloutBody: document.getElementById("callout-body"),
  calloutFacts: document.getElementById("callout-facts"),
  stageDragHint: document.getElementById("stage-drag-hint"),
  mobilePrismSlider: document.getElementById("mobile-prism-slider"),
  mobilePrismVal: document.getElementById("mobile-prism-val"),
  mobileTiltSlider: document.getElementById("mobile-tilt-slider"),
  mobileTiltVal: document.getElementById("mobile-tilt-val"),
  mobileLensField: document.getElementById("mobile-lens-field"),
  mobileLensSlider: document.getElementById("mobile-lens-slider"),
  mobileLensVal: document.getElementById("mobile-lens-val"),
  quoteWall: document.getElementById("quote-wall"),
  mobileRayTabs: document.getElementById("mobile-ray-tabs"),
  quotePlates: document.getElementById("quote-plates"),
  btnClearIsolate: document.getElementById("btn-clear-isolate"),
  ledgerHoldsCol: document.getElementById("ledger-holds-col"),
  ledgerHolds: document.getElementById("ledger-holds"),
  ledgerTension: document.getElementById("ledger-tension"),
  ledgerOpen: document.getElementById("ledger-open"),
  ledgerLever: document.getElementById("ledger-lever"),
  ledgerReceipts: document.getElementById("ledger-receipts"),
  groundCopy: document.getElementById("ground-copy"),
  synergyBriefLine: document.getElementById("synergy-brief-line"),
  layersList: document.getElementById("layers-list")
};

const ctx = dom.canvas.getContext("2d");

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function degToRad(deg) {
  return (deg * Math.PI) / 180;
}

function formatSignedDeg(deg, decimals = 0) {
  const rounded = Number(deg.toFixed(decimals));
  const absStr = Math.abs(rounded).toFixed(decimals);
  if (rounded > 0) return `+${absStr}°`;
  if (rounded < 0) return `−${absStr}°`;
  return `${absStr}°`;
}

function getCurrentCase() {
  return REFRACTION_CASES.find((c) => c.id === state.caseId) || REFRACTION_CASES[0];
}

function getLinkedArticleInfo(refCase) {
  const primary = articles.find((a) => a.id === refCase.articleId) || null;
  const secondary = articles.find((a) => a.id === refCase.secondaryArticleId) || null;
  const stats = primary ? diversityStats(primary) : null;
  return { primary, secondary, stats };
}

function getActiveIsolatedShell() {
  return state.hoveredShell || state.isolatedShell;
}

/**
 * Reserve curly quotation marks strictly for attributed agency spans.
 * Persona / composite lens notes are rendered cleanly without fake verbatim quotes.
 */
function formatShellExcerpt(shellId, excerpt) {
  const raw = String(excerpt || "").trim();
  if (shellId === "agency") {
    return raw;
  }
  return raw.replace(/[“”]/g, "").trim();
}

function drawRoundedRectPath(x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

/**
 * Exact Snell's law total deviation through a 60° crown-glass prism.
 */
function snellPrismDeviationDeg(incDeg, n) {
  const A = Math.PI / 3;
  const i1 = degToRad(clamp(incDeg, 16, 74));
  const sinR1 = clamp(Math.sin(i1) / n, -0.985, 0.985);
  const r1 = Math.asin(sinR1);
  const i2 = A - r1;
  const sinR2 = clamp(n * Math.sin(i2), -0.985, 0.985);
  const r2 = Math.asin(sinR2);
  return ((i1 + r2 - A) * 180) / Math.PI;
}

function intersectHorizontalRaySegment(rayY, minX, p1, p2) {
  const dy = p2.y - p1.y;
  if (Math.abs(dy) < 1e-6) return null;
  const t = (rayY - p1.y) / dy;
  if (t < 0 || t > 1) return null;
  const x = p1.x + t * (p2.x - p1.x);
  if (x < minX) return null;
  return { x, y: rayY, t };
}

function pointInTriangle(px, py, a, b, c) {
  const area = (p1, p2, p3) => (p1.x - p3.x) * (p2.y - p3.y) - (p2.x - p3.x) * (p1.y - p3.y);
  const d1 = area({ x: px, y: py }, a, b);
  const d2 = area({ x: px, y: py }, b, c);
  const d3 = area({ x: px, y: py }, c, a);
  const hasNeg = d1 < 0 || d2 < 0 || d3 < 0;
  const hasPos = d1 > 0 || d2 > 0 || d3 > 0;
  return !(hasNeg && hasPos);
}

function distToSegment(px, py, ax, ay, bx, by) {
  const vx = bx - ax;
  const vy = by - ay;
  const wx = px - ax;
  const wy = py - ay;
  const lenSq = vx * vx + vy * vy;
  if (lenSq < 1e-6) return Math.hypot(px - ax, py - ay);
  const t = clamp((wx * vx + wy * vy) / lenSq, 0, 1);
  return Math.hypot(px - (ax + t * vx), py - (ay + t * vy));
}

function resizeCanvas() {
  const rect = dom.canvasFrame.getBoundingClientRect();
  const width = Math.max(280, Math.round(rect.width));
  const height = Math.max(260, Math.round(rect.height));
  const dpr = Math.max(2, Math.min(window.devicePixelRatio || 1, 3));

  state.width = width;
  state.height = height;
  state.dpr = dpr;
  state.isMobile = window.innerWidth <= 979;

  if (dom.canvas.width !== Math.round(width * dpr) || dom.canvas.height !== Math.round(height * dpr)) {
    dom.canvas.width = Math.round(width * dpr);
    dom.canvas.height = Math.round(height * dpr);
  }
  measurePlateAnchors();
}

function measurePlateAnchors() {
  const topRailY = state.isMobile ? 18 : 26;
  const bottomRailY = state.height - (state.isMobile ? 18 : 26);

  if (state.isMobile) {
    const startY = topRailY + 24;
    const endY = bottomRailY - 10;
    const usable = Math.max(80, endY - startY);
    state.plateAnchors = OBSERVER_SHELLS.map((_, i) => startY + (usable * i) / (OBSERVER_SHELLS.length - 1));
    return;
  }

  const canvasRect = dom.canvasFrame.getBoundingClientRect();
  const plateEls = dom.quotePlates.querySelectorAll(".quote-plate");
  if (!plateEls.length || canvasRect.height < 40) {
    const usable = bottomRailY - topRailY - 36;
    state.plateAnchors = OBSERVER_SHELLS.map((_, i) => topRailY + 18 + (usable * i) / (OBSERVER_SHELLS.length - 1));
    return;
  }

  state.plateAnchors = Array.from(plateEls).map((el) => {
    const r = el.getBoundingClientRect();
    const centerY = r.top + r.height / 2 - canvasRect.top;
    return clamp(centerY, topRailY + 14, bottomRailY - 14);
  });
}

/**
 * Pure optical physics computation for every frame & metrics readback.
 */
function computeOpticalSystem() {
  const refCase = getCurrentCase();
  const W = state.width;
  const H = state.height;
  const isMobile = state.isMobile;
  const topRailY = isMobile ? 18 : 26;
  const bottomRailY = H - (isMobile ? 18 : 26);
  const midY = H * 0.5;
  const entryX = isMobile ? 10 : 22;
  const receptorX = isMobile ? W - 12 : W - 50;

  const minPrismX = entryX + (isMobile ? 48 : 185);
  const maxPrismX = receptorX - (isMobile ? 132 : 210);
  const prismCenterX = clamp(state.prismX * W, minPrismX, Math.max(minPrismX + 20, maxPrismX));
  const prismCenterY = clamp(
    midY + state.prismYOffset * (H * 0.42),
    topRailY + (isMobile ? 44 : 70),
    bottomRailY - (isMobile ? 44 : 70)
  );
  const prismR = isMobile ? 35 : 62;
  const phi = degToRad(state.prismAngleDeg);

  const baseVerts = [
    { x: 0, y: -prismR }, // V0: apex
    { x: prismR * Math.cos(Math.PI / 6), y: prismR * Math.sin(Math.PI / 6) }, // V1: bottom-right
    { x: -prismR * Math.cos(Math.PI / 6), y: prismR * Math.sin(Math.PI / 6) } // V2: bottom-left
  ];

  const verts = baseVerts.map((v) => ({
    x: prismCenterX + v.x * Math.cos(phi) - v.y * Math.sin(phi),
    y: prismCenterY + v.x * Math.sin(phi) + v.y * Math.cos(phi)
  }));

  const [vApex, vRight, vLeft] = verts;
  const prismRightX = Math.max(vApex.x, vRight.x, vLeft.x);

  // Rotation handle slightly past apex along prism symmetry axis
  const apexHandle = {
    x: prismCenterX + (prismR + (isMobile ? 16 : 22)) * Math.sin(phi),
    y: prismCenterY - (prismR + (isMobile ? 16 : 22)) * Math.cos(phi)
  };

  // Intersect horizontal entry beam y = midY with triangle edges
  const edges = [
    [vLeft, vApex],
    [vApex, vRight],
    [vRight, vLeft]
  ];
  const hits = [];
  for (const [p1, p2] of edges) {
    const h = intersectHorizontalRaySegment(midY, entryX, p1, p2);
    if (h) hits.push(h);
  }
  hits.sort((a, b) => a.x - b.x);
  const prismInBeam = hits.length >= 2 && hits[hits.length - 1].x - hits[0].x > 8;
  const entryHit = prismInBeam ? hits[0] : { x: receptorX, y: midY };

  // Hinged Algorithmic Feed Slab geometry
  const slabX = clamp(
    prismRightX + (isMobile ? 22 : 44),
    prismCenterX + prismR * 1.15,
    receptorX - (isMobile ? 86 : 168)
  );
  const slabWidth = isMobile ? 14 : 20;
  const slabEffective = state.slabHinge > 0.72 && prismInBeam;

  // Compute unlensed refracted rays first so the converging lens can seat cleanly over the corroborated band
  const nominalIncDeg = 42;
  const liveIncDeg = nominalIncDeg + state.prismAngleDeg;

  const baseRays = OBSERVER_SHELLS.map((shell, idx) => {
    const shellData = refCase.shells[shell.id];
    const print = SHELL_PRINT[shell.id];
    const dev0 = snellPrismDeviationDeg(nominalIncDeg, print.n);
    const devNow = snellPrismDeviationDeg(liveIncDeg, print.n);
    const snellShift = (devNow - dev0) * 1.45;
    const refractedAngleDeg = clamp(
      shellData.angleDeg + state.prismAngleDeg * 0.34 + (shellData.angleDeg < 0 ? -snellShift : snellShift),
      -44,
      44
    );
    let rad = degToRad(refractedAngleDeg);

    // Internal exit point along right prism face (vApex -> vRight)
    const exitT = clamp(0.18 + idx * 0.165, 0.14, 0.88);
    const exitPt = {
      x: vApex.x + (vRight.x - vApex.x) * exitT,
      y: vApex.y + (vRight.y - vApex.y) * exitT
    };

    const anchorY = state.plateAnchors[idx] ?? (topRailY + ((bottomRailY - topRailY) * (idx + 0.5)) / 5);

    // Straight-line projection onto vertical receptor plane x = receptorX
    const dxWall = Math.max(10, receptorX - exitPt.x);
    let wallX = receptorX;
    let wallY = exitPt.y + dxWall * Math.tan(rad);
    const clippedRail = false;

    // Honest routing: rays never bounce off a rail. Clamp the landing point on the wall and
    // re-derive the ray angle so every ray is a straight segment ending at x = receptorX.
    const topWallMargin = isMobile ? 24 : 14;
    const botWallMargin = isMobile ? 10 : 14;
    const clampedWallY = clamp(wallY, topRailY + topWallMargin, bottomRailY - botWallMargin);
    if (clampedWallY !== wallY) {
      wallY = clampedWallY;
      rad = Math.atan2(wallY - exitPt.y, dxWall);
    }

    const slabY = exitPt.y + Math.max(0, slabX - exitPt.x) * Math.tan(rad);

    return {
      id: shell.id,
      index: idx,
      shell,
      data: shellData,
      print,
      angleDeg: shellData.angleDeg,
      refractedAngleDeg,
      rad,
      exitPt,
      wallPt: { x: wallX, y: wallY },
      clippedRail,
      slabPt: { x: slabX, y: clamp(slabY, topRailY + 10, bottomRailY - 10) },
      anchorY,
      corroborates: print.corroborates,
      converges: false,
      attenuated: false,
      amplified: false,
      lensPt: null
    };
  });

  // Converging Lens geometry (positioned over the corroborated lower ray band)
  const minLensX = Math.min(receptorX - (isMobile ? 96 : 142), Math.max(slabX + (isMobile ? 22 : 52), prismRightX + (isMobile ? 40 : 94)));
  const maxLensX = receptorX - (isMobile ? 84 : 118);
  const lensX = clamp(state.lensX * W, minLensX, Math.max(minLensX + 8, maxLensX));

  // Evaluate corroborated rays at lensX to seat the biconvex glass cleanly over them
  const corrobAtLens = baseRays
    .filter((r) => r.corroborates)
    .map((r) => r.exitPt.y + Math.max(0, lensX - r.exitPt.x) * Math.tan(r.rad));
  const nonCorrobLowestAtLens = Math.max(
    ...baseRays
      .filter((r) => !r.corroborates)
      .map((r) => r.exitPt.y + Math.max(0, lensX - r.exitPt.x) * Math.tan(r.rad))
  );

  const minCorrobY = Math.min(...corrobAtLens);
  const maxCorrobY = Math.max(...corrobAtLens);
  // Aperture top sits midway between the lowest non-corroborating ray and the highest corroborating ray,
  // so Viral Feed and Synthetic AI physically miss the glass while the other three pass through it.
  const gapMid = (nonCorrobLowestAtLens + minCorrobY) / 2;
  const lensTopLimit = Math.max(Math.min(gapMid, minCorrobY - 6), topRailY + (isMobile ? 38 : 66));
  const lensTopY = clamp(Math.max(gapMid, minCorrobY - (isMobile ? 12 : 20)), lensTopLimit, bottomRailY - (isMobile ? 70 : 126));
  const lensBottomY = clamp(maxCorrobY + (isMobile ? 10 : 18), lensTopY + (isMobile ? 62 : 118), bottomRailY - (isMobile ? 10 : 16));
  const lensCenterY = (lensTopY + lensBottomY) / 2;
  const lensHalfH = (lensBottomY - lensTopY) / 2;
  const lensThickness = isMobile ? 13 : 20;

  // Optimal lens position gives sharpest caustic focus (thin-lens focusing feel)
  const optimalLensNorm = 0.67;
  const lensNormDist = Math.abs(state.lensX - optimalLensNorm);
  const focusSharpness = clamp(1 - lensNormDist * 2.2, 0.72, 0.99);

  const focalLength = clamp((receptorX - lensX) * (isMobile ? 0.42 : 0.48), isMobile ? 32 : 68, isMobile ? 50 : 106);
  const focalX = clamp(lensX + focalLength, lensX + (isMobile ? 28 : 54), receptorX - (isMobile ? 48 : 88));
  const focalY = clamp(
    lensCenterY + (isMobile ? -2 : 2) + state.prismAngleDeg * 0.9,
    topRailY + (isMobile ? 38 : 70),
    bottomRailY - (isMobile ? 54 : 58)
  );

  const lensOpticalActive = state.lensLift > 0.65 && prismInBeam && !slabEffective;

  // Finalize ray routing states
  for (const ray of baseRays) {
    const yAtLens = ray.exitPt.y + Math.max(0, lensX - ray.exitPt.x) * Math.tan(ray.rad);
    ray.lensPt = { x: lensX, y: clamp(yAtLens, topRailY + 10, bottomRailY - 10) };

    if (slabEffective) {
      if (ray.id === "feed") {
        ray.amplified = true;
        ray.attenuated = false;
      } else {
        ray.attenuated = true;
      }
      ray.converges = false;
    } else if (lensOpticalActive) {
      const hitsAperture = yAtLens >= lensTopY && yAtLens <= lensBottomY;
      ray.converges = ray.corroborates && hitsAperture;
    }
  }

  const angles = baseRays.map((r) => r.refractedAngleDeg);
  const dispersionSpanDeg = Math.round(Math.max(...angles) - Math.min(...angles));

  const vernierR = clamp(
    Math.min(receptorX - prismCenterX - (isMobile ? 24 : 80), H * (isMobile ? 0.37 : 0.36)),
    isMobile ? 70 : 128,
    isMobile ? 118 : 196
  );

  const optics = {
    W,
    H,
    isMobile,
    topRailY,
    bottomRailY,
    midY,
    entryX,
    receptorX,
    prismCenterX,
    prismCenterY,
    prismR,
    prismRightX,
    verts,
    apexHandle,
    prismInBeam,
    entryHit,
    liveIncDeg,
    vernierR,
    slabX,
    slabWidth,
    slabEffective,
    lensX,
    lensTopY,
    lensBottomY,
    lensCenterY,
    lensHalfH,
    lensThickness,
    lensOpticalActive,
    focalPoint: { x: focalX, y: focalY },
    focusSharpness,
    dispersionSpanDeg,
    rays: baseRays
  };

  state.lastOptics = optics;
  return optics;
}

/* ── Canvas Drawing Helpers (Newtonian Opticks Broadsheet Print) ──────── */

function drawPaperGridAndRails(o) {
  const { W, H, topRailY, bottomRailY, midY, entryX, receptorX, isMobile } = o;

  ctx.save();

  // Delicate engraved bench grid (subtle drafting hairlines)
  ctx.strokeStyle = "rgba(16, 37, 65, 0.055)";
  ctx.lineWidth = 1;
  const step = isMobile ? 32 : 44;
  ctx.beginPath();
  for (let x = entryX + step; x < receptorX; x += step) {
    ctx.moveTo(x + 0.5, topRailY);
    ctx.lineTo(x + 0.5, bottomRailY);
  }
  for (let y = topRailY + step; y < bottomRailY; y += step) {
    ctx.moveTo(entryX, y + 0.5);
    ctx.lineTo(receptorX, y + 0.5);
  }
  ctx.stroke();

  // Horizontal optical axis 0° centerline
  ctx.strokeStyle = "rgba(16, 37, 65, 0.25)";
  ctx.lineWidth = 1;
  ctx.setLineDash([5, 5]);
  ctx.beginPath();
  ctx.moveTo(entryX, midY + 0.5);
  ctx.lineTo(receptorX, midY + 0.5);
  ctx.stroke();
  ctx.setLineDash([]);

  // Top & Bottom optical bench brass/navy rails
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(entryX, topRailY + 0.5);
  ctx.lineTo(receptorX, topRailY + 0.5);
  ctx.moveTo(entryX, bottomRailY + 0.5);
  ctx.lineTo(receptorX, bottomRailY + 0.5);
  ctx.stroke();

  // Secondary brass double-line inside rail
  ctx.strokeStyle = "rgba(150, 108, 34, 0.55)";
  ctx.lineWidth = 0.85;
  ctx.beginPath();
  ctx.moveTo(entryX, topRailY + 3.5);
  ctx.lineTo(receptorX, topRailY + 3.5);
  ctx.moveTo(entryX, bottomRailY - 3.5);
  ctx.lineTo(receptorX, bottomRailY - 3.5);
  ctx.stroke();

  // Engraved millimeter ruler ticks along top and bottom rails
  const railSpan = receptorX - entryX;
  const tickCount = isMobile ? 25 : 50;
  ctx.strokeStyle = "rgba(16, 37, 65, 0.44)";
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  for (let i = 0; i <= tickCount; i++) {
    const t = i / tickCount;
    const x = entryX + t * railSpan;
    const major = i % 5 === 0;
    const len = major ? 7 : 3.5;
    ctx.moveTo(x + 0.5, topRailY);
    ctx.lineTo(x + 0.5, topRailY + len);
    ctx.moveTo(x + 0.5, bottomRailY);
    ctx.lineTo(x + 0.5, bottomRailY - len);
  }
  ctx.stroke();

  // Rail scale numerals
  if (!isMobile) {
    ctx.fillStyle = INK_SOFT;
    ctx.font = '500 9px "DM Mono", monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    for (let i = 0; i <= 10; i += 2) {
      const x = entryX + (i / 10) * railSpan;
      ctx.fillText(`${(i / 10).toFixed(1)}`, x, topRailY - 5);
    }

    // Engraved Plate Figure Caption (Top-left open newsprint)
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillStyle = INK;
    ctx.font = '500 9.5px "DM Mono", monospace';
    ctx.fillText("FIG. IV · SNELL DISPERSION BENCH", entryX + 6, topRailY + 12);
    ctx.fillStyle = INK_SOFT;
    ctx.font = '400 9px "DM Mono", monospace';
    ctx.fillText(`APEX 60° · n = 1.48–1.66 · i₁ ${o.liveIncDeg.toFixed(1)}°`, entryX + 6, topRailY + 26);
    ctx.fillText(`OPTICAL SPAN ${o.dispersionSpanDeg}° · SCALE −40° TO +40°`, entryX + 6, topRailY + 39);
  }

  // Right receptor vertical vernier rule
  ctx.strokeStyle = "rgba(16, 37, 65, 0.35)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(receptorX + 0.5, topRailY);
  ctx.lineTo(receptorX + 0.5, bottomRailY);
  ctx.stroke();

  ctx.restore();
}

function drawVernierProtractor(o) {
  const { prismCenterX, prismCenterY, vernierR, isMobile, rays, prismInBeam } = o;

  ctx.save();

  const startAngle = degToRad(-42);
  const endAngle = degToRad(42);

  // Outer & inner vernier brass/navy arcs
  ctx.strokeStyle = "rgba(16, 37, 65, 0.34)";
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.arc(prismCenterX, prismCenterY, vernierR, startAngle, endAngle);
  ctx.stroke();

  ctx.strokeStyle = "rgba(150, 108, 34, 0.42)";
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.arc(prismCenterX, prismCenterY, vernierR - 7, startAngle, endAngle);
  ctx.stroke();

  // Inner reference arc
  ctx.strokeStyle = "rgba(16, 37, 65, 0.12)";
  ctx.lineWidth = 0.8;
  ctx.setLineDash([2, 4]);
  ctx.beginPath();
  ctx.arc(prismCenterX, prismCenterY, vernierR * 0.54, startAngle, endAngle);
  ctx.stroke();
  ctx.setLineDash([]);

  // Degree ticks −40° ... 0° ... +40° (numerals drawn in post-ray pass with #f3efe4 pill knockouts)
  for (let deg = -40; deg <= 40; deg += 2) {
    const rad = degToRad(deg);
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    const isMajor = deg % 10 === 0;
    const isMed = deg % 5 === 0;
    const inner = vernierR - (isMajor ? 10 : isMed ? 7 : 4);
    const outer = vernierR + (isMajor ? 3 : 0);

    ctx.strokeStyle = isMajor ? "rgba(16, 37, 65, 0.72)" : "rgba(16, 37, 65, 0.30)";
    ctx.lineWidth = isMajor ? 1.1 : 0.75;
    ctx.beginPath();
    ctx.moveTo(prismCenterX + inner * cos, prismCenterY + inner * sin);
    ctx.lineTo(prismCenterX + outer * cos, prismCenterY + outer * sin);
    ctx.stroke();
  }

  // Ink diamond vernier markers at exact ray refraction angles
  if (prismInBeam) {
    const activeIso = getActiveIsolatedShell();
    for (const ray of rays) {
      const dimmed = activeIso && activeIso !== ray.id;
      const cos = Math.cos(ray.rad);
      const sin = Math.sin(ray.rad);
      const mx = prismCenterX + vernierR * cos;
      const my = prismCenterY + vernierR * sin;

      ctx.save();
      ctx.globalAlpha = ray.attenuated ? 0.3 : dimmed ? 0.25 : 0.95;
      ctx.fillStyle = ray.print.ink;
      ctx.translate(mx, my);
      ctx.rotate(ray.rad);
      ctx.beginPath();
      ctx.moveTo(4.5, 0);
      ctx.lineTo(0, 3.2);
      ctx.lineTo(-4.5, 0);
      ctx.lineTo(0, -3.2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  ctx.restore();
}

/**
 * Post-ray vernier degree numerals with clean #f3efe4 pill knockouts
 * and automatic ray-clearance offset (e.g. +20° stays completely clear of the green ray).
 */
function drawVernierLabels(o) {
  const { prismCenterX, prismCenterY, vernierR, isMobile, rays, prismInBeam, topRailY, bottomRailY } = o;

  ctx.save();
  ctx.font = `${isMobile ? "500 7.8px" : "500 9px"} "DM Mono", monospace`;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";

  const stepDeg = isMobile ? 20 : 10;
  for (let deg = -40; deg <= 40; deg += stepDeg) {
    const rad = degToRad(deg);
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    const labelR = vernierR + (isMobile ? 10 : 15);
    const lx = prismCenterX + labelR * cos;
    let ly = prismCenterY + labelR * sin;
    const label = deg === 0 ? "0°" : deg > 0 ? `+${deg}°` : `−${Math.abs(deg)}°`;
    const tw = ctx.measureText(label).width;

    // Nudge degree tick cleanly clear of any intersecting spectral ray
    if (prismInBeam && !isMobile) {
      const sampleX = lx + tw * 0.45;
      const rayYs = rays
        .filter((r) => sampleX >= r.exitPt.x)
        .map((r) => r.exitPt.y + (sampleX - r.exitPt.x) * Math.tan(r.rad));
      const minClearance = (yVal) =>
        rayYs.reduce((best, ry) => Math.min(best, Math.abs(yVal - ry)), Infinity);

      if (minClearance(ly) < 11) {
        const upY = clamp(ly - 11, topRailY + 12, bottomRailY - 12);
        const downY = clamp(ly + 11, topRailY + 12, bottomRailY - 12);
        ly = minClearance(upY) >= minClearance(downY) ? upY : downY;
      }
    }

    const padX = isMobile ? 2.5 : 3.5;
    const pillH = isMobile ? 11 : 12.5;
    drawRoundedRectPath(lx - 4 - padX, ly - pillH / 2, tw + padX * 2, pillH, 2.5);
    ctx.fillStyle = PAPER;
    ctx.fill();

    ctx.fillStyle = deg === 0 ? INK : INK_SOFT;
    ctx.fillText(label, lx - 4, ly + 0.5);
  }

  ctx.restore();
}

function drawEntryCollimatorAndBeam(o) {
  const { entryX, midY, entryHit, prismInBeam, isMobile } = o;

  ctx.save();

  // Brass & navy collimator jaws on left edge
  const slitHalf = isMobile ? 7 : 10;
  ctx.fillStyle = INK;
  ctx.fillRect(entryX - 5, midY - slitHalf - 22, 7, 22);
  ctx.fillRect(entryX - 5, midY + slitHalf, 7, 22);
  ctx.fillStyle = BRASS;
  ctx.fillRect(entryX + 2, midY - slitHalf - 16, 2.5, 16);
  ctx.fillRect(entryX + 2, midY + slitHalf, 2.5, 16);

  // Incoming stark white/navy compressed headline beam
  const beamEndX = entryHit.x;
  const beamLen = Math.max(0, beamEndX - entryX);

  // Soft ivory illumination wash
  const washGrad = ctx.createLinearGradient(entryX, midY - 12, entryX, midY + 12);
  washGrad.addColorStop(0, "rgba(16, 37, 65, 0)");
  washGrad.addColorStop(0.5, "rgba(255, 253, 247, 0.92)");
  washGrad.addColorStop(1, "rgba(16, 37, 65, 0)");
  ctx.fillStyle = washGrad;
  ctx.fillRect(entryX, midY - 12, beamLen, 24);

  // Crisp navy-sheathed compressed white beam
  const coreH = isMobile ? 7 : 10;
  ctx.fillStyle = "#fffdf8";
  ctx.fillRect(entryX, midY - coreH / 2, beamLen, coreH);

  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.65;
  ctx.beginPath();
  ctx.moveTo(entryX, midY - coreH / 2);
  ctx.lineTo(beamEndX, midY - coreH / 2);
  ctx.moveTo(entryX, midY + coreH / 2);
  ctx.lineTo(beamEndX, midY + coreH / 2);
  ctx.stroke();

  // Internal fine collimation ticks moving right (static if reduced motion)
  ctx.strokeStyle = "rgba(16, 37, 65, 0.42)";
  ctx.lineWidth = 1;
  const spacing = isMobile ? 22 : 28;
  const offset = state.reducedMotion ? 8 : (state.phase * 38) % spacing;
  ctx.beginPath();
  for (let x = entryX + offset; x < beamEndX - 10; x += spacing) {
    ctx.moveTo(x - 4, midY - 2.5);
    ctx.lineTo(x + 2, midY);
    ctx.lineTo(x - 4, midY + 2.5);
  }
  ctx.stroke();

  if (!prismInBeam) {
    ctx.fillStyle = INK;
    ctx.font = '500 10px "DM Mono", monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    ctx.fillText("UNSPLIT HEADLINE · SLIDE PRISM INTO BEAM", (entryX + beamEndX) * 0.5, midY - 16);
  }

  ctx.restore();
}

function drawSpectralRay(o, ray) {
  const { receptorX, W, isMobile, slabX, slabEffective, lensX, lensOpticalActive, focalPoint } = o;
  const activeIso = getActiveIsolatedShell();
  const isIso = activeIso === ray.id;
  const isDimmed = Boolean(activeIso && !isIso);

  const ink = ray.print.ink;
  const glow = ray.print.glow;
  const freq = ray.data.freqHz || 1.2;

  ctx.save();

  // Case A: Algorithmic Feed Slab is flipped down -> collapse spectrum at slabX!
  if (slabEffective) {
    // Segment 1: prism exit -> slab left face (normal vibrant refraction)
    drawSingleRaySegment(ray.exitPt, ray.slabPt, ink, glow, {
      alpha: isDimmed ? 0.22 : isIso ? 1 : 0.88,
      coreWidth: isIso ? 3.2 : 2.1,
      haloWidth: isIso ? 13 : 9,
      dashed: false,
      freq,
      showPulses: !isDimmed
    });

    if (ray.amplified) {
      // Viral Feed explodes into jittering vermilion outrage strobe blasting across the bench!
      const endPt = { x: receptorX, y: ray.anchorY };
      drawOutrageStrobeBeam(ray.slabPt, endPt, isMobile);
      drawCollectorLink(endPt, W, ray.anchorY, VERMILION, 1, 2.8, false);
    } else {
      // Field, Resident, Agency, and AI attenuate into pale dashed ghosts!
      const ghostEnd = ray.id === "ai"
        ? { x: receptorX, y: ray.wallPt.y * 0.72 + ray.anchorY * 0.28 }
        : { x: ray.wallPt.x, y: ray.wallPt.y };

      drawSingleRaySegment(ray.slabPt, ghostEnd, ink, "rgba(16,37,65,0)", {
        alpha: isIso ? 0.55 : 0.24,
        coreWidth: 1.35,
        haloWidth: 0,
        dashed: true,
        freq: 0,
        showPulses: false
      });

      drawCollectorLink(ghostEnd, W, ray.anchorY, ink, isIso ? 0.55 : 0.22, 1.1, true);

      if (!isMobile && ray.id === "local") {
        const gText = "GHOSTED PRIMARY RAYS · ATTENUATED BY L4 SLAB";
        ctx.font = '500 8.8px "DM Mono", monospace';
        const gm = ctx.measureText(gText);
        const gx = slabX + 26;
        const gy = o.bottomRailY - 14;
        ctx.fillStyle = "rgba(243, 239, 228, 0.94)";
        ctx.fillRect(gx - 4, gy - 12, gm.width + 8, 14);
        ctx.fillStyle = "rgba(16, 37, 65, 0.68)";
        ctx.textAlign = "left";
        ctx.textBaseline = "bottom";
        ctx.fillText(gText, gx, gy);
      }
    }

    ctx.restore();
    return;
  }

  // Case B: Converging Lens is engaged and this ray corroborates -> bends into Caustic Focus F!
  if (lensOpticalActive && ray.converges) {
    const baseAlpha = isDimmed ? 0.2 : 1;

    // Segment 1: prism exit -> biconvex lens entrance
    drawSingleRaySegment(ray.exitPt, ray.lensPt, ink, glow, {
      alpha: baseAlpha,
      coreWidth: isIso ? 3.8 : 2.5,
      haloWidth: isIso ? 16 : 11,
      dashed: false,
      freq,
      showPulses: !isDimmed
    });

    // Segment 2: biconvex lens -> glowing caustic focal point F!
    drawSingleRaySegment(ray.lensPt, focalPoint, ink, glow, {
      alpha: baseAlpha,
      coreWidth: isIso ? 4.0 : 2.7,
      haloWidth: isIso ? 18 : 13,
      dashed: false,
      freq,
      showPulses: !isDimmed
    });

    // Segment 3: gentle dotted reference ray past focus to right-wall quote plate pin
    const exitPin = { x: receptorX, y: ray.anchorY };
    drawSingleRaySegment(focalPoint, exitPin, ink, "rgba(0,0,0,0)", {
      alpha: isDimmed ? 0.14 : 0.42,
      coreWidth: 1.25,
      haloWidth: 0,
      dashed: true,
      freq: 0,
      showPulses: false
    });
    drawCollectorLink(exitPin, W, ray.anchorY, ink, isDimmed ? 0.2 : 0.72, isIso ? 2.6 : 1.5, false);

    ctx.restore();
    return;
  }

  // Case C: Standard straight Snell refraction (or non-corroborating ray missing the lens!)
  const missesLens = lensOpticalActive && !ray.converges;
  const baseAlpha = isDimmed ? 0.18 : missesLens ? 0.85 : 0.96;

  drawSingleRaySegment(ray.exitPt, ray.wallPt, ink, glow, {
    alpha: baseAlpha,
    coreWidth: isIso ? 4.0 : 2.5,
    haloWidth: isIso ? 17 : 11,
    dashed: false,
    freq,
    showPulses: !isDimmed
  });

  drawCollectorLink(ray.wallPt, W, ray.anchorY, ink, isDimmed ? 0.2 : 0.85, isIso ? 2.8 : 1.6, false, ray.clippedRail);

  // Subtle inline ray label along the optical fan (desktop only for clean clarity)
  if (!isMobile && !isDimmed) {
    drawInlineRayLabel(o, ray, missesLens);
  }

  ctx.restore();
}

function drawSingleRaySegment(p1, p2, ink, glow, opts) {
  const { alpha, coreWidth, haloWidth, dashed, freq, showPulses } = opts;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.lineCap = "round";

  // Soft watercolor optical glow halo on newsprint
  if (haloWidth > 0 && !dashed) {
    ctx.strokeStyle = glow;
    ctx.lineWidth = haloWidth;
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
  }

  // Crisp primary ink ray
  ctx.strokeStyle = ink;
  ctx.lineWidth = coreWidth;
  if (dashed) {
    ctx.setLineDash([4, 5]);
  }
  ctx.beginPath();
  ctx.moveTo(p1.x, p1.y);
  ctx.lineTo(p2.x, p2.y);
  ctx.stroke();
  ctx.setLineDash([]);

  // Frequency-coded phase crests along the ray
  if (showPulses && freq > 0) {
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const len = Math.hypot(dx, dy);
    if (len > 36) {
      const ux = dx / len;
      const uy = dy / len;
      const nx = -uy;
      const ny = ux;
      const wavelength = clamp(54 / Math.sqrt(freq), 22, 54);
      const speed = state.reducedMotion ? 0 : state.phase * (18 + freq * 14);
      const start = 14 + (speed % wavelength);

      ctx.strokeStyle = ink;
      ctx.globalAlpha = alpha * 0.5;
      ctx.lineWidth = 1.1;
      for (let d = start; d < len - 12; d += wavelength) {
        const px = p1.x + ux * d;
        const py = p1.y + uy * d;
        const amp = freq > 2.2 ? 4.2 : 2.6;
        ctx.beginPath();
        ctx.moveTo(px - nx * amp, py - ny * amp);
        ctx.lineTo(px + nx * amp, py + ny * amp);
        ctx.stroke();
      }
    }
  }

  ctx.restore();
}

function drawOutrageStrobeBeam(p1, p2, isMobile) {
  ctx.save();
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const len = Math.hypot(dx, dy);
  const steps = Math.max(18, Math.floor(len / 8));
  const ux = dx / Math.max(1, len);
  const uy = dy / Math.max(1, len);
  const nx = -uy;
  const ny = ux;

  // Wide vermilion outrage strobe wash
  ctx.strokeStyle = "rgba(229, 82, 45, 0.24)";
  ctx.lineWidth = isMobile ? 18 : 26;
  ctx.beginPath();
  ctx.moveTo(p1.x, p1.y);
  ctx.lineTo(p2.x, p2.y);
  ctx.stroke();

  // Jittering high-frequency outrage waveform (static jagged strobe if reduced motion)
  const t = state.reducedMotion ? 0.5 : state.phase * 14;
  ctx.strokeStyle = VERMILION;
  ctx.lineWidth = isMobile ? 2.8 : 3.6;
  ctx.beginPath();
  for (let i = 0; i <= steps; i++) {
    const frac = i / steps;
    const envelope = Math.sin(frac * Math.PI);
    const jitter =
      (Math.sin(frac * 36 + t) * 0.65 + Math.cos(frac * 71 - t * 1.4) * 0.35) *
      (isMobile ? 6.5 : 9.5) *
      (0.35 + 0.65 * envelope);
    const x = p1.x + dx * frac + nx * jitter;
    const y = p1.y + dy * frac + ny * jitter;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  // Strobe label
  if (!isMobile) {
    const lx = p1.x + dx * 0.48;
    const ly = p1.y + dy * 0.48 - 18;
    ctx.font = '600 9.5px "DM Mono", monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    const text = "COLLAPSED → L4 OUTRAGE STROBE";
    const m = ctx.measureText(text);
    ctx.fillStyle = "rgba(250, 247, 239, 0.94)";
    ctx.fillRect(lx - m.width / 2 - 5, ly - 13, m.width + 10, 15);
    ctx.fillStyle = "#b83315";
    ctx.fillText(text, lx, ly);
  }

  ctx.restore();
}

function drawCollectorLink(wallPt, W, anchorY, ink, alpha, width, dashed, clippedRail = false) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = ink;
  ctx.lineWidth = width;
  if (dashed) ctx.setLineDash([3, 4]);

  // On desktop, connect receptor pin smoothly into the synchronized right-wall quote plate.
  // On mobile, terminate cleanly at the receptor pin so no stray curves cross endpoint pill badges.
  if (!state.isMobile) {
    ctx.beginPath();
    ctx.moveTo(wallPt.x, wallPt.y);
    const midX = (wallPt.x + W) * 0.5;
    ctx.bezierCurveTo(midX, wallPt.y, midX, anchorY, W, anchorY);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  if (clippedRail) {
    // Tiny engraved brass optical guide bracket at rail reflection point
    ctx.strokeStyle = BRASS;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(wallPt.x - 8, wallPt.y);
    ctx.lineTo(wallPt.x + 8, wallPt.y);
    ctx.stroke();
  }

  // Tiny brass/ink receptor dot at wallPt
  ctx.fillStyle = ink;
  ctx.beginPath();
  ctx.arc(wallPt.x, wallPt.y, 2.8, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawInlineRayLabel(o, ray, missesLens) {
  const { prismCenterX, prismCenterY, vernierR, receptorX, topRailY, bottomRailY } = o;
  // Label ray with clean shell name ONLY (no duplicated −40° angle prefix next to the protractor arc).
  const text = ray.print.short;
  ctx.save();
  ctx.font = '500 9px "DM Mono", monospace';
  const tw = ctx.measureText(text).width;

  const exitOffset = Math.hypot(ray.exitPt.x - prismCenterX, ray.exitPt.y - prismCenterY);
  const segLen = Math.hypot(ray.wallPt.x - ray.exitPt.x, ray.wallPt.y - ray.exitPt.y);
  let startDist = Math.max(44, vernierR + 50 - exitOffset);
  if (startDist + tw + 16 > segLen) {
    startDist = Math.max(36, segLen - tw - 18);
  }
  if (startDist + tw + 10 > segLen) {
    ctx.restore();
    return;
  }

  const lx = ray.exitPt.x + Math.cos(ray.rad) * startDist;
  const ly = ray.exitPt.y + Math.sin(ray.rad) * startDist;
  if (lx + Math.cos(ray.rad) * tw > receptorX - 8 || ly < topRailY + 20 || ly > bottomRailY - 20) {
    ctx.restore();
    return;
  }

  ctx.translate(lx, ly);
  ctx.rotate(ray.rad);
  ctx.textAlign = "left";
  ctx.textBaseline = "bottom";

  // Crisp #f3efe4 knockout pill behind ray label
  drawRoundedRectPath(-3, -17, tw + 6, 13, 2.5);
  ctx.fillStyle = "rgba(243, 239, 228, 0.96)";
  ctx.fill();

  ctx.fillStyle = ray.print.textInk;
  ctx.fillText(text, 0, -6);

  if (missesLens && ray.id === "ai") {
    const missText = "× MISSES FOCUS · L4 ECHO";
    ctx.font = '600 8.4px "DM Mono", monospace';
    const mw = ctx.measureText(missText).width;
    drawRoundedRectPath(-3, 4, mw + 6, 12.5, 2.5);
    ctx.fillStyle = "rgba(243, 239, 228, 0.96)";
    ctx.fill();
    ctx.fillStyle = "#b83315";
    ctx.fillText(missText, 0, 14.5);
  }
  ctx.restore();
}

function drawGlassPrism(o) {
  const {
    prismCenterX,
    prismCenterY,
    verts,
    apexHandle,
    bottomRailY,
    prismInBeam,
    entryHit,
    rays,
    isMobile
  } = o;
  const [vApex, vRight, vLeft] = verts;

  ctx.save();

  // Brass mounting stem + rail carriage sliding along bottom rail
  const baseMidX = (vLeft.x + vRight.x) * 0.5;
  const baseMidY = (vLeft.y + vRight.y) * 0.5;
  ctx.strokeStyle = BRASS;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(baseMidX, baseMidY);
  ctx.lineTo(prismCenterX, bottomRailY);
  ctx.stroke();

  // Engraved brass carriage block on bottom rail
  const carW = isMobile ? 28 : 42;
  const carH = isMobile ? 10 : 12;
  ctx.fillStyle = PAPER_LIGHT;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.4;
  ctx.fillRect(prismCenterX - carW / 2, bottomRailY - carH / 2, carW, carH);
  ctx.strokeRect(prismCenterX - carW / 2, bottomRailY - carH / 2, carW, carH);

  // Brass knurled grip lines on carriage
  ctx.strokeStyle = BRASS;
  ctx.lineWidth = 1;
  for (let dx = -carW * 0.3; dx <= carW * 0.3; dx += 4) {
    ctx.beginPath();
    ctx.moveTo(prismCenterX + dx, bottomRailY - 3);
    ctx.lineTo(prismCenterX + dx, bottomRailY + 3);
    ctx.stroke();
  }

  // Crown-glass prism translucent body
  const glassGrad = ctx.createLinearGradient(vLeft.x, vApex.y, vRight.x, vRight.y);
  glassGrad.addColorStop(0, "rgba(255, 253, 248, 0.88)");
  glassGrad.addColorStop(0.5, "rgba(225, 236, 244, 0.62)");
  glassGrad.addColorStop(1, "rgba(195, 214, 228, 0.56)");

  ctx.beginPath();
  ctx.moveTo(vApex.x, vApex.y);
  ctx.lineTo(vRight.x, vRight.y);
  ctx.lineTo(vLeft.x, vLeft.y);
  ctx.closePath();
  ctx.fillStyle = glassGrad;
  ctx.fill();

  // Internal Snell chromatic dispersion fan clipped inside the glass triangle!
  if (prismInBeam) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(vApex.x, vApex.y);
    ctx.lineTo(vRight.x, vRight.y);
    ctx.lineTo(vLeft.x, vLeft.y);
    ctx.closePath();
    ctx.clip();

    const activeIso = getActiveIsolatedShell();
    for (const ray of rays) {
      const dimmed = activeIso && activeIso !== ray.id;
      ctx.strokeStyle = ray.print.ink;
      ctx.globalAlpha = dimmed ? 0.16 : 0.78;
      ctx.lineWidth = dimmed ? 1.4 : isMobile ? 2.4 : 3.4;
      ctx.beginPath();
      ctx.moveTo(entryHit.x, entryHit.y);
      ctx.lineTo(ray.exitPt.x, ray.exitPt.y);
      ctx.stroke();

      ctx.strokeStyle = ray.print.glow;
      ctx.globalAlpha = dimmed ? 0.08 : 0.65;
      ctx.lineWidth = isMobile ? 7 : 10;
      ctx.beginPath();
      ctx.moveTo(entryHit.x, entryHit.y);
      ctx.lineTo(ray.exitPt.x, ray.exitPt.y);
      ctx.stroke();
    }

    // Specular crown-glass facet glint along left edge
    ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(vLeft.x + (vApex.x - vLeft.x) * 0.14 + 4, vLeft.y + (vApex.y - vLeft.y) * 0.14);
    ctx.lineTo(vLeft.x + (vApex.x - vLeft.x) * 0.82 + 4, vLeft.y + (vApex.y - vLeft.y) * 0.82);
    ctx.stroke();

    ctx.restore();
  }

  // Outer & inner engraved glass bevel edges
  ctx.beginPath();
  ctx.moveTo(vApex.x, vApex.y);
  ctx.lineTo(vRight.x, vRight.y);
  ctx.lineTo(vLeft.x, vLeft.y);
  ctx.closePath();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Inner facet hairline
  const inset = 0.86;
  ctx.beginPath();
  ctx.moveTo(prismCenterX + (vApex.x - prismCenterX) * inset, prismCenterY + (vApex.y - prismCenterY) * inset);
  ctx.lineTo(prismCenterX + (vRight.x - prismCenterX) * inset, prismCenterY + (vRight.y - prismCenterY) * inset);
  ctx.lineTo(prismCenterX + (vLeft.x - prismCenterX) * inset, prismCenterY + (vLeft.y - prismCenterY) * inset);
  ctx.closePath();
  ctx.strokeStyle = "rgba(16, 37, 65, 0.25)";
  ctx.lineWidth = 0.9;
  ctx.stroke();

  // Engraved entry surface normal N₁
  if (prismInBeam && !isMobile) {
    const edgeDx = vApex.x - vLeft.x;
    const edgeDy = vApex.y - vLeft.y;
    const edgeLen = Math.hypot(edgeDx, edgeDy) || 1;
    // Outward normal pointing left-up
    const nx = edgeDy / edgeLen;
    const ny = -edgeDx / edgeLen;
    ctx.strokeStyle = "rgba(16, 37, 65, 0.45)";
    ctx.lineWidth = 0.9;
    ctx.setLineDash([2.5, 2.5]);
    ctx.beginPath();
    ctx.moveTo(entryHit.x - nx * 24, entryHit.y - ny * 24);
    ctx.lineTo(entryHit.x + nx * 26, entryHit.y + ny * 26);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // Apex brass tilt handle (↻ θᵢ)
  ctx.strokeStyle = BRASS;
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.moveTo(vApex.x, vApex.y);
  ctx.lineTo(apexHandle.x, apexHandle.y);
  ctx.stroke();

  ctx.fillStyle = state.dragging === "rotate" ? VERMILION : PAPER_LIGHT;
  ctx.strokeStyle = state.dragging === "rotate" ? VERMILION : INK;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(apexHandle.x, apexHandle.y, isMobile ? 5.5 : 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  if (!isMobile) {
    ctx.fillStyle = INK_SOFT;
    ctx.font = '500 8.5px "DM Mono", monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    ctx.fillText(`θᵢ ${formatSignedDeg(state.prismAngleDeg, 1)}`, apexHandle.x, apexHandle.y - 10);
  }

  ctx.restore();
}

function drawConvergingLensAndFocus(o) {
  const {
    lensX,
    lensTopY,
    lensBottomY,
    lensCenterY,
    lensHalfH,
    lensThickness,
    bottomRailY,
    lensOpticalActive,
    focalPoint,
    focusSharpness,
    slabEffective,
    isMobile
  } = o;

  ctx.save();

  // Stowed lens carriage marker on bottom rail when lens is OFF
  if (state.lensLift < 0.04) {
    const dockW = isMobile ? 46 : 74;
    const dockH = 11;
    ctx.fillStyle = PAPER_LIGHT;
    ctx.strokeStyle = "rgba(34, 122, 84, 0.65)";
    ctx.lineWidth = 1.2;
    ctx.fillRect(lensX - dockW / 2, bottomRailY - dockH / 2, dockW, dockH);
    ctx.strokeRect(lensX - dockW / 2, bottomRailY - dockH / 2, dockW, dockH);

    if (!isMobile) {
      ctx.fillStyle = "#1b6545";
      ctx.font = '500 8.5px "DM Mono", monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";
      ctx.fillText("LENS STOWED", lensX, bottomRailY - 9);
    }
    ctx.restore();
    return;
  }

  // Smoothly lift lens from bottom rail into corroborated ray band
  const lift = state.lensLift;
  const currentTopY = bottomRailY - (bottomRailY - lensTopY) * lift;
  const currentBottomY = bottomRailY - (bottomRailY - lensBottomY) * lift;
  const halfW = lensThickness * 0.55;

  // Brass caliper stem & slider carriage on bottom rail
  ctx.strokeStyle = SAGE;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(lensX, currentBottomY);
  ctx.lineTo(lensX, bottomRailY);
  ctx.stroke();

  const carW = isMobile ? 28 : 40;
  ctx.fillStyle = PAPER_LIGHT;
  ctx.strokeStyle = SAGE;
  ctx.lineWidth = 1.5;
  ctx.fillRect(lensX - carW / 2, bottomRailY - 6, carW, 12);
  ctx.strokeRect(lensX - carW / 2, bottomRailY - 6, carW, 12);

  // Biconvex ground-glass lens body
  ctx.beginPath();
  ctx.moveTo(lensX, currentTopY);
  ctx.quadraticCurveTo(lensX + halfW * 1.45, (currentTopY + currentBottomY) * 0.5, lensX, currentBottomY);
  ctx.quadraticCurveTo(lensX - halfW * 1.45, (currentTopY + currentBottomY) * 0.5, lensX, currentTopY);
  ctx.closePath();

  const lensGrad = ctx.createLinearGradient(lensX - halfW, currentTopY, lensX + halfW, currentBottomY);
  lensGrad.addColorStop(0, "rgba(255, 253, 248, 0.85)");
  lensGrad.addColorStop(0.5, "rgba(182, 222, 204, 0.44)");
  lensGrad.addColorStop(1, "rgba(255, 253, 248, 0.72)");
  ctx.fillStyle = lensGrad;
  ctx.fill();

  ctx.strokeStyle = SAGE;
  ctx.lineWidth = 1.9;
  ctx.stroke();

  // Principal vertical optical plane hairline inside lens
  ctx.strokeStyle = "rgba(34, 122, 84, 0.45)";
  ctx.lineWidth = 0.9;
  ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.moveTo(lensX, currentTopY + 5);
  ctx.lineTo(lensX, currentBottomY - 5);
  ctx.stroke();
  ctx.setLineDash([]);

  // Brass rim caps at top and bottom of lens
  ctx.fillStyle = BRASS;
  ctx.fillRect(lensX - 4, currentTopY - 3, 8, 4);
  ctx.fillRect(lensX - 4, currentBottomY - 1, 8, 4);

  if (!isMobile) {
    const lensTitle = "CONVERGING LENS";
    ctx.font = '600 8.5px "DM Mono", monospace';
    const lm = ctx.measureText(lensTitle);
    const ly = currentTopY - 8;
    ctx.fillStyle = "rgba(243, 239, 228, 0.94)";
    ctx.fillRect(lensX - lm.width / 2 - 4, ly - 11, lm.width + 8, 13);
    ctx.fillStyle = "#1b6545";
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    ctx.fillText(lensTitle, lensX, ly);
  }

  // Caustic Focal Point F
  if (lensOpticalActive) {
    const fx = focalPoint.x;
    const fy = focalPoint.y;
    const pulse = state.reducedMotion ? 1 : 0.94 + Math.sin(state.phase * 3.2) * 0.08;
    const outerR = (isMobile ? 22 : 34) * (1.2 - focusSharpness * 0.25) * pulse;

    // Warm golden-sage luminous caustic bloom on newsprint
    const caustic = ctx.createRadialGradient(fx, fy, 1, fx, fy, outerR);
    caustic.addColorStop(0, "rgba(255, 253, 244, 1)");
    caustic.addColorStop(0.24, "rgba(232, 182, 64, 0.72)");
    caustic.addColorStop(0.55, "rgba(34, 122, 84, 0.28)");
    caustic.addColorStop(1, "rgba(34, 122, 84, 0)");

    // Crisp concentric engraved rings (no soft blur)
    ctx.strokeStyle = "rgba(16, 37, 65, 0.62)";
    ctx.lineWidth = 0.7;
    for (const rr of isMobile ? [16, 20] : [24, 29]) {
      ctx.beginPath();
      ctx.arc(fx, fy, rr, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Engraved caustic interference rings
    ctx.strokeStyle = "rgba(34, 122, 84, 0.78)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(fx, fy, isMobile ? 7 : 10, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = "rgba(166, 109, 20, 0.55)";
    ctx.lineWidth = 0.9;
    ctx.setLineDash([2.5, 2.5]);
    ctx.beginPath();
    ctx.arc(fx, fy, isMobile ? 13 : 18, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Crisp bright ivory + sage focal star core
    ctx.fillStyle = "#fffdf6";
    ctx.strokeStyle = SAGE;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(fx, fy, isMobile ? 3.5 : 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Engraved crosshair reticle + focal distance caliper f
    ctx.strokeStyle = "rgba(16, 37, 65, 0.55)";
    ctx.lineWidth = 0.9;
    const ch = isMobile ? 11 : 16;
    ctx.beginPath();
    ctx.moveTo(fx - ch, fy);
    ctx.lineTo(fx - 6, fy);
    ctx.moveTo(fx + 6, fy);
    ctx.lineTo(fx + ch, fy);
    ctx.moveTo(fx, fy - ch);
    ctx.lineTo(fx, fy - 6);
    ctx.moveTo(fx, fy + 6);
    ctx.lineTo(fx, fy + ch);
    ctx.stroke();

    // Focal label on canvas — cleanly BELOW/RIGHT of F on an opaque #f3efe4 knockout pill,
    // strictly clear of the vertical green converging lens and blue ray.
    ctx.font = `${isMobile ? "600 8px" : "600 9px"} "DM Mono", monospace`;
    const nConverge = o.rays.filter((r) => r.converges).length;
    const fLabel = isMobile
      ? `F · ${nConverge} CONVERGE`
      : `F · ${nConverge} INDEPENDENT SHELLS CONVERGE`;
    const fm = ctx.measureText(fLabel);
    const padX = isMobile ? 5 : 6;
    const pillW = Math.ceil(fm.width) + padX * 2;
    const pillH = isMobile ? 15 : 17;

    if (isMobile) {
      const minLeft = lensX + halfW + 7;
      const maxLeft = Math.max(minLeft, o.receptorX - pillW - 10);
      const pillLeft = clamp(fx - pillW * 0.68, minLeft, maxLeft);
      const pillTop = clamp(fy + 22, o.topRailY + 24, bottomRailY - pillH - 16);

      // Hairline leader tick from F down to pill
      const anchorX = clamp(fx, pillLeft + 8, pillLeft + pillW - 8);
      ctx.strokeStyle = "rgba(34, 122, 84, 0.65)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(fx, fy + 11);
      ctx.lineTo(anchorX, pillTop);
      ctx.stroke();

      drawRoundedRectPath(pillLeft, pillTop, pillW, pillH, 3);
      ctx.fillStyle = PAPER;
      ctx.fill();
      ctx.strokeStyle = "rgba(34, 122, 84, 0.65)";
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.fillStyle = "#1b6545";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(fLabel, pillLeft + pillW / 2, pillTop + pillH / 2 + 0.5);
    } else {
      const minLeft = lensX + halfW + 14;
      const maxLeft = Math.max(minLeft, o.receptorX - pillW - 6);
      const pillLeft = clamp(fx - pillW * 0.16, minLeft, maxLeft);

      // Compute exact clearance below the lowest solid converging ray so the pill sits cleanly in the open V-tent
      const convergingRays = o.rays.filter((r) => r.converges && r.lensPt);
      let lowestSolidY = fy;
      if (pillLeft < fx && convergingRays.length) {
        const t = clamp((pillLeft - lensX) / Math.max(1, fx - lensX), 0, 1);
        for (const cr of convergingRays) {
          const ry = cr.lensPt.y + t * (fy - cr.lensPt.y);
          if (ry > lowestSolidY) lowestSolidY = ry;
        }
      }
      const pillTop = clamp(Math.max(fy + 28, lowestSolidY + 8), fy + 24, bottomRailY - pillH - 8);

      // Subtle engraved sage hairline connecting focal reticle down to the pill
      const anchorX = clamp(fx, pillLeft + 10, pillLeft + pillW - 10);
      ctx.strokeStyle = "rgba(34, 122, 84, 0.6)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(fx, fy + 17);
      ctx.lineTo(anchorX, pillTop);
      ctx.stroke();

      drawRoundedRectPath(pillLeft, pillTop, pillW, pillH, 3);
      ctx.fillStyle = PAPER;
      ctx.fill();
      ctx.strokeStyle = "rgba(34, 122, 84, 0.62)";
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.fillStyle = "#1b6545";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(fLabel, pillLeft + pillW / 2, pillTop + pillH / 2 + 0.5);
    }

    // Subtle engraved callout leader from Focus F to the bottom-left Focal Crystallization Plate (desktop)
    if (!isMobile) {
      const calloutRect = dom.stageCallout.getBoundingClientRect();
      const frameRect = dom.canvasFrame.getBoundingClientRect();
      const targetX = calloutRect.right - frameRect.left;
      const targetY = clamp(calloutRect.top + 20 - frameRect.top, o.topRailY + 20, bottomRailY - 20);
      if (targetX < fx - 24) {
        ctx.strokeStyle = "rgba(34, 122, 84, 0.52)";
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(fx - 12, fy + 14);
        ctx.lineTo(fx - 36, targetY);
        ctx.lineTo(targetX + 2, targetY);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }
  } else if (slabEffective && lift > 0.6) {
    // Slab disrupts the converging focus!
    const fx = focalPoint.x;
    const fy = focalPoint.y;
    ctx.strokeStyle = "rgba(229, 82, 45, 0.65)";
    ctx.lineWidth = 1.2;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.arc(fx, fy, 12, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    if (!isMobile) {
      ctx.fillStyle = "#b83315";
      ctx.font = '500 8.5px "DM Mono", monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";
      ctx.fillText("NO FOCUS · BLOCKED BY SLAB", fx, fy - 16);
    }
  }

  ctx.restore();
}

function drawAlgorithmicFeedSlab(o) {
  const { slabX, slabWidth, topRailY, bottomRailY, isMobile } = o;
  const hinge = state.slabHinge;

  ctx.save();

  // Permanent brass hinge pivot on top rail
  ctx.fillStyle = state.slabDown ? VERMILION : PAPER_LIGHT;
  ctx.strokeStyle = state.slabDown ? VERMILION : INK;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(slabX, topRailY, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  if (hinge < 0.02) {
    // Stowed horizontal slab badge along upper rail
    if (!isMobile) {
      ctx.fillStyle = "rgba(184, 51, 21, 0.78)";
      ctx.font = '500 8.5px "DM Mono", monospace';
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText("L4 SLAB (STOWED)", slabX + 9, topRailY + 7);
    }
    ctx.restore();
    return;
  }

  // Hinged rotation from horizontal (-90 deg) down into vertical (0 deg) across the beam
  const swingAngle = (1 - hinge) * (-Math.PI / 2);
  const slabLen = bottomRailY - topRailY - 8;

  ctx.translate(slabX, topRailY);
  ctx.rotate(swingAngle);

  const rx = -slabWidth / 2;
  const ry = 4;

  // Translucent vermilion optical filter slab
  ctx.fillStyle = "rgba(229, 82, 45, 0.21)";
  ctx.fillRect(rx, ry, slabWidth, slabLen);

  // Diagonal copperplate cross-hatching clipped to slab
  ctx.save();
  ctx.beginPath();
  ctx.rect(rx, ry, slabWidth, slabLen);
  ctx.clip();
  ctx.strokeStyle = "rgba(229, 82, 45, 0.36)";
  ctx.lineWidth = 0.9;
  for (let y = -slabWidth; y < slabLen + slabWidth; y += 8) {
    ctx.beginPath();
    ctx.moveTo(rx - 2, ry + y);
    ctx.lineTo(rx + slabWidth + 2, ry + y + slabWidth);
    ctx.stroke();
  }
  ctx.restore();

  // Double vermilion hairline frame
  ctx.strokeStyle = VERMILION;
  ctx.lineWidth = 1.7;
  ctx.strokeRect(rx, ry, slabWidth, slabLen);

  // Vertical engraved slab legend in upper-open segment (clear of all 5 rays)
  if (!isMobile && hinge > 0.75) {
    ctx.save();
    const labelCenterY = ry + Math.min(96, slabLen * 0.22);
    ctx.translate(0, labelCenterY);
    ctx.rotate(-Math.PI / 2);
    const sText = "L4 ALGORITHMIC SLAB";
    ctx.font = '600 8.5px "DM Mono", monospace';
    const sm = ctx.measureText(sText);
    ctx.fillStyle = "rgba(253, 244, 240, 0.92)";
    ctx.fillRect(-sm.width / 2 - 4, -6.5, sm.width + 8, 13);
    ctx.fillStyle = "#b83315";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(sText, 0, 0);
    ctx.restore();
  }

  ctx.restore();
}

function drawMobilePortLabels(o) {
  if (!o.isMobile || !o.prismInBeam) return;
  ctx.save();
  ctx.font = '600 8px "DM Mono", monospace';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const activeIso = getActiveIsolatedShell();
  const pillH = 14;
  const padX = 4.5;
  const pillRight = o.receptorX - 5;

  // Build badge specs offset cleanly ABOVE each ray's actual endpoint segment
  const specs = o.rays.map((ray) => {
    const text = `${ray.index + 1} ${ray.print.mobileShort}`;
    const pillW = Math.ceil(ctx.measureText(text).width) + padX * 2;
    const pillLeft = pillRight - pillW;

    let startPt = ray.exitPt;
    let endPt = ray.wallPt;
    if (o.slabEffective) {
      startPt = ray.slabPt;
      endPt = ray.amplified
        ? { x: o.receptorX, y: ray.anchorY }
        : ray.id === "ai"
          ? { x: o.receptorX, y: ray.wallPt.y * 0.72 + ray.anchorY * 0.28 }
          : ray.wallPt;
    } else if (o.lensOpticalActive && ray.converges) {
      startPt = o.focalPoint;
      endPt = { x: o.receptorX, y: ray.anchorY };
    }

    // Evaluate ray Y across the horizontal span of the pill so the pill clears ABOVE the ray
    const segDx = Math.max(1, endPt.x - startPt.x);
    const tLeft = clamp((pillLeft - startPt.x) / segDx, 0, 1);
    const yAtLeft = startPt.y + tLeft * (endPt.y - startPt.y);
    const highestRayY = Math.min(endPt.y, yAtLeft);
    // Offset pill bottom 4px above the ray; clamp cleanly inside top/bottom rails
    const idealTop = clamp(highestRayY - pillH - 4, o.topRailY + 2, o.bottomRailY - pillH - 2);

    return { ray, text, pillW, pillLeft, top: idealTop };
  });

  // Forward & backward de-overlap pass so no two mobile endpoint pills ever touch
  const minStep = pillH + 3;
  for (let i = 1; i < specs.length; i++) {
    if (specs[i].top < specs[i - 1].top + minStep) {
      specs[i].top = specs[i - 1].top + minStep;
    }
  }
  const maxAllowedTop = o.bottomRailY - pillH - 2;
  if (specs[specs.length - 1].top > maxAllowedTop) {
    specs[specs.length - 1].top = maxAllowedTop;
    for (let i = specs.length - 2; i >= 0; i--) {
      if (specs[i].top > specs[i + 1].top - minStep) {
        specs[i].top = Math.max(o.topRailY + 2, specs[i + 1].top - minStep);
      }
    }
  }

  for (const s of specs) {
    const dimmed = activeIso && activeIso !== s.ray.id;
    const isSelected = state.mobileSelectedShell === s.ray.id;
    ctx.globalAlpha = s.ray.attenuated ? 0.55 : dimmed ? 0.35 : 1;

    drawRoundedRectPath(s.pillLeft, s.top, s.pillW, pillH, 3);
    ctx.fillStyle = PAPER;
    ctx.fill();
    ctx.strokeStyle = s.ray.print.ink;
    ctx.lineWidth = isSelected ? 1.45 : 0.85;
    ctx.stroke();

    ctx.fillStyle = s.ray.print.textInk;
    ctx.fillText(s.text, s.pillLeft + s.pillW / 2, s.top + pillH / 2 + 0.5);
  }

  ctx.restore();
}

function drawCanvas() {
  const o = computeOpticalSystem();

  ctx.save();
  ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
  ctx.clearRect(0, 0, o.W, o.H);

  // Layer 1: Engraved coordinate grid, rails, and vernier protractor
  drawPaperGridAndRails(o);
  drawVernierProtractor(o);

  // Layer 2: Incoming compressed headline beam & entry collimator
  drawEntryCollimatorAndBeam(o);

  // Layer 3: Dispersed 5 spectral rays (behind prism border & slab overlay)
  if (o.prismInBeam) {
    // Draw dimmed/background rays first, isolated/amplified ray on top
    const activeIso = getActiveIsolatedShell();
    const ordered = [...o.rays].sort((a, b) => {
      const aTop = a.id === activeIso || a.amplified ? 1 : 0;
      const bTop = b.id === activeIso || b.amplified ? 1 : 0;
      return aTop - bTop;
    });
    for (const ray of ordered) {
      drawSpectralRay(o, ray);
    }
  }

  // Layer 3.5: Vernier degree numerals on #f3efe4 knockout pills (always clear of rays)
  drawVernierLabels(o);

  // Layer 4: Draggable Crystalline Glass Prism (with internal chromatic fan)
  drawGlassPrism(o);

  // Layer 5: Draggable Converging Lens & Caustic Focus Point F
  drawConvergingLensAndFocus(o);

  // Layer 6: Hinged Algorithmic Feed Slab
  drawAlgorithmicFeedSlab(o);

  // Layer 7: Mobile compact port labels along right edge
  drawMobilePortLabels(o);

  ctx.restore();

  updateLiveReadouts(o);
}

/* ── DOM Rendering & Synchronized Broadsheet Plates ───────────────────── */

function updateLiveReadouts(o) {
  const refCase = getCurrentCase();
  const activeIso = getActiveIsolatedShell();

  // Top mechanical rail readouts
  dom.readoutPrism.textContent = `X ${Math.round(state.prismX * 100)}% · θᵢ ${formatSignedDeg(state.prismAngleDeg, 1)}`;
  dom.readoutSpan.textContent = o.prismInBeam ? `${o.dispersionSpanDeg}°` : "0° (UNSPLIT)";

  dom.readoutStatus.classList.remove("is-converged", "is-collapsed");
  if (!o.prismInBeam) {
    dom.readoutMode.textContent = "1 Compressed Beam (Unsplit)";
  } else if (state.slabDown) {
    dom.readoutStatus.classList.add("is-collapsed");
    dom.readoutMode.textContent = "Collapsed · L4 Outrage Strobe";
  } else if (state.lensActive) {
    const nConverge = o.rays.filter((r) => r.converges).length;
    const nMiss = o.rays.filter((r) => !r.corroborates).length;
    dom.readoutStatus.classList.add("is-converged");
    dom.readoutMode.textContent = `${nConverge} Independent Shells Converge at F · ${nMiss} L4 Rays Miss`;
  } else {
    dom.readoutMode.textContent = "1 → 5 Spectral Rays";
  }

  // Sync sliders & buttons
  dom.tiltSlider.value = String(state.prismAngleDeg);
  dom.tiltVal.textContent = formatSignedDeg(state.prismAngleDeg, 1);
  dom.mobilePrismSlider.value = String(Math.round(state.prismX * 100));
  dom.mobilePrismVal.textContent = `${Math.round(state.prismX * 100)}%`;
  dom.mobileTiltSlider.value = String(state.prismAngleDeg);
  dom.mobileTiltVal.textContent = formatSignedDeg(state.prismAngleDeg, 1);
  dom.mobileLensField.hidden = !state.lensActive;
  dom.mobileLensSlider.value = String(Math.round(state.lensX * 100));
  dom.mobileLensVal.textContent = `${Math.round(state.lensX * 100)}%`;

  dom.btnLens.setAttribute("aria-pressed", String(state.lensActive));
  dom.btnSlab.setAttribute("aria-pressed", String(state.slabDown));
  dom.btnClearIsolate.hidden = !state.isolatedShell;
  dom.ledgerHoldsCol.classList.toggle("is-highlighted", state.lensActive && !state.slabDown);

  if (state.hasInteracted && dom.stageDragHint) {
    dom.stageDragHint.textContent = state.lensActive
      ? "Slide lens carriage on rail to tune focus · Drag prism or tilt apex"
      : "Drag prism on rail · Drag apex to tilt θᵢ · Click stowed lens or top slab";
  }

  // Update each right-wall quote plate's live angle & state classes without rebuilding DOM every frame
  const plateEls = dom.quotePlates.querySelectorAll(".quote-plate");
  for (const el of plateEls) {
    const id = el.dataset.shellId;
    const ray = o.rays.find((r) => r.id === id);
    if (!ray) continue;

    const angleEl = el.querySelector(".plate-angle");
    if (angleEl) {
      angleEl.textContent = o.prismInBeam ? formatSignedDeg(ray.refractedAngleDeg) : "0°";
    }

    el.classList.toggle("is-isolated", activeIso === id);
    el.classList.toggle("is-dimmed", Boolean(activeIso && activeIso !== id));
    el.classList.toggle("is-ghosted", Boolean(state.slabDown && ray.id !== "feed"));
    el.classList.toggle("is-amplified", Boolean(state.slabDown && ray.id === "feed"));
    el.classList.toggle("is-converged", Boolean(state.lensActive && !state.slabDown && ray.corroborates));
    el.classList.toggle("is-mobile-active", state.mobileSelectedShell === id);

    const statusEl = el.querySelector(".plate-status-tag");
    if (statusEl) {
      statusEl.className = "plate-status-tag";
      if (!o.prismInBeam) {
        statusEl.textContent = "Hidden inside compressed beam";
      } else if (state.slabDown) {
        if (ray.id === "feed") {
          statusEl.classList.add("tag-strobe");
          statusEl.textContent = "● Amplified · dominates L4 strobe";
        } else if (ray.id === "ai") {
          statusEl.classList.add("tag-ghost");
          statusEl.textContent = "Echoed without verification";
        } else {
          statusEl.classList.add("tag-ghost");
          statusEl.textContent = "Attenuated to ghost by L4 slab";
        }
      } else if (state.lensActive) {
        if (ray.corroborates) {
          statusEl.classList.add("tag-converge");
          statusEl.textContent = "● Converges at caustic focus F";
        } else {
          statusEl.classList.add("tag-miss");
          statusEl.textContent = "× Misses focus · L4 echo";
        }
      } else {
        statusEl.textContent = `${ray.shell.bandwidth}`;
      }
    }
  }

  // Sync mobile 5-ray tab selector active state
  if (dom.mobileRayTabs) {
    for (const tab of dom.mobileRayTabs.querySelectorAll(".mobile-ray-tab")) {
      const isSelected = tab.dataset.shellId === state.mobileSelectedShell;
      tab.classList.toggle("is-active", isSelected);
      tab.setAttribute("aria-selected", String(isSelected));
    }
  }

  updateStageCallout(refCase, o, activeIso);
}

function updateStageCallout(refCase, o, activeIso) {
  dom.calloutFacts.innerHTML = "";
  dom.calloutFacts.hidden = true;
  dom.stageCallout.style.borderTopColor = "";

  if (activeIso) {
    const shell = OBSERVER_SHELLS.find((s) => s.id === activeIso);
    const shellData = refCase.shells[activeIso];
    const print = SHELL_PRINT[activeIso];
    const ray = o.rays.find((r) => r.id === activeIso);

    dom.stageCallout.dataset.mode = "isolated";
    dom.stageCallout.style.borderTopColor = print.ink;
    dom.calloutKicker.textContent = `${shell.name} · ${shell.layer} Ray Isolated`;
    dom.calloutKicker.style.color = print.textInk;
    dom.calloutMetric.textContent = `${formatSignedDeg(ray ? ray.refractedAngleDeg : shellData.angleDeg)} · ${print.layerRole}`;
    dom.calloutBody.textContent = shell.blindSpot;

    const vis = document.createElement("div");
    vis.innerHTML = `<span class="fact-tag-vis">VISIBLE:</span> ${escapeHtml(shellData.visibleFacts.join(" · "))}`;
    const hid = document.createElement("div");
    hid.innerHTML = `<span class="fact-tag-hid">BLIND SPOT:</span> ${escapeHtml(shellData.hiddenFacts.join(" · "))}`;
    dom.calloutFacts.append(vis, hid);
    dom.calloutFacts.hidden = false;
    return;
  }

  dom.calloutKicker.style.color = "";

  if (state.slabDown) {
    dom.stageCallout.dataset.mode = "slab";
    dom.calloutKicker.textContent = "L4 Algorithmic Feed Slab · Down";
    dom.calloutMetric.textContent = "3 RAYS GHOSTED";
    dom.calloutBody.textContent = refCase.whereTheyPullApart;
    return;
  }

  if (state.lensActive && o.prismInBeam) {
    dom.stageCallout.dataset.mode = "focus";
    dom.calloutKicker.textContent = "F · Caustic Focus · What Holds";
    dom.calloutMetric.textContent = `3 CORROBORATE · 2 MISS`;
    dom.calloutBody.textContent = refCase.whatHolds;
    return;
  }

  dom.stageCallout.dataset.mode = "neutral";
  dom.calloutKicker.textContent = o.prismInBeam ? "Optical Bench · 5-Ray Dispersion" : "Prism Clear of Beam";
  dom.calloutMetric.textContent = o.prismInBeam ? `SPAN ${o.dispersionSpanDeg}°` : "0° UNSPLIT";
  dom.calloutBody.textContent = o.prismInBeam
    ? "Engage the Converging Lens to focus corroborating rays onto what holds, or drop the Algorithmic Feed Slab to witness outrage collapse."
    : "The compressed headline passes unbroken at 0°. Drag the glass prism back onto the optical axis to unpack the 5 perspectives.";
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderCaseDOM() {
  const refCase = getCurrentCase();
  const { primary, secondary, stats } = getLinkedArticleInfo(refCase);

  // Active tab state
  const tabs = dom.caseIndex.querySelectorAll(".case-tab");
  for (const tab of tabs) {
    const active = tab.dataset.caseId === refCase.id;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-pressed", String(active));
  }

  // Masthead telemetry grounded in real Synergy content.js + perspectives.js
  if (stats && primary) {
    const nIndep = OBSERVER_SHELLS.filter((s) => SHELL_PRINT[s.id].corroborates).length;
    dom.mastheadStats.textContent = `BRIEF: ${stats.sources} SOURCES · ${stats.orgs} ORGS · ${OBSERVER_SHELLS.length} SHELLS · ${nIndep} INDEPENDENT`;
  } else {
    dom.mastheadStats.textContent = "SYNERGY EPISTEMIC BENCH · 5 SHELLS";
  }

  // Lead editorial header
  dom.caseKicker.textContent = refCase.domain;
  dom.caseTitle.textContent = refCase.title;
  dom.caseGap.textContent = refCase.attentionGap;

  // Left entry slit compressed headline (archetypal summary — no verbatim quotation marks)
  const compressedHeadline = refCase.headlineCompressed;
  dom.slitHeadline.textContent = compressedHeadline;
  dom.mobileSlitHeadline.textContent = compressedHeadline;

  // Build crisp 5-ray mobile tabbed quote selector
  if (dom.mobileRayTabs) {
    dom.mobileRayTabs.innerHTML = "";
    OBSERVER_SHELLS.forEach((shell, idx) => {
      const print = SHELL_PRINT[shell.id];
      const tab = document.createElement("button");
      tab.type = "button";
      tab.role = "tab";
      tab.className = "mobile-ray-tab";
      tab.dataset.shellId = shell.id;
      tab.style.setProperty("--tab-ink", print.ink);
      tab.style.setProperty("--tab-text", print.textInk);
      const isSelected = state.mobileSelectedShell === shell.id;
      tab.classList.toggle("is-active", isSelected);
      tab.setAttribute("aria-selected", String(isSelected));
      tab.innerHTML = `
        <span class="mobile-ray-tab-num">${idx + 1}</span>
        <span class="mobile-ray-tab-label">${escapeHtml(print.mobileShort)}</span>
      `;
      tab.addEventListener("click", () => {
        state.hasInteracted = true;
        state.mobileSelectedShell = shell.id;
        drawCanvas();
      });
      dom.mobileRayTabs.appendChild(tab);
    });
  }

  // Build 5 right-wall broadsheet perspective plates (clean vertical slot alignment, zero overlap)
  dom.quotePlates.innerHTML = "";
  for (const shell of OBSERVER_SHELLS) {
    const shellData = refCase.shells[shell.id];
    const print = SHELL_PRINT[shell.id];
    const cleanExcerpt = formatShellExcerpt(shell.id, shellData.excerpt);
    const blindSpotSummary = (shellData.hiddenFacts && shellData.hiddenFacts.length)
      ? shellData.hiddenFacts.slice(0, 2).join(" · ")
      : shell.blindSpot;
    const blindSpotTitle = (shellData.hiddenFacts && shellData.hiddenFacts.length)
      ? shellData.hiddenFacts.join(" · ")
      : shell.blindSpot;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quote-plate";
    btn.dataset.shellId = shell.id;
    btn.style.setProperty("--plate-ink", print.ink);
    btn.style.setProperty("--plate-text", print.textInk);
    btn.setAttribute("aria-pressed", String(state.isolatedShell === shell.id));
    if (state.mobileSelectedShell === shell.id) {
      btn.classList.add("is-mobile-active");
    }

    btn.innerHTML = `
      <span class="plate-meta">
        <span class="plate-identity">
          <span class="plate-shell-name">${escapeHtml(shell.name)}</span>
        </span>
        <span class="plate-optics">
          <span class="plate-angle">${escapeHtml(formatSignedDeg(shellData.angleDeg))}</span>
          <span class="plate-role">· ${escapeHtml(print.layerRole)}</span>
        </span>
      </span>
      <span class="plate-headline">${escapeHtml(shellData.headline)}</span>
      <span class="plate-excerpt">${escapeHtml(cleanExcerpt)}</span>
      <span class="plate-blindspot" title="Blind spot: ${escapeHtml(blindSpotTitle)}"><strong>Blind spot:</strong> ${escapeHtml(blindSpotSummary)}</span>
      <span class="plate-status-row">
        <span class="plate-status-tag">${escapeHtml(shell.bandwidth)}</span>
        <span class="plate-provenance${shell.id === "agency" ? " is-attributed" : ""}">${escapeHtml(print.provenance)}</span>
      </span>
    `;

    btn.addEventListener("mouseenter", () => {
      if (state.isMobile) return;
      state.hoveredShell = shell.id;
      drawCanvas();
    });

    btn.addEventListener("mouseleave", () => {
      if (state.isMobile) return;
      if (state.hoveredShell === shell.id) {
        state.hoveredShell = null;
        drawCanvas();
      }
    });

    btn.addEventListener("focus", () => {
      if (state.isMobile) return;
      state.hoveredShell = shell.id;
      drawCanvas();
    });

    btn.addEventListener("blur", () => {
      if (state.isMobile) return;
      if (state.hoveredShell === shell.id) {
        state.hoveredShell = null;
        drawCanvas();
      }
    });

    btn.addEventListener("click", () => {
      state.hasInteracted = true;
      state.mobileSelectedShell = shell.id;
      state.isolatedShell = state.isolatedShell === shell.id ? null : shell.id;
      for (const p of dom.quotePlates.querySelectorAll(".quote-plate")) {
        p.setAttribute("aria-pressed", String(p.dataset.shellId === state.isolatedShell));
      }
      drawCanvas();
    });

    dom.quotePlates.appendChild(btn);
  }

  // Editorial cross-lens ledger below the bench
  dom.ledgerHolds.textContent = refCase.whatHolds;
  dom.ledgerTension.textContent = refCase.whereTheyPullApart;
  dom.ledgerOpen.textContent = refCase.stillOpen;
  dom.ledgerLever.textContent = refCase.lever;

  // Clickable primary source receipts directly inside the summary strip
  if (dom.ledgerReceipts) {
    const receipts = CASE_RECEIPTS[refCase.id] || [];
    dom.ledgerReceipts.innerHTML = `
      <span class="ledger-receipts-label">Primary Receipts</span>
      ${receipts.map((r) => `<a href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(r.label)}</a>`).join("")}
    `;
  }

  // Physical Ground + linked Synergy brief metadata
  dom.groundCopy.textContent = refCase.physicalGround;
  if (primary && stats) {
    const secText = secondary ? `<span>Paired brief: <strong>${escapeHtml(secondary.title)}</strong></span>` : "";
    const thinWarning = stats.thinSlides > 0 ? `<span>· ${stats.thinSlides} thin slide${stats.thinSlides === 1 ? "" : "s"} labeled</span>` : "";
    dom.synergyBriefLine.innerHTML = `
      <span>Primary Synergy brief: <strong>${escapeHtml(primary.title)}</strong></span>
      <span>${stats.sources} sources · ${stats.orgs} orgs · ${OBSERVER_SHELLS.length} shells · reviewed ${escapeHtml(primary.reviewed)}</span>
      ${thinWarning}
      ${secText}
    `;
  } else {
    dom.synergyBriefLine.textContent = "";
  }

  // Re-measure quote wall height & ray endpoints right after DOM paint
  resizeCanvas();
  drawCanvas();
}

function renderProjectionLayers() {
  dom.layersList.innerHTML = "";
  for (const layer of PROJECTION_LAYERS) {
    const li = document.createElement("li");
    const color = LAYER_PRINT_INK[layer.id] || INK;
    li.innerHTML = `
      <span class="layer-id" style="color:${color}">${escapeHtml(layer.id)}</span>
      <span class="layer-depth">${escapeHtml(layer.depthMeters)}</span>
      <span class="layer-desc"><strong>${escapeHtml(layer.shortName)}</strong> — <span>${escapeHtml(layer.loss)}</span></span>
    `;
    dom.layersList.appendChild(li);
  }
}

/* ── Direct Pointer Manipulation on Optical Bench Canvas ──────────────── */

function getCanvasPointerPos(evt) {
  const rect = dom.canvas.getBoundingClientRect();
  return {
    x: evt.clientX - rect.left,
    y: evt.clientY - rect.top
  };
}

function hitTestCanvas(px, py) {
  const o = state.lastOptics || computeOpticalSystem();

  // 1. Prism apex tilt handle
  if (Math.hypot(px - o.apexHandle.x, py - o.apexHandle.y) <= (o.isMobile ? 18 : 16)) {
    return { kind: "rotate" };
  }

  // 2. Glass prism body or its bottom rail carriage
  const [vApex, vRight, vLeft] = o.verts;
  const onPrismBody = pointInTriangle(px, py, vApex, vRight, vLeft);
  const onPrismCarriage = Math.abs(px - o.prismCenterX) <= 26 && Math.abs(py - o.bottomRailY) <= 18;
  if (onPrismBody || onPrismCarriage) {
    return { kind: "prism" };
  }

  // 3. Converging lens body / carriage (or stowed lens dock on bottom rail)
  if (state.lensActive) {
    const onLens = Math.abs(px - o.lensX) <= 20 && py >= o.lensTopY - 12 && py <= o.bottomRailY + 14;
    if (onLens) return { kind: "lens" };
  } else {
    const onStowedLens = Math.abs(px - o.lensX) <= 38 && Math.abs(py - o.bottomRailY) <= 16;
    if (onStowedLens) return { kind: "lens-dock" };
  }

  // 4. Algorithmic Feed Slab hinge pivot or lowered slab body
  const onSlabPivot = Math.hypot(px - o.slabX, py - o.topRailY) <= 18;
  const onSlabBody = state.slabDown && Math.abs(px - o.slabX) <= o.slabWidth && py >= o.topRailY && py <= o.bottomRailY;
  if (onSlabPivot || onSlabBody) {
    return { kind: "slab" };
  }

  // 5. Any dispersed spectral ray for hover/click isolation
  if (o.prismInBeam) {
    let bestRay = null;
    let bestDist = 11;
    for (const ray of o.rays) {
      const targetPt = o.slabEffective
        ? ray.slabPt
        : o.lensOpticalActive && ray.converges
          ? ray.lensPt
          : ray.wallPt;
      let d = distToSegment(px, py, ray.exitPt.x, ray.exitPt.y, targetPt.x, targetPt.y);
      if (o.lensOpticalActive && ray.converges) {
        d = Math.min(d, distToSegment(px, py, ray.lensPt.x, ray.lensPt.y, o.focalPoint.x, o.focalPoint.y));
      }
      if (d < bestDist) {
        bestDist = d;
        bestRay = ray.id;
      }
    }
    if (bestRay) return { kind: "ray", shellId: bestRay };
  }

  return null;
}

function setupCanvasInteractions() {
  dom.canvas.addEventListener("pointerdown", (evt) => {
    const pt = getCanvasPointerPos(evt);
    const hit = hitTestCanvas(pt.x, pt.y);
    if (!hit) {
      if (state.isolatedShell) {
        state.isolatedShell = null;
        for (const p of dom.quotePlates.querySelectorAll(".quote-plate")) {
          p.setAttribute("aria-pressed", "false");
        }
        drawCanvas();
      }
      return;
    }

    state.hasInteracted = true;

    if (hit.kind === "slab") {
      toggleSlab();
      return;
    }

    if (hit.kind === "lens-dock") {
      toggleLens(true);
      return;
    }

    if (hit.kind === "ray") {
      state.mobileSelectedShell = hit.shellId;
      state.isolatedShell = state.isolatedShell === hit.shellId ? null : hit.shellId;
      for (const p of dom.quotePlates.querySelectorAll(".quote-plate")) {
        p.setAttribute("aria-pressed", String(p.dataset.shellId === state.isolatedShell));
      }
      drawCanvas();
      return;
    }

    state.dragging = hit.kind;
    state.dragStartPointer = pt;
    state.dragStartValues = {
      prismX: state.prismX,
      prismYOffset: state.prismYOffset,
      prismAngleDeg: state.prismAngleDeg,
      lensX: state.lensX
    };
    dom.canvas.setPointerCapture(evt.pointerId);
    dom.canvas.style.cursor = "grabbing";
  });

  dom.canvas.addEventListener("pointermove", (evt) => {
    const pt = getCanvasPointerPos(evt);

    if (state.dragging) {
      const dx = pt.x - state.dragStartPointer.x;
      const dy = pt.y - state.dragStartPointer.y;

      if (state.dragging === "prism") {
        state.prismX = clamp(state.dragStartValues.prismX + dx / state.width, 0.20, 0.54);
        const rawY = state.dragStartValues.prismYOffset + dy / (state.height * 0.42);
        // Gentle magnetic snap onto optical axis so rail sliding stays crisp, while deliberate vertical drag clears beam
        state.prismYOffset = Math.abs(rawY) < 0.11 ? 0 : clamp(rawY, -0.58, 0.58);
      } else if (state.dragging === "rotate") {
        const o = state.lastOptics || computeOpticalSystem();
        const angleRad = Math.atan2(pt.x - o.prismCenterX, -(pt.y - o.prismCenterY));
        state.prismAngleDeg = clamp(Math.round(((angleRad * 180) / Math.PI) * 2) / 2, -16, 16);
      } else if (state.dragging === "lens") {
        state.lensX = clamp(state.dragStartValues.lensX + dx / state.width, 0.54, 0.78);
      }

      drawCanvas();
      return;
    }

    const hit = hitTestCanvas(pt.x, pt.y);
    if (!hit) {
      dom.canvas.style.cursor = "default";
      if (state.hoveredShell) {
        state.hoveredShell = null;
        drawCanvas();
      }
      return;
    }

    if (hit.kind === "prism" || hit.kind === "lens") {
      dom.canvas.style.cursor = "ew-resize";
    } else if (hit.kind === "rotate") {
      dom.canvas.style.cursor = "grab";
    } else {
      dom.canvas.style.cursor = "pointer";
    }

    if (hit.kind === "ray") {
      if (state.hoveredShell !== hit.shellId) {
        state.hoveredShell = hit.shellId;
        drawCanvas();
      }
    } else if (state.hoveredShell) {
      state.hoveredShell = null;
      drawCanvas();
    }
  });

  const endDrag = (evt) => {
    if (state.dragging) {
      state.dragging = null;
      dom.canvas.style.cursor = "default";
      if (evt && dom.canvas.hasPointerCapture?.(evt.pointerId)) {
        dom.canvas.releasePointerCapture(evt.pointerId);
      }
    }
  };

  dom.canvas.addEventListener("pointerup", endDrag);
  dom.canvas.addEventListener("pointercancel", endDrag);
  dom.canvas.addEventListener("pointerleave", () => {
    if (!state.dragging && state.hoveredShell) {
      state.hoveredShell = null;
      drawCanvas();
    }
  });
}

/* ── Control Actions ──────────────────────────────────────────────────── */

function toggleLens(force) {
  state.hasInteracted = true;
  state.lensActive = typeof force === "boolean" ? force : !state.lensActive;
  if (state.lensActive && state.slabDown) {
    // Disengage slab when user explicitly engages converging lens so focal convergence shines clearly
    state.slabDown = false;
    if (state.reducedMotion) state.slabHinge = 0;
  }
  if (state.reducedMotion) {
    state.lensLift = state.lensActive ? 1 : 0;
  }
  drawCanvas();
}

function toggleSlab(force) {
  state.hasInteracted = true;
  state.slabDown = typeof force === "boolean" ? force : !state.slabDown;
  if (state.reducedMotion) {
    state.slabHinge = state.slabDown ? 1 : 0;
  }
  drawCanvas();
}

function resetBench() {
  state.prismX = 0.36;
  state.prismYOffset = 0;
  state.prismAngleDeg = 0;
  state.lensActive = false;
  state.lensX = 0.67;
  state.slabDown = false;
  state.isolatedShell = null;
  state.hoveredShell = null;
  if (state.reducedMotion) {
    state.lensLift = 0;
    state.slabHinge = 0;
  }
  for (const p of dom.quotePlates.querySelectorAll(".quote-plate")) {
    p.setAttribute("aria-pressed", "false");
  }
  drawCanvas();
}

function selectCase(id) {
  const found = REFRACTION_CASES.find((c) => c.id === id);
  if (!found) return false;
  state.caseId = found.id;
  state.isolatedShell = null;
  state.hoveredShell = null;
  renderCaseDOM();
  return true;
}

function setInteractiveDemoState() {
  selectCase("glp1-patent-counterfeit");
  state.prismX = 0.35;
  state.prismYOffset = 0;
  state.prismAngleDeg = 0;
  state.slabDown = false;
  state.slabHinge = 0;
  state.lensActive = true;
  state.lensLift = 1;
  state.lensX = 0.67;
  state.isolatedShell = null;
  state.hoveredShell = null;
  state.mobileSelectedShell = "agency";
  state.hasInteracted = true;
  resizeCanvas();
  drawCanvas();
  return getMetrics();
}

function countOverlappingPlates() {
  const rects = Array.from(dom.quotePlates.querySelectorAll(".quote-plate")).map((el) => el.getBoundingClientRect());
  let overlaps = 0;
  for (let i = 0; i < rects.length; i++) {
    for (let j = i + 1; j < rects.length; j++) {
      const a = rects[i];
      const b = rects[j];
      const horiz = a.left < b.right - 1 && a.right > b.left + 1;
      const vert = a.top < b.bottom - 1 && a.bottom > b.top + 1;
      if (horiz && vert) overlaps += 1;
    }
  }
  return overlaps;
}

function getMetrics() {
  const refCase = getCurrentCase();
  const o = state.lastOptics || computeOpticalSystem();
  const { primary, stats } = getLinkedArticleInfo(refCase);

  return {
    id: "v4-refractive-prism",
    caseId: refCase.id,
    caseTitle: refCase.title,
    headlineCompressed: refCase.headlineCompressed,
    prismX: Number(state.prismX.toFixed(3)),
    prismAngleDeg: state.prismAngleDeg,
    prismInBeam: o.prismInBeam,
    dispersionSpanDeg: o.dispersionSpanDeg,
    lensActive: state.lensActive,
    lensX: Number(state.lensX.toFixed(3)),
    focalConvergence: o.lensOpticalActive ? Number(o.focusSharpness.toFixed(3)) : 0,
    focalPoint: o.lensOpticalActive
      ? { x: Math.round(o.focalPoint.x), y: Math.round(o.focalPoint.y) }
      : null,
    slabDown: state.slabDown,
    isolatedShell: state.isolatedShell,
    rayCount: o.rays.length,
    rays: o.rays.map((r) => ({
      id: r.id,
      angleDeg: r.angleDeg,
      refractedAngleDeg: Number(r.refractedAngleDeg.toFixed(1)),
      converges: r.converges,
      attenuated: r.attenuated,
      amplified: r.amplified
    })),
    quotePlateCount: dom.quotePlates.querySelectorAll(".quote-plate").length,
    overlappingPlates: countOverlappingPlates(),
    horizontalOverflowPx: Math.max(0, Math.round(document.documentElement.scrollWidth - window.innerWidth)),
    canvasDpr: state.dpr,
    canvasSize: { width: state.width, height: state.height },
    reducedMotion: state.reducedMotion,
    linkedArticle: primary ? { id: primary.id, title: primary.title, ...stats } : null
  };
}

/* ── Animation Loop (Honors prefers-reduced-motion) ───────────────────── */

let lastTs = 0;

function tick(ts) {
  const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
  lastTs = ts;

  const targetLens = state.lensActive ? 1 : 0;
  const targetSlab = state.slabDown ? 1 : 0;
  let needsDraw = false;

  if (state.reducedMotion) {
    if (state.lensLift !== targetLens || state.slabHinge !== targetSlab) {
      state.lensLift = targetLens;
      state.slabHinge = targetSlab;
      needsDraw = true;
    }
  } else {
    state.phase += dt;
    const ease = 1 - Math.exp(-11 * dt);
    if (Math.abs(state.lensLift - targetLens) > 0.002) {
      state.lensLift += (targetLens - state.lensLift) * ease;
    } else {
      state.lensLift = targetLens;
    }
    if (Math.abs(state.slabHinge - targetSlab) > 0.002) {
      state.slabHinge += (targetSlab - state.slabHinge) * ease;
    } else {
      state.slabHinge = targetSlab;
    }
    needsDraw = true;
  }

  if (needsDraw) {
    drawCanvas();
  }

  if (!state.reducedMotion) {
    window.requestAnimationFrame(tick);
  }
}

function setupEventListeners() {
  dom.caseIndex.addEventListener("click", (evt) => {
    const btn = evt.target.closest(".case-tab");
    if (!btn) return;
    selectCase(btn.dataset.caseId);
  });

  dom.btnLens.addEventListener("click", () => toggleLens());
  dom.btnSlab.addEventListener("click", () => toggleSlab());
  dom.btnReset.addEventListener("click", resetBench);

  dom.btnClearIsolate.addEventListener("click", () => {
    state.isolatedShell = null;
    state.hoveredShell = null;
    for (const p of dom.quotePlates.querySelectorAll(".quote-plate")) {
      p.setAttribute("aria-pressed", "false");
    }
    drawCanvas();
  });

  dom.tiltSlider.addEventListener("input", () => {
    state.hasInteracted = true;
    state.prismAngleDeg = parseFloat(dom.tiltSlider.value);
    drawCanvas();
  });

  dom.mobilePrismSlider.addEventListener("input", () => {
    state.hasInteracted = true;
    state.prismX = parseFloat(dom.mobilePrismSlider.value) / 100;
    state.prismYOffset = 0;
    drawCanvas();
  });

  dom.mobileTiltSlider.addEventListener("input", () => {
    state.hasInteracted = true;
    state.prismAngleDeg = parseFloat(dom.mobileTiltSlider.value);
    drawCanvas();
  });

  dom.mobileLensSlider.addEventListener("input", () => {
    state.hasInteracted = true;
    state.lensX = parseFloat(dom.mobileLensSlider.value) / 100;
    drawCanvas();
  });

  window.addEventListener("keydown", (evt) => {
    if (evt.key === "Escape" && state.isolatedShell) {
      state.isolatedShell = null;
      state.hoveredShell = null;
      for (const p of dom.quotePlates.querySelectorAll(".quote-plate")) {
        p.setAttribute("aria-pressed", "false");
      }
      drawCanvas();
    }
  });

  motionQuery.addEventListener("change", (evt) => {
    state.reducedMotion = evt.matches;
    if (state.reducedMotion) {
      state.lensLift = state.lensActive ? 1 : 0;
      state.slabHinge = state.slabDown ? 1 : 0;
      drawCanvas();
    } else {
      lastTs = 0;
      window.requestAnimationFrame(tick);
    }
  });

  const ro = new ResizeObserver(() => {
    resizeCanvas();
    drawCanvas();
  });
  ro.observe(dom.canvasFrame);
  ro.observe(dom.quoteWall);

  window.addEventListener("resize", () => {
    resizeCanvas();
    drawCanvas();
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      resizeCanvas();
      drawCanvas();
    });
  }
}

/* ── Boot ─────────────────────────────────────────────────────────────── */

function init() {
  renderProjectionLayers();
  setupEventListeners();
  setupCanvasInteractions();
  renderCaseDOM();

  window.__dreamApi = {
    id: "v4-refractive-prism",
    selectCase,
    setInteractiveDemoState,
    getMetrics
  };

  if (!state.reducedMotion) {
    window.requestAnimationFrame(tick);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init, { once: true });
} else {
  init();
}
