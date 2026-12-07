/**
 * Synergy · Dream 01 / The Projection Cave
 * Anamorphic 3D Event Sculpture & Real-Time Contradictory 2D Shadow Walls.
 *
 * Pure ES module, zero external dependencies.
 * Grounded directly in ./dream-data.js.
 */

import {
  REFRACTION_CASES,
  OBSERVER_SHELLS,
  PROJECTION_LAYERS,
  articles,
  diversityStats
} from "./dream-data.js";

const WALL_IDS = ["feed", "agency", "local"];

const WALL_STYLE = {
  feed: {
    plate: "WALL I",
    shortPlate: "I",
    accent: "#e5522d",
    accentDeep: "#b83617",
    penumbraA: "rgba(229, 82, 45, 0.42)",
    penumbraB: "rgba(31, 111, 159, 0.22)",
    beamRgb: "229, 82, 45",
    facetTint: [232, 168, 146],
    phase: 0.2
  },
  agency: {
    plate: "WALL II",
    shortPlate: "II",
    accent: "#1f6f9f",
    accentDeep: "#155175",
    penumbraA: "rgba(31, 111, 159, 0.36)",
    penumbraB: "rgba(229, 82, 45, 0.16)",
    beamRgb: "31, 111, 159",
    facetTint: [168, 198, 218],
    phase: 2.1
  },
  local: {
    plate: "WALL III",
    shortPlate: "III",
    accent: "#2d7a59",
    accentDeep: "#1f5940",
    penumbraA: "rgba(45, 122, 89, 0.34)",
    penumbraB: "rgba(31, 111, 159, 0.18)",
    beamRgb: "45, 122, 89",
    facetTint: [173, 206, 187],
    phase: 4.1
  }
};

// Base unit icosahedron vertices & faces (12 vertices, 20 triangles)
const PHI = (1 + Math.sqrt(5)) / 2;
const RAW_ICO_VERTS = [
  [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
  [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
  [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1]
].map(normalize3);

const RAW_ICO_FACES = [
  [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
  [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
  [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
  [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]
];

// 3D directional lamp vectors (pointing from sculpture center TOWARD lamp)
// Coordinate convention: +X right, +Y up, +Z toward viewer.
// Balanced oblique-front gallery spotlights: reveals crisp multi-lamp convergence
// on central facets, single-shell wash on flanks, AND hatched unlit grazing faces.
const LAMP_TO_SOURCE = {
  feed: normalize3([0.86, 0.14, 0.48]),     // Right -> casts onto Left Wall
  agency: normalize3([-0.72, -0.54, 0.44]), // Lower-left -> casts onto Top-Right Wall
  local: normalize3([-0.72, 0.58, 0.38])    // Upper-left -> casts onto Bottom-Right Wall
};

// Precompute orthonormal wall projection bases for each lamp
const WALL_BASES = Object.fromEntries(
  WALL_IDS.map((id) => {
    const toLamp = LAMP_TO_SOURCE[id];
    const dir = scale3(toLamp, -1); // Lamp -> sculpture -> wall
    const worldUp = [0, 1, 0];
    let u = cross3(worldUp, dir);
    if (len3(u) < 1e-4) u = [1, 0, 0];
    u = normalize3(u);
    const v = normalize3(cross3(dir, u));
    return [id, { toLamp, dir, u, v }];
  })
);

/* ---------- Vector & Geometry Utilities ---------- */

function len3(v) {
  return Math.hypot(v[0], v[1], v[2]);
}

function normalize3(v) {
  const l = len3(v) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
}

function sub3(a, b) {
  return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
}

function scale3(v, s) {
  return [v[0] * s, v[1] * s, v[2] * s];
}

function dot3(a, b) {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}

function cross3(a, b) {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0]
  ];
}

function rotatePoint3(v, rx, ry) {
  const cy = Math.cos(ry);
  const sy = Math.sin(ry);
  const x1 = v[0] * cy + v[2] * sy;
  const z1 = -v[0] * sy + v[2] * cy;

  const cx = Math.cos(rx);
  const sx = Math.sin(rx);
  const y2 = v[1] * cx - z1 * sx;
  const z2 = v[1] * sx + z1 * cx;
  return [x1, y2, z2];
}

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function hashString(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Andrew's monotone chain 2D convex hull.
 * Input: [{ x, y }, ...]; returns counter-clockwise hull points.
 */
function convexHull2D(points) {
  if (points.length <= 3) return points.slice();
  const sorted = points
    .slice()
    .sort((a, b) => (a.x === b.x ? a.y - b.y : a.x - b.x));

  const cross = (o, a, b) =>
    (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);

  const lower = [];
  for (const p of sorted) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) {
      lower.pop();
    }
    lower.push(p);
  }

  const upper = [];
  for (let i = sorted.length - 1; i >= 0; i -= 1) {
    const p = sorted[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) {
      upper.pop();
    }
    upper.push(p);
  }

  lower.pop();
  upper.pop();
  return lower.concat(upper);
}

/**
 * Build a case-specific faceted 3D event polyhedron where each of the 5
 * physicalNodes anchors a distinct sculptural crystal ridge.
 */
function buildCasePolyhedron(refractionCase) {
  const seed = hashString(refractionCase.id);
  const nodes = refractionCase.physicalNodes || [];
  const usedVerts = new Set();
  const nodeAssignments = [];

  // Map each physicalNode onto a unique well-separated icosahedron vertex
  nodes.forEach((node, idx) => {
    const lon = (node.x - 0.5) * Math.PI * 1.65 + (idx - 2) * 0.28;
    const lat = (0.5 - node.y) * Math.PI * 0.82;
    const targetDir = normalize3([
      Math.cos(lat) * Math.sin(lon),
      Math.sin(lat),
      Math.cos(lat) * Math.cos(lon)
    ]);

    let bestIdx = -1;
    let bestDot = -Infinity;
    for (let vi = 0; vi < RAW_ICO_VERTS.length; vi += 1) {
      if (usedVerts.has(vi)) continue;
      const d = dot3(RAW_ICO_VERTS[vi], targetDir);
      if (d > bestDot) {
        bestDot = d;
        bestIdx = vi;
      }
    }
    usedVerts.add(bestIdx);
    nodeAssignments.push({ vertexIndex: bestIdx, node });
  });

  const nodeByVertex = new Map(nodeAssignments.map((a) => [a.vertexIndex, a.node]));

  // Sculpt vertices asymmetrically so rotation morphs wall shadows visibly
  const vertices = RAW_ICO_VERTS.map((v, vi) => {
    const node = nodeByVertex.get(vi);
    if (node) {
      const r = 1.12 + clamp(node.thermal ?? 0.6, 0.2, 1.0) * 0.28;
      return scale3(v, r);
    }
    const pseudo = ((Math.sin(seed * 0.001 + vi * 7.13) + 1) * 0.5);
    const r = 0.78 + pseudo * 0.24;
    return scale3(v, r);
  });

  // Verify strictly outward face winding
  const faces = RAW_ICO_FACES.map(([a, b, c]) => {
    const va = vertices[a];
    const vb = vertices[b];
    const vc = vertices[c];
    const centroid = [
      (va[0] + vb[0] + vc[0]) / 3,
      (va[1] + vb[1] + vc[1]) / 3,
      (va[2] + vb[2] + vc[2]) / 3
    ];
    const n = cross3(sub3(vb, va), sub3(vc, va));
    if (dot3(n, centroid) < 0) {
      return [a, c, b];
    }
    return [a, b, c];
  });

  // Unique edges for wireframe crease lines & internal shadow ribs
  const edgeSet = new Set();
  const edges = [];
  for (const [a, b, c] of faces) {
    const pairs = [
      [Math.min(a, b), Math.max(a, b)],
      [Math.min(b, c), Math.max(b, c)],
      [Math.min(c, a), Math.max(c, a)]
    ];
    for (const [u, v] of pairs) {
      const key = `${u}-${v}`;
      if (!edgeSet.has(key)) {
        edgeSet.add(key);
        edges.push([u, v]);
      }
    }
  }

  return { vertices, faces, edges, nodeAssignments };
}

/* ---------- Plaster Grain Texture (Generated Once) ---------- */

function createPlasterPattern(ctx) {
  const tile = document.createElement("canvas");
  tile.width = 96;
  tile.height = 96;
  const tctx = tile.getContext("2d");
  if (!tctx) return null;

  const img = tctx.createImageData(96, 96);
  let rng = 133791;
  for (let i = 0; i < img.data.length; i += 4) {
    rng = (Math.imul(rng, 1664525) + 1013904223) >>> 0;
    const grain = (rng >>> 24) & 255;
    const warm = grain > 128 ? 255 : 22;
    img.data[i] = warm;
    img.data[i + 1] = warm > 128 ? 248 : 30;
    img.data[i + 2] = warm > 128 ? 232 : 42;
    img.data[i + 3] = Math.floor(((rng >>> 16) & 15) * 0.72);
  }
  tctx.putImageData(img, 0, 0);
  return ctx.createPattern(tile, "repeat");
}

/* ---------- Text Wrapping Utilities ---------- */

function wrapLines(ctx, text, maxWidth, maxLines) {
  const words = String(text || "").trim().split(/\s+/).filter(Boolean);
  if (!words.length) return [];

  const lines = [];
  let current = words[0];

  for (let i = 1; i < words.length; i += 1) {
    const candidate = `${current} ${words[i]}`;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      lines.push(current);
      current = words[i];
      if (lines.length === maxLines - 1) {
        // Pack remaining words onto the last line with clean truncation
        const rest = [current].concat(words.slice(i + 1)).join(" ");
        lines.push(truncateText(ctx, rest, maxWidth));
        return lines;
      }
    }
  }
  lines.push(truncateText(ctx, current, maxWidth));
  return lines.slice(0, maxLines);
}

function truncateText(ctx, text, maxWidth) {
  const str = String(text || "");
  if (ctx.measureText(str).width <= maxWidth) return str;
  let lo = 0;
  let hi = str.length;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (ctx.measureText(`${str.slice(0, mid)}…`).width <= maxWidth) {
      lo = mid;
    } else {
      hi = mid - 1;
    }
  }
  return lo > 1 ? `${str.slice(0, lo).trimEnd()}…` : "…";
}

/* ---------- Application State ---------- */

const shellById = Object.fromEntries(OBSERVER_SHELLS.map((s) => [s.id, s]));
const articleById = Object.fromEntries(articles.map((a) => [a.id, a]));
const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

const state = {
  caseIndex: 0,
  currentCase: REFRACTION_CASES[0],
  poly: buildCasePolyhedron(REFRACTION_CASES[0]),
  rotX: 0.24,
  rotY: -0.34,
  velX: 0,
  velY: 0,
  feedAmp: 0.14,
  lampMode: "all", // 'all' | 'feed' | 'local'
  lampPower: { feed: 1, agency: 1, local: 1 },
  targetLampPower: { feed: 1, agency: 1, local: 1 },
  dragging: false,
  pointerId: null,
  lastPointerX: 0,
  lastPointerY: 0,
  hoveredNodeId: null,
  reducedMotion: reducedMotionQuery.matches,
  time: 0,
  width: 1200,
  height: 580,
  dpr: Math.min(window.devicePixelRatio || 1, 2),
  lastMetrics: null,
  nodeHitTargets: []
};

/* ---------- DOM Handles ---------- */

const canvas = document.getElementById("cave-canvas");
const canvasFrame = document.getElementById("canvas-frame");
const ctx = canvas.getContext("2d");
const plasterPattern = createPlasterPattern(ctx);

const folioNav = document.getElementById("folio-nav");
const caseTitleEl = document.getElementById("case-title");
const caseMetaEl = document.getElementById("case-meta");
const ampSlider = document.getElementById("amp-slider");
const ampValueEl = document.getElementById("amp-value");
const ampRegimeEl = document.getElementById("amp-regime");
const lampButtons = Array.from(document.querySelectorAll(".lamp-btn"));

const edHoldsEl = document.getElementById("ed-holds");
const edApartEl = document.getElementById("ed-apart");
const edOpenEl = document.getElementById("ed-open");
const edLeverEl = document.getElementById("ed-lever");
const convergenceStatEl = document.getElementById("convergence-stat");
const openStatEl = document.getElementById("open-stat");
const colophonEl = document.getElementById("colophon");

/* ---------- UI Synchronization ---------- */

function updateCaseDOM() {
  const c = state.currentCase;
  caseTitleEl.textContent = c.title;
  caseMetaEl.innerHTML = "";
  const domainEm = document.createElement("em");
  domainEm.textContent = c.domain;
  caseMetaEl.append(domainEm, document.createTextNode(` · ${c.attentionGap}`));

  edHoldsEl.textContent = c.whatHolds;
  edApartEl.textContent = c.whereTheyPullApart;
  edOpenEl.textContent = c.stillOpen;

  edLeverEl.innerHTML = "";
  const leverLabel = document.createElement("strong");
  leverLabel.textContent = "Lever";
  edLeverEl.append(leverLabel, document.createTextNode(c.lever));

  // Connect authentic Synergy brief & diversityStats + PROJECTION_LAYERS depth trace
  const linkedArticle = articleById[c.articleId];
  const stats = linkedArticle ? diversityStats(linkedArticle) : null;
  const layerTrace = [PROJECTION_LAYERS[0], PROJECTION_LAYERS[1], PROJECTION_LAYERS[3], PROJECTION_LAYERS[4]]
    .filter(Boolean)
    .map((l) => `${l.id} ${l.shortName} (${l.depthMeters})`)
    .join(" → ");

  colophonEl.innerHTML = "";
  const leftSpan = document.createElement("span");
  if (linkedArticle && stats) {
    const b = document.createElement("strong");
    b.textContent = `Synergy brief: `;
    leftSpan.append(
      b,
      document.createTextNode(
        `“${linkedArticle.title}” · ${stats.sources} sources · ${stats.lenses} lenses · ${stats.quoted} quoted`
      )
    );
  } else {
    leftSpan.textContent = c.physicalGround.slice(0, 110);
  }
  const rightSpan = document.createElement("span");
  rightSpan.textContent = layerTrace;
  colophonEl.append(leftSpan, rightSpan);

  // Sync folio buttons
  const buttons = folioNav.querySelectorAll(".folio-btn");
  buttons.forEach((btn) => {
    const active = btn.dataset.case === c.id;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });
}

function updateControlsDOM() {
  const pct = Math.round(state.feedAmp * 100);
  ampSlider.value = String(pct);
  ampValueEl.textContent = `${pct}%`;

  const isStrobe = state.feedAmp >= 0.55;
  ampSlider.dataset.strobe = isStrobe ? "high" : "low";
  ampValueEl.classList.toggle("is-strobe", isStrobe);
  ampRegimeEl.classList.toggle("is-strobe", isStrobe);

  if (state.feedAmp < 0.22) {
    ampRegimeEl.textContent = "Collimated · Crisp triangulation";
  } else if (state.feedAmp < 0.55) {
    ampRegimeEl.textContent = "Wide-angle skew · Emerging echo";
  } else {
    ampRegimeEl.textContent = "Red strobe · 6× echo clones · Center dimmed";
  }

  lampButtons.forEach((btn) => {
    const active = btn.dataset.lamp === state.lampMode;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });
}

function setLampMode(mode, instant = false) {
  if (!["all", "feed", "local"].includes(mode)) return;
  state.lampMode = mode;
  state.targetLampPower = {
    feed: mode === "all" || mode === "feed" ? 1 : 0,
    agency: mode === "all" ? 1 : 0,
    local: mode === "all" || mode === "local" ? 1 : 0
  };
  if (instant || state.reducedMotion) {
    state.lampPower = { ...state.targetLampPower };
  }
  updateControlsDOM();
}

function selectCase(idOrIndex, instant = false) {
  let idx = -1;
  if (typeof idOrIndex === "number") {
    idx = clamp(idOrIndex, 0, REFRACTION_CASES.length - 1);
  } else {
    idx = REFRACTION_CASES.findIndex((c) => c.id === idOrIndex);
  }
  if (idx < 0) idx = 0;

  state.caseIndex = idx;
  state.currentCase = REFRACTION_CASES[idx];
  state.poly = buildCasePolyhedron(state.currentCase);
  state.hoveredNodeId = null;

  // Give each case a fresh balanced orientation unless instantaneous API override follows
  if (!instant) {
    state.velY = 0.012;
  }
  updateCaseDOM();
  renderFrame();
}

/* ---------- Chamber Layout Computation (Desktop vs Mobile) ---------- */

function computeChamberGeometry(W, H) {
  const compact = W < 820;

  if (!compact) {
    const padX = Math.max(18, Math.round(W * 0.016));
    const padTop = Math.max(14, Math.round(H * 0.026));
    const padBot = Math.max(20, Math.round(H * 0.036));
    const leftWallRight = Math.round(W * 0.305);
    const rightWallLeft = Math.round(W * 0.695);
    const rightSplitTop = Math.round(H * 0.482);
    const rightSplitBot = Math.round(H * 0.514);
    const perspInset = Math.round(H * 0.036);

    const walls = {
      feed: {
        id: "feed",
        rect: {
          x: padX,
          y: padTop,
          w: leftWallRight - padX,
          h: H - padTop - padBot
        },
        quad: [
          { x: padX, y: padTop },
          { x: leftWallRight, y: padTop + perspInset },
          { x: leftWallRight, y: H - padBot - perspInset },
          { x: padX, y: H - padBot }
        ],
        innerBox: {
          x: padX + 14,
          y: padTop + perspInset + 8,
          w: leftWallRight - padX - 28,
          h: H - padTop - padBot - perspInset * 2 - 16
        }
      },
      agency: {
        id: "agency",
        rect: {
          x: rightWallLeft,
          y: padTop,
          w: W - padX - rightWallLeft,
          h: rightSplitTop - padTop
        },
        quad: [
          { x: rightWallLeft, y: padTop + Math.round(perspInset * 0.65) },
          { x: W - padX, y: padTop },
          { x: W - padX, y: rightSplitTop },
          { x: rightWallLeft, y: rightSplitTop - 6 }
        ],
        innerBox: {
          x: rightWallLeft + 14,
          y: padTop + Math.round(perspInset * 0.65) + 6,
          w: W - padX - rightWallLeft - 28,
          h: rightSplitTop - padTop - Math.round(perspInset * 0.65) - 14
        }
      },
      local: {
        id: "local",
        rect: {
          x: rightWallLeft,
          y: rightSplitBot,
          w: W - padX - rightWallLeft,
          h: H - padBot - rightSplitBot
        },
        quad: [
          { x: rightWallLeft, y: rightSplitBot + 6 },
          { x: W - padX, y: rightSplitBot },
          { x: W - padX, y: H - padBot },
          { x: rightWallLeft, y: H - padBot - Math.round(perspInset * 0.65) }
        ],
        innerBox: {
          x: rightWallLeft + 14,
          y: rightSplitBot + 10,
          w: W - padX - rightWallLeft - 28,
          h: H - padBot - rightSplitBot - Math.round(perspInset * 0.65) - 16
        }
      }
    };

    const centerZone = {
      x: leftWallRight + 10,
      y: padTop,
      w: rightWallLeft - leftWallRight - 20,
      h: H - padTop - padBot
    };

    const cx = W * 0.5;
    const cy = H * 0.49;
    const radius = Math.min(centerZone.w * 0.235, centerZone.h * 0.255, 134);

    // Lamp positions around the central chamber perimeter
    const feedRailFarX = cx + radius * 1.48;
    const feedRailNearX = cx + radius * 1.04;
    const feedRailY = cy + radius * 0.08;
    const lamps = {
      feed: {
        x: lerp(feedRailFarX, feedRailNearX, state.feedAmp),
        y: feedRailY,
        railStart: { x: feedRailFarX, y: feedRailY },
        railEnd: { x: feedRailNearX, y: feedRailY }
      },
      agency: {
        x: cx - radius * 1.16,
        y: cy + radius * 1.08
      },
      local: {
        x: cx - radius * 1.16,
        y: cy - radius * 1.08
      }
    };

    return { compact: false, walls, centerZone, cx, cy, radius, lamps };
  }

  // Compact mobile architectural section (390x844 target)
  const pad = 8;
  const stageBottom = 208;
  const midGap = 8;
  const row1Top = stageBottom + midGap;
  const row1H = 144;
  const row2Top = row1Top + row1H + midGap;
  const row2H = Math.max(122, H - row2Top - pad);
  const halfW = (W - pad * 3) / 2;

  const makeBoxWall = (id, x, y, w, h) => ({
    id,
    rect: { x, y, w, h },
    quad: [
      { x, y },
      { x: x + w, y },
      { x: x + w, y: y + h },
      { x, y: y + h }
    ],
    innerBox: { x: x + 8, y: y + 6, w: w - 16, h: h - 12 }
  });

  const walls = {
    feed: makeBoxWall("feed", pad, row1Top, halfW, row1H),
    agency: makeBoxWall("agency", pad * 2 + halfW, row1Top, halfW, row1H),
    local: makeBoxWall("local", pad, row2Top, W - pad * 2, row2H)
  };

  const centerZone = {
    x: pad,
    y: pad,
    w: W - pad * 2,
    h: stageBottom - pad
  };

  const cx = W * 0.5;
  const cy = 100;
  const radius = Math.min(W * 0.125, 45);

  // Place mobile lamps in upper/lower optical halo clear of left/right node columns
  const feedFar = cx + radius * 1.32;
  const feedNear = cx + radius * 0.92;
  const feedY = cy + radius * 1.24;
  const lamps = {
    feed: {
      x: lerp(feedFar, feedNear, state.feedAmp),
      y: feedY,
      railStart: { x: feedFar, y: feedY },
      railEnd: { x: feedNear, y: feedY }
    },
    agency: {
      x: cx - radius * 0.74,
      y: cy + radius * 1.28
    },
    local: {
      x: cx - radius * 0.74,
      y: cy - radius * 1.26
    }
  };

  return { compact: true, walls, centerZone, cx, cy, radius, lamps };
}

/* ---------- 3D Sculpture & Optical Projection Math ---------- */

function computeOpticalScene(geom) {
  const { vertices, faces, edges, nodeAssignments } = state.poly;
  const { cx, cy, radius } = geom;
  const camDist = 4.6;

  // Rotate all 3D vertices
  const rotVerts = vertices.map((v) => rotatePoint3(v, state.rotX, state.rotY));

  // Project 3D vertices to center canvas space (perspective)
  const screenVerts = rotVerts.map(([x, y, z]) => {
    const persp = camDist / (camDist - z * 0.55);
    return {
      x: cx + x * radius * persp,
      y: cy - y * radius * persp,
      z,
      persp
    };
  });

  // Compute faces with normals, depth, and multi-lamp Lambert illumination
  const activeCount = WALL_IDS.filter((id) => state.lampPower[id] > 0.08).length;
  let totalFrontFaces = 0;
  let litFaces = 0;
  let convergenceFaces = 0;
  let unlitFaces = 0;

  const computedFaces = faces.map(([i0, i1, i2], fi) => {
    const a = rotVerts[i0];
    const b = rotVerts[i1];
    const c = rotVerts[i2];
    const normal = normalize3(cross3(sub3(b, a), sub3(c, a)));
    const avgZ = (a[2] + b[2] + c[2]) / 3;

    // Backface test against viewer camera along +Z
    const viewDot = normal[2];
    const visible = viewDot > -0.08;

    const lampDots = {};
    let maxDot = 0;
    const softLitBy = [];
    for (const id of WALL_IDS) {
      const pwr = state.lampPower[id];
      const d = Math.max(0, dot3(normal, WALL_BASES[id].toLamp)) * pwr;
      lampDots[id] = d;
      if (d > maxDot) maxDot = d;
      if (d > 0.19) softLitBy.push(id);
    }

    // Grazing facets with no square illumination (<0.42) fall into hatched umbra ("Still open")
    const litBy = maxDot < 0.42 ? [] : softLitBy;

    if (visible) {
      totalFrontFaces += 1;
      if (litBy.length === 0) unlitFaces += 1;
      else litFaces += 1;
      if (litBy.length >= 2) convergenceFaces += 1;
    }

    return {
      fi,
      indices: [i0, i1, i2],
      pts: [screenVerts[i0], screenVerts[i1], screenVerts[i2]],
      normal,
      avgZ,
      visible,
      lampDots,
      litBy
    };
  });

  computedFaces.sort((a, b) => a.avgZ - b.avgZ);

  // Physical node 3D world positions & per-lamp illumination status
  const nodeStates = nodeAssignments.map(({ vertexIndex, node }) => {
    const pos = rotVerts[vertexIndex];
    const n = normalize3(pos);
    const sp = screenVerts[vertexIndex];
    const litByLamps = [];
    const wallVisible = {};

    for (const id of WALL_IDS) {
      const pwr = state.lampPower[id];
      const facing = dot3(n, WALL_BASES[id].toLamp);
      const inSpectrum = Array.isArray(node.spectrum) && node.spectrum.includes(id);
      const seenByWall = pwr > 0.1 && (facing > 0.24 || (inSpectrum && facing > -0.18));
      wallVisible[id] = seenByWall;
      if (seenByWall) litByLamps.push(id);
    }

    return {
      node,
      vertexIndex,
      pos,
      normal: n,
      screen: sp,
      litByLamps,
      wallVisible,
      inUmbra: litByLamps.length === 0
    };
  });

  // Compute true geometrically projected 2D convex-hull shadows onto each wall
  const wallProjections = {};
  for (const id of WALL_IDS) {
    const basis = WALL_BASES[id];
    const wall = geom.walls[id];
    const isFeed = id === "feed";
    const amp = isFeed ? state.feedAmp : 0;

    // Perspective lamp distance: collimated (18) -> harsh close point-strobe (2.7)
    const lampDist = isFeed ? 18.0 * Math.pow(0.15, amp) : 18.0;
    const flare = isFeed ? 1 + amp * 0.56 : 1.0;

    const projVerts = rotVerts.map((p) => {
      const depth = dot3(p, basis.dir); // negative = closer to lamp
      const mag = (lampDist / Math.max(1.08, lampDist + depth)) * flare;
      return {
        u: dot3(p, basis.u) * mag,
        v: dot3(p, basis.v) * mag
      };
    });

    // Map (u, v) into wall's dedicated shadow projection stage
    const inner = wall.innerBox;
    const headerH = geom.compact ? 22 : 28;
    const umbraH = geom.compact ? 30 : (isFeed ? 76 : 56);
    const stage = {
      x: inner.x,
      y: inner.y + headerH,
      w: inner.w,
      h: Math.max(48, inner.h - headerH - umbraH)
    };

    const scx = stage.x + stage.w * 0.5;
    const scy = stage.y + stage.h * 0.50;
    // Oblique grazing projection spans generously across wide architectural walls
    const scaleX = isFeed
      ? Math.min(stage.w * 0.28, stage.h * 0.30)
      : Math.min(stage.w * 0.31, stage.h * (geom.compact ? 0.62 : 0.68));
    const scaleY = isFeed
      ? Math.min(stage.w * 0.28, stage.h * 0.30)
      : Math.min(stage.w * 0.28, stage.h * 0.37);

    // Slight anamorphic wall perspective drift linked to rotation
    const mappedPoints = projVerts.map((pv) => ({
      x: scx + pv.u * scaleX,
      y: scy - pv.v * scaleY
    }));

    const hull = convexHull2D(mappedPoints);

    // Map edges for faint architectural wireframe ribs inside the shadow
    const projectedEdges = edges.map(([a, b]) => [mappedPoints[a], mappedPoints[b]]);

    // Map visible physical nodes into shadow coordinates
    const wallNodes = nodeStates.map((ns) => ({
      ...ns,
      proj: mappedPoints[ns.vertexIndex],
      visibleOnWall: ns.wallVisible[id]
    }));

    wallProjections[id] = {
      id,
      wall,
      stage,
      headerH,
      umbraH,
      scx,
      scy,
      unitScale: scaleX,
      hull,
      projectedEdges,
      wallNodes,
      visibleNodeCount: wallNodes.filter((n) => n.visibleOnWall).length,
      power: state.lampPower[id]
    };
  }

  return {
    rotVerts,
    screenVerts,
    computedFaces,
    nodeStates,
    wallProjections,
    stats: {
      activeCount,
      totalFrontFaces: Math.max(1, totalFrontFaces),
      litFacetRatio: litFaces / Math.max(1, totalFrontFaces),
      convergenceFacetRatio: convergenceFaces / Math.max(1, totalFrontFaces),
      unlitFacetRatio: unlitFaces / Math.max(1, totalFrontFaces)
    }
  };
}

/* ---------- Drawing Helpers ---------- */

function tracePoly(points) {
  if (!points || points.length < 3) return;
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (let i = 1; i < points.length; i += 1) {
    ctx.lineTo(points[i].x, points[i].y);
  }
  ctx.closePath();
}

function drawHatchInClip(bounds, spacing, angleDeg, strokeStyle, lineWidth = 0.85) {
  const rad = (angleDeg * Math.PI) / 180;
  const cx = bounds.x + bounds.w * 0.5;
  const cy = bounds.y + bounds.h * 0.5;
  const diag = Math.hypot(bounds.w, bounds.h) * 0.65;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rad);
  ctx.strokeStyle = strokeStyle;
  ctx.lineWidth = lineWidth;
  ctx.beginPath();
  for (let x = -diag; x <= diag; x += spacing) {
    ctx.moveTo(x, -diag);
    ctx.lineTo(x, diag);
  }
  ctx.stroke();
  ctx.restore();
}

/* ---------- Gallery Chamber Floor & Architectural Grid ---------- */

function drawGalleryFloor(geom) {
  const { W, H } = { W: state.width, H: state.height };
  const { cx, cy, radius, compact } = geom;

  // Base sun-bleached museum plaster
  const bg = ctx.createRadialGradient(cx, cy, radius * 0.15, cx, cy, Math.max(W, H) * 0.72);
  bg.addColorStop(0, "#f7f3ea");
  bg.addColorStop(0.58, "#f2ede1");
  bg.addColorStop(1, "#e8e0cf");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle mineral plaster grain
  if (plasterPattern) {
    ctx.save();
    ctx.globalAlpha = 0.65;
    ctx.fillStyle = plasterPattern;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }

  // Feed strobe glare wash over the chamber floor when cranked high
  if (state.feedAmp > 0.25 && state.lampPower.feed > 0.05) {
    const glareAlpha = (state.feedAmp - 0.25) * 0.16 * state.lampPower.feed;
    const glare = ctx.createRadialGradient(
      geom.lamps.feed.x,
      geom.lamps.feed.y,
      10,
      geom.walls.feed.rect.x + geom.walls.feed.rect.w * 0.5,
      cy,
      W * 0.55
    );
    glare.addColorStop(0, `rgba(229, 82, 45, ${glareAlpha})`);
    glare.addColorStop(1, "rgba(229, 82, 45, 0)");
    ctx.fillStyle = glare;
    ctx.fillRect(0, 0, W, H);
  }

  // Architectural floor perspective guidelines & compass plinth under 3D sculpture
  ctx.save();
  ctx.strokeStyle = "rgba(14, 27, 42, 0.09)";
  ctx.lineWidth = 1;

  // Concentric engraved floor dial around sculpture pedestal
  const ringRadii = compact ? [radius * 1.08, radius * 1.48] : [radius * 1.12, radius * 1.54, radius * 1.92];
  ringRadii.forEach((r, idx) => {
    ctx.beginPath();
    ctx.ellipse(cx, cy + radius * 0.14, r, r * (compact ? 0.54 : 0.62), 0, 0, Math.PI * 2);
    if (idx === 1) ctx.setLineDash([3, 5]);
    else ctx.setLineDash([]);
    ctx.stroke();
  });
  ctx.setLineDash([]);

  // Azimuth tick crosshairs on gallery floor
  const tickR = ringRadii[0];
  for (let deg = 0; deg < 360; deg += 30) {
    const rad = (deg * Math.PI) / 180;
    const x1 = cx + Math.cos(rad) * tickR;
    const y1 = cy + radius * 0.14 + Math.sin(rad) * tickR * (compact ? 0.54 : 0.62);
    const x2 = cx + Math.cos(rad) * (tickR + (deg % 90 === 0 ? 10 : 5));
    const y2 = cy + radius * 0.14 + Math.sin(rad) * (tickR + (deg % 90 === 0 ? 10 : 5)) * (compact ? 0.54 : 0.62);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  // Soft grounded ambient plinth shadow directly beneath floating sculpture
  const groundShadow = ctx.createRadialGradient(
    cx,
    cy + radius * 0.88,
    radius * 0.05,
    cx,
    cy + radius * 0.88,
    radius * 0.95
  );
  groundShadow.addColorStop(0, "rgba(14, 27, 42, 0.16)");
  groundShadow.addColorStop(0.6, "rgba(14, 27, 42, 0.05)");
  groundShadow.addColorStop(1, "rgba(14, 27, 42, 0)");
  ctx.fillStyle = groundShadow;
  ctx.beginPath();
  ctx.ellipse(cx, cy + radius * 0.88, radius * 0.92, radius * 0.24, 0, 0, Math.PI * 2);
  ctx.fill();

  // Whisper-quiet gallery floor inscription at bottom center (desktop only to keep mobile crisp)
  if (!compact) {
    const degY = Math.round((((state.rotY * 180) / Math.PI) % 360 + 360) % 360);
    const degX = Math.round((state.rotX * 180) / Math.PI);
    ctx.fillStyle = "rgba(14, 27, 42, 0.46)";
    ctx.font = '400 9.5px "DM Mono", monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    ctx.fillText(
      `DRAG SCULPTURE TO ORBIT (${degY}° / ${degX >= 0 ? "+" : ""}${degX}°)  ·  ALABASTER = CONVERGENCE  ·  HATCHED = STILL OPEN`,
      cx,
      H - 8
    );
  }
  ctx.restore();
}

/* ---------- Optical Light Beams & Lamp Housings ---------- */

function drawOpticalBeams(geom, scene) {
  const { cx, cy, radius, lamps, compact } = geom;

  for (const id of WALL_IDS) {
    const pwr = state.lampPower[id];
    const lamp = lamps[id];
    const wp = scene.wallProjections[id];
    const style = WALL_STYLE[id];
    const isFeed = id === "feed";

    // Draw Feed Lamp physical optical track rail
    if (isFeed && lamp.railStart && lamp.railEnd) {
      ctx.save();
      ctx.strokeStyle = "rgba(14, 27, 42, 0.24)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(lamp.railStart.x, lamp.railStart.y);
      ctx.lineTo(lamp.railEnd.x, lamp.railEnd.y);
      ctx.stroke();

      // End stops on rail
      ctx.fillStyle = "rgba(14, 27, 42, 0.35)";
      ctx.fillRect(lamp.railStart.x - 1, lamp.railStart.y - 4, 2, 8);
      ctx.fillRect(lamp.railEnd.x - 1, lamp.railEnd.y - 4, 2, 8);
      ctx.restore();
    }

    if (pwr <= 0.02) continue;

    // Target edge of the wall facing the center sculpture
    let tA;
    let tB;
    if (!compact) {
      if (id === "feed") {
        tA = wp.wall.quad[1];
        tB = wp.wall.quad[2];
      } else {
        tA = wp.wall.quad[0];
        tB = wp.wall.quad[3];
      }
    } else {
      tA = { x: wp.stage.x + 12, y: wp.stage.y };
      tB = { x: wp.stage.x + wp.stage.w - 12, y: wp.stage.y };
    }

    // Subtle volumetric cone from lamp aperture across sculpture onto wall
    const coneAlpha = isFeed
      ? (0.05 + state.feedAmp * 0.14) * pwr
      : 0.045 * pwr;

    ctx.save();
    const grad = ctx.createLinearGradient(lamp.x, lamp.y, (tA.x + tB.x) * 0.5, (tA.y + tB.y) * 0.5);
    grad.addColorStop(0, `rgba(${style.beamRgb}, ${coneAlpha * 1.45})`);
    grad.addColorStop(0.55, `rgba(${style.beamRgb}, ${coneAlpha * 0.65})`);
    grad.addColorStop(1, `rgba(${style.beamRgb}, ${coneAlpha * 0.08})`);

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(lamp.x, lamp.y);
    ctx.lineTo(tA.x, tA.y);
    ctx.lineTo(tB.x, tB.y);
    ctx.closePath();
    ctx.fill();

    // Precision optical tangent ray lines passing sculpture edge
    const rayAlpha = isFeed ? (0.16 + state.feedAmp * 0.28) * pwr : 0.16 * pwr;
    ctx.strokeStyle = `rgba(${style.beamRgb}, ${rayAlpha})`;
    ctx.lineWidth = isFeed ? 1 + state.feedAmp * 0.6 : 0.85;
    ctx.setLineDash(isFeed && state.feedAmp > 0.45 ? [5, 4] : [2, 4]);
    ctx.beginPath();
    ctx.moveTo(lamp.x, lamp.y);
    ctx.lineTo(tA.x, tA.y);
    ctx.moveTo(lamp.x, lamp.y);
    ctx.lineTo(tB.x, tB.y);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  // Draw sleek architectural Lamp Projectors on top of beams
  for (const id of WALL_IDS) {
    const pwr = state.lampPower[id];
    const lamp = lamps[id];
    const style = WALL_STYLE[id];
    const isFeed = id === "feed";
    const angle = Math.atan2(cy - lamp.y, cx - lamp.x);

    ctx.save();
    ctx.translate(lamp.x, lamp.y);
    ctx.rotate(angle);

    // Subtle aperture glow when lit
    if (pwr > 0.05) {
      const pulse = !state.reducedMotion && isFeed && state.feedAmp > 0.45
        ? 1 + Math.sin(state.time * 7.5) * 0.16 * state.feedAmp
        : 1;
      const rGlow = (isFeed ? 14 + state.feedAmp * 16 : 12) * pulse;
      const g = ctx.createRadialGradient(4, 0, 1, 4, 0, rGlow);
      g.addColorStop(0, `rgba(${style.beamRgb}, ${(isFeed ? 0.35 + state.feedAmp * 0.4 : 0.28) * pwr})`);
      g.addColorStop(1, `rgba(${style.beamRgb}, 0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(4, 0, rGlow, 0, Math.PI * 2);
      ctx.fill();
    }

    // Optical housing barrel
    ctx.fillStyle = pwr > 0.1 ? "#0e1b2a" : "rgba(14, 27, 42, 0.25)";
    ctx.fillRect(-7, -4.5, 11, 9);

    // Front lens cap
    ctx.fillStyle = pwr > 0.1 ? style.accent : "#a8a397";
    ctx.beginPath();
    ctx.moveTo(4, -5.5);
    ctx.lineTo(8, -3.2);
    ctx.lineTo(8, 3.2);
    ctx.lineTo(4, 5.5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Miniature optical emitter label (desktop only, parked cleanly clear of node tags)
    if (!compact) {
      ctx.save();
      ctx.font = '500 8.5px "DM Mono", monospace';
      ctx.fillStyle = pwr > 0.1 ? style.accentDeep : "rgba(14, 27, 42, 0.34)";
      ctx.textBaseline = "middle";
      const label = isFeed
        ? (state.feedAmp >= 0.55 ? "STROBE" : "FEED LAMP")
        : (id === "agency" ? "AGENCY LAMP" : "FIELD LAMP");
      if (isFeed && lamp.railStart) {
        ctx.textAlign = "right";
        ctx.fillText(label, lamp.railStart.x + 2, lamp.railStart.y + 16);
      } else {
        ctx.textAlign = "right";
        ctx.fillText(label, lamp.x - 12, lamp.y);
      }
      ctx.restore();
    }
  }
}

/* ---------- 3D Event Sculpture Rendering ---------- */

function drawEventSculpture(geom, scene) {
  const { computedFaces, nodeStates } = scene;
  const { cx, cy, radius } = geom;

  // Feed strobe glare dims the physical center as amplification rises
  const centerDim = state.feedAmp * 0.52 * state.lampPower.feed;
  const convergenceBoost = (1 - state.feedAmp * 0.72) * (state.lampMode === "all" ? 1 : 0.35);

  for (const face of computedFaces) {
    if (!face.visible) continue;
    const pts = face.pts;

    // Determine architectural plaster shading for this facet
    const litCount = face.litBy.length;
    let r = 210;
    let g = 204;
    let b = 190;

    if (litCount === 0) {
      // Unlit facet in umbra -> distinct recessed shadow plaster
      r = 178;
      g = 172;
      b = 158;
    } else if (litCount >= 2) {
      // Multi-lamp convergence zone ("What holds") -> crisp luminous museum alabaster
      const totalDot = WALL_IDS.reduce((sum, id) => sum + face.lampDots[id], 0);
      const lum = clamp(0.60 + totalDot * 0.36, 0.60, 1.0) * (0.72 + convergenceBoost * 0.28);
      r = Math.round(lerp(228, 255, lum));
      g = Math.round(lerp(223, 252, lum));
      b = Math.round(lerp(210, 244, lum));
    } else {
      // Single-lamp illumination -> sculptural contrast + single-observer hue wash
      const soloId = face.litBy[0];
      const tint = WALL_STYLE[soloId].facetTint;
      const intensity = clamp((face.lampDots[soloId] - 0.18) / 0.78, 0.08, 1.0);
      r = Math.round(lerp(194, tint[0] * 0.42 + 245 * 0.58, intensity));
      g = Math.round(lerp(188, tint[1] * 0.42 + 241 * 0.58, intensity));
      b = Math.round(lerp(175, tint[2] * 0.42 + 230 * 0.58, intensity));
    }

    // Apply strobe-induced center dimming (physical reality recedes into shadow under Feed strobe)
    if (centerDim > 0.01) {
      r = Math.round(lerp(r, 98, centerDim));
      g = Math.round(lerp(g, 96, centerDim));
      b = Math.round(lerp(b, 94, centerDim));
    }

    // Fill facet polygon
    ctx.save();
    tracePoly(pts);
    ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
    ctx.fill();

    // Unlit facet -> architectural diagonal ink cross-hatching ("Still open")
    if (litCount === 0) {
      ctx.clip();
      const minX = Math.min(pts[0].x, pts[1].x, pts[2].x);
      const maxX = Math.max(pts[0].x, pts[1].x, pts[2].x);
      const minY = Math.min(pts[0].y, pts[1].y, pts[2].y);
      const maxY = Math.max(pts[0].y, pts[1].y, pts[2].y);
      drawHatchInClip(
        { x: minX, y: minY, w: maxX - minX, h: maxY - minY },
        geom.compact ? 4.5 : 5.5,
        -42,
        "rgba(14, 27, 42, 0.34)",
        0.9
      );
      if (state.lampMode !== "all") {
        drawHatchInClip(
          { x: minX, y: minY, w: maxX - minX, h: maxY - minY },
          geom.compact ? 7.5 : 9,
          48,
          "rgba(14, 27, 42, 0.16)",
          0.75
        );
      }
    }

    // Crisp architectural bevel edge lines
    tracePoly(pts);
    if (litCount >= 2 && convergenceBoost > 0.55) {
      ctx.strokeStyle = "rgba(14, 27, 42, 0.42)";
      ctx.lineWidth = 1.05;
    } else if (litCount === 0) {
      ctx.strokeStyle = "rgba(14, 27, 42, 0.48)";
      ctx.lineWidth = 0.95;
    } else {
      ctx.strokeStyle = "rgba(14, 27, 42, 0.30)";
      ctx.lineWidth = 0.9;
    }
    ctx.stroke();

    // Subtle chromatic grazing rim highlight where Feed / Agency / Field light hits edge
    if (litCount === 1) {
      const soloId = face.litBy[0];
      ctx.strokeStyle = WALL_STYLE[soloId].penumbraA;
      ctx.lineWidth = 0.85;
      ctx.stroke();
    }
    ctx.restore();
  }

  // Draw small survey pins at the 5 physical node vertices on the 3D crystal
  for (const ns of nodeStates) {
    const sp = ns.screen;
    const isHovered = state.hoveredNodeId === ns.node.id;
    const alpha = sp.z < -0.35 ? 0.55 : 1.0;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.arc(sp.x, sp.y, isHovered ? 5 : 3.5, 0, Math.PI * 2);
    if (ns.inUmbra) {
      ctx.fillStyle = "#f4f0e5";
      ctx.fill();
      ctx.strokeStyle = "#0e1b2a";
      ctx.lineWidth = 1.4;
      ctx.stroke();
    } else {
      const dotColor =
        ns.litByLamps.length >= 2
          ? "#0e1b2a"
          : WALL_STYLE[ns.litByLamps[0]].accentDeep;
      ctx.fillStyle = dotColor;
      ctx.fill();
      ctx.strokeStyle = "#f8f5ec";
      ctx.lineWidth = 1.25;
      ctx.stroke();
    }
    ctx.restore();
  }

  // Subtle dimming caption on sculpture only when Feed strobe is cranked high
  if (state.feedAmp >= 0.6 && state.lampPower.feed > 0.2) {
    ctx.save();
    ctx.font = `500 ${geom.compact ? 8 : 9}px "DM Mono", monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const pillText = "PHYSICAL CENTER DIMMED BY STROBE";
    const tw = ctx.measureText(pillText).width + 12;
    const pillY = geom.compact
      ? geom.centerZone.y + geom.centerZone.h - 18
      : cy + radius + 12;
    ctx.fillStyle = "rgba(14, 27, 42, 0.84)";
    ctx.fillRect(cx - tw / 2, pillY, tw, 16);
    ctx.fillStyle = "#f4f0e5";
    ctx.fillText(pillText, cx, pillY + 8);
    ctx.restore();
  }
}

/* ---------- Collision-Free Physical Node Callout Labels ---------- */

function drawPhysicalNodeLabels(geom, scene) {
  const { centerZone, cx, cy, radius, compact } = geom;
  const fontSize = compact ? 9 : 10;
  const tagH = compact ? 18 : 21;
  const minGap = compact ? 23 : 29;

  ctx.save();
  ctx.font = `500 ${fontSize}px "DM Mono", monospace`;

  // Split 5 nodes cleanly into Left & Right columns (max 3 per side)
  const items = scene.nodeStates.map((ns) => {
    const rawLabel = ns.node.label;
    const maxTagW = compact ? Math.min(118, (centerZone.w - radius * 2.15) * 0.5) : Math.min(156, centerZone.w * 0.42);
    const labelText = truncateText(ctx, rawLabel, Math.max(66, maxTagW - 18));
    const textW = ctx.measureText(labelText).width;
    const boxW = Math.min(maxTagW, textW + 20);
    return {
      ns,
      labelText,
      boxW,
      side: ns.screen.x < cx ? "left" : "right",
      targetY: ns.screen.y
    };
  });

  // Balance sides so neither column ever holds >3 tags
  const leftItems = items.filter((i) => i.side === "left");
  const rightItems = items.filter((i) => i.side === "right");

  while (leftItems.length > 3) {
    leftItems.sort((a, b) => b.ns.screen.x - a.ns.screen.x);
    const moved = leftItems.shift();
    moved.side = "right";
    rightItems.push(moved);
  }
  while (rightItems.length > 3) {
    rightItems.sort((a, b) => a.ns.screen.x - b.ns.screen.x);
    const moved = rightItems.shift();
    moved.side = "left";
    leftItems.push(moved);
  }

  const yMin = centerZone.y + (compact ? 16 : 24);
  const yMax = centerZone.y + centerZone.h - (compact ? 38 : 44);

  function resolveColumn(col, avoidBand) {
    col.sort((a, b) => a.targetY - b.targetY);
    col.forEach((item) => {
      item.y = clamp(item.targetY, yMin, yMax);
    });
    // Push items out of any lamp housing/label keep-out band
    if (avoidBand) {
      const [lo, hi] = avoidBand;
      const mid = (lo + hi) * 0.5;
      col.forEach((item) => {
        if (item.y > lo && item.y < hi) {
          item.y = item.y < mid ? lo : hi;
        }
      });
    }
    // Forward push down
    for (let i = 1; i < col.length; i += 1) {
      if (col[i].y - col[i - 1].y < minGap) {
        col[i].y = col[i - 1].y + minGap;
      }
    }
    // Re-check keep-out after forward push
    if (avoidBand) {
      const [lo, hi] = avoidBand;
      for (let i = 0; i < col.length; i += 1) {
        if (col[i].y > lo && col[i].y < hi) {
          col[i].y = hi;
          for (let j = i + 1; j < col.length; j += 1) {
            if (col[j].y - col[j - 1].y < minGap) {
              col[j].y = col[j - 1].y + minGap;
            }
          }
        }
      }
    }
    // Clamp bottom & backward push up
    if (col.length && col[col.length - 1].y > yMax) {
      col[col.length - 1].y = yMax;
      for (let i = col.length - 2; i >= 0; i -= 1) {
        if (col[i + 1].y - col[i].y < minGap) {
          col[i].y = col[i + 1].y - minGap;
        }
      }
    }
    // Final safety clamp
    col.forEach((item) => {
      item.y = clamp(item.y, yMin, yMax);
    });
  }

  // Reserve a clean vertical pocket around the Feed Lamp + rail + caption on desktop right column
  const rightKeepOut = !compact
    ? [geom.lamps.feed.y - 24, geom.lamps.feed.y + 38]
    : null;
  resolveColumn(leftItems, null);
  resolveColumn(rightItems, rightKeepOut);

  const hitTargets = [];

  for (const item of [...leftItems, ...rightItems]) {
    const { ns, labelText, boxW, side, y } = item;
    const isHovered = state.hoveredNodeId === ns.node.id;

    // Place tag box cleanly outside the 3D sculpture silhouette, inside centerZone
    let boxX;
    if (side === "left") {
      const preferredRight = Math.min(cx - radius - (compact ? 8 : 14), centerZone.x + boxW + 6);
      boxX = clamp(preferredRight - boxW, centerZone.x + 2, cx - radius * 0.72 - boxW);
      if (boxX < centerZone.x + 2) boxX = centerZone.x + 2;
    } else {
      const preferredLeft = Math.max(cx + radius + (compact ? 8 : 14), centerZone.x + centerZone.w - boxW - 6);
      boxX = clamp(preferredLeft, cx + radius * 0.72, centerZone.x + centerZone.w - boxW - 2);
      if (boxX + boxW > centerZone.x + centerZone.w - 2) {
        boxX = centerZone.x + centerZone.w - boxW - 2;
      }
    }

    const boxY = y - tagH / 2;
    const edgeX = side === "left" ? boxX + boxW : boxX;

    // Leader line from 3D vertex pin to tag edge
    ctx.save();
    ctx.strokeStyle = ns.inUmbra
      ? "rgba(14, 27, 42, 0.28)"
      : (isHovered ? "#e5522d" : "rgba(14, 27, 42, 0.44)");
    ctx.lineWidth = isHovered ? 1.3 : 0.9;
    if (ns.inUmbra) ctx.setLineDash([2.5, 2.5]);
    ctx.beginPath();
    ctx.moveTo(ns.screen.x, ns.screen.y);
    const elbowX = side === "left" ? edgeX + 7 : edgeX - 7;
    ctx.lineTo(elbowX, y);
    ctx.lineTo(edgeX, y);
    ctx.stroke();
    ctx.setLineDash([]);

    // Tag pill background (rag plaster card)
    ctx.fillStyle = ns.inUmbra
      ? "rgba(232, 225, 210, 0.86)"
      : (isHovered ? "#0e1b2a" : "rgba(248, 245, 236, 0.92)");
    ctx.strokeStyle = ns.inUmbra
      ? "rgba(14, 27, 42, 0.25)"
      : (isHovered ? "#e5522d" : "rgba(14, 27, 42, 0.34)");
    ctx.lineWidth = 0.9;
    ctx.fillRect(boxX, boxY, boxW, tagH);
    ctx.strokeRect(boxX, boxY, boxW, tagH);

    // Status indicator dot inside tag
    const dotX = boxX + 7.5;
    ctx.beginPath();
    ctx.arc(dotX, y, 2.5, 0, Math.PI * 2);
    if (ns.inUmbra) {
      ctx.strokeStyle = "rgba(14, 27, 42, 0.52)";
      ctx.lineWidth = 1.1;
      ctx.stroke();
    } else {
      const dotFill =
        ns.litByLamps.length >= 2
          ? (isHovered ? "#f4f0e5" : "#2d7a59")
          : WALL_STYLE[ns.litByLamps[0]].accent;
      ctx.fillStyle = dotFill;
      ctx.fill();
    }

    // Crisp node label
    ctx.fillStyle = ns.inUmbra
      ? "rgba(14, 27, 42, 0.56)"
      : (isHovered ? "#f4f0e5" : "#0e1b2a");
    ctx.font = `500 ${fontSize}px "DM Mono", monospace`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(labelText, boxX + 14, y + 0.5);
    ctx.restore();

    hitTargets.push({
      id: ns.node.id,
      x: boxX,
      y: boxY,
      w: boxW,
      h: tagH
    });
  }

  ctx.restore();
  state.nodeHitTargets = hitTargets;
}

/* ---------- Contradictory 2D Shadow Wall Panels ---------- */

function drawWallPanel(geom, wp) {
  const { id, wall, stage, headerH, umbraH, hull, projectedEdges, wallNodes, power } = wp;
  const style = WALL_STYLE[id];
  const shellMeta = shellById[id];
  const shellData = state.currentCase.shells[id];
  const isFeed = id === "feed";
  const amp = isFeed ? state.feedAmp : 0;
  const compact = geom.compact;

  ctx.save();

  // 1. Architectural Plaster Wall Slab
  tracePoly(wall.quad);
  const wallGrad = ctx.createLinearGradient(wall.rect.x, wall.rect.y, wall.rect.x + wall.rect.w, wall.rect.y + wall.rect.h);
  if (power < 0.08) {
    wallGrad.addColorStop(0, "#e7e1d3");
    wallGrad.addColorStop(1, "#ddd6c6");
  } else if (isFeed && amp > 0.45) {
    wallGrad.addColorStop(0, "#f2e5dc");
    wallGrad.addColorStop(1, "#ead8cd");
  } else {
    wallGrad.addColorStop(0, "#efe9dc");
    wallGrad.addColorStop(1, "#e5dece");
  }
  ctx.fillStyle = wallGrad;
  ctx.fill();

  // Clip everything inside this plaster wall
  ctx.save();
  tracePoly(wall.quad);
  ctx.clip();

  if (plasterPattern) {
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = plasterPattern;
    ctx.fillRect(wall.rect.x, wall.rect.y, wall.rect.w, wall.rect.h);
    ctx.globalAlpha = 1;
  }

  // Subtle recessed architectural cornice shadow along top edge
  const cornice = ctx.createLinearGradient(0, wall.rect.y, 0, wall.rect.y + 18);
  cornice.addColorStop(0, "rgba(14, 27, 42, 0.08)");
  cornice.addColorStop(1, "rgba(14, 27, 42, 0)");
  ctx.fillStyle = cornice;
  ctx.fillRect(wall.rect.x, wall.rect.y, wall.rect.w, 18);

  const inner = wall.innerBox;

  // 2. Wall Header Band
  const headerY = inner.y + headerH * 0.46;
  ctx.font = `500 ${compact ? 8.5 : 10}px "DM Mono", monospace`;
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.fillStyle = power > 0.08 ? style.accentDeep : "rgba(14, 27, 42, 0.42)";
  const headerTitle = compact
    ? `${style.shortPlate} · ${shellMeta.name.toUpperCase()}`
    : `${style.plate} · ${shellMeta.name.toUpperCase()} · ${shellMeta.layer}`;
  ctx.fillText(headerTitle, inner.x, headerY);

  ctx.textAlign = "right";
  ctx.fillStyle = power > 0.08
    ? (isFeed && amp >= 0.55 ? style.accentDeep : "rgba(14, 27, 42, 0.62)")
    : "rgba(14, 27, 42, 0.36)";
  const headerRight =
    power < 0.08
      ? "OFF"
      : (isFeed && amp >= 0.5
        ? `STROBE ${Math.round(amp * 100)}%`
        : `${wp.visibleNodeCount}/${wallNodes.length} LIT`);
  ctx.fillText(headerRight, inner.x + inner.w, headerY);

  // Header divider hairline
  ctx.strokeStyle = power > 0.08 ? "rgba(14, 27, 42, 0.22)" : "rgba(14, 27, 42, 0.12)";
  ctx.lineWidth = 0.85;
  ctx.beginPath();
  ctx.moveTo(inner.x, inner.y + headerH - 2);
  ctx.lineTo(inner.x + inner.w, inner.y + headerH - 2);
  ctx.stroke();

  // 3. Dedicated Shadow Projection Stage (strictly clipped between header & umbra strip)
  ctx.save();
  ctx.beginPath();
  ctx.rect(stage.x, stage.y, stage.w, stage.h);
  ctx.clip();

  if (power < 0.06) {
    // Lamp OFF -> empty quiet hatched plaster
    drawHatchInClip(stage, 10, -45, "rgba(14, 27, 42, 0.06)", 0.8);
    ctx.font = `500 ${compact ? 8.5 : 10}px "DM Mono", monospace`;
    ctx.fillStyle = "rgba(14, 27, 42, 0.42)";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("LAMP EXTINGUISHED · NO PROJECTION", stage.x + stage.w * 0.5, stage.y + stage.h * 0.5);
  } else {
    // Active Lamp Projection
    // 3a. Viral Feed 6× Ghostly Cloned Echo Silhouettes when Strobe is turned up
    if (isFeed && amp > 0.04 && hull.length >= 3) {
      const echoCount = 6;
      const driftTime = state.reducedMotion ? 0 : state.time * 1.4;
      for (let e = echoCount; e >= 1; e -= 1) {
        const frac = e / echoCount;
        const scaleE = 1 + frac * (0.14 + amp * 0.32);
        const wobble = state.reducedMotion ? 0 : Math.sin(driftTime + e * 1.1) * 2.5 * amp;
        const offX = (e % 2 === 0 ? 1 : -1) * frac * (6 + amp * 26) + wobble;
        const offY = (e - 3.5) * (2.2 + amp * 6.5);

        const echoHull = hull.map((pt) => ({
          x: wp.scx + (pt.x - wp.scx) * scaleE + offX,
          y: wp.scy + (pt.y - wp.scy) * scaleE + offY
        }));

        tracePoly(echoHull);
        const fillAlpha = (0.04 + (1 - frac) * 0.14) * amp * power;
        const strokeAlpha = (0.14 + (1 - frac) * 0.34) * amp * power;
        ctx.fillStyle = `rgba(229, 82, 45, ${fillAlpha})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(184, 54, 23, ${strokeAlpha})`;
        ctx.lineWidth = 0.9;
        ctx.stroke();
      }
    }

    // 3b. Chromatic Penumbra Fringes (vermilion & cerulean edge aberration)
    if (hull.length >= 3) {
      const fringeShift = isFeed ? 3.5 + amp * 6.5 : 3.2;
      const hullA = hull.map((pt) => ({ x: pt.x - fringeShift, y: pt.y - fringeShift * 0.45 }));
      const hullB = hull.map((pt) => ({ x: pt.x + fringeShift * 0.78, y: pt.y + fringeShift * 0.48 }));

      tracePoly(hullA);
      ctx.fillStyle = style.penumbraA;
      ctx.fill();

      tracePoly(hullB);
      ctx.fillStyle = style.penumbraB;
      ctx.fill();

      // 3c. Razor-sharp Architectural Charcoal Shadow (red-shifts on Viral Feed strobe)
      tracePoly(hull);
      if (isFeed) {
        const sr = Math.round(lerp(14, 158, amp * 0.88));
        const sg = Math.round(lerp(27, 29, amp * 0.88));
        const sb = Math.round(lerp(42, 18, amp * 0.88));
        ctx.fillStyle = `rgba(${sr}, ${sg}, ${sb}, ${0.93 * power})`;
      } else {
        ctx.fillStyle = `rgba(14, 27, 42, ${0.91 * power})`;
      }
      ctx.fill();

      // Faint internal wireframe ribs projected from the 3D crystal
      ctx.save();
      tracePoly(hull);
      ctx.clip();
      ctx.strokeStyle = isFeed && amp > 0.5
        ? "rgba(255, 224, 210, 0.11)"
        : "rgba(244, 240, 229, 0.085)";
      ctx.lineWidth = 0.75;
      ctx.beginPath();
      for (const [p1, p2] of projectedEdges) {
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
      }
      ctx.stroke();

      // Projected lit physical node markers inside the shadow silhouette
      for (const wn of wallNodes) {
        if (!wn.visibleOnWall) continue;
        ctx.beginPath();
        ctx.arc(wn.proj.x, wn.proj.y, compact ? 2.2 : 2.8, 0, Math.PI * 2);
        ctx.fillStyle = style.accent;
        ctx.fill();
      }
      ctx.restore();
    }

    // 3d. Dual-Pass Optical Skewed & Eclipsed Wall Typography
    // Pass A (light plaster) in muted ink + Pass B (clipped to live convex hull!) in crisp ivory
    const phase = style.phase;
    const skewX = Math.sin(state.rotX * 1.15 + phase) * (isFeed ? 0.04 + amp * 0.085 : 0.03);
    const skewY = Math.sin(state.rotY + phase) * (isFeed ? 0.05 + amp * 0.095 : 0.032);
    const scaleX = 1 + Math.cos(state.rotY * 1.2 + phase) * (isFeed ? 0.04 + amp * 0.07 : 0.025);
    const shiftX = Math.sin(state.rotY + phase) * (isFeed ? 6 + amp * 9 : 5);
    const shiftY = Math.sin(state.rotX + phase) * (isFeed ? 4 + amp * 5 : 3.5);

    const outrageMode = isFeed && amp >= 0.48;
    const headFontSize = compact
      ? (outrageMode ? 10.5 : 11.5)
      : (isFeed ? (outrageMode ? 17.5 : 19) : 16.5);
    const headFont = outrageMode
      ? `700 ${headFontSize}px "DM Sans", sans-serif`
      : `400 ${headFontSize}px "Instrument Serif", "Newsreader", Georgia, serif`;
    const headLeading = compact ? 13 : (isFeed ? 21 : 19);

    const factFontSize = compact ? 8 : 10;
    const factFont = `500 ${factFontSize}px "DM Mono", monospace`;
    const excerptFontSize = compact ? 8.5 : 11;
    const excerptFont = `400 ${excerptFontSize}px "Newsreader", Georgia, serif`;

    const textMaxW = stage.w - (compact ? 14 : 24);
    ctx.font = headFont;
    const headLines = wrapLines(ctx, shellData.headline, textMaxW, compact ? 3 : (isFeed ? 3 : 2));

    ctx.font = factFont;
    const visibleSummary = (shellData.visibleFacts || []).join(" · ");
    const factLines = wrapLines(ctx, visibleSummary, textMaxW, compact ? 1 : 2);

    ctx.font = excerptFont;
    const showExcerpt = !compact && stage.h >= 120;
    const excerptLines = showExcerpt
      ? wrapLines(ctx, shellData.excerpt, textMaxW, isFeed ? 3 : 2)
      : [];

    const totalTextH =
      headLines.length * headLeading +
      (factLines.length ? 6 + factLines.length * (factFontSize + 3.5) : 0) +
      (excerptLines.length ? 6 + excerptLines.length * (excerptFontSize + 4) : 0);

    const showEchoBanner = isFeed && amp >= 0.28;
    const textCenterY = stage.y + stage.h * 0.5 + shiftY - (showEchoBanner ? (compact ? 9 : 11) : 0);

    const drawSkewedProjectionText = (mode) => {
      ctx.save();
      ctx.translate(stage.x + stage.w * 0.5 + shiftX, textCenterY);
      ctx.transform(scaleX, skewY, skewX, 1, 0, 0);

      let cursorY = -totalTextH * 0.5;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";

      // Headline
      ctx.font = headFont;
      ctx.fillStyle =
        mode === "shadow"
          ? (outrageMode ? "#fff2eb" : "#f7f3e8")
          : (outrageMode ? "rgba(128, 28, 12, 0.80)" : "rgba(14, 27, 42, 0.64)");
      for (const line of headLines) {
        ctx.fillText(line, 0, cursorY);
        cursorY += headLeading;
      }

      // Visible-facts micro-line
      if (factLines.length) {
        cursorY += 5;
        ctx.font = factFont;
        ctx.fillStyle =
          mode === "shadow"
            ? (isFeed ? "#ffcab8" : (id === "agency" ? "#b7dcf2" : "#b8e3cd"))
            : "rgba(14, 27, 42, 0.58)";
        for (const line of factLines) {
          ctx.fillText(line, 0, cursorY);
          cursorY += factFontSize + 3.5;
        }
      }

      // Excerpt snippet (desktop walls)
      if (excerptLines.length) {
        cursorY += 5;
        ctx.font = excerptFont;
        ctx.fillStyle =
          mode === "shadow"
            ? "rgba(244, 240, 229, 0.88)"
            : "rgba(14, 27, 42, 0.56)";
        for (const line of excerptLines) {
          ctx.fillText(line, 0, cursorY);
          cursorY += excerptFontSize + 4;
        }
      }

      ctx.restore();
    };

    // Pass A: Etched onto lit gallery plaster
    drawSkewedProjectionText("plaster");

    // Pass B: Razor-sharp inverted-knockout clipped directly inside the live 2D Convex-Hull shadow!
    if (hull.length >= 3) {
      ctx.save();
      tracePoly(hull);
      ctx.clip();
      drawSkewedProjectionText("shadow");
      ctx.restore();
    }

    // 3e. Explicit Strobe Echo Caption on Viral Feed wall when Amplification rises
    if (isFeed && amp >= 0.28) {
      ctx.save();
      const badgeText = compact
        ? "6× ECHO · 10 REPOSTS · 1 ROOT"
        : "6× ECHO CLONES · “10 REPOSTS · 1 UNVERIFIED ROOT”";
      ctx.font = `500 ${compact ? 7.5 : 9}px "DM Mono", monospace`;
      const bw = Math.min(stage.w - 8, ctx.measureText(badgeText).width + 12);
      const bx = stage.x + (stage.w - bw) * 0.5;
      const by = stage.y + stage.h - (compact ? 17 : 22);
      ctx.fillStyle = `rgba(184, 54, 23, ${clamp(amp * 0.95, 0.35, 0.94)})`;
      ctx.fillRect(bx, by, bw, compact ? 14 : 17);
      ctx.fillStyle = "#fff7f2";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(
        truncateText(ctx, badgeText, bw - 8),
        bx + bw * 0.5,
        by + (compact ? 7.5 : 9)
      );
      ctx.restore();
    }
  }
  ctx.restore(); // End shadow projection stage clip

  // 4. Dedicated Umbra Strip ("HIDDEN IN THIS SHELL") at bottom of wall
  const umbraTop = stage.y + stage.h + 4;
  const umbraRect = {
    x: inner.x,
    y: umbraTop,
    w: inner.w,
    h: Math.max(24, inner.y + inner.h - umbraTop)
  };

  ctx.save();
  ctx.beginPath();
  ctx.rect(umbraRect.x, umbraRect.y, umbraRect.w, umbraRect.h);
  ctx.clip();

  // Subtle hatched plaster strip signifying shadow blind spot
  ctx.fillStyle = "rgba(14, 27, 42, 0.045)";
  ctx.fillRect(umbraRect.x, umbraRect.y, umbraRect.w, umbraRect.h);
  drawHatchInClip(umbraRect, 7, -45, "rgba(14, 27, 42, 0.055)", 0.7);

  // Dashed divider line
  ctx.strokeStyle = "rgba(14, 27, 42, 0.28)";
  ctx.lineWidth = 0.85;
  ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.moveTo(umbraRect.x, umbraRect.y + 0.5);
  ctx.lineTo(umbraRect.x + umbraRect.w, umbraRect.y + 0.5);
  ctx.stroke();
  ctx.setLineDash([]);

  // Combine static shell blind spots + dynamically eclipsed 3D nodes (smart stem dedup)
  const stemTokens = (str) =>
    String(str || "")
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length >= 4 && !["from", "with", "that", "this", "page", "local", "fake"].includes(w));

  const dynamicEclipsed = wallNodes
    .filter((wn) => !wn.visibleOnWall)
    .map((wn) => wn.node.label);
  const hiddenCombined = [...(shellData.hiddenFacts || [])];
  for (const lbl of dynamicEclipsed) {
    const lblTokens = stemTokens(lbl);
    const duplicate = hiddenCombined.some((existing) => {
      const exTokens = stemTokens(existing);
      return lblTokens.some((t) => exTokens.includes(t));
    });
    if (!duplicate) {
      hiddenCombined.push(lbl);
    }
  }

  ctx.font = `500 ${compact ? 7.5 : 8.5}px "DM Mono", monospace`;
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillStyle = isFeed ? style.accentDeep : "rgba(14, 27, 42, 0.66)";
  const umbraKicker = power < 0.08
    ? "UMBRA · ALL PHYSICAL FACETS HIDDEN (LAMP OFF)"
    : "UMBRA · HIDDEN IN THIS SHELL";
  ctx.fillText(truncateText(ctx, umbraKicker, umbraRect.w - 8), umbraRect.x + 5, umbraRect.y + 4);

  ctx.font = `400 ${compact ? 8 : 9.5}px "DM Sans", sans-serif`;
  ctx.fillStyle = "rgba(14, 27, 42, 0.78)";
  const hiddenLineStr = hiddenCombined.map((item) => `∅ ${item}`).join("   ");
  const hiddenLines = wrapLines(
    ctx,
    hiddenLineStr,
    umbraRect.w - 10,
    compact ? 1 : (isFeed ? 3 : 2)
  );
  let hy = umbraRect.y + (compact ? 15 : 17);
  for (const line of hiddenLines) {
    ctx.fillText(line, umbraRect.x + 5, hy);
    hy += compact ? 10 : 13;
  }
  ctx.restore();

  ctx.restore(); // End wall clip

  // Crisp architectural frame outline around the wall slab
  tracePoly(wall.quad);
  ctx.strokeStyle = power > 0.08
    ? (isFeed && amp >= 0.55 ? "rgba(184, 54, 23, 0.65)" : "rgba(14, 27, 42, 0.36)")
    : "rgba(14, 27, 42, 0.18)";
  ctx.lineWidth = isFeed && amp >= 0.55 ? 1.4 : 1;
  ctx.stroke();

  ctx.restore();
}

/* ---------- Main Render Pass ---------- */

function renderFrame() {
  const W = state.width;
  const H = state.height;
  if (!W || !H) return;

  ctx.save();
  ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);

  const geom = computeChamberGeometry(W, H);
  const scene = computeOpticalScene(geom);

  // 1. Gallery Plaster Floor & Plinth Compass
  drawGalleryFloor(geom);

  // 2. Optical Volumetric Beams & Lamp Housings
  drawOpticalBeams(geom, scene);

  // 3. Contradictory 2D Shadow Projection Walls
  for (const id of WALL_IDS) {
    drawWallPanel(geom, scene.wallProjections[id]);
  }

  // 4. Center 3D Polyhedral Event Sculpture
  drawEventSculpture(geom, scene);

  // 5. Collision-Free Physical Node Specimen Tags
  drawPhysicalNodeLabels(geom, scene);

  ctx.restore();

  // Live micro-telemetry in editorial footer kickers
  const convPct = Math.round(scene.stats.convergenceFacetRatio * 100);
  const unlitPct = Math.round(scene.stats.unlitFacetRatio * 100);
  if (convergenceStatEl) {
    convergenceStatEl.textContent = `${convPct}% multi-lamp convergence`;
  }
  if (openStatEl) {
    openStatEl.textContent = `${unlitPct}% unlit umbra`;
  }

  // Cache metrics for window.__dreamApi.getMetrics()
  const visibleNodesByWall = {};
  for (const id of WALL_IDS) {
    visibleNodesByWall[id] = scene.wallProjections[id].visibleNodeCount;
  }
  state.lastMetrics = {
    id: "v1-projection-cave",
    caseId: state.currentCase.id,
    caseTitle: state.currentCase.title,
    rotX: Number(state.rotX.toFixed(3)),
    rotY: Number(state.rotY.toFixed(3)),
    feedAmp: Number(state.feedAmp.toFixed(2)),
    lampMode: state.lampMode,
    activeLamps: WALL_IDS.filter((id) => state.lampPower[id] > 0.1),
    litFacetRatio: Number(scene.stats.litFacetRatio.toFixed(3)),
    convergenceFacetRatio: Number(scene.stats.convergenceFacetRatio.toFixed(3)),
    unlitFacetRatio: Number(scene.stats.unlitFacetRatio.toFixed(3)),
    visibleNodesByWall,
    echoCount: state.feedAmp > 0.04 && state.lampPower.feed > 0.1 ? 6 : 0,
    canvasWidth: W,
    canvasHeight: H,
    reducedMotion: state.reducedMotion,
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    overflowX: document.documentElement.scrollWidth > window.innerWidth
  };
}

/* ---------- Animation Loop ---------- */

let rafId = 0;
let lastTs = 0;

function tick(ts) {
  const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
  lastTs = ts;
  state.time += dt;

  // Smoothly interpolate lamp power when switching modes
  const lampRate = state.reducedMotion ? 1 : clamp(dt * 9.5, 0, 1);
  for (const id of WALL_IDS) {
    state.lampPower[id] = lerp(state.lampPower[id], state.targetLampPower[id], lampRate);
    if (Math.abs(state.lampPower[id] - state.targetLampPower[id]) < 0.002) {
      state.lampPower[id] = state.targetLampPower[id];
    }
  }

  // Smooth inertia + gentle architectural idle drift (disabled under reduced-motion)
  if (!state.dragging) {
    if (state.reducedMotion) {
      state.velX = 0;
      state.velY = 0;
    } else {
      state.rotY += state.velY + 0.0018;
      state.rotX = clamp(state.rotX + state.velX, -1.15, 1.15);
      state.velX *= 0.92;
      state.velY *= 0.92;
    }
  }

  renderFrame();
  rafId = requestAnimationFrame(tick);
}

/* ---------- Resize & Retina Scaling ---------- */

function resizeCanvas() {
  const rect = canvasFrame.getBoundingClientRect();
  const w = Math.max(280, Math.round(rect.width));
  const h = Math.max(320, Math.round(rect.height));
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  state.width = w;
  state.height = h;
  state.dpr = dpr;

  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  renderFrame();
}

/* ---------- Pointer, Keyboard & Control Interactions ---------- */

canvas.addEventListener("pointerdown", (e) => {
  state.dragging = true;
  state.pointerId = e.pointerId;
  state.lastPointerX = e.clientX;
  state.lastPointerY = e.clientY;
  state.velX = 0;
  state.velY = 0;
  canvas.setPointerCapture(e.pointerId);
});

canvas.addEventListener("pointermove", (e) => {
  const rect = canvas.getBoundingClientRect();
  const mx = e.clientX - rect.left;
  const my = e.clientY - rect.top;

  if (state.dragging && e.pointerId === state.pointerId) {
    const dx = e.clientX - state.lastPointerX;
    const dy = e.clientY - state.lastPointerY;
    state.lastPointerX = e.clientX;
    state.lastPointerY = e.clientY;

    const dRotY = dx * 0.0082;
    const dRotX = dy * 0.0068;
    state.rotY += dRotY;
    state.rotX = clamp(state.rotX + dRotX, -1.15, 1.15);
    state.velY = dRotY * 0.55;
    state.velX = dRotX * 0.55;
    renderFrame();
    return;
  }

  // Hover detection on physical node specimen tags
  let hit = null;
  for (const t of state.nodeHitTargets) {
    if (mx >= t.x && mx <= t.x + t.w && my >= t.y && my <= t.y + t.h) {
      hit = t.id;
      break;
    }
  }
  if (hit !== state.hoveredNodeId) {
    state.hoveredNodeId = hit;
    renderFrame();
  }
});

function endDrag(e) {
  if (state.dragging && e.pointerId === state.pointerId) {
    state.dragging = false;
    state.pointerId = null;
  }
}

canvas.addEventListener("pointerup", endDrag);
canvas.addEventListener("pointercancel", endDrag);
canvas.addEventListener("pointerleave", () => {
  if (state.hoveredNodeId !== null) {
    state.hoveredNodeId = null;
    renderFrame();
  }
});

canvas.addEventListener("dblclick", () => {
  state.rotX = 0.24;
  state.rotY = -0.34;
  state.velX = 0;
  state.velY = 0;
  renderFrame();
});

canvas.addEventListener("keydown", (e) => {
  const step = 0.14;
  if (e.key === "ArrowLeft") {
    e.preventDefault();
    state.rotY -= step;
    renderFrame();
  } else if (e.key === "ArrowRight") {
    e.preventDefault();
    state.rotY += step;
    renderFrame();
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    state.rotX = clamp(state.rotX - step, -1.15, 1.15);
    renderFrame();
  } else if (e.key === "ArrowDown") {
    e.preventDefault();
    state.rotX = clamp(state.rotX + step, -1.15, 1.15);
    renderFrame();
  } else if (e.key >= "1" && e.key <= "4") {
    selectCase(Number(e.key) - 1);
  }
});

folioNav.addEventListener("click", (e) => {
  const btn = e.target.closest(".folio-btn");
  if (!btn || !btn.dataset.case) return;
  selectCase(btn.dataset.case);
});

ampSlider.addEventListener("input", () => {
  state.feedAmp = clamp(Number(ampSlider.value) / 100, 0, 1);
  updateControlsDOM();
  renderFrame();
});

lampButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    setLampMode(btn.dataset.lamp);
    renderFrame();
  });
});

reducedMotionQuery.addEventListener("change", (e) => {
  state.reducedMotion = e.matches;
  renderFrame();
});

const resizeObserver = new ResizeObserver(() => resizeCanvas());
resizeObserver.observe(canvasFrame);

/* ---------- Public Dream Harness API ---------- */

window.__dreamApi = {
  id: "v1-projection-cave",
  selectCase(id) {
    selectCase(id, true);
    return this.getMetrics();
  },
  setInteractiveDemoState() {
    state.rotY = 0.74;
    state.rotX = 0.42;
    state.velX = 0;
    state.velY = 0;
    state.feedAmp = 0.78;
    setLampMode("all", true);
    updateControlsDOM();
    renderFrame();
    return this.getMetrics();
  },
  getMetrics() {
    if (!state.lastMetrics) renderFrame();
    return {
      ...state.lastMetrics,
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      overflowX: document.documentElement.scrollWidth > window.innerWidth
    };
  }
};

/* ---------- Boot ---------- */

updateCaseDOM();
updateControlsDOM();
resizeCanvas();

// Re-render once Google Fonts finish loading so canvas typography uses Instrument Serif & DM Mono cleanly
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => renderFrame());
}

if (rafId) cancelAnimationFrame(rafId);
rafId = requestAnimationFrame(tick);
