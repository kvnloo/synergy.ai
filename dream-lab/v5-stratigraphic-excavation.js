import {
  REFRACTION_CASES,
  OBSERVER_SHELLS,
  PROJECTION_LAYERS,
  articles,
  diversityStats
} from "./dream-data.js";

const LAYER_ORDER = ["L4", "L3", "L2", "L1", "L0"];

const LAYER_BY_ID = Object.fromEntries(
  PROJECTION_LAYERS.map((layer) => [layer.id, layer])
);

const SHELL_BY_ID = Object.fromEntries(
  OBSERVER_SHELLS.map((shell) => [shell.id, shell])
);

const LAYER_DEPTH_BOUNDS = {
  L4: { top: 0, bottom: -12, anchor: 0, label: "0m" },
  L3: { top: -12, bottom: -35, anchor: -12, label: "−12m" },
  L2: { top: -35, bottom: -70, anchor: -35, label: "−35m" },
  L1: { top: -70, bottom: -110, anchor: -70, label: "−70m" },
  L0: { top: -110, bottom: -120, anchor: -120, label: "−120m" }
};

const CASE_SHORT_TITLES = {
  "sudan-corridor": "Sudan Corridor",
  "night-heat-grid": "Night Heat & Grid",
  "glp1-patent-counterfeit": "GLP-1 & Counterfeits",
  "ai-slop-consensus": "AI Slop Consensus"
};

/**
 * Grounded 10-card viral crust datasets derived strictly from each case's
 * documented late-2026 distortion mechanics in `dream-data.js`.
 */
const VIRAL_CRUST_CLONES = {
  "sudan-corridor": {
    singleRootLabel: "1 SMEAR CLIP / FAKE UN FEE PORTAL",
    singleRootDetail: "Zero ground verification · 0 clinic diesel checks",
    faultCallout: "Clinic diesel: 0h · Checkpoint B rotated",
    cards: [
      { handle: "@breaking_wire", text: "Aid is blocked in Sudan — share fast" },
      { handle: "UN-Aid-Register.net", text: "Emergency aid form — pay transfer fee" },
      { handle: "@geo_clip_12s", text: "12s clip accuses ERR volunteers of spying" },
      { handle: "AutoNewsFarm #412", text: "Ongoing crisis driven by logistics" },
      { handle: "@outrage_reel", text: "Zero Western feed reach · partisan rage" },
      { handle: "WhatsApp Fwd ×84", text: "Trucks reached border — clinic is open!" },
      { handle: "ZeroClickBot", text: "International orgs working to deliver aid" },
      { handle: "FakeUN-Portal", text: "Verify family ID on unverified UN clone" },
      { handle: "@conflict_takes", text: "Partisan blame thread · 19k quote replies" },
      { handle: "CloneDesk AI", text: "Port warehouse stocks full — access slow" }
    ]
  },
  "night-heat-grid": {
    singleRootLabel: "1 AIRPORT THERMOMETER (41°C) + GRID WAR",
    singleRootDetail: "Omits 30°C overnight floor & 14h feeder trip",
    faultCallout: "Tripped feeder (14h dark) · 04:00 ER surge",
    cards: [
      { handle: "@weather_alert_hd", text: "CITY HITS 41°C RED MAP RECORD!" },
      { handle: "@grid_culture_war", text: "Green mandates tripped the city grid!" },
      { handle: "@ai_grid_takes", text: "No, AI data centers melted the feeders!" },
      { handle: "@summer_aesthetic", text: "41°C heatwave outfit reel · 1.2M views" },
      { handle: "AutoBrief AI", text: "Officials advise: hydrate & stay indoors" },
      { handle: "@city_feed_bot", text: "Visit cooling centers (omits 18:00 close)" },
      { handle: "ClonePortal #19", text: "Extreme heat causes temporary outages" },
      { handle: "@hot_take_daily", text: "Just run AC overnight — problem solved" },
      { handle: "ViralMapClip", text: "Crimson daytime forecast graphic repost" },
      { handle: "ZeroClickBot", text: "Residents urged to avoid daytime work" }
    ]
  },
  "glp1-patent-counterfeit": {
    singleRootLabel: "1 $60 DM PEPTIDE POST + WILLPOWER THREAD",
    singleRootDetail: "Hides insulin-laced ER shock & WHO <10% reach",
    faultCallout: "Insulin-laced fake pen · 4-mo clinic queue",
    cards: [
      { handle: "@peptides_dm_60", text: "$60 'research pen' — DM for instant ship" },
      { handle: "@celeb_glowup", text: "Celebrity transformation reel · 4.8M" },
      { handle: "@discipline_bro", text: "Weight-loss shots = cheating willpower" },
      { handle: "AffiliateBioLink", text: "Code SAVE20 for unverified peptide vials" },
      { handle: "ZeroClick AI", text: "Shots go generic; maintain diet & exercise" },
      { handle: "@triple_agonist", text: "Conflates sema, tirz & unapproved drugs" },
      { handle: "FarmDigest #88", text: "Weight-loss shots go generic everywhere" },
      { handle: "@moral_fitness", text: "Moral discipline debate · 32k outrage hits" },
      { handle: "GreyShop Tok", text: "No prescription needed · fast cold pack" },
      { handle: "AutoHealthBlog", text: "2026 generic boom (omits US/EU 2030 lock)" }
    ]
  },
  "ai-slop-consensus": {
    singleRootLabel: "1 UNVERIFIED UPSTREAM MEMO (0 WITNESSES)",
    singleRootDetail: "Cloned across 3,749 AI content farms · 35% false claims",
    faultCallout: "1 unverified memo vs primary verbatim span",
    cards: [
      { handle: "AI Farm #0014", text: "Multiple sources confirm viral claim" },
      { handle: "AI Farm #0389", text: "Broad consensus emerges across reports" },
      { handle: "AI Farm #0741", text: "Experts agree on shocking leaked memo" },
      { handle: "@viral_screenshot", text: "10 accounts posting identical screenshot" },
      { handle: "SearchChat AI", text: "Several sources report consistent findings" },
      { handle: "AI Farm #1208", text: "Breaking: verified by multiple outlets" },
      { handle: "AI Farm #1955", text: "Consensus narrative confirmed today" },
      { handle: "@reply_rage", text: "Outrage reply boosted over chronology" },
      { handle: "AI Farm #2890", text: "Zero-click fluent prose (0 primary links)" },
      { handle: "AI Farm #3749", text: "Synthetic rewrite #3,749 of 1 memo" }
    ]
  }
};

/**
 * Instrument 1: 3 Observer Core-Drill Shells that physically warp
 * the vertical height of all 5 geological strata.
 */
const CORE_DRILL_SHELLS = [
  {
    id: "distant",
    code: "SHELL A",
    name: "Distant Feed Reader",
    summary: "52% Viral Crust · L0 crushed to 36px",
    previewRatios: [52, 18, 12, 12, 6],
    computeHeights(stageH) {
      const l0 = 36;
      const l4 = Math.round(stageH * 0.52);
      const rem = Math.max(90, stageH - l4 - l0);
      const l3 = Math.round(rem * 0.44);
      const l2 = Math.round(rem * 0.29);
      const l1 = Math.max(24, stageH - l4 - l3 - l2 - l0);
      return { L4: l4, L3: l3, L2: l2, L1: l1, L0: l0 };
    }
  },
  {
    id: "agency",
    code: "SHELL B",
    name: "Agency / Policy Desk",
    summary: "42% Agency Sitrep · L1 compressed",
    previewRatios: [13, 42, 18, 11, 16],
    computeHeights(stageH) {
      const l4 = Math.round(stageH * 0.13);
      const l3 = Math.round(stageH * 0.42);
      const l2 = Math.round(stageH * 0.18);
      const l1 = Math.round(stageH * 0.11);
      const l0 = Math.max(48, stageH - l4 - l3 - l2 - l1);
      return { L4: l4, L3: l3, L2: l2, L1: l1, L0: l0 };
    }
  },
  {
    id: "responder",
    code: "SHELL C",
    name: "Local Responder",
    summary: "L4 thin skin · 70% Field + Bedrock",
    previewRatios: [7, 10, 13, 31, 39],
    computeHeights(stageH) {
      const l4 = Math.min(48, Math.max(40, Math.round(stageH * 0.072)));
      const l3 = Math.round(stageH * 0.105);
      const l2 = Math.round(stageH * 0.125);
      const l1 = Math.round(stageH * 0.305);
      const l0 = Math.max(120, stageH - l4 - l3 - l2 - l1);
      return { L4: l4, L3: l3, L2: l2, L1: l1, L0: l0 };
    }
  }
];

const DRILL_BY_ID = Object.fromEntries(CORE_DRILL_SHELLS.map((s) => [s.id, s]));

const STRATUM_COLORS = {
  L4: "#dc3518",
  L3: "#9b5c0c",
  L2: "#c7a568",
  L1: "#82b8ff",
  L0: "#d8ff65"
};

const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

const state = {
  caseId: REFRACTION_CASES[0].id,
  shellId: "distant", // Default bloated viral crust for the 3-second shock
  cleaverDepth: 0, // Meters: 0 down to -120
  activeLayerId: "L4",
  stageHeight: 672,
  heights: { L4: 349, L3: 126, L2: 83, L1: 78, L0: 36 },
  velocities: { L4: 0, L3: 0, L2: 0, L1: 0, L0: 0 },
  targets: { L4: 349, L3: 126, L2: 83, L1: 78, L0: 36 },
  draggingCleaver: false,
  canvasDpr: Math.min(window.devicePixelRatio || 1, 2),
  animTime: 0,
  lastFrameTs: 0,
  rafId: null
};

const dom = {};

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getCurrentCase() {
  return REFRACTION_CASES.find((c) => c.id === state.caseId) || REFRACTION_CASES[0];
}

function getLinkedArticle(caseItem) {
  return articles.find((a) => a.id === caseItem.articleId) || null;
}

function getArticleSources(article, max = 4) {
  if (!article || !Array.isArray(article.slides)) return [];
  const seen = new Set();
  const list = [];
  for (const slide of article.slides) {
    for (const source of slide.sources || []) {
      const key = source.url || source.title;
      if (!key || seen.has(key)) continue;
      seen.add(key);
      list.push(source);
      if (list.length >= max) return list;
    }
  }
  return list;
}

function formatDepth(meters) {
  const rounded = Math.round(meters);
  return rounded === 0 ? "0m" : `−${Math.abs(rounded)}m`;
}

function depthToLayerId(depthMeters) {
  if (depthMeters > -12) return "L4";
  if (depthMeters > -35) return "L3";
  if (depthMeters > -70) return "L2";
  if (depthMeters > -110) return "L1";
  return "L0";
}

function getStrataTopOffsets() {
  const tops = {};
  let y = 0;
  for (const id of LAYER_ORDER) {
    tops[id] = y;
    y += state.heights[id];
  }
  return tops;
}

/**
 * Converts a continuous depth in meters [0 .. -120] to the live pixel Y
 * inside the currently warped geological cross-section.
 */
function depthToPixelY(depthMeters) {
  const d = Math.max(-120, Math.min(0, depthMeters));
  const tops = getStrataTopOffsets();
  for (const id of LAYER_ORDER) {
    const b = LAYER_DEPTH_BOUNDS[id];
    const h = state.heights[id];
    if (d <= b.top && d >= b.bottom) {
      const span = b.top - b.bottom;
      const frac = span > 0 ? (b.top - d) / span : 0;
      if (id === "L4" && d === 0) {
        return tops[id] + 3;
      }
      if (id === "L0" && d === -120) {
        if (h >= 142) {
          const seam = dom.strata.L0?.querySelector(".l0-action-seam");
          if (seam) {
            const vpTop = dom.strataViewport.getBoundingClientRect().top;
            const seamTop = seam.getBoundingClientRect().top - vpTop;
            if (seamTop > tops[id] + 24 && seamTop < state.stageHeight - 10) {
              return seamTop;
            }
          }
          return tops[id] + h - 62;
        }
        return tops[id] + h * 0.5;
      }
      return tops[id] + frac * h;
    }
  }
  return state.stageHeight - 18;
}

/**
 * Converts a pointer Y coordinate inside the depth ruler to meters [0 .. -120].
 */
function pixelYToDepth(py) {
  const clampedY = Math.max(0, Math.min(state.stageHeight, py));
  const tops = getStrataTopOffsets();
  for (const id of LAYER_ORDER) {
    const top = tops[id];
    const h = Math.max(1, state.heights[id]);
    const bottom = top + h;
    if (clampedY <= bottom || id === "L0") {
      const b = LAYER_DEPTH_BOUNDS[id];
      const frac = Math.max(0, Math.min(1, (clampedY - top) / h));
      return b.top - frac * (b.top - b.bottom);
    }
  }
  return -120;
}

/* ── Build Static Chrome (Folio Tabs, Core-Drill Switch, Ruler Markers) ── */

function buildCaseTabs() {
  dom.caseTabs.innerHTML = REFRACTION_CASES.map((item, idx) => {
    const active = item.id === state.caseId;
    const label = CASE_SHORT_TITLES[item.id] || item.title;
    return `
      <button
        type="button"
        class="folio-tab${active ? " is-active" : ""}"
        role="tab"
        aria-selected="${active ? "true" : "false"}"
        data-case-id="${escapeHtml(item.id)}"
      >
        <span class="folio-tab-num">0${idx + 1}</span>
        <span>${escapeHtml(label)}</span>
      </button>
    `;
  }).join("");
}

function buildCoreDrillSwitch() {
  dom.coreDrillSwitch.innerHTML = CORE_DRILL_SHELLS.map((shell) => {
    const active = shell.id === state.shellId;
    const bars = shell.previewRatios
      .map((pct, i) => {
        const lid = LAYER_ORDER[i];
        return `<span style="width:${pct}%;background:${STRATUM_COLORS[lid]}"></span>`;
      })
      .join("");
    return `
      <button
        type="button"
        class="drill-btn${active ? " is-active" : ""}"
        aria-pressed="${active ? "true" : "false"}"
        data-shell-id="${escapeHtml(shell.id)}"
      >
        <span class="drill-btn-top">
          <span>${escapeHtml(shell.code)}</span>
          <span>${shell.id === "distant" ? "0m↑" : shell.id === "agency" ? "−12m" : "−120m↓"}</span>
        </span>
        <span class="drill-btn-name">${escapeHtml(shell.name)}</span>
        <span class="drill-profile-bar" aria-hidden="true">${bars}</span>
      </button>
    `;
  }).join("");
}

function buildRulerMarkers() {
  dom.rulerMarkers.innerHTML = LAYER_ORDER.map((id) => {
    const b = LAYER_DEPTH_BOUNDS[id];
    return `<div class="ruler-marker" data-layer="${id}">${b.label}</div>`;
  }).join("");
}

/* ── Render Strata Interiors for the Active Case ── */

function renderCaseHeader() {
  const c = getCurrentCase();
  dom.caseDomain.textContent = c.domain;
  dom.caseGap.textContent = c.attentionGap;
  dom.caseTitle.textContent = c.title;
}

function renderAllStrata() {
  const c = getCurrentCase();
  const crust = VIRAL_CRUST_CLONES[c.id] || VIRAL_CRUST_CLONES["sudan-corridor"];
  const article = getLinkedArticle(c);
  const stats = article ? diversityStats(article) : { sources: 0, lenses: 0, orgs: 0, quoted: 0, thinSlides: 0 };
  const distortionPct = Math.round((c.shells.feed.distortion || 0.9) * 100);

  // L4: 0m Algorithmic Crust
  const repostCardsHtml = crust.cards
    .map(
      (card, idx) => `
      <article class="repost-card" data-repost-idx="${idx}">
        <span class="repost-handle">${escapeHtml(card.handle)}</span>
        <span class="repost-text">${escapeHtml(card.text)}</span>
      </article>
    `
    )
    .join("");

  dom.strata.L4.innerHTML = `
    <div class="stratum-head">
      <div class="stratum-ident">
        <span class="stratum-code">L4 · 0m</span>
        <span class="stratum-name">Algorithmic Surface</span>
        <span class="stratum-hairline-note">· COLLAPSED CRUST · 10 CLONES → 1 MEMO (${distortionPct}% DISTORTION)</span>
      </div>
      <span class="stratum-stat" data-height-stat="L4">52% · ${distortionPct}% DISTORTION</span>
    </div>
    <div class="stratum-body">
      <div class="l4-scream-banner">
        <h3 class="l4-scream-headline">${escapeHtml(c.shells.feed.headline)}</h3>
        <span class="l4-distortion-badge">10 REPOSTS → 1 ROOT</span>
      </div>
      <div class="viral-repost-grid stratum-expanded-only" id="viral-repost-grid">
        ${repostCardsHtml}
      </div>
      <div class="l4-root-cavern stratum-expanded-only" id="l4-root-cavern">
        <div class="l4-single-root-pill" id="l4-single-root-pill">
          <strong>1 SHALLOW ROOT:</strong>
          <span class="l4-single-root-label">${escapeHtml(crust.singleRootLabel)}</span>
        </div>
      </div>
    </div>
  `;

  // L3: -12m Collective Story & Agency Sitrep
  dom.strata.L3.innerHTML = `
    <div class="stratum-head">
      <div class="stratum-ident">
        <span class="stratum-code">L3 · −12m</span>
        <span class="stratum-name">Collective Story &amp; Agency Sitrep</span>
        <span class="stratum-hairline-note">· ${escapeHtml(c.shells.agency.headline)}</span>
      </div>
      <span class="stratum-stat" data-height-stat="L3">${stats.sources} SOURCES · ${stats.lenses} LENS${stats.lenses === 1 ? "" : "ES"}</span>
    </div>
    <div class="stratum-body">
      <h3 class="l3-broadsheet-headline">${escapeHtml(c.shells.agency.headline)}</h3>
      <p class="l3-excerpt stratum-expanded-only">${escapeHtml(c.shells.agency.excerpt)}</p>
      <div class="l3-compare-grid stratum-expanded-only">
        <div class="l3-compare-col">
          <h4>Policy Telemetry (${Math.round(c.shells.agency.distortion * 100)}% Distortion)</h4>
          <p>${escapeHtml(c.shells.agency.visibleFacts.join(" · "))}</p>
        </div>
        <div class="l3-compare-col is-ai">
          <h4>Zero-Click AI Blur (${Math.round(c.shells.ai.distortion * 100)}% Distortion)</h4>
          <p>${escapeHtml(c.shells.ai.excerpt)}</p>
        </div>
      </div>
      <div class="l3-ledger-strip stratum-expanded-only">
        <span class="ledger-chip">Brief: ${stats.sources} sources</span>
        <span class="ledger-chip">${stats.orgs} orgs · ${stats.lenses} lens${stats.lenses === 1 ? "" : "es"}</span>
        <span class="ledger-chip">Diplomatic blind spot: ${escapeHtml(c.shells.agency.hiddenFacts[0] || "local gate")}</span>
      </div>
    </div>
  `;

  // L2: -35m Language & Oral Resonance
  dom.strata.L2.innerHTML = `
    <div class="stratum-head">
      <div class="stratum-ident">
        <span class="stratum-code">L2 · −35m</span>
        <span class="stratum-name">Language &amp; Sound Sediment</span>
        <span class="stratum-hairline-note">· “${escapeHtml(c.headlineCompressed)}” strips lived voice</span>
      </div>
      <span class="stratum-stat" data-height-stat="L2">COMPRESSION LAYER</span>
    </div>
    <div class="stratum-body">
      <div class="l2-compression-pair">
        <div class="l2-compressed-pill">HEADLINE: “${escapeHtml(c.headlineCompressed)}”</div>
        <span class="l2-arrow" aria-hidden="true">≠</span>
        <p class="l2-spoken-quote">${escapeHtml(c.shells.resident.excerpt)}</p>
      </div>
    </div>
  `;

  // L1: -70m Perceptual Horizon (Umwelt)
  dom.strata.L1.innerHTML = `
    <div class="stratum-head">
      <div class="stratum-ident">
        <span class="stratum-code">L1 · −70m</span>
        <span class="stratum-name">Perceptual Horizon · Field Umwelt</span>
        <span class="stratum-hairline-note">· ${escapeHtml(c.shells.local.headline)}</span>
      </div>
      <span class="stratum-stat" data-height-stat="L1">FAULT SHEAR ZONE</span>
    </div>
    <div class="stratum-body">
      <p class="l1-compact-line">${escapeHtml(c.shells.local.headline)}</p>
      <div class="l1-voices-grid stratum-expanded-only">
        <article class="l1-voice-card">
          <div class="l1-voice-role">Field Responder · ${Math.round(c.shells.local.distortion * 100)}% distortion</div>
          <h3 class="l1-voice-head">${escapeHtml(c.shells.local.headline)}</h3>
          <p class="l1-voice-quote">${escapeHtml(c.shells.local.excerpt)}</p>
        </article>
        <article class="l1-voice-card is-resident">
          <div class="l1-voice-role">Affected Person · ${Math.round(c.shells.resident.distortion * 100)}% distortion</div>
          <h3 class="l1-voice-head">${escapeHtml(c.shells.resident.headline)}</h3>
          <p class="l1-voice-quote">${escapeHtml(c.shells.resident.excerpt)}</p>
        </article>
      </div>
      <div class="l1-fault-strip stratum-expanded-only">
        <strong>Where They Pull Apart</strong>${escapeHtml(c.whereTheyPullApart)}
      </div>
    </div>
  `;

  // L0: -120m Physical Ground & Acid-Lime Action Bedrock
  const sortedNodes = [...c.physicalNodes].sort((a, b) => b.thermal - a.thermal);
  const nodeChipsHtml = sortedNodes
    .map((node, idx) => {
      const isCrit = idx < 2 || node.thermal >= 0.88;
      return `
        <span class="bedrock-node-chip${isCrit ? " is-critical" : ""}" data-node-id="${escapeHtml(node.id)}">
          <span class="bedrock-node-heat" aria-hidden="true"></span>
          <span>${escapeHtml(node.label)}</span>
        </span>
      `;
    })
    .join("");

  dom.strata.L0.innerHTML = `
    <div class="stratum-head">
      <div class="stratum-ident">
        <span class="stratum-code">L0 · −120m</span>
        <span class="stratum-name">Physical Ground</span>
        <span class="stratum-hairline-note">· BURIED 36px SLIVER · ${escapeHtml(crust.faultCallout)}</span>
      </div>
      <span class="stratum-stat" data-height-stat="L0">BEDROCK &amp; LEVER</span>
    </div>
    <div class="stratum-body">
      <p class="l0-ground-copy">${escapeHtml(c.physicalGround)}</p>
      <div class="l0-nodes-row stratum-expanded-only">
        ${nodeChipsHtml}
      </div>
      <div class="l0-action-seam stratum-expanded-only">
        <span class="action-seam-badge">BOUNDED HUMAN LEVER</span>
        <p class="action-seam-text">${escapeHtml(c.lever)}</p>
      </div>
    </div>
  `;
}

/* ── Render Right-Hand Delaminated Core Sample Inspector ── */

function renderCoreInspector() {
  const c = getCurrentCase();
  const crust = VIRAL_CRUST_CLONES[c.id] || VIRAL_CRUST_CLONES["sudan-corridor"];
  const layerId = state.activeLayerId;
  const layer = LAYER_BY_ID[layerId];
  const article = getLinkedArticle(c);
  const stats = article
    ? diversityStats(article)
    : { sources: 0, lenses: 0, orgs: 0, quoted: 0, thinSlides: 0 };
  const primarySources = getArticleSources(article, 3);

  dom.coreInspector.dataset.layer = layerId;
  dom.inspectorDepthPill.textContent = `${formatDepth(state.cleaverDepth)} · ${layerId}`;

  const idx = LAYER_ORDER.indexOf(layerId);
  dom.stepShallower.disabled = idx <= 0;
  dom.stepDeeper.disabled = idx >= LAYER_ORDER.length - 1;

  let detailMarkup = "";

  if (layerId === "L4") {
    const feed = c.shells.feed;
    const ai = c.shells.ai;
    detailMarkup = `
      <div class="inspector-section">
        <p class="inspector-section-label">Viral Distortion · ${Math.round(feed.distortion * 100)}% Signal Loss · ${SHELL_BY_ID.feed.bandwidth}</p>
        <h4 class="inspector-headline">${escapeHtml(feed.headline)}</h4>
        <blockquote class="inspector-quote">${escapeHtml(feed.excerpt)}</blockquote>
      </div>
      <div class="inspector-section">
        <p class="inspector-section-label">10-to-1 Circular Root Trap</p>
        <p class="inspector-layer-epistemic"><strong>${escapeHtml(crust.singleRootLabel)}</strong> — ${escapeHtml(crust.singleRootDetail)}. Synthetic AI layer (${Math.round(ai.distortion * 100)}% distortion) then smooths this into: <em>${escapeHtml(ai.excerpt)}</em></p>
      </div>
      <div class="fact-columns">
        <div class="fact-box">
          <h4>Amplified on 0m Crust</h4>
          <ul>${feed.visibleFacts.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}</ul>
        </div>
        <div class="fact-box is-hidden-facts">
          <h4>Buried Below Crust</h4>
          <ul>${feed.hiddenFacts.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}</ul>
        </div>
      </div>
    `;
  } else if (layerId === "L3") {
    const ag = c.shells.agency;
    const sourcesHtml = primarySources
      .map((src) => {
        const snippet = src.quote || src.claim || src.note || "";
        return `
          <li class="source-receipt">
            <a href="${escapeHtml(src.url)}" target="_blank" rel="noreferrer">${escapeHtml(src.title)} ↗</a>
            ${snippet ? `<p>${escapeHtml(snippet)}</p>` : ""}
          </li>
        `;
      })
      .join("");
    detailMarkup = `
      <div class="inspector-section">
        <p class="inspector-section-label">Agency Sitrep · ${Math.round(ag.distortion * 100)}% Distortion · ${SHELL_BY_ID.agency.bandwidth}</p>
        <h4 class="inspector-headline">${escapeHtml(ag.headline)}</h4>
        <blockquote class="inspector-quote">${escapeHtml(ag.excerpt)}</blockquote>
      </div>
      <div class="fact-columns">
        <div class="fact-box">
          <h4>Visible at Policy Desk</h4>
          <ul>${ag.visibleFacts.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}</ul>
        </div>
        <div class="fact-box is-hidden-facts">
          <h4>Omitted by Diplomacy</h4>
          <ul>${ag.hiddenFacts.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}</ul>
        </div>
      </div>
      <div class="inspector-section">
        <p class="inspector-section-label">Primary Seminar Lineage (${stats.sources} sources · ${stats.lenses} lens${stats.lenses === 1 ? "" : "es"} · ${stats.orgs} orgs)</p>
        <ul class="source-receipt-list">${sourcesHtml}</ul>
      </div>
    `;
  } else if (layerId === "L2") {
    detailMarkup = `
      <div class="inspector-section">
        <p class="inspector-section-label">Headline Compression vs Embodied Voice</p>
        <div class="fact-box is-hidden-facts">
          <h4>Flat Static Headline (L4/L2 Collapse)</h4>
          <p style="margin:0;font-family:var(--font-mono);font-size:12px;">“${escapeHtml(c.headlineCompressed)}”</p>
        </div>
      </div>
      <div class="inspector-section">
        <p class="inspector-section-label">Primary Spoken Cadence — Field Responder</p>
        <blockquote class="inspector-quote">${escapeHtml(c.shells.local.excerpt)}</blockquote>
      </div>
      <div class="inspector-section">
        <p class="inspector-section-label">Primary Spoken Cadence — Affected Person</p>
        <blockquote class="inspector-quote">${escapeHtml(c.shells.resident.excerpt)}</blockquote>
      </div>
      <div class="inspector-section">
        <p class="inspector-section-label">What Still Remains Open</p>
        <p class="inspector-layer-epistemic">${escapeHtml(c.stillOpen)}</p>
      </div>
    `;
  } else if (layerId === "L1") {
    detailMarkup = `
      <div class="inspector-section">
        <p class="inspector-section-label">Fault-Line Contradiction · Where They Pull Apart</p>
        <blockquote class="inspector-quote">${escapeHtml(c.whereTheyPullApart)}</blockquote>
      </div>
      <div class="fact-columns">
        <div class="fact-box">
          <h4>Field Responder Sees</h4>
          <ul>${c.shells.local.visibleFacts.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}</ul>
        </div>
        <div class="fact-box">
          <h4>Affected Person Lives</h4>
          <ul>${c.shells.resident.visibleFacts.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}</ul>
        </div>
      </div>
      <div class="inspector-section">
        <p class="inspector-section-label">Field Witness · ${SHELL_BY_ID.local.bandwidth}</p>
        <p class="inspector-layer-epistemic">${escapeHtml(c.shells.local.excerpt)}</p>
      </div>
      <div class="inspector-section">
        <p class="inspector-section-label">What Holds Across Lenses</p>
        <p class="inspector-layer-epistemic">${escapeHtml(c.whatHolds)}</p>
      </div>
    `;
  } else {
    // L0: -120m Physical Ground & Bounded Action Bedrock
    const sourcesHtml = primarySources
      .map((src) => {
        const snippet = src.quote || src.claim || src.note || "";
        return `
          <li class="source-receipt">
            <a href="${escapeHtml(src.url)}" target="_blank" rel="noreferrer">${escapeHtml(src.title)} ↗</a>
            ${snippet ? `<p>${escapeHtml(snippet)}</p>` : ""}
          </li>
        `;
      })
      .join("");

    detailMarkup = `
      <div class="inspector-section">
        <p class="inspector-section-label">Uncompressed Physical Ground · −120m Bedrock</p>
        <p class="inspector-layer-epistemic">${escapeHtml(c.physicalGround)}</p>
      </div>
      <div class="inspector-lever-card">
        <h4>Acid-Lime Action Seam · Bounded Human Lever</h4>
        <p>${escapeHtml(c.lever)}</p>
      </div>
      <div class="fact-columns">
        <div class="fact-box">
          <h4>What Holds</h4>
          <p style="margin:0;font-size:12px;line-height:1.4;">${escapeHtml(c.whatHolds)}</p>
        </div>
        <div class="fact-box">
          <h4>Still Open</h4>
          <p style="margin:0;font-size:12px;line-height:1.4;">${escapeHtml(c.stillOpen)}</p>
        </div>
      </div>
      <div class="inspector-section">
        <p class="inspector-section-label">Verified Brief Receipts (${stats.sources} sources${stats.thinSlides ? ` · ${stats.thinSlides} thin` : ""})</p>
        <ul class="source-receipt-list">${sourcesHtml}</ul>
      </div>
    `;
  }

  dom.inspectorContent.innerHTML = `
    <div>
      <h3 class="inspector-layer-title">${escapeHtml(layer.name)}</h3>
      <p class="inspector-layer-epistemic">${escapeHtml(layer.summary)}</p>
    </div>
    <div class="inspector-loss-bar">
      <strong>Compression Cost:</strong> ${escapeHtml(layer.loss)}
    </div>
    ${detailMarkup}
  `;

  dom.inspectorSourceSummary.textContent = `${stats.sources} brief sources · ${stats.orgs} orgs · ${stats.quoted} quoted`;

  if (layerId === "L0" && state.shellId === "responder") {
    dom.excavateCta.textContent = "Surface to 0m Feed ↑";
    dom.excavateCta.dataset.action = "surface";
  } else {
    dom.excavateCta.textContent = "Drill to −120m Bedrock ↓";
    dom.excavateCta.dataset.action = "bedrock";
  }
}

/* ── Apply Live Strata Heights, Adaptive Density, Ruler & Cleaver Positions ── */

function syncLayoutToDOM() {
  const totalH = Math.max(1, state.stageHeight);
  const tops = getStrataTopOffsets();

  for (const id of LAYER_ORDER) {
    const el = dom.strata[id];
    const h = state.heights[id];
    el.style.height = `${h.toFixed(2)}px`;

    el.classList.toggle("is-hairline", h < 56);
    el.classList.toggle("is-compact", h >= 56 && h < 142);
    el.classList.toggle("is-expanded", h >= 142);
    el.classList.toggle("is-cleaved", id === state.activeLayerId);

    const pct = Math.round((h / totalH) * 100);
    const statEl = el.querySelector(`[data-height-stat="${id}"]`);
    if (statEl) {
      if (id === "L4") {
        const dist = Math.round(getCurrentCase().shells.feed.distortion * 100);
        statEl.textContent = h < 56 ? `${Math.round(h)}px SKIN · ${dist}%` : `${pct}% CRUST · ${dist}% DISTORTION`;
      } else if (id === "L0") {
        statEl.textContent = h < 56 ? `${Math.round(h)}px BURIED` : `${pct}% BEDROCK · −120m`;
      } else {
        statEl.textContent = `${pct}% · ${Math.round(h)}px`;
      }
    }
  }

  // Update header ratio telemetry
  const l4Pct = Math.round((state.heights.L4 / totalH) * 100);
  const l0Px = Math.round(state.heights.L0);
  const l0Pct = Math.round((state.heights.L0 / totalH) * 100);
  dom.drillRatioReadout.textContent =
    state.shellId === "distant"
      ? `L4 ${l4Pct}% · L0 ${l0Px}px SLIVER`
      : state.shellId === "agency"
        ? `L3 ${Math.round((state.heights.L3 / totalH) * 100)}% · L1 ${Math.round((state.heights.L1 / totalH) * 100)}%`
        : `L4 ${Math.round(state.heights.L4)}px · L1+L0 ${Math.round(((state.heights.L1 + state.heights.L0) / totalH) * 100)}%`;

  // Position USGS depth markers at stratum boundaries with minimum vertical clearance
  const markers = dom.rulerMarkers.querySelectorAll(".ruler-marker");
  let prevMarkerY = 0;
  for (const marker of markers) {
    const id = marker.dataset.layer;
    let y = tops[id];
    if (id === "L4") y = 20;
    else if (id === "L0") y = totalH - 4;
    else y = Math.max(prevMarkerY + 18, Math.min(totalH - 22, tops[id]));
    prevMarkerY = y;
    marker.style.top = `${y.toFixed(1)}px`;
    marker.classList.toggle("is-active", id === state.activeLayerId);
  }

  // Position tactile Depth Cleaver handle and glowing cleavage laser beam
  const rawCleaverY = depthToPixelY(state.cleaverDepth);
  const beamY = Math.max(2, Math.min(totalH - 2, rawCleaverY));
  const handleY = Math.max(15, Math.min(totalH - 15, rawCleaverY));
  const depthText = formatDepth(state.cleaverDepth);
  dom.cleaverHandle.style.top = `${handleY.toFixed(1)}px`;
  dom.cleaverHandleReadout.textContent = depthText;
  dom.cleaverHandle.setAttribute("aria-valuenow", String(Math.round(state.cleaverDepth)));
  dom.cleaverHandle.setAttribute(
    "aria-valuetext",
    `${depthText} — ${LAYER_BY_ID[state.activeLayerId].name}`
  );

  dom.cleaverBeam.style.top = `${beamY.toFixed(1)}px`;
}

function drawRulerTicksSvg() {
  const h = Math.max(100, state.stageHeight);
  const w = dom.depthRuler.clientWidth || 66;
  const step = h / 48;
  let lines = "";
  for (let i = 1; i < 48; i += 1) {
    const y = (i * step).toFixed(1);
    const major = i % 4 === 0;
    const x1 = major ? w - 14 : w - 7;
    const stroke = major ? "rgba(235,229,216,0.32)" : "rgba(235,229,216,0.14)";
    lines += `<line x1="${x1}" y1="${y}" x2="${w}" y2="${y}" stroke="${stroke}" stroke-width="1"/>`;
  }
  dom.rulerTicksSvg.setAttribute("viewBox", `0 0 ${w} ${h}`);
  dom.rulerTicksSvg.innerHTML = lines;
}

/* ── Live Retina Canvas 2D Overlay: 10->1 Subterranean Rootlets & Deep Fault Cracks ── */

function resizeCanvas() {
  const rect = dom.strataViewport.getBoundingClientRect();
  const w = Math.max(1, Math.round(rect.width));
  const h = Math.max(1, Math.round(rect.height));
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  state.canvasDpr = dpr;
  if (dom.canvas.width !== Math.round(w * dpr) || dom.canvas.height !== Math.round(h * dpr)) {
    dom.canvas.width = Math.round(w * dpr);
    dom.canvas.height = Math.round(h * dpr);
  }
  return { w, h, dpr };
}

function deterministicHash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967295;
}

function drawCanvas(timeSec = 0) {
  const ctx = dom.canvas.getContext("2d");
  if (!ctx) return;

  const { w, h, dpr } = resizeCanvas();
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const viewportRect = dom.strataViewport.getBoundingClientRect();
  const tops = getStrataTopOffsets();
  const c = getCurrentCase();
  const crust = VIRAL_CRUST_CLONES[c.id] || VIRAL_CRUST_CLONES["sudan-corridor"];
  const isReduced = reducedMotionQuery.matches;
  const phase = isReduced ? 0.35 : timeSec;

  // ── 1. Borehole Core-Drill Shaft on the left margin ──
  const cleaverY = Math.max(14, Math.min(h - 14, depthToPixelY(state.cleaverDepth)));
  ctx.save();
  ctx.strokeStyle = "rgba(216, 255, 101, 0.55)";
  ctx.lineWidth = 1.5;
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.moveTo(4, 0);
  ctx.lineTo(4, cleaverY);
  ctx.stroke();
  ctx.setLineDash([]);

  // Drill-bit diamond at cleaver depth
  ctx.fillStyle = "#d8ff65";
  ctx.beginPath();
  ctx.moveTo(4, cleaverY - 4);
  ctx.lineTo(8, cleaverY);
  ctx.lineTo(4, cleaverY + 4);
  ctx.lineTo(0, cleaverY);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // ── 2. Subterranean Citation Rootlets: 10 Screaming Reposts -> 1 Shallow Unverified Root ──
  const l4H = state.heights.L4;
  const l4Top = tops.L4;
  const l4Bottom = l4Top + l4H;

  const repostCards = dom.strata.L4.querySelectorAll(".repost-card");
  const rootPill = dom.strata.L4.querySelector("#l4-single-root-pill");

  if (l4H >= 142 && repostCards.length && rootPill) {
    const pillRect = rootPill.getBoundingClientRect();
    const targetX = pillRect.left - viewportRect.left + pillRect.width * 0.5;
    const targetY = pillRect.top - viewportRect.top + 3;

    // Soft radial red cavity behind the single unverified root
    const knotGrad = ctx.createRadialGradient(targetX, targetY + 4, 2, targetX, targetY + 4, 62);
    knotGrad.addColorStop(0, "rgba(220, 53, 24, 0.28)");
    knotGrad.addColorStop(1, "rgba(220, 53, 24, 0)");
    ctx.fillStyle = knotGrad;
    ctx.beginPath();
    ctx.arc(targetX, targetY + 4, 62, 0, Math.PI * 2);
    ctx.fill();

    // Draw all 10 taut vermilion rootlets converging into the single shallow root
    repostCards.forEach((card, i) => {
      const r = card.getBoundingClientRect();
      const sx = r.left - viewportRect.left + r.width * 0.5;
      const sy = r.bottom - viewportRect.top - 1;
      if (sy >= targetY - 2) return;

      const spread = (i - 4.5) * 4.2;
      const midY = sy + (targetY - sy) * 0.52;
      const wobble = isReduced ? 0 : Math.sin(phase * 2.1 + i * 0.9) * 2.2;
      const cp1x = sx + spread * 0.4 + wobble;
      const cp1y = midY;
      const cp2x = targetX + spread * 1.15 - wobble * 0.6;
      const cp2y = targetY - Math.max(14, (targetY - sy) * 0.28);

      // Subtle translucent stem where upper row passes over lower row, stronger in cavern
      const isUpperRowDesktop = w >= 600 && i < 5;
      ctx.save();
      ctx.strokeStyle = isUpperRowDesktop
        ? "rgba(220, 53, 24, 0.44)"
        : "rgba(220, 53, 24, 0.86)";
      ctx.lineWidth = isUpperRowDesktop ? 1.15 : 1.5;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, targetX, targetY);
      ctx.stroke();

      // Anchor dot at card bottom
      ctx.fillStyle = "#dc3518";
      ctx.beginPath();
      ctx.arc(sx, sy, 2.3, 0, Math.PI * 2);
      ctx.fill();

      // Animated upward pulse traveling from the 1 memo up to each screaming card
      const t = 1 - ((phase * 0.45 + i * 0.13) % 1);
      const omt = 1 - t;
      const px =
        omt * omt * omt * sx +
        3 * omt * omt * t * cp1x +
        3 * omt * t * t * cp2x +
        t * t * t * targetX;
      const py =
        omt * omt * omt * sy +
        3 * omt * omt * t * cp1y +
        3 * omt * t * t * cp2y +
        t * t * t * targetY;

      ctx.fillStyle = "#ff4e2a";
      ctx.beginPath();
      ctx.arc(px, py, 2.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Unconformity Severance Annotation below the shallow root
    if (w >= 460) {
      const sevY = l4Bottom - 4;
      ctx.save();
      ctx.font = '500 9px "DM Mono", monospace';
      ctx.fillStyle = "rgba(180, 34, 12, 0.78)";
      ctx.textAlign = "right";
      ctx.fillText("✕ ROOTS TERMINATE ABOVE −12m · ZERO BEDROCK CONTACT", w - 14, sevY);
      ctx.restore();
    }
  } else {
    // Collapsed Crust Mode (Local Responder / Agency): 10 micro-capillary roots pinched inside the thin ceiling skin
    const knotX = w * 0.78;
    const knotY = l4Bottom - Math.min(9, l4H * 0.25);
    ctx.save();
    for (let i = 0; i < 10; i += 1) {
      const sx = w * (0.14 + i * 0.08);
      const sy = l4Top + 3;
      ctx.strokeStyle = "rgba(220, 53, 24, 0.48)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.quadraticCurveTo((sx + knotX) * 0.5, knotY, knotX, knotY);
      ctx.stroke();
    }
    ctx.fillStyle = "#dc3518";
    ctx.beginPath();
    ctx.arc(knotX, knotY, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // ── 3. Deep Physical Fault Crack (−70m L1 <-> −120m L0) ──
  const l1Top = tops.L1;
  const l1H = state.heights.L1;
  const l0Top = tops.L0;
  const l0H = state.heights.L0;
  const faultTopY = l1Top + Math.min(18, l1H * 0.25);

  // Stop the fault crack cleanly at the top edge of the Acid-Lime Action Seam when expanded
  let faultBottomY = l0Top + l0H - 8;
  const seamEl = dom.strata.L0.querySelector(".l0-action-seam");
  if (l0H >= 142 && seamEl) {
    const seamTopLocal = seamEl.getBoundingClientRect().top - viewportRect.top;
    if (seamTopLocal > l0Top + 26) {
      faultBottomY = seamTopLocal + 2;
    }
  }

  if (faultBottomY > faultTopY + 12) {
    const seed = deterministicHash(c.id);
    const corridorLeft = w >= 540 ? w - 76 : w - 26;
    const corridorRight = w - 12;
    const corridorCenter = (corridorLeft + corridorRight) * 0.5;
    const segments = 9;
    const pts = [];

    for (let i = 0; i <= segments; i += 1) {
      const frac = i / segments;
      const py = faultTopY + frac * (faultBottomY - faultTopY);
      const zigAmp = w >= 540 ? (l0H < 56 ? 9 : 16) : 6;
      const zig =
        (i % 2 === 0 ? 1 : -1) *
        (zigAmp * (0.55 + 0.65 * deterministicHash(`${c.id}-${i}`)));
      const px = Math.max(
        corridorLeft,
        Math.min(corridorRight, corridorCenter + zig + (seed - 0.5) * 6)
      );
      pts.push({ x: px, y: py });
    }

    ctx.save();
    // Outer emerald tectonic glow
    ctx.strokeStyle = l0H < 56 ? "rgba(216, 255, 101, 0.32)" : "rgba(87, 196, 146, 0.36)";
    ctx.lineWidth = l0H < 56 ? 5 : 8;
    ctx.lineJoin = "miter";
    ctx.beginPath();
    pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.stroke();

    // Inner bright mineral fracture vein
    const faultGrad = ctx.createLinearGradient(0, faultTopY, 0, faultBottomY);
    faultGrad.addColorStop(0, "rgba(130, 184, 255, 0.72)");
    faultGrad.addColorStop(0.5, "#57c492");
    faultGrad.addColorStop(1, "#d8ff65");
    ctx.strokeStyle = faultGrad;
    ctx.lineWidth = 2;
    ctx.beginPath();
    pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.stroke();

    // Branching hairline micro-fissures off the main physical fault
    ctx.strokeStyle = "rgba(216, 255, 101, 0.42)";
    ctx.lineWidth = 1;
    const branchSpan = w >= 540 ? 22 : 10;
    for (let i = 2; i < pts.length - 1; i += 2) {
      const p = pts[i];
      const dir = i % 4 === 0 ? -1 : 1;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(Math.min(w - 4, p.x + dir * branchSpan), p.y + 8);
      ctx.stroke();
    }

    // Animated seismic pulse climbing up the fault crack from bedrock
    const pulseFrac = 1 - ((phase * 0.36) % 1);
    const segFloat = pulseFrac * (pts.length - 1);
    const sIdx = Math.min(pts.length - 2, Math.floor(segFloat));
    const localT = segFloat - sIdx;
    const pA = pts[sIdx];
    const pB = pts[sIdx + 1];
    const pulseX = pA.x + (pB.x - pA.x) * localT;
    const pulseY = pA.y + (pB.y - pA.y) * localT;

    const pGrad = ctx.createRadialGradient(pulseX, pulseY, 1, pulseX, pulseY, 13);
    pGrad.addColorStop(0, "rgba(216, 255, 101, 0.95)");
    pGrad.addColorStop(1, "rgba(216, 255, 101, 0)");
    ctx.fillStyle = pGrad;
    ctx.beginPath();
    ctx.arc(pulseX, pulseY, 13, 0, Math.PI * 2);
    ctx.fill();

    // Epicenter node marker where fault enters the acid-lime seam / bedrock floor
    const epic = pts[pts.length - 1];
    const ringRadius = isReduced ? 7 : 5 + ((phase * 9) % 11);
    const ringAlpha = isReduced ? 0.6 : Math.max(0, 1 - (ringRadius - 5) / 11);
    ctx.strokeStyle = `rgba(216, 255, 101, ${ringAlpha.toFixed(2)})`;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(epic.x, epic.y - 4, ringRadius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "#d8ff65";
    ctx.beginPath();
    ctx.arc(epic.x, epic.y - 4, 3.6, 0, Math.PI * 2);
    ctx.fill();

    // Crisp tectonic fault callout badge tucked cleanly above the acid-lime seam
    if (l0H >= 142 && w >= 540) {
      const label = `▲ FAULT: ${crust.faultCallout.toUpperCase()}`;
      ctx.font = '500 9.5px "DM Mono", monospace';
      const tw = ctx.measureText(label).width;
      const boxH = 18;
      const boxW = tw + 14;
      const boxX = Math.max(14, epic.x - boxW - 12);
      const boxY = epic.y - boxH - 8;

      ctx.fillStyle = "rgba(4, 17, 21, 0.92)";
      ctx.strokeStyle = "rgba(216, 255, 101, 0.65)";
      ctx.lineWidth = 1;
      ctx.fillRect(boxX, boxY, boxW, boxH);
      ctx.strokeRect(boxX, boxY, boxW, boxH);

      ctx.textAlign = "left";
      ctx.fillStyle = "#d8ff65";
      ctx.fillText(label, boxX + 7, boxY + 12.5);
    }

    ctx.restore();
  }
}

/* ── Spring Physics Loop for Geological Stratum Warping ── */

function computeTargetHeights() {
  const drill = DRILL_BY_ID[state.shellId] || CORE_DRILL_SHELLS[0];
  return drill.computeHeights(state.stageHeight);
}

function settleSpringsImmediately() {
  const targets = computeTargetHeights();
  state.targets = { ...targets };
  state.heights = { ...targets };
  state.velocities = { L4: 0, L3: 0, L2: 0, L1: 0, L0: 0 };
  syncLayoutToDOM();
  drawRulerTicksSvg();
  drawCanvas(state.animTime);
}

function stepSprings(dt) {
  const stiffness = 195;
  const damping = 23;
  let moving = false;

  for (const id of LAYER_ORDER) {
    const x = state.heights[id];
    const target = state.targets[id];
    const v = state.velocities[id];
    const force = (target - x) * stiffness;
    const nextV = (v + force * dt) * Math.exp(-damping * dt);
    const nextX = x + nextV * dt;

    if (Math.abs(target - nextX) > 0.25 || Math.abs(nextV) > 0.35) {
      state.heights[id] = Math.max(24, nextX);
      state.velocities[id] = nextV;
      moving = true;
    } else {
      state.heights[id] = target;
      state.velocities[id] = 0;
    }
  }

  // Normalize sum strictly to stageHeight so zero gap appears at the floor
  const sum = LAYER_ORDER.reduce((acc, id) => acc + state.heights[id], 0);
  if (sum > 0 && Math.abs(sum - state.stageHeight) > 0.1) {
    const scale = state.stageHeight / sum;
    for (const id of LAYER_ORDER) {
      state.heights[id] *= scale;
    }
  }

  return moving;
}

function animationTick(ts) {
  if (!state.lastFrameTs) state.lastFrameTs = ts;
  const dt = Math.min(0.05, Math.max(0.004, (ts - state.lastFrameTs) / 1000));
  state.lastFrameTs = ts;
  state.animTime += dt;

  const springsMoving = stepSprings(dt);
  if (springsMoving) {
    syncLayoutToDOM();
  }

  drawCanvas(state.animTime);

  if (!reducedMotionQuery.matches || springsMoving) {
    state.rafId = window.requestAnimationFrame(animationTick);
  } else {
    state.rafId = null;
  }
}

function ensureAnimationLoop() {
  if (state.rafId !== null) return;
  state.lastFrameTs = 0;
  state.rafId = window.requestAnimationFrame(animationTick);
}

/* ── State Transitions ── */

function selectCase(caseId) {
  const found = REFRACTION_CASES.find((c) => c.id === caseId);
  if (!found) return false;
  state.caseId = found.id;

  dom.caseTabs.querySelectorAll(".folio-tab").forEach((btn) => {
    const active = btn.dataset.caseId === state.caseId;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", active ? "true" : "false");
  });

  renderCaseHeader();
  renderAllStrata();
  syncLayoutToDOM();
  renderCoreInspector();
  drawCanvas(state.animTime);
  return true;
}

function selectShell(shellId, { immediate = false } = {}) {
  if (!DRILL_BY_ID[shellId]) return false;
  state.shellId = shellId;

  dom.coreDrillSwitch.querySelectorAll(".drill-btn").forEach((btn) => {
    const active = btn.dataset.shellId === state.shellId;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });

  state.targets = computeTargetHeights();

  if (immediate || reducedMotionQuery.matches) {
    settleSpringsImmediately();
  } else {
    ensureAnimationLoop();
  }

  renderCoreInspector();
  return true;
}

function setCleaverDepth(depthMeters) {
  const clamped = Math.max(-120, Math.min(0, depthMeters));
  const nextLayer = depthToLayerId(clamped);
  const layerChanged = nextLayer !== state.activeLayerId;
  state.cleaverDepth = clamped;
  state.activeLayerId = nextLayer;

  syncLayoutToDOM();
  if (layerChanged) {
    renderCoreInspector();
  } else {
    dom.inspectorDepthPill.textContent = `${formatDepth(state.cleaverDepth)} · ${state.activeLayerId}`;
  }
  drawCanvas(state.animTime);
}

function cleaveToLayer(layerId) {
  const bounds = LAYER_DEPTH_BOUNDS[layerId];
  if (!bounds) return;
  state.activeLayerId = layerId;
  state.cleaverDepth = bounds.anchor;
  syncLayoutToDOM();
  renderCoreInspector();
  drawCanvas(state.animTime);
}

/* ── Event Wiring ── */

function bindEvents() {
  // 4-Case Folio Tabs
  dom.caseTabs.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-case-id]");
    if (!btn) return;
    selectCase(btn.dataset.caseId);
  });

  // Instrument 1: Observer Core-Drill Switch
  dom.coreDrillSwitch.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-shell-id]");
    if (!btn) return;
    const shellId = btn.dataset.shellId;
    selectShell(shellId);
    // Naturally guide cleaver focus when user switches to extreme poles
    if (shellId === "responder" && state.activeLayerId === "L4") {
      cleaveToLayer("L0");
    } else if (shellId === "agency" && state.activeLayerId === "L4") {
      cleaveToLayer("L3");
    } else if (shellId === "distant" && state.activeLayerId === "L0") {
      cleaveToLayer("L4");
    }
  });

  // Clicking any geological stratum peels & delaminates it
  for (const id of LAYER_ORDER) {
    const el = dom.strata[id];
    el.addEventListener("click", () => cleaveToLayer(id));
    el.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        cleaveToLayer(id);
      }
    });
  }

  // Instrument 2: Tactile Draggable Depth Cleaver along the USGS Ruler
  const updateFromPointer = (clientY) => {
    const rect = dom.depthRuler.getBoundingClientRect();
    const py = clientY - rect.top;
    setCleaverDepth(pixelYToDepth(py));
  };

  dom.depthRuler.addEventListener("pointerdown", (event) => {
    state.draggingCleaver = true;
    dom.depthRuler.setPointerCapture(event.pointerId);
    updateFromPointer(event.clientY);
  });

  dom.depthRuler.addEventListener("pointermove", (event) => {
    if (!state.draggingCleaver) return;
    updateFromPointer(event.clientY);
  });

  const endDrag = (event) => {
    if (!state.draggingCleaver) return;
    state.draggingCleaver = false;
    if (dom.depthRuler.hasPointerCapture(event.pointerId)) {
      dom.depthRuler.releasePointerCapture(event.pointerId);
    }
  };

  dom.depthRuler.addEventListener("pointerup", endDrag);
  dom.depthRuler.addEventListener("pointercancel", endDrag);

  // Keyboard scrubbing on the accessible slider handle
  dom.cleaverHandle.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setCleaverDepth(state.cleaverDepth - 8);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setCleaverDepth(state.cleaverDepth + 8);
    } else if (event.key === "PageDown") {
      event.preventDefault();
      const idx = LAYER_ORDER.indexOf(state.activeLayerId);
      cleaveToLayer(LAYER_ORDER[Math.min(LAYER_ORDER.length - 1, idx + 1)]);
    } else if (event.key === "PageUp") {
      event.preventDefault();
      const idx = LAYER_ORDER.indexOf(state.activeLayerId);
      cleaveToLayer(LAYER_ORDER[Math.max(0, idx - 1)]);
    } else if (event.key === "Home") {
      event.preventDefault();
      cleaveToLayer("L4");
    } else if (event.key === "End") {
      event.preventDefault();
      cleaveToLayer("L0");
    }
  });

  // Inspector Up / Down step buttons & quick-drill CTA
  dom.stepShallower.addEventListener("click", () => {
    const idx = LAYER_ORDER.indexOf(state.activeLayerId);
    if (idx > 0) cleaveToLayer(LAYER_ORDER[idx - 1]);
  });

  dom.stepDeeper.addEventListener("click", () => {
    const idx = LAYER_ORDER.indexOf(state.activeLayerId);
    if (idx < LAYER_ORDER.length - 1) cleaveToLayer(LAYER_ORDER[idx + 1]);
  });

  dom.excavateCta.addEventListener("click", () => {
    if (dom.excavateCta.dataset.action === "surface") {
      selectShell("distant");
      cleaveToLayer("L4");
    } else {
      selectShell("responder");
      cleaveToLayer("L0");
    }
  });

  // Responsive ResizeObserver for pixel-exact DPR canvas & mobile/desktop heights
  const syncStageMetrics = () => {
    const measuredH = Math.round(dom.strataViewport.getBoundingClientRect().height);
    if (measuredH > 120 && Math.abs(measuredH - state.stageHeight) > 1) {
      state.stageHeight = measuredH;
      settleSpringsImmediately();
    } else {
      drawRulerTicksSvg();
      drawCanvas(state.animTime);
    }
  };

  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(syncStageMetrics);
    ro.observe(dom.strataViewport);
  }
  window.addEventListener("resize", syncStageMetrics);

  reducedMotionQuery.addEventListener("change", () => {
    if (reducedMotionQuery.matches) {
      settleSpringsImmediately();
    } else {
      ensureAnimationLoop();
    }
  });
}

/* ── Public Verification & Interactive Demo Harness API ── */

function exposeDreamApi() {
  window.__dreamApi = {
    id: "v5-stratigraphic-excavation",
    selectCase(id) {
      return selectCase(id);
    },
    setInteractiveDemoState(opts = {}) {
      const targetShell = opts.shellId || "responder";
      const targetDepth = typeof opts.depth === "number" ? opts.depth : -120;
      selectShell(targetShell, { immediate: true });
      state.cleaverDepth = Math.max(-120, Math.min(0, targetDepth));
      state.activeLayerId = depthToLayerId(state.cleaverDepth);
      syncLayoutToDOM();
      renderCoreInspector();
      drawCanvas(state.animTime);
      return this.getMetrics();
    },
    getMetrics() {
      const c = getCurrentCase();
      const article = getLinkedArticle(c);
      const stats = article ? diversityStats(article) : { sources: 0, lenses: 0, orgs: 0, quoted: 0 };
      const totalH = Math.max(1, state.stageHeight);
      const strataHeightsPx = {};
      const strataSharesPct = {};
      for (const id of LAYER_ORDER) {
        strataHeightsPx[id] = Math.round(state.heights[id]);
        strataSharesPct[id] = Number(((state.heights[id] / totalH) * 100).toFixed(1));
      }
      return {
        id: "v5-stratigraphic-excavation",
        caseId: state.caseId,
        shellId: state.shellId,
        cleaverDepthMeters: Math.round(state.cleaverDepth),
        activeLayerId: state.activeLayerId,
        strataHeightsPx,
        strataSharesPct,
        viralRootCount: 10,
        uniqueRootCount: 1,
        distortionPct: Math.round((c.shells.feed.distortion || 0) * 100),
        primarySourcesCount: stats.sources,
        canvasDpr: state.canvasDpr,
        viewportWidth: window.innerWidth,
        horizontalOverflowPx: Math.max(
          0,
          Math.round(document.documentElement.scrollWidth - window.innerWidth)
        )
      };
    }
  };
}

function init() {
  dom.caseTabs = document.getElementById("case-folio-tabs");
  dom.caseDomain = document.getElementById("case-domain");
  dom.caseGap = document.getElementById("case-gap");
  dom.caseTitle = document.getElementById("case-title");
  dom.coreDrillSwitch = document.getElementById("core-drill-switch");
  dom.drillRatioReadout = document.getElementById("drill-ratio-readout");
  dom.depthRuler = document.getElementById("depth-ruler");
  dom.rulerTicksSvg = document.getElementById("ruler-ticks-svg");
  dom.rulerMarkers = document.getElementById("ruler-depth-markers");
  dom.cleaverHandle = document.getElementById("cleaver-handle");
  dom.cleaverHandleReadout = document.getElementById("cleaver-handle-readout");
  dom.strataViewport = document.getElementById("strata-viewport");
  dom.canvas = document.getElementById("strata-canvas");
  dom.cleaverBeam = document.getElementById("cleaver-beam");
  dom.coreInspector = document.getElementById("core-inspector");
  dom.inspectorDepthPill = document.getElementById("inspector-depth-pill");
  dom.inspectorContent = document.getElementById("inspector-content");
  dom.inspectorSourceSummary = document.getElementById("inspector-source-summary");
  dom.stepShallower = document.getElementById("step-shallower");
  dom.stepDeeper = document.getElementById("step-deeper");
  dom.excavateCta = document.getElementById("excavate-cta");
  dom.strata = {
    L4: document.getElementById("stratum-L4"),
    L3: document.getElementById("stratum-L3"),
    L2: document.getElementById("stratum-L2"),
    L1: document.getElementById("stratum-L1"),
    L0: document.getElementById("stratum-L0")
  };

  buildCaseTabs();
  buildCoreDrillSwitch();
  buildRulerMarkers();

  const measuredH = Math.round(dom.strataViewport.getBoundingClientRect().height);
  if (measuredH > 120) state.stageHeight = measuredH;

  renderCaseHeader();
  renderAllStrata();
  settleSpringsImmediately();
  renderCoreInspector();
  bindEvents();
  exposeDreamApi();

  if (!reducedMotionQuery.matches) {
    ensureAnimationLoop();
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init, { once: true });
} else {
  init();
}
