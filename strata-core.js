/**
 * Pure deterministic engine for Synergy Epistemic Strata.
 * Zero DOM dependencies — covered by unit and fast-check property tests.
 */

import { STRATA_LAYERS, OBSERVER_DRILLS, STRATA_CASES } from "./strata-data.js";

export const LAYER_ORDER = ["L4", "L3", "L2", "L1", "L0"];

export function clamp(value, min, max) {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function getDrillById(drillId) {
  return OBSERVER_DRILLS.find((d) => d.id === drillId) || OBSERVER_DRILLS[0];
}

export function getCaseById(caseId) {
  return STRATA_CASES.find((c) => c.id === caseId) || STRATA_CASES[0];
}

export function getLayerById(layerId) {
  return STRATA_LAYERS.find((l) => l.id === layerId) || STRATA_LAYERS[0];
}

/**
 * Compute pixel heights for the 5 strata given an observer core-drill id.
 * Guarantees every stratum stays >= minBandPx and total equals totalHeight.
 */
export function computeStrataHeights(drillId, totalHeight = 520, minBandPx = 46) {
  const drill = getDrillById(drillId);
  const safeTotal = Math.max(totalHeight, minBandPx * LAYER_ORDER.length);
  const floor = Math.min(minBandPx, safeTotal / LAYER_ORDER.length);
  const remaining = safeTotal - floor * LAYER_ORDER.length;

  const weightSum = LAYER_ORDER.reduce((acc, id) => acc + Math.max(0, Number(drill.weights[id]) || 0), 0) || 1;
  const heights = {};
  let running = 0;

  LAYER_ORDER.forEach((id, index) => {
    if (index === LAYER_ORDER.length - 1) {
      heights[id] = Number((safeTotal - running).toFixed(2));
    } else {
      const share = (Math.max(0, Number(drill.weights[id]) || 0) / weightSum) * remaining;
      const h = Number((floor + share).toFixed(2));
      heights[id] = h;
      running += h;
    }
  });

  return heights;
}

/**
 * Critically-damped spring integrator for smooth stratum height transitions.
 * When reducedMotion is true, snaps immediately to target heights.
 */
export function stepStrataSprings(current, target, velocity, dt = 1 / 60, { reducedMotion = false } = {}) {
  const nextCurrent = {};
  const nextVelocity = {};
  let settled = true;

  const clampedDt = clamp(dt, 0.001, 0.05);
  const stiffness = 170;
  const damping = 24;

  for (const id of LAYER_ORDER) {
    const tgt = Number(target[id]) || 0;
    const cur = Number(current[id] ?? tgt);
    const vel = Number(velocity[id] || 0);

    if (reducedMotion) {
      nextCurrent[id] = tgt;
      nextVelocity[id] = 0;
      continue;
    }

    const disp = cur - tgt;
    const accel = -stiffness * disp - damping * vel;
    const nv = vel + accel * clampedDt;
    const nc = cur + nv * clampedDt;

    if (Math.abs(nc - tgt) < 0.25 && Math.abs(nv) < 0.25) {
      nextCurrent[id] = tgt;
      nextVelocity[id] = 0;
    } else {
      nextCurrent[id] = nc;
      nextVelocity[id] = nv;
      settled = false;
    }
  }

  return { current: nextCurrent, velocity: nextVelocity, settled };
}

/**
 * Evaluate epistemic independence across active observer shells.
 * Enforces first-principles rule: combining L4 shells (Viral Feed + Synthetic AI)
 * NEVER produces triangulation — it collapses to 1 shallow echo root.
 * Only 2+ distinct non-L4 vantage shells (e.g. Agency L3 + Field L1) triangulate.
 */
export function evaluateIndependence(activeShells = []) {
  const unique = [...new Set(activeShells.map((s) => String(s || "").toLowerCase()).filter(Boolean))];
  const l4Shells = unique.filter((s) => s === "feed" || s === "ai");
  const groundedShells = unique.filter((s) => s === "agency" || s === "local" || s === "resident");

  if (groundedShells.length === 0) {
    return {
      independentRoots: l4Shells.length ? 1 : 0,
      echoClones: l4Shells.length ? 10 : 0,
      isEchoLoop: l4Shells.length > 0,
      canTriangulate: false,
      statusCode: "echo-loop",
      verdict: l4Shells.length
        ? "1 shallow root · 10 illustrative L4 echoes (no bedrock contact)"
        : "No active observer shell"
    };
  }

  // Agency (L3) vs Field/Resident (L1/L0) represent distinct observation strata
  const hasMacro = groundedShells.includes("agency");
  const hasField = groundedShells.includes("local") || groundedShells.includes("resident");
  const canTriangulate = hasMacro && hasField;

  return {
    independentRoots: groundedShells.length,
    echoClones: 0,
    isEchoLoop: false,
    canTriangulate,
    statusCode: canTriangulate ? "triangulated" : "single-umwelt",
    verdict: canTriangulate
      ? `${groundedShells.length} independent shells intersected (L3 ∩ L1) · invariant isolated`
      : `${groundedShells.length} grounded shell${groundedShells.length === 1 ? "" : "s"} · missing cross-layer check`
  };
}

/**
 * Map a normalized vertical depth ratio (0 at surface -> 1 at bedrock) to layer id.
 */
export function depthRatioToLayerId(ratio, heights) {
  const r = clamp(ratio, 0, 1);
  const total = LAYER_ORDER.reduce((acc, id) => acc + Math.max(1, Number(heights?.[id]) || 1), 0);
  const targetPx = r * total;
  let acc = 0;
  for (const id of LAYER_ORDER) {
    acc += Math.max(1, Number(heights?.[id]) || 1);
    if (targetPx <= acc) return id;
  }
  return "L0";
}

/**
 * Transparent observable metrics for the current drill & case.
 * Explicitly avoids bogus universal confidence scores (Synergy Ethos E5).
 */
export function computeStrataReadout(caseId, drillId) {
  const scenario = getCaseById(caseId);
  const drill = getDrillById(drillId);
  const independence = evaluateIndependence(drill.activeShells);
  const l4Percent = Math.round((drill.weights.L4 || 0) * 100);
  const bedrockPercent = Math.round(((drill.weights.L1 || 0) + (drill.weights.L0 || 0)) * 100);

  return {
    caseId: scenario.id,
    drillId: drill.id,
    l4Percent,
    bedrockPercent,
    receiptCount: scenario.receipts.length,
    markerCount: scenario.l0Markers.length,
    independence
  };
}
