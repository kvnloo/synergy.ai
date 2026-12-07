/**
 * Synergy Epistemic Strata — Round 2 Critic-Synthesized Homepage Instrument.
 * Fuses V5 Stratigraphic Excavation + V2 Chromatic Umwelt Blind-Spots +
 * V4 Archival Broadsheet Craft + V6 Mobile 390px Ergonomics.
 *
 * CSP-safe vanilla ES module · zero external dependencies · zero inline scripts.
 */

import { STRATA_LAYERS, OBSERVER_DRILLS, STRATA_CASES } from "./strata-data.js";
import {
  LAYER_ORDER,
  getCaseById,
  getDrillById,
  getLayerById,
  computeStrataHeights,
  stepStrataSprings,
  computeStrataReadout,
  evaluateIndependence,
  depthRatioToLayerId
} from "./strata-core.js";
import { diversityStats, escapeHtml } from "./perspectives.js";

function prefersReducedMotion() {
  return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
}

export function setupEpistemicStrata({ articles = [], openBrief = () => {} } = {}) {
  const section = document.querySelector("#epistemic-strata");
  if (!section) return null;

  const caseTabsEl = section.querySelector("#strata-case-tabs");
  const titleEl = section.querySelector("#strata-case-title");
  const gapEl = section.querySelector("#strata-attention-gap");
  const drillBarEl = section.querySelector("#strata-drill-bar");
  const telemetryEl = section.querySelector("#strata-telemetry");
  const rulerEl = section.querySelector("#strata-ruler");
  const stackEl = section.querySelector("#strata-stack");
  const gutterCanvas = section.querySelector("#strata-gutter-canvas");
  const dossierEl = section.querySelector("#strata-dossier");
  const liveStatusEl = section.querySelector("#strata-live-status");

  if (!caseTabsEl || !drillBarEl || !stackEl || !dossierEl || !gutterCanvas) return null;

  const articleById = new Map(articles.map((a) => [a.id, a]));

  const state = {
    caseId: STRATA_CASES[0].id,
    drillId: "feed",
    selectedLayerId: "L4",
    heights: {},
    targetHeights: {},
    velocities: { L4: 0, L3: 0, L2: 0, L1: 0, L0: 0 },
    rafId: 0,
    lastFrameTs: 0
  };

  function getStageBudget() {
    const mobile = window.innerWidth <= 760;
    return {
      totalHeight: mobile ? 470 : 540,
      minBandPx: mobile ? 66 : 62
    };
  }

  function syncTargetHeights(immediate = false) {
    const { totalHeight, minBandPx } = getStageBudget();
    state.targetHeights = computeStrataHeights(state.drillId, totalHeight, minBandPx);
    if (immediate || prefersReducedMotion() || !Object.keys(state.heights).length) {
      state.heights = { ...state.targetHeights };
      state.velocities = { L4: 0, L3: 0, L2: 0, L1: 0, L0: 0 };
      applyHeightsToDom();
      drawProvenanceGutter();
    } else {
      scheduleSpringLoop();
    }
  }

  function scheduleSpringLoop() {
    if (state.rafId) return;
    state.lastFrameTs = performance.now();
    state.rafId = window.requestAnimationFrame(tickSprings);
  }

  function tickSprings(now) {
    state.rafId = 0;
    const dt = Math.min(0.05, Math.max(0.004, (now - state.lastFrameTs) / 1000));
    state.lastFrameTs = now;
    const step = stepStrataSprings(state.heights, state.targetHeights, state.velocities, dt, {
      reducedMotion: prefersReducedMotion()
    });
    state.heights = step.current;
    state.velocities = step.velocity;
    applyHeightsToDom();
    drawProvenanceGutter();
    if (!step.settled) {
      state.rafId = window.requestAnimationFrame(tickSprings);
    }
  }

  function applyHeightsToDom() {
    const bands = [...stackEl.querySelectorAll("[data-strata-layer]")];
    const ticks = rulerEl ? [...rulerEl.querySelectorAll("[data-ruler-layer]")] : [];
    bands.forEach((band) => {
      const id = band.getAttribute("data-strata-layer");
      const h = state.heights[id];
      if (Number.isFinite(h)) {
        band.style.minHeight = `${Math.round(h)}px`;
        band.dataset.compact = h < 86 ? "true" : "false";
      }
    });
    // Sync every USGS depth tick to the exact rendered band height so seams never drift
    const heightById = new Map();
    bands.forEach((band) => {
      heightById.set(band.getAttribute("data-strata-layer"), band.getBoundingClientRect().height);
    });
    ticks.forEach((tick) => {
      const id = tick.getAttribute("data-ruler-layer");
      const measured = heightById.get(id);
      if (Number.isFinite(measured) && measured > 0) {
        tick.style.height = `${measured.toFixed(2)}px`;
      }
    });
  }

  function renderCaseTabs() {
    caseTabsEl.innerHTML = STRATA_CASES.map((c) => {
      const active = c.id === state.caseId;
      return `
        <button
          type="button"
          class="strata-case-tab${active ? " is-active" : ""}"
          data-strata-case="${escapeHtml(c.id)}"
          aria-pressed="${active ? "true" : "false"}"
        >
          <span class="strata-case-code">${escapeHtml(c.code)}</span>
          <span class="strata-case-name">${escapeHtml(c.shortTitle)}</span>
          <span class="strata-case-tiny">${escapeHtml(c.tinyTitle || c.shortTitle)}</span>
        </button>
      `;
    }).join("");
  }

  function renderDrillBar() {
    drillBarEl.innerHTML = OBSERVER_DRILLS.map((drill) => {
      const active = drill.id === state.drillId;
      const isTri = drill.id === "triangulate";
      return `
        <button
          type="button"
          class="strata-drill-btn${active ? " is-active" : ""}${isTri ? " is-triangulate" : ""}"
          data-strata-drill="${escapeHtml(drill.id)}"
          aria-pressed="${active ? "true" : "false"}"
        >
          <span class="strata-drill-layer">${escapeHtml(drill.layer)}</span>
          <span class="strata-drill-label">${escapeHtml(drill.label)}</span>
          <span class="strata-drill-short">${escapeHtml(drill.shortLabel)}</span>
        </button>
      `;
    }).join("");
  }

  function renderHeaderAndTelemetry() {
    const scenario = getCaseById(state.caseId);
    const drill = getDrillById(state.drillId);
    const readout = computeStrataReadout(state.caseId, state.drillId);

    if (titleEl) titleEl.textContent = scenario.title;
    if (gapEl) {
      gapEl.textContent = `${scenario.domain} · ${scenario.attentionGap}`;
    }

    if (telemetryEl) {
      const statusTone = readout.independence.statusCode;
      telemetryEl.dataset.status = statusTone;
      telemetryEl.innerHTML = `
        <span class="strata-tel-verdict">${escapeHtml(readout.independence.verdict)}</span>
        <span class="strata-tel-split">L4 crust ${readout.l4Percent}% · L1+L0 ground ${readout.bedrockPercent}%</span>
      `;
    }

    section.dataset.drill = drill.id;
    section.dataset.status = readout.independence.statusCode;
  }

  function renderStrataStack() {
    const scenario = getCaseById(state.caseId);
    const drill = getDrillById(state.drillId);
    const readout = computeStrataReadout(state.caseId, state.drillId);

    if (rulerEl) {
      rulerEl.innerHTML = STRATA_LAYERS.map((layer) => {
        const active = layer.id === state.selectedLayerId;
        return `
          <div class="strata-ruler-tick${active ? " is-active" : ""}" data-ruler-layer="${layer.id}">
            <span>${escapeHtml(layer.depthLabel)}</span>
          </div>
        `;
      }).join("");
    }

    stackEl.innerHTML = STRATA_LAYERS.map((layer) => {
      const active = layer.id === state.selectedLayerId;
      const pct = Math.round((drill.weights[layer.id] || 0) * 100);
      let bodyMarkup = "";

      if (layer.id === "L4") {
        const chips = scenario.l4IllustrativeNodes
          .slice(0, drill.id === "feed" ? 6 : 3)
          .map((n) => `<span>${escapeHtml(n)}</span>`)
          .join("");
        bodyMarkup = `
          <p class="strata-band-lead">${escapeHtml(scenario.l4Headline)}</p>
          <div class="strata-echo-row" aria-label="Illustrative L4 cascade nodes">${chips}</div>
          <p class="strata-band-foot">${escapeHtml(scenario.l4RootVerdict)}</p>
        `;
      } else if (layer.id === "L3") {
        bodyMarkup = `
          <p class="strata-band-lead">${escapeHtml(scenario.l3Headline)}</p>
          <p class="strata-band-sub">${escapeHtml(scenario.l3Org)}</p>
        `;
      } else if (layer.id === "L2") {
        bodyMarkup = `
          <div class="strata-cadence-pair">
            <span class="strata-flat-chip">Flat headline: ${escapeHtml(scenario.l2HeadlineCompressed)}</span>
            <span class="strata-cadence-sep" aria-hidden="true">≠</span>
            <span class="strata-spoken-line">Composite voice: ${escapeHtml(scenario.l2SpokenCadence.replace(/^[“"]|[”"]$/g, ""))}</span>
          </div>
        `;
      } else if (layer.id === "L1") {
        bodyMarkup = `
          <p class="strata-band-lead">${escapeHtml(scenario.l1FieldHeadline)}</p>
          <p class="strata-band-sub">${escapeHtml(scenario.l1FieldOrg)} · ${escapeHtml(scenario.l1AffectedLabel)}</p>
        `;
      } else {
        const markers = scenario.l0Markers
          .slice(0, drill.id === "feed" ? 2 : 5)
          .map((m) => `<span>${escapeHtml(m)}</span>`)
          .join("");
        const buriedLabel =
          drill.id === "feed"
            ? "Buried sliver in Feed L4 shell — switch drill to triangulate"
            : readout.independence.canTriangulate
              ? "Colorless ground triangulated across L3 ∩ L1 witnesses"
              : "Colorless physical ground — read through active witness band";
        bodyMarkup = `
          <p class="strata-band-sub strata-l0-note">${escapeHtml(buriedLabel)}</p>
          <div class="strata-l0-markers">${markers}</div>
        `;
      }

      return `
        <button
          type="button"
          class="strata-band strata-tone-${layer.tone}${active ? " is-selected" : ""}"
          data-strata-layer="${layer.id}"
          aria-pressed="${active ? "true" : "false"}"
        >
          <span class="strata-band-head">
            <span class="strata-band-id">${escapeHtml(layer.id)} · ${escapeHtml(layer.depthLabel)}</span>
            <span class="strata-band-name">${escapeHtml(layer.name)}</span>
            <span class="strata-band-pct">${pct}%</span>
          </span>
          <span class="strata-band-body">${bodyMarkup}</span>
        </button>
      `;
    }).join("");

    applyHeightsToDom();
  }

  function renderDossier() {
    const scenario = getCaseById(state.caseId);
    const drill = getDrillById(state.drillId);
    const layer = getLayerById(state.selectedLayerId);
    const readout = computeStrataReadout(state.caseId, state.drillId);
    const linkedArticle = articleById.get(scenario.articleId);
    const stats = linkedArticle ? diversityStats(linkedArticle) : null;

    let layerDetailHtml = "";
    if (layer.id === "L4") {
      layerDetailHtml = `
        <div class="strata-sample-quote is-l4">
          <p class="strata-sample-kicker">Algorithmic surface · 10 illustrative clones → 1 shallow root</p>
          <p class="strata-sample-headline">${escapeHtml(scenario.l4Headline)}</p>
          <p>${escapeHtml(scenario.l4Summary)}</p>
        </div>
      `;
    } else if (layer.id === "L3") {
      layerDetailHtml = `
        <div class="strata-sample-quote">
          <p class="strata-sample-kicker">${escapeHtml(scenario.l3Org)} · Agency sitrep (L3)</p>
          <p class="strata-sample-headline">${escapeHtml(scenario.l3Headline)}</p>
          <blockquote>${escapeHtml(scenario.l3Quote)}</blockquote>
        </div>
      `;
    } else if (layer.id === "L2") {
      layerDetailHtml = `
        <div class="strata-sample-quote">
          <p class="strata-sample-kicker">Language compression · Headline vs spoken witness cadence</p>
          <p class="strata-sample-headline">Compressed: ${escapeHtml(scenario.l2HeadlineCompressed)}</p>
          <blockquote>${escapeHtml(scenario.l2SpokenCadence)}</blockquote>
        </div>
      `;
    } else if (layer.id === "L1") {
      layerDetailHtml = `
        <div class="strata-sample-quote">
          <p class="strata-sample-kicker">${escapeHtml(scenario.l1FieldOrg)}</p>
          <p class="strata-sample-headline">${escapeHtml(scenario.l1FieldHeadline)}</p>
          <blockquote>${escapeHtml(scenario.l1FieldQuote)}</blockquote>
          <p class="strata-sample-kicker strata-sample-second">${escapeHtml(scenario.l1AffectedLabel)}</p>
          <blockquote>${escapeHtml(scenario.l1AffectedQuote)}</blockquote>
        </div>
      `;
    } else {
      layerDetailHtml = `
        <div class="strata-sample-quote is-l0">
          <p class="strata-sample-kicker">Uncolored physical ground (L0 · −120m)</p>
          <p>${escapeHtml(scenario.l0PhysicalGround)}</p>
          <p class="strata-mono-note">Color does not exist out there: physical matter stays monochrome until a human eye, sensor, or witness compresses it.</p>
        </div>
      `;
    }

    const holdsStatusBadge = readout.independence.canTriangulate
      ? "Converged · L3 ∩ L1"
      : readout.independence.isEchoLoop
        ? "Unverified in Feed L4 · Click Triangulate"
        : "Single umwelt · Cross-check with second shell";

    const receiptsHtml = scenario.receipts
      .map(
        (r) =>
          `<a class="strata-receipt-link" href="${escapeHtml(r.url)}" target="_blank" rel="noreferrer"><strong>${escapeHtml(r.org)} ↗</strong><span>${escapeHtml(r.label)}</span></a>`
      )
      .join("");

    const seminarMeta = stats
      ? `${stats.sources} sources · ${stats.lenses} lenses · ${stats.orgs} orgs`
      : "Multi-source seminar";

    dossierEl.innerHTML = `
      <header class="strata-dossier-head">
        <div>
          <p class="strata-dossier-eyebrow">Core sample · ${escapeHtml(layer.id)} (${escapeHtml(layer.depthLabel)})</p>
          <h3>${escapeHtml(layer.name)}</h3>
        </div>
        <span class="strata-drill-chip">${escapeHtml(drill.label)}</span>
      </header>

      <div class="strata-umwelt-box">
        <div class="strata-umwelt-row">
          <span class="strata-umwelt-tag">Visible band</span>
          <p>${escapeHtml(drill.visibleBand)}</p>
        </div>
        <div class="strata-umwelt-row is-blind">
          <span class="strata-umwelt-tag">Blind spot</span>
          <p>${escapeHtml(drill.blindSpot)}</p>
        </div>
      </div>

      ${layerDetailHtml}

      <p class="strata-compression-note"><strong>Compression cost:</strong> ${escapeHtml(layer.compressionCost)}</p>

      <div class="strata-synthesis-grid">
        <section class="strata-synth-card is-holds${readout.independence.canTriangulate ? " is-converged" : ""}">
          <div class="strata-synth-head">
            <h4>What holds</h4>
            <span>${escapeHtml(holdsStatusBadge)}</span>
          </div>
          <p>${escapeHtml(scenario.whatHolds)}</p>
        </section>

        <section class="strata-synth-card">
          <h4>Where lenses pull apart</h4>
          <p>${escapeHtml(scenario.whereTheyPullApart)}</p>
        </section>

        <section class="strata-synth-card">
          <h4>Still open</h4>
          <p>${escapeHtml(scenario.stillOpen)}</p>
        </section>

        <section class="strata-synth-card is-lever">
          <h4>Bounded human lever</h4>
          <p>${escapeHtml(scenario.lever)}</p>
        </section>
      </div>

      <div class="strata-receipts">
        <div class="strata-receipts-head">
          <h4>Primary receipts</h4>
          <span>${escapeHtml(seminarMeta)}</span>
        </div>
        <div class="strata-receipt-list">${receiptsHtml}</div>
      </div>

      <div class="strata-dossier-actions">
        <button type="button" class="strata-open-seminar" data-strata-open-brief="${escapeHtml(scenario.articleId)}">
          Open multi-source seminar →
        </button>
        <a class="strata-dream-link" href="dream-lab/index.html">Compare 6 Dream Lab instruments ↗</a>
      </div>
    `;
    decorateDossier();
  }

  function drawProvenanceGutter() {
    const rect = stackEl.getBoundingClientRect();
    const cssWidth = Math.max(18, Math.round(gutterCanvas.parentElement?.clientWidth || 38));
    const cssHeight = Math.max(260, Math.round(rect.height || 520));
    const dpr = Math.min(2, window.devicePixelRatio || 1);

    if (gutterCanvas.width !== Math.round(cssWidth * dpr) || gutterCanvas.height !== Math.round(cssHeight * dpr)) {
      gutterCanvas.width = Math.round(cssWidth * dpr);
      gutterCanvas.height = Math.round(cssHeight * dpr);
      gutterCanvas.style.width = `${cssWidth}px`;
      gutterCanvas.style.height = `${cssHeight}px`;
    }

    const ctx = gutterCanvas.getContext("2d");
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssWidth, cssHeight);

    const readout = computeStrataReadout(state.caseId, state.drillId);
    const bandEls = [...stackEl.querySelectorAll("[data-strata-layer]")];
    const stageTop = stackEl.getBoundingClientRect().top;
    const boxes = {};
    for (const el of bandEls) {
      const b = el.getBoundingClientRect();
      boxes[el.getAttribute("data-strata-layer")] = {
        top: b.top - stageTop,
        height: b.height,
        mid: b.top - stageTop + b.height * 0.5,
        bottom: b.bottom - stageTop
      };
    }

    const cx = cssWidth * 0.5;
    const l4 = boxes.L4 || { top: 0, height: 110, mid: 55, bottom: 110 };
    const l3 = boxes.L3 || { top: 110, height: 90, mid: 155, bottom: 200 };
    const l1 = boxes.L1 || { top: 300, height: 110, mid: 355, bottom: 410 };
    const l0 = boxes.L0 || { top: 410, height: 110, mid: 465, bottom: 520 };

    // Subtle background vertical drafting guide
    ctx.strokeStyle = "rgba(16, 37, 65, 0.14)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx, 6);
    ctx.lineTo(cx, cssHeight - 6);
    ctx.stroke();

    // L4 Illustrative 10-clone shallow convergence fan terminating strictly ABOVE -12m
    const rootY = Math.max(l4.top + 18, l4.bottom - 14);
    const fanTop = l4.top + 8;
    const cloneCount = 10;
    const fanAlpha = state.drillId === "feed" ? 0.78 : 0.32;

    for (let i = 0; i < cloneCount; i += 1) {
      const t = i / (cloneCount - 1);
      const sx = 3 + t * (cssWidth - 6);
      ctx.strokeStyle = `rgba(229, 82, 45, ${fanAlpha})`;
      ctx.lineWidth = state.drillId === "feed" ? 1.25 : 0.9;
      ctx.beginPath();
      ctx.moveTo(sx, fanTop);
      ctx.bezierCurveTo(sx, fanTop + (rootY - fanTop) * 0.55, cx, rootY - 6, cx, rootY);
      ctx.stroke();
    }

    // Shallow root terminator dot (stops above L3 boundary)
    ctx.fillStyle = "#e5522d";
    ctx.beginPath();
    ctx.arc(cx, rootY, state.drillId === "feed" ? 4.2 : 3, 0, Math.PI * 2);
    ctx.fill();

    // Horizontal stop bar showing zero bedrock contact from L4 clones
    ctx.strokeStyle = "#e5522d";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx - 7, rootY + 6);
    ctx.lineTo(cx + 7, rootY + 6);
    ctx.stroke();

    // Grounded witness spine from L3 -> L0
    if (readout.independence.canTriangulate) {
      // Dual independent rails converging cleanly into L0 monochrome bedrock
      const railOffset = Math.min(7, cssWidth * 0.22);

      // L3 Agency rail (Prussian blue)
      ctx.strokeStyle = "#1d5f8a";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx - railOffset, l3.mid);
      ctx.bezierCurveTo(cx - railOffset, l1.mid, cx - railOffset * 0.6, l0.top + 8, cx, l0.mid);
      ctx.stroke();

      // L1 Field rail (Archival verdigris)
      ctx.strokeStyle = "#1b6f50";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx + railOffset, l1.mid);
      ctx.bezierCurveTo(cx + railOffset, l1.bottom, cx + railOffset * 0.6, l0.top + 10, cx, l0.mid);
      ctx.stroke();

      // Witness dots
      ctx.fillStyle = "#1d5f8a";
      ctx.beginPath();
      ctx.arc(cx - railOffset, l3.mid, 3.6, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#1b6f50";
      ctx.beginPath();
      ctx.arc(cx + railOffset, l1.mid, 3.6, 0, Math.PI * 2);
      ctx.fill();

      // Triangulated bedrock anchor rings at L0 (crisp engraved drafting circles, zero neon blur)
      ctx.strokeStyle = "#1b6f50";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, l0.mid, 8, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = "#102541";
      ctx.beginPath();
      ctx.arc(cx, l0.mid, 4, 0, Math.PI * 2);
      ctx.fill();
    } else if (state.drillId === "agency" || state.drillId === "local") {
      const startY = state.drillId === "agency" ? l3.mid : l1.mid;
      const tone = state.drillId === "agency" ? "#1d5f8a" : "#1b6f50";
      ctx.strokeStyle = tone;
      ctx.lineWidth = 1.75;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(cx, startY);
      ctx.lineTo(cx, l0.mid);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = tone;
      ctx.beginPath();
      ctx.arc(cx, startY, 3.8, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = tone;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, l0.mid, 5, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      // Feed mode: broken faint gap down to crushed L0 bedrock
      ctx.strokeStyle = "rgba(16, 37, 65, 0.24)";
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 4]);
      ctx.beginPath();
      ctx.moveTo(cx, l3.top + 8);
      ctx.lineTo(cx, l0.mid);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = "rgba(16, 37, 65, 0.45)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(cx, l0.mid, 3.5, 0, Math.PI * 2);
      ctx.stroke();
    }

    drawGutterLabels(ctx, cssWidth, rootY, l0, readout.independence.canTriangulate);
    syncProbe(boxes);
  }

  // ── Gutter micro-labels: drawn last over an opaque paper knock-out, clamped inside gutter width ──
  function drawGutterLabel(ctx, text, cx, y, maxW) {
    ctx.font = '600 7.5px "DM Mono", monospace';
    const w = ctx.measureText(text).width;
    if (w > maxW) return;
    ctx.fillStyle = "#f3efe4";
    ctx.fillRect(cx - w / 2 - 2, y - 7.5, w + 4, 10);
    ctx.fillStyle = "rgba(16, 37, 65, 0.85)";
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    ctx.fillText(text, cx, y);
  }

  function drawGutterLabels(ctx, cssWidth, rootY, l0, triangulated) {
    const cx = cssWidth * 0.5;
    const maxW = cssWidth - 4;
    drawGutterLabel(ctx, "10→1", cx, Math.max(9, rootY - 9), maxW);
    if (triangulated) drawGutterLabel(ctx, "L3∩L1", cx, l0.mid + 21, maxW);
  }

  // ── Tactile depth probe: drag / arrow-key scrub along the USGS ruler ──
  let scrubbing = false;
  let probeRaf = 0;

  function measuredHeights() {
    const out = {};
    stackEl.querySelectorAll("[data-strata-layer]").forEach((el) => {
      out[el.getAttribute("data-strata-layer")] = el.getBoundingClientRect().height;
    });
    return out;
  }

  function setProbeY(px) {
    if (rulerEl) rulerEl.style.setProperty("--strata-probe-y", `${px.toFixed(1)}px`);
  }

  function syncProbe(boxes) {
    if (!rulerEl || scrubbing) return;
    const b = boxes && boxes[state.selectedLayerId];
    if (b) setProbeY(b.mid);
    const idx = LAYER_ORDER.indexOf(state.selectedLayerId);
    const layer = getLayerById(state.selectedLayerId);
    rulerEl.setAttribute("aria-valuenow", String(idx));
    rulerEl.setAttribute("aria-valuetext", `${layer.id} ${layer.name}, ${layer.depthLabel}`);
  }

  function scrubTo(clientY) {
    const rect = rulerEl.getBoundingClientRect();
    if (!rect.height) return;
    const ratio = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
    setProbeY(ratio * rect.height);
    const id = depthRatioToLayerId(ratio, measuredHeights());
    if (id !== state.selectedLayerId) selectLayer(id);
  }

  function setupRulerProbe() {
    if (!rulerEl) return;
    rulerEl.removeAttribute("aria-hidden");
    rulerEl.setAttribute("role", "slider");
    rulerEl.setAttribute("tabindex", "0");
    rulerEl.setAttribute("aria-label", "Excavation depth probe, 0 m to −120 m");
    rulerEl.setAttribute("aria-orientation", "vertical");
    rulerEl.setAttribute("aria-valuemin", "0");
    rulerEl.setAttribute("aria-valuemax", String(LAYER_ORDER.length - 1));

    rulerEl.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      scrubbing = true;
      rulerEl.classList.add("is-scrubbing");
      try {
        rulerEl.setPointerCapture(event.pointerId);
      } catch (_) {
        /* synthetic pointers may not be capturable */
      }
      scrubTo(event.clientY);
      event.preventDefault();
    });
    rulerEl.addEventListener("pointermove", (event) => {
      if (scrubbing) scrubTo(event.clientY);
    });
    const endScrub = () => {
      if (!scrubbing) return;
      scrubbing = false;
      rulerEl.classList.remove("is-scrubbing");
      window.cancelAnimationFrame(probeRaf);
      probeRaf = window.requestAnimationFrame(drawProvenanceGutter);
    };
    rulerEl.addEventListener("pointerup", endScrub);
    rulerEl.addEventListener("pointercancel", endScrub);
    rulerEl.addEventListener("lostpointercapture", endScrub);

    rulerEl.addEventListener("keydown", (event) => {
      const idx = LAYER_ORDER.indexOf(state.selectedLayerId);
      let next = idx;
      if (event.key === "ArrowDown" || event.key === "ArrowRight") next = Math.min(LAYER_ORDER.length - 1, idx + 1);
      else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = Math.max(0, idx - 1);
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = LAYER_ORDER.length - 1;
      else return;
      event.preventDefault();
      if (next !== idx) selectLayer(LAYER_ORDER[next]);
    });
  }

  // ── Shell Intersection check + mobile Active Stratum ribbon ──
  const shellTest = { drillId: "", mode: "" };
  let ribbonEl = null;

  function shellMode() {
    if (shellTest.drillId !== state.drillId) {
      shellTest.drillId = state.drillId;
      shellTest.mode = state.drillId === "triangulate" ? "grounded" : "feed";
    }
    return shellTest.mode;
  }

  function shellResult(mode) {
    const ev = evaluateIndependence(mode === "feed" ? ["feed", "ai"] : ["agency", "local", "resident"]);
    const text = ev.canTriangulate
      ? `Agency L3 ∩ Field L1 ∩ Affected · ${ev.independentRoots} independent shells · locks WHAT HOLDS`
      : `Viral Feed L4 + Synthetic AI L4 · ${ev.independentRoots} shallow root · echo loop — fails triangulation`;
    return { ev, text };
  }

  function decorateDossier() {
    const box = dossierEl.querySelector(".strata-umwelt-box");
    if (box) {
      const mode = shellMode();
      const { ev, text } = shellResult(mode);
      const row = document.createElement("div");
      row.className = "strata-shell-test";
      row.innerHTML = `
        <span class="strata-umwelt-tag">Shell test</span>
        <div class="strata-shell-body">
          <div class="strata-shell-toggle" role="group" aria-label="Shell intersection check">
            <button type="button" data-strata-shell-test="feed" aria-pressed="${mode === "feed"}">Feed + AI</button>
            <button type="button" data-strata-shell-test="grounded" aria-pressed="${mode === "grounded"}">Agency ∩ Field</button>
          </div>
          <p class="strata-shell-result${ev.canTriangulate ? " is-converged" : ""}">${escapeHtml(text)}</p>
        </div>`;
      box.appendChild(row);
      const holds = dossierEl.querySelector(".strata-synth-card.is-holds");
      if (holds) {
        holds.classList.toggle("is-converged", ev.canTriangulate);
        const drillTri = computeStrataReadout(state.caseId, state.drillId).independence.canTriangulate;
        const badge = holds.querySelector(".strata-synth-head span");
        if (badge && ev.canTriangulate !== drillTri) {
          badge.textContent = ev.canTriangulate ? "Converged · L3 ∩ L1" : "Echo loop · 1 shallow root";
        }
      }
    }
    renderRibbon();
  }

  function renderRibbon() {
    const plate = stackEl.closest(".strata-plate");
    if (!plate) return;
    if (!ribbonEl) {
      ribbonEl = document.createElement("div");
      ribbonEl.className = "strata-ribbon";
      ribbonEl.setAttribute("data-strata-ribbon", "");
      ribbonEl.addEventListener("click", (event) => {
        if (event.target.closest("[data-strata-ribbon-open]")) {
          openBrief(getCaseById(state.caseId).articleId);
        }
      });
      plate.insertAdjacentElement("afterend", ribbonEl);
    }
    const scenario = getCaseById(state.caseId);
    const layer = getLayerById(state.selectedLayerId);
    const quote =
      layer.id === "L4" ? scenario.l4Headline
      : layer.id === "L3" ? scenario.l3Quote
      : layer.id === "L2" ? scenario.l2SpokenCadence
      : layer.id === "L1" ? scenario.l1FieldQuote
      : scenario.l0PhysicalGround;
    ribbonEl.innerHTML = `
      <p class="strata-ribbon-kicker">${escapeHtml(layer.id)} · ${escapeHtml(layer.depthLabel)} · ${escapeHtml(layer.name)}</p>
      <p class="strata-ribbon-quote">${escapeHtml(quote)}</p>
      <button type="button" data-strata-ribbon-open>Open multi-source seminar →</button>`;
  }

  dossierEl.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-strata-shell-test]");
    if (!btn) return;
    shellTest.drillId = state.drillId;
    shellTest.mode = btn.getAttribute("data-strata-shell-test");
    renderDossier();
  });

  setupRulerProbe();

  function announce(msg) {
    if (liveStatusEl) liveStatusEl.textContent = msg;
  }

  function renderAll(immediateHeights = false) {
    renderCaseTabs();
    renderDrillBar();
    renderHeaderAndTelemetry();
    renderStrataStack();
    renderDossier();
    syncTargetHeights(immediateHeights);
    window.requestAnimationFrame(() => {
      applyHeightsToDom();
      drawProvenanceGutter();
    });
  }

  function selectCase(caseId) {
    const next = getCaseById(caseId);
    state.caseId = next.id;
    renderAll(false);
    announce(`Loaded case ${next.shortTitle}`);
  }

  function selectDrill(drillId) {
    const next = getDrillById(drillId);
    state.drillId = next.id;
    state.selectedLayerId = next.layer;
    renderAll(false);
    announce(`Observer core-drill set to ${next.label}`);
  }

  function selectLayer(layerId) {
    const next = getLayerById(layerId);
    state.selectedLayerId = next.id;
    renderStrataStack();
    renderDossier();
    window.requestAnimationFrame(() => drawProvenanceGutter());
    announce(`Inspecting ${next.id} ${next.name}`);
  }

  caseTabsEl.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-strata-case]");
    if (!btn) return;
    selectCase(btn.getAttribute("data-strata-case"));
  });

  drillBarEl.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-strata-drill]");
    if (!btn) return;
    selectDrill(btn.getAttribute("data-strata-drill"));
  });

  stackEl.addEventListener("click", (event) => {
    const band = event.target.closest("[data-strata-layer]");
    if (!band) return;
    selectLayer(band.getAttribute("data-strata-layer"));
  });

  dossierEl.addEventListener("click", (event) => {
    const openBtn = event.target.closest("[data-strata-open-brief]");
    if (!openBtn) return;
    const articleId = openBtn.getAttribute("data-strata-open-brief");
    if (articleId) openBrief(articleId);
  });

  let resizeTimer = 0;
  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      syncTargetHeights(true);
    }, 120);
  });

  renderAll(true);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      applyHeightsToDom();
      drawProvenanceGutter();
    });
  }

  const api = {
    getState() {
      return {
        caseId: state.caseId,
        drillId: state.drillId,
        selectedLayerId: state.selectedLayerId,
        caseCount: STRATA_CASES.length,
        layerCount: STRATA_LAYERS.length,
        readout: computeStrataReadout(state.caseId, state.drillId)
      };
    },
    selectCase,
    selectDrill,
    selectLayer,
    openActiveBrief() {
      const scenario = getCaseById(state.caseId);
      openBrief(scenario.articleId);
    }
  };

  window.SynergyStrata = api;
  return api;
}
