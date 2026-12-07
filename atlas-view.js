/**
 * Synergy Living Systems Atlas — interactive 2D Canvas observatory,
 * Chrysalis polarity morphing, multi-layout spring physics, causal filament
 * animation, guided documentary threads, editorial inspector, and opt-in
 * harmonic micro-foley.
 *
 * CSP-safe vanilla ES module · zero external dependencies.
 */

import { ATLAS_DOMAINS, ATLAS_NODES, ATLAS_EDGES, ATLAS_THREADS } from "./atlas-data.js";
import {
  LAYOUT_MODES,
  clamp,
  lerp,
  easeInOutCubic,
  mixHex,
  hexToRgba,
  computeWingContours,
  computeLayout,
  interpolatePositions,
  nodeAtPolarity,
  buildCausalNeighborhood,
  filterAtlasNodes,
  hitTestNode,
  computeCameraFit,
  clampCamera
} from "./atlas-core.js";
import { diversityStats, escapeHtml } from "./perspectives.js";

const DOMAIN_NOTES = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25]; // C4 pentatonic
const WORLD_W = 960;
const WORLD_H = 640;

function createHarmonicAudio() {
  let ctx = null;
  let enabled = false;

  function ensureContext() {
    if (ctx) return ctx;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    ctx = new AudioCtx();
    return ctx;
  }

  function playTone(freq, { duration = 0.24, gain = 0.045, type = "sine" } = {}) {
    if (!enabled) return;
    const ac = ensureContext();
    if (!ac) return;
    if (ac.state === "suspended") ac.resume().catch(() => {});
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const amp = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    amp.gain.setValueAtTime(0.0001, now);
    amp.gain.exponentialRampToValueAtTime(gain, now + 0.018);
    amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(amp);
    amp.connect(ac.destination);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  return {
    isEnabled: () => enabled,
    setEnabled(next) {
      enabled = Boolean(next);
      if (enabled) playTone(392, { duration: 0.22, gain: 0.038 });
    },
    chimeNode(domainIndex, polarity) {
      const base = DOMAIN_NOTES[Math.abs(domainIndex) % DOMAIN_NOTES.length];
      const freq = base * (1 + polarity * 0.25);
      playTone(freq, { duration: 0.28, gain: 0.042, type: "triangle" });
      playTone(freq * 1.5, { duration: 0.34, gain: 0.016, type: "sine" });
    },
    chimeMorph(polarity) {
      const root = polarity > 0.5 ? 329.63 : 261.63;
      playTone(root, { duration: 0.32, gain: 0.035, type: "sine" });
      playTone(root * 1.25, { duration: 0.38, gain: 0.022, type: "triangle" });
    }
  };
}

function pulseHaptic(ms = 8) {
  if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
    try {
      navigator.vibrate(ms);
    } catch {
      // ignore unsupported environments
    }
  }
}

function drawSmoothClosedCurve(ctx, points) {
  if (points.length < 3) return;
  ctx.beginPath();
  const len = points.length;
  const firstMidX = (points[len - 1].x + points[0].x) / 2;
  const firstMidY = (points[len - 1].y + points[0].y) / 2;
  ctx.moveTo(firstMidX, firstMidY);
  for (let i = 0; i < len; i += 1) {
    const curr = points[i];
    const next = points[(i + 1) % len];
    ctx.quadraticCurveTo(curr.x, curr.y, (curr.x + next.x) / 2, (curr.y + next.y) / 2);
  }
  ctx.closePath();
}

function drawSmoothOpenCurve(ctx, points) {
  if (points.length < 2) return;
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (let i = 1; i < points.length - 1; i += 1) {
    const midX = (points[i].x + points[i + 1].x) / 2;
    const midY = (points[i].y + points[i + 1].y) / 2;
    ctx.quadraticCurveTo(points[i].x, points[i].y, midX, midY);
  }
  const last = points[points.length - 1];
  ctx.lineTo(last.x, last.y);
}

function quadPoint(p0, cp, p1, t) {
  const mt = 1 - t;
  return {
    x: mt * mt * p0.x + 2 * mt * t * cp.x + t * t * p1.x,
    y: mt * mt * p0.y + 2 * mt * t * cp.y + t * t * p1.y
  };
}

function edgeControlPoint(a, b, layout) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const dist = Math.hypot(dx, dy) || 1;
  // Pull cross-wing filaments gracefully through the central thorax in Chrysalis mode
  if (layout === "chrysalis" && Math.sign(a.x) !== Math.sign(b.x)) {
    return { x: mx * 0.25, y: my * 0.42 };
  }
  const bend = Math.min(54, dist * 0.16);
  const nx = -dy / dist;
  const ny = dx / dist;
  return { x: mx + nx * bend, y: my + ny * bend };
}

export function setupSystemsAtlas({
  root,
  articles = [],
  onOpenArticle = () => {},
  onMoodHint = () => {}
} = {}) {
  if (!root) return null;

  const canvas = root.querySelector("#atlas-canvas");
  const stage = root.querySelector("#atlas-stage");
  const inspector = root.querySelector("#atlas-inspector");
  const polaritySlider = root.querySelector("#atlas-polarity-slider");
  const polarityReadout = root.querySelector("#atlas-polarity-readout");
  const polarityButtons = [...root.querySelectorAll("[data-atlas-polarity]")];
  const layoutButtons = [...root.querySelectorAll("[data-atlas-layout]")];
  const domainChips = [...root.querySelectorAll("[data-atlas-domain]")];
  const searchInput = root.querySelector("#atlas-search");
  const briefOnlyToggle = root.querySelector("#atlas-brief-only");
  const themeToggle = root.querySelector("#atlas-theme-toggle");
  const soundToggle = root.querySelector("#atlas-sound-toggle");
  const immerseToggle = root.querySelector("#atlas-immerse-toggle");
  const zoomInBtn = root.querySelector("#atlas-zoom-in");
  const zoomOutBtn = root.querySelector("#atlas-zoom-out");
  const resetBtn = root.querySelector("#atlas-reset");
  const threadBanner = root.querySelector("#atlas-thread-banner");
  const statusEl = root.querySelector("#atlas-live-status");
  const dirList = root.querySelector("#atlas-directory-list");

  if (!canvas || !stage || !inspector) return null;

  const ctx = canvas.getContext("2d");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const audio = createHarmonicAudio();

  const domainMap = new Map(ATLAS_DOMAINS.map((d, index) => [d.id, { ...d, index }]));
  const nodeMap = new Map(ATLAS_NODES.map((n) => [n.id, n]));
  const articleMap = new Map(articles.map((a) => [a.id, a]));
  const contours = computeWingContours(WORLD_W * 0.45, WORLD_H * 0.44);

  // Precompute all 3 layouts deterministically
  const layoutCache = {
    chrysalis: computeLayout("chrysalis", ATLAS_NODES, ATLAS_DOMAINS, { width: WORLD_W, height: WORLD_H }),
    radial: computeLayout("radial", ATLAS_NODES, ATLAS_DOMAINS, { width: WORLD_W, height: WORLD_H }),
    flow: computeLayout("flow", ATLAS_NODES, ATLAS_DOMAINS, { width: WORLD_W, height: WORLD_H })
  };

  let width = 800;
  let height = 560;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  let layout = "chrysalis";
  let prevPositions = layoutCache.chrysalis;
  let targetPositions = layoutCache.chrysalis;
  let currentPositions = layoutCache.chrysalis;
  let layoutMorph = 1;

  let polarity = 0; // 0 = Fracture, 1 = Synergy
  let targetPolarity = 0;
  let theme = "paper"; // "paper" | "night"
  let activeDomain = "all";
  let searchQuery = "";
  let briefOnly = false;
  let filteredIds = filterAtlasNodes(ATLAS_NODES);

  let selectedId = null;
  let hoveredId = null;
  let activeThread = null;
  let threadStepIndex = 0;

  let camera = { x: 0, y: 0, scale: 0.9 };
  let targetCamera = { x: 0, y: 0, scale: 0.9 };

  let rafId = null;
  let lastTime = 0;
  let clock = 0;
  let destroyed = false;

  // Pointer & pinch tracking
  const activePointers = new Map();
  let dragState = null;
  let pinchState = null;

  function worldToScreen(wx, wy) {
    return {
      x: (wx - camera.x) * camera.scale + width / 2,
      y: (wy - camera.y) * camera.scale + height / 2
    };
  }

  function screenToWorld(sx, sy) {
    return {
      x: (sx - width / 2) / camera.scale + camera.x,
      y: (sy - height / 2) / camera.scale + camera.y
    };
  }

  function activeDomainColor(domainId, pol = polarity) {
    const dom = domainMap.get(domainId);
    if (!dom) return "#e5522d";
    if (theme === "paper") return mixHex(dom.paperFracture, dom.paperSynergy, pol);
    return mixHex(dom.fractureColor, dom.synergyColor, pol);
  }

  function layoutWorldBounds() {
    if (layout === "chrysalis") {
      return { minX: -468, maxX: 468, minY: -302, maxY: 306 };
    }
    if (layout === "radial") {
      const r = Math.min(WORLD_W, WORLD_H) * 0.44 + 56;
      return { minX: -r, maxX: r, minY: -r, maxY: r };
    }
    return { minX: -475, maxX: 430, minY: -292, maxY: 282 };
  }

  function fitCamera(immediate = false) {
    const b = layoutWorldBounds();
    const padX = width < 520 ? 18 : 34;
    const padY = width < 520 ? 28 : 36;
    const spanX = b.maxX - b.minX;
    const spanY = b.maxY - b.minY;
    const availW = Math.max(100, width - padX * 2);
    const availH = Math.max(100, height - padY * 2 - 14);
    const scale = clamp(Math.min(availW / spanX, availH / spanY), 0.34, 1.35);
    targetCamera = clampCamera({
      x: (b.minX + b.maxX) / 2,
      y: (b.minY + b.maxY) / 2 + 6,
      scale: Number(scale.toFixed(4))
    });
    if (immediate || prefersReducedMotion.matches) {
      camera = { ...targetCamera };
    }
  }

  function focusNodeCamera(nodeId) {
    const pos = targetPositions.get(nodeId);
    if (!pos) return;
    const b = layoutWorldBounds();
    const fitScale = clamp(Math.min((width - 60) / (b.maxX - b.minX), (height - 70) / (b.maxY - b.minY)), 0.36, 1.25);
    const focusScale = clamp(Math.max(fitScale * 1.36, width < 520 ? 0.78 : 1.08), 0.65, 1.75);
    targetCamera = clampCamera({
      x: pos.x * 0.84,
      y: pos.y * 0.84,
      scale: focusScale
    });
    if (prefersReducedMotion.matches) {
      camera = { ...targetCamera };
    }
  }

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    width = Math.max(260, Math.floor(rect.width));
    height = Math.max(280, Math.floor(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    if (!selectedId) fitCamera(true);
    draw();
  }

  function announce(text) {
    if (statusEl) statusEl.textContent = text;
  }

  function updatePolarityUI() {
    const pct = Math.round(targetPolarity * 100);
    if (polaritySlider && Number(polaritySlider.value) !== pct) {
      polaritySlider.value = String(pct);
    }
    const modeName = targetPolarity < 0.35
      ? "Fracture · Metacrisis"
      : targetPolarity > 0.65
        ? "Synergy · Livable World"
        : "Chrysalis · Transition";
    if (polarityReadout) {
      polarityReadout.textContent = `${modeName} (${pct}%)`;
    }
    polarityButtons.forEach((btn) => {
      const target = Number(btn.dataset.atlasPolarity);
      const isCurrent = Math.abs(target - targetPolarity) < 0.22;
      btn.classList.toggle("is-active", isCurrent);
      btn.setAttribute("aria-pressed", String(isCurrent));
    });
    root.dataset.polarity = targetPolarity < 0.35 ? "fracture" : targetPolarity > 0.65 ? "synergy" : "bridge";
  }

  function updateLayoutUI() {
    layoutButtons.forEach((btn) => {
      const on = btn.dataset.atlasLayout === layout;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
    root.dataset.layout = layout;
  }

  function updateDomainUI() {
    domainChips.forEach((chip) => {
      const on = chip.dataset.atlasDomain === activeDomain;
      chip.classList.toggle("is-active", on);
      chip.setAttribute("aria-pressed", String(on));
    });
  }

  function updateThemeUI() {
    root.dataset.atlasTheme = theme;
    if (themeToggle) {
      themeToggle.textContent = theme === "paper" ? "Night ink" : "Paper ink";
      themeToggle.setAttribute("aria-pressed", String(theme === "night"));
    }
  }

  function renderThreadBanner() {
    if (!threadBanner) return;
    if (!activeThread) {
      threadBanner.hidden = true;
      threadBanner.innerHTML = "";
      return;
    }
    const total = activeThread.steps.length;
    const stepNum = threadStepIndex + 1;
    const stepNode = nodeMap.get(activeThread.steps[threadStepIndex]);
    const state = stepNode ? nodeAtPolarity(stepNode, targetPolarity) : null;
    threadBanner.hidden = false;
    threadBanner.innerHTML = `
      <div class="atlas-thread-meta">
        <span class="atlas-thread-kicker">${escapeHtml(activeThread.kicker)} · Step ${stepNum} of ${total}</span>
        <strong>${escapeHtml(activeThread.title)}${state ? ` — ${escapeHtml(state.title)}` : ""}</strong>
      </div>
      <div class="atlas-thread-controls">
        <button type="button" class="atlas-mini-btn" data-thread-nav="prev" ${threadStepIndex === 0 ? "disabled" : ""}>← Prev</button>
        <button type="button" class="atlas-mini-btn is-accent" data-thread-nav="next">${stepNum < total ? "Next step →" : "Flip to Synergy ✦"}</button>
        <button type="button" class="atlas-mini-btn" data-thread-nav="exit" aria-label="Exit guided thread">Exit</button>
      </div>
    `;
  }

  function renderInspector() {
    if (!selectedId) {
      const polLabel = targetPolarity >= 0.5 ? "Synergy · A More Livable World" : "Fracture · The Interconnected Crisis";
      const totalLinked = ATLAS_NODES.filter((n) => n.articles.length > 0).length;
      const threadCards = ATLAS_THREADS.map(
        (t) => `
          <button type="button" class="atlas-thread-card" data-start-thread="${escapeHtml(t.id)}">
            <span class="atlas-thread-card-kicker">${escapeHtml(t.kicker)} · ${t.steps.length} stops</span>
            <strong>${escapeHtml(t.title)}</strong>
            <p>${escapeHtml(t.summary)}</p>
          </button>
        `
      ).join("");

      const topAnchors = [
        "perverse-incentives",
        "contested-corridors",
        "urban-heat-islands",
        "craving-attention-hijack",
        "fluent-illusion",
        "shared-reality-breakdown"
      ]
        .map((id) => nodeMap.get(id))
        .filter(Boolean)
        .map((n) => {
          const st = nodeAtPolarity(n, targetPolarity);
          const dom = domainMap.get(n.domain);
          return `<button type="button" class="atlas-anchor-pill" data-select-node="${escapeHtml(n.id)}"><span>${escapeHtml(dom?.name || "")}</span>${escapeHtml(st.title)}</button>`;
        })
        .join("");

      inspector.innerHTML = `
        <div class="atlas-insp-head">
          <p class="atlas-insp-eyebrow">${escapeHtml(polLabel)}</p>
          <h3>See the whole system. Then open the primary sources.</h3>
          <p class="atlas-insp-copy">
            Thirty-six living patterns across six interconnected domains. Scrub between <strong>Fracture</strong> and <strong>Synergy</strong> to see each crisis beside the human-scale lever that heals it. ${totalLinked} nodes link straight into Synergy's multi-source evidence seminars.
          </p>
        </div>

        <div class="atlas-insp-section">
          <h4>Walk a guided thread</h4>
          <div class="atlas-thread-grid">${threadCards}</div>
        </div>

        <div class="atlas-insp-section">
          <h4>Jump to an evidence hub</h4>
          <div class="atlas-anchor-row">${topAnchors}</div>
        </div>

        <p class="atlas-insp-hint">
          Drag to pan · Scroll or pinch to zoom · Press <code>M</code> to morph polarity · <code>1</code>/<code>2</code>/<code>3</code> to switch layouts.
        </p>
      `;
      return;
    }

    const node = nodeMap.get(selectedId);
    if (!node) return;
    const dom = domainMap.get(node.domain);
    const st = nodeAtPolarity(node, targetPolarity);
    const hood = buildCausalNeighborhood(node.id, ATLAS_EDGES);
    const flipTarget = st.side === "synergy" ? 0 : 1;
    const flipLabel = st.side === "synergy" ? "View Fracture root" : "Shift to Synergy counterpart";

    const renderEdgeList = (edges, dir) => {
      if (!edges.length) return `<p class="atlas-empty-rel">At the ${dir === "up" ? "root edge" : "outer rim"} of this map.</p>`;
      return `<ul class="atlas-rel-list">${edges
        .map((edge) => {
          const peerId = dir === "up" ? edge.from : edge.to;
          const peer = nodeMap.get(peerId);
          if (!peer) return "";
          const peerState = nodeAtPolarity(peer, targetPolarity);
          const peerDom = domainMap.get(peer.domain);
          const whyText = st.side === "synergy" && edge.synergyWhy ? edge.synergyWhy : edge.why;
          return `
            <li>
              <button type="button" class="atlas-rel-btn" data-select-node="${escapeHtml(peer.id)}">
                <span class="atlas-rel-top">
                  <strong>${escapeHtml(peerState.title)}</strong>
                  <em>${escapeHtml(peerDom?.name || "")} · ${escapeHtml(edge.relation)}</em>
                </span>
                <span class="atlas-rel-why">${escapeHtml(whyText)}</span>
              </button>
            </li>
          `;
        })
        .join("")}</ul>`;
    };

    const linkedArticles = (node.articles || [])
      .map((aid) => articleMap.get(aid))
      .filter(Boolean);

    const briefsMarkup = linkedArticles.length
      ? `
        <div class="atlas-insp-section">
          <h4>Linked primary-source briefings (${linkedArticles.length})</h4>
          <div class="atlas-brief-stack">
            ${linkedArticles
              .map((article) => {
                const div = diversityStats(article);
                return `
                  <button type="button" class="atlas-brief-card" data-open-brief="${escapeHtml(article.id)}">
                    <span class="atlas-brief-meta">${escapeHtml(article.label)} · ${div.lenses} ${div.lenses === 1 ? "lens" : "lenses"} · ${div.sources} sources</span>
                    <strong>${escapeHtml(article.title)}</strong>
                    <span class="atlas-brief-cta">Open 5-slide evidence seminar →</span>
                  </button>
                `;
              })
              .join("")}
          </div>
        </div>`
      : `
        <div class="atlas-insp-section">
          <p class="atlas-no-brief">No Synergy seminar published for this pattern yet — follow a connected thread below to open adjacent primary-source briefs.</p>
        </div>`;

    inspector.innerHTML = `
      <div class="atlas-insp-head">
        <div class="atlas-insp-badges">
          <span class="atlas-domain-badge" data-domain="${escapeHtml(node.domain)}">${escapeHtml(dom?.name || node.domain)}</span>
          <span class="atlas-depth-badge">${escapeHtml(st.depthBand)} · ${Math.round(node.depth * 100)}%</span>
          <button type="button" class="atlas-overview-link" data-atlas-overview="1">Overview</button>
        </div>
        <h3>${escapeHtml(st.title)}</h3>
        <p class="atlas-insp-copy">${escapeHtml(st.summary)}</p>

        <div class="atlas-lever-box">
          <span>Human-scale lever</span>
          <p>${escapeHtml(st.lever)}</p>
        </div>

        <button type="button" class="atlas-mirror-btn" data-flip-polarity="${flipTarget}">
          <span class="atlas-mirror-kicker">${escapeHtml(flipLabel)}</span>
          <strong>${escapeHtml(st.mirrorTitle)} →</strong>
        </button>
      </div>

      ${briefsMarkup}

      <div class="atlas-insp-section">
        <h4>Driven by (${hood.upstream.length})</h4>
        ${renderEdgeList(hood.upstream, "up")}
      </div>

      <div class="atlas-insp-section">
        <h4>Cascades into (${hood.downstream.length})</h4>
        ${renderEdgeList(hood.downstream, "down")}
      </div>
    `;
  }

  function renderDirectory() {
    if (!dirList) return;
    const byDomain = new Map(ATLAS_DOMAINS.map((d) => [d.id, []]));
    for (const node of ATLAS_NODES) {
      byDomain.get(node.domain)?.push(node);
    }
    dirList.innerHTML = ATLAS_DOMAINS.map((dom) => {
      const items = (byDomain.get(dom.id) || [])
        .map((n) => {
          const briefCount = n.articles.length;
          return `<li><button type="button" class="atlas-dir-item" data-select-node="${escapeHtml(n.id)}"><strong>${escapeHtml(n.fracture.title)}</strong> <span>↔ ${escapeHtml(n.synergy.title)}</span>${briefCount ? ` <em>${briefCount} brief${briefCount > 1 ? "s" : ""}</em>` : ""}</button></li>`;
        })
        .join("");
      return `<section class="atlas-dir-group"><h4>${escapeHtml(dom.name)}</h4><p>${escapeHtml(dom.axisNote)}</p><ul>${items}</ul></section>`;
    }).join("");
  }

  // ── RENDER LOOP (60fps smooth spring canvas) ──────────────────────────────
  function drawBackground(pol) {
    const isPaper = theme === "paper";
    const bgBase = isPaper
      ? mixHex("#f4f0e4", "#eff3eb", pol)
      : mixHex("#0b1320", "#08171c", pol);
    ctx.fillStyle = bgBase;
    ctx.fillRect(0, 0, width, height);

    // Warm organic radial atmosphere anchored at the living thorax
    const center = worldToScreen(0, 0);
    const haloR = Math.max(width, height) * 0.68;
    const grad = ctx.createRadialGradient(center.x, center.y, 12, center.x, center.y, haloR);
    if (isPaper) {
      const coreTint = mixHex("#e5a95e", "#76c9a5", pol);
      grad.addColorStop(0, hexToRgba(coreTint, 0.22));
      grad.addColorStop(0.55, hexToRgba(coreTint, 0.06));
      grad.addColorStop(1, "rgba(243, 239, 228, 0)");
    } else {
      const coreTint = mixHex("#e5522d", "#4fc3a1", pol);
      const midTint = mixHex("#d99b38", "#4ea8de", pol);
      grad.addColorStop(0, hexToRgba(coreTint, 0.18));
      grad.addColorStop(0.42, hexToRgba(midTint, 0.08));
      grad.addColorStop(1, "rgba(8, 16, 26, 0)");
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle hairline instrument grid
    const gridSpacing = 44 * camera.scale;
    if (gridSpacing >= 18) {
      ctx.save();
      ctx.strokeStyle = isPaper ? "rgba(16, 37, 65, 0.045)" : "rgba(232, 238, 246, 0.032)";
      ctx.lineWidth = 1;
      const ox = ((width / 2 - camera.x * camera.scale) % gridSpacing + gridSpacing) % gridSpacing;
      const oy = ((height / 2 - camera.y * camera.scale) % gridSpacing + gridSpacing) % gridSpacing;
      ctx.beginPath();
      for (let x = ox; x < width; x += gridSpacing) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = oy; y < height; y += gridSpacing) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawLayoutBackdrop(pol) {
    const isPaper = theme === "paper";
    ctx.save();
    ctx.translate(width / 2, height / 2);
    ctx.scale(camera.scale, camera.scale);
    ctx.translate(-camera.x, -camera.y);

    if (layout === "chrysalis") {
      // Organic dual-wing butterfly silhouette with soft gradient fill and domain veins
      const breathe = prefersReducedMotion.matches ? 1 : 1 + Math.sin(clock * 0.9) * 0.008;
      ctx.save();
      ctx.scale(breathe, breathe);

      const wingFillCore = isPaper
        ? mixHex("#e9b859", "#6bc5a0", pol)
        : mixHex("#e56a3c", "#47b89c", pol);
      const wingFillOuter = isPaper
        ? mixHex("#f5eed6", "#dcefe9", pol)
        : mixHex("#182538", "#102833", pol);
      const strokeColor = isPaper
        ? hexToRgba(mixHex("#102541", "#1d4f43", pol), 0.44)
        : hexToRgba(mixHex("#f3be88", "#89ebd0", pol), 0.42);

      for (const side of [contours.left, contours.right]) {
        const wingGrad = ctx.createRadialGradient(0, 0, 14, 0, 0, WORLD_W * 0.48);
        wingGrad.addColorStop(0, hexToRgba(wingFillCore, isPaper ? 0.30 : 0.28));
        wingGrad.addColorStop(0.55, hexToRgba(wingFillCore, isPaper ? 0.12 : 0.11));
        wingGrad.addColorStop(1, hexToRgba(wingFillOuter, isPaper ? 0.18 : 0.05));

        drawSmoothClosedCurve(ctx, side.outline);
        ctx.fillStyle = wingGrad;
        ctx.fill();
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = 1.6 / camera.scale;
        ctx.stroke();

        // Delicate internal veins separating domains
        ctx.strokeStyle = isPaper ? "rgba(16, 37, 65, 0.2)" : "rgba(238, 243, 248, 0.18)";
        ctx.lineWidth = 1.1 / camera.scale;
        drawSmoothOpenCurve(ctx, side.upperVein);
        ctx.stroke();
        drawSmoothOpenCurve(ctx, side.lowerVein);
        ctx.stroke();
      }

      // Subtle concentric cause→symptom depth arcs inside the field
      ctx.strokeStyle = isPaper ? "rgba(16, 37, 65, 0.075)" : "rgba(238, 243, 248, 0.065)";
      ctx.lineWidth = 1 / camera.scale;
      ctx.setLineDash([3 / camera.scale, 6 / camera.scale]);
      [140, 260, 380].forEach((rx) => {
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, rx * 0.66, 0, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // Central living chrysalis spine connecting both wings
      const spineGrad = ctx.createLinearGradient(0, -110, 0, 110);
      const spineTint = mixHex("#e5522d", "#74d6a8", pol);
      spineGrad.addColorStop(0, hexToRgba(spineTint, 0));
      spineGrad.addColorStop(0.5, hexToRgba(spineTint, isPaper ? 0.6 : 0.72));
      spineGrad.addColorStop(1, hexToRgba(spineTint, 0));
      ctx.strokeStyle = spineGrad;
      ctx.lineWidth = 2.6 / camera.scale;
      ctx.beginPath();
      ctx.moveTo(0, -104);
      ctx.lineTo(0, 104);
      ctx.stroke();

      // Domain architectural labels placed gracefully along wing rims
      const rimLabels = [
        { id: "ecology", x: -248, y: -278 },
        { id: "power", x: -418, y: 12 },
        { id: "perception", x: -252, y: 284 },
        { id: "technology", x: 248, y: -278 },
        { id: "culture", x: 418, y: 12 },
        { id: "knowing", x: 252, y: 284 }
      ];
      ctx.font = `600 12.5px "DM Mono", monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (const rl of rimLabels) {
        const dom = domainMap.get(rl.id);
        const tint = activeDomainColor(rl.id, pol);
        const dim = activeDomain !== "all" && activeDomain !== rl.id;
        ctx.fillStyle = hexToRgba(tint, dim ? 0.25 : 0.92);
        ctx.fillText(dom.name.toUpperCase(), rl.x, rl.y);
      }

      ctx.restore();
    } else if (layout === "radial") {
      // Concentric radial atlas rings + sector dividers
      const maxR = Math.min(WORLD_W, WORLD_H) * 0.44;
      const rings = [maxR * 0.28, maxR * 0.62, maxR * 0.98];
      ctx.strokeStyle = isPaper ? "rgba(16, 37, 65, 0.14)" : "rgba(232, 238, 246, 0.12)";
      ctx.lineWidth = 1 / camera.scale;
      rings.forEach((r, idx) => {
        ctx.setLineDash(idx === 1 ? [4, 6] : []);
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      const order = ["ecology", "technology", "culture", "knowing", "perception", "power"];
      ctx.font = `600 11.5px "DM Mono", monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      order.forEach((id, idx) => {
        const start = -Math.PI / 2 - Math.PI / 6 + (idx * Math.PI * 2) / order.length;
        const mid = start + Math.PI / order.length;
        ctx.strokeStyle = isPaper ? "rgba(16, 37, 65, 0.09)" : "rgba(232, 238, 246, 0.08)";
        ctx.beginPath();
        ctx.moveTo(Math.cos(start) * rings[0] * 0.55, Math.sin(start) * rings[0] * 0.55);
        ctx.lineTo(Math.cos(start) * (maxR + 24), Math.sin(start) * (maxR + 24));
        ctx.stroke();

        const dom = domainMap.get(id);
        const dim = activeDomain !== "all" && activeDomain !== id;
        ctx.fillStyle = hexToRgba(activeDomainColor(id, pol), dim ? 0.28 : 0.9);
        ctx.fillText(dom.name.toUpperCase(), Math.cos(mid) * (maxR + 34), Math.sin(mid) * (maxR + 34));
      });

      // Center pulse hub
      const hubTint = mixHex("#e5522d", "#57c492", pol);
      ctx.fillStyle = hexToRgba(hubTint, isPaper ? 0.16 : 0.22);
      ctx.beginPath();
      ctx.arc(0, 0, 38, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = isPaper ? "#102541" : "#f4f0e6";
      ctx.font = `600 10px "DM Mono", monospace`;
      ctx.fillText(pol < 0.35 ? "FRACTURE" : pol > 0.65 ? "SYNERGY" : "BRIDGE", 0, 1);
    } else {
      // Causal flow 3-band architectural grid
      const spanX = WORLD_W * 0.80;
      const spanY = WORLD_H * 0.78;
      const cols = pol >= 0.5
        ? ["01 · CORE LEVERS", "02 · SYSTEM SHIFTS", "03 · LIVING OUTCOMES"]
        : ["01 · ROOT DRIVERS", "02 · MECHANISMS", "03 · LIVED SYMPTOMS"];

      cols.forEach((label, idx) => {
        const x0 = -spanX / 2 + (idx * spanX) / 3 - 12;
        const colW = spanX / 3 - 8;
        ctx.fillStyle = isPaper ? "rgba(16, 37, 65, 0.032)" : "rgba(232, 238, 246, 0.026)";
        ctx.fillRect(x0, -spanY / 2 - 36, colW, spanY + 72);
        ctx.fillStyle = isPaper ? "rgba(16, 37, 65, 0.56)" : "rgba(232, 238, 246, 0.52)";
        ctx.font = `600 10.5px "DM Mono", monospace`;
        ctx.textAlign = "left";
        ctx.fillText(label, x0 + 10, -spanY / 2 - 18);
      });

      const rowOrder = ["ecology", "power", "perception", "technology", "culture", "knowing"];
      ctx.font = `600 10px "DM Mono", monospace`;
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      rowOrder.forEach((id, i) => {
        const y = lerp(-spanY / 2, spanY / 2, i / (rowOrder.length - 1));
        ctx.strokeStyle = isPaper ? "rgba(16, 37, 65, 0.08)" : "rgba(232, 238, 246, 0.07)";
        ctx.beginPath();
        ctx.moveTo(-spanX / 2 - 16, y);
        ctx.lineTo(spanX / 2 + 16, y);
        ctx.stroke();
        const dom = domainMap.get(id);
        ctx.fillStyle = hexToRgba(activeDomainColor(id, pol), 0.85);
        ctx.fillText(dom.name.toUpperCase(), -spanX / 2 - 22, y);
      });
    }

    ctx.restore();
  }

  function drawEdges(pol, activeFocusId, focusHood) {
    const isPaper = theme === "paper";
    const reduced = prefersReducedMotion.matches;

    ctx.save();
    ctx.translate(width / 2, height / 2);
    ctx.scale(camera.scale, camera.scale);
    ctx.translate(-camera.x, -camera.y);

    for (let idx = 0; idx < ATLAS_EDGES.length; idx += 1) {
      const edge = ATLAS_EDGES[idx];
      const a = currentPositions.get(edge.from);
      const b = currentPositions.get(edge.to);
      if (!a || !b) continue;

      const bothVisible = filteredIds.has(edge.from) && filteredIds.has(edge.to);
      const isUpstream = activeFocusId && edge.to === activeFocusId;
      const isDownstream = activeFocusId && edge.from === activeFocusId;
      const isActiveEdge = isUpstream || isDownstream;

      // Also light up edges along an active guided thread
      let isThreadEdge = false;
      if (activeThread) {
        const steps = activeThread.steps;
        for (let s = 0; s < steps.length - 1; s += 1) {
          if (
            (steps[s] === edge.from && steps[s + 1] === edge.to) ||
            (steps[s] === edge.to && steps[s + 1] === edge.from)
          ) {
            isThreadEdge = true;
            break;
          }
        }
      }

      if (activeFocusId && !isActiveEdge && !isThreadEdge) {
        ctx.strokeStyle = isPaper ? "rgba(16, 37, 65, 0.045)" : "rgba(210, 224, 240, 0.04)";
        ctx.lineWidth = 0.8 / camera.scale;
      } else if (isActiveEdge) {
        const activeHex = isUpstream
          ? (isPaper ? "#c13f20" : "#f28c52")
          : (isPaper ? "#1d6e56" : "#69d1a5");
        ctx.strokeStyle = hexToRgba(activeHex, 0.86);
        ctx.lineWidth = 2.2 / camera.scale;
      } else if (isThreadEdge) {
        const threadHex = mixHex("#e5522d", "#d8ff65", pol);
        ctx.strokeStyle = hexToRgba(threadHex, 0.56);
        ctx.lineWidth = 1.6 / camera.scale;
      } else {
        const baseColor = activeDomainColor(nodeMap.get(edge.from)?.domain, pol);
        ctx.strokeStyle = hexToRgba(baseColor, bothVisible ? (isPaper ? 0.16 : 0.14) : 0.035);
        ctx.lineWidth = 1.0 / camera.scale;
      }

      const cp = edgeControlPoint(a, b, layout);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.quadraticCurveTo(cp.x, cp.y, b.x, b.y);
      ctx.stroke();

      // Living causal light-bead traveling along active filaments (or subtle ambient cross-wing pulse)
      if (!reduced && (isActiveEdge || isThreadEdge || (!activeFocusId && bothVisible && idx % 4 === 0))) {
        const speed = isActiveEdge ? 0.42 : 0.16;
        const phase = ((clock * speed + idx * 0.27) % 1 + 1) % 1;
        const pt = quadPoint(a, cp, b, phase);
        const beadColor = isUpstream
          ? "#ffb074"
          : isDownstream
            ? "#80ebc2"
            : mixHex("#f2b880", "#95f2c8", pol);
        ctx.fillStyle = hexToRgba(beadColor, isActiveEdge ? 0.95 : 0.42);
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, (isActiveEdge ? 3.4 : 2.1) / camera.scale, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
  }

  function drawNodesAndLabels(pol, activeFocusId, focusHood) {
    const isPaper = theme === "paper";
    const reduced = prefersReducedMotion.matches;
    const placedBoxes = [];

    // Order so focused & neighbor labels win collision checks first
    const ordered = [...ATLAS_NODES].sort((a, b) => {
      const rank = (n) => {
        if (n.id === activeFocusId) return 0;
        if (n.id === hoveredId) return 1;
        if (focusHood?.neighborIds.has(n.id)) return 2;
        if (n.articles.length >= 2) return 3;
        if (n.depth < 0.25) return 4;
        return 5;
      };
      return rank(a) - rank(b);
    });

    // 1. Draw all node bodies first
    for (const node of ATLAS_NODES) {
      const worldPos = currentPositions.get(node.id);
      if (!worldPos) continue;
      const p = worldToScreen(worldPos.x, worldPos.y);
      const isMatch = filteredIds.has(node.id);
      const isSelected = node.id === selectedId;
      const isHovered = node.id === hoveredId;
      const isNeighbor = focusHood?.neighborIds.has(node.id);
      const dimmed = !isMatch || (activeFocusId && !isSelected && !isHovered && !isNeighbor);

      const tint = activeDomainColor(node.domain, pol);
      const hasBrief = node.articles.length > 0;
      const baseR = (hasBrief ? 6.4 : 4.6) * clamp(Math.sqrt(camera.scale), 0.78, 1.32);
      const radius = isSelected ? baseR * 1.45 : isHovered ? baseR * 1.28 : isNeighbor ? baseR * 1.15 : baseR;

      // Soft aura around selected / hovered / evidence hub nodes
      if ((isSelected || isHovered || (hasBrief && !dimmed)) && !dimmed) {
        const pulse = reduced ? 1 : 1 + Math.sin(clock * 2.4 + node.depth * 8) * 0.14;
        const auraR = radius * (isSelected ? 3.2 : isHovered ? 2.5 : 2.0) * pulse;
        const aura = ctx.createRadialGradient(p.x, p.y, radius * 0.4, p.x, p.y, auraR);
        aura.addColorStop(0, hexToRgba(tint, isSelected ? 0.5 : 0.26));
        aura.addColorStop(1, hexToRgba(tint, 0));
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(p.x, p.y, auraR, 0, Math.PI * 2);
        ctx.fill();
      }

      // Crisp focus ring
      if (isSelected || isHovered) {
        ctx.strokeStyle = isPaper ? "#102541" : "#f7f3e8";
        ctx.lineWidth = isSelected ? 2 : 1.4;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius + 4.5, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Node core circle
      ctx.fillStyle = hexToRgba(tint, dimmed ? 0.2 : 0.96);
      ctx.beginPath();
      ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
      ctx.fill();

      // Inner bright proof pip for nodes linked to primary-source Synergy briefings
      if (hasBrief && !dimmed) {
        ctx.fillStyle = isPaper ? "#fffdf7" : "#0b1320";
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(1.8, radius * 0.36), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 2. Collision-guarded editorial labels (inspired by radial-atlas guardLabels)
    const padX = 7;
    const padY = 4;
    for (const node of ordered) {
      const worldPos = currentPositions.get(node.id);
      if (!worldPos) continue;
      const p = worldToScreen(worldPos.x, worldPos.y);
      if (p.x < -80 || p.x > width + 80 || p.y < -30 || p.y > height + 30) continue;

      const isMatch = filteredIds.has(node.id);
      const isSelected = node.id === selectedId;
      const isHovered = node.id === hoveredId;
      const isNeighbor = focusHood?.neighborIds.has(node.id);
      const isPriority = isSelected || isHovered || isNeighbor;
      const dimmed = !isMatch || (activeFocusId && !isPriority);

      // On compact viewports zoomed out, keep non-priority labels breathable
      if (!isPriority && dimmed && activeFocusId) continue;

      const st = nodeAtPolarity(node, pol);
      const fontSize = isSelected ? 12.5 : isHovered || isNeighbor ? 11.5 : width < 520 ? 10 : 10.8;
      ctx.font = `${isSelected || isHovered ? "600" : "500"} ${fontSize}px "DM Sans", sans-serif`;
      const textW = ctx.measureText(st.title).width;
      const boxW = textW + padX * 2;
      const boxH = fontSize + padY * 2;
      const bx = clamp(p.x - boxW / 2, 8, width - boxW - 8);
      const by = clamp(p.y - (isSelected ? 26 : 21) - boxH / 2, 8, height - boxH - 28);

      // Overlap test unless selected/hovered
      if (!isSelected && !isHovered) {
        const collides = placedBoxes.some(
          (b) => !(bx + boxW + 4 < b.x || bx > b.x + b.w + 4 || by + boxH + 3 < b.y || by > b.y + b.h + 3)
        );
        if (collides) continue;
      }

      placedBoxes.push({ x: bx, y: by, w: boxW, h: boxH });

      // Pill backing
      ctx.save();
      ctx.beginPath();
      const r = 6;
      ctx.roundRect(bx, by, boxW, boxH, r);
      if (isSelected) {
        ctx.fillStyle = isPaper ? "#102541" : "#f4f0e4";
      } else if (isHovered || isNeighbor) {
        ctx.fillStyle = isPaper ? "rgba(255, 253, 247, 0.94)" : "rgba(15, 25, 40, 0.92)";
      } else {
        ctx.fillStyle = isPaper ? "rgba(243, 239, 228, 0.78)" : "rgba(11, 19, 32, 0.72)";
      }
      ctx.fill();

      if (isSelected || isHovered || isNeighbor) {
        ctx.strokeStyle = isSelected
          ? activeDomainColor(node.domain, pol)
          : hexToRgba(activeDomainColor(node.domain, pol), 0.52);
        ctx.lineWidth = isSelected ? 1.5 : 1;
        ctx.stroke();
      }

      ctx.fillStyle = isSelected
        ? (isPaper ? "#fffdf7" : "#0b1320")
        : isPaper
          ? hexToRgba("#102541", dimmed ? 0.35 : 0.94)
          : hexToRgba("#f2efe6", dimmed ? 0.32 : isPriority ? 0.98 : 0.84);
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(st.title, bx + padX, by + boxH / 2 + 0.5);
      ctx.restore();
    }
  }

  function drawScaleLegend(pol) {
    const isPaper = theme === "paper";
    const compact = width < 520;
    const lTxt = compact ? (pol >= 0.5 ? "LEVER" : "CAUSE") : (pol >= 0.5 ? "CORE LEVER" : "ROOT CAUSE");
    const rTxt = compact ? (pol >= 0.5 ? "OUTCOME" : "SYMPTOM") : (pol >= 0.5 ? "LIVING OUTCOME" : "SYMPTOM");

    ctx.save();
    ctx.font = `500 ${compact ? 8.5 : 9.5}px "DM Mono", monospace`;
    const lW = ctx.measureText(lTxt).width;
    const rW = ctx.measureText(rTxt).width;
    const barW = compact ? Math.max(46, Math.min(82, width - lW - rW - 196)) : Math.min(200, width * 0.34);
    const totalW = lW + 8 + barW + 8 + rW;
    const pillPadX = compact ? 9 : 12;
    const pillH = 22;
    const pillX = compact ? 10 : (width - (totalW + pillPadX * 2)) / 2;
    const pillY = height - 30;
    const cy = pillY + pillH / 2;

    ctx.fillStyle = isPaper ? "rgba(243, 239, 228, 0.90)" : "rgba(11, 19, 32, 0.86)";
    ctx.beginPath();
    ctx.roundRect(pillX, pillY, totalW + pillPadX * 2, pillH, 999);
    ctx.fill();

    const barX = pillX + pillPadX + lW + 8;
    const grad = ctx.createLinearGradient(barX, 0, barX + barW, 0);
    grad.addColorStop(0, mixHex("#e5522d", "#57c492", pol));
    grad.addColorStop(1, isPaper ? "rgba(16, 37, 65, 0.18)" : "rgba(232, 238, 246, 0.24)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(barX, cy - 2.5, barW, 5, 3);
    ctx.fill();

    ctx.fillStyle = isPaper ? "rgba(16, 37, 65, 0.74)" : "rgba(232, 238, 246, 0.74)";
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    ctx.fillText(lTxt, pillX + pillPadX, cy + 0.5);
    ctx.fillText(rTxt, barX + barW + 8, cy + 0.5);
    ctx.restore();
  }

  function draw() {
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const activeFocusId = selectedId || hoveredId;
    const focusHood = activeFocusId ? buildCausalNeighborhood(activeFocusId, ATLAS_EDGES) : null;

    drawBackground(polarity);
    drawLayoutBackdrop(polarity);
    drawEdges(polarity, activeFocusId, focusHood);
    drawNodesAndLabels(polarity, activeFocusId, focusHood);
    drawScaleLegend(polarity);

    ctx.restore();
  }

  function tick(ts) {
    if (destroyed) return;
    const dt = lastTime ? Math.min(0.05, (ts - lastTime) / 1000) : 0.016;
    lastTime = ts;
    if (!prefersReducedMotion.matches) clock += dt;

    // Smooth camera spring
    const camEase = prefersReducedMotion.matches ? 1 : 1 - Math.exp(-8.5 * dt);
    camera.x = lerp(camera.x, targetCamera.x, camEase);
    camera.y = lerp(camera.y, targetCamera.y, camEase);
    camera.scale = lerp(camera.scale, targetCamera.scale, camEase);

    // Smooth polarity morph
    const polEase = prefersReducedMotion.matches ? 1 : 1 - Math.exp(-7.5 * dt);
    polarity = lerp(polarity, targetPolarity, polEase);
    if (Math.abs(polarity - targetPolarity) < 0.002) polarity = targetPolarity;

    // Smooth layout morph
    if (layoutMorph < 1) {
      layoutMorph = prefersReducedMotion.matches ? 1 : Math.min(1, layoutMorph + dt / 0.55);
      currentPositions = interpolatePositions(prevPositions, targetPositions, layoutMorph);
    }

    draw();
    rafId = requestAnimationFrame(tick);
  }

  // ── PUBLIC INTERACTIONS ───────────────────────────────────────────────────
  function selectNode(nodeId, { fly = true, silent = false } = {}) {
    if (!nodeId || !nodeMap.has(nodeId)) {
      selectedId = null;
      activeThread = null;
      fitCamera(false);
      renderThreadBanner();
      renderInspector();
      announce("Showing overview of all 36 interconnected patterns.");
      return;
    }
    selectedId = nodeId;
    if (fly) focusNodeCamera(nodeId);
    const node = nodeMap.get(nodeId);
    const dom = domainMap.get(node.domain);
    const st = nodeAtPolarity(node, targetPolarity);
    if (!silent) {
      audio.chimeNode(dom?.index ?? 0, targetPolarity);
      pulseHaptic(8);
      onMoodHint("atlas", `${st.title} — ${dom?.name || ""}`);
    }
    renderThreadBanner();
    renderInspector();
    announce(`Selected ${st.title} in ${dom?.name || node.domain}.`);
  }

  function setPolarity(nextValue, { silent = false } = {}) {
    const clamped = clamp(Number(nextValue), 0, 1);
    const crossedHalf = (targetPolarity < 0.5) !== (clamped < 0.5);
    targetPolarity = clamped;
    if (prefersReducedMotion.matches) polarity = clamped;
    updatePolarityUI();
    renderThreadBanner();
    renderInspector();
    if (!silent && crossedHalf) {
      audio.chimeMorph(clamped);
      pulseHaptic(10);
    }
  }

  function setLayout(nextLayout) {
    if (!LAYOUT_MODES.includes(nextLayout) || nextLayout === layout) return;
    prevPositions = currentPositions;
    layout = nextLayout;
    targetPositions = layoutCache[layout];
    layoutMorph = prefersReducedMotion.matches ? 1 : 0;
    if (prefersReducedMotion.matches) currentPositions = targetPositions;
    updateLayoutUI();
    if (selectedId) focusNodeCamera(selectedId);
    else fitCamera(false);
    pulseHaptic(6);
    announce(`Switched Living Atlas layout to ${layout}.`);
  }

  function setDomain(domainId) {
    activeDomain = domainId === activeDomain && domainId !== "all" ? "all" : domainId;
    filteredIds = filterAtlasNodes(ATLAS_NODES, { domain: activeDomain, query: searchQuery, briefOnly });
    updateDomainUI();
    if (selectedId && !filteredIds.has(selectedId)) {
      selectedId = null;
      renderInspector();
    }
    announce(activeDomain === "all" ? "Showing all six domains." : `Filtered to ${activeDomain} domain.`);
  }

  function startThread(threadId) {
    const thread = ATLAS_THREADS.find((t) => t.id === threadId);
    if (!thread) return;
    activeThread = thread;
    threadStepIndex = 0;
    if (thread.layout && thread.layout !== layout) setLayout(thread.layout);
    setPolarity(thread.polarity, { silent: true });
    selectNode(thread.steps[0], { fly: true });
    renderThreadBanner();
  }

  function stepThread(delta) {
    if (!activeThread) return;
    const nextIdx = threadStepIndex + delta;
    if (nextIdx < 0) return;
    if (nextIdx >= activeThread.steps.length) {
      // Final step: flip smoothly into Synergy polarity!
      setPolarity(activeThread.endPolarity ?? 1);
      renderThreadBanner();
      return;
    }
    threadStepIndex = nextIdx;
    const progress = threadStepIndex / Math.max(1, activeThread.steps.length - 1);
    const nextPol = lerp(activeThread.polarity ?? 0.1, activeThread.endPolarity ?? 0.9, progress * 0.45);
    setPolarity(nextPol, { silent: true });
    selectNode(activeThread.steps[threadStepIndex], { fly: true });
  }

  function setTheme(nextTheme) {
    theme = nextTheme === "paper" ? "paper" : "night";
    updateThemeUI();
    draw();
  }

  function setImmerse(on) {
    const active = Boolean(on);
    root.classList.toggle("is-immersed", active);
    document.documentElement.classList.toggle("atlas-immersed", active);
    if (immerseToggle) {
      immerseToggle.textContent = active ? "Exit focus" : "Immerse";
      immerseToggle.setAttribute("aria-pressed", String(active));
    }
    window.setTimeout(resize, 60);
  }

  // ── CANVAS POINTER / WHEEL / PINCH EVENTS ─────────────────────────────────
  canvas.addEventListener("pointerdown", (event) => {
    canvas.setPointerCapture(event.pointerId);
    const rect = canvas.getBoundingClientRect();
    const sx = event.clientX - rect.left;
    const sy = event.clientY - rect.top;
    activePointers.set(event.pointerId, { sx, sy });

    if (activePointers.size === 2) {
      const [p1, p2] = [...activePointers.values()];
      pinchState = {
        dist: Math.hypot(p2.sx - p1.sx, p2.sy - p1.sy) || 1,
        startScale: targetCamera.scale
      };
      dragState = null;
      return;
    }

    dragState = {
      pointerId: event.pointerId,
      startSx: sx,
      startSy: sy,
      startCamX: targetCamera.x,
      startCamY: targetCamera.y,
      moved: false
    };
    stage.classList.add("is-dragging");
  });

  canvas.addEventListener("pointermove", (event) => {
    const rect = canvas.getBoundingClientRect();
    const sx = event.clientX - rect.left;
    const sy = event.clientY - rect.top;

    if (activePointers.has(event.pointerId)) {
      activePointers.set(event.pointerId, { sx, sy });
    }

    if (activePointers.size === 2 && pinchState) {
      const [p1, p2] = [...activePointers.values()];
      const dist = Math.hypot(p2.sx - p1.sx, p2.sy - p1.sy) || 1;
      const ratio = dist / pinchState.dist;
      targetCamera = clampCamera({ ...targetCamera, scale: pinchState.startScale * ratio });
      return;
    }

    if (dragState && dragState.pointerId === event.pointerId) {
      const dx = sx - dragState.startSx;
      const dy = sy - dragState.startSy;
      if (Math.hypot(dx, dy) > 5) dragState.moved = true;
      if (dragState.moved) {
        targetCamera = clampCamera({
          ...targetCamera,
          x: dragState.startCamX - dx / camera.scale,
          y: dragState.startCamY - dy / camera.scale
        });
      }
      return;
    }

    // Hover hit test
    const world = screenToWorld(sx, sy);
    const hit = hitTestNode(world.x, world.y, currentPositions, {
      scale: camera.scale,
      hitPx: 26,
      filterSet: filteredIds
    });
    if (hit !== hoveredId) {
      hoveredId = hit;
      canvas.style.cursor = hit ? "pointer" : "grab";
    }
  });

  function endPointer(event) {
    const rect = canvas.getBoundingClientRect();
    const sx = event.clientX - rect.left;
    const sy = event.clientY - rect.top;

    if (dragState && dragState.pointerId === event.pointerId && !dragState.moved) {
      const world = screenToWorld(sx, sy);
      const hit = hitTestNode(world.x, world.y, currentPositions, {
        scale: camera.scale,
        hitPx: 30,
        filterSet: filteredIds
      });
      if (hit) {
        activeThread = null;
        selectNode(hit, { fly: true });
      } else if (selectedId) {
        selectNode(null);
      }
    }

    activePointers.delete(event.pointerId);
    if (activePointers.size < 2) pinchState = null;
    if (dragState?.pointerId === event.pointerId) {
      dragState = null;
      stage.classList.remove("is-dragging");
    }
  }

  canvas.addEventListener("pointerup", endPointer);
  canvas.addEventListener("pointercancel", endPointer);
  canvas.addEventListener("pointerleave", () => {
    if (!dragState) {
      hoveredId = null;
      canvas.style.cursor = "grab";
    }
  });

  canvas.addEventListener(
    "wheel",
    (event) => {
      // Allow page vertical scrolling unless user intentionally pinches/ctrl-zooms or is in Immerse mode
      const shouldZoom = event.ctrlKey || event.metaKey || root.classList.contains("is-immersed");
      if (!shouldZoom) return;
      event.preventDefault();
      const rect = canvas.getBoundingClientRect();
      const sx = event.clientX - rect.left;
      const sy = event.clientY - rect.top;
      const before = screenToWorld(sx, sy);
      const factor = Math.exp(-event.deltaY * 0.0022);
      const nextScale = clamp(targetCamera.scale * factor, 0.42, 2.5);
      const nextX = before.x - (sx - width / 2) / nextScale;
      const nextY = before.y - (sy - height / 2) / nextScale;
      targetCamera = clampCamera({ x: nextX, y: nextY, scale: nextScale });
    },
    { passive: false }
  );

  canvas.addEventListener("dblclick", () => {
    selectNode(null);
  });

  // ── UI CONTROLS ───────────────────────────────────────────────────────────
  polarityButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setPolarity(Number(btn.dataset.atlasPolarity));
    });
  });

  polaritySlider?.addEventListener("input", () => {
    setPolarity(Number(polaritySlider.value) / 100);
  });

  layoutButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setLayout(btn.dataset.atlasLayout);
    });
  });

  domainChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      setDomain(chip.dataset.atlasDomain);
    });
  });

  searchInput?.addEventListener("input", () => {
    searchQuery = searchInput.value;
    filteredIds = filterAtlasNodes(ATLAS_NODES, { domain: activeDomain, query: searchQuery, briefOnly });
    if (filteredIds.size === 1) {
      const [onlyId] = filteredIds;
      selectNode(onlyId, { fly: true, silent: true });
    }
  });

  briefOnlyToggle?.addEventListener("click", () => {
    briefOnly = !briefOnly;
    briefOnlyToggle.classList.toggle("is-active", briefOnly);
    briefOnlyToggle.setAttribute("aria-pressed", String(briefOnly));
    filteredIds = filterAtlasNodes(ATLAS_NODES, { domain: activeDomain, query: searchQuery, briefOnly });
  });

  themeToggle?.addEventListener("click", () => {
    setTheme(theme === "night" ? "paper" : "night");
  });

  soundToggle?.addEventListener("click", () => {
    const next = !audio.isEnabled();
    audio.setEnabled(next);
    soundToggle.classList.toggle("is-active", next);
    soundToggle.setAttribute("aria-pressed", String(next));
  });

  immerseToggle?.addEventListener("click", () => {
    setImmerse(!root.classList.contains("is-immersed"));
  });

  zoomInBtn?.addEventListener("click", () => {
    targetCamera = clampCamera({ ...targetCamera, scale: targetCamera.scale * 1.24 });
  });

  zoomOutBtn?.addEventListener("click", () => {
    targetCamera = clampCamera({ ...targetCamera, scale: targetCamera.scale / 1.24 });
  });

  resetBtn?.addEventListener("click", () => {
    activeDomain = "all";
    searchQuery = "";
    briefOnly = false;
    if (searchInput) searchInput.value = "";
    briefOnlyToggle?.classList.remove("is-active");
    briefOnlyToggle?.setAttribute("aria-pressed", "false");
    filteredIds = filterAtlasNodes(ATLAS_NODES);
    updateDomainUI();
    selectNode(null);
  });

  // Delegated clicks inside inspector, thread banner, and accessible directory
  root.addEventListener("click", (event) => {
    const nodeBtn = event.target.closest("[data-select-node]");
    if (nodeBtn) {
      activeThread = null;
      selectNode(nodeBtn.dataset.selectNode, { fly: true });
      return;
    }

    const briefBtn = event.target.closest("[data-open-brief]");
    if (briefBtn) {
      if (root.classList.contains("is-immersed")) setImmerse(false);
      onOpenArticle(briefBtn.dataset.openBrief);
      return;
    }

    const flipBtn = event.target.closest("[data-flip-polarity]");
    if (flipBtn) {
      setPolarity(Number(flipBtn.dataset.flipPolarity));
      return;
    }

    const threadBtn = event.target.closest("[data-start-thread]");
    if (threadBtn) {
      startThread(threadBtn.dataset.startThread);
      return;
    }

    const navBtn = event.target.closest("[data-thread-nav]");
    if (navBtn) {
      const dir = navBtn.dataset.threadNav;
      if (dir === "prev") stepThread(-1);
      else if (dir === "next") stepThread(1);
      else if (dir === "exit") {
        activeThread = null;
        renderThreadBanner();
      }
      return;
    }

    if (event.target.closest("[data-atlas-overview]")) {
      selectNode(null);
    }
  });

  // Keyboard shortcuts when focus is inside the atlas or immersed
  document.addEventListener("keydown", (event) => {
    if (event.target.matches("input, textarea, select, [contenteditable='true']")) return;
    if (document.querySelector("#story-reader")?.open) return;
    const atlasFocused = root.contains(document.activeElement) || root.classList.contains("is-immersed");
    if (!atlasFocused) return;

    if (event.key === "Escape") {
      if (root.classList.contains("is-immersed")) setImmerse(false);
      else if (selectedId) selectNode(null);
    } else if (event.key.toLowerCase() === "m") {
      event.preventDefault();
      setPolarity(targetPolarity < 0.5 ? 1 : 0);
    } else if (event.key === "1") {
      setLayout("chrysalis");
    } else if (event.key === "2") {
      setLayout("radial");
    } else if (event.key === "3") {
      setLayout("flow");
    } else if (event.key === "0" || event.key.toLowerCase() === "r") {
      selectNode(null);
    } else if (activeThread && event.key === "ArrowRight") {
      event.preventDefault();
      stepThread(1);
    } else if (activeThread && event.key === "ArrowLeft") {
      event.preventDefault();
      stepThread(-1);
    }
  });

  const resizeObserver = typeof ResizeObserver !== "undefined"
    ? new ResizeObserver(() => resize())
    : null;
  resizeObserver?.observe(canvas.parentElement || stage);
  window.addEventListener("resize", resize, { passive: true });

  // Initial mount
  updatePolarityUI();
  updateLayoutUI();
  updateDomainUI();
  updateThemeUI();
  renderDirectory();
  renderThreadBanner();
  renderInspector();
  resize();
  rafId = requestAnimationFrame(tick);

  const api = {
    getState() {
      return {
        layout,
        polarity: Number(polarity.toFixed(3)),
        targetPolarity: Number(targetPolarity.toFixed(3)),
        theme,
        selectedId,
        activeDomain,
        filteredCount: filteredIds.size,
        nodeCount: ATLAS_NODES.length,
        edgeCount: ATLAS_EDGES.length,
        threadId: activeThread?.id ?? null,
        threadStep: threadStepIndex,
        immersed: root.classList.contains("is-immersed"),
        camera: { ...camera }
      };
    },
    selectNode,
    clearSelection: () => selectNode(null),
    setPolarity,
    setLayout,
    setTheme,
    setDomain,
    startThread,
    nextThreadStep: () => stepThread(1),
    setImmerse,
    resetCamera: () => fitCamera(false),
    destroy() {
      destroyed = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
    }
  };

  window.SynergyAtlas = api;
  return api;
}
