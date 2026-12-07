import { PROJECTION_LAYERS, REFRACTION_CASES } from "./dream-data.js";

const PROTOTYPES = [
  {
    id: "V1",
    name: "The Projection Cave",
    file: "v1-projection-cave.html",
    surface: "paper",
    tag: "3D Geometry → 2D Shadows",
    thesis: "A single 3D event polyhedron casts contradicting 2D headlines onto plaster walls depending on where the observer lamp stands.",
    physics: "Real 3D rotation + directional convex-hull shadow projection + Algorithmic Feed Strobe echo cloning.",
    controls: "Drag 3 Observer Lamps · Feed Strobe · Single-lamp Umbra Proof"
  },
  {
    id: "V2",
    name: "The Chromatic Shell (Umwelt)",
    file: "v2-chromatic-shell.html",
    surface: "paper",
    tag: "Multispectral Lenses · Venn Overlap",
    thesis: "Color does not exist out there; each observer shell filters the same ground into one narrow band until lenses overlap.",
    physics: "Full-bleed multispectral crisis terrain + draggable circular glass apertures with clipped Venn recombination.",
    controls: "Drag 3 Optical Shells · Overlap Lenses · Swap Case"
  },
  {
    id: "V3",
    name: "The Cymatic Interferometer",
    file: "v3-cymatic-interferometer.html",
    surface: "night",
    tag: "2D Wave Equation · Oral Resonance",
    thesis: "Independent voices interfere constructively into golden standing-wave invariants; viral echo clones drown the tank in glare.",
    physics: "240×240 real-time 2D wave solver + 5 brass transducer pegs + optional Web Audio just-intonation harmonics.",
    controls: "Drag Brass Pegs · Viral Echo vs Independence · Harmonic Audio"
  },
  {
    id: "V4",
    name: "The Refractive Prism Bench",
    file: "v4-refractive-prism.html",
    surface: "paper",
    tag: "Snell’s Law Optics · Broadsheet Native",
    thesis: "Pass a compressed viral headline through a rotatable glass prism to disperse its hidden independent sources — then refocus them into action.",
    physics: "60° Cauchy refractive optics + 5 spectral quote plates + draggable Converging Lens caustic + hinged Feed Slab.",
    controls: "Rotate Glass Prism · Slide Converging Lens · Flip Feed Slab"
  },
  {
    id: "V5",
    name: "The Stratigraphic Excavation",
    file: "v5-stratigraphic-excavation.html",
    surface: "paper",
    tag: "Geological Core-Drill · Depth 0m → −120m",
    thesis: "Dig from the thin synthetic surface crust through collective stories and spoken cadence down to physical ground truth.",
    physics: "5 vertical USGS-style geological strata + provenance hairline veins tracing 10 reposts to 1 root + spring-warped Core-Drill.",
    controls: "Drag Depth Cleaver · Switch Observer Drill · Follow Root Veins"
  },
  {
    id: "V6",
    name: "The Gravitational Parallax Field",
    file: "v6-gravitational-parallax.html",
    surface: "night",
    tag: "Einstein Lensing · Deep Primary Stars",
    thesis: "Algorithmic outrage pools bend attention like massive foreground lenses, eclipsing slow physical crises behind them.",
    physics: "Live spacetime grid deflection around outrage gravity wells + cursor/drag parallax + tap-to-deflate implosion revealing fixed stars.",
    controls: "Move / Drag to Parallax · Tap Wells to Deflate · Golden Triangulation"
  }
];

function renderLayers() {
  const strip = document.getElementById("layer-strip");
  if (!strip) return;
  const ordered = [...PROJECTION_LAYERS].reverse(); // L4 surface -> L0 physical ground
  for (const layer of ordered) {
    const cell = document.createElement("article");
    cell.className = "layer-cell";

    const code = document.createElement("div");
    code.className = "layer-code";
    const idSpan = document.createElement("span");
    idSpan.textContent = layer.id;
    const depthSpan = document.createElement("span");
    depthSpan.textContent = layer.depthMeters;
    code.append(idSpan, depthSpan);

    const name = document.createElement("h2");
    name.className = "layer-name";
    name.textContent = layer.name;

    const note = document.createElement("p");
    note.className = "layer-note";
    note.textContent = layer.loss;

    cell.append(code, name, note);
    strip.append(cell);
  }
}

function renderPrototypes() {
  const grid = document.getElementById("prototype-grid");
  if (!grid) return;
  for (const item of PROTOTYPES) {
    const card = document.createElement("article");
    card.className = `plate${item.surface === "night" ? " is-night" : ""}`;

    const head = document.createElement("div");
    head.className = "plate-head";
    const idEl = document.createElement("span");
    idEl.textContent = `${item.id} · ${item.surface === "night" ? "Living Night" : "Archival Paper"}`;
    const badge = document.createElement("span");
    badge.className = "plate-badge";
    badge.textContent = item.tag;
    head.append(idEl, badge);

    const body = document.createElement("div");
    body.className = "plate-body";
    const title = document.createElement("h2");
    title.className = "plate-title";
    title.textContent = item.name;
    const thesis = document.createElement("p");
    thesis.className = "plate-thesis";
    thesis.textContent = item.thesis;
    const phys = document.createElement("p");
    phys.className = "plate-phys";
    phys.textContent = item.physics;
    const mech = document.createElement("p");
    mech.className = "plate-mech";
    mech.textContent = `Direct actions: ${item.controls}`;
    body.append(title, thesis, phys, mech);

    const foot = document.createElement("div");
    foot.className = "plate-foot";
    const meta = document.createElement("span");
    meta.className = "plate-meta";
    meta.textContent = `${REFRACTION_CASES.length} live late-2026 cases`;
    const link = document.createElement("a");
    link.className = "plate-open";
    link.href = item.file;
    link.textContent = `Open ${item.id} →`;
    foot.append(meta, link);

    card.append(head, body, foot);
    grid.append(card);
  }

  const summary = document.getElementById("dataset-summary");
  if (summary) {
    summary.textContent = `${REFRACTION_CASES.length} refraction cases · ${PROJECTION_LAYERS.length} epistemic layers`;
  }
}

renderLayers();
renderPrototypes();
