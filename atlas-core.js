/**
 * Synergy Living Systems Atlas — pure deterministic geometry, layout morphing,
 * causal graph traversal, camera framing, hit-testing, and invariant validation.
 *
 * Pure ES module · zero DOM dependencies · node-testable & property-testable.
 */

const TAU = Math.PI * 2;
const DEG = Math.PI / 180;

export const LAYOUT_MODES = Object.freeze(["chrysalis", "radial", "flow"]);

export function clamp(value, min, max) {
  if (!Number.isFinite(value)) return min;
  if (value < min) return min;
  if (value > max) return max;
  return value;
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function easeInOutCubic(t) {
  const x = clamp(t, 0, 1);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

/**
 * Mix two hex colors (#rrggbb) linearly by t in [0, 1].
 */
export function mixHex(hexA, hexB, t) {
  const k = clamp(t, 0, 1);
  const parse = (hex) => {
    const clean = String(hex || "#000000").replace("#", "");
    const full = clean.length === 3
      ? clean.split("").map((c) => c + c).join("")
      : clean.padEnd(6, "0").slice(0, 6);
    return [
      parseInt(full.slice(0, 2), 16),
      parseInt(full.slice(2, 4), 16),
      parseInt(full.slice(4, 6), 16)
    ];
  };
  const [r1, g1, b1] = parse(hexA);
  const [r2, g2, b2] = parse(hexB);
  const r = Math.round(lerp(r1, r2, k));
  const g = Math.round(lerp(g1, g2, k));
  const b = Math.round(lerp(b1, b2, k));
  return `#${[r, g, b].map((c) => c.toString(16).padStart(2, "0")).join("")}`;
}

export function hexToRgba(hex, alpha = 1) {
  const clean = String(hex || "#000000").replace("#", "");
  const full = clean.length === 3
    ? clean.split("").map((c) => c + c).join("")
    : clean.padEnd(6, "0").slice(0, 6);
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${clamp(alpha, 0, 1).toFixed(3)})`;
}

/**
 * Pure parametric butterfly wing outline & inner domain contour curves.
 * Returns normalized world-space points centered on (0, 0) in [-1, 1] scale.
 */
export function computeWingContours(scaleX = 460, scaleY = 300) {
  const buildSide = (dir) => {
    // Upper forewing + waist + lower hindwing graceful botanical silhouette
    const outline = [
      [dir * 0.04, -0.05],
      [dir * 0.16, -0.22],
      [dir * 0.34, -0.58],
      [dir * 0.58, -0.88],
      [dir * 0.86, -0.98],
      [dir * 1.00, -0.82],
      [dir * 0.97, -0.44],
      [dir * 0.89, -0.10],
      [dir * 0.84, 0.14],
      [dir * 0.72, 0.28],
      [dir * 0.86, 0.48],
      [dir * 0.84, 0.78],
      [dir * 0.64, 0.96],
      [dir * 0.38, 0.86],
      [dir * 0.18, 0.56],
      [dir * 0.09, 0.24],
      [dir * 0.04, 0.07]
    ].map(([x, y]) => ({ x: x * scaleX, y: y * scaleY }));

    // Inner organic vein dividers separating the 3 domains on each wing
    const upperVein = [
      [dir * 0.06, -0.03],
      [dir * 0.30, -0.09],
      [dir * 0.58, -0.14],
      [dir * 0.89, -0.10]
    ].map(([x, y]) => ({ x: x * scaleX, y: y * scaleY }));

    const lowerVein = [
      [dir * 0.06, 0.05],
      [dir * 0.28, 0.13],
      [dir * 0.52, 0.22],
      [dir * 0.72, 0.28]
    ].map(([x, y]) => ({ x: x * scaleX, y: y * scaleY }));

    return { outline, upperVein, lowerVein };
  };

  return {
    left: buildSide(-1),
    right: buildSide(1)
  };
}

/**
 * Deterministic Chrysalis (Butterfly Field) layout.
 * Left wing: Ecology (top), Power (mid), Perception (bottom).
 * Right wing: Technology (top), Culture (mid), Knowing (bottom).
 * Depth 0 = inner thorax (root causes / leverage points); Depth 1 = outer wingtips (symptoms / outcomes).
 */
export function chrysalisLayout(nodes, domains, { width = 960, height = 640 } = {}) {
  const domainMap = new Map(domains.map((d) => [d.id, d]));
  const scaleX = width * 0.44;
  const scaleY = height * 0.43;
  const positions = new Map();

  // Sector angular bands per wing slot (degrees, right wing; left mirrors across Y axis)
  const slotBands = [
    { start: -64, end: -16, rMin: 0.22, rMax: 0.92, yBias: -0.06 }, // top (Ecology / Technology)
    { start: -9, end: 18, rMin: 0.20, rMax: 0.82, yBias: 0.01 },   // mid (Power / Culture)
    { start: 26, end: 68, rMin: 0.22, rMax: 0.85, yBias: 0.05 }    // bottom (Perception / Knowing)
  ];

  for (const node of nodes) {
    const dom = domainMap.get(node.domain);
    if (!dom) continue;
    const band = slotBands[dom.slot] || slotBands[1];
    const dir = dom.wing === "left" ? -1 : 1;
    const depth = clamp(node.depth, 0.1, 0.96);
    const lane = clamp(node.lane, 0.08, 0.92);

    const deg = lerp(band.start, band.end, lane);
    const rad = deg * DEG;
    const radius = lerp(band.rMin, band.rMax, depth);

    // Gentle organic butterfly waist expansion toward wingtips
    const wingLift = dom.slot === 0 ? 1.04 : dom.slot === 2 ? 0.97 : 0.93;
    const x = dir * Math.cos(rad) * radius * scaleX * wingLift;
    const y = (Math.sin(rad) * radius + band.yBias) * scaleY * 1.06;

    positions.set(node.id, {
      x: Number(x.toFixed(2)),
      y: Number(y.toFixed(2)),
      domain: dom.id,
      depth
    });
  }

  return relaxCollisions(positions, 58, 12);
}

/**
 * Deterministic Radial Atlas layout (concentric radial rings inspired by kvnloo/radial-atlas).
 * Inner ring = root drivers; outer ring = visible outcomes, cleanly partitioned into 6 sectors.
 */
export function radialLayout(nodes, domains, { width = 960, height = 640 } = {}) {
  const domainMap = new Map(domains.map((d) => [d.id, d]));
  const maxR = Math.min(width, height) * 0.43;
  const minR = maxR * 0.26;
  const positions = new Map();

  // Evenly distribute the 6 domains around the full 360° circle
  const order = ["ecology", "technology", "culture", "knowing", "perception", "power"];
  const sectorMap = new Map();
  order.forEach((id, idx) => {
    const start = -Math.PI / 2 - Math.PI / 6 + (idx * TAU) / order.length;
    sectorMap.set(id, { start, span: TAU / order.length });
  });

  for (const node of nodes) {
    const dom = domainMap.get(node.domain);
    const sector = sectorMap.get(node.domain);
    if (!dom || !sector) continue;
    const depth = clamp(node.depth, 0.1, 0.96);
    const lane = clamp(node.lane, 0.1, 0.9);
    const pad = 0.13;
    const angle = sector.start + sector.span * lerp(pad, 1 - pad, lane);
    const r = lerp(minR, maxR, depth);
    positions.set(node.id, {
      x: Number((Math.cos(angle) * r).toFixed(2)),
      y: Number((Math.sin(angle) * r).toFixed(2)),
      domain: dom.id,
      depth
    });
  }

  return relaxCollisions(positions, 54, 12);
}

/**
 * Deterministic Causal Flow layout (left-to-right causality: Root Drivers → Mechanisms → Outcomes).
 * Rows correspond to the 6 domains so cross-domain filaments read like a living river diagram.
 */
export function flowLayout(nodes, domains, { width = 960, height = 640 } = {}) {
  const rowOrder = ["ecology", "power", "perception", "technology", "culture", "knowing"];
  const rowIndex = new Map(rowOrder.map((id, i) => [id, i]));
  const spanX = width * 0.80;
  const spanY = height * 0.78;
  const positions = new Map();

  for (const node of nodes) {
    const row = rowIndex.get(node.domain) ?? 0;
    const depth = clamp(node.depth, 0.1, 0.96);
    const lane = clamp(node.lane, 0.1, 0.9);
    const x = lerp(-spanX / 2, spanX / 2, depth);
    const baseY = lerp(-spanY / 2, spanY / 2, row / Math.max(1, rowOrder.length - 1));
    const jitterY = (lane - 0.5) * (spanY / rowOrder.length) * 0.42;
    positions.set(node.id, {
      x: Number(x.toFixed(2)),
      y: Number((baseY + jitterY).toFixed(2)),
      domain: node.domain,
      depth
    });
  }

  return relaxCollisions(positions, 54, 10);
}

/**
 * Pure deterministic collision relaxation so labels/nodes never pile onto one point.
 */
export function relaxCollisions(positions, minDist = 54, iterations = 10) {
  const entries = [...positions.entries()].map(([id, p]) => ({ id, ...p }));
  for (let step = 0; step < iterations; step += 1) {
    for (let i = 0; i < entries.length; i += 1) {
      for (let j = i + 1; j < entries.length; j += 1) {
        const a = entries[i];
        const b = entries[j];
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        let dist = Math.hypot(dx, dy);
        if (dist === 0) {
          dx = 1;
          dy = 0;
          dist = 1;
        }
        if (dist < minDist) {
          const push = (minDist - dist) * 0.35;
          const nx = dx / dist;
          const ny = dy / dist;
          a.x -= nx * push;
          a.y -= ny * push;
          b.x += nx * push;
          b.y += ny * push;
        }
      }
    }
  }
  const out = new Map();
  for (const e of entries) {
    out.set(e.id, {
      x: Number(e.x.toFixed(2)),
      y: Number(e.y.toFixed(2)),
      domain: e.domain,
      depth: e.depth
    });
  }
  return out;
}

/**
 * Compute layout by mode name.
 */
export function computeLayout(mode, nodes, domains, dims = {}) {
  if (mode === "radial") return radialLayout(nodes, domains, dims);
  if (mode === "flow") return flowLayout(nodes, domains, dims);
  return chrysalisLayout(nodes, domains, dims);
}

/**
 * Smoothly interpolate between two position maps at progress t in [0, 1].
 */
export function interpolatePositions(posA, posB, t) {
  const k = easeInOutCubic(t);
  const out = new Map();
  for (const [id, a] of posA.entries()) {
    const b = posB.get(id) || a;
    out.set(id, {
      x: lerp(a.x, b.x, k),
      y: lerp(a.y, b.y, k),
      domain: b.domain ?? a.domain,
      depth: b.depth ?? a.depth
    });
  }
  return out;
}

/**
 * Return the active display copy and polarity state for a node at morph value p in [0, 1].
 * p = 0 → pure Fracture (Metacrisis); p = 1 → pure Synergy (A More Livable World).
 */
export function nodeAtPolarity(node, polarity = 0) {
  const p = clamp(polarity, 0, 1);
  const side = p >= 0.5 ? "synergy" : "fracture";
  const primary = side === "synergy" ? node.synergy : node.fracture;
  const mirror = side === "synergy" ? node.fracture : node.synergy;
  const phaseLabel = p < 0.35 ? "Fracture" : p > 0.65 ? "Synergy" : "Chrysalis";
  const depthBand = node.depth < 0.34 ? "Root cause" : node.depth < 0.72 ? "Mechanism" : "Outcome";
  const synergyDepthBand = node.depth < 0.34 ? "Core lever" : node.depth < 0.72 ? "System shift" : "Living outcome";
  return {
    side,
    polarity: p,
    phaseLabel,
    title: primary.title,
    summary: primary.summary,
    mirrorTitle: mirror.title,
    mirrorSummary: mirror.summary,
    signal: node.fracture.signal,
    lever: node.synergy.lever,
    depthBand: side === "synergy" ? synergyDepthBand : depthBand
  };
}

/**
 * Build upstream (causes), downstream (cascades), and incident edges for a node.
 */
export function buildCausalNeighborhood(nodeId, edges) {
  const upstream = [];
  const downstream = [];
  const incident = [];
  const neighborIds = new Set();

  for (const edge of edges) {
    if (edge.to === nodeId) {
      upstream.push(edge);
      incident.push(edge);
      neighborIds.add(edge.from);
    } else if (edge.from === nodeId) {
      downstream.push(edge);
      incident.push(edge);
      neighborIds.add(edge.to);
    }
  }

  return {
    nodeId,
    upstream,
    downstream,
    incident,
    neighborIds,
    degree: incident.length
  };
}

/**
 * Filter nodes by domain, search text, or linked Synergy evidence briefings.
 */
export function filterAtlasNodes(nodes, { domain = "all", query = "", briefOnly = false } = {}) {
  const q = String(query || "").trim().toLowerCase();
  const matched = new Set();
  for (const node of nodes) {
    if (domain && domain !== "all" && node.domain !== domain) continue;
    if (briefOnly && (!Array.isArray(node.articles) || node.articles.length === 0)) continue;
    if (q) {
      const hay = [
        node.id,
        node.domain,
        node.fracture.title,
        node.fracture.summary,
        node.fracture.signal,
        node.synergy.title,
        node.synergy.summary,
        node.synergy.lever
      ]
        .join(" ")
        .toLowerCase();
      if (!hay.includes(q)) continue;
    }
    matched.add(node.id);
  }
  return matched;
}

/**
 * World-space hit testing with generous touch-friendly radius.
 */
export function hitTestNode(worldX, worldY, positions, { scale = 1, hitPx = 28, filterSet = null } = {}) {
  const worldRadius = hitPx / Math.max(0.35, scale);
  let bestId = null;
  let bestDist = worldRadius;

  for (const [id, pos] of positions.entries()) {
    if (filterSet && filterSet.size > 0 && !filterSet.has(id)) continue;
    const dist = Math.hypot(worldX - pos.x, worldY - pos.y);
    if (dist <= bestDist) {
      bestDist = dist;
      bestId = id;
    }
  }
  return bestId;
}

/**
 * Compute camera framing (x, y, scale) so all positions fit comfortably inside (viewW, viewH).
 */
export function computeCameraFit(positions, viewW, viewH, padding = 68) {
  const w = Math.max(120, Number(viewW) || 960);
  const h = Math.max(120, Number(viewH) || 640);
  if (!positions || positions.size === 0) return { x: 0, y: 0, scale: 1 };

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const pos of positions.values()) {
    if (pos.x < minX) minX = pos.x;
    if (pos.x > maxX) maxX = pos.x;
    if (pos.y < minY) minY = pos.y;
    if (pos.y > maxY) maxY = pos.y;
  }

  const spanX = Math.max(80, maxX - minX);
  const spanY = Math.max(80, maxY - minY);
  const availW = Math.max(80, w - padding * 2);
  const availH = Math.max(80, h - padding * 2);
  const scale = clamp(Math.min(availW / spanX, availH / spanY), 0.42, 1.55);

  return {
    x: (minX + maxX) / 2,
    y: (minY + maxY) / 2,
    scale: Number(scale.toFixed(4))
  };
}

export function clampCamera(cam, { minScale = 0.4, maxScale = 2.6, maxPan = 620 } = {}) {
  return {
    x: clamp(cam.x, -maxPan, maxPan),
    y: clamp(cam.y, -maxPan, maxPan),
    scale: clamp(cam.scale, minScale, maxScale)
  };
}

/**
 * Invariant validator for CI & unit tests: ensures every node, domain, edge,
 * guided thread, and linked Synergy article is structurally sound.
 */
export function validateAtlasGraph({ domains, nodes, edges, threads = [], articles = [] }) {
  const errors = [];
  const domainIds = new Set(domains.map((d) => d.id));
  const nodeIds = new Set();
  const articleIds = new Set(articles.map((a) => a.id));
  const linkedArticles = new Set();

  if (domains.length !== 6) errors.push(`expected 6 domains, got ${domains.length}`);

  for (const node of nodes) {
    if (!node.id) errors.push("node missing id");
    if (nodeIds.has(node.id)) errors.push(`duplicate node id: ${node.id}`);
    nodeIds.add(node.id);
    if (!domainIds.has(node.domain)) errors.push(`node ${node.id} unknown domain ${node.domain}`);
    if (!(node.depth >= 0 && node.depth <= 1)) errors.push(`node ${node.id} invalid depth ${node.depth}`);
    if (!node.fracture?.title || !node.fracture?.summary) errors.push(`node ${node.id} incomplete fracture`);
    if (!node.synergy?.title || !node.synergy?.summary || !node.synergy?.lever) {
      errors.push(`node ${node.id} incomplete synergy`);
    }
    for (const aid of node.articles || []) {
      if (articleIds.size > 0 && !articleIds.has(aid)) {
        errors.push(`node ${node.id} links unknown article ${aid}`);
      }
      linkedArticles.add(aid);
    }
  }

  for (const edge of edges) {
    if (!nodeIds.has(edge.from)) errors.push(`edge unknown from: ${edge.from}`);
    if (!nodeIds.has(edge.to)) errors.push(`edge unknown to: ${edge.to}`);
    if (edge.from === edge.to) errors.push(`self-loop edge on ${edge.from}`);
    if (!edge.why) errors.push(`edge ${edge.from}->${edge.to} missing why`);
  }

  for (const thread of threads) {
    if (!thread.id || !thread.title) errors.push("thread missing id/title");
    if (!Array.isArray(thread.steps) || thread.steps.length < 3) {
      errors.push(`thread ${thread.id} needs >= 3 steps`);
    }
    for (const step of thread.steps || []) {
      if (!nodeIds.has(step)) errors.push(`thread ${thread.id} unknown step ${step}`);
    }
  }

  if (articleIds.size > 0) {
    for (const aid of articleIds) {
      if (!linkedArticles.has(aid)) errors.push(`article ${aid} is not linked to any atlas node`);
    }
  }

  return {
    ok: errors.length === 0,
    errors,
    counts: {
      domains: domains.length,
      nodes: nodes.length,
      edges: edges.length,
      threads: threads.length,
      linkedArticles: linkedArticles.size
    }
  };
}
