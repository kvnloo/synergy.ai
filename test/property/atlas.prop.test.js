/** @feature F-systems-atlas — see TRACEABILITY.json */
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fc from "fast-check";
import { ATLAS_DOMAINS, ATLAS_NODES } from "../../atlas-data.js";
import {
  LAYOUT_MODES,
  computeLayout,
  interpolatePositions,
  nodeAtPolarity,
  mixHex,
  computeCameraFit,
  clampCamera
} from "../../atlas-core.js";

describe("Living Systems Atlas property invariants", () => {
  it("polarity morph always returns valid bounded state and reciprocal titles", () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 0, max: ATLAS_NODES.length - 1 }),
        fc.double({ min: -1, max: 2, noNaN: true }),
        (idx, rawPolarity) => {
          const node = ATLAS_NODES[idx];
          const state = nodeAtPolarity(node, rawPolarity);
          assert.ok(state.polarity >= 0 && state.polarity <= 1);
          assert.ok(state.title.length > 0);
          assert.ok(state.mirrorTitle.length > 0);
          assert.notEqual(state.title, state.mirrorTitle);
        }
      ),
      { numRuns: 150 }
    );
  });

  it("layout interpolation stays finite and bounded between source and target", () => {
    const layouts = Object.fromEntries(
      LAYOUT_MODES.map((m) => [m, computeLayout(m, ATLAS_NODES, ATLAS_DOMAINS)])
    );
    fc.assert(
      fc.property(
        fc.constantFrom(...LAYOUT_MODES),
        fc.constantFrom(...LAYOUT_MODES),
        fc.double({ min: 0, max: 1, noNaN: true }),
        (modeA, modeB, t) => {
          const out = interpolatePositions(layouts[modeA], layouts[modeB], t);
          assert.equal(out.size, ATLAS_NODES.length);
          for (const node of ATLAS_NODES) {
            const p = out.get(node.id);
            const a = layouts[modeA].get(node.id);
            const b = layouts[modeB].get(node.id);
            assert.ok(Number.isFinite(p.x) && Number.isFinite(p.y));
            assert.ok(p.x >= Math.min(a.x, b.x) - 0.01 && p.x <= Math.max(a.x, b.x) + 0.01);
            assert.ok(p.y >= Math.min(a.y, b.y) - 0.01 && p.y <= Math.max(a.y, b.y) + 0.01);
          }
        }
      ),
      { numRuns: 100 }
    );
  });

  it("camera fit & clamp always return finite scale within bounds for any viewport", () => {
    const pos = computeLayout("chrysalis", ATLAS_NODES, ATLAS_DOMAINS);
    fc.assert(
      fc.property(
        fc.integer({ min: 200, max: 3200 }),
        fc.integer({ min: 200, max: 2000 }),
        (w, h) => {
          const fit = computeCameraFit(pos, w, h);
          const clamped = clampCamera(fit);
          assert.ok(Number.isFinite(clamped.x) && Number.isFinite(clamped.y));
          assert.ok(clamped.scale >= 0.4 && clamped.scale <= 2.6);
        }
      ),
      { numRuns: 120 }
    );
  });

  it("mixHex always returns a valid 6-digit hex color", () => {
    fc.assert(
      fc.property(fc.double({ min: -1, max: 2, noNaN: true }), (t) => {
        const out = mixHex("#e5522d", "#57c492", t);
        assert.match(out, /^#[0-9a-f]{6}$/);
      }),
      { numRuns: 100 }
    );
  });
});
