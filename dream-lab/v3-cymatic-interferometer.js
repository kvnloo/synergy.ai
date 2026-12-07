/**
 * Synergy.ai — Dream 03: THE CYMATIC INTERFEROMETER
 * Real 2D wave-equation interference tank, Chladni constructive standing ridges,
 * algorithmic echo glare, silent nulls, and Web Audio just-intonation harmonics.
 *
 * Pure vanilla ES module. Zero external dependencies.
 */

import {
  REFRACTION_CASES,
  OBSERVER_SHELLS,
  PROJECTION_LAYERS,
  articles,
  diversityStats
} from "./dream-data.js";

/* ── Constants & Physical Geometry ─────────────────────────────────────────── */

const GRID_SIZE = 360;
const HALF_GRID = GRID_SIZE / 2;
const SIN_LUT_SIZE = 4096;
const SIN_LUT_MASK = SIN_LUT_SIZE - 1;
const TWO_PI = Math.PI * 2;
const RAD_TO_LUT = SIN_LUT_SIZE / TWO_PI;

const SIN_LUT = new Float32Array(SIN_LUT_SIZE);
const COS_LUT = new Float32Array(SIN_LUT_SIZE);
for (let i = 0; i < SIN_LUT_SIZE; i += 1) {
  const theta = (i / SIN_LUT_SIZE) * TWO_PI;
  SIN_LUT[i] = Math.sin(theta);
  COS_LUT[i] = Math.cos(theta);
}

const SHELL_BY_ID = new Map(OBSERVER_SHELLS.map((s) => [s.id, s]));
const CASE_BY_ID = new Map(REFRACTION_CASES.map((c) => [c.id, c]));
const ARTICLE_BY_ID = new Map(articles.map((a) => [a.id, a]));
const LAYER_BY_ID = new Map(PROJECTION_LAYERS.map((l) => [l.id, l]));

const SHELL_ORDER = ["agency", "local", "resident", "feed", "ai"];

const SHELL_PHYSICS = {
  agency: {
    angleDeg: 300,
    ratioLabel: "1.00×",
    isIndependent: true,
    kBase: 17.0,
    omegaBase: 1.7,
    phase: 0.0,
    amp: 0.72
  },
  local: {
    angleDeg: 60,
    ratioLabel: "1.50×",
    isIndependent: true,
    kBase: 25.5,
    omegaBase: 2.55,
    phase: 0.25,
    amp: 0.72
  },
  resident: {
    angleDeg: 180,
    ratioLabel: "1.25×",
    isIndependent: true,
    kBase: 21.25,
    omegaBase: 2.125,
    phase: 0.12,
    amp: 0.72
  },
  feed: {
    angleDeg: 240,
    ratioLabel: "2.80×",
    isIndependent: false,
    kBase: 55.0,
    omegaBase: 6.4,
    phase: 1.1,
    amp: 0.68
  },
  ai: {
    angleDeg: 120,
    ratioLabel: "2.10×",
    isIndependent: false,
    kBase: 44.5,
    omegaBase: 4.85,
    phase: 2.2,
    amp: 0.58
  }
};

// 10 phase-locked virtual echo emitters clustered tightly around one echoed origin
const ECHO_CLONE_OFFSETS_DEG = [-36, -28, -20, -12, -4, 4, 12, 20, 28, 36];

const WITNESS_PROVENANCE = {
  agency: "Agency synthesis",
  local: "Composite field note",
  resident: "Composite resident note",
  ai: "Illustrative AI output",
  feed: "Feed pattern note"
};

function formatWitnessNote(text) {
  const s = String(text ?? "").trim();
  if (s.startsWith("“") && s.endsWith("”") && s.indexOf("”", 1) === s.length - 1) {
    return s.slice(1, -1);
  }
  return s;
}

function degToDishPoint(angleDeg, radius = 0.96) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: Math.cos(rad) * radius,
    y: Math.sin(rad) * radius
  };
}

function mapPhysicalNodeToDish(node) {
  let nx = (node.x - 0.5) * 1.42;
  let ny = (node.y - 0.5) * 1.42;
  // Keep nodes below the upper inlaid glass reticle for zero label/reticle collision
  if (ny < -0.34) {
    ny = -0.34 + (ny + 0.34) * 0.18;
  }
  const r = Math.hypot(nx, ny);
  if (r > 0.72) {
    const s = 0.72 / r;
    nx *= s;
    ny *= s;
  }
  return { ...node, nx, ny };
}

function smoothstep(a, b, x) {
  const t = x <= a ? 0 : x >= b ? 1 : (x - a) / (b - a);
  return t * t * (3 - 2 * t);
}

function pickFocusNode(c) {
  const nodes = c.physicalNodes;
  return nodes.find((n) => n.spectrum.filter((id) => SHELL_PHYSICS[id].isIndependent).length >= 2) || nodes[0];
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* ── Precomputed Inside-Circle Grid & Distance Tables ──────────────────────── */

const insideIndices = [];
const insideNx = [];
const insideNy = [];
const insideRCenter = [];

for (let py = 0; py < GRID_SIZE; py += 1) {
  const ny = (py + 0.5 - HALF_GRID) / HALF_GRID;
  for (let px = 0; px < GRID_SIZE; px += 1) {
    const nx = (px + 0.5 - HALF_GRID) / HALF_GRID;
    const r2 = nx * nx + ny * ny;
    if (r2 <= 1.0) {
      insideIndices.push((py * GRID_SIZE + px) * 4);
      insideNx.push(nx);
      insideNy.push(ny);
      insideRCenter.push(Math.sqrt(r2));
    }
  }
}

const INSIDE_COUNT = insideIndices.length;
const PIXEL_OFFSETS = new Uint32Array(insideIndices);
const PIXEL_NX = new Float32Array(insideNx);
const PIXEL_NY = new Float32Array(insideNy);
const PIXEL_RC = new Float32Array(insideRCenter);

const emitterDistTables = {};
const emitterAttenTables = {};

for (const shellId of SHELL_ORDER) {
  const pos = degToDishPoint(SHELL_PHYSICS[shellId].angleDeg, 0.96);
  const dists = new Float32Array(INSIDE_COUNT);
  const attens = new Float32Array(INSIDE_COUNT);
  for (let i = 0; i < INSIDE_COUNT; i += 1) {
    const dx = PIXEL_NX[i] - pos.x;
    const dy = PIXEL_NY[i] - pos.y;
    const d = Math.sqrt(dx * dx + dy * dy);
    dists[i] = d;
    attens[i] = 1.0 / (0.62 + 0.72 * d);
  }
  emitterDistTables[shellId] = dists;
  emitterAttenTables[shellId] = attens;
}

const echoTablesCache = new Map();

function getEchoTables(originShellId) {
  if (echoTablesCache.has(originShellId)) {
    return echoTablesCache.get(originShellId);
  }
  const baseDeg = SHELL_PHYSICS[originShellId]?.angleDeg ?? 240;
  const clones = ECHO_CLONE_OFFSETS_DEG.map((offsetDeg, idx) => {
    const angleDeg = (baseDeg + offsetDeg + 360) % 360;
    const pos = degToDishPoint(angleDeg, 0.96);
    const dists = new Float32Array(INSIDE_COUNT);
    const attens = new Float32Array(INSIDE_COUNT);
    for (let i = 0; i < INSIDE_COUNT; i += 1) {
      const dx = PIXEL_NX[i] - pos.x;
      const dy = PIXEL_NY[i] - pos.y;
      const d = Math.sqrt(dx * dx + dy * dy);
      dists[i] = d;
      attens[i] = 1.0 / (0.58 + 0.68 * d);
    }
    return {
      angleDeg,
      x: pos.x,
      y: pos.y,
      k: 56.0 + idx * 1.85,
      omega: 7.4 + (idx % 3) * 0.28,
      phase: idx * 0.14,
      dists,
      attens
    };
  });
  echoTablesCache.set(originShellId, clones);
  return clones;
}

/* ── Pure Web Audio API Harmonic Synthesizer ───────────────────────────────── */

class CymaticAudioEngine {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.master = null;
    this.filter = null;
    this.voices = {};
    this.echoCluster = null;
  }

  init() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    this.ctx = ctx;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 780;
    filter.Q.value = 1.1;

    const master = ctx.createGain();
    master.gain.value = 0.0001;

    filter.connect(master);
    master.connect(ctx.destination);

    this.filter = filter;
    this.master = master;

    // Warm D3 = 146.83 Hz tanpura / Chladni just-intonation chord
    const voiceSpecs = {
      agency: [
        { type: "sine", freq: 146.83, weight: 0.34 },
        { type: "sine", freq: 293.66, weight: 0.09 }
      ],
      resident: [
        { type: "sine", freq: 183.54, weight: 0.28 },
        { type: "triangle", freq: 367.08, weight: 0.05 }
      ],
      local: [
        { type: "sine", freq: 220.25, weight: 0.30 },
        { type: "sine", freq: 440.5, weight: 0.06 }
      ],
      ai: [
        { type: "triangle", freq: 207.65, weight: 0.18 },
        { type: "sine", freq: 210.4, weight: 0.16 }
      ],
      feed: [
        { type: "sawtooth", freq: 207.65, weight: 0.12 },
        { type: "triangle", freq: 216.2, weight: 0.17 }
      ]
    };

    for (const [shellId, partials] of Object.entries(voiceSpecs)) {
      const voiceGain = ctx.createGain();
      voiceGain.gain.value = 0.0001;
      voiceGain.connect(filter);
      const oscs = partials.map((p) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = p.type;
        osc.frequency.value = p.freq;
        g.gain.value = p.weight;
        osc.connect(g);
        g.connect(voiceGain);
        osc.start();
        return osc;
      });
      this.voices[shellId] = { gain: voiceGain, oscs };
    }

    // Dissonant beating cluster for 10x Viral Echo mode
    const echoGain = ctx.createGain();
    echoGain.gain.value = 0.0001;
    const echoTremolo = ctx.createGain();
    echoTremolo.gain.value = 0.72;
    echoTremolo.connect(echoGain);
    echoGain.connect(filter);

    const lfo = ctx.createOscillator();
    const lfoDepth = ctx.createGain();
    lfo.frequency.value = 10.5;
    lfoDepth.gain.value = 0.28;
    lfo.connect(lfoDepth);
    lfoDepth.connect(echoTremolo.gain);
    lfo.start();

    const echoFreqs = [
      { type: "sawtooth", freq: 207.65, weight: 0.14 },
      { type: "triangle", freq: 218.8, weight: 0.18 },
      { type: "sawtooth", freq: 311.13, weight: 0.09 }
    ];
    for (const ef of echoFreqs) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = ef.type;
      osc.frequency.value = ef.freq;
      g.gain.value = ef.weight;
      osc.connect(g);
      g.connect(echoTremolo);
      osc.start();
    }
    this.echoCluster = { gain: echoGain, lfo };
  }

  async toggle(activeShells, echoEnabled) {
    if (!this.enabled) {
      this.init();
      if (!this.ctx) return false;
      if (this.ctx.state === "suspended") {
        await this.ctx.resume();
      }
      this.enabled = true;
      this.sync(activeShells, echoEnabled);
      return true;
    }
    this.enabled = false;
    if (this.ctx && this.master) {
      const now = this.ctx.currentTime;
      this.master.gain.setTargetAtTime(0.0001, now, 0.06);
    }
    return false;
  }

  sync(activeShells, echoEnabled) {
    if (!this.enabled || !this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    const count = activeShells.size;
    const targetMaster = count === 0 && !echoEnabled ? 0.0001 : echoEnabled ? 0.125 : 0.135;
    this.master.gain.setTargetAtTime(targetMaster, now, 0.09);

    const hasDistorted = echoEnabled || activeShells.has("feed") || activeShells.has("ai");
    const targetCutoff = echoEnabled ? 2150 : hasDistorted ? 1320 : 760;
    const targetQ = echoEnabled ? 4.2 : hasDistorted ? 2.1 : 1.0;
    this.filter.frequency.setTargetAtTime(targetCutoff, now, 0.12);
    this.filter.Q.setTargetAtTime(targetQ, now, 0.12);

    const norm = Math.max(1, Math.sqrt(Math.max(1, count)));
    for (const shellId of SHELL_ORDER) {
      const voice = this.voices[shellId];
      if (!voice) continue;
      const isOn = activeShells.has(shellId);
      const scale = echoEnabled && SHELL_PHYSICS[shellId].isIndependent ? 0.25 : 1.0;
      const target = isOn ? (0.85 * scale) / norm : 0.0001;
      voice.gain.setTargetAtTime(target, now, 0.09);
    }

    if (this.echoCluster) {
      this.echoCluster.gain.setTargetAtTime(echoEnabled ? 0.62 : 0.0001, now, 0.08);
    }
  }

  ping(probeState) {
    if (!this.enabled || !this.ctx || this.ctx.state !== "running") return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    if (probeState === "convergence") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(587.33, now);
      gain.gain.setValueAtTime(0.065, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
    } else if (probeState === "clash") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(214, now);
      osc.frequency.linearRampToValueAtTime(196, now + 0.22);
      gain.gain.setValueAtTime(0.055, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
    } else {
      osc.type = "sine";
      osc.frequency.setValueAtTime(110, now);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
    }

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.45);
  }
}

/* ── Application State ─────────────────────────────────────────────────────── */

const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

const state = {
  caseId: REFRACTION_CASES[0].id,
  activeShells: new Set(["agency", "local", "resident"]),
  echoEnabled: false,
  audioEnabled: false,
  reducedMotion: reducedMotionQuery.matches,
  simTime: 1.85,
  probeX: 0.0,
  probeY: 0.06,
  probePinned: false,
  probeHover: null,
  probeRippleAge: 1.5,
  probeReading: null,
  fps: 60,
  rafId: null,
  lastTs: 0,
  frameCount: 0,
  fpsWindowStart: 0
};

const audioEngine = new CymaticAudioEngine();

/* ── Offscreen Wave Buffer & Main HiDPI Canvas ─────────────────────────────── */

const waveOffscreen = document.createElement("canvas");
waveOffscreen.width = GRID_SIZE;
waveOffscreen.height = GRID_SIZE;
const offCtx = waveOffscreen.getContext("2d", { willReadFrequently: false });
const waveImg = offCtx.createImageData(GRID_SIZE, GRID_SIZE);
const waveBuf = waveImg.data;

let canvas = null;
let ctx = null;
let canvasCssSize = 416;
let canvasDpr = Math.min(window.devicePixelRatio || 1, 2);

/* ── Epistemic & Physical Telemetry Helpers ────────────────────────────────── */

function getCurrentCase() {
  return CASE_BY_ID.get(state.caseId) || REFRACTION_CASES[0];
}

function getEchoOriginShellId() {
  if (state.activeShells.has("feed")) return "feed";
  if (state.activeShells.has("ai")) return "ai";
  for (const id of SHELL_ORDER) {
    if (state.activeShells.has(id)) return id;
  }
  return "feed";
}

function computeEpistemicSummary() {
  const active = [...state.activeShells];
  const primaryActive = active.filter((id) => SHELL_PHYSICS[id].isIndependent);
  const distortedActive = active.filter((id) => !SHELL_PHYSICS[id].isIndependent);
  const echoOrigin = state.echoEnabled ? getEchoOriginShellId() : null;

  let independentRoots = state.echoEnabled ? 1 : primaryActive.length;
  if (independentRoots === 0 && (distortedActive.length > 0 || state.echoEnabled)) {
    // 10 synthetic clones or feed/AI loops trace back to 1 unverified upstream root
    independentRoots = 1;
  }

  let regime = "convergence";
  let regimeBadge = "Harmonic Triad";
  let reticleState = "convergence";
  let reticleKicker = "";
  let reticleSub = "";
  let harmonicReadout = "";
  let rootsSub = "";

  const currentCase = getCurrentCase();

  if (state.echoEnabled) {
    regime = "echo";
    reticleState = "echo";
    if (primaryActive.length === 0) {
      regimeBadge = "Echoed Consensus";
      reticleKicker = "10× ECHO CLONES · 1 INDEPENDENT ROOT";
      reticleSub = "10× phase-locked viral clones flood the dish while independent field shells stay absent.";
      rootsSub = "10× Echo Clones · 1 Independent Root (0 bedrock verification)";
    } else {
      regimeBadge = "10× Viral Echo";
      reticleKicker = `10× ECHO CLONES DROWNING ${primaryActive.length} ROOT${primaryActive.length === 1 ? "" : "S"}`;
      reticleSub = "10× phase-locked echo clones swamp standing convergence with brittle glare.";
      rootsSub = "10× Echo Clones · 1 Independent Root (0 bedrock verification)";
    }
    const originShell = currentCase.shells[echoOrigin];
    const f = originShell ? originShell.freqHz.toFixed(2) : "2.80";
    harmonicReadout = `10× Phase-locked echo beat (${f}× high-glare pulse)`;
  } else if (active.length === 0) {
    regime = "silent";
    reticleState = "silent";
    regimeBadge = "Silent Null";
    reticleKicker = "SILENT NULL · 0 ACTIVE TRANSDUCERS";
    reticleSub = "Engage transducer pegs around the brass rim to excite the wave tank.";
    rootsSub = "No observer shell engaged · physical ground unobserved";
    harmonicReadout = "0 Hz · Dish at rest";
  } else if (distortedActive.length > 0 && primaryActive.length === 0) {
    regime = "clash";
    reticleState = "clash";
    regimeBadge = "Layer-4 Surface Only";
    reticleKicker = "LAYER-4 ECHO · 1 UNVERIFIED UPSTREAM ROOT";
    reticleSub = currentCase.shells[distortedActive[0]].headline;
    rootsSub = `${distortedActive.length} L4 surface shell${distortedActive.length === 1 ? "" : "s"} · 0 independent ground shells`;
    harmonicReadout = `Inharmonic L4 distortion (${distortedActive.map((id) => `${currentCase.shells[id].freqHz.toFixed(2)}×`).join(" · ")})`;
  } else if (primaryActive.length >= 2 && distortedActive.length === 0) {
    regime = "convergence";
    reticleState = "convergence";
    regimeBadge = primaryActive.length === 3 ? "Three Vantages Cross" : "Two Vantages Cross";
    reticleKicker = `CONVERGENCE · ${independentRoots} INDEPENDENT ROOTS`;
    reticleSub = currentCase.whatHolds;
    rootsSub = `${independentRoots} independent shells · 0 cloned echoes`;
    harmonicReadout = `Standing nodes at crossings of ${primaryActive.length} independent vantages (rim bearing + path difference)`;
  } else if (primaryActive.length >= 1 && distortedActive.length > 0) {
    regime = "clash";
    reticleState = "clash";
    regimeBadge = "Phase Clash";
    reticleKicker = `PHASE CLASH · ${independentRoots} PRIMARY vs LAYER-4`;
    reticleSub = currentCase.whereTheyPullApart;
    rootsSub = `${primaryActive.length} primary + ${distortedActive.length} L4 distorted lens${distortedActive.length === 1 ? "" : "es"}`;
    harmonicReadout = "Constructive crests fractured by L4 beat fringes";
  } else {
    // Exactly 1 primary witness, no L4, no echo
    regime = "single";
    reticleState = "silent";
    regimeBadge = "Single Witness";
    reticleKicker = "SINGLE WITNESS · 1 INDEPENDENT ROOT";
    reticleSub = "One lens casts clear ripples, not convergence. Add a second independent peg.";
    rootsSub = "1 independent shell · add a second lens to triangulate";
    const onlyId = primaryActive[0];
    harmonicReadout = `Single vantage (${SHELL_BY_ID.get(onlyId).name}): no crossing yet`;
  }

  return {
    active,
    primaryActive,
    distortedActive,
    echoOrigin,
    independentRoots,
    regime,
    regimeBadge,
    reticleState,
    reticleKicker,
    reticleSub,
    harmonicReadout,
    rootsSub
  };
}

function getCaseShellWavenumber(shellId, currentCase) {
  const phys = SHELL_PHYSICS[shellId];
  if (phys.isIndependent) {
    // Independent witnesses share one wavenumber: nodal structure comes only from rim bearing + path difference.
    return { k: 34.0, omega: 2.4 };
  }
  const freq = currentCase.shells[shellId]?.freqHz || 2.5;
  return {
    k: 19.5 * freq,
    omega: 2.25 * freq
  };
}

/* ── Exact Local Point Wave Sampler (for Probe Ripple & Diagnostics) ───────── */

function sampleFieldAt(nx, ny, t) {
  const currentCase = getCurrentCase();
  let uP = 0;
  let absSumP = 0;
  let uD = 0;
  let absSumD = 0;
  let uEcho = 0;
  let nPrimary = 0;

  for (const shellId of state.activeShells) {
    const phys = SHELL_PHYSICS[shellId];
    const pos = degToDishPoint(phys.angleDeg, 0.96);
    const d = Math.hypot(nx - pos.x, ny - pos.y);
    const atten = 1.0 / (0.62 + 0.72 * d);
    const { k, omega } = getCaseShellWavenumber(shellId, currentCase);

    if (phys.isIndependent) {
      const travel = Math.sin(k * d - omega * t + phys.phase);
      const stand = Math.cos(k * d) * Math.cos(omega * t * 0.55 + phys.phase);
      const val = (0.62 * travel + 0.44 * stand) * atten * phys.amp;
      uP += val;
      absSumP += Math.abs(val);
      nPrimary += 1;
    } else {
      const w1 = Math.sin(k * d - omega * t + phys.phase);
      const w2 = Math.sin(1.67 * k * d - 1.42 * omega * t);
      const val = (0.72 * w1 + 0.28 * w2) * atten * phys.amp;
      uD += val;
      absSumD += Math.abs(val);
    }
  }

  if (state.echoEnabled) {
    const originId = getEchoOriginShellId();
    const clones = getEchoTables(originId);
    for (let c = 0; c < clones.length; c += 1) {
      const cl = clones[c];
      const d = Math.hypot(nx - cl.x, ny - cl.y);
      const atten = 1.0 / (0.58 + 0.68 * d);
      uEcho += Math.sin(cl.k * d - cl.omega * t + cl.phase) * atten * 0.46;
    }
  }

  // Find nearest physical ground node
  const mappedNodes = currentCase.physicalNodes.map(mapPhysicalNodeToDish);
  let nearestNode = mappedNodes[0];
  let bestDist = Infinity;
  for (const node of mappedNodes) {
    const d = Math.hypot(nx - node.nx, ny - node.ny);
    if (d < bestDist) {
      bestDist = d;
      nearestNode = node;
    }
  }

  const coveringActive = nearestNode.spectrum.filter((id) => state.activeShells.has(id));
  const coveringPrimary = coveringActive.filter((id) => SHELL_PHYSICS[id].isIndependent);

  const coh = absSumP > 0.08 ? Math.abs(uP) / (absSumP + 0.06) : 0;
  const antiPhase = nPrimary >= 2 ? Math.max(0, absSumP - Math.abs(uP)) : 0;

  let probeState = "silent";
  let probeLabel = "Silent Gap";

  if (state.echoEnabled && (Math.abs(uEcho) > 0.42 || state.activeShells.size <= 1)) {
    probeState = "clash";
    probeLabel = "Phase Clash · Viral Echo Glare";
  } else if (state.activeShells.size === 0) {
    probeState = "silent";
    probeLabel = "Silent Gap · Unobserved";
  } else if (coveringActive.length === 0 && bestDist < 0.26) {
    probeState = "silent";
    probeLabel = "Silent Gap · Blind Spot";
  } else if (Math.abs(uD) > 0.28 || (antiPhase > 0.52 && Math.abs(uP) < 0.48)) {
    probeState = "clash";
    probeLabel = "Phase Clash";
  } else if (nPrimary >= 2 && (Math.abs(uP) * coh > 0.34 || coveringPrimary.length >= 2)) {
    probeState = "convergence";
    probeLabel = "Constructive Convergence";
  } else if (nPrimary >= 2 && absSumP > 0.42) {
    probeState = coh >= 0.55 ? "convergence" : "clash";
    probeLabel = coh >= 0.55 ? "Constructive Convergence" : "Phase Clash";
  } else {
    probeState = "silent";
    probeLabel = nPrimary === 1 ? "Silent Gap · Single Lens" : "Silent Gap";
  }

  const r = Math.min(1, Math.hypot(nx, ny));
  const deg = Math.round(((Math.atan2(ny, nx) * 180) / Math.PI + 450) % 360);

  return {
    nx,
    ny,
    r,
    deg,
    probeState,
    probeLabel,
    nearestNode,
    bestDist,
    coveringActive,
    uP,
    uD,
    uEcho,
    coherence: coh
  };
}

/* ── 60fps 2D Wave-Equation Tank Renderer ──────────────────────────────────── */

function renderWaveFieldToBuffer(t) {
  const currentCase = getCurrentCase();
  const activePrimary = [];
  const activeDistorted = [];

  for (const shellId of state.activeShells) {
    const phys = SHELL_PHYSICS[shellId];
    const { k, omega } = getCaseShellWavenumber(shellId, currentCase);
      const entry = {
      id: shellId,
      kLut: k * RAD_TO_LUT,
      wtLut: (omega * t - phys.phase) * RAD_TO_LUT,
      cosStand: Math.cos(omega * t * 0.55 + phys.phase),
      amp: phys.amp,
      dists: emitterDistTables[shellId],
      attens: emitterAttenTables[shellId]
    };
    if (phys.isIndependent) {
      activePrimary.push(entry);
    } else {
      activeDistorted.push(entry);
    }
  }

  const echoOn = state.echoEnabled;
  let echoClones = null;
  let echoCloneParams = null;
  if (echoOn) {
    const originId = getEchoOriginShellId();
    echoClones = getEchoTables(originId);
    echoCloneParams = echoClones.map((cl) => ({
      kLut: cl.k * RAD_TO_LUT,
      wtLut: (cl.omega * t - cl.phase) * RAD_TO_LUT,
      dists: cl.dists,
      attens: cl.attens
    }));
  }

  const nP = activePrimary.length;
  const nD = activeDistorted.length;
  const nE = echoCloneParams ? echoCloneParams.length : 0;

  // Probe expanding ripple ring parameters
  const rippleActive = state.probeRippleAge < 1.35;
  const rippleRadius = state.probeRippleAge * 0.92;
  const rippleEnv = rippleActive ? (1.0 - state.probeRippleAge / 1.35) * 0.55 : 0;
  const pxProbe = state.probeX;
  const pyProbe = state.probeY;

  for (let i = 0; i < INSIDE_COUNT; i += 1) {
    let uP = 0;
    let absSumP = 0;

    for (let j = 0; j < nP; j += 1) {
      const e = activePrimary[j];
      const d = e.dists[i];
      const krIdx = (e.kLut * d) | 0;
      const trIdx = (krIdx - e.wtLut) & SIN_LUT_MASK;
      const stIdx = krIdx & SIN_LUT_MASK;
      const val = (0.62 * SIN_LUT[trIdx] + 0.44 * COS_LUT[stIdx] * e.cosStand) * e.attens[i] * e.amp;
      uP += val;
      absSumP += val < 0 ? -val : val;
    }

    let uD = 0;
    for (let j = 0; j < nD; j += 1) {
      const e = activeDistorted[j];
      const d = e.dists[i];
      const krIdx = (e.kLut * d) | 0;
      const tr1 = (krIdx - e.wtLut) & SIN_LUT_MASK;
      const tr2 = (((krIdx * 1.67) | 0) - ((e.wtLut * 1.42) | 0)) & SIN_LUT_MASK;
      uD += (0.72 * SIN_LUT[tr1] + 0.28 * SIN_LUT[tr2]) * e.attens[i] * e.amp;
    }

    let uEcho = 0;
    if (nE > 0) {
      for (let j = 0; j < nE; j += 1) {
        const cl = echoCloneParams[j];
        const idx = ((cl.kLut * cl.dists[i] - cl.wtLut) | 0) & SIN_LUT_MASK;
        uEcho += SIN_LUT[idx] * cl.attens[i] * 0.46;
      }
    }

    // Calm Prussian-slate optical wave basin base (#0d1d34)
    let r = 13;
    let g = 29;
    let b = 52;

    const absUP = uP < 0 ? -uP : uP;
    const absUD = uD < 0 ? -uD : uD;
    const uTotal = uP + uD;

    // 1. Cool Prussian-cerulean liquid caustics on traveling wave crests
    if (uTotal > 0.02) {
      const s = uTotal > 1.35 ? 1.35 : uTotal;
      const spec = s * 0.50 + s * s * 0.22;
      r += spec * 52;
      g += spec * 102;
      b += spec * 146;
    } else if (uTotal < -0.02) {
      // Quiet deep Prussian-obsidian silent troughs
      const tDepth = -uTotal > 1.2 ? 1.2 : -uTotal;
      r -= tDepth * 5;
      g -= tDepth * 10;
      b -= tDepth * 16;
    }

    // 2. Luminous Prussian slate + antique champagne-gold constructive standing ridges
    //    (Crimson/vermilion is strictly reserved for L4 Dissent pockets & Viral Echo Glare!)
    if (nP >= 2 && absSumP > 0.08) {
      const cohS = absUP / (absSumP + 0.05);
      const damp = echoOn ? 0.12 : 1.0;

      // Luminous Prussian-slate constructive swell
      const slateLift = smoothstep(0.26, 0.92, absUP) * smoothstep(0.42, 0.76, cohS) * damp;
      r += slateLift * 44;
      g += slateLift * 94;
      b += slateLift * 136;

      // Antique champagne-gold Chladni standing ridges (#e6cd86 -> #fbf0cf)
      const ridgeContour = 1.0 - smoothstep(0.014, 0.082, Math.abs(absUP - 0.72));
      const ridgePeak = smoothstep(0.76, 1.18, absUP);
      const goldS = (ridgeContour * 0.76 + ridgePeak * 0.92) * smoothstep(0.52, 0.80, cohS) * damp;
      r += goldS * 218;
      g += goldS * 184;
      b += goldS * 102;
      if (goldS > 0.74) {
        const core = (goldS - 0.74) * 1.35;
        r += core * 92;
        g += core * 84;
        b += core * 54;
      }

      if (nD === 0 && !echoOn) {
        // Pure calm convergence: anti-phase crossings form quiet deep Prussian silent nulls (zero red)
        const nullPocket = smoothstep(0.40, 0.80, absSumP - absUP);
        const calmShade = 1.0 - nullPocket * 0.52;
        r *= calmShade;
        g *= calmShade;
        b *= calmShade;
      } else if (nD > 0 && !echoOn) {
        // Dissent pocket highlight strictly when an L4 distorted lens is actively clashing
        const arcS = smoothstep(0.44, 0.58, absSumP - absUP) * 0.88;
        r += arcS * 204;
        g += arcS * 54;
        b += arcS * 28;
      }
    }

    // 3. Burnt-vermilion phase-clash beat fringes (#e5522d) from L4 distortion
    if (nD > 0 && absUD > 0.05) {
      const clash = absUD * (0.76 + absUP * 1.15);
      const v = smoothstep(0.35, 0.45, clash);
      r += v * 214;
      g += v * 58;
      b += v * 28;
      if (v > 0.92) {
        const hot = (v - 0.92) * 140;
        r += hot;
        g += hot * 0.62;
        b += hot * 0.42;
      }
    }

    // 4. 10x Viral Echo Amplifier Glare (10 phase-locked clones -> unmistakable crimson/vermilion glare)
    if (echoOn) {
      const absE = uEcho < 0 ? -uEcho : uEcho;
      const eWave = smoothstep(0.06, 0.40, absE * 0.48);
      const eHot = smoothstep(0.44, 0.86, absE * 0.48);
      r = r * 0.14 + 0.86 * (178 + 64 * eWave + 13 * eHot);
      g = g * 0.14 + 0.86 * (34 + 34 * eWave + 54 * eHot);
      b = b * 0.14 + 0.86 * (22 + 16 * eWave + 28 * eHot);
    }

    // 5. Interactive Probe Ripple shimmer
    if (rippleActive) {
      const pdx = PIXEL_NX[i] - pxProbe;
      const pdy = PIXEL_NY[i] - pyProbe;
      const pd = Math.sqrt(pdx * pdx + pdy * pdy);
      const band = pd - rippleRadius;
      if (band > -0.14 && band < 0.14) {
        const gauss = 1.0 - (band * band) / 0.0196;
        const ringWave = Math.cos(band * 46.0) * gauss * rippleEnv;
        if (ringWave > 0) {
          if (echoOn) {
            r += ringWave * 170;
            g += ringWave * 120;
            b += ringWave * 95;
          } else {
            r += ringWave * 168;
            g += ringWave * 152;
            b += ringWave * 108;
          }
        }
      }
    }

    // 6. Subtle circular brass/Prussian dish meniscus shading near rim
    const rc = PIXEL_RC[i];
    if (rc > 0.87) {
      if (rc > 0.968) {
        const rimGlow = (rc - 0.968) / 0.032;
        if (echoOn) {
          r += rimGlow * 80;
          g += rimGlow * 30;
          b += rimGlow * 16;
        } else {
          r += rimGlow * 52;
          g += rimGlow * 66;
          b += rimGlow * 76;
        }
      } else {
        const shade = 1.0 - ((rc - 0.87) / 0.098) * 0.24;
        r *= shade;
        g *= shade;
        b *= shade;
      }
    }

    const off = PIXEL_OFFSETS[i];
    waveBuf[off] = r > 255 ? 255 : r < 0 ? 0 : r;
    waveBuf[off + 1] = g > 255 ? 255 : g < 0 ? 0 : g;
    waveBuf[off + 2] = b > 255 ? 255 : b < 0 ? 0 : b;
    waveBuf[off + 3] = 255;
  }

  offCtx.putImageData(waveImg, 0, 0);
}

function renderOverlayVectors(size) {
  const half = size / 2;
  const currentCase = getCurrentCase();
  const mappedNodes = currentCase.physicalNodes.map(mapPhysicalNodeToDish);

  ctx.save();

  // Clip strictly inside circular liquid basin
  ctx.beginPath();
  ctx.arc(half, half, half - 1, 0, TWO_PI);
  ctx.clip();

  // Subtle concentric calibration rings
  ctx.strokeStyle = state.echoEnabled
    ? "rgba(255, 160, 120, 0.14)"
    : "rgba(182, 210, 236, 0.14)";
  ctx.lineWidth = 1;
  for (const frac of [0.34, 0.67]) {
    ctx.beginPath();
    ctx.arc(half, half, half * frac, 0, TWO_PI);
    ctx.stroke();
  }

  // Faint radial meridian lines from active transducers
  for (const shellId of state.activeShells) {
    const phys = SHELL_PHYSICS[shellId];
    const p = degToDishPoint(phys.angleDeg, 0.96);
    const sx = half + p.x * half;
    const sy = half + p.y * half;
    const shell = SHELL_BY_ID.get(shellId);
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(half + p.x * half * 0.78, half + p.y * half * 0.78);
    ctx.strokeStyle = shell.color;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  // When 10x Viral Echo is ON, draw the 10 phase-locked clone pulse tips along the rim
  if (state.echoEnabled) {
    const originId = getEchoOriginShellId();
    const clones = getEchoTables(originId);
    for (const cl of clones) {
      const cx = half + cl.x * half * 0.96;
      const cy = half + cl.y * half * 0.96;
      ctx.beginPath();
      ctx.arc(cx, cy, 3.0, 0, TWO_PI);
      ctx.fillStyle = "#ff9a6e";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx, cy, 5.8, 0, TWO_PI);
      ctx.strokeStyle = "rgba(229, 82, 45, 0.68)";
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }

  // Draw the 5 Physical Ground Nodes delicately inside the tank
  const nearestId = state.probeReading?.nearestNode?.id;
  for (const node of mappedNodes) {
    const x = half + node.nx * half;
    const y = half + node.ny * half;
    const activeCovers = node.spectrum.filter((id) => state.activeShells.has(id));
    const primaryCovers = activeCovers.filter((id) => SHELL_PHYSICS[id].isIndependent);
    const isFocused = node.id === nearestId;

    ctx.save();
    if (state.echoEnabled) {
      ctx.strokeStyle = isFocused ? "#ffd8c2" : "rgba(255, 165, 128, 0.55)";
      ctx.fillStyle = "rgba(229, 82, 45, 0.45)";
    } else if (primaryCovers.length >= 2) {
      ctx.strokeStyle = "#f7e6bf";
      ctx.fillStyle = "rgba(230, 205, 150, 0.85)";
    } else if (activeCovers.length === 0) {
      // Unobserved silent hollow marker
      ctx.setLineDash([2.5, 2.5]);
      ctx.strokeStyle = "rgba(236, 232, 223, 0.46)";
      ctx.fillStyle = "rgba(12, 12, 10, 0.72)";
    } else {
      ctx.strokeStyle = "rgba(236, 232, 223, 0.72)";
      ctx.fillStyle = "rgba(230, 205, 150, 0.35)";
    }

    ctx.lineWidth = isFocused ? 1.6 : 1.1;
    ctx.beginPath();
    ctx.arc(x, y, isFocused ? 5.2 : 3.8, 0, TWO_PI);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Draw Interactive Probe Reticle & Clean Non-Colliding Node Tag
  const px = half + state.probeX * half;
  const py = half + state.probeY * half;
  const probeState = state.probeReading?.probeState || "convergence";
  const reticleColor =
    probeState === "clash"
      ? "#ff865c"
      : probeState === "convergence"
        ? "#f7e6bf"
        : "#b4aea0";

  ctx.save();
  ctx.strokeStyle = reticleColor;
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.arc(px, py, 10.5, 0, TWO_PI);
  ctx.stroke();

  // Precision hairlines on reticle
  ctx.beginPath();
  ctx.moveTo(px - 16, py);
  ctx.lineTo(px - 7, py);
  ctx.moveTo(px + 7, py);
  ctx.lineTo(px + 16, py);
  ctx.moveTo(px, py - 16);
  ctx.lineTo(px, py - 7);
  ctx.moveTo(px, py + 7);
  ctx.lineTo(px, py + 16);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(px, py, 2.2, 0, TWO_PI);
  ctx.fillStyle = reticleColor;
  ctx.fill();

  // Hairline connector to nearest physical ground node + clean pill label
  if (state.probeReading?.nearestNode) {
    const node = state.probeReading.nearestNode;
    const nxPx = half + node.nx * half;
    const nyPx = half + node.ny * half;
    const distPx = Math.hypot(nxPx - px, nyPx - py);
    if (distPx > 14 && distPx < size * 0.44) {
      ctx.beginPath();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = "rgba(230, 205, 150, 0.42)";
      ctx.lineWidth = 1;
      ctx.moveTo(px, py);
      ctx.lineTo(nxPx, nyPx);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Label pill positioned away from edges & away from top reticle / bottom legend
    const labelText = node.label;
    ctx.font = '500 10px "DM Mono", monospace';
    const textW = ctx.measureText(labelText).width;
    const padX = 7;
    const pillW = textW + padX * 2;
    const pillH = 20;
    const placeLeft = nxPx > half + 18;
    let lx = placeLeft ? nxPx - pillW - 10 : nxPx + 10;
    let ly = nyPx - pillH / 2;

    // Keep strictly inside safe vertical band (below top reticle, above bottom legend)
    const minY = size * 0.12;
    const maxY = size * 0.88 - pillH;
    ly = Math.max(minY, Math.min(maxY, ly));
    lx = Math.max(size * 0.06, Math.min(size * 0.94 - pillW, lx));

    ctx.fillStyle =
      probeState === "clash"
        ? "rgba(38, 12, 8, 0.88)"
        : "rgba(10, 22, 38, 0.88)";
    ctx.strokeStyle =
      probeState === "clash"
        ? "rgba(240, 110, 74, 0.72)"
        : "rgba(230, 205, 134, 0.58)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(lx, ly, pillW, pillH, 5);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#ece8df";
    ctx.textBaseline = "middle";
    ctx.fillText(labelText, lx + padX, ly + pillH / 2 + 0.5);
  }

  ctx.restore();
  ctx.restore();
}

function renderFrame(t) {
  if (!canvas || !ctx) return;
  renderWaveFieldToBuffer(t);

  ctx.save();
  ctx.clearRect(0, 0, canvasCssSize, canvasCssSize);
  ctx.beginPath();
  ctx.arc(canvasCssSize / 2, canvasCssSize / 2, canvasCssSize / 2, 0, TWO_PI);
  ctx.clip();
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(waveOffscreen, 0, 0, canvasCssSize, canvasCssSize);
  ctx.restore();

  renderOverlayVectors(canvasCssSize);
}

/* ── Brass SVG Bezel Builder ───────────────────────────────────────────────── */

function buildBrassBezel() {
  const ticksGroup = document.getElementById("bezel-ticks");
  const pinsGroup = document.getElementById("bezel-pins");
  if (!ticksGroup || !pinsGroup) return;

  const ns = "http://www.w3.org/2000/svg";
  ticksGroup.innerHTML = "";
  pinsGroup.innerHTML = "";

  for (let deg = 0; deg < 360; deg += 5) {
    const rad = ((deg - 90) * Math.PI) / 180;
    const isMajor = deg % 30 === 0;
    const rIn = 189.5;
    const rOut = isMajor ? 203.5 : 197.5;

    const line = document.createElementNS(ns, "line");
    line.setAttribute("x1", (Math.cos(rad) * rIn).toFixed(2));
    line.setAttribute("y1", (Math.sin(rad) * rIn).toFixed(2));
    line.setAttribute("x2", (Math.cos(rad) * rOut).toFixed(2));
    line.setAttribute("y2", (Math.sin(rad) * rOut).toFixed(2));
    line.setAttribute("class", isMajor ? "bezel-tick-major" : "bezel-tick");
    ticksGroup.appendChild(line);

    if (deg % 90 === 0) {
      const text = document.createElementNS(ns, "text");
      if (deg === 0) {
        text.setAttribute("x", "0");
        text.setAttribute("y", "-238");
        text.setAttribute("class", "bezel-deg deg-ns");
      } else if (deg === 180) {
        text.setAttribute("x", "0");
        text.setAttribute("y", "238");
        text.setAttribute("class", "bezel-deg deg-ns");
      } else if (deg === 90) {
        text.setAttribute("x", "228");
        text.setAttribute("y", "0");
        text.setAttribute("class", "bezel-deg deg-e");
      } else {
        text.setAttribute("x", "-228");
        text.setAttribute("y", "0");
        text.setAttribute("class", "bezel-deg deg-w");
      }
      text.textContent = `${String(deg).padStart(3, "0")}°`;
      ticksGroup.appendChild(text);
    }
  }

  for (const shellId of SHELL_ORDER) {
    const phys = SHELL_PHYSICS[shellId];
    const rad = ((phys.angleDeg - 90) * Math.PI) / 180;
    const cx = Math.cos(rad) * 196.5;
    const cy = Math.sin(rad) * 196.5;

    const circle = document.createElementNS(ns, "circle");
    circle.setAttribute("cx", cx.toFixed(2));
    circle.setAttribute("cy", cy.toFixed(2));
    circle.setAttribute("r", "5.2");
    circle.setAttribute("class", "rim-pin");
    circle.setAttribute("data-pin-shell", shellId);
    pinsGroup.appendChild(circle);
  }
}

/* ── DOM Rendering & State Sync ────────────────────────────────────────────── */

function renderProbeInspector() {
  const reading = sampleFieldAt(state.probeX, state.probeY, state.simTime);
  state.probeReading = reading;

  const currentCase = getCurrentCase();
  const badgeEl = document.getElementById("probe-regime-badge");
  const coordsEl = document.getElementById("probe-coords");
  const nodeEl = document.getElementById("probe-node");
  const diagEl = document.getElementById("probe-diagnosis");
  const quotesEl = document.getElementById("probe-quotes");

  badgeEl.textContent = reading.probeLabel;
  badgeEl.dataset.probe = reading.probeState;
  coordsEl.textContent = `r ${reading.r.toFixed(2)} · ${String(reading.deg).padStart(3, "0")}°`;
  nodeEl.textContent = `Ground node: ${reading.nearestNode.label}`;

  let diagnosis = "";
  let quoteShellIds = [];

  if (reading.probeState === "convergence") {
    const names = [...state.activeShells]
      .filter((id) => SHELL_PHYSICS[id].isIndependent)
      .map((id) => SHELL_BY_ID.get(id).name);
    diagnosis = `${names.join(" + ")} constructively reinforce here — independent vantage points align around “${reading.nearestNode.label}”.`;
    quoteShellIds = reading.nearestNode.spectrum.filter(
      (id) => state.activeShells.has(id) && SHELL_PHYSICS[id].isIndependent
    );
    for (const id of ["local", "resident", "agency"]) {
      if (quoteShellIds.length < 2 && state.activeShells.has(id) && !quoteShellIds.includes(id)) {
        quoteShellIds.push(id);
      }
    }
  } else if (reading.probeState === "clash") {
    if (state.echoEnabled) {
      const originId = getEchoOriginShellId();
      diagnosis = `Algorithmic echo clones “${SHELL_BY_ID.get(originId).name}” into 10 phase-locked pulses, drowning counter-evidence near “${reading.nearestNode.label}”.`;
      quoteShellIds = [originId];
      // Show what primary witness is being drowned out!
      const drownedId = reading.nearestNode.spectrum.find((id) => SHELL_PHYSICS[id].isIndependent) || "local";
      if (!quoteShellIds.includes(drownedId)) quoteShellIds.push(drownedId);
    } else {
      diagnosis = `Phase-clash beat fringes at “${reading.nearestNode.label}”: competing shells disagree on scope, urgency, or root bottleneck.`;
      const l4 = ["feed", "ai"].find((id) => state.activeShells.has(id));
      const primary = ["local", "resident", "agency"].find((id) => state.activeShells.has(id));
      if (l4) quoteShellIds.push(l4);
      if (primary) quoteShellIds.push(primary);
      for (const id of state.activeShells) {
        if (quoteShellIds.length < 2 && !quoteShellIds.includes(id)) quoteShellIds.push(id);
      }
    }
  } else {
    const missingIds = reading.nearestNode.spectrum.filter((id) => !state.activeShells.has(id));
    const missingNames = missingIds.map((id) => SHELL_BY_ID.get(id).name).join(" / ");
    diagnosis = missingNames
      ? `Silent hollow over “${reading.nearestNode.label}”: ${missingNames} disengaged, leaving this physical reality dark.`
      : `Low-energy null at “${reading.nearestNode.label}”. Engage multiple independent rim pegs to test whether this gap resolves.`;
    quoteShellIds = missingIds.length ? missingIds.slice(0, 2) : ["local", "resident"];
  }

  diagEl.textContent = diagnosis;

  quotesEl.innerHTML = quoteShellIds
    .slice(0, 2)
    .map((shellId) => {
      const meta = SHELL_BY_ID.get(shellId);
      const caseShell = currentCase.shells[shellId];
      const isEngaged = state.activeShells.has(shellId);
      const provenance = WITNESS_PROVENANCE[shellId] || "Witness note";
      const tag = state.echoEnabled && shellId === getEchoOriginShellId()
        ? `${provenance} · 10× ECHO CLONED`
        : isEngaged
          ? `${provenance} · ${meta.layer} · ACTIVE`
          : `${provenance} · ${meta.layer} · BLIND SPOT`;
      return `
        <div class="probe-quote-item" data-shell="${shellId}">
          <div class="probe-quote-head">
            <span class="probe-quote-source">${escapeHtml(meta.name)}</span>
            <span>${escapeHtml(tag)}</span>
          </div>
          <p class="probe-quote-text">${escapeHtml(formatWitnessNote(caseShell.excerpt))}</p>
        </div>
      `;
    })
    .join("");
}

function updateAllUI() {
  const currentCase = getCurrentCase();
  const summary = computeEpistemicSummary();

  document.body.dataset.regime = summary.regime;

  // Case tabs
  document.querySelectorAll(".case-tab").forEach((btn) => {
    btn.setAttribute("aria-selected", String(btn.dataset.caseId === currentCase.id));
  });

  // Case banner
  document.getElementById("case-domain").textContent = currentCase.domain;
  document.getElementById("case-gap").textContent = currentCase.attentionGap;
  document.getElementById("case-title").textContent = currentCase.title;

  // Inlaid tank reticle
  const reticle = document.getElementById("tank-reticle");
  reticle.dataset.state = summary.reticleState;
  document.getElementById("reticle-kicker").textContent = summary.reticleKicker;
  document.getElementById("reticle-sub").textContent = summary.reticleSub;

  // Transducer pegs + rim SVG pins
  document.querySelectorAll(".transducer-peg").forEach((btn) => {
    const shellId = btn.dataset.shell;
    const isOn = state.activeShells.has(shellId);
    const isEchoOrigin = state.echoEnabled && shellId === summary.echoOrigin;
    btn.setAttribute("aria-pressed", String(isOn));
    btn.classList.toggle("is-echo-source", isEchoOrigin);

    const metaEl = btn.querySelector(`[data-peg-meta="${shellId}"]`);
    if (metaEl) {
      const shellMeta = SHELL_BY_ID.get(shellId);
      const caseFreq = `${((Math.round(currentCase.shells[shellId].angleDeg) % 360) + 360) % 360}°`;
      metaEl.textContent = isEchoOrigin
        ? `${caseFreq} · 10× CLONES`
        : `${caseFreq} · ${shellMeta.layer}`;
    }

    const pin = document.querySelector(`[data-pin-shell="${shellId}"]`);
    if (pin) {
      const shellColor = SHELL_BY_ID.get(shellId).color;
      pin.setAttribute("fill", isEchoOrigin ? "#ff865c" : isOn ? shellColor : "#13233a");
      pin.setAttribute(
        "stroke",
        isEchoOrigin ? "#fff0e0" : isOn ? "#f7ebd0" : "rgba(230, 205, 150, 0.38)"
      );
      pin.setAttribute("stroke-width", isEchoOrigin ? "1.8" : "1.2");
      pin.setAttribute("r", isEchoOrigin ? "6.2" : isOn ? "5.2" : "4.0");
    }
  });

  // Segmented Regime Toggle + Harmonics Audio Control
  const audioBtn = document.getElementById("audio-toggle");
  if (audioBtn) {
    audioBtn.setAttribute("aria-pressed", String(state.audioEnabled));
  }
  const audioLabel = document.getElementById("audio-toggle-label");
  if (audioLabel) {
    audioLabel.textContent = state.audioEnabled ? "Mute Harmonics" : "Hear Harmonics";
  }

  const isConvergencePreset =
    !state.echoEnabled &&
    state.activeShells.size === 3 &&
    state.activeShells.has("agency") &&
    state.activeShells.has("local") &&
    state.activeShells.has("resident");

  document
    .getElementById("preset-convergence")
    ?.setAttribute("aria-pressed", String(isConvergencePreset));
  document
    .getElementById("preset-echo")
    ?.setAttribute("aria-pressed", String(state.echoEnabled));

  // Telemetry Card (NEVER fake truth % — strictly Independent Roots & verified archive spans)
  document.getElementById("roots-count").textContent = String(summary.independentRoots);
  document.getElementById("roots-label").textContent =
    summary.independentRoots === 1 ? "Independent Root" : "Independent Roots";
  document.getElementById("roots-sub").textContent = summary.rootsSub;

  const regimeBadgeEl = document.getElementById("regime-badge");
  regimeBadgeEl.textContent = summary.regimeBadge;
  regimeBadgeEl.dataset.state = summary.reticleState;

  document.getElementById("harmonic-readout").textContent = summary.harmonicReadout;

  const linkedArticle = ARTICLE_BY_ID.get(currentCase.articleId);
  const archiveStatsEl = document.getElementById("archive-stats");
  const articleRefEl = document.getElementById("case-article-ref");
  if (linkedArticle) {
    const stats = diversityStats(linkedArticle);
    const spanWord = stats.sources === 1 ? "span" : "spans";
    const lensWord = stats.lenses === 1 ? "lens" : "lenses";
    const orgWord = stats.orgs === 1 ? "org" : "orgs";
    archiveStatsEl.textContent = `Archive: ${stats.sources} ${spanWord} · ${stats.lenses} ${lensWord} · ${stats.orgs} ${orgWord}`;
    articleRefEl.textContent = `Brief · ${linkedArticle.id}`;
  } else {
    archiveStatsEl.textContent = `${currentCase.physicalNodes.length} ground nodes mapped`;
    articleRefEl.textContent = currentCase.id;
  }

  // Editorial Crystallization Triad
  document.getElementById("text-holds").textContent = currentCase.whatHolds;
  document.getElementById("text-apart").textContent = currentCase.whereTheyPullApart;
  document.getElementById("text-open").textContent = currentCase.stillOpen;
  document.getElementById("text-lever").textContent = currentCase.lever;
  document.getElementById("text-ground").textContent = currentCase.physicalGround;

  const layerPillsEl = document.getElementById("layer-pills");
  layerPillsEl.innerHTML = PROJECTION_LAYERS.map((layer) => {
    return `<span class="layer-pill" title="${escapeHtml(layer.summary)}">${escapeHtml(layer.id)} · ${escapeHtml(layer.shortName)} (${escapeHtml(layer.depthMeters)})</span>`;
  }).join("");

  // Dynamic brief-specific primary receipts (never leaks Sudan/health links onto AI Slop!)
  const receiptsEl = document.getElementById("receipts-links");
  if (receiptsEl) {
    const seen = new Set();
    const links = [];
    for (const slide of linkedArticle?.slides || []) {
      for (const src of slide.sources || []) {
        if (!src?.url || !/^https?:\/\//i.test(src.url)) continue;
        const org = String(src.org || src.title || "Source").split("—")[0].split(":")[0].trim();
        const key = org.toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);
        links.push({ org, url: src.url });
        if (links.length >= 6) break;
      }
      if (links.length >= 6) break;
    }
    receiptsEl.innerHTML = links
      .map((item) => `<a class="receipt-link" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.org)} ↗</a>`)
      .join("");
  }

  // Active Shell Notes
  document.getElementById("active-shells-summary").textContent =
    state.echoEnabled
      ? `${state.activeShells.size} active · 10× echo clones`
      : `${state.activeShells.size} of 5 active`;

  const shellsListEl = document.getElementById("shells-list");
  if (state.activeShells.size === 0) {
    shellsListEl.innerHTML = `<p class="shell-empty">All rim transducers are disengaged. Tap any peg around the interferometer bezel to launch waves into the tank.</p>`;
  } else {
    const orderedActive = SHELL_ORDER.filter((id) => state.activeShells.has(id));
    shellsListEl.innerHTML = orderedActive
      .map((shellId) => {
        const meta = SHELL_BY_ID.get(shellId);
        const cs = currentCase.shells[shellId];
        const isCloned = state.echoEnabled && shellId === summary.echoOrigin;
        const provenance = WITNESS_PROVENANCE[shellId] || "Witness note";
        const layerObj = LAYER_BY_ID.get(meta.layer.split("–")[0]);
        const layerDepth = layerObj ? ` · ${layerObj.depthMeters}` : "";
        return `
          <article class="shell-card" data-shell="${shellId}">
            <div class="shell-card-top">
              <span class="shell-card-name">${escapeHtml(meta.name)} · ${escapeHtml(provenance)} · ${escapeHtml(meta.layer)}${escapeHtml(layerDepth)}${isCloned ? " · 10× ECHO CLONED (0 ADDED ROOTS)" : ""}</span>
              <span class="shell-card-bw">${escapeHtml(meta.bandwidth)}</span>
            </div>
            <h4 class="shell-card-headline">${escapeHtml(cs.headline)}</h4>
            <p class="shell-card-excerpt">${escapeHtml(formatWitnessNote(cs.excerpt))}</p>
            <p class="shell-card-blind"><strong>Blind spot:</strong> ${escapeHtml(cs.hiddenFacts.join(" · "))}</p>
          </article>
        `;
      })
      .join("");
  }

  // Probe reading + audio sync
  renderProbeInspector();
  audioEngine.sync(state.activeShells, state.echoEnabled);
}

/* ── Actions & Presets ─────────────────────────────────────────────────────── */

function selectCase(caseId) {
  if (!CASE_BY_ID.has(caseId)) return getMetrics();
  state.caseId = caseId;
  // Reset default probe smoothly onto central harmonic locus or echo hotspot
  if (state.echoEnabled) {
    state.probeX = -0.22;
    state.probeY = 0.14;
  } else {
    const firstNode = mapPhysicalNodeToDish(pickFocusNode(getCurrentCase()));
    state.probeX = firstNode.nx;
    state.probeY = firstNode.ny;
  }
  state.probeRippleAge = 0.18;
  updateAllUI();
  renderFrame(state.simTime);
  return getMetrics();
}

function applyPresetConvergence() {
  state.activeShells = new Set(["agency", "local", "resident"]);
  state.echoEnabled = false;
  const focusNode = mapPhysicalNodeToDish(pickFocusNode(getCurrentCase()));
  state.probeX = focusNode.nx;
  state.probeY = focusNode.ny;
  state.probeRippleAge = 0.16;
  updateAllUI();
  renderFrame(state.simTime);
}

function applyPresetEcho() {
  state.activeShells = new Set(["feed"]);
  state.echoEnabled = true;
  state.probeX = -0.22;
  state.probeY = 0.14;
  state.probeRippleAge = 0.16;
  updateAllUI();
  renderFrame(state.simTime);
}

function toggleShell(shellId) {
  if (!SHELL_PHYSICS[shellId]) return;
  if (state.activeShells.has(shellId)) {
    state.activeShells.delete(shellId);
  } else {
    state.activeShells.add(shellId);
  }
  state.probeRippleAge = 0.25;
  updateAllUI();
  renderFrame(state.simTime);
}

function toggleEcho() {
  if (state.echoEnabled) {
    applyPresetConvergence();
  } else {
    applyPresetEcho();
  }
}

function setInteractiveDemoState() {
  state.caseId = "ai-slop-consensus";
  state.activeShells = new Set(["feed"]);
  state.echoEnabled = true;
  state.probeX = -0.20;
  state.probeY = 0.15;
  state.probeRippleAge = 0.24;
  state.simTime = 2.45;
  updateAllUI();
  renderFrame(state.simTime);
  return getMetrics();
}

function getMetrics() {
  const currentCase = getCurrentCase();
  const summary = computeEpistemicSummary();
  const linkedArticle = ARTICLE_BY_ID.get(currentCase.articleId);
  return {
    id: "v3-cymatic-interferometer",
    caseId: currentCase.id,
    activeShells: [...state.activeShells],
    independentRoots: summary.independentRoots,
    echoEnabled: state.echoEnabled,
    regime: summary.regime,
    audioEnabled: state.audioEnabled,
    probe: state.probeReading
      ? {
          state: state.probeReading.probeState,
          label: state.probeReading.probeLabel,
          node: state.probeReading.nearestNode?.label || null,
          r: Number(state.probeReading.r.toFixed(3)),
          deg: state.probeReading.deg
        }
      : null,
    linkedArticleStats: linkedArticle ? diversityStats(linkedArticle) : null,
    gridResolution: GRID_SIZE,
    reducedMotion: state.reducedMotion,
    fps: state.fps
  };
}

/* ── Canvas Sizing & Pointer Interaction ───────────────────────────────────── */

function syncCanvasSize() {
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  const size = Math.max(120, Math.round(rect.width || 314));
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  if (size === canvasCssSize && dpr === canvasDpr && canvas.width === Math.round(size * dpr)) {
    return;
  }
  canvasCssSize = size;
  canvasDpr = dpr;
  canvas.width = Math.round(size * dpr);
  canvas.height = Math.round(size * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  renderFrame(state.simTime);
}

function pointerEventToDishCoords(ev) {
  const rect = canvas.getBoundingClientRect();
  const cx = rect.width / 2;
  const cy = rect.height / 2;
  const nx = (ev.clientX - rect.left - cx) / cx;
  const ny = (ev.clientY - rect.top - cy) / cy;
  const r = Math.hypot(nx, ny);
  if (r > 0.96) return null;
  return { nx, ny };
}

let lastHoverRippleTs = 0;

function bindEvents() {
  document.getElementById("case-tabs")?.addEventListener("click", (ev) => {
    const btn = ev.target.closest("[data-case-id]");
    if (!btn) return;
    selectCase(btn.dataset.caseId);
  });

  document.getElementById("transducer-ring")?.addEventListener("click", (ev) => {
    const btn = ev.target.closest("[data-shell]");
    if (!btn) return;
    toggleShell(btn.dataset.shell);
  });

  document.getElementById("audio-toggle")?.addEventListener("click", async () => {
    state.audioEnabled = await audioEngine.toggle(state.activeShells, state.echoEnabled);
    updateAllUI();
  });

  document.getElementById("preset-convergence")?.addEventListener("click", () => {
    applyPresetConvergence();
  });

  document.getElementById("preset-echo")?.addEventListener("click", () => {
    applyPresetEcho();
  });

  canvas.addEventListener("pointerdown", (ev) => {
    const pt = pointerEventToDishCoords(ev);
    if (!pt) return;
    state.probeX = pt.nx;
    state.probeY = pt.ny;
    state.probePinned = true;
    state.probeRippleAge = 0.0;
    renderProbeInspector();
    audioEngine.ping(state.probeReading?.probeState || "convergence");
    renderFrame(state.simTime);
  });

  canvas.addEventListener("pointermove", (ev) => {
    if (ev.pointerType === "touch") return;
    const pt = pointerEventToDishCoords(ev);
    if (!pt) return;
    const moved = Math.hypot(pt.nx - state.probeX, pt.ny - state.probeY);
    if (moved < 0.03) return;
    state.probeX = pt.nx;
    state.probeY = pt.ny;
    const now = performance.now();
    if (now - lastHoverRippleTs > 260) {
      state.probeRippleAge = 0.08;
      lastHoverRippleTs = now;
    }
    renderProbeInspector();
    if (state.reducedMotion) {
      renderFrame(state.simTime);
    }
  });

  window.addEventListener("resize", () => {
    syncCanvasSize();
  });

  reducedMotionQuery.addEventListener("change", (ev) => {
    state.reducedMotion = ev.matches;
    if (state.reducedMotion) {
      stopAnimationLoop();
      renderFrame(state.simTime);
    } else {
      startAnimationLoop();
    }
  });
}

/* ── Animation Loop ────────────────────────────────────────────────────────── */

function tick(ts) {
  if (state.reducedMotion) {
    state.rafId = null;
    return;
  }

  if (!state.lastTs) {
    state.lastTs = ts;
    state.fpsWindowStart = ts;
  }

  const dt = Math.min(0.05, Math.max(0.001, (ts - state.lastTs) / 1000));
  state.lastTs = ts;
  state.simTime += dt;
  if (state.probeRippleAge < 2.0) {
    state.probeRippleAge += dt;
  }

  state.frameCount += 1;
  if (ts - state.fpsWindowStart >= 500) {
    state.fps = Math.round((state.frameCount * 1000) / (ts - state.fpsWindowStart));
    state.frameCount = 0;
    state.fpsWindowStart = ts;
  }

  renderFrame(state.simTime);
  state.rafId = window.requestAnimationFrame(tick);
}

function startAnimationLoop() {
  if (state.reducedMotion || state.rafId !== null) return;
  state.lastTs = 0;
  state.rafId = window.requestAnimationFrame(tick);
}

function stopAnimationLoop() {
  if (state.rafId !== null) {
    window.cancelAnimationFrame(state.rafId);
    state.rafId = null;
  }
}

/* ── Boot ──────────────────────────────────────────────────────────────────── */

function boot() {
  canvas = document.getElementById("wave-canvas");
  if (!canvas) return;
  ctx = canvas.getContext("2d", { alpha: true });

  buildBrassBezel();
  bindEvents();

  // Position initial probe on a crisp convergence ground node
  const initialNode = mapPhysicalNodeToDish(getCurrentCase().physicalNodes[1]);
  state.probeX = initialNode.nx;
  state.probeY = initialNode.ny;

  syncCanvasSize();
  updateAllUI();
  renderFrame(state.simTime);

  if (!state.reducedMotion) {
    startAnimationLoop();
  }
}

// Expose Dream-Loop evaluation API immediately
window.__dreamApi = {
  id: "v3-cymatic-interferometer",
  selectCase,
  setInteractiveDemoState,
  getMetrics
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}
