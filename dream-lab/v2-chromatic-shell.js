/**
 * Synergy.ai — Dream 02: THE CHROMATIC SHELL (UMWELT APERTURE)
 * Multispectral physical terrain & draggable optical glass shells with exact
 * circle-circle Venn optical recombination.
 *
 * Pure ES module, zero external packages, grounded in `./dream-data.js`.
 */

import {
  REFRACTION_CASES,
  OBSERVER_SHELLS,
  PROJECTION_LAYERS,
  articles,
  diversityStats
} from "./dream-data.js";

const CASE_ORDER = [
  { id: "night-heat-grid", tab: "Night Heat & Grid", short: "Heat" },
  { id: "sudan-corridor", tab: "Sudan Corridor", short: "Sudan" },
  { id: "glp1-patent-counterfeit", tab: "GLP-1 & Counterfeits", short: "GLP-1" },
  { id: "ai-slop-consensus", tab: "AI Slop Consensus", short: "AI Slop" }
];

const CASE_MAP = new Map(REFRACTION_CASES.map((c) => [c.id, c]));
const SHELL_MAP = new Map(OBSERVER_SHELLS.map((s) => [s.id, s]));
const ARTICLE_MAP = new Map(articles.map((a) => [a.id, a]));

const CASE_ANCHORS = {
  "night-heat-grid": {
    choke: "substation",
    acute: "tenement",
    distractor: "thermometer",
    agencyMetrics: ["30% PEAK LOAD", "573B HRS LOST", "+85% >65 RISK"],
    terrainTag: "URBAN HEAT ISLAND · FEEDER CORRIDOR"
  },
  "sudan-corridor": {
    choke: "checkpoint",
    acute: "diesel",
    distractor: "scam",
    agencyMetrics: [">33M IN NEED", "<50% FUNDED", "~13M DISPLACED"],
    terrainTag: "DARFUR CORRIDOR · CHECKPOINT LOGISTICS"
  },
  "glp1-patent-counterfeit": {
    choke: "counterfeit",
    acute: "clinicq",
    distractor: "feedad",
    agencyMetrics: ["<10% REACH 2030", "MAR 2026 CLIFF", "WHO ALERT #2"],
    terrainTag: "SUPPLY CHAIN · PATENT & GREY MARKET"
  },
  "ai-slop-consensus": {
    choke: "rootmemo",
    acute: "witness",
    distractor: "chatbot",
    agencyMetrics: ["3,749 AI FARMS", "35% FALSE RATE", "42% AVOIDANCE"],
    terrainTag: "PROVENANCE GRAPH · SYNTHETIC CASCADE"
  }
};

const SHELL_STYLES = {
  feed: {
    short: "Viral Feed",
    pinTag: "FEED",
    compactLabel: "FEED · L4",
    band: "L4 OUTRAGE BAND",
    compactBand: "L4 OUTRAGE",
    rim: "#e5522d",
    canvasRim: "#e5522d",
    railColor: "#e5522d",
    darkInk: "#fff6ec",
    level: 4
  },
  ai: {
    short: "Synthetic AI",
    pinTag: "AI",
    compactLabel: "AI · L4",
    band: "L4 SMOOTHED AVG",
    compactBand: "L4 SYNTHETIC",
    rim: "#9c5de0",
    canvasRim: "#b474f5",
    railColor: "#7e46bd",
    darkInk: "#f3eaff",
    level: 4
  },
  agency: {
    short: "Agency Sitrep",
    pinTag: "AGENCY",
    compactLabel: "AGENCY · L3",
    band: "L3 MACRO TELEMETRY",
    compactBand: "L3 TELEMETRY",
    rim: "#277fb5",
    canvasRim: "#4ea8de",
    railColor: "#277fb5",
    darkInk: "#e4f5ff",
    level: 3
  },
  local: {
    short: "Field Responder",
    pinTag: "FIELD",
    compactLabel: "FIELD IR · L1",
    band: "L1 FIELD THERMAL",
    compactBand: "L1 THERMAL",
    rim: "#1b6f50",
    canvasRim: "#2ea376",
    secondary: "#57c492",
    railColor: "#1b6f50",
    darkInk: "#fff4e6",
    level: 1
  },
  resident: {
    short: "Affected Person",
    pinTag: "RES",
    compactLabel: "RESIDENT · L0",
    band: "L0–L1 LIVED LOAD",
    compactBand: "L0–L1 LIVED",
    rim: "#b68a28",
    canvasRim: "#dfb654",
    railColor: "#9c7018",
    darkInk: "#fff8e5",
    level: 0
  }
};

const SHELL_PROVENANCE_LABELS = {
  feed: "Feed synthesis · L4",
  ai: "Simulated AI summary · L4",
  agency: "Agency synthesis · L3",
  local: "Composite field note · L1",
  resident: "Composite resident note · L0–L1"
};

function stripOuterQuotes(raw) {
  const s = String(raw || "").trim();
  const m = /^“([^”]+)”\s*([\s\S]*)$/.exec(s);
  if (m) {
    return { main: m[1].trim(), note: m[2].trim() };
  }
  return { main: s.replace(/^[“"]+|[”"]+$/g, "").trim(), note: "" };
}

const DEFAULT_ACTIVE_SHELLS = ["feed", "agency", "local"];
const REDUCED_MOTION_MQ = window.matchMedia("(prefers-reduced-motion: reduce)");

// ── STATE ──────────────────────────────────────────────────────────────────
const state = {
  caseId: "night-heat-grid",
  width: 960,
  height: 540,
  dpr: 1,
  radius: 150,
  shells: {},
  zOrder: ["feed", "agency", "local", "ai", "resident"],
  selectedShellId: "local",
  hoveredShellId: null,
  dragging: null,
  anim: null,
  time: 0,
  reducedMotion: REDUCED_MOTION_MQ.matches,
  lastDomSig: "",
  paperPattern: null,
  rafId: null
};

// DOM references
const dom = {};

// ── MATH & HELPERS ─────────────────────────────────────────────────────────
function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function hypot(dx, dy) {
  return Math.hypot(dx, dy);
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function activeCase() {
  return CASE_MAP.get(state.caseId) || REFRACTION_CASES[0];
}

function stageMetrics() {
  const w = state.width;
  const h = state.height;
  const narrow = w <= 540;
  const compact = w < 640;
  const padX = narrow ? 24 : compact ? 28 : 54;
  const padTop = narrow ? 44 : compact ? 52 : 64;
  const padBottom = narrow ? 30 : compact ? 42 : 46;
  return { w, h, narrow, compact, padX, padTop, padBottom };
}

function computeLensRadius(w, h) {
  if (w <= 540) {
    return Math.round(clamp(Math.min(w * 0.142, h * 0.172), 46, 54));
  }
  if (w < 640) {
    return Math.round(clamp(Math.min(w * 0.155, h * 0.165), 52, 64));
  }
  return Math.round(clamp(Math.min(w * 0.122, h * 0.258), 104, 134));
}

function nodeToPixel(node) {
  const { w, h, padX, padTop, padBottom } = stageMetrics();
  return {
    x: padX + node.x * (w - padX * 2),
    y: padTop + node.y * (h - padTop - padBottom)
  };
}

function clampShellCenter(x, y, r = state.radius) {
  const narrow = state.width <= 540;
  const compact = state.width < 640;
  const marginX = r + (narrow ? 10 : compact ? 12 : 16);
  const marginTop = r + (narrow ? 34 : compact ? 40 : 44);
  const marginBottom = r + (narrow ? 22 : compact ? 30 : 34);
  const minX = Math.min(marginX, state.width * 0.5);
  const maxX = Math.max(state.width - marginX, state.width * 0.5);
  const minY = Math.min(marginTop, state.height * 0.5);
  const maxY = Math.max(state.height - marginBottom, state.height * 0.5);
  return {
    x: clamp(x, minX, maxX),
    y: clamp(y, minY, maxY)
  };
}

function getAnchorPixels(c) {
  const anchors = CASE_ANCHORS[c.id] || CASE_ANCHORS["night-heat-grid"];
  const findNode = (id) => c.physicalNodes.find((n) => n.id === id) || c.physicalNodes[0];
  return {
    choke: nodeToPixel(findNode(anchors.choke)),
    acute: nodeToPixel(findNode(anchors.acute)),
    distractor: nodeToPixel(findNode(anchors.distractor))
  };
}

function separateInitialShells(positions, ids, minDist) {
  const pts = ids.map((id) => ({ id, x: positions[id].x, y: positions[id].y }));
  for (let iter = 0; iter < 60; iter += 1) {
    let moved = false;
    for (let i = 0; i < pts.length; i += 1) {
      for (let j = i + 1; j < pts.length; j += 1) {
        const a = pts[i];
        const b = pts[j];
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        let d = hypot(dx, dy);
        if (d < minDist) {
          if (d < 0.001) {
            dx = i % 2 === 0 ? 1 : -1;
            dy = 0.4;
            d = hypot(dx, dy);
          }
          const push = (minDist - d) * 0.56;
          const ux = dx / d;
          const uy = dy / d;
          const nextA = clampShellCenter(a.x - ux * push, a.y - uy * push);
          const nextB = clampShellCenter(b.x + ux * push, b.y + uy * push);
          a.x = nextA.x;
          a.y = nextA.y;
          b.x = nextB.x;
          b.y = nextB.y;
          moved = true;
        }
      }
    }
    if (!moved) break;
  }

  // Fallback check: if any pair is still overlapping due to tight canvas bounds, arrange in clean triangle
  let stillOverlapping = false;
  for (let i = 0; i < pts.length; i += 1) {
    for (let j = i + 1; j < pts.length; j += 1) {
      if (hypot(pts[j].x - pts[i].x, pts[j].y - pts[i].y) < state.radius * 2 + 4) {
        stillOverlapping = true;
      }
    }
  }
  if (stillOverlapping) {
    const slots = [
      clampShellCenter(state.width * 0.2, state.height * 0.34),
      clampShellCenter(state.width * 0.5, state.height * 0.72),
      clampShellCenter(state.width * 0.8, state.height * 0.36)
    ];
    // Assign each shell to the nearest available clean slot
    const remaining = [...slots];
    for (const p of pts) {
      let bestIdx = 0;
      let bestD = Infinity;
      for (let k = 0; k < remaining.length; k += 1) {
        const dd = hypot(remaining[k].x - p.x, remaining[k].y - p.y);
        if (dd < bestD) {
          bestD = dd;
          bestIdx = k;
        }
      }
      p.x = remaining[bestIdx].x;
      p.y = remaining[bestIdx].y;
      remaining.splice(bestIdx, 1);
    }
  }

  for (const p of pts) {
    positions[p.id] = { x: p.x, y: p.y };
  }
}

function computePresetPositions(caseId, mode = "initial") {
  const c = CASE_MAP.get(caseId) || REFRACTION_CASES[0];
  const r = state.radius;
  const { narrow } = stageMetrics();
  const { choke, acute, distractor } = getAnchorPixels(c);
  const dx = acute.x - choke.x;
  const dy = acute.y - choke.y;
  const dist = Math.max(1, hypot(dx, dy));
  const ux = dx / dist;
  const uy = dy / dist;

  // Offset direction for feed away from choke so it stays cleanly separated
  const fdx = distractor.x - choke.x;
  const fdy = distractor.y - choke.y;
  const fdist = Math.max(1, hypot(fdx, fdy));
  const fux = fdx / fdist;
  const fuy = fdy / fdist;

  let feedPos = clampShellCenter(
    distractor.x + fux * Math.min(20, r * 0.14),
    distractor.y + fuy * Math.min(18, r * 0.14)
  );

  let agencyPos;
  let localPos;

  if (mode === "triangulate") {
    // Agency and Field Responder overlap cleanly directly over the critical choke point,
    // keeping choke strictly inside the luminous Venn intersection A ∩ B.
    const sep = narrow ? 0.72 * r : 0.76 * r;
    agencyPos = clampShellCenter(choke.x - ux * (0.24 * r), choke.y - uy * (0.24 * r));
    localPos = clampShellCenter(agencyPos.x + ux * sep, agencyPos.y + uy * sep);
    // Guarantee choke stays strictly inside BOTH circles even near canvas edges
    if (hypot(choke.x - localPos.x, choke.y - localPos.y) > r - 8) {
      localPos = clampShellCenter(choke.x + ux * Math.min(sep * 0.65, r - 12), choke.y + uy * Math.min(sep * 0.65, r - 12));
    }
    if (hypot(choke.x - agencyPos.x, choke.y - agencyPos.y) > r - 8) {
      agencyPos = clampShellCenter(choke.x - ux * Math.min(sep * 0.4, r - 12), choke.y - uy * Math.min(sep * 0.4, r - 12));
    }
    const actualSep = hypot(localPos.x - agencyPos.x, localPos.y - agencyPos.y);
    if (actualSep < 0.52 * r) {
      agencyPos = clampShellCenter(localPos.x - ux * sep, localPos.y - uy * sep);
    }

    // Keep Viral Feed cleanly separated from the triangulating pair (even on 390px mobile)
    const feedClear = r * 2 + (narrow ? 8 : 14);
    for (let k = 0; k < 16; k += 1) {
      const dA = hypot(feedPos.x - agencyPos.x, feedPos.y - agencyPos.y);
      const dL = hypot(feedPos.x - localPos.x, feedPos.y - localPos.y);
      if (dA >= feedClear && dL >= feedClear) break;
      const ref = dA < dL ? agencyPos : localPos;
      const d = Math.max(1, Math.min(dA, dL));
      const push = (feedClear - d) * 0.72;
      feedPos = clampShellCenter(
        feedPos.x + ((feedPos.x - ref.x) / d) * push,
        feedPos.y + ((feedPos.y - ref.y) / d) * push
      );
    }
  } else {
    // Arrival state: Feed, Agency, and Field Responder start cleanly separated
    // so arrival reads "SEPARATE SHELLS · DRAG TO OVERLAP" with zero false-positive Venn.
    agencyPos = clampShellCenter(choke.x - ux * (0.28 * r), choke.y - uy * (0.28 * r));
    localPos = clampShellCenter(acute.x + ux * (0.28 * r), acute.y + uy * (0.28 * r));
    const trio = { feed: feedPos, agency: agencyPos, local: localPos };
    const minSep = r * 2 + (narrow ? 12 : 20);
    separateInitialShells(trio, ["feed", "agency", "local"], minSep);
    feedPos = trio.feed;
    agencyPos = trio.agency;
    localPos = trio.local;
  }

  // Extra spawn positions for optional shells (ai, resident)
  const aiNode =
    c.physicalNodes.find((n) => n.spectrum.includes("ai") && n.id !== CASE_ANCHORS[c.id]?.distractor) ||
    c.physicalNodes[0];
  const resNode =
    c.physicalNodes.find((n) => n.spectrum.includes("resident")) || c.physicalNodes[c.physicalNodes.length - 1];

  const aiPx = nodeToPixel(aiNode);
  const resPx = nodeToPixel(resNode);

  return {
    feed: feedPos,
    agency: agencyPos,
    local: localPos,
    ai: clampShellCenter(aiPx.x + (state.width < 640 ? 12 : 24), aiPx.y - 10),
    resident: clampShellCenter(resPx.x + 12, resPx.y - 8)
  };
}

function initShellsForCase(caseId, mode = "initial", preserveActive = false) {
  const presets = computePresetPositions(caseId, mode);
  for (const s of OBSERVER_SHELLS) {
    const prev = state.shells[s.id];
    const active = preserveActive && prev ? prev.active : DEFAULT_ACTIVE_SHELLS.includes(s.id);
    const pos = presets[s.id];
    state.shells[s.id] = {
      id: s.id,
      active,
      nx: pos.x / Math.max(1, state.width),
      ny: pos.y / Math.max(1, state.height),
      x: pos.x,
      y: pos.y
    };
  }
  state.selectedShellId = "local";
}

function syncShellPixelsFromNormalized() {
  for (const id of Object.keys(state.shells)) {
    const sh = state.shells[id];
    const clamped = clampShellCenter(sh.nx * state.width, sh.ny * state.height);
    sh.x = clamped.x;
    sh.y = clamped.y;
    sh.nx = sh.x / Math.max(1, state.width);
    sh.ny = sh.y / Math.max(1, state.height);
  }
}

function getActiveShellsOrdered() {
  return state.zOrder
    .map((id) => state.shells[id])
    .filter((sh) => sh && sh.active);
}

function bringToFront(shellId) {
  state.zOrder = state.zOrder.filter((id) => id !== shellId);
  state.zOrder.push(shellId);
  state.selectedShellId = shellId;
}

// ── VENN & VISIBILITY ANALYSIS ─────────────────────────────────────────────
function isIndependentPair(idA, idB) {
  const a = SHELL_STYLES[idA];
  const b = SHELL_STYLES[idB];
  if (!a || !b) return false;
  // Two L4 surface shells (feed ∩ ai) form an echo loop, not independent triangulation.
  if (a.level === 4 && b.level === 4) return false;
  return true;
}

function isFullSpectrumTriangulation(idA, idB) {
  const a = SHELL_STYLES[idA];
  const b = SHELL_STYLES[idB];
  if (!a || !b) return false;
  // Grounded independent shells (L0-L3) overlapping each other recombine full spectrum
  return a.level <= 3 && b.level <= 3;
}

function computeVennPairs() {
  const active = getActiveShellsOrdered();
  const r = state.radius;
  const pairs = [];
  for (let i = 0; i < active.length; i += 1) {
    for (let j = i + 1; j < active.length; j += 1) {
      const a = active[i];
      const b = active[j];
      const d = hypot(b.x - a.x, b.y - a.y);
      if (d < r * 2 - 6 && d > 2) {
        const overlapDepth = r * 2 - d;
        const chordSpan = 2 * Math.sqrt(Math.max(0, r * r - (d * 0.5) * (d * 0.5)));
        const mx = (a.x + b.x) * 0.5;
        const my = (a.y + b.y) * 0.5;
        const independent = isIndependentPair(a.id, b.id);
        const fullSpectrum = isFullSpectrumTriangulation(a.id, b.id);
        pairs.push({
          a,
          b,
          d,
          r,
          mx,
          my,
          overlapDepth,
          chordSpan,
          independent,
          fullSpectrum,
          mode: fullSpectrum ? "full-spectrum" : independent ? "contrast" : "echo"
        });
      }
    }
  }
  // Sort widest full-spectrum pair last so it draws crisply on top
  pairs.sort((p1, p2) => {
    const score = (p) => (p.fullSpectrum ? 2000 : p.independent ? 1000 : 0) + p.overlapDepth;
    return score(p1) - score(p2);
  });
  return pairs;
}

function evaluateScene() {
  const c = activeCase();
  const active = getActiveShellsOrdered();
  const vennPairs = computeVennPairs();
  const r = state.radius;

  for (const p of vennPairs) {
    p.groundedNodes = [];
  }

  const nodeStates = c.physicalNodes.map((node) => {
    const pos = nodeToPixel(node);
    const covering = active.filter((sh) => hypot(pos.x - sh.x, pos.y - sh.y) <= r - 2);
    const seeing = covering.filter((sh) => node.spectrum.includes(sh.id));
    const filtering = covering.filter((sh) => !node.spectrum.includes(sh.id));

    for (const p of vennPairs) {
      if (
        p.fullSpectrum &&
        hypot(pos.x - p.a.x, pos.y - p.a.y) <= r - 2 &&
        hypot(pos.x - p.b.x, pos.y - p.b.y) <= r - 2 &&
        (node.spectrum.includes(p.a.id) || node.spectrum.includes(p.b.id))
      ) {
        p.groundedNodes.push(node);
      }
    }

    const vennHit = vennPairs.find(
      (p) =>
        p.fullSpectrum &&
        hypot(pos.x - p.a.x, pos.y - p.a.y) <= r - 2 &&
        hypot(pos.x - p.b.x, pos.y - p.b.y) <= r - 2 &&
        (node.spectrum.includes(p.a.id) || node.spectrum.includes(p.b.id))
    );

    return {
      node,
      pos,
      covering,
      seeing,
      filtering,
      visible: seeing.length > 0,
      vennVerified: Boolean(vennHit),
      vennPair: vennHit || null,
      erasedBy: seeing.length === 0 && filtering.length > 0 ? filtering : []
    };
  });

  const bestFullVenn =
    [...vennPairs].reverse().find((p) => p.fullSpectrum && p.overlapDepth >= 36 && p.groundedNodes.length > 0) || null;
  const bestEmptyVenn =
    !bestFullVenn
      ? [...vennPairs].reverse().find((p) => p.fullSpectrum && p.overlapDepth >= 36 && p.groundedNodes.length === 0) || null
      : null;
  const bestEcho = vennPairs.find((p) => p.mode === "echo" && p.overlapDepth >= 36) || null;
  const bestIndependentVenn = [...vennPairs].reverse().find((p) => p.independent && !p.fullSpectrum && p.overlapDepth >= 36) || null;

  return {
    caseData: c,
    active,
    vennPairs,
    nodeStates,
    bestFullVenn,
    bestEmptyVenn,
    bestEcho,
    bestIndependentVenn
  };
}

// ── PAPER TEXTURE ──────────────────────────────────────────────────────────
function buildPaperPattern(ctx) {
  const tile = document.createElement("canvas");
  tile.width = 160;
  tile.height = 160;
  const tctx = tile.getContext("2d");
  tctx.fillStyle = "#f2ede0";
  tctx.fillRect(0, 0, 160, 160);

  const rand = mulberry32(20261207);
  // Subtle archival rag paper grain
  for (let i = 0; i < 620; i += 1) {
    const x = rand() * 160;
    const y = rand() * 160;
    const alpha = 0.015 + rand() * 0.032;
    tctx.fillStyle = rand() > 0.5 ? `rgba(82, 68, 46, ${alpha.toFixed(3)})` : `rgba(255, 253, 245, ${(alpha * 1.4).toFixed(3)})`;
    tctx.fillRect(x, y, 1 + rand() * 1.2, 1);
  }
  // Faint rag fibers
  tctx.lineWidth = 0.6;
  for (let i = 0; i < 28; i += 1) {
    const x = rand() * 160;
    const y = rand() * 160;
    const len = 4 + rand() * 9;
    const ang = rand() * Math.PI * 2;
    tctx.strokeStyle = `rgba(104, 88, 62, ${(0.02 + rand() * 0.03).toFixed(3)})`;
    tctx.beginPath();
    tctx.moveTo(x, y);
    tctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    tctx.stroke();
  }
  return ctx.createPattern(tile, "repeat");
}

// ── PROCEDURAL PHYSICAL TERRAIN ENGRAVING ──────────────────────────────────
function drawNodeArchitecturalGlyph(ctx, caseId, nodeId, x, y, stroke, accent, alpha = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = stroke;
  ctx.fillStyle = accent;
  ctx.lineWidth = 1.2;

  if (caseId === "night-heat-grid") {
    if (nodeId === "thermometer") {
      // Airport runway cross + Stevenson screen / anemometer mast
      ctx.beginPath();
      ctx.moveTo(-26, 8);
      ctx.lineTo(26, -8);
      ctx.moveTo(-22, 13);
      ctx.lineTo(22, -3);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.lineTo(0, -7);
      ctx.moveTo(-6, -12);
      ctx.lineTo(6, -12);
      ctx.stroke();
    } else if (nodeId === "substation") {
      // Substation transformer enclosure + tripped lightning gap
      ctx.strokeRect(-14, -10, 28, 20);
      ctx.beginPath();
      ctx.arc(-5, 0, 4.5, 0, Math.PI * 2);
      ctx.arc(5, 0, 4.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-18, -14);
      ctx.lineTo(18, -14);
      ctx.stroke();
    } else if (nodeId === "tenement") {
      // Tin-roof tenement block rows
      ctx.strokeRect(-18, -12, 16, 11);
      ctx.strokeRect(2, -12, 16, 11);
      ctx.strokeRect(-18, 2, 16, 11);
      ctx.strokeRect(2, 2, 16, 11);
      // Corrugated roof ribs
      for (let rx = -15; rx <= 15; rx += 6) {
        ctx.beginPath();
        ctx.moveTo(rx, -12);
        ctx.lineTo(rx, -1);
        ctx.stroke();
      }
    } else if (nodeId === "clinic") {
      // ER hospital cross plan
      ctx.beginPath();
      ctx.moveTo(-5, -14);
      ctx.lineTo(5, -14);
      ctx.lineTo(5, -5);
      ctx.lineTo(14, -5);
      ctx.lineTo(14, 5);
      ctx.lineTo(5, 5);
      ctx.lineTo(5, 14);
      ctx.lineTo(-5, 14);
      ctx.lineTo(-5, 5);
      ctx.lineTo(-14, 5);
      ctx.lineTo(-14, -5);
      ctx.lineTo(-5, -5);
      ctx.closePath();
      ctx.stroke();
    } else if (nodeId === "datacenter") {
      // Cooling towers + server rack bays
      ctx.strokeRect(-17, -11, 34, 22);
      for (let i = -10; i <= 10; i += 6.5) {
        ctx.beginPath();
        ctx.moveTo(i, -11);
        ctx.lineTo(i, 11);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(-22, 0, 4, 0, Math.PI * 2);
      ctx.arc(22, 0, 4, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else if (caseId === "sudan-corridor") {
    if (nodeId === "port") {
      ctx.strokeRect(-18, -10, 36, 20);
      ctx.beginPath();
      ctx.moveTo(-18, 0);
      ctx.lineTo(18, 0);
      ctx.moveTo(-6, -10);
      ctx.lineTo(-6, 10);
      ctx.moveTo(6, -10);
      ctx.lineTo(6, 10);
      ctx.stroke();
    } else if (nodeId === "checkpoint") {
      // Boom gate barrier
      ctx.beginPath();
      ctx.moveTo(-18, -12);
      ctx.lineTo(-18, 12);
      ctx.moveTo(18, -12);
      ctx.lineTo(18, 12);
      ctx.moveTo(-18, 0);
      ctx.lineTo(18, 0);
      ctx.stroke();
      for (let bx = -12; bx <= 12; bx += 6) {
        ctx.beginPath();
        ctx.moveTo(bx - 2, -4);
        ctx.lineTo(bx + 2, 4);
        ctx.stroke();
      }
    } else if (nodeId === "diesel") {
      // Cylindrical generator tank + clinic roof
      ctx.beginPath();
      ctx.ellipse(0, -8, 13, 4.5, 0, 0, Math.PI * 2);
      ctx.moveTo(-13, -8);
      ctx.lineTo(-13, 9);
      ctx.ellipse(0, 9, 13, 4.5, 0, 0, Math.PI);
      ctx.lineTo(13, -8);
      ctx.stroke();
    } else if (nodeId === "kitchen") {
      // Community courtyard canopy
      ctx.beginPath();
      ctx.moveTo(-15, 6);
      ctx.lineTo(0, -12);
      ctx.lineTo(15, 6);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 2, 4, 0, Math.PI * 2);
      ctx.stroke();
    } else if (nodeId === "scam") {
      // Broadcast mast + ripples
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.lineTo(-8, 12);
      ctx.moveTo(0, -14);
      ctx.lineTo(8, 12);
      ctx.moveTo(-5, 2);
      ctx.lineTo(5, 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, -12, 9, -Math.PI * 0.85, -Math.PI * 0.15);
      ctx.stroke();
    }
  } else if (caseId === "glp1-patent-counterfeit") {
    if (nodeId === "feedad") {
      ctx.strokeRect(-10, -15, 20, 30);
      ctx.beginPath();
      ctx.moveTo(-6, -6);
      ctx.lineTo(6, -6);
      ctx.moveTo(-6, 0);
      ctx.lineTo(6, 0);
      ctx.moveTo(-6, 6);
      ctx.lineTo(3, 6);
      ctx.stroke();
    } else if (nodeId === "counterfeit") {
      // Pen/syringe outline + warning diamond
      ctx.beginPath();
      ctx.moveTo(-14, 10);
      ctx.lineTo(10, -14);
      ctx.lineTo(14, -10);
      ctx.lineTo(-10, 14);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(12, -12);
      ctx.lineTo(18, -18);
      ctx.stroke();
    } else if (nodeId === "clinicq") {
      for (let qx = -14; qx <= 14; qx += 7) {
        ctx.beginPath();
        ctx.arc(qx, -4, 2.3, 0, Math.PI * 2);
        ctx.moveTo(qx, 0);
        ctx.lineTo(qx, 10);
        ctx.stroke();
      }
    } else if (nodeId === "generic") {
      // Regulated hex capsule
      ctx.beginPath();
      for (let i = 0; i < 6; i += 1) {
        const a = (i * Math.PI) / 3 - Math.PI / 6;
        const px = Math.cos(a) * 13;
        const py = Math.sin(a) * 13;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
    } else if (nodeId === "foodenv") {
      ctx.beginPath();
      ctx.arc(0, 0, 13, 0, Math.PI * 2);
      ctx.arc(0, 0, 7, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else {
    // ai-slop-consensus
    if (nodeId === "rootmemo") {
      ctx.strokeRect(-11, -14, 22, 28);
      ctx.beginPath();
      ctx.moveTo(-6, -6);
      ctx.lineTo(6, -6);
      ctx.moveTo(-6, 0);
      ctx.lineTo(6, 0);
      ctx.moveTo(-6, 6);
      ctx.lineTo(2, 6);
      ctx.stroke();
    } else if (nodeId === "farms") {
      for (let gx = -10; gx <= 10; gx += 10) {
        for (let gy = -10; gy <= 10; gy += 10) {
          ctx.strokeRect(gx - 3, gy - 3, 6, 6);
        }
      }
    } else if (nodeId === "chatbot") {
      ctx.beginPath();
      ctx.roundRect(-15, -10, 30, 18, 6);
      ctx.stroke();
    } else if (nodeId === "witness") {
      ctx.beginPath();
      ctx.moveTo(-10, -12);
      ctx.lineTo(-15, -12);
      ctx.lineTo(-15, 12);
      ctx.lineTo(-10, 12);
      ctx.moveTo(10, -12);
      ctx.lineTo(15, -12);
      ctx.lineTo(15, 12);
      ctx.lineTo(10, 12);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, 12, 0.3, Math.PI * 1.7);
      ctx.stroke();
    }
  }

  ctx.restore();
}

function drawTerrainNetwork(ctx, scene, mode, t) {
  const { caseData, nodeStates } = scene;
  const w = state.width;
  const h = state.height;
  const byId = new Map(nodeStates.map((ns) => [ns.node.id, ns]));

  const isPaper = mode === "paper";
  const isVenn = mode === "venn";
  const isLocal = mode === "local";
  const isAgency = mode === "agency";
  const isFeed = mode === "feed";
  const isAi = mode === "ai";
  const isResident = mode === "resident";

  // 1. Cartographic grid
  ctx.save();
  const gridStep = w < 640 ? 44 : 58;
  ctx.lineWidth = isAgency ? 0.75 : 0.65;
  ctx.strokeStyle = isPaper
    ? "rgba(86, 72, 50, 0.085)"
    : isVenn
      ? "rgba(130, 96, 28, 0.13)"
      : isAgency
        ? "rgba(92, 194, 244, 0.14)"
        : isLocal
          ? "rgba(255, 118, 72, 0.09)"
          : isResident
            ? "rgba(235, 196, 108, 0.10)"
            : isAi
              ? "rgba(196, 154, 255, 0.09)"
              : "rgba(255, 232, 200, 0.11)";

  for (let gx = gridStep; gx < w; gx += gridStep) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, h);
    ctx.stroke();
  }
  for (let gy = gridStep; gy < h; gy += gridStep) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(w, gy);
    ctx.stroke();
  }
  ctx.restore();

  // 2. Topographic contour rings centered on thermal/physical nodes
  ctx.save();
  const pulse = state.reducedMotion ? 0 : Math.sin(t * 2.1);

  for (const ns of nodeStates) {
    const { x, y } = ns.pos;
    const thermal = ns.node.thermal;

    if (isLocal && ns.node.spectrum.includes("local")) {
      // Thermal infrared crimson-amber glowing plumes!
      const maxR = (54 + thermal * 76) * (w < 640 ? 0.68 : 1);
      const grad = ctx.createRadialGradient(x, y, 4, x, y, maxR + pulse * 4);
      grad.addColorStop(0, "rgba(255, 236, 160, 0.85)");
      grad.addColorStop(0.24, "rgba(255, 128, 42, 0.68)");
      grad.addColorStop(0.58, "rgba(208, 36, 28, 0.42)");
      grad.addColorStop(1, "rgba(92, 12, 16, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, maxR + pulse * 4, 0, Math.PI * 2);
      ctx.fill();
    }

    if (isResident && ns.node.spectrum.includes("resident")) {
      // Embodied gold-amber somatic heat rings
      const maxR = (48 + thermal * 66) * (w < 640 ? 0.68 : 1);
      const grad = ctx.createRadialGradient(x, y, 3, x, y, maxR);
      grad.addColorStop(0, "rgba(255, 230, 148, 0.72)");
      grad.addColorStop(0.45, "rgba(230, 168, 56, 0.34)");
      grad.addColorStop(1, "rgba(180, 110, 20, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, maxR, 0, Math.PI * 2);
      ctx.fill();
    }

    // Concentric engraved elevation / thermal contours
    const ringCount = isFeed || isAi ? 2 : 4;
    for (let k = 1; k <= ringCount; k += 1) {
      const rx = (22 + k * (15 + thermal * 14)) * (w < 640 ? 0.68 : 1);
      const ry = rx * (0.72 + (k % 2) * 0.1);
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, (thermal - 0.5) * 0.8 + k * 0.14, 0, Math.PI * 2);

      if (isPaper) {
        ctx.strokeStyle = `rgba(90, 76, 54, ${(0.17 - k * 0.03).toFixed(3)})`;
        ctx.lineWidth = 0.85;
      } else if (isVenn) {
        ctx.strokeStyle = k === 1
          ? "rgba(186, 128, 28, 0.44)"
          : `rgba(42, 34, 24, ${(0.24 - k * 0.04).toFixed(3)})`;
        ctx.lineWidth = k === 1 ? 1.2 : 0.85;
      } else if (isLocal) {
        const sees = ns.node.spectrum.includes("local");
        ctx.strokeStyle = sees
          ? `rgba(255, ${175 - k * 28}, ${78 - k * 14}, ${(0.62 - k * 0.12).toFixed(3)})`
          : "rgba(140, 120, 130, 0.12)";
        ctx.lineWidth = sees ? 1.15 : 0.7;
      } else if (isAgency) {
        const sees = ns.node.spectrum.includes("agency");
        ctx.strokeStyle = sees
          ? `rgba(92, 202, 250, ${(0.52 - k * 0.1).toFixed(3)})`
          : "rgba(92, 180, 230, 0.12)";
        ctx.lineWidth = sees ? 1.1 : 0.7;
      } else if (isResident) {
        const sees = ns.node.spectrum.includes("resident");
        ctx.strokeStyle = sees
          ? `rgba(244, 204, 108, ${(0.58 - k * 0.11).toFixed(3)})`
          : "rgba(210, 180, 120, 0.12)";
        ctx.lineWidth = sees ? 1.15 : 0.7;
      } else if (isFeed) {
        const sees = ns.node.spectrum.includes("feed");
        ctx.strokeStyle = sees
          ? `rgba(255, 246, 224, ${(0.72 - k * 0.22).toFixed(3)})`
          : "rgba(255, 198, 148, 0.10)";
        ctx.lineWidth = sees ? 1.7 : 0.6;
      } else {
        // ai
        ctx.strokeStyle = ns.node.spectrum.includes("ai")
          ? "rgba(216, 178, 255, 0.36)"
          : "rgba(180, 160, 210, 0.10)";
        ctx.lineWidth = 0.8;
      }
      ctx.stroke();
    }
  }
  ctx.restore();

  // 3. Case-specific infrastructure corridors / thermal infrared veins
  ctx.save();
  const pairsByCase = {
    "night-heat-grid": [
      ["substation", "tenement", "thermal"],
      ["substation", "clinic", "telemetry"],
      ["datacenter", "substation", "telemetry"],
      ["tenement", "clinic", "thermal"],
      ["thermometer", "substation", "surface"]
    ],
    "sudan-corridor": [
      ["port", "checkpoint", "telemetry"],
      ["checkpoint", "diesel", "thermal"],
      ["checkpoint", "kitchen", "thermal"],
      ["kitchen", "diesel", "thermal"],
      ["scam", "diesel", "surface"]
    ],
    "glp1-patent-counterfeit": [
      ["feedad", "counterfeit", "surface"],
      ["counterfeit", "clinicq", "thermal"],
      ["generic", "clinicq", "telemetry"],
      ["foodenv", "counterfeit", "thermal"],
      ["foodenv", "generic", "telemetry"]
    ],
    "ai-slop-consensus": [
      ["rootmemo", "farms", "telemetry"],
      ["farms", "chatbot", "surface"],
      ["rootmemo", "witness", "thermal"],
      ["witness", "avoidance", "thermal"],
      ["chatbot", "avoidance", "surface"]
    ]
  };

  const links = pairsByCase[caseData.id] || [];
  for (const [fromId, toId, kind] of links) {
    const a = byId.get(fromId);
    const b = byId.get(toId);
    if (!a || !b) continue;
    const mx = (a.pos.x + b.pos.x) * 0.5;
    const my = (a.pos.y + b.pos.y) * 0.5 - (kind === "thermal" ? 18 : -14);

    if (isLocal && kind === "thermal") {
      // Glowing crimson-amber infrared arterial vein with hot core filament + branching capillaries
      ctx.save();
      ctx.strokeStyle = "rgba(218, 32, 22, 0.48)";
      ctx.lineWidth = 9 + pulse * 1.6;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(a.pos.x, a.pos.y);
      ctx.quadraticCurveTo(mx, my, b.pos.x, b.pos.y);
      ctx.stroke();

      ctx.strokeStyle = "rgba(255, 114, 38, 0.78)";
      ctx.lineWidth = 4.2;
      ctx.beginPath();
      ctx.moveTo(a.pos.x, a.pos.y);
      ctx.quadraticCurveTo(mx, my, b.pos.x, b.pos.y);
      ctx.stroke();

      ctx.strokeStyle = "rgba(255, 222, 126, 0.92)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(a.pos.x, a.pos.y);
      ctx.quadraticCurveTo(mx, my, b.pos.x, b.pos.y);
      ctx.stroke();

      // Organic branching thermal infrared capillaries radiating into surrounding neighborhood
      const branchSeeds = [
        [0.32, 24, 28],
        [0.52, -26, -20],
        [0.68, 28, -24],
        [0.78, -22, 32]
      ];
      for (const [f, ox, oy] of branchSeeds) {
        const bx = (1 - f) * (1 - f) * a.pos.x + 2 * (1 - f) * f * mx + f * f * b.pos.x;
        const by = (1 - f) * (1 - f) * a.pos.y + 2 * (1 - f) * f * my + f * f * b.pos.y;
        ctx.strokeStyle = "rgba(232, 54, 28, 0.44)";
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.quadraticCurveTo(bx + ox * 0.55, by + oy * 0.25, bx + ox, by + oy);
        ctx.stroke();

        ctx.strokeStyle = "rgba(255, 168, 72, 0.72)";
        ctx.lineWidth = 0.95;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.quadraticCurveTo(bx + ox * 0.55, by + oy * 0.25, bx + ox, by + oy);
        ctx.stroke();
      }
      ctx.restore();
      continue;
    }

    ctx.beginPath();
    ctx.moveTo(a.pos.x, a.pos.y);
    ctx.quadraticCurveTo(mx, my, b.pos.x, b.pos.y);

    if (isPaper) {
      ctx.setLineDash(kind === "surface" ? [3, 5] : [6, 4]);
      ctx.strokeStyle = "rgba(74, 62, 44, 0.24)";
      ctx.lineWidth = 1.05;
    } else if (isVenn) {
      ctx.setLineDash([]);
      ctx.strokeStyle = kind === "thermal" ? "rgba(182, 52, 26, 0.65)" : "rgba(24, 108, 156, 0.62)";
      ctx.lineWidth = 1.65;
    } else if (isAgency) {
      ctx.setLineDash(kind === "telemetry" ? [] : [4, 5]);
      ctx.strokeStyle = kind === "telemetry" ? "rgba(88, 202, 255, 0.78)" : "rgba(88, 180, 230, 0.20)";
      ctx.lineWidth = kind === "telemetry" ? 1.6 : 0.9;
    } else if (isFeed) {
      ctx.setLineDash(kind === "surface" ? [] : [2, 8]);
      ctx.strokeStyle = kind === "surface" ? "rgba(255, 240, 200, 0.65)" : "rgba(255, 190, 140, 0.14)";
      ctx.lineWidth = kind === "surface" ? 2 : 0.7;
    } else if (isAi) {
      ctx.setLineDash([8, 4]);
      ctx.strokeStyle = "rgba(202, 164, 255, 0.28)";
      ctx.lineWidth = 1.0;
    } else if (isResident) {
      ctx.setLineDash([]);
      ctx.strokeStyle = kind === "thermal" ? "rgba(244, 202, 102, 0.65)" : "rgba(220, 180, 100, 0.18)";
      ctx.lineWidth = kind === "thermal" ? 1.6 : 0.9;
    } else {
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = "rgba(130, 210, 170, 0.35)";
      ctx.lineWidth = 1.0;
    }
    ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.restore();

  // 4. Engraved architectural symbols for each physical node
  for (const ns of nodeStates) {
    const { x, y } = ns.pos;
    if (isPaper) {
      drawNodeArchitecturalGlyph(ctx, caseData.id, ns.node.id, x, y, "rgba(74, 63, 48, 0.36)", "transparent", 1);
    } else if (isVenn) {
      drawNodeArchitecturalGlyph(ctx, caseData.id, ns.node.id, x, y, "rgba(28, 22, 14, 0.82)", "transparent", 1);
    } else if (isLocal) {
      const sees = ns.node.spectrum.includes("local");
      drawNodeArchitecturalGlyph(
        ctx,
        caseData.id,
        ns.node.id,
        x,
        y,
        sees ? "#ffe8b6" : "rgba(165, 142, 150, 0.24)",
        "transparent",
        1
      );
    } else if (isAgency) {
      const sees = ns.node.spectrum.includes("agency");
      drawNodeArchitecturalGlyph(
        ctx,
        caseData.id,
        ns.node.id,
        x,
        y,
        sees ? "#9ce2ff" : "rgba(120, 170, 200, 0.22)",
        "transparent",
        1
      );
    } else if (isResident) {
      const sees = ns.node.spectrum.includes("resident");
      drawNodeArchitecturalGlyph(
        ctx,
        caseData.id,
        ns.node.id,
        x,
        y,
        sees ? "#ffe7a3" : "rgba(180, 156, 110, 0.20)",
        "transparent",
        1
      );
    } else if (isFeed) {
      const sees = ns.node.spectrum.includes("feed");
      drawNodeArchitecturalGlyph(
        ctx,
        caseData.id,
        ns.node.id,
        x,
        y,
        sees ? "#fff7eb" : "rgba(255, 180, 130, 0.16)",
        "transparent",
        1
      );
    } else if (isAi) {
      const sees = ns.node.spectrum.includes("ai");
      drawNodeArchitecturalGlyph(
        ctx,
        caseData.id,
        ns.node.id,
        x,
        y,
        sees ? "#f1e0ff" : "rgba(190, 170, 210, 0.16)",
        "transparent",
        1
      );
    }
  }
}

// ── BASE ARCHIVAL PLATE ────────────────────────────────────────────────────
function drawBasePlate(ctx, scene, t) {
  const { w, h, narrow, compact } = stageMetrics();
  if (!state.paperPattern) {
    state.paperPattern = buildPaperPattern(ctx);
  }
  ctx.fillStyle = state.paperPattern || "#f2ede0";
  ctx.fillRect(0, 0, w, h);

  // Subtle archival vignette warmth
  const vig = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.22, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
  vig.addColorStop(0, "rgba(255, 253, 246, 0.24)");
  vig.addColorStop(1, "rgba(156, 138, 108, 0.14)");
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, w, h);

  // Base monochrome / muted-sepia physical terrain
  drawTerrainNetwork(ctx, scene, "paper", t);

  // Unobserved physical node markers (quiet surveyor reticles in pale sepia)
  for (let i = 0; i < scene.nodeStates.length; i += 1) {
    const ns = scene.nodeStates[i];
    const { x, y } = ns.pos;
    ctx.save();
    ctx.setLineDash([3, 3]);
    ctx.strokeStyle = "rgba(16, 37, 65, 0.28)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(x, y, narrow ? 12 : 16, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "rgba(16, 37, 65, 0.42)";
    ctx.beginPath();
    ctx.arc(x, y, 2.6, 0, Math.PI * 2);
    ctx.fill();

    // Subtle engraved index stamp (suppressed on narrow viewports where numbered physical pins render cleanly)
    if (!narrow) {
      ctx.font = `500 ${compact ? 8 : 9}px "DM Mono", monospace`;
      ctx.fillStyle = "rgba(64, 80, 100, 0.54)";
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      const nearRim = scene.active.some((sh) => Math.abs(hypot(x - sh.x, y + 24 - sh.y) - state.radius) < 18);
      if (!nearRim) ctx.fillText(`L0-0${i + 1}`, x, y + 19);
    }
    ctx.restore();
  }

  // Engraved archival corner registration crosshairs & plate stamps
  ctx.save();
  const inset = 12;
  ctx.strokeStyle = "rgba(16, 37, 65, 0.26)";
  ctx.lineWidth = 0.85;
  const corners = [
    [inset, inset],
    [w - inset, inset],
    [inset, h - inset],
    [w - inset, h - inset]
  ];
  for (const [cx, cy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx - 5, cy);
    ctx.lineTo(cx + 5, cy);
    ctx.moveTo(cx, cy - 5);
    ctx.lineTo(cx, cy + 5);
    ctx.stroke();
  }

  const anchors = CASE_ANCHORS[scene.caseData.id];
  ctx.font = `500 ${compact ? 8 : 9.5}px "DM Mono", monospace`;
  ctx.fillStyle = "rgba(16, 37, 65, 0.62)";
  ctx.textBaseline = "top";
  ctx.textAlign = "left";
  ctx.fillText(`PLATE 02 · ${anchors ? anchors.terrainTag : "PHYSICAL GROUND"}`, inset + 10, inset - 3);

  if (!compact) {
    ctx.textAlign = "right";
    ctx.fillText("L0 ENGRAVING · SLIDE SHELLS TO SAMPLE SPECTRUM", w - inset - 10, inset - 3);
  }

  ctx.textBaseline = "bottom";
  ctx.textAlign = "left";
  ctx.fillText(compact ? `${scene.active.length}/5 SHELLS` : `ACTIVE SHELLS: ${scene.active.length} / 5`, inset + 10, h - inset + 3);

  ctx.textAlign = "right";
  if (scene.bestFullVenn) {
    ctx.fillStyle = "#7a5512";
    const sA = SHELL_STYLES[scene.bestFullVenn.a.id].short.split(" ")[0].toUpperCase();
    const sB = SHELL_STYLES[scene.bestFullVenn.b.id].short.split(" ")[0].toUpperCase();
    ctx.fillText(
      compact ? `VENN · ${sA} ∩ ${sB}` : `VENN RECOMBINED · ${SHELL_STYLES[scene.bestFullVenn.a.id].short.toUpperCase()} ∩ ${SHELL_STYLES[scene.bestFullVenn.b.id].short.toUpperCase()}`,
      w - inset - 10,
      h - inset + 3
    );
  } else if (scene.bestEmptyVenn) {
    ctx.fillStyle = "#405064";
    ctx.fillText(compact ? "SLIDE OVER NODE" : "OVERLAP ON EMPTY GROUND · SLIDE ONTO A PHYSICAL NODE", w - inset - 10, h - inset + 3);
  } else if (scene.bestEcho) {
    ctx.fillStyle = "#6a2f4f";
    ctx.fillText(compact ? "ECHO LOOP · L4∩L4" : "ECHO LOOP · 1 SHALLOW ROOT (NO TRIANGULATION)", w - inset - 10, h - inset + 3);
  } else if (scene.bestIndependentVenn) {
    ctx.fillStyle = "#7a5512";
    ctx.fillText(compact ? "BLIND SPOT EXPOSED" : "CONTRAST OVERLAP · BLIND SPOT EXPOSED", w - inset - 10, h - inset + 3);
  } else {
    ctx.fillStyle = "rgba(16, 37, 65, 0.58)";
    ctx.fillText(compact ? "SEPARATE · DRAG TO OVERLAP" : "SEPARATE SHELLS · DRAG TO OVERLAP", w - inset - 10, h - inset + 3);
  }
  ctx.restore();
}

// ── LABEL COLLISION & PLACEMENT HELPERS ────────────────────────────────────
function rectsOverlap(a, b, pad = 4) {
  return !(
    a.x + a.w + pad <= b.x ||
    b.x + b.w + pad <= a.x ||
    a.y + a.h + pad <= b.y ||
    b.y + b.h + pad <= a.y
  );
}

function wrapLines(ctx, text, maxWidth, maxLines = 4) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width <= maxWidth || !line) {
      line = test;
    } else {
      lines.push(line);
      line = word;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (line) {
    lines.push(line);
  }
  // If we hit maxLines before exhausting words, truncate last line cleanly
  const usedWords = lines.join(" ").split(/\s+/).length;
  if (usedWords < words.length && lines.length) {
    let last = lines[lines.length - 1];
    while (last.length > 6 && ctx.measureText(`${last}…`).width > maxWidth) {
      last = last.slice(0, -1).trimEnd();
    }
    lines[lines.length - 1] = `${last}…`;
  }
  return lines;
}

function pointInsideCircle(x, y, cx, cy, r) {
  return hypot(x - cx, y - cy) <= r;
}

function rectInsideCircle(rect, cx, cy, r, inset = 6) {
  const rr = Math.max(0, r - inset);
  return (
    pointInsideCircle(rect.x, rect.y, cx, cy, rr) &&
    pointInsideCircle(rect.x + rect.w, rect.y, cx, cy, rr) &&
    pointInsideCircle(rect.x, rect.y + rect.h, cx, cy, rr) &&
    pointInsideCircle(rect.x + rect.w, rect.y + rect.h, cx, cy, rr)
  );
}

function drawRoundedPill(ctx, x, y, w, h, radius) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, radius);
}

// ── SINGLE SHELL INTERIOR (CLIPPED TO CIRCLE) ──────────────────────────────
// Flat archival filter tint: solid core with a short rim falloff (no glowing orb hotspot)
function flatTintGradient(ctx, ...args) {
  const g = ctx.createRadialGradient(...args);
  const orig = g.addColorStop.bind(g);
  let first = true;
  g.addColorStop = (o, c) => {
    if (first) { orig(0, c); orig(0.6, c); first = false; }
    orig(0.6 + 0.4 * o, c);
  };
  return g;
}

function compactNodeLabel(label, max = 24) {
  const head = String(label || "").split(":")[0].trim();
  if (head.length <= max) return head;
  const words = head.split(/\s+/);
  let out = "";
  for (const wd of words) {
    if ((out + " " + wd).trim().length > max) break;
    out = (out + " " + wd).trim();
  }
  out = out || head.slice(0, max).trim();
  // Never leave an unclosed parenthesis or trailing conjunction/preposition
  if (out.includes("(") && !out.includes(")")) {
    out = out.replace(/\s*\([^)]*$/, "").trim();
  }
  out = out.replace(/\s+(?:vs\.?|&|and|or|of|in|on|at|to|for|with|[-–—/])$/i, "").trim();
  return out || head.slice(0, max).trim();
}

function wrapWordsNoEllipsis(ctx, text, maxWidth) {
  const words = String(text).trim().split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width <= maxWidth || !line) {
      line = test;
    } else {
      lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawFeedHeadlineScrim(ctx, sh, scene) {
  const r = state.radius;
  const { narrow, compact } = stageMetrics();
  const stampText = scene.caseData.headlineCompressed.toUpperCase();

  // Place the dark ink scrim in the clear vertical half opposite any feed-visible node inside this lens
  const visibleFeedNode = scene.nodeStates.find(
    (ns) => ns.node.spectrum.includes("feed") && hypot(ns.pos.x - sh.x, ns.pos.y - sh.y) < r - 4
  );
  const placeTop = visibleFeedNode ? visibleFeedNode.pos.y > sh.y + 4 : false;
  const dy = (placeTop ? -1 : 1) * (narrow ? r * 0.34 : r * 0.42);
  const centerY = sh.y + dy;

  // Compute exact circle chord width at this band so scrim & headline never clip or truncate
  const halfChord = Math.sqrt(Math.max(100, r * r - dy * dy));
  const maxBoxW = Math.max(66, halfChord * 2 - (narrow ? 12 : 24));
  const padX = narrow ? 6 : 10;
  const padY = narrow ? 4 : 6;
  const maxTextW = Math.max(54, maxBoxW - padX * 2);

  let fontSize = narrow ? 8.5 : compact ? 10 : 12.5;
  const minFont = narrow ? 6.6 : 8.5;
  let lines = [stampText];

  ctx.save();
  for (let fs = fontSize; fs >= minFont; fs -= 0.5) {
    ctx.font = `600 ${fs}px "DM Sans", -apple-system, BlinkMacSystemFont, sans-serif`;
    const candidate = wrapWordsNoEllipsis(ctx, stampText, maxTextW);
    const widest = Math.max(...candidate.map((ln) => ctx.measureText(ln).width));
    if (candidate.length <= (narrow ? 3 : 2) && widest <= maxTextW + 1) {
      fontSize = fs;
      lines = candidate;
      break;
    }
    fontSize = fs;
    lines = candidate;
  }

  ctx.font = `600 ${fontSize}px "DM Sans", -apple-system, BlinkMacSystemFont, sans-serif`;
  const lineH = fontSize * 1.24;
  const textW = Math.max(...lines.map((ln) => ctx.measureText(ln).width));
  const boxW = Math.min(maxBoxW, Math.ceil(textW) + padX * 2);
  const boxH = Math.ceil(lines.length * lineH) + padY * 2;
  const boxX = sh.x - boxW * 0.5;
  const boxY = centerY - boxH * 0.5;

  // High-contrast Prussian navy ink scrim behind surface headline (zero beige-on-orange glare!)
  drawRoundedPill(ctx, boxX, boxY, boxW, boxH, 2);
  ctx.fillStyle = "rgba(16, 37, 65, 0.92)";
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 220, 184, 0.62)";
  ctx.lineWidth = 0.9;
  ctx.stroke();

  ctx.fillStyle = "#fff9ef";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const startY = boxY + padY + lineH * 0.5;
  lines.forEach((ln, idx) => {
    ctx.fillText(ln, sh.x, startY + idx * lineH);
  });
  scene.feedScrimRect = { x: boxX - 4, y: boxY - 4, w: boxW + 8, h: boxH + 8 };
  ctx.restore();
}

function drawShellInterior(ctx, sh, scene, t) {
  const r = state.radius;
  const { nodeStates } = scene;
  const { narrow, compact } = stageMetrics();
  const pulse = state.reducedMotion ? 0 : Math.sin(t * 2.4);

  ctx.save();
  ctx.beginPath();
  ctx.arc(sh.x, sh.y, r, 0, Math.PI * 2);
  ctx.clip();

  // 1. Spectral optical field fill
  if (sh.id === "feed") {
    // Outrage blinding orange glare
    const grad = flatTintGradient(ctx, sh.x - r * 0.15, sh.y - r * 0.15, r * 0.08, sh.x, sh.y, r);
    grad.addColorStop(0, "rgba(255, 168, 92, 0.94)");
    grad.addColorStop(0.52, "rgba(232, 92, 40, 0.92)");
    grad.addColorStop(1, "rgba(182, 46, 18, 0.94)");
    ctx.fillStyle = grad;
    ctx.fillRect(sh.x - r, sh.y - r, r * 2, r * 2);

    // Engagement-ranker scanlines
    ctx.strokeStyle = "rgba(255, 224, 184, 0.12)";
    ctx.lineWidth = 1;
    for (let sy = sh.y - r; sy <= sh.y + r; sy += 6) {
      ctx.beginPath();
      ctx.moveTo(sh.x - r, sy);
      ctx.lineTo(sh.x + r, sy);
      ctx.stroke();
    }
  } else if (sh.id === "ai") {
    // Smooth lavender-violet frosted synthetic consensus
    const grad = flatTintGradient(ctx, sh.x, sh.y, r * 0.08, sh.x, sh.y, r);
    grad.addColorStop(0, "rgba(62, 45, 92, 0.92)");
    grad.addColorStop(0.65, "rgba(42, 30, 64, 0.94)");
    grad.addColorStop(1, "rgba(28, 20, 46, 0.96)");
    ctx.fillStyle = grad;
    ctx.fillRect(sh.x - r, sh.y - r, r * 2, r * 2);

    // Smooth horizontal synthetic summary bars
    ctx.fillStyle = "rgba(196, 152, 255, 0.08)";
    for (let by = sh.y - r * 0.65; by < sh.y + r * 0.72; by += 18) {
      ctx.fillRect(sh.x - r * 0.7, by, r * 1.4, 5);
    }
    ctx.font = `500 ${narrow ? 7 : compact ? 8 : 9}px "DM Mono", monospace`;
    ctx.fillStyle = "rgba(234, 214, 255, 0.68)";
    ctx.textAlign = "center";
    ctx.fillText(narrow ? "SMOOTHED AVG" : "ZERO-CLICK SYNTHESIS · SMOOTHED", sh.x, sh.y + r * 0.56);
  } else if (sh.id === "agency") {
    // Deep Prussian blueprint telemetry cyan-blue
    const grad = flatTintGradient(ctx, sh.x, sh.y, r * 0.05, sh.x, sh.y, r);
    grad.addColorStop(0, "rgba(18, 52, 78, 0.94)");
    grad.addColorStop(0.7, "rgba(12, 36, 56, 0.95)");
    grad.addColorStop(1, "rgba(8, 24, 40, 0.97)");
    ctx.fillStyle = grad;
    ctx.fillRect(sh.x - r, sh.y - r, r * 2, r * 2);

    // Subtle cyan telemetry range rings
    ctx.strokeStyle = "rgba(86, 198, 252, 0.16)";
    ctx.lineWidth = 0.85;
    for (const frac of [0.35, 0.65, 0.88]) {
      ctx.beginPath();
      ctx.arc(sh.x, sh.y, r * frac, 0, Math.PI * 2);
      ctx.stroke();
    }
    // Crosshair axes
    ctx.beginPath();
    ctx.moveTo(sh.x - r, sh.y);
    ctx.lineTo(sh.x + r, sh.y);
    ctx.moveTo(sh.x, sh.y - r);
    ctx.lineTo(sh.x, sh.y + r);
    ctx.stroke();
  } else if (sh.id === "local") {
    // Deep thermal-infrared obsidian floor where crimson-amber veins IGNITE
    const grad = flatTintGradient(ctx, sh.x, sh.y, r * 0.08, sh.x, sh.y, r);
    grad.addColorStop(0, "rgba(38, 17, 18, 0.94)");
    grad.addColorStop(0.7, "rgba(24, 12, 14, 0.96)");
    grad.addColorStop(1, "rgba(15, 8, 10, 0.98)");
    ctx.fillStyle = grad;
    ctx.fillRect(sh.x - r, sh.y - r, r * 2, r * 2);
  } else {
    // resident — deep warm embodied umber-gold
    const grad = flatTintGradient(ctx, sh.x, sh.y, r * 0.08, sh.x, sh.y, r);
    grad.addColorStop(0, "rgba(48, 36, 18, 0.93)");
    grad.addColorStop(0.7, "rgba(31, 23, 12, 0.95)");
    grad.addColorStop(1, "rgba(20, 14, 8, 0.97)");
    ctx.fillStyle = grad;
    ctx.fillRect(sh.x - r, sh.y - r, r * 2, r * 2);
  }

  // 2. Render exact underlying physical terrain re-colored for this observer shell
  drawTerrainNetwork(ctx, scene, sh.id, t);

  // 3. Render node optical signatures inside this shell (visible vs filtered-out)
  for (const ns of nodeStates) {
    const d = hypot(ns.pos.x - sh.x, ns.pos.y - sh.y);
    if (d > r + 24) continue;
    const sees = ns.node.spectrum.includes(sh.id);
    const { x, y } = ns.pos;

    if (sees) {
      if (sh.id === "feed") {
        // Blown-up viral flare halo!
        const flareR = (compact ? 22 : 30) + pulse * 3;
        const fg = flatTintGradient(ctx, x, y, 2, x, y, flareR);
        fg.addColorStop(0, "rgba(255, 255, 245, 0.96)");
        fg.addColorStop(0.45, "rgba(255, 206, 98, 0.72)");
        fg.addColorStop(1, "rgba(255, 118, 42, 0)");
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.arc(x, y, flareR, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = "#fff8ee";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x, y, compact ? 11 : 14, 0, Math.PI * 2);
        ctx.stroke();
      } else if (sh.id === "local") {
        // Incandescent thermal core + emerald field-medic crosshair
        ctx.fillStyle = "#fff1c2";
        ctx.beginPath();
        ctx.arc(x, y, 5.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = "#57c492";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(x, y, 12.5, 0, Math.PI * 2);
        ctx.stroke();

        // Precision medic reticle ticks
        ctx.beginPath();
        ctx.moveTo(x - 17, y);
        ctx.lineTo(x - 9, y);
        ctx.moveTo(x + 9, y);
        ctx.lineTo(x + 17, y);
        ctx.moveTo(x, y - 17);
        ctx.lineTo(x, y - 9);
        ctx.moveTo(x, y + 9);
        ctx.lineTo(x, y + 17);
        ctx.stroke();
      } else if (sh.id === "agency") {
        // Cyan telemetry lock target
        ctx.fillStyle = "#e6f8ff";
        ctx.beginPath();
        ctx.arc(x, y, 4.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#5cc9ff";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x - 10, y - 10, 20, 20);
      } else if (sh.id === "resident") {
        // Embodied warm golden core
        ctx.fillStyle = "#fff4cf";
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#f2c968";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(x, y, 12 + pulse * 1.5, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        // ai
        ctx.fillStyle = "#f4e8ff";
        ctx.beginPath();
        ctx.arc(x, y, 4.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#c084fc";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(x, y, 10, 0, Math.PI * 2);
        ctx.stroke();
      }
    } else {
      // Literally filtered out / attenuated in this observer shell!
      ctx.save();
      ctx.strokeStyle =
        sh.id === "feed"
          ? "rgba(255, 214, 178, 0.42)"
          : sh.id === "ai"
            ? "rgba(206, 184, 232, 0.34)"
            : "rgba(150, 180, 200, 0.30)";
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 3]);
      ctx.beginPath();
      ctx.arc(x, y, 10, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      // Subtle crossed-out attenuation slash
      ctx.beginPath();
      ctx.moveTo(x - 6, y - 6);
      ctx.lineTo(x + 6, y + 6);
      ctx.stroke();
      ctx.restore();
    }
  }

  // 4. Crisp dark-ink scrim headline inside Viral Feed ring (drawn over flare so contrast stays high)
  if (sh.id === "feed") {
    drawFeedHeadlineScrim(ctx, sh, scene);
  }

  ctx.restore();
}

// ── VENN OPTICAL RECOMBINATION (EXACT CIRCLE-CIRCLE CLIP) ──────────────────
function traceVennAlmondPath(ctx, pair) {
  const { a, b, d, r } = pair;
  const baseAngle = Math.atan2(b.y - a.y, b.x - a.x);
  const cosVal = clamp(d / (2 * r), -1, 1);
  const halfAngle = Math.acos(cosVal);

  ctx.beginPath();
  ctx.arc(a.x, a.y, r, baseAngle - halfAngle, baseAngle + halfAngle, false);
  ctx.arc(b.x, b.y, r, baseAngle + Math.PI - halfAngle, baseAngle + Math.PI + halfAngle, false);
  ctx.closePath();
}

function drawVennInterior(ctx, pair, scene, t, vennPlaques) {
  const { a, b, r, mx, my, overlapDepth, chordSpan, fullSpectrum, independent } = pair;
  const { caseData, nodeStates } = scene;
  const { compact } = stageMetrics();

  ctx.save();
  // Exact nested circle-circle intersection clip: A ∩ B
  ctx.beginPath();
  ctx.arc(a.x, a.y, r, 0, Math.PI * 2);
  ctx.clip();
  ctx.beginPath();
  ctx.arc(b.x, b.y, r, 0, Math.PI * 2);
  ctx.clip();

  if (pair.mode === "echo") {
    // Algorithmic echo loop: flat washed-out vermilion-violet glare, no depth, no recovered terrain
    ctx.fillStyle = "#cfa3ad";
    ctx.fillRect(mx - r, my - r, r * 2, r * 2);
    ctx.strokeStyle = "rgba(96, 40, 76, 0.34)";
    ctx.lineWidth = 1;
    for (let k = -r * 2; k < r * 2; k += 7) {
      ctx.beginPath();
      ctx.moveTo(mx + k - r, my + r);
      ctx.lineTo(mx + k + r, my - r);
      ctx.stroke();
    }
    const stamp = "ECHO LOOP · 1 SHALLOW ROOT (NO TRIANGULATION)";
    const sets = [[stamp], ["ECHO LOOP", "1 SHALLOW ROOT (NO TRIANGULATION)"], ["ECHO LOOP", "1 SHALLOW ROOT", "(NO TRIANGULATION)"]];
    ctx.font = `600 ${compact ? 6.5 : 8}px "DM Mono", monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const avail = Math.max(40, chordSpan * 0.8);
    const lines = sets.find((ls) => ls.every((ln) => ctx.measureText(ln).width <= avail)) || sets[2];
    const lh = compact ? 9 : 11;
    const bw = Math.max(...lines.map((ln) => ctx.measureText(ln).width)) + 10;
    ctx.fillStyle = "rgba(242, 237, 224, 0.9)";
    ctx.fillRect(mx - bw / 2, my - (lines.length * lh) / 2 - 2, bw, lines.length * lh + 4);
    ctx.fillStyle = "#4a1f3a";
    lines.forEach((ln, i) => ctx.fillText(ln, mx, my + (i - (lines.length - 1) / 2) * lh));
    ctx.restore();
    return;
  }

  if (independent) {
    // Luminous archival ivory-gold full-spectrum recombination!
    const grad = ctx.createRadialGradient(mx, my, 4, mx, my, Math.max(overlapDepth, chordSpan) * 0.62);
    if (fullSpectrum) {
      grad.addColorStop(0, "#fffef8");
      grad.addColorStop(0.55, "#faf1d6");
      grad.addColorStop(0.88, "#f0d797");
      grad.addColorStop(1, "#e2be6c");
    } else {
      // Contrast aperture (e.g. Feed ∩ Field): bright ivory-amber daylight truth breaking through glare
      grad.addColorStop(0, "#fffdf5");
      grad.addColorStop(0.62, "#f7e9c7");
      grad.addColorStop(1, "#e6c382");
    }
    ctx.fillStyle = grad;
    ctx.fillRect(mx - r, my - r, r * 2, r * 2);

    // Subtle full-spectrum optical interference harmonics
    ctx.strokeStyle = "rgba(196, 148, 42, 0.16)";
    ctx.lineWidth = 0.85;
    for (let rad = 24; rad < chordSpan * 0.55; rad += 24) {
      ctx.beginPath();
      ctx.arc(mx, my, rad, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Re-engrave physical terrain in full-spectrum high-contrast clarity
    drawTerrainNetwork(ctx, scene, "venn", t);

    // Draw full-spectrum verified nodes lying inside A ∩ B
    for (const ns of nodeStates) {
      const inA = pointInsideCircle(ns.pos.x, ns.pos.y, a.x, a.y, r - 2);
      const inB = pointInsideCircle(ns.pos.x, ns.pos.y, b.x, b.y, r - 2);
      if (!inA || !inB) continue;
      const seesUnion = ns.node.spectrum.includes(a.id) || ns.node.spectrum.includes(b.id);
      if (!seesUnion) continue;

      const { x, y } = ns.pos;
      // Dual-band gold verified diamond reticle
      ctx.save();
      ctx.fillStyle = "#102541";
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "#b87f16";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, y - 13);
      ctx.lineTo(x + 13, y);
      ctx.lineTo(x, y + 13);
      ctx.lineTo(x - 13, y);
      ctx.closePath();
      ctx.stroke();

      // Inner shell color dots
      ctx.fillStyle = SHELL_STYLES[a.id].railColor || SHELL_STYLES[a.id].rim;
      ctx.beginPath();
      ctx.arc(x - 16, y, 2.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = SHELL_STYLES[b.id].railColor || SHELL_STYLES[b.id].rim;
      ctx.beginPath();
      ctx.arc(x + 16, y, 2.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Queue consensus quote plaque if Venn intersection has comfortable optical area
    if (fullSpectrum && pair.groundedNodes && pair.groundedNodes.length > 0 && overlapDepth >= (compact ? 54 : 112) && chordSpan >= (compact ? 84 : 158)) {
      vennPlaques.push(pair);
    }
  }

  ctx.restore();

  // Stroke luminous prismatic almond rim on top of the Venn boundary
  if (independent) {
    ctx.save();
    traceVennAlmondPath(ctx, pair);
    ctx.strokeStyle = fullSpectrum ? "rgba(255, 250, 224, 0.92)" : "rgba(255, 240, 198, 0.78)";
    ctx.lineWidth = fullSpectrum ? 2.4 : 1.7;
    ctx.stroke();

    ctx.strokeStyle = fullSpectrum ? "rgba(180, 126, 22, 0.72)" : "rgba(176, 112, 24, 0.52)";
    ctx.lineWidth = 0.9;
    ctx.stroke();
    ctx.restore();
  }
}

function drawVennConsensusPlaque(ctx, pair, scene, placedRects) {
  const { a, b, r, mx, my, overlapDepth, chordSpan } = pair;
  const { caseData, nodeStates } = scene;
  const { compact } = stageMetrics();

  // Gather nodes inside this Venn so the consensus card never collides with any node pin
  const innerNodes = nodeStates.filter(
    (ns) =>
      pointInsideCircle(ns.pos.x, ns.pos.y, a.x, a.y, r - 4) &&
      pointInsideCircle(ns.pos.x, ns.pos.y, b.x, b.y, r - 4)
  );

  // Determine plaque width that fits cleanly inside the almond intersection
  const sA = SHELL_STYLES[a.id].short.split(" ")[0].toUpperCase();
  const sB = SHELL_STYLES[b.id].short.split(" ")[0].toUpperCase();

  if (compact) {
    // Compact mobile full-spectrum badge measured strictly to fit text without clipping
    const topLabel = `VENN · ${sA} ∩ ${sB}`;
    const botLabel = "What holds locked ↓";
    ctx.save();
    ctx.font = `600 7.5px "DM Mono", monospace`;
    const w1 = ctx.measureText(topLabel).width;
    ctx.font = `600 8.5px "Newsreader", Georgia, serif`;
    const w2 = ctx.measureText(botLabel).width;
    const pillW = Math.ceil(Math.max(w1, w2)) + 16;
    const pillH = 31;

    const candidateYs = [my + 20, my - 24, my + 38, my - 38, my];
    let chosen = null;
    let bestPen = Infinity;
    for (const cy of candidateYs) {
      const rect = {
        x: clamp(mx - pillW * 0.5, 10, state.width - pillW - 10),
        y: clamp(cy - pillH * 0.5, 28, state.height - pillH - 28),
        w: pillW,
        h: pillH
      };
      let pen = Math.abs(cy - my) * 0.3;
      for (const ns of innerNodes) {
        if (ns.pos.x > rect.x - 14 && ns.pos.x < rect.x + rect.w + 14 && ns.pos.y > rect.y - 14 && ns.pos.y < rect.y + rect.h + 14) {
          pen += 400;
        }
      }
      for (const pr of placedRects) {
        if (rectsOverlap(rect, pr, 4)) pen += 600;
      }
      if (pen < bestPen) {
        bestPen = pen;
        chosen = rect;
      }
    }

    drawRoundedPill(ctx, chosen.x, chosen.y, chosen.w, chosen.h, 3);
    ctx.fillStyle = "rgba(255, 253, 245, 0.96)";
    ctx.fill();
    ctx.strokeStyle = "rgba(176, 124, 24, 0.78)";
    ctx.lineWidth = 1.1;
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `600 7.5px "DM Mono", monospace`;
    ctx.fillStyle = "#82580e";
    ctx.fillText(topLabel, chosen.x + chosen.w * 0.5, chosen.y + 10);
    ctx.font = `600 8.5px "Newsreader", Georgia, serif`;
    ctx.fillStyle = "#1a1610";
    ctx.fillText(botLabel, chosen.x + chosen.w * 0.5, chosen.y + 22);
    ctx.restore();
    placedRects.push(chosen);
    return;
  }

  // Desktop full-spectrum consensus quote plaque showing full "What holds" without premature truncation
  const maxBoxW = clamp(Math.min(overlapDepth * 1.02, 232), 166, 232);
  ctx.save();
  ctx.font = `500 11px "Newsreader", Georgia, serif`;
  const lines = wrapLines(ctx, caseData.whatHolds, maxBoxW - 20, 6);
  const lineH = 13.8;
  const headerH = 15;
  const padV = 8;
  const boxH = padV * 2 + headerH + lines.length * lineH;

  // Test vertical offsets inside the almond to avoid overlapping any node pin inside the Venn
  const offsets = [28, 42, -32, 0, 58, -52];
  let bestRect = null;
  let bestScore = -Infinity;

  for (const dy of offsets) {
    const rect = {
      x: mx - maxBoxW * 0.5,
      y: my + dy - boxH * 0.5,
      w: maxBoxW,
      h: boxH
    };
    const inBoth = rectInsideCircle(rect, a.x, a.y, r, 3) && rectInsideCircle(rect, b.x, b.y, r, 3);
    if (!inBoth && chordSpan < boxH + 26) continue;

    let score = inBoth ? 140 : 40;
    score -= Math.abs(dy) * 0.35;
    for (const ns of innerNodes) {
      const distY = Math.abs(ns.pos.y - (rect.y + rect.h * 0.5));
      const distX = Math.abs(ns.pos.x - (rect.x + rect.w * 0.5));
      if (distX < rect.w * 0.5 + 20 && distY < rect.h * 0.5 + 22) {
        score -= 260;
      }
    }
    for (const pr of placedRects) {
      if (rectsOverlap(rect, pr, 6)) score -= 300;
    }
    if (score > bestScore) {
      bestScore = score;
      bestRect = rect;
    }
  }

  if (!bestRect || bestScore < -100) {
    const sealText = `FULL SPECTRUM · ${sA} ∩ ${sB}`;
    ctx.font = `500 8.5px "DM Mono", monospace`;
    const sealW = Math.ceil(ctx.measureText(sealText).width) + 18;
    const sealH = 26;
    const rect = { x: mx - sealW * 0.5, y: my + Math.min(48, chordSpan * 0.24) - sealH * 0.5, w: sealW, h: sealH };
    drawRoundedPill(ctx, rect.x, rect.y, rect.w, rect.h, 3);
    ctx.fillStyle = "rgba(255, 252, 242, 0.95)";
    ctx.fill();
    ctx.strokeStyle = "rgba(176, 124, 24, 0.75)";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = "#7a520d";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(sealText, mx, rect.y + sealH * 0.5);
    ctx.restore();
    placedRects.push(rect);
    return;
  }

  // Draw crisp editorial archival plaque inside the luminous Venn intersection
  drawRoundedPill(ctx, bestRect.x, bestRect.y, bestRect.w, bestRect.h, 3);
  ctx.fillStyle = "rgba(255, 253, 246, 0.95)";
  ctx.fill();
  ctx.strokeStyle = "rgba(176, 124, 24, 0.76)";
  ctx.lineWidth = 1.15;
  ctx.stroke();

  // Top warm-gold accent bar
  ctx.fillStyle = "#c48d24";
  ctx.fillRect(bestRect.x + 1, bestRect.y + 1, bestRect.w - 2, 2);

  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.font = `600 8px "DM Mono", monospace`;
  ctx.fillStyle = "#855a0e";
  ctx.fillText(`WHAT HOLDS · ${sA} ∩ ${sB}`, bestRect.x + 10, bestRect.y + 8);

  ctx.font = `500 11px "Newsreader", Georgia, serif`;
  ctx.fillStyle = "#19150e";
  lines.forEach((ln, idx) => {
    ctx.fillText(ln, bestRect.x + 10, bestRect.y + padV + headerH + idx * lineH);
  });

  ctx.restore();
  placedRects.push(bestRect);
}

// ── OPTICAL GLASS RING HARDWARE & DEGREE BEZEL (0°–360°) ───────────────────
function drawLensRingHardware(ctx, sh) {
  const r = state.radius;
  const style = SHELL_STYLES[sh.id];
  const { compact } = stageMetrics();
  const isHovered = state.hoveredShellId === sh.id;
  const isDragging = state.dragging && state.dragging.shellId === sh.id;
  const isSelected = state.selectedShellId === sh.id;

  const bezelW = compact ? 7 : 10.5;
  const outerR = r + bezelW;

  ctx.save();

  // 1. Tactile glass ring cast shadow on rag paper
  ctx.save();
  ctx.beginPath();
  ctx.arc(sh.x, sh.y + 3, outerR + 1, 0, Math.PI * 2);
  ctx.strokeStyle = isDragging ? "rgba(26, 20, 12, 0.24)" : "rgba(26, 20, 12, 0.14)";
  ctx.lineWidth = isDragging ? 8 : 5;
  ctx.stroke();
  ctx.restore();

  // 2. Curved inner glass specular highlight (crystal materiality)
  ctx.save();
  const specGrad = ctx.createLinearGradient(sh.x - r, sh.y - r, sh.x, sh.y);
  specGrad.addColorStop(0, "rgba(255, 255, 255, 0.62)");
  specGrad.addColorStop(0.55, "rgba(255, 255, 255, 0.18)");
  specGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.strokeStyle = specGrad;
  ctx.lineWidth = compact ? 3 : 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(sh.x, sh.y, r - (compact ? 2.8 : 4.5), -Math.PI * 0.86, -Math.PI * 0.34);
  ctx.stroke();

  // Subtle lower-right caustic bounce arc
  ctx.strokeStyle = style.canvasRim || style.rim;
  ctx.globalAlpha = 0.38;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(sh.x, sh.y, r - 3, Math.PI * 0.14, Math.PI * 0.42);
  ctx.stroke();
  ctx.restore();

  // 3. Engraved metallic/archival vernier bezel band
  ctx.beginPath();
  ctx.arc(sh.x, sh.y, r + bezelW * 0.5, 0, Math.PI * 2);
  ctx.strokeStyle = isDragging ? "#f9f4e7" : "rgba(244, 238, 224, 0.94)";
  ctx.lineWidth = bezelW;
  ctx.stroke();

  // Inner chromatic optical edge ring
  ctx.beginPath();
  ctx.arc(sh.x, sh.y, r, 0, Math.PI * 2);
  ctx.strokeStyle = style.canvasRim || style.rim;
  ctx.lineWidth = isDragging || isHovered ? 2.4 : 1.8;
  ctx.stroke();

  // Outer machined Prussian navy ring
  ctx.beginPath();
  ctx.arc(sh.x, sh.y, outerR, 0, Math.PI * 2);
  ctx.strokeStyle = isSelected || isHovered ? "rgba(16, 37, 65, 0.78)" : "rgba(16, 37, 65, 0.42)";
  ctx.lineWidth = isDragging ? 1.5 : 1.05;
  ctx.stroke();

  // 4. Precision 0°–360° engraved optical degree ticks
  for (let deg = 0; deg < 360; deg += 5) {
    const rad = ((deg - 90) * Math.PI) / 180;
    const isMajor = deg % 30 === 0;
    const isMed = deg % 15 === 0;
    const tickLen = isMajor ? bezelW * 0.68 : isMed ? bezelW * 0.46 : bezelW * 0.28;
    const r0 = outerR - tickLen;
    const r1 = outerR - 0.5;
    ctx.beginPath();
    ctx.moveTo(sh.x + Math.cos(rad) * r0, sh.y + Math.sin(rad) * r0);
    ctx.lineTo(sh.x + Math.cos(rad) * r1, sh.y + Math.sin(rad) * r1);
    ctx.strokeStyle = isMajor ? "rgba(16, 37, 65, 0.66)" : "rgba(16, 37, 65, 0.28)";
    ctx.lineWidth = isMajor ? 1.0 : 0.6;
    ctx.stroke();
  }

  // Cardinal optical degree numerals (kept clear of 12 & 6 rim plaques)
  const degreeLabels = [];
  ctx.font = `500 7.5px "DM Mono", monospace`;
  ctx.fillStyle = "rgba(42, 36, 28, 0.66)";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for (const deg of degreeLabels) {
    const displayDeg = deg === 0 ? 30 : deg === 180 ? 210 : deg;
    const rad = ((displayDeg - 90) * Math.PI) / 180;
    const lr = outerR + 11;
    const lx = sh.x + Math.cos(rad) * lr;
    const ly = sh.y + Math.sin(rad) * lr;
    if (lx > 18 && lx < state.width - 18 && ly > 26 && ly < state.height - 26) {
      ctx.fillText(`${deg}°`, lx, ly);
    }
  }

  ctx.restore();
}

function drawLensRimTabs(ctx, sh, scene, placedRects) {
  const r = state.radius;
  const style = SHELL_STYLES[sh.id];
  const shellMeta = SHELL_MAP.get(sh.id);
  const { narrow, compact } = stageMetrics();
  const isDragging = state.dragging && state.dragging.shellId === sh.id;
  const isSelected = state.selectedShellId === sh.id;
  const bezelW = compact ? 7 : 10.5;
  const outerR = r + bezelW;
  const dotColor = style.railColor || style.rim;

  ctx.save();

  // 1. Mounted 12-o'clock optical shell nameplate (drawn AFTER all rings so no bezel cuts it!)
  const titleText = compact
    ? style.compactLabel
    : `${shellMeta.name.toUpperCase()} · ${shellMeta.layer}`;
  ctx.font = `600 ${narrow ? 7.5 : compact ? 7.8 : 9.5}px "DM Mono", monospace`;
  const textW = ctx.measureText(titleText).width;
  const pillW = Math.ceil(textW) + (narrow ? 24 : compact ? 28 : 38);
  const pillH = narrow ? 15 : compact ? 16 : 20;

  let pillX = clamp(sh.x - pillW * 0.5, 8, state.width - pillW - 8);
  let pillY = clamp(sh.y - outerR - pillH * 0.62, 23, state.height - pillH - 23);

  // Nudge horizontally/vertically if another rim pill or sibling rim collides with this nameplate
  const pillCand = [
    [pillX, pillY],
    [pillX, sh.y + outerR - pillH * 0.38],
    [pillX, pillY - pillH - 3],
    [pillX + 26, pillY],
    [pillX - 26, pillY],
    [pillX + 26, sh.y + outerR - pillH * 0.38],
    [pillX - 26, sh.y + outerR - pillH * 0.38]
  ];
  let bestPill = null;
  let bestPillPen = Infinity;
  for (let idx = 0; idx < pillCand.length; idx += 1) {
    const [cx, cy] = pillCand[idx];
    const test = {
      x: clamp(cx, 8, state.width - pillW - 8),
      y: clamp(cy, 23, state.height - pillH - 23),
      w: pillW,
      h: pillH
    };
    let pen = idx * 8;
    for (const pr of placedRects) {
      if (rectsOverlap(test, pr, 3)) pen += 1200;
    }
    // Avoid overlapping sibling lens circles on tight mobile screens
    for (const other of scene.active) {
      if (other.id === sh.id) continue;
      const mx = test.x + test.w * 0.5;
      const my = test.y + test.h * 0.5;
      const d = hypot(mx - other.x, my - other.y);
      if (d < outerR + pillH * 0.55) pen += 380;
    }
    if (pen < bestPillPen) {
      bestPillPen = pen;
      bestPill = test;
    }
  }
  if (bestPill) {
    pillX = bestPill.x;
    pillY = bestPill.y;
  }

  drawRoundedPill(ctx, pillX, pillY, pillW, pillH, 2);
  ctx.fillStyle = isDragging || isSelected ? "#102541" : "#f7f3e8";
  ctx.fill();
  ctx.strokeStyle = isDragging || isSelected ? (style.canvasRim || dotColor) : "rgba(16, 37, 65, 0.58)";
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Colored spectral lens dot
  ctx.fillStyle = isDragging || isSelected ? (style.canvasRim || dotColor) : dotColor;
  ctx.beginPath();
  ctx.arc(pillX + (narrow ? 7.5 : 8.5), pillY + pillH * 0.5, narrow ? 2.5 : compact ? 2.7 : 3.2, 0, Math.PI * 2);
  ctx.fill();

  // Title text
  ctx.fillStyle = isDragging || isSelected ? "#f6f2e7" : "#102541";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(titleText, pillX + (narrow ? 13 : 15), pillY + pillH * 0.5 + 0.5);

  // Clean machined knurl grip ticks on desktop/tablet
  if (!narrow) {
    const knurlX = pillX + pillW - 10;
    ctx.strokeStyle = isDragging || isSelected ? "rgba(246,242,231,0.48)" : "rgba(16,37,65,0.34)";
    ctx.lineWidth = 0.85;
    for (let ki = 0; ki < 3; ki += 1) {
      ctx.beginPath();
      ctx.moveTo(knurlX + ki * 2.4, pillY + 4.5);
      ctx.lineTo(knurlX + ki * 2.4, pillY + pillH - 4.5);
      ctx.stroke();
    }
  }
  placedRects.push({ x: pillX, y: pillY, w: pillW, h: pillH });

  // 2. Mounted 6-o'clock qualitative layer band stamp (no invented % distortion; suppressed on narrow mobile to prevent rim collision)
  if (!narrow) {
    const footText = compact ? style.compactBand : style.band;
    ctx.font = `500 ${compact ? 7 : 8.5}px "DM Mono", monospace`;
    const fw = Math.ceil(ctx.measureText(footText).width) + 12;
    const fh = compact ? 14 : 17;
    let fx = clamp(sh.x - fw * 0.5, 8, state.width - fw - 8);
    let fy = clamp(sh.y + outerR - fh * 0.48, 25, state.height - fh - 25);

    const footCand = [
      [fx, fy],
      [fx, sh.y - outerR - fh * 0.52],
      [fx, fy + fh + 3],
      [fx - 34, fy],
      [fx + 34, fy]
    ];
    let footPlaced = false;
    for (const [cx, cy] of footCand) {
      const test = {
        x: clamp(cx, 8, state.width - fw - 8),
        y: clamp(cy, 25, state.height - fh - 25),
        w: fw,
        h: fh
      };
      if (!placedRects.some((pr) => rectsOverlap(test, pr, 4))) {
        fx = test.x;
        fy = test.y;
        footPlaced = true;
        break;
      }
    }

    if (footPlaced) {
      drawRoundedPill(ctx, fx, fy, fw, fh, 2);
      ctx.fillStyle = "rgba(244, 238, 224, 0.96)";
      ctx.fill();
      ctx.strokeStyle = "rgba(16, 37, 65, 0.40)";
      ctx.lineWidth = 0.85;
      ctx.stroke();

      ctx.fillStyle = sh.id === "feed" ? "#a62b0e" : sh.id === "local" ? "#1b6f50" : "#102541";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(footText, fx + fw * 0.5, fy + fh * 0.5 + 0.5);
      placedRects.push({ x: fx, y: fy, w: fw, h: fh });
    }
  }

  ctx.restore();
}

// ── NON-OVERLAPPING NODE CALLOUT ENGINE ────────────────────────────────────
function drawNarrowNumberedPins(ctx, scene) {
  for (let i = 0; i < scene.nodeStates.length; i += 1) {
    const ns = scene.nodeStates[i];
    const { x, y } = ns.pos;
    const num = String(i + 1);
    const isVenn = ns.vennVerified;
    const isVisible = ns.visible;
    const isErased = !isVisible && ns.erasedBy.length > 0;
    const primaryShell = isVisible
      ? ns.seeing[ns.seeing.length - 1]
      : isErased
        ? ns.erasedBy[ns.erasedBy.length - 1]
        : null;
    const style = primaryShell ? SHELL_STYLES[primaryShell.id] : null;

    ctx.save();
    if (isVenn) {
      ctx.fillStyle = "#102541";
      ctx.beginPath();
      ctx.arc(x, y, 9.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#c48d24";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = "#fffdf5";
    } else if (isVisible && style) {
      ctx.fillStyle = style.railColor || style.rim;
      ctx.beginPath();
      ctx.arc(x, y, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#fffdf7";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = "#fffdf7";
    } else if (isErased) {
      ctx.fillStyle = "rgba(24, 18, 16, 0.82)";
      ctx.beginPath();
      ctx.arc(x, y, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.setLineDash([2.5, 2]);
      ctx.strokeStyle = "rgba(255, 196, 156, 0.82)";
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#ffd9bf";
    } else {
      ctx.fillStyle = "rgba(246, 242, 231, 0.92)";
      ctx.beginPath();
      ctx.arc(x, y, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(16, 37, 65, 0.44)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = "#405064";
    }

    ctx.font = `600 8.5px "DM Mono", monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(num, x, y + 0.5);
    ctx.restore();
  }
}

function drawNodeCallouts(ctx, scene, placedRects) {
  const { w, h, narrow, compact } = stageMetrics();
  // On narrow mobile viewports (width <= 540), suppress overlapping floating node callout boxes
  // and draw crisp numbered/colored physical pins inside the lenses; full visible/hidden readout sits in #vr-nodes below.
  if (narrow) {
    drawNarrowNumberedPins(ctx, scene);
    return;
  }

  const margin = 10;

  // Prioritize Venn-verified nodes, then visible nodes, then actively-erased blind-spot nodes
  const prioritized = [...scene.nodeStates].sort((a, b) => {
    const rank = (ns) => (ns.vennVerified ? 3 : ns.visible ? 2 : ns.erasedBy.length ? 1 : 0);
    return rank(b) - rank(a);
  });

  for (const ns of prioritized) {
    if (!ns.visible && ns.erasedBy.length === 0) continue;

    const { x, y } = ns.pos;
    const isVenn = ns.vennVerified;
    const isVisible = ns.visible;
    const primaryShell = isVisible ? ns.seeing[ns.seeing.length - 1] : ns.erasedBy[ns.erasedBy.length - 1];
    const style = SHELL_STYLES[primaryShell.id];

    const mainText = isVisible
      ? (compact && ns.node.label.length > 26 ? compactNodeLabel(ns.node.label) : ns.node.label).toUpperCase()
      : `FILTERED OUT · ${ns.node.label.split(":")[0].toUpperCase()}`;

    const subText = isVenn
      ? compact ? "VENN RECOMBINED" : "VERIFIED IN VENN RECOMBINATION"
      : isVisible
        ? primaryShell.id === "local"
          ? ns.node.thermal >= 0.85
            ? "L1 FIELD THERMAL · ACUTE"
            : "L1 FIELD THERMAL · DIRECT"
          : primaryShell.id === "agency"
            ? "L3 MACRO TELEMETRY LOCK"
            : primaryShell.id === "feed"
              ? "L4 OUTRAGE BAND · AMPLIFIED"
              : `${style.band}`
        : `BLIND SPOT IN ${style.short.toUpperCase()}`;

    ctx.save();
    ctx.font = `600 ${compact ? 7.8 : 10}px "DM Mono", monospace`;
    const mainW = ctx.measureText(mainText).width;
    ctx.font = `500 ${compact ? 6.8 : 8}px "DM Mono", monospace`;
    const subW = ctx.measureText(subText).width;

    const padX = compact ? 6 : 9;
    const boxW = Math.min(w - margin * 2, Math.ceil(Math.max(mainW, subW)) + padX * 2 + 8);
    const boxH = compact ? 25 : 31;

    // Candidate non-overlapping anchors around the node pin (20-slot search guarantees zero overlap!)
    const candidates = [
      { bx: x - boxW * 0.5, by: y - boxH - 18 },
      { bx: x - boxW * 0.5, by: y + 18 },
      { bx: x + 18, by: y - boxH * 0.5 },
      { bx: x - boxW - 18, by: y - boxH * 0.5 },
      { bx: x + 14, by: y - boxH - 14 },
      { bx: x - boxW - 14, by: y - boxH - 14 },
      { bx: x + 14, by: y + 14 },
      { bx: x - boxW - 14, by: y + 14 },
      { bx: x - boxW * 0.5, by: y - boxH - 42 },
      { bx: x - boxW * 0.5, by: y + 42 },
      { bx: x + 28, by: y - boxH - 28 },
      { bx: x - boxW - 28, by: y - boxH - 28 },
      { bx: x + 28, by: y + 28 },
      { bx: x - boxW - 28, by: y + 28 },
      { bx: w - boxW - margin, by: y - boxH - 10 },
      { bx: w - boxW - margin, by: y + 10 },
      { bx: margin, by: y - boxH - 18 },
      { bx: margin, by: y + 22 },
      { bx: w - boxW - margin, by: 28 },
      { bx: margin, by: h - boxH - 28 }
    ];

    let chosen = null;
    let bestPenalty = Infinity;

    for (const c of candidates) {
      const rect = {
        x: clamp(c.bx, margin, w - boxW - margin),
        y: clamp(c.by, 26, h - boxH - 26),
        w: boxW,
        h: boxH
      };
      let penalty = 0;
      penalty += hypot(rect.x - c.bx, rect.y - c.by) * 0.35;
      penalty += hypot(rect.x + rect.w * 0.5 - x, rect.y + rect.h * 0.5 - y) * 0.14;
      if (x >= rect.x - 6 && x <= rect.x + rect.w + 6 && y >= rect.y - 6 && y <= rect.y + rect.h + 6) {
        penalty += 600;
      }
      for (const pr of placedRects) {
        if (rectsOverlap(rect, pr, 6)) penalty += 2000;
      }
      for (const other of scene.nodeStates) {
        if (other === ns) continue;
        if (
          other.pos.x >= rect.x - 8 &&
          other.pos.x <= rect.x + rect.w + 8 &&
          other.pos.y >= rect.y - 8 &&
          other.pos.y <= rect.y + rect.h + 8
        ) {
          penalty += 320;
        }
      }
      if (penalty < bestPenalty) {
        bestPenalty = penalty;
        chosen = rect;
      }
    }

    if (!chosen) {
      ctx.restore();
      continue;
    }
    placedRects.push(chosen);

    // Delicate 1px optical leader line from pin to callout box
    const anchorX = clamp(x, chosen.x + 8, chosen.x + chosen.w - 8);
    const anchorY = y < chosen.y ? chosen.y : y > chosen.y + chosen.h ? chosen.y + chosen.h : clamp(y, chosen.y + 6, chosen.y + chosen.h - 6);
    ctx.strokeStyle = isVenn
      ? "rgba(176, 124, 24, 0.85)"
      : isVisible
        ? style.canvasRim || style.rim
        : "rgba(255, 210, 178, 0.55)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(anchorX, anchorY);
    ctx.stroke();

    // Callout pill surface
    drawRoundedPill(ctx, chosen.x, chosen.y, chosen.w, chosen.h, 2.5);
    if (isVenn) {
      ctx.fillStyle = "rgba(255, 252, 242, 0.96)";
      ctx.strokeStyle = "#b57e16";
    } else if (isVisible) {
      ctx.fillStyle =
        primaryShell.id === "feed"
          ? "rgba(16, 37, 65, 0.94)"
          : primaryShell.id === "agency"
            ? "rgba(10, 32, 50, 0.94)"
            : primaryShell.id === "local"
              ? "rgba(16, 36, 28, 0.94)"
              : primaryShell.id === "resident"
                ? "rgba(34, 24, 10, 0.94)"
                : "rgba(36, 24, 56, 0.94)";
      ctx.strokeStyle = style.canvasRim || style.rim;
    } else {
      // Filtered-out ghost badge
      ctx.fillStyle = "rgba(26, 22, 20, 0.78)";
      ctx.strokeStyle = "rgba(255, 186, 138, 0.55)";
    }
    ctx.lineWidth = isVenn ? 1.25 : 1;
    ctx.fill();
    ctx.stroke();

    // Left spectral strip
    ctx.fillStyle = isVenn ? "#c98f1e" : isVisible ? (style.canvasRim || style.rim) : "rgba(255,186,138,0.55)";
    ctx.fillRect(chosen.x + 1, chosen.y + 1, 3, chosen.h - 2);

    // Label typography
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.font = `600 ${compact ? 7.8 : 10}px "DM Mono", monospace`;
    ctx.fillStyle = isVenn ? "#102541" : isVisible ? "#fff9f0" : "rgba(255, 220, 194, 0.88)";
    ctx.fillText(mainText, chosen.x + padX + 2, chosen.y + (compact ? 3.5 : 5));

    ctx.font = `500 ${compact ? 6.8 : 8}px "DM Mono", monospace`;
    ctx.fillStyle = isVenn
      ? "#8a5e10"
      : isVisible
        ? primaryShell.id === "local"
          ? "#8be0ba"
          : primaryShell.id === "agency"
            ? "#8fd8ff"
            : primaryShell.id === "feed"
              ? "#ffbe8f"
              : "rgba(255, 236, 206, 0.84)"
        : "rgba(255, 194, 152, 0.78)";
    ctx.fillText(subText, chosen.x + padX + 2, chosen.y + (compact ? 14 : 18));

    ctx.restore();
  }
}

// ── MAIN RENDER PIPELINE ───────────────────────────────────────────────────
function renderFrame() {
  const canvas = dom.canvas;
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.save();
  ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);

  const scene = evaluateScene();
  const t = state.time;

  // 1. Archival rag paper base engraving
  drawBasePlate(ctx, scene, t);

  // 2. Active optical glass shell interiors (clipped strictly via ctx.clip)
  for (const sh of scene.active) {
    drawShellInterior(ctx, sh, scene, t);
  }

  // 3. Exact circle-circle Venn optical recombination lenses (nested ctx.clip)
  const vennPlaques = [];
  for (const pair of scene.vennPairs) {
    drawVennInterior(ctx, pair, scene, t, vennPlaques);
  }

  // Track placed rects to guarantee ZERO overlapping text
  const placedRects = [
    // Reserve top & bottom plate caption margins
    { x: 0, y: 0, w: state.width, h: 24 },
    { x: 0, y: state.height - 24, w: state.width, h: 24 }
  ];
  if (scene.feedScrimRect) {
    placedRects.push(scene.feedScrimRect);
  }

  // 4. Precision optical glass rings, 0°–360° degree ticks, specular highlights (ALL rings first!)
  for (const sh of scene.active) {
    drawLensRingHardware(ctx, sh);
  }

  // 5. Mounted 12-o'clock & 6-o'clock rim tabs drawn ON TOP of all rings with collision awareness
  for (const sh of scene.active) {
    drawLensRimTabs(ctx, sh, scene, placedRects);
  }

  // 6. Consensus quote plaque inside the clearest wide full-spectrum Venn lens
  if (vennPlaques.length) {
    // What-holds synthesis now lives in the docked #venn-readout strip (no floating plaque over bezels)
  }

  // 7. Non-overlapping node callouts
  drawNodeCallouts(ctx, scene, placedRects);

  ctx.restore();

  // Sync live broadsheet strip below (throttled via semantic signature)
  updateBroadsheet(scene);
}

// ── BROADSHEET READOUT & SYNTHESIS DOM ─────────────────────────────────────
function updateBroadsheet(scene) {
  const { caseData, active, nodeStates, bestFullVenn, bestIndependentVenn } = scene;
  const visibleNodes = nodeStates.filter((ns) => ns.visible);
  const blindNodes = nodeStates.filter((ns) => !ns.visible);

  // Focused shell for detailed headline/excerpt quote
  const focusedId =
    state.shells[state.selectedShellId]?.active
      ? state.selectedShellId
      : active[active.length - 1]?.id || "local";

  updateVennReadout(scene);
  const sig = [
    caseData.id,
    focusedId,
    active.map((s) => s.id).join(","),
    visibleNodes.map((n) => `${n.node.id}:${n.vennVerified ? "V" : n.seeing.map((s) => s.id).join("+")}`).join("|"),
    blindNodes.map((n) => `${n.node.id}:${n.erasedBy.map((s) => s.id).join("+")}`).join("|"),
    bestFullVenn
      ? `${bestFullVenn.a.id}&${bestFullVenn.b.id}`
      : scene.bestEmptyVenn
        ? "empty-overlap"
        : scene.bestEcho
          ? "echo"
          : bestIndependentVenn
            ? "contrast"
            : "none"
  ].join(";");

  if (sig === state.lastDomSig) return;
  state.lastDomSig = sig;

  renderWitnesses(caseData, active);
  renderDockedNodes(scene);

  // Visible count & list
  dom.visibleCount.textContent = `${visibleNodes.length} / ${nodeStates.length} physical nodes`;
  if (visibleNodes.length === 0) {
    dom.visibleList.innerHTML = `<li class="node-readout-item"><span class="node-name">No physical nodes currently inside a compatible optical shell.</span></li>`;
  } else {
    dom.visibleList.innerHTML = visibleNodes
      .map((ns) => {
        const badges = ns.seeing
          .map((sh) => {
            const st = SHELL_STYLES[sh.id];
            return `<span class="spec-badge"><span class="spec-dot" style="--dot-color:${st.railColor || st.rim}"></span>${escapeHtml(st.short)}</span>`;
          })
          .join("");
        const vennTag = ns.vennVerified
          ? `<span class="spec-badge is-gold">Venn Recombined</span>`
          : "";
        return `<li class="node-readout-item${ns.vennVerified ? " is-venn" : ""}">
          <span class="node-name">${escapeHtml(ns.node.label)}</span>
          <span class="node-tags">${vennTag}${badges}</span>
        </li>`;
      })
      .join("");
  }

  // Focused shell live voice & visible facts (qualitative band tag, zero invented % distortion)
  const focusedMeta = SHELL_MAP.get(focusedId);
  const focusedCase = caseData.shells[focusedId];
  const focusedStyle = SHELL_STYLES[focusedId];
  if (focusedMeta && focusedCase) {
    const clean = stripOuterQuotes(focusedCase.excerpt);
    const facts = (focusedCase.visibleFacts || [])
      .map((f) => `<span class="fact-chip">${escapeHtml(f)}</span>`)
      .join("");
    const prov = SHELL_PROVENANCE_LABELS[focusedId] || `${focusedMeta.name} synthesis`;
    dom.focusedShellBox.innerHTML = `
      <p class="shell-facts-label">Focused Shell · ${escapeHtml(focusedMeta.name)} (${escapeHtml(focusedStyle ? focusedStyle.band : focusedMeta.layer)} · ${escapeHtml(prov)})</p>
      <p class="shell-quote-line"><strong>${escapeHtml(focusedCase.headline)}</strong> — ${escapeHtml(clean.main)}${clean.note ? ` ${escapeHtml(clean.note)}` : ""}</p>
      <div class="fact-chips">${facts}</div>
    `;
  }

  // Blind spots count & list
  dom.blindCount.textContent = `${blindNodes.length} / ${nodeStates.length} unseen`;
  if (blindNodes.length === 0) {
    dom.blindList.innerHTML = `<li class="node-readout-item is-venn"><span class="node-name">All 5 physical ground nodes are currently illuminated across your active optical shells.</span></li>`;
  } else {
    dom.blindList.innerHTML = blindNodes
      .map((ns) => {
        const reasonTag = ns.erasedBy.length
          ? ns.erasedBy
              .map((sh) => `<span class="spec-badge is-erased">Filtered out by ${escapeHtml(SHELL_STYLES[sh.id].short)}</span>`)
              .join("")
          : `<span class="spec-badge">Outside active apertures</span>`;
        return `<li class="node-readout-item is-blind">
          <span class="node-name">${escapeHtml(ns.node.label)}</span>
          <span class="node-tags">${reasonTag}</span>
        </li>`;
      })
      .join("");
  }

  // Hidden facts being dropped by active high-distortion shells (or focused shell)
  const highestDistShell =
    [...active].sort((a, b) => (caseData.shells[b.id]?.distortion || 0) - (caseData.shells[a.id]?.distortion || 0))[0] ||
    { id: "feed" };
  const dropMeta = SHELL_MAP.get(highestDistShell.id);
  const dropCase = caseData.shells[highestDistShell.id];
  if (dropMeta && dropCase) {
    const hiddenChips = (dropCase.hiddenFacts || [])
      .map((f) => `<span class="fact-chip is-hidden">${escapeHtml(f)}</span>`)
      .join("");
    dom.blindFactsBox.innerHTML = `
      <p class="shell-facts-label">Dropped by ${escapeHtml(dropMeta.name)} (${escapeHtml(dropMeta.layer)} Blind Spot)</p>
      <p class="shell-quote-line">${escapeHtml(dropMeta.blindSpot)}</p>
      <div class="fact-chips">${hiddenChips}</div>
    `;
  }

  // Highlight "What holds" column when a full-spectrum Venn convergence is active
  if (bestFullVenn) {
    const sA = SHELL_STYLES[bestFullVenn.a.id].short;
    const sB = SHELL_STYLES[bestFullVenn.b.id].short;
    dom.colHolds.classList.add("is-recombined");
    dom.kickerHolds.textContent = `WHAT HOLDS · VENN RECOMBINED (${sA} ∩ ${sB})`;
  } else {
    dom.colHolds.classList.remove("is-recombined");
    dom.kickerHolds.textContent = "WHAT HOLDS";
  }
}

const RECEIPT_DEFS = [
  { label: "UN OCHA", re: /OCHA/i, fallback: "https://www.unocha.org/" },
  { label: "WHO", re: /^(WHO\b|World Health)/i, fallback: "https://www.who.int/" },
  { label: "Lancet", re: /Lancet/i, fallback: "https://www.lancetcountdown.org/" },
  { label: "IEA", re: /\bIEA\b|International Energy/i, fallback: "https://www.iea.org/" },
  { label: "MSF", re: /\bMSF\b|M[ée]decins/i, fallback: "https://www.msf.org/" },
  { label: "Reuters DNR", re: /Reuters/i, fallback: "https://reutersinstitute.politics.ox.ac.uk/digital-news-report" }
];

function collectSources(node, out, depth = 0) {
  if (!node || typeof node !== "object" || depth > 6) return out;
  if (Array.isArray(node)) { node.forEach((n) => collectSources(n, out, depth + 1)); return out; }
  if (typeof node.org === "string" && typeof node.url === "string" && node.url.startsWith("https://")) out.push(node);
  for (const v of Object.values(node)) if (v && typeof v === "object") collectSources(v, out, depth + 1);
  return out;
}

function renderReceipts(c) {
  if (!dom.receipts) return;
  const own = collectSources([ARTICLE_MAP.get(c.articleId), ARTICLE_MAP.get(c.secondaryArticleId)], []);
  const all = collectSources(articles, []);
  const caseText = JSON.stringify(c);
  dom.receipts.innerHTML = RECEIPT_DEFS.map((d) => {
    const hit = own.find((s) => d.re.test(s.org));
    const any = hit || all.find((s) => d.re.test(s.org));
    const cited = Boolean(hit) || d.re.test(caseText);
    const url = any ? any.url : d.fallback;
    return `<a class="receipt-link${cited ? " is-cited" : ""}" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(d.label)} ↗</a>`;
  }).join("");
}

function renderWitnesses(caseData, active) {
  if (!dom.railQuotes) return;
  dom.railQuotes.innerHTML = active
    .map((sh) => {
      const meta = SHELL_MAP.get(sh.id);
      const sc = caseData.shells[sh.id];
      const st = SHELL_STYLES[sh.id];
      if (!meta || !sc) return "";
      const clean = stripOuterQuotes(sc.excerpt);
      const provLabel = SHELL_PROVENANCE_LABELS[sh.id] || "Lens synthesis";
      const accent = st.railColor || st.rim;
      return `<figure class="witness" style="--w-color:${escapeHtml(accent)}"><span class="synth-tag">${escapeHtml(provLabel)}</span><p class="note-body">${escapeHtml(clean.main)}</p>${clean.note ? `<span class="quote-note">${escapeHtml(clean.note)}</span>` : ""}<cite>${escapeHtml(meta.name)} · ${escapeHtml(sc.headline)}</cite></figure>`;
    })
    .join("");
}

function renderDockedNodes(scene) {
  if (!dom.vrNodes) return;
  dom.vrNodes.innerHTML = scene.nodeStates
    .map((ns, idx) => {
      const num = idx + 1;
      const isVenn = ns.vennVerified;
      const isVisible = ns.visible;
      const isErased = !isVisible && ns.erasedBy.length > 0;
      const primaryShell = isVisible
        ? ns.seeing[ns.seeing.length - 1]
        : isErased
          ? ns.erasedBy[ns.erasedBy.length - 1]
          : null;
      const st = primaryShell ? SHELL_STYLES[primaryShell.id] : null;
      const cls = isVenn ? " is-venn" : isErased ? " is-erased" : !isVisible ? " is-blind" : "";
      const pinStyle =
        !isVenn && isVisible && st
          ? ` style="--pin-bg:${escapeHtml(st.railColor || st.rim)};--pin-fg:#fffdf7;--pin-border:${escapeHtml(st.railColor || st.rim)}"`
          : "";
      const tag = isVenn
        ? "VENN"
        : isVisible && st
          ? st.pinTag
          : isErased
            ? "DROPPED"
            : "OUT";
      const shortName = compactNodeLabel(ns.node.label, 20);
      return `<li class="vr-node${cls}"${pinStyle}><span class="vr-node-pin">${num}</span><span class="vr-node-label">${escapeHtml(shortName)}</span><span class="vr-node-tag">${escapeHtml(tag)}</span></li>`;
    })
    .join("");
}

function updateVennReadout(scene) {
  if (!dom.vennReadout) return;
  const { bestFullVenn: f, bestEmptyVenn: empty, bestEcho: e, bestIndependentVenn: ind, nodeStates } = scene;
  const visCount = nodeStates.filter((n) => n.visible).length;
  const totalCount = nodeStates.length;
  let st = "idle", stamp = "", text = "", pair = null;
  if (f) {
    st = "full"; pair = f;
    const locked = f.groundedNodes.map((n) => compactNodeLabel(n.label, 24)).join(" + ");
    stamp = `TRIANGULATED · ${SHELL_STYLES[f.a.id].compactLabel} ∩ ${SHELL_STYLES[f.b.id].compactLabel}`;
    text = `Locked on ${locked} · ${visCount}/${totalCount} physical nodes visible · ${stageMetrics().narrow ? "synthesis below ↓" : "synthesis in rail →"}`;
  } else if (empty) {
    st = "empty-overlap"; pair = empty;
    stamp = `OVERLAP ON EMPTY GROUND · NO NODE LOCKED`;
    text = `Slide ${SHELL_STYLES[empty.a.id].short} ∩ ${SHELL_STYLES[empty.b.id].short} onto a physical node to triangulate.`;
  } else if (e) {
    st = "echo"; pair = e;
    stamp = "ECHO LOOP · L4 ∩ L4 (1 SHALLOW ROOT)";
    text = "Viral Feed & Synthetic AI repeat one another — zero independent confirmation.";
  } else if (ind) {
    st = "contrast"; pair = ind;
    stamp = `CONTRAST APERTURE · ${SHELL_STYLES[ind.a.id].compactLabel} ∩ ${SHELL_STYLES[ind.b.id].compactLabel}`;
    text = `Exposes L4 blind spots (${visCount}/${totalCount} visible); overlap two grounded shells (L0–L3) to triangulate.`;
  } else {
    stamp = "SEPARATE SHELLS · DRAG TO OVERLAP";
    text = `${visCount}/${totalCount} physical nodes visible — drag Agency & Field onto one node or Snap to Triangulate.`;
  }
  const key = st + "|" + stamp + "|" + text;
  if (dom.vennReadout.dataset.key !== key) {
    dom.vennReadout.dataset.key = key;
    dom.vennReadout.dataset.state = st;
    dom.vrStamp.textContent = stamp;
    dom.vrText.textContent = text;
  }
  if (pair) dom.vennReadout.style.setProperty("--caret-x", `${clamp((pair.mx / state.width) * 100, 4, 96).toFixed(1)}%`);
}

function updateCaseStaticDom() {
  const c = activeCase();
  dom.caseDomain.textContent = c.domain;
  dom.caseGap.textContent = c.attentionGap;
  dom.caseTitle.textContent = c.title;
  dom.textHolds.textContent = c.whatHolds;
  dom.textPulls.textContent = c.whereTheyPullApart;
  dom.textOpen.textContent = c.stillOpen;
  renderReceipts(c);
  dom.textLever.textContent = c.lever;

  // Real provenance stats from `articles` & `diversityStats`
  const primary = ARTICLE_MAP.get(c.articleId);
  const secondary = ARTICLE_MAP.get(c.secondaryArticleId);
  if (primary) {
    const stats = diversityStats(primary);
    const secNote = secondary ? ` + “${secondary.title}”` : "";
    dom.provenanceNote.textContent = `Grounded in Synergy Brief (${primary.reviewed}): ${stats.sources} primary sources · ${stats.lenses} lenses · ${stats.quoted} quoted spans${secNote}`;
  } else {
    dom.provenanceNote.textContent = "Grounded in Synergy multi-source briefs";
  }

  // Update tab selection state
  for (const btn of dom.folioTabs.querySelectorAll(".folio-tab")) {
    const selected = btn.dataset.caseId === c.id;
    btn.setAttribute("aria-selected", selected ? "true" : "false");
  }
}

function updateTrayDom() {
  for (const btn of dom.trayShells.querySelectorAll(".tray-toggle")) {
    const id = btn.dataset.shellId;
    const on = Boolean(state.shells[id]?.active);
    btn.setAttribute("aria-pressed", on ? "true" : "false");
  }
}

// ── ANIMATION & TRIANGULATION ──────────────────────────────────────────────
function startGlide(targets, durationMs = 520) {
  if (state.reducedMotion || durationMs <= 0) {
    for (const [id, pos] of Object.entries(targets)) {
      if (!state.shells[id]) continue;
      const cl = clampShellCenter(pos.x, pos.y);
      state.shells[id].x = cl.x;
      state.shells[id].y = cl.y;
      state.shells[id].nx = cl.x / Math.max(1, state.width);
      state.shells[id].ny = cl.y / Math.max(1, state.height);
    }
    state.anim = null;
    renderFrame();
    return;
  }

  const from = {};
  for (const id of Object.keys(targets)) {
    const sh = state.shells[id];
    if (sh) from[id] = { x: sh.x, y: sh.y };
  }
  state.anim = {
    start: performance.now(),
    duration: durationMs,
    from,
    to: targets
  };
  ensureLoop();
}

function snapToTriangulate({ instant = false } = {}) {
  // Ensure Feed, Agency, and Field Responder are on the light table
  state.shells.feed.active = true;
  state.shells.agency.active = true;
  state.shells.local.active = true;
  if (instant) {
    // Clean canonical demo frame: keep extra optional shells off so Venn + blind spot read cleanly
    state.shells.ai.active = false;
    state.shells.resident.active = false;
  }
  bringToFront("agency");
  bringToFront("local");
  updateTrayDom();

  const targets = computePresetPositions(state.caseId, "triangulate");
  startGlide(
    {
      feed: targets.feed,
      agency: targets.agency,
      local: targets.local
    },
    instant ? 0 : 540
  );

  if (dom.liveAnnouncer) {
    dom.liveAnnouncer.textContent =
      "Triangulated Field Responder and Agency Sitrep lenses into a full-spectrum Venn convergence over the physical choke point, while Viral Feed remains offset.";
  }
}

function selectCase(id, { instant = false } = {}) {
  if (!CASE_MAP.has(id)) return state.caseId;
  state.caseId = id;
  state.anim = null;
  state.lastDomSig = "";
  initShellsForCase(id, "initial", false);
  updateCaseStaticDom();
  updateTrayDom();
  renderFrame();
  if (!instant && dom.liveAnnouncer) {
    dom.liveAnnouncer.textContent = `Switched optical plate to ${activeCase().title}.`;
  }
  return state.caseId;
}

function toggleShell(shellId) {
  const sh = state.shells[shellId];
  if (!sh) return;
  const activeCount = getActiveShellsOrdered().length;
  // Keep at least 1 optical shell on the light table so the canvas is never barren
  if (sh.active && activeCount <= 1) {
    if (dom.liveAnnouncer) {
      dom.liveAnnouncer.textContent = "At least one optical shell stays on the light table.";
    }
    return;
  }
  sh.active = !sh.active;
  if (sh.active) {
    const presets = computePresetPositions(state.caseId, "initial");
    const target = presets[shellId] || { x: state.width * 0.5, y: state.height * 0.5 };
    const clamped = clampShellCenter(target.x, target.y);
    sh.x = clamped.x;
    sh.y = clamped.y;
    sh.nx = sh.x / Math.max(1, state.width);
    sh.ny = sh.y / Math.max(1, state.height);
    bringToFront(shellId);
  }
  state.lastDomSig = "";
  updateTrayDom();
  renderFrame();
}

// ── POINTER & KEYBOARD INTERACTION ─────────────────────────────────────────
function canvasPointFromEvent(e) {
  const rect = dom.canvas.getBoundingClientRect();
  return {
    x: e.clientX - rect.left,
    y: e.clientY - rect.top
  };
}

function hitTestShell(px, py) {
  const ordered = getActiveShellsOrdered();
  const hitR = state.radius + 14;
  for (let i = ordered.length - 1; i >= 0; i -= 1) {
    const sh = ordered[i];
    if (hypot(px - sh.x, py - sh.y) <= hitR) {
      return sh;
    }
  }
  return null;
}

function onPointerDown(e) {
  const pt = canvasPointFromEvent(e);
  const hit = hitTestShell(pt.x, pt.y);
  if (!hit) return;

  state.anim = null;
  bringToFront(hit.id);
  state.dragging = {
    shellId: hit.id,
    pointerId: e.pointerId,
    offsetX: hit.x - pt.x,
    offsetY: hit.y - pt.y
  };
  dom.canvas.classList.add("is-dragging");
  dom.canvas.classList.remove("is-idle");
  try {
    dom.canvas.setPointerCapture(e.pointerId);
  } catch {
    // ignore capture errors on synthetic events
  }
  renderFrame();
}

function onPointerMove(e) {
  const pt = canvasPointFromEvent(e);
  if (state.dragging && state.dragging.pointerId === e.pointerId) {
    const sh = state.shells[state.dragging.shellId];
    if (!sh) return;
    const cl = clampShellCenter(pt.x + state.dragging.offsetX, pt.y + state.dragging.offsetY);
    sh.x = cl.x;
    sh.y = cl.y;
    sh.nx = cl.x / Math.max(1, state.width);
    sh.ny = cl.y / Math.max(1, state.height);
    renderFrame();
    return;
  }

  const hit = hitTestShell(pt.x, pt.y);
  const nextHover = hit ? hit.id : null;
  if (nextHover !== state.hoveredShellId) {
    state.hoveredShellId = nextHover;
    dom.canvas.classList.toggle("is-idle", !nextHover);
    renderFrame();
  }
}

function onPointerUp(e) {
  if (!state.dragging || state.dragging.pointerId !== e.pointerId) return;
  try {
    dom.canvas.releasePointerCapture(e.pointerId);
  } catch {
    // ignore
  }
  state.dragging = null;
  dom.canvas.classList.remove("is-dragging");
  renderFrame();
}

function onCanvasKeyDown(e) {
  const active = getActiveShellsOrdered();
  if (!active.length) return;
  let sh = state.shells[state.selectedShellId];
  if (!sh || !sh.active) {
    sh = active[active.length - 1];
    state.selectedShellId = sh.id;
  }

  const step = e.shiftKey ? 28 : 12;
  let moved = false;

  if (e.key === "ArrowLeft") {
    sh.x -= step;
    moved = true;
  } else if (e.key === "ArrowRight") {
    sh.x += step;
    moved = true;
  } else if (e.key === "ArrowUp") {
    sh.y -= step;
    moved = true;
  } else if (e.key === "ArrowDown") {
    sh.y += step;
    moved = true;
  } else if (e.key === " " || e.key === "Enter") {
    const idx = active.findIndex((s) => s.id === sh.id);
    const next = active[(idx + 1) % active.length];
    bringToFront(next.id);
    e.preventDefault();
    renderFrame();
    return;
  }

  if (moved) {
    e.preventDefault();
    state.anim = null;
    const cl = clampShellCenter(sh.x, sh.y);
    sh.x = cl.x;
    sh.y = cl.y;
    sh.nx = cl.x / Math.max(1, state.width);
    sh.ny = cl.y / Math.max(1, state.height);
    renderFrame();
  }
}

// ── RESIZE & ANIMATION LOOP ────────────────────────────────────────────────
function resizeCanvas(resetToPreset = false) {
  const wrap = dom.benchWrap;
  if (!wrap || !dom.canvas) return;
  const rect = wrap.getBoundingClientRect();
  const w = Math.max(280, Math.round(rect.width));
  const h = Math.max(360, Math.round(rect.height));
  const dpr = Math.min(window.devicePixelRatio || 1, 2.5);

  const changed = w !== state.width || h !== state.height || dpr !== state.dpr;
  state.width = w;
  state.height = h;
  state.dpr = dpr;
  state.radius = computeLensRadius(w, h);

  dom.canvas.width = Math.round(w * dpr);
  dom.canvas.height = Math.round(h * dpr);

  if (resetToPreset || Object.keys(state.shells).length === 0) {
    initShellsForCase(state.caseId, "initial", false);
  } else if (changed) {
    syncShellPixelsFromNormalized();
  }
  renderFrame();
}

function tick(now) {
  state.rafId = null;
  if (document.hidden) return;

  state.time = now * 0.001;

  if (state.anim) {
    const p = clamp((now - state.anim.start) / state.anim.duration, 0, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    for (const [id, target] of Object.entries(state.anim.to)) {
      const start = state.anim.from[id];
      const sh = state.shells[id];
      if (!sh || !start) continue;
      const nx = start.x + (target.x - start.x) * ease;
      const ny = start.y + (target.y - start.y) * ease;
      const cl = clampShellCenter(nx, ny);
      sh.x = cl.x;
      sh.y = cl.y;
      sh.nx = cl.x / Math.max(1, state.width);
      sh.ny = cl.y / Math.max(1, state.height);
    }
    if (p >= 1) {
      state.anim = null;
    }
  }

  renderFrame();

  if (!state.reducedMotion || state.anim) {
    state.rafId = requestAnimationFrame(tick);
  }
}

function ensureLoop() {
  if (state.rafId !== null) return;
  if (state.reducedMotion && !state.anim) return;
  state.rafId = requestAnimationFrame(tick);
}

// ── UI CONSTRUCTION ────────────────────────────────────────────────────────
function buildStaticUi() {
  // 4-case folio tabs
  dom.folioTabs.innerHTML = CASE_ORDER.map(
    (item) => `<button
      type="button"
      class="folio-tab"
      role="tab"
      data-case-id="${escapeHtml(item.id)}"
      aria-selected="${item.id === state.caseId ? "true" : "false"}"
    ><span class="t-long">${escapeHtml(item.tab)}</span><span class="t-short" aria-hidden="true">${escapeHtml(item.short)}</span></button>`
  ).join("");

  dom.folioTabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".folio-tab");
    if (!btn) return;
    selectCase(btn.dataset.caseId);
  });

  // 5 observer shell switches inside the archival broadsheet tray
  const frag = document.createDocumentFragment();
  for (const s of OBSERVER_SHELLS) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "tray-toggle";
    btn.dataset.shellId = s.id;
    btn.setAttribute("aria-pressed", DEFAULT_ACTIVE_SHELLS.includes(s.id) ? "true" : "false");
    btn.style.setProperty("--shell-color", SHELL_STYLES[s.id]?.railColor || SHELL_STYLES[s.id]?.rim || s.color);
    btn.innerHTML = `<span class="lens-ring" aria-hidden="true"></span><span>${escapeHtml(s.name)}</span><span class="lens-layer">${escapeHtml(s.layer)}</span>`;
    btn.addEventListener("click", () => toggleShell(s.id));
    frag.appendChild(btn);
  }
  dom.trayShells.appendChild(frag);

  // Snap to Triangulate button
  dom.btnTriangulate.addEventListener("click", () => snapToTriangulate({ instant: false }));

  // Projection layer scale footer
  dom.layerScale.innerHTML = PROJECTION_LAYERS.map(
    (layer) => `<span class="layer-tick"><span class="spec-dot" style="--dot-color:${escapeHtml(layer.color)}"></span>${escapeHtml(layer.id)} ${escapeHtml(layer.depthMeters)} · ${escapeHtml(layer.shortName)}</span>`
  ).join("");
}

// ── PUBLIC EVALUATION API ──────────────────────────────────────────────────
function getMetrics() {
  const scene = evaluateScene();
  const shellPositions = {};
  for (const sh of scene.active) {
    shellPositions[sh.id] = {
      x: Math.round(sh.x),
      y: Math.round(sh.y),
      nx: Number(sh.nx.toFixed(3)),
      ny: Number(sh.ny.toFixed(3)),
      r: state.radius
    };
  }
  return {
    id: "v2-chromatic-shell",
    caseId: state.caseId,
    activeShells: scene.active.map((s) => s.id),
    shellPositions,
    visibleNodes: scene.nodeStates.filter((n) => n.visible).map((n) => n.node.id),
    vennVerifiedNodes: scene.nodeStates.filter((n) => n.vennVerified).map((n) => n.node.id),
    blindSpotNodes: scene.nodeStates.filter((n) => !n.visible).map((n) => n.node.id),
    vennPairs: scene.vennPairs.map((p) => ({
      a: p.a.id,
      b: p.b.id,
      mode: p.mode,
      overlapPx: Math.round(p.overlapDepth)
    })),
    hasFullSpectrumVenn: Boolean(scene.bestFullVenn),
    hasEchoLoop: Boolean(scene.bestEcho),
    receiptCount: dom.receipts ? dom.receipts.querySelectorAll("a").length : 0,
    vennOverlapPx: scene.bestFullVenn ? Math.round(scene.bestFullVenn.overlapDepth) : 0,
    canvasSize: {
      width: state.width,
      height: state.height,
      dpr: state.dpr
    },
    overflowX: document.documentElement.scrollWidth > window.innerWidth + 1,
    reducedMotion: state.reducedMotion
  };
}

function setInteractiveDemoState() {
  state.lastDomSig = "";
  snapToTriangulate({ instant: true });
  return getMetrics();
}

window.__dreamApi = {
  id: "v2-chromatic-shell",
  selectCase(id) {
    return selectCase(id, { instant: true });
  },
  setInteractiveDemoState,
  getMetrics
};

// ── BOOTSTRAP ──────────────────────────────────────────────────────────────
function init() {
  dom.folioTabs = document.getElementById("folio-tabs");
  dom.caseDomain = document.getElementById("case-domain");
  dom.caseGap = document.getElementById("case-gap");
  dom.caseTitle = document.getElementById("case-title");
  dom.benchWrap = document.getElementById("bench-wrap");
  dom.canvas = document.getElementById("optical-bench");
  dom.trayShells = document.getElementById("tray-shells");
  dom.btnTriangulate = document.getElementById("btn-triangulate");
  dom.liveAnnouncer = document.getElementById("live-announcer");
  dom.visibleCount = document.getElementById("visible-count");
  dom.visibleList = document.getElementById("visible-list");
  dom.focusedShellBox = document.getElementById("focused-shell-box");
  dom.blindCount = document.getElementById("blind-count");
  dom.blindList = document.getElementById("blind-list");
  dom.blindFactsBox = document.getElementById("blind-facts-box");
  dom.colHolds = document.getElementById("col-holds");
  dom.kickerHolds = document.getElementById("kicker-holds");
  dom.textHolds = document.getElementById("text-holds");
  dom.textPulls = document.getElementById("text-pulls");
  dom.textOpen = document.getElementById("text-open");
  dom.textLever = document.getElementById("text-lever");
  dom.layerScale = document.getElementById("layer-scale");
  dom.provenanceNote = document.getElementById("provenance-note");
  dom.receipts = document.getElementById("receipts");
  dom.railQuotes = document.getElementById("rail-quotes");
  dom.vennReadout = document.getElementById("venn-readout");
  dom.vrStamp = document.getElementById("vr-stamp");
  dom.vrText = document.getElementById("vr-text");
  dom.vrNodes = document.getElementById("vr-nodes");
  const tele = document.getElementById("telemetry-details");
  if (tele && window.innerWidth <= 640) tele.removeAttribute("open");

  buildStaticUi();
  updateCaseStaticDom();
  resizeCanvas(true);

  dom.canvas.addEventListener("pointerdown", onPointerDown);
  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("pointerup", onPointerUp);
  window.addEventListener("pointercancel", onPointerUp);
  dom.canvas.addEventListener("keydown", onCanvasKeyDown);

  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(() => resizeCanvas(false));
    ro.observe(dom.benchWrap);
  } else {
    window.addEventListener("resize", () => resizeCanvas(false));
  }

  REDUCED_MOTION_MQ.addEventListener("change", (ev) => {
    state.reducedMotion = ev.matches;
    if (!state.reducedMotion) ensureLoop();
    else renderFrame();
  });

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && !state.reducedMotion) ensureLoop();
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => renderFrame());
  }

  ensureLoop();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
