/**
 * Synergy Living Systems Atlas — dual-polarity catalog of interconnected
 * systemic patterns bridging Fracture (Metacrisis) ↔ Synergy (A More Livable World),
 * wired directly into Synergy's primary-source evidence briefings.
 *
 * Pure ES module · zero external dependencies · CSP-safe.
 */

export const ATLAS_DOMAINS = [
  {
    id: "ecology",
    name: "Ecology",
    wing: "left",
    slot: 0,
    angleStart: -158,
    angleEnd: -102,
    fractureColor: "#d9823b",
    synergyColor: "#57c492",
    paperFracture: "#b85d19",
    paperSynergy: "#227a54",
    axisNote: "Living earth systems, climate stability, heat, water, and ecological limits."
  },
  {
    id: "power",
    name: "Power",
    wing: "left",
    slot: 1,
    angleStart: 150,
    angleEnd: 202,
    fractureColor: "#e5522d",
    synergyColor: "#4ea8de",
    paperFracture: "#c13f20",
    paperSynergy: "#1e6593",
    axisNote: "Incentives, authority, access corridors, law, and who bears the cost of decisions."
  },
  {
    id: "perception",
    name: "Perception",
    wing: "left",
    slot: 2,
    angleStart: 100,
    angleEnd: 148,
    fractureColor: "#e0a443",
    synergyColor: "#89c9b8",
    paperFracture: "#a66d14",
    paperSynergy: "#2a7d6a",
    axisNote: "Safety, nervous systems, sleep, craving load, health continuity, and felt connection."
  },
  {
    id: "technology",
    name: "Technology",
    wing: "right",
    slot: 0,
    angleStart: -78,
    angleEnd: -22,
    fractureColor: "#e86f51",
    synergyColor: "#63b3ed",
    paperFracture: "#bf472a",
    paperSynergy: "#1d5f8f",
    axisNote: "AI review, data protection, medical access, resilient local tools, and human agency."
  },
  {
    id: "culture",
    name: "Culture",
    wing: "right",
    slot: 1,
    angleStart: -20,
    angleEnd: 30,
    fractureColor: "#d99b38",
    synergyColor: "#a8d870",
    paperFracture: "#9e6612",
    paperSynergy: "#3c7c28",
    axisNote: "Trust, norms, mutual aid, dignity, work rhythms, and what institutions reward."
  },
  {
    id: "knowing",
    name: "Knowing",
    wing: "right",
    slot: 2,
    angleStart: 32,
    angleEnd: 80,
    fractureColor: "#d67a5c",
    synergyColor: "#8ecae6",
    paperFracture: "#a34729",
    paperSynergy: "#236987",
    axisNote: "Measurement methods, attention sovereignty, independent sources, and memory that sticks."
  }
];

/**
 * 36 dual-polarity nodes (6 per domain) arranged along Cause (0.15) → Symptom (0.92).
 * Every Synergy article in content.js links to at least one living pattern here.
 */
export const ATLAS_NODES = [
  // ── ECOLOGY (Upper-Left Wing) ─────────────────────────────────────────────
  {
    id: "human-overshoot",
    domain: "ecology",
    depth: 0.18,
    lane: 0.25,
    articles: ["heat-health"],
    fracture: {
      title: "Extractive Overshoot",
      signal: "Root driver",
      summary: "Civilizations pull energy, soil, and carbon sinks faster than living systems regenerate, treating planetary limits as an accounting footnote."
    },
    synergy: {
      title: "Living Within Limits",
      lever: "Bind budgets and infrastructure to real ecological regeneration budgets.",
      summary: "Design cities, food systems, and energy grids around renewal rates so prosperity compounds the living base instead of liquidating it."
    }
  },
  {
    id: "climate-destabilization",
    domain: "ecology",
    depth: 0.44,
    lane: 0.56,
    articles: ["heat-health"],
    fracture: {
      title: "Climate Destabilization",
      signal: "System cascade",
      summary: "Trapped atmospheric heat turns once-rare extremes into recurring heatwaves, crop shocks, and grid failures across every world region."
    },
    synergy: {
      title: "Stable Climate Stewardship",
      lever: "Pair rapid emissions cuts with local adaptation triggers before peaks hit.",
      summary: "Stabilize atmospheric energy while building heat-ready housing, shade canopies, and resilient power before extreme seasons arrive."
    }
  },
  {
    id: "urban-heat-islands",
    domain: "ecology",
    depth: 0.66,
    lane: 0.34,
    articles: ["heat-health", "sleep-infrastructure"],
    fracture: {
      title: "Uneven Heat Exposure",
      signal: "Lived gradient",
      summary: "Treeless blocks, tin roofs, and hot nights concentrate lethal heat on outdoor workers, isolated older adults, and low-power clinics."
    },
    synergy: {
      title: "Heat-Equity Care",
      lever: "Map neighborhood thermal load + power uptime + isolated residents together.",
      summary: "Treat shade, night cooling, worker rest rules, and clinic backup power as life-saving public infrastructure measured by deaths prevented."
    }
  },
  {
    id: "water-soil-depletion",
    domain: "ecology",
    depth: 0.76,
    lane: 0.76,
    articles: [],
    fracture: {
      title: "Water & Soil Exhaustion",
      signal: "Feedback loss",
      summary: "Overdrawn aquifers, runoff, and stripped topsoil erode the natural buffers that cool cities, filter drinking water, and hold harvests steady."
    },
    synergy: {
      title: "Reciprocal Watersheds",
      lever: "Restore permeable watersheds, riparian shade, and living soil carbon.",
      summary: "Rebuild watershed and soil cycles so land stores rain, cools surrounding air, and sustains local food security through dry years."
    }
  },
  {
    id: "biodiversity-fraying",
    domain: "ecology",
    depth: 0.85,
    lane: 0.16,
    articles: [],
    fracture: {
      title: "Fraying Web of Life",
      signal: "Outer symptom",
      summary: "As habitats fragment and pollinators, fungi, and wetlands disappear, ecological webs lose the redundancy that keeps living systems resilient."
    },
    synergy: {
      title: "Abundant Living Corridors",
      lever: "Protect contiguous wild corridors alongside working local landscapes.",
      summary: "Reconnect habitats from city canopies to wild watersheds so species interdependence restores stability, pollination, and renewal."
    }
  },
  {
    id: "cascading-tipping-points",
    domain: "ecology",
    depth: 0.91,
    lane: 0.50,
    articles: ["heat-health"],
    fracture: {
      title: "Non-Linear Tipping Points",
      signal: "Threshold risk",
      summary: "Ice sheets, forests, and human heat tolerance absorb stress quietly until a small extra push triggers abrupt, irreversible failure."
    },
    synergy: {
      title: "Buffered Living Reserves",
      lever: "Build surge capacity and early thresholds before irreversible lines cross.",
      summary: "Manage critical ecological and public-health systems with generous safety margins rather than running them at the razor edge."
    }
  },

  // ── POWER (Mid-Left Wing) ─────────────────────────────────────────────────
  {
    id: "perverse-incentives",
    domain: "power",
    depth: 0.16,
    lane: 0.48,
    articles: ["sudan-access", "heat-health", "glp1-willpower", "sleep-infrastructure"],
    fracture: {
      title: "Perverse Incentives",
      signal: "Root driver",
      summary: "When rules reward tonnage shipped, alerts issued, clicks captured, or hours worked instead of human outcomes, rational actors optimize harm."
    },
    synergy: {
      title: "Aligned Public Incentives",
      lever: "Pay for measurable human outcomes, continuity, and cheap correction.",
      summary: "Redesign funding, accountability, and public scorecards so cooperation, protection, and durable health become cheaper than obstruction."
    }
  },
  {
    id: "fragmented-authority",
    domain: "power",
    depth: 0.35,
    lane: 0.24,
    articles: ["sudan-access", "rules-of-war"],
    fracture: {
      title: "Fragmented Authority & Rivalry",
      signal: "Structural fault",
      summary: "When armed or political factions split control over territory, permits, fuel, and roads become bargaining chips held over civilians."
    },
    synergy: {
      title: "Distributed Accountable Power",
      lever: "Map real decision authority and shift funding directly to trusted local operators.",
      summary: "Pair neutral humanitarian mediation with direct decision power and predictable financing for local institutions communities actually trust."
    }
  },
  {
    id: "contested-corridors",
    domain: "power",
    depth: 0.56,
    lane: 0.58,
    articles: ["sudan-access", "hospital-network"],
    fracture: {
      title: "Contested Aid Corridors",
      signal: "Operational choke",
      summary: "Supplies can sit in warehouses while checkpoints, insecurity, and broken permits starve the last mile. Access is a political chain."
    },
    synergy: {
      title: "Local-Led Access Chains",
      lever: "Fund the exact broken link and track last-mile arrival, not port tonnage.",
      summary: "Keep aid moving by protecting neutral routes, funding local mutual-aid networks directly, and publishing obstruction beside disbursements."
    }
  },
  {
    id: "externalized-harm",
    domain: "power",
    depth: 0.64,
    lane: 0.84,
    articles: ["heat-health", "sleep-infrastructure"],
    fracture: {
      title: "Externalized Human Costs",
      signal: "Hidden ledger",
      summary: "Heatstroke on shifts, circadian exhaustion, and environmental damage stay off balance sheets while communities absorb the medical toll."
    },
    synergy: {
      title: "Full-Cost Accounting",
      lever: "Publish neighborhood health outcomes and fatigue incidents alongside spend.",
      summary: "Make human and ecological costs visible inside budgets and ordinances so protection is built into operations before harm accumulates."
    }
  },
  {
    id: "weak-enforcement",
    domain: "power",
    depth: 0.78,
    lane: 0.30,
    articles: ["rules-of-war", "hospital-network"],
    fracture: {
      title: "Unenforced Rules of War",
      signal: "Accountability gap",
      summary: "Secrecy, contested facts, and asymmetric power let parties bypass distinction, proportionality, and medical protection without command cost."
    },
    synergy: {
      title: "Binding Civilian Protection",
      lever: "Tie independent harm tracking directly to command review and doctrine.",
      summary: "Turn international humanitarian law from retrospective commentary into binding operational precautions backed by preserved independent evidence."
    }
  },
  {
    id: "invisible-displacement",
    domain: "power",
    depth: 0.89,
    lane: 0.64,
    articles: ["displacement-counts", "sudan-access"],
    fracture: {
      title: "Legal Erasure in Flight",
      signal: "Outer symptom",
      summary: "People forced from home disappear from services when rigid legal categories or unsafe registries cannot recognize them across borders."
    },
    synergy: {
      title: "Portable Human Rights",
      lever: "Minimize collected data, protect offline appeals, and audit exclusions.",
      summary: "Anchor assistance in human need rather than database completeness, giving displaced families safe, portable paths to care and correction."
    }
  },

  // ── PERCEPTION (Lower-Left Wing) ──────────────────────────────────────────
  {
    id: "separation-decontextualization",
    domain: "perception",
    depth: 0.19,
    lane: 0.30,
    articles: ["psychological-first-aid"],
    fracture: {
      title: "Separation & Distance",
      signal: "Root driver",
      summary: "Treating bodies, ecosystems, and distant crises as abstract statistics dulls our capacity to sense interdependence and act with care."
    },
    synergy: {
      title: "Felt Interconnectedness",
      lever: "Bring primary local voices and living system chains into shared view.",
      summary: "Restore direct human context so distant crises read as concrete lives and connected systems rather than disposable headlines."
    }
  },
  {
    id: "chronic-threat-load",
    domain: "perception",
    depth: 0.39,
    lane: 0.62,
    articles: ["psychological-first-aid", "sleep-infrastructure"],
    fracture: {
      title: "Chronic Threat & Alertness",
      signal: "Nervous load",
      summary: "Relentless instability, danger, and economic pressure lock nervous systems into survival defense, narrowing judgment and empathy."
    },
    synergy: {
      title: "Deep Everyday Safety",
      lever: "Prioritize physical safety, predictable information, and calm first contact.",
      summary: "Design communities and crisis responses around practical safety, reliable news, and steady human presence so people can exhale and decide."
    }
  },
  {
    id: "craving-attention-hijack",
    domain: "perception",
    depth: 0.56,
    lane: 0.28,
    articles: ["glp1-willpower"],
    fracture: {
      title: "Hostile Craving & Feed Load",
      signal: "Agency drain",
      summary: "Ultra-processed food environments and algorithmic feeds saturate individual willpower every hour, turning self-control into an unfair fight."
    },
    synergy: {
      title: "Restored Conscious Agency",
      lever: "Combine healthy environment defaults, protocol scaffolds, and equitable care.",
      summary: "Build food, digital, and health environments that lower background craving load so people can direct attention without burning out on restraint."
    }
  },
  {
    id: "sleep-recovery-erosion",
    domain: "perception",
    depth: 0.70,
    lane: 0.72,
    articles: ["sleep-infrastructure", "heat-health"],
    fracture: {
      title: "Stolen Sleep & Recovery Debt",
      signal: "Biological wear",
      summary: "Night rosters, uncooled shelters, and wrong-time light break biological recovery for clinicians, drivers, and civilians right when stakes peak."
    },
    synergy: {
      title: "Protected Circadian Rest",
      lever: "Cap consecutive nights, rotate shifts forward, and cool/darken rest spaces.",
      summary: "Treat sleep opportunity like clean water and power: design humane rosters and cool dark recovery spaces before lecturing individuals."
    }
  },
  {
    id: "health-system-fragility",
    domain: "perception",
    depth: 0.82,
    lane: 0.42,
    articles: ["hospital-network", "heat-health"],
    fracture: {
      title: "Brittle Care Networks",
      signal: "System failure",
      summary: "A standing hospital stops healing the moment fuel, water, referral routes, or staff safety break — turning treatable conditions fatal."
    },
    synergy: {
      title: "Distributed Resilient Care",
      lever: "Fund uptime, local maintenance, backup power, and workforce protection.",
      summary: "Design health systems as distributed networks with reserves, protected routes, and practiced degraded-mode care that keep working under stress."
    }
  },
  {
    id: "trauma-extraction",
    domain: "perception",
    depth: 0.90,
    lane: 0.16,
    articles: ["psychological-first-aid"],
    fracture: {
      title: "Trauma Extraction & Prying",
      signal: "Secondary harm",
      summary: "In the aftermath of violence or disaster, rushed intake paperwork and forced retelling strip dignity and deepen acute distress."
    },
    synergy: {
      title: "Dignity-First Presence",
      lever: "Practice Look, Listen, Link — consent first, never force the story.",
      summary: "Train everyday helpers and responders in Psychological First Aid: practical safety, quiet listening without prying, and chosen next links."
    }
  },

  // ── TECHNOLOGY (Upper-Right Wing) ─────────────────────────────────────────
  {
    id: "reckless-deployment",
    domain: "technology",
    depth: 0.18,
    lane: 0.30,
    articles: ["human-review"],
    fracture: {
      title: "Speed Without Guardrails",
      signal: "Root driver",
      summary: "Shipping opaque automation into high-stakes human contexts optimizes release velocity while hiding failure modes from the people affected."
    },
    synergy: {
      title: "Public-Interest Engineering",
      lever: "Name the user, bind claims to revisions, and keep a manual appeal path.",
      summary: "Build small, inspectable tools governed by human safety limits, clear stop conditions, and verifiable real-world outcomes."
    }
  },
  {
    id: "fluent-illusion",
    domain: "technology",
    depth: 0.38,
    lane: 0.60,
    articles: ["human-review"],
    fracture: {
      title: "Fluent Illusion Without Lineage",
      signal: "Epistemic risk",
      summary: "Language models compress uncertainty and rewrite one report ten ways, producing polished prose that feels authoritative without independent evidence."
    },
    synergy: {
      title: "Provenance-Linked Judgment",
      lever: "Attach exact passages, typed relations, and named human reviewers.",
      summary: "Use AI to accelerate retrieval and comparison while anchoring every published claim to inspectable primary spans and accountable editors."
    }
  },
  {
    id: "surveillance-exclusion",
    domain: "technology",
    depth: 0.58,
    lane: 0.26,
    articles: ["displacement-counts", "human-review"],
    fracture: {
      title: "Extractive Registries",
      signal: "Data hazard",
      summary: "Centralized biometric or cloud databases built for donor reporting can expose vulnerable people to surveillance or lock out the undocumented."
    },
    synergy: {
      title: "Data-Minimalist Protection",
      lever: "Keep credentials and sensitive data local; delete on schedule.",
      summary: "Collect only what serves the person in front of you, keep trust boundaries on-device, and ensure assistance never requires risky surveillance."
    }
  },
  {
    id: "pharmacology-as-patch",
    domain: "technology",
    depth: 0.68,
    lane: 0.72,
    articles: ["glp1-willpower"],
    fracture: {
      title: "Unequal Molecular Patches",
      signal: "Access chasm",
      summary: "Breakthrough GLP-1 therapies lower biological craving load, yet without deliberate access policy they risk reaching under 10% while counterfeits surge."
    },
    synergy: {
      title: "Paired Medicine & Fair Access",
      lever: "Secure quality supply and pair clinical tools with behavioral & food policy.",
      summary: "Integrate effective clinical tools with equitable public access, counterfeit protection, and healthier everyday environments."
    }
  },
  {
    id: "centralized-chokepoints",
    domain: "technology",
    depth: 0.81,
    lane: 0.44,
    articles: ["hospital-network", "sudan-access"],
    fracture: {
      title: "Fragile Single-Point Tools",
      signal: "Connectivity fail",
      summary: "Cloud-only dashboards and brittle supply software vanish precisely when power grids, cell towers, or borders go down."
    },
    synergy: {
      title: "Offline-First Local Resilience",
      lever: "Ship zero-dependency offline shells and local-first companions.",
      summary: "Build public-interest tools that work offline on any phone, preserve user sovereignty, and degrade gracefully under disruption."
    }
  },
  {
    id: "unaccountable-automation",
    domain: "technology",
    depth: 0.90,
    lane: 0.80,
    articles: ["human-review"],
    fracture: {
      title: "Autonomous Hype Cycles",
      signal: "Outer symptom",
      summary: "Unbounded agent loops generate noise, duplicate effort, and unverified patches when no maintainer sets direction or checks receipts."
    },
    synergy: {
      title: "Verified Open Agent Loops",
      lever: "Donate agent-hours to bounded tasks with revision-bound receipts.",
      summary: "Channel human + agent compute through expiring leases, independent verification, and human merge authority — never ranked by spend."
    }
  },

  // ── CULTURE (Mid-Right Wing) ──────────────────────────────────────────────
  {
    id: "short-term-theater",
    domain: "culture",
    depth: 0.17,
    lane: 0.46,
    articles: ["sudan-access", "heat-health", "hospital-network"],
    fracture: {
      title: "Vanity Metrics & Theater",
      signal: "Root driver",
      summary: "Press conferences, ribbon cuttings, and appeal totals look impressive to distant funders while quiet maintenance and last-mile access starve."
    },
    synergy: {
      title: "Honoring Lived Outcomes",
      lever: "Score work by affected people's safety, uptime, and dignity.",
      summary: "Shift institutional pride from visible announcements to unglamorous continuity: working generators, safe staff, and open correction."
    }
  },
  {
    id: "erosion-of-trust",
    domain: "culture",
    depth: 0.37,
    lane: 0.72,
    articles: ["sudan-access", "psychological-first-aid"],
    fracture: {
      title: "Erosion of Civic Trust",
      signal: "Social fracture",
      summary: "Broken promises, opaque institutions, and extractive outsiders wear away the trust that lets neighbors and responders coordinate under stress."
    },
    synergy: {
      title: "Earned Local Legitimacy",
      lever: "Show sources, state honest limits, and back trusted community actors.",
      summary: "Rebuild trust through restraint, transparency, and consistent follow-through — honoring the local elders, clinics, and mutual-aid teams already there."
    }
  },
  {
    id: "heroic-burnout-norms",
    domain: "culture",
    depth: 0.55,
    lane: 0.24,
    articles: ["sleep-infrastructure", "glp1-willpower"],
    fracture: {
      title: "Heroic Burnout & Blame",
      signal: "Cultural trap",
      summary: "Treating sleep loss and metabolic strain as personal character flaws glorifies exhaustion while letting broken rosters and food systems off the hook."
    },
    synergy: {
      title: "Humane Defaults & Rest",
      lever: "Normalize protected off-duty recovery and system-level scaffolds.",
      summary: "Replace willpower shaming and heroic overtime with cultures that guard recovery, make healthy choices easy, and measure team sustainability."
    }
  },
  {
    id: "community-thinning",
    domain: "culture",
    depth: 0.71,
    lane: 0.54,
    articles: ["psychological-first-aid", "heat-health"],
    fracture: {
      title: "Thinning Local Community",
      signal: "Isolation",
      summary: "When neighbors barely know one another, isolated older adults face heatwaves alone and crisis response loses its fastest human safety net."
    },
    synergy: {
      title: "Living Local Community",
      lever: "Build foot-level neighbor networks that check in before crises peak.",
      summary: "Cultivate dense, relationship-rich neighborhoods where practical care, shared meals, and everyday mutual aid catch people early."
    }
  },
  {
    id: "us-vs-them-polarization",
    domain: "culture",
    depth: 0.83,
    lane: 0.80,
    articles: ["rules-of-war", "sudan-access"],
    fracture: {
      title: "Us-vs-Them Polarization",
      signal: "Division",
      summary: "Sharp group boundaries turn neighbors into adversaries and make neutral humanitarian space harder to defend when conflict intensifies."
    },
    synergy: {
      title: "Healing Across Difference",
      lever: "Hold neutral humanitarian principles and multiple lenses side by side.",
      summary: "Practice listening across difference without erasing real harm, defending universal civilian dignity even under severe conflict."
    }
  },
  {
    id: "outrage-consumerism",
    domain: "culture",
    depth: 0.91,
    lane: 0.30,
    articles: ["human-review"],
    fracture: {
      title: "Outrage & Doomscroll Loops",
      signal: "Outer symptom",
      summary: "Infinite crisis feeds convert empathy into exhaustion and cynicism, leaving readers overwhelmed without a single honest next step."
    },
    synergy: {
      title: "Bounded Action That Sticks",
      lever: "One clear briefing, three-minute verification, and an honest stopping point.",
      summary: "End reading in calm competence: absorb one well-sourced issue, retain what matters, and contribute a bounded step worth taking."
    }
  },

  // ── KNOWING (Lower-Right Wing) ────────────────────────────────────────────
  {
    id: "reductionism-metric-blindness",
    domain: "knowing",
    depth: 0.18,
    lane: 0.36,
    articles: ["displacement-counts", "heat-health"],
    fracture: {
      title: "Single-Number Blindness",
      signal: "Root driver",
      summary: "A citywide high temperature or a headline displacement total hides the method, exclusions, and human pockets where harm actually lands."
    },
    synergy: {
      title: "Method-Visible Measurement",
      lever: "Always pair every headline metric with its method, exclusions, and equity cut.",
      summary: "Read numbers beside how they were gathered so policies target real human vulnerability rather than optimizing an incomplete proxy."
    }
  },
  {
    id: "attention-capture",
    domain: "knowing",
    depth: 0.37,
    lane: 0.68,
    articles: ["glp1-willpower"],
    fracture: {
      title: "Attention Capture Markets",
      signal: "Cognitive drag",
      summary: "When platforms monetize every spare second of focus, the remaining conscious attention needed for health, craft, and civic judgment grows scarce."
    },
    synergy: {
      title: "Sovereign Quiet Focus",
      lever: "Design calm, stop-friendly interfaces with zero engagement traps.",
      summary: "Protect human attention as shared civic commons so people can think deeply, compare evidence, and choose deliberate action."
    }
  },
  {
    id: "shared-reality-breakdown",
    domain: "knowing",
    depth: 0.56,
    lane: 0.30,
    articles: ["sudan-access", "human-review"],
    fracture: {
      title: "Shared Reality Breakdown",
      signal: "Epistemic fog",
      summary: "When reporting, agency briefs, and local reality splinter into competing silos, communities lose a common ground to argue or coordinate."
    },
    synergy: {
      title: "Multi-Source Seminar Lenses",
      lever: "Show what holds, where lenses pull apart, and what stays genuinely open.",
      summary: "Hold agency, field, clinical, standard, and research lenses side by side with frozen quotes so disagreement sharpens truth instead of breaking trust."
    }
  },
  {
    id: "hidden-source-dependence",
    domain: "knowing",
    depth: 0.71,
    lane: 0.74,
    articles: ["human-review", "displacement-counts"],
    fracture: {
      title: "Echoed Consensus",
      signal: "Hidden link",
      summary: "Ten articles repeating one upstream memo look like broad agreement while concealing a single unverified origin."
    },
    synergy: {
      title: "Independent Verification",
      lever: "Invite three-minute reader span checks and reward disconfirming sources.",
      summary: "Trace claims back to primary spans, label thin single-source slides honestly, and make correcting an error fast and public."
    }
  },
  {
    id: "siloed-expertise",
    domain: "knowing",
    depth: 0.83,
    lane: 0.44,
    articles: ["heat-health", "hospital-network"],
    fracture: {
      title: "Siloed Agencies & Handoffs",
      signal: "System blindspot",
      summary: "Meteorologists, clinics, labor inspectors, and power utilities sit in separate silos — and people die inside the gap between their handoffs."
    },
    synergy: {
      title: "Cross-Domain Synthesis",
      lever: "Map the whole causal chain across climate, power, labor, and health.",
      summary: "Link disciplines around lived human functions so solutions transfer the real mechanism rather than exporting an incompatible brand."
    }
  },
  {
    id: "passive-consumption",
    domain: "knowing",
    depth: 0.92,
    lane: 0.18,
    articles: ["sleep-infrastructure", "psychological-first-aid"],
    fracture: {
      title: "Passive Reading That Fades",
      signal: "Outer symptom",
      summary: "Skimming complex crises creates the feeling of staying informed, yet core causal mechanisms vanish by tomorrow morning."
    },
    synergy: {
      title: "Active Recall & Contribution",
      lever: "Use spaced recall, causal chain rebuilds, and small verified tasks.",
      summary: "Turn understanding into durable judgment through two-minute recall loops, local synthesis, and open work anyone can inspect or join."
    }
  }
];

/**
 * Cross-domain and intra-domain causal filaments connecting the living system.
 * relation: "drives" | "amplifies" | "constrains" | "bridges"
 */
export const ATLAS_EDGES = [
  // Root nexus across wings (center thorax connections)
  { from: "perverse-incentives", to: "human-overshoot", relation: "drives", why: "Unbounded extraction is profitable when ecological costs stay off the ledger.", synergyWhy: "Full-cost accounting keeps extraction inside planetary replenishment limits." },
  { from: "perverse-incentives", to: "short-term-theater", relation: "drives", why: "Rewarding visible announcements starves quiet operational continuity.", synergyWhy: "Scoring work by lived uptime rewards quiet maintenance over press announcements." },
  { from: "perverse-incentives", to: "attention-capture", relation: "drives", why: "Ad and engagement revenue turn human focus into an extractive commodity.", synergyWhy: "Public-interest funding models protect reader calm instead of harvesting outrage." },
  { from: "perverse-incentives", to: "reckless-deployment", relation: "drives", why: "Race dynamics reward shipping fluent automation faster than proving safety.", synergyWhy: "Independent audit gates reward verified human utility over premature speed." },
  { from: "separation-decontextualization", to: "reductionism-metric-blindness", relation: "bridges", why: "Distance from lived places invites single-number proxies that erase who gets hurt.", synergyWhy: "Staying close to affected communities keeps local qualifiers attached to every number." },
  { from: "separation-decontextualization", to: "externalized-harm", relation: "amplifies", why: "When affected people stay abstract, pushing harm downstream feels painless.", synergyWhy: "Shared civic visibility brings downstream harm back into the decision room." },

  // Ecology cascades
  { from: "human-overshoot", to: "climate-destabilization", relation: "drives", why: "Sustained fossil burn and land clearing trap planetary heat.", synergyWhy: "Clean energy transition and ecosystem restoration pull atmospheric forcing back down." },
  { from: "human-overshoot", to: "water-soil-depletion", relation: "drives", why: "Taking faster than replenishment empties aquifers and strips topsoil.", synergyWhy: "Watershed budgeting and living soils rebuild aquifers and local food resilience." },
  { from: "climate-destabilization", to: "urban-heat-islands", relation: "drives", why: "Hotter baselines turn concrete cities and tin roofs into lethal night ovens.", synergyWhy: "Tree canopy, reflective roofs, and night-cooling corridors cut lethal bedroom heat." },
  { from: "climate-destabilization", to: "cascading-tipping-points", relation: "amplifies", why: "Warming pushes ecological and physiological systems toward non-linear thresholds.", synergyWhy: "Early emissions cuts and ecological buffers preserve safe operating margins." },
  { from: "water-soil-depletion", to: "biodiversity-fraying", relation: "drives", why: "Depleted soil and watersheds unravel the habitats species depend on.", synergyWhy: "Restored water cycles and soil food webs let native habitats recover." },
  { from: "urban-heat-islands", to: "sleep-recovery-erosion", relation: "drives", why: "Hot nights that never drop block deep biological sleep recovery.", synergyWhy: "Cooler nighttime housing and reliable neighborhood power protect overnight recovery." },
  { from: "urban-heat-islands", to: "health-system-fragility", relation: "amplifies", why: "Heat surges and blackouts overload clinics and power-dependent care.", synergyWhy: "Heat-equity outreach and clinic backup power prevent avoidable ER surges." },
  { from: "reductionism-metric-blindness", to: "urban-heat-islands", relation: "amplifies", why: "Citywide thermometer averages hide which blocks and workers actually die.", synergyWhy: "Block-level night-minimum sensors direct cooling and check-ins to exposed homes." },

  // Power & humanitarian conflict cascades
  { from: "fragmented-authority", to: "contested-corridors", relation: "drives", why: "Competing authorities turn permits, checkpoints, and fuel into leverage.", synergyWhy: "Transparent access ledgers and local negotiation keep humanitarian corridors moving." },
  { from: "fragmented-authority", to: "weak-enforcement", relation: "amplifies", why: "Split command and secrecy weaken compliance with humanitarian law.", synergyWhy: "Public documentation and independent monitoring raise the cost of civilian harm." },
  { from: "contested-corridors", to: "health-system-fragility", relation: "drives", why: "Blocked fuel, supplies, and safe transit turn standing hospitals nonfunctional.", synergyWhy: "Protected supply routes and decentralized clinic power keep trauma care operating." },
  { from: "contested-corridors", to: "invisible-displacement", relation: "drives", why: "Violence and blocked assistance force families into cross-border flight.", synergyWhy: "Safe local corridors and direct mutual-aid support reduce forced displacement." },
  { from: "weak-enforcement", to: "chronic-threat-load", relation: "drives", why: "Unchecked attacks on civilian infrastructure lock communities in chronic threat.", synergyWhy: "Enforced humanitarian protections restore basic predictability for families and clinics." },
  { from: "externalized-harm", to: "sleep-recovery-erosion", relation: "drives", why: "Understaffed night rosters externalize fatigue risk onto workers and patients.", synergyWhy: "Protected shift caps and recovery windows cut medical errors and burnout." },
  { from: "short-term-theater", to: "contested-corridors", relation: "amplifies", why: "Celebrating port tonnage hides whether local teams actually reached people.", synergyWhy: "Measuring last-mile delivery routes flexible cash straight to local ERRs and responders." },
  { from: "short-term-theater", to: "health-system-fragility", relation: "amplifies", why: "Funders favor visible new buildings over unglamorous fuel and maintenance.", synergyWhy: "Backing generator diesel, cold chains, and staff pay keeps existing clinics alive." },

  // Perception & health cascades
  { from: "chronic-threat-load", to: "sleep-recovery-erosion", relation: "amplifies", why: "Hypervigilance and insecurity fragment rest even when a bed exists.", synergyWhy: "Community safety nets and calm local support lower nervous-system load." },
  { from: "chronic-threat-load", to: "trauma-extraction", relation: "bridges", why: "Acute distress meets rushed intake systems that pry instead of protecting.", synergyWhy: "Psychological First Aid prioritizes practical safety and dignity over forced retelling." },
  { from: "attention-capture", to: "craving-attention-hijack", relation: "drives", why: "Algorithmic feeds and food cues deplete the same daily executive control.", synergyWhy: "Humane feed defaults and calmer food environments protect daily cognitive margin." },
  { from: "heroic-burnout-norms", to: "craving-attention-hijack", relation: "amplifies", why: "Blaming individual willpower hides hostile environments designed to overwhelm it.", synergyWhy: "Designing supportive defaults replaces moral blame with effective biological scaffolds." },
  { from: "heroic-burnout-norms", to: "sleep-recovery-erosion", relation: "amplifies", why: "Glorifying continuous duty punishes rest and normalizes dangerous fatigue.", synergyWhy: "Treating rest as core infrastructure sustains teams through multi-month crises." },
  { from: "community-thinning", to: "urban-heat-islands", relation: "amplifies", why: "Isolated older adults without neighbor check-ins face extreme heat alone.", synergyWhy: "Block-level neighbor check-in circles reach isolated residents before heatstroke strikes." },
  { from: "community-thinning", to: "trauma-extraction", relation: "amplifies", why: "Where trusted local networks thin out, people face crisis through cold bureaucracy.", synergyWhy: "Dense mutual-aid networks catch neighbors early with familiar human care." },

  // Technology & Knowing cascades
  { from: "reckless-deployment", to: "fluent-illusion", relation: "drives", why: "Shipping raw model prose without provenance turns speed into hallucinated authority.", synergyWhy: "Verbatim span citation and explicit refusal limits keep tools grounded in primary sources." },
  { from: "reckless-deployment", to: "surveillance-exclusion", relation: "drives", why: "Collect-everything registries create safety risks when institutions change hands.", synergyWhy: "Data minimization and local-first tools deliver help without exposing vulnerable people." },
  { from: "fluent-illusion", to: "shared-reality-breakdown", relation: "amplifies", why: "Confident synthetic summaries drown out primary sources and honest disagreement.", synergyWhy: "Side-by-side multi-lens seminars preserve verbatim evidence and typed disagreement." },
  { from: "fluent-illusion", to: "hidden-source-dependence", relation: "drives", why: "Many rewrites of one upstream memo masquerade as independent consensus.", synergyWhy: "Lineage graphs collapse circular echoes back to distinct primary witnesses." },
  { from: "fluent-illusion", to: "unaccountable-automation", relation: "amplifies", why: "Unreviewed model outputs scale mistakes faster than maintainers can audit.", synergyWhy: "Bounded task leases and human merge gates keep automated helpers accountable." },
  { from: "surveillance-exclusion", to: "invisible-displacement", relation: "amplifies", why: "Unsafe or rigid identity registries exclude people who cannot risk registration.", synergyWhy: "Privacy-preserving aid protocols let displaced families receive support safely." },
  { from: "craving-attention-hijack", to: "pharmacology-as-patch", relation: "bridges", why: "Obesogenic environments spark massive demand for GLP-1 molecules without solving equity.", synergyWhy: "Pairing equitable generic access with food-environment reform lifts whole populations." },
  { from: "centralized-chokepoints", to: "health-system-fragility", relation: "amplifies", why: "Cloud-only and single-grid dependencies collapse first during emergencies.", synergyWhy: "Offline-first apps and microgrid clinic backups stay operational when networks fail." },
  { from: "shared-reality-breakdown", to: "erosion-of-trust", relation: "drives", why: "When citizens cannot inspect sources, every institutional statement feels suspect.", synergyWhy: "Open receipts and honest uncertainty earn durable public trust." },
  { from: "erosion-of-trust", to: "us-vs-them-polarization", relation: "drives", why: "Low civic trust pushes people into defensive factions that resist neutral space.", synergyWhy: "Earned local legitimacy protects neutral humanitarian space across divides." },
  { from: "us-vs-them-polarization", to: "fragmented-authority", relation: "amplifies", why: "Hardened group divisions entrench rivalry and block humanitarian compromise.", synergyWhy: "Shared civilian-protection norms create practical room for aid corridors." },
  { from: "attention-capture", to: "outrage-consumerism", relation: "drives", why: "Feeds amplify anger because calm comprehension ends the scroll.", synergyWhy: "Bounded briefings and clear stopping points turn calm comprehension into action." },
  { from: "outrage-consumerism", to: "passive-consumption", relation: "drives", why: "Constant alarm floods memory and crowds out small, durable action.", synergyWhy: "Short recall and 3-minute verification loops turn reading into lasting judgment." },
  { from: "reductionism-metric-blindness", to: "invisible-displacement", relation: "drives", why: "Headline counts obscure definitions, missed people, and double-counting.", synergyWhy: "Method notes explain who is counted, who is missing, and why numbers diverge." },
  { from: "siloed-expertise", to: "cascading-tipping-points", relation: "amplifies", why: "Fragmented disciplines miss cross-system thresholds until they break together.", synergyWhy: "Cross-domain synthesis catches coupled energy, climate, and clinic risks early." },
  { from: "siloed-expertise", to: "health-system-fragility", relation: "amplifies", why: "Clinics, power utilities, and labor rules fail at the unowned handoffs.", synergyWhy: "Joint hospital, grid, and labor planning closes the deadly gaps between sectors." },
  { from: "hidden-source-dependence", to: "shared-reality-breakdown", relation: "amplifies", why: "Circular citations collapse public debate when a single flawed claim spreads.", synergyWhy: "Marking independent roots prevents ten copies of one rumor from posing as proof." }
];

/**
 * Guided experiential journeys — smooth camera tours across connected filaments.
 */
export const ATLAS_THREADS = [
  {
    id: "follow-the-road",
    title: "Follow the road",
    kicker: "Conflict & access chain",
    summary: "Trace how split authority turns roads into leverage, breaks hospital networks, and flips when funding reaches local teams.",
    polarity: 0.15,
    endPolarity: 0.92,
    layout: "chrysalis",
    steps: [
      "perverse-incentives",
      "fragmented-authority",
      "contested-corridors",
      "health-system-fragility",
      "invisible-displacement"
    ]
  },
  {
    id: "heat-to-recovery",
    title: "Heat to recovery",
    kicker: "Climate, housing & sleep",
    summary: "Follow planetary warming down to a hot night room, stolen shift-worker sleep, and neighborhood heat-equity care.",
    polarity: 0.12,
    endPolarity: 0.95,
    layout: "flow",
    steps: [
      "human-overshoot",
      "climate-destabilization",
      "urban-heat-islands",
      "sleep-recovery-erosion",
      "siloed-expertise"
    ]
  },
  {
    id: "attention-commons",
    title: "The attention commons",
    kicker: "Willpower, feeds & AI review",
    summary: "See how craving environments, attention markets, and fluent AI illusions connect — and how provenance + agency restore focus.",
    polarity: 0.18,
    endPolarity: 0.96,
    layout: "radial",
    steps: [
      "perverse-incentives",
      "attention-capture",
      "craving-attention-hijack",
      "fluent-illusion",
      "shared-reality-breakdown"
    ]
  },
  {
    id: "chrysalis-shift",
    title: "Chrysalis shift",
    kicker: "Fracture → Synergy",
    summary: "Move across the six living wings as each systemic trap transforms into a verifiable human-scale lever.",
    polarity: 0,
    endPolarity: 1,
    layout: "chrysalis",
    steps: [
      "short-term-theater",
      "erosion-of-trust",
      "trauma-extraction",
      "unaccountable-automation",
      "passive-consumption"
    ]
  }
];
