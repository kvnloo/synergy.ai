/**
 * @feature F-epistemic-strata
 * Unit tests for Synergy Stratigraphic Reality Bench data & pure engine.
 */

import test from "node:test";
import assert from "node:assert/strict";

import { articles } from "../../content.js";
import { STRATA_LAYERS, OBSERVER_DRILLS, STRATA_CASES } from "../../strata-data.js";
import {
  LAYER_ORDER,
  computeStrataHeights,
  stepStrataSprings,
  evaluateIndependence,
  depthRatioToLayerId,
  computeStrataReadout
} from "../../strata-core.js";

test("STRATA_LAYERS covers L4 down to monochrome L0 with non-empty compression costs", () => {
  assert.deepEqual(
    STRATA_LAYERS.map((l) => l.id),
    LAYER_ORDER
  );
  for (const layer of STRATA_LAYERS) {
    assert.ok(layer.name.length > 4);
    assert.ok(layer.compressionCost.length > 12);
  }
  assert.equal(STRATA_LAYERS[4].tone, "monochrome");
});

test("STRATA_CASES link to valid Synergy briefings, HTTPS receipts, and clean L0 physical ontology", () => {
  const validArticleIds = new Set(articles.map((a) => a.id));
  assert.equal(STRATA_CASES.length, 4);

  for (const scenario of STRATA_CASES) {
    assert.ok(validArticleIds.has(scenario.articleId), `missing article ${scenario.articleId}`);
    assert.ok(scenario.whatHolds.length > 20);
    assert.ok(scenario.whereTheyPullApart.length > 20);
    assert.ok(scenario.stillOpen.length > 20);
    assert.ok(scenario.lever.length > 20);
    assert.ok(scenario.l4IllustrativeNodes.length >= 10);
    assert.ok(scenario.receipts.length >= 2);
    for (const r of scenario.receipts) {
      assert.match(r.url, /^https:\/\//);
    }
    // Ontology hygiene: fake social pages belong at L4, never L0 physical ground
    for (const marker of scenario.l0Markers) {
      assert.doesNotMatch(marker, /fake un facebook/i);
    }
  }
});

test("evaluateIndependence rejects circular L4 echo loops and validates L3 ∩ L1 triangulation", () => {
  const feedAndAi = evaluateIndependence(["feed", "ai"]);
  assert.equal(feedAndAi.canTriangulate, false);
  assert.equal(feedAndAi.isEchoLoop, true);
  assert.equal(feedAndAi.independentRoots, 1);
  assert.equal(feedAndAi.echoClones, 10);

  const singleAgency = evaluateIndependence(["agency"]);
  assert.equal(singleAgency.canTriangulate, false);
  assert.equal(singleAgency.isEchoLoop, false);
  assert.equal(singleAgency.independentRoots, 1);

  const triangulated = evaluateIndependence(["agency", "local", "resident"]);
  assert.equal(triangulated.canTriangulate, true);
  assert.equal(triangulated.isEchoLoop, false);
  assert.equal(triangulated.independentRoots, 3);
  assert.equal(triangulated.statusCode, "triangulated");
});

test("computeStrataHeights allocates Feed L4 largest and expands L1+L0 on Triangulate", () => {
  const feedH = computeStrataHeights("feed", 540, 60);
  const triH = computeStrataHeights("triangulate", 540, 60);

  assert.ok(feedH.L4 > triH.L4);
  assert.ok(triH.L0 > feedH.L0);
  assert.ok(triH.L1 > feedH.L1);

  const sumFeed = LAYER_ORDER.reduce((acc, id) => acc + feedH[id], 0);
  const sumTri = LAYER_ORDER.reduce((acc, id) => acc + triH[id], 0);
  assert.ok(Math.abs(sumFeed - 540) < 0.05);
  assert.ok(Math.abs(sumTri - 540) < 0.05);
});

test("stepStrataSprings snaps immediately on reducedMotion and converges smoothly otherwise", () => {
  const start = computeStrataHeights("feed", 540, 60);
  const target = computeStrataHeights("triangulate", 540, 60);
  const zeros = { L4: 0, L3: 0, L2: 0, L1: 0, L0: 0 };

  const snapped = stepStrataSprings(start, target, zeros, 1 / 60, { reducedMotion: true });
  assert.equal(snapped.settled, true);
  assert.deepEqual(snapped.current, target);

  let cur = start;
  let vel = zeros;
  let settled = false;
  for (let i = 0; i < 240; i += 1) {
    const res = stepStrataSprings(cur, target, vel, 1 / 60, { reducedMotion: false });
    cur = res.current;
    vel = res.velocity;
    if (res.settled) {
      settled = true;
      break;
    }
  }
  assert.equal(settled, true);
  for (const id of LAYER_ORDER) {
    assert.ok(Math.abs(cur[id] - target[id]) < 0.5);
  }
});

test("depthRatioToLayerId and computeStrataReadout return deterministic outputs", () => {
  const heights = computeStrataHeights("triangulate", 500, 60);
  assert.equal(depthRatioToLayerId(0, heights), "L4");
  assert.equal(depthRatioToLayerId(1, heights), "L0");

  const readout = computeStrataReadout("sudan-corridor", "triangulate");
  assert.equal(readout.independence.canTriangulate, true);
  assert.ok(readout.bedrockPercent > readout.l4Percent);
  assert.ok(OBSERVER_DRILLS.some((d) => d.id === readout.drillId));
});
