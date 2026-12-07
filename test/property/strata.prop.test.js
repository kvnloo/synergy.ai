/**
 * @feature F-epistemic-strata
 * Property-based tests for Synergy Epistemic Strata invariants.
 */

import test from "node:test";
import assert from "node:assert/strict";
import fc from "fast-check";

import { OBSERVER_DRILLS } from "../../strata-data.js";
import {
  LAYER_ORDER,
  computeStrataHeights,
  evaluateIndependence,
  depthRatioToLayerId
} from "../../strata-core.js";

const drillIdArb = fc.constantFrom(...OBSERVER_DRILLS.map((d) => d.id));

test("computeStrataHeights always preserves total height and minimum band floor", () => {
  fc.assert(
    fc.property(
      drillIdArb,
      fc.integer({ min: 320, max: 1400 }),
      fc.integer({ min: 36, max: 72 }),
      (drillId, totalHeight, minBand) => {
        const heights = computeStrataHeights(drillId, totalHeight, minBand);
        const sum = LAYER_ORDER.reduce((acc, id) => acc + heights[id], 0);
        const expectedTotal = Math.max(totalHeight, minBand * LAYER_ORDER.length);
        assert.ok(Math.abs(sum - expectedTotal) <= 0.1);
        for (const id of LAYER_ORDER) {
          assert.ok(heights[id] >= minBand - 0.05);
        }
      }
    ),
    { numRuns: 100 }
  );
});

test("L4-only shell subsets can NEVER triangulate", () => {
  fc.assert(
    fc.property(
      fc.array(fc.constantFrom("feed", "ai"), { minLength: 0, maxLength: 6 }),
      (shells) => {
        const result = evaluateIndependence(shells);
        assert.equal(result.canTriangulate, false);
        assert.ok(result.independentRoots <= 1);
      }
    ),
    { numRuns: 80 }
  );
});

test("combining Agency (L3) with Field or Resident (L1/L0) always triangulates cleanly", () => {
  fc.assert(
    fc.property(
      fc.constantFrom("local", "resident"),
      fc.array(fc.constantFrom("feed", "ai", "agency", "local", "resident"), { maxLength: 5 }),
      (fieldShell, extras) => {
        const result = evaluateIndependence(["agency", fieldShell, ...extras]);
        assert.equal(result.canTriangulate, true);
        assert.equal(result.isEchoLoop, false);
        assert.ok(result.independentRoots >= 2);
      }
    ),
    { numRuns: 80 }
  );
});

test("depthRatioToLayerId always maps arbitrary numbers to a valid layer", () => {
  const heights = computeStrataHeights("feed", 520, 56);
  fc.assert(
    fc.property(fc.double({ min: -2, max: 3, noNaN: false }), (ratio) => {
      const layerId = depthRatioToLayerId(ratio, heights);
      assert.ok(LAYER_ORDER.includes(layerId));
    }),
    { numRuns: 100 }
  );
});
