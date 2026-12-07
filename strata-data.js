/**
 * Synergy Epistemic Strata — public-safe 5-layer reality projection dataset.
 * Grounded in Synergy's verified `content.js` dossiers and late-2026 primary
 * agency data (UN OCHA, WHO, ICRC, UNHCR, NRC, IEA Electricity 2026, Lancet
 * Countdown 2026, Reuters DNR 2026, NewsGuard + Pangram Labs 2026, Milli et al.
 * PNAS Nexus). Zero private notes or personal data.
 */

export const STRATA_LAYERS = [
  {
    id: "L4",
    depthLabel: "0m",
    name: "Algorithmic Feed Crust",
    shortName: "Feed Crust",
    kicker: "Layer 4 · Late-2026 internet surface",
    summary:
      "54% now encounter news through social or video feeds (Reuters DNR 2026); 3,749 AI content farms and outrage rankers clone one thin memo into apparent consensus while 42% retreat into avoidance.",
    compressionCost:
      "Engagement velocity outranks physical severity; ten synthetic rewrites of one unverified claim feel like ten witnesses.",
    tone: "vermilion"
  },
  {
    id: "L3",
    depthLabel: "-12m",
    name: "Collective Story & Agency Sitrep",
    shortName: "Collective Story",
    kicker: "Layer 3 · Shared narratives & telemetry",
    summary:
      "Institutional briefs and shared stories compress messy regions into macro totals, treaties, and funding lines. One story alone is a partial hallucination; holding independent lenses side by side exposes what agrees and what conflicts.",
    compressionCost:
      "Diplomatic averages smooth over named checkpoints, local detention risk, and street-level power failures.",
    tone: "prussian"
  },
  {
    id: "L2",
    depthLabel: "-35m",
    name: "Language & Spoken Cadence",
    shortName: "Language & Voice",
    kicker: "Layer 2 · Compression into words",
    summary:
      "Living speech carries breath, hesitation, local dialect, and somatic urgency — what oral traditions from Vedic śruti onward treated as primary resonance. Flattening voice into a five-word English headline strips the qualifiers that matter most.",
    compressionCost:
      "Static nouns replace active processes, erasing timing, uncertainty, and who bears the cost.",
    tone: "ochre"
  },
  {
    id: "L1",
    depthLabel: "-70m",
    name: "Perceptual Shell (Umwelt)",
    shortName: "Perceptual Shell",
    kicker: "Layer 1 · Observer sensory boundary",
    summary:
      "Color does not exist out there: trichromatic human cones compress continuous light into three channels; a satellite reads thermal infrared; a triage nurse reads pulse and generator hours. Every observer shell renders one slice vivid and another invisible.",
    compressionCost:
      "No single vantage sees both the neighborhood fuel gauge and the national funding ledger at once.",
    tone: "verdigris"
  },
  {
    id: "L0",
    depthLabel: "-120m",
    name: "Physical Ground (Monochrome)",
    shortName: "Physical Ground",
    kicker: "Layer 0 · Uncolored matter & constraints",
    summary:
      "Before any observer assigns color or headline: wet-bulb heat, diesel tanks, electrical feeders, insulin vials, checkpoints, and human bodies. Colorless and mute until a sensory boundary or measurement instrument interacts with it.",
    compressionCost:
      "Never directly readable without an instrument — only triangulated by intersecting independent witnesses.",
    tone: "monochrome"
  }
];

export const OBSERVER_DRILLS = [
  {
    id: "feed",
    label: "Distant Feed",
    shortLabel: "Feed",
    layer: "L4",
    activeShells: ["feed", "ai"],
    weights: { L4: 0.44, L3: 0.17, L2: 0.14, L1: 0.13, L0: 0.12 },
    visibleBand: "Outrage clips, viral partisan framing, and zero-click AI prose.",
    blindSpot: "Drops slow logistics, fuel hours, overnight heat floors, and non-partisan suffering — L0 bedrock is crushed to a buried sliver.",
    shellNote: "High feed amplitude · 10 illustrative echo clones collapse to 1 shallow root above -12m."
  },
  {
    id: "agency",
    label: "Agency Desk",
    shortLabel: "Agency",
    layer: "L3",
    activeShells: ["agency"],
    weights: { L4: 0.13, L3: 0.34, L2: 0.18, L1: 0.18, L0: 0.17 },
    visibleBand: "UN, WHO, IEA, and Lancet macro totals, legal mandates, and funding gaps.",
    blindSpot: "Diplomatic cadence omits which checkpoint commander rotated today or which neighborhood feeder tripped at 23:00.",
    shellNote: "Single institutional shell · Wide macro sightline, blind to last-mile friction."
  },
  {
    id: "local",
    label: "Local Responder",
    shortLabel: "Field",
    layer: "L1",
    activeShells: ["local", "resident"],
    weights: { L4: 0.10, L3: 0.14, L2: 0.17, L1: 0.31, L0: 0.28 },
    visibleBand: "Exact diesel hours, locked clinic doors, 04:00 ER surges, and spoken witness cadence.",
    blindSpot: "Sees the exact physical failure immediately, while cut off from international funding curves and treaty negotiations.",
    shellNote: "Embodied L1–L0 shell · Direct ground contact without macro corridor view."
  },
  {
    id: "triangulate",
    label: "Triangulate L3 ∩ L1",
    shortLabel: "L3 ∩ L1",
    layer: "L0",
    activeShells: ["agency", "local", "resident"],
    weights: { L4: 0.10, L3: 0.22, L2: 0.16, L1: 0.26, L0: 0.26 },
    visibleBand: "Independent Agency + Field + Affected witness bands held side by side over monochrome L0 ground.",
    blindSpot: "Still bounded by what no witness can verify yet — open questions stay explicitly marked instead of smoothed over.",
    shellNote: "3 independent shells intersected · Circular L4 echoes rejected; invariants separate cleanly from dissent."
  }
];

export const STRATA_CASES = [
  {
    id: "sudan-corridor",
    code: "01",
    shortTitle: "Sudan Corridor",
    tinyTitle: "Sudan",
    domain: "Conflict · Logistics",
    articleId: "sudan-access",
    secondaryArticleId: "hospital-network",
    title: "A halted convoy and a dark clinic on a Darfur corridor",
    attentionGap: "NRC #1 most neglected crisis · >33M in need · <50% funded",
    l4Headline: "Silence in Western feeds — or 12-second partisan smear clips",
    l4Summary:
      "Near-zero reach outside diaspora feeds; clipped outrage videos accuse local volunteers of spying while scam pages harvest transfer fees under spoofed UN logos.",
    l4IllustrativeNodes: [
      "12s outrage clip",
      "Quote-tweet smear",
      "Spoofed UN fee form",
      "Zero-click AI recap",
      "Wire copy rewrite",
      "Telegram forward",
      "Bot amplify #1",
      "Bot amplify #2",
      "Syndicated blog",
      "Circular wiki cite"
    ],
    l4RootVerdict: "Illustrative cascade: 10 reposts collapse to 1 unverified clip (0 bedrock contact)",
    l3Org: "UN OCHA · UNHCR",
    l3Headline: "Access constraints & >33M in need across Sudan",
    l3Quote:
      "“Humanitarian access remains a decisive factor in whether assistance reaches people in need; over 33M require assistance and ~13M are displaced.”",
    l2HeadlineCompressed: "“Aid is blocked in Sudan”",
    l2SpokenCadence:
      "“We heard trucks reached the border, so we walked three hours to the clinic — the walls are intact, there is no power, and the nurse left Tuesday.”",
    l1FieldOrg: "Field clinic & ERR volunteer (L1)",
    l1FieldHeadline: "Port tonnage means nothing when Checkpoint B rotates & diesel hits zero",
    l1FieldQuote:
      "“Our clinic is still standing, but C-sections stopped at 03:00 when fuel ran out. Two ERR kitchen volunteers were detained after a Facebook smear. Send flexible cash and keep coordinates private.”",
    l1AffectedLabel: "Affected resident (L0–L1)",
    l1AffectedHeadline: "Three hours on foot to a standing hospital with locked doors",
    l1AffectedQuote:
      "“Everyone has a WhatsApp link; nobody knows what is real or which road is open before sunset.”",
    l0PhysicalGround:
      "40 km outside a besieged town: a rotated checkpoint commander rejects yesterday's permit stamp; the neighborhood clinic's diesel tank runs dry at 03:00; local Emergency Response Room volunteers keep one community kitchen burning on scarce firewood.",
    l0Markers: [
      "Port warehouse tonnage",
      "Checkpoint B permit stamp",
      "Clinic diesel tank: 0h",
      "ERR mutual-aid kitchen",
      "Locked clinic doors"
    ],
    whatHolds:
      "Movement, permits, generator fuel, and local volunteer protection — not port warehouse tonnage — decide whether civilians survive.",
    whereTheyPullApart:
      "Agency sitreps stay diplomatic and macro; field medics and ERRs track exact checkpoint rotations, detention risks, and diesel hours; Western algorithmic feeds barely surface the crisis at all.",
    stillOpen:
      "Which local authority holds binding clearance on a given road today, and which corridor deals quietly failed without public notice?",
    lever:
      "Route flexible direct funding to local ERRs and Women's Response Rooms, and publish checkpoint obstruction ledgers beside donor disbursement totals.",
    receipts: [
      {
        org: "UN OCHA",
        label: "Sudan humanitarian access sitreps",
        url: "https://www.unocha.org/sudan"
      },
      {
        org: "ICRC",
        label: "Protection of civilians & medical missions",
        url: "https://www.icrc.org/en/where-we-work/africa/sudan"
      },
      {
        org: "MSF",
        label: "Sudan conflict medical response reports",
        url: "https://www.msf.org/sudan"
      }
    ]
  },
  {
    id: "night-heat-grid",
    code: "02",
    shortTitle: "Night Heat & Grid",
    tinyTitle: "Heat",
    domain: "Climate · Energy · Sleep",
    articleId: "heat-health",
    secondaryArticleId: "sleep-infrastructure",
    title: "Four 30°C+ nights collide with peak cooling & AI grid load",
    attentionGap: "Lancet 2026: 573B work hours lost · IEA 2026: cooling 30% peak load",
    l4Headline: "Red weather map panic + green-vs-AI grid culture war",
    l4Summary:
      "Feeds split into glossy summer reels, partisan dunk threads over power grids, and generic 'hydrate indoors' tips useless to dawn roofers and powerless top-floor rooms.",
    l4IllustrativeNodes: [
      "Red-map viral graphic",
      "Partisan grid blame",
      "AI data-center dunk",
      "Stock hydration reel",
      "Airport 41°C banner",
      "Auto-summary thread",
      "Syndicated clickbait",
      "Reply-guy pile-on",
      "Clone weather blog",
      "Zero-click AI blurb"
    ],
    l4RootVerdict: "Illustrative cascade: 10 hot-takes trace to 1 daytime airport thermometer",
    l3Org: "WHO · Lancet Countdown 2026 · IEA",
    l3Headline: "573B work hours lost; cooling overtakes heating at 30% peak load",
    l3Quote:
      "“Vulnerability is shaped by physiology and socio-economic exposure (WHO); 573B potential work hours were lost in 2025 (Lancet 2026); cooling now drives up to 30% of peak electricity load (IEA 2026).”",
    l2HeadlineCompressed: "“City hits 41°C summer high”",
    l2SpokenCadence:
      "“The fan died at 11 p.m., the cooling center locked its doors at 6, the concrete wall stayed hot till sunrise, and my neighbor down the hall hasn't answered.”",
    l1FieldOrg: "Emergency nurse & triage desk (L1)",
    l1FieldHeadline: "ER bays filled at 04:00 because nobody's body cooled for 72 hours",
    l1FieldQuote:
      "“The daytime high missed the real killer: three hot nights plus a tripped feeder at 23:00. Half our acute cases are isolated elders and dawn-shift crews — and our own night nurses cannot recover.”",
    l1AffectedLabel: "Top-floor tenant (L0–L1)",
    l1AffectedHeadline: "Three buses to a cooling center that closes before peak bedroom heat",
    l1AffectedQuote:
      "“Daytime advisories assume a car and working power; nobody measures 31°C inside a dark tin-roof room at 03:00.”",
    l0PhysicalGround:
      "Four consecutive nights never drop below 30°C. Simultaneous residential AC demand and rising data-center baseload trip a neighborhood feeder; tenement blocks go dark for 14 hours while ER admissions spike at 04:00.",
    l0Markers: [
      "Airport thermometer: 41°C",
      "Tripped neighborhood feeder (14h)",
      "Tin-roof bedroom: 31°C at 03:00",
      "04:00 ER acute surge",
      "Peak cooling vs baseload"
    ],
    whatHolds:
      "Heat mortality is jointly produced by physiology, overnight minimums, housing, shift rules, and grid uptime — never the daytime airport thermometer alone.",
    whereTheyPullApart:
      "Social feeds frame heat as aesthetic weather or culture-war blame; official alerts assume AC and transport; ER nurses watch 04:00 organ-failure surges from dark bedrooms.",
    stillOpen:
      "Which block-level elder check-in lists and utility demand-response rules actually cut excess mortality in low-canopy informal housing?",
    lever:
      "Bind heat alerts to named neighbor check-ins, enforceable paid rest breaks, clinic backup-power priority, and peak load-shedding scored by deaths prevented.",
    receipts: [
      {
        org: "WHO",
        label: "Heat and health fact sheet & physiology guidance",
        url: "https://www.who.int/news-room/fact-sheets/detail/climate-change-heat-and-health"
      },
      {
        org: "Lancet",
        label: "Lancet Countdown on health and climate change",
        url: "https://www.lancetcountdown.org/"
      },
      {
        org: "IEA",
        label: "Electricity 2026 cooling & data-center load outlook",
        url: "https://www.iea.org/reports/electricity-2026"
      }
    ]
  },
  {
    id: "glp1-patent-counterfeit",
    code: "03",
    shortTitle: "GLP-1 & Counterfeits",
    tinyTitle: "GLP-1",
    domain: "Health · Bio-Agency",
    articleId: "glp1-willpower",
    secondaryArticleId: "human-review",
    title: "Post-patent generic GLP-1s meet insulin-laced social counterfeits",
    attentionGap: "WHO <10% reach by 2030 · Mar 2026 patent cliff (IN/BR/CA)",
    l4Headline: "Celebrity transformation vs 'cheating willpower' + $60 DM peptides",
    l4Summary:
      "Millions of views debate moral character and blur semaglutide, tirzepatide, and unapproved triple agonists while affiliate accounts push unverified 'research pens' via DMs.",
    l4IllustrativeNodes: [
      "Before/after viral reel",
      "Willpower shame clip",
      "$60 DM peptide ad",
      "Affiliate link farm",
      "Zero-click AI advice",
      "Conflated trial chart",
      "Gym-bro hot take",
      "Syndicated health SEO",
      "Telegram pen channel",
      "Bot reply chorus"
    ],
    l4RootVerdict: "Illustrative cascade: 10 viral posts obscure patent geography & insulin toxicity",
    l3Org: "WHO EML · Falsified Product Alert",
    l3Headline: "Essential medicine for high-risk diabetes · <10% projected reach",
    l3Quote:
      "“Conditional long-term GLP-1 use must pair with intensive behavioral support; medicines alone will not solve obesity, and falsified batches have penetrated regulated supply chains.”",
    l2HeadlineCompressed: "“Weight-loss shots go generic in 2026”",
    l2SpokenCadence:
      "“My clinic has a four-month waitlist, my insurer denies coverage, and there is no plain way to know if the cheaper pen in my feed is licensed medicine or a coma in a box.”",
    l1FieldOrg: "Emergency physician & clinic pharmacist (L1)",
    l1FieldHeadline: "Two ER hypoglycemic comas from TikTok pens the week generics launched",
    l1FieldQuote:
      "“Regulated generics finally give high-risk diabetic patients a chance, yet we have zero counseling slots — and two buyers just crashed on unlabeled insulin sold as semaglutide.”",
    l1AffectedLabel: "Waitlisted patient (L0–L1)",
    l1AffectedHeadline: "Every scroll calls me lazy — or pitches a pen I cannot verify",
    l1AffectedQuote:
      "“Between food ads, diet shaming, and four-month clinic queues, verifying batch numbers falls entirely on the person with the least time.”",
    l0PhysicalGround:
      "Semaglutide's core patent expires in India, Brazil, and Canada in March 2026 while US and EU patents hold into the 2030s. Regulated generics enter under-staffed clinics while grey-market pens laced with unlabeled insulin trigger ER hypoglycemic shock.",
    l0Markers: [
      "Mar 2026 generic rollout (IN/BR/CA)",
      "US/EU patent lock into 2030s",
      "Insulin-laced counterfeit pen",
      "4-month public clinic waitlist",
      "Obesogenic cue environment"
    ],
    whatHolds:
      "Multi-pathway incretins measurably quiet biological craving load, yet WHO warns <10% of eligible people may gain safe access without fair pricing, serialized supply verification, and behavioral scaffolds.",
    whereTheyPullApart:
      "Feeds turn pharmacology into celebrity vanity, willpower shaming, and unregulated peptide promos; clinical and WHO lenses track essential-medicine equity, insulin toxicity, and obesogenic defaults.",
    stillOpen:
      "How public health systems pair post-patent generics with long-term behavioral support and open batch verification without widening class inequality.",
    lever:
      "Serialize supply chains against social counterfeits, pair generic rollout with clinic behavioral scaffolds, and redesign craving-maximizing food and feed defaults.",
    receipts: [
      {
        org: "WHO Alert",
        label: "Medical Product Alert N°2/2024 on falsified semaglutide",
        url: "https://www.who.int/news/item/20-06-2024-medical-product-alert-n-2-2024-falsified-ozempic-(semaglutide)"
      },
      {
        org: "WHO",
        label: "Obesity & overweight global epidemiology",
        url: "https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight"
      },
      {
        org: "NEJM",
        label: "Clinical trials on multi-receptor incretins",
        url: "https://www.nejm.org/"
      }
    ]
  },
  {
    id: "ai-slop-consensus",
    code: "04",
    shortTitle: "AI Slop Consensus",
    tinyTitle: "AI Slop",
    domain: "Knowing · Internet · AI",
    articleId: "human-review",
    secondaryArticleId: "psychological-first-aid",
    title: "Ten fluent summaries trace back to one unverified memo",
    attentionGap: "3,749 AI content farms (June 2026) · 35% chatbot false-claim rate",
    l4Headline: "Ten accounts posting the same shocking screenshot as 'confirmed'",
    l4Summary:
      "Engagement ranking amplifies outrage replies over chronological feeds (Milli et al., PNAS Nexus); real-time chatbots blend programmatic AI farms into smooth, citation-free certainty.",
    l4IllustrativeNodes: [
      "Unverified screenshot",
      "Content farm rewrite #1",
      "Content farm rewrite #2",
      "Zero-click AI recap",
      "Engagement reply storm",
      "Auto-translated clone",
      "Newsletter aggregator",
      "Threadboi summary",
      "Scraped SEO explainer",
      "Circular chatbot cite"
    ],
    l4RootVerdict: "Illustrative cascade: 10 fluent summaries → 1 unverified upstream memo",
    l3Org: "Reuters DNR 2026 · NewsGuard · Pew",
    l3Headline: "54% social/video news · 37% record-low trust · 42% news avoidance",
    l3Quote:
      "“Pew mid-2026 finds ~10% of .com pages carry AI markers; NewsGuard and Pangram track 3,749 AI content farms; only 20% trust AI chatbots for news even as avoidance hits 42%.”",
    l2HeadlineCompressed: "“Multiple sources confirm viral claim”",
    l2SpokenCadence:
      "“Half the posts feel like ragebait, half feel AI-written, and when I ask a chatbot it agrees with whatever I type. Give me one honest brief with receipts, then let me close the tab.”",
    l1FieldOrg: "Source verifier & editor (L1)",
    l1FieldHeadline: "Trace every span back to an independent witness — label thin claims honestly",
    l1FieldQuote:
      "“Separate the archived document, the verbatim quote, the claim, its relation, and the human reviewer. Reward the person who catches one disconfirming passage, not the bot that ships ten rewrites.”",
    l1AffectedLabel: "Exhausted reader (L0–L1)",
    l1AffectedHeadline: "Everything sounds certain and nothing feels verifiable — so I stopped reading",
    l1AffectedQuote:
      "“Without an honest stopping point and clickable primary spans, paying attention starts to feel like self-harm.”",
    l0PhysicalGround:
      "One unverified secondary post gets rewritten across programmatic AI farms; live search models ingest those derivatives without checking root independence, leaving human readers either misled or checked out.",
    l0Markers: [
      "1 unverified upstream memo",
      "3,749 programmatic AI farms",
      "Zero-click fluent summary",
      "Verbatim primary span",
      "42% reader withdrawal"
    ],
    whatHolds:
      "Agent count and prose fluency are never evidence independence. Trustworthy knowledge requires verbatim primary spans, typed disagreement, and accountable human review.",
    whereTheyPullApart:
      "Engagement feeds and zero-click chatbots optimize smooth certainty and time-on-site; multi-source seminar reading slows down to expose lineage, contradiction, and missing counter-sources.",
    stillOpen:
      "Which lightweight provenance protocols survive across the open web, local companions, and mobile feeds without creating centralized censorship choke points?",
    lever:
      "Collapse circular citations back to independent roots, label single-source claims as thin leads, and replace doomscrolling with 3-minute span verification and a clear stopping point.",
    receipts: [
      {
        org: "Reuters Inst.",
        label: "Digital News Report 2026 trust & avoidance data",
        url: "https://reutersinstitute.politics.ox.ac.uk/"
      },
      {
        org: "NewsGuard",
        label: "AI content farm & chatbot audit tracker",
        url: "https://www.newsguardtech.com/"
      },
      {
        org: "PNAS Nexus",
        label: "Milli et al. algorithmic outrage amplification study",
        url: "https://academic.oup.com/pnasnexus"
      }
    ]
  }
];
