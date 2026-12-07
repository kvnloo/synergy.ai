/** @feature F-systems-atlas — see TRACEABILITY.json */
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { ATLAS_DOMAINS, ATLAS_NODES, ATLAS_EDGES, ATLAS_THREADS } from "../../atlas-data.js";
import {
  LAYOUT_MODES,
  clamp,
  lerp,
  easeInOutCubic,
  mixHex,
  hexToRgba,
  computeWingContours,
  chrysalisLayout,
  radialLayout,
  flowLayout,
  computeLayout,
  interpolatePositions,
  nodeAtPolarity,
  buildCausalNeighborhood,
  filterAtlasNodes,
  hitTestNode,
  computeCameraFit,
  clampCamera,
  validateAtlasGraph
} from "../../atlas-core.js";
import { articles } from "../../content.js";

describe("Living Systems Atlas data & graph invariants", () => {
  it("validates graph integrity and links every Synergy article", () => {
    const result = validateAtlasGraph({
      domains: ATLAS_DOMAINS,
      nodes: ATLAS_NODES,
      edges: ATLAS_EDGES,
      threads: ATLAS_THREADS,
      articles
    });
    assert.equal(result.ok, true, result.errors.join("; "));
    assert.equal(result.counts.domains, 6);
    assert.equal(result.counts.nodes, 36);
    assert.ok(result.counts.edges >= 40);
    assert.equal(result.counts.threads, 4);
    assert.equal(result.counts.linkedArticles, articles.length);
  });

  it("balances exactly 6 patterns per domain across all 6 living wings", () => {
    const counts = new Map();
    for (const node of ATLAS_NODES) {
      counts.set(node.domain, (counts.get(node.domain) || 0) + 1);
    }
    for (const dom of ATLAS_DOMAINS) {
      assert.equal(counts.get(dom.id), 6, `domain ${dom.id} should have 6 nodes`);
    }
  });

  it("includes cross-domain causal filaments connecting distinct wings", () => {
    const domainOf = new Map(ATLAS_NODES.map((n) => [n.id, n.domain]));
    const crossDomain = ATLAS_EDGES.filter((e) => domainOf.get(e.from) !== domainOf.get(e.to));
    assert.ok(crossDomain.length >= 20, `expected >=20 cross-domain edges, got ${crossDomain.length}`);
  });
});

describe("Living Systems Atlas pure geometry & layout core", () => {
  it("computes deterministic finite positions for all three layout modes", () => {
    for (const mode of LAYOUT_MODES) {
      const posA = computeLayout(mode, ATLAS_NODES, ATLAS_DOMAINS, { width: 960, height: 640 });
      const posB = computeLayout(mode, ATLAS_NODES, ATLAS_DOMAINS, { width: 960, height: 640 });
      assert.equal(posA.size, ATLAS_NODES.length);
      for (const node of ATLAS_NODES) {
        const a = posA.get(node.id);
        const b = posB.get(node.id);
        assert.ok(Number.isFinite(a.x) && Number.isFinite(a.y), `${mode}:${node.id}`);
        assert.deepEqual(a, b, `${mode} should be deterministic`);
      }
    }
  });

  it("places left-wing domains on x<0 and right-wing domains on x>0 in chrysalis layout", () => {
    const pos = chrysalisLayout(ATLAS_NODES, ATLAS_DOMAINS);
    const wingOf = new Map(ATLAS_DOMAINS.map((d) => [d.id, d.wing]));
    for (const node of ATLAS_NODES) {
      const p = pos.get(node.id);
      if (wingOf.get(node.domain) === "left") assert.ok(p.x < 0, `${node.id} left wing x=${p.x}`);
      else assert.ok(p.x > 0, `${node.id} right wing x=${p.x}`);
    }
  });

  it("orders root drivers left of outer symptoms in flow layout", () => {
    const pos = flowLayout(ATLAS_NODES, ATLAS_DOMAINS);
    const roots = ATLAS_NODES.filter((n) => n.depth < 0.25).map((n) => pos.get(n.id).x);
    const outer = ATLAS_NODES.filter((n) => n.depth > 0.85).map((n) => pos.get(n.id).x);
    const avgRoot = roots.reduce((s, v) => s + v, 0) / roots.length;
    const avgOuter = outer.reduce((s, v) => s + v, 0) / outer.length;
    assert.ok(avgRoot < avgOuter - 300, `roots (${avgRoot}) should sit far left of symptoms (${avgOuter})`);
  });

  it("interpolates positions cleanly at endpoints and midpoint", () => {
    const a = chrysalisLayout(ATLAS_NODES, ATLAS_DOMAINS);
    const b = radialLayout(ATLAS_NODES, ATLAS_DOMAINS);
    const start = interpolatePositions(a, b, 0);
    const end = interpolatePositions(a, b, 1);
    const mid = interpolatePositions(a, b, 0.5);
    const id = ATLAS_NODES[0].id;
    assert.equal(start.get(id).x, a.get(id).x);
    assert.equal(end.get(id).x, b.get(id).x);
    assert.ok(Math.abs(mid.get(id).x - lerp(a.get(id).x, b.get(id).x, 0.5)) < 0.01);
  });

  it("produces symmetric wing contours for left and right butterfly wings", () => {
    const c = computeWingContours(400, 280);
    assert.equal(c.left.outline.length, c.right.outline.length);
    assert.ok(c.left.outline.every((pt) => pt.x < 0));
    assert.ok(c.right.outline.every((pt) => pt.x > 0));
    assert.equal(c.left.outline[0].x, -c.right.outline[0].x);
    assert.equal(c.left.outline[0].y, c.right.outline[0].y);
  });

  it("switches node polarity titles, depth labels, and mirror counterparts cleanly", () => {
    const node = ATLAS_NODES.find((n) => n.id === "perverse-incentives");
    const frac = nodeAtPolarity(node, 0);
    const bridge = nodeAtPolarity(node, 0.5);
    const syn = nodeAtPolarity(node, 1);
    assert.equal(frac.side, "fracture");
    assert.equal(frac.title, "Perverse Incentives");
    assert.equal(frac.mirrorTitle, "Aligned Public Incentives");
    assert.equal(frac.depthBand, "Root cause");
    assert.equal(bridge.phaseLabel, "Chrysalis");
    assert.equal(syn.side, "synergy");
    assert.equal(syn.title, "Aligned Public Incentives");
    assert.equal(syn.mirrorTitle, "Perverse Incentives");
    assert.equal(syn.depthBand, "Core lever");
  });

  it("computes causal neighborhoods, filtering, hit-testing, and camera fit accurately", () => {
    const hood = buildCausalNeighborhood("contested-corridors", ATLAS_EDGES);
    assert.ok(hood.upstream.length >= 2);
    assert.ok(hood.downstream.length >= 2);
    assert.equal(hood.degree, hood.upstream.length + hood.downstream.length);

    const eco = filterAtlasNodes(ATLAS_NODES, { domain: "ecology" });
    assert.equal(eco.size, 6);
    const briefs = filterAtlasNodes(ATLAS_NODES, { briefOnly: true });
    assert.ok(briefs.size >= 30 && briefs.size < 36);
    const q = filterAtlasNodes(ATLAS_NODES, { query: "circadian" });
    assert.ok(q.has("sleep-recovery-erosion"));

    const pos = chrysalisLayout(ATLAS_NODES, ATLAS_DOMAINS);
    const target = pos.get("perverse-incentives");
    assert.equal(hitTestNode(target.x + 3, target.y - 2, pos, { scale: 1 }), "perverse-incentives");
    assert.equal(hitTestNode(9999, 9999, pos, { scale: 1 }), null);

    const fit = computeCameraFit(pos, 1000, 620);
    assert.ok(fit.scale >= 0.42 && fit.scale <= 1.55);
    const clamped = clampCamera({ x: 9999, y: -9999, scale: 99 });
    assert.equal(clamped.x, 620);
    assert.equal(clamped.y, -620);
    assert.equal(clamped.scale, 2.6);
  });

  it("mixes colors and easing curves cleanly", () => {
    assert.equal(mixHex("#000000", "#ffffff", 0), "#000000");
    assert.equal(mixHex("#000000", "#ffffff", 1), "#ffffff");
    assert.equal(mixHex("#000000", "#ffffff", 0.5), "#808080");
    assert.equal(hexToRgba("#e5522d", 0.5), "rgba(229, 82, 45, 0.500)");
    assert.equal(clamp(Number.NaN, 0, 1), 0);
    assert.equal(easeInOutCubic(0), 0);
    assert.equal(easeInOutCubic(0.5), 0.5);
    assert.equal(easeInOutCubic(1), 1);
  });
});
