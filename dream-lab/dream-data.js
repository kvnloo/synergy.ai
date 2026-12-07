/**
 * Shared public-safe epistemic dataset for the Synergy.ai Dream Loop Lab.
 * Grounded directly in Synergy's verified `content.js` & `perspectives.js`
 * plus verified late-2026 primary-agency data (UN OCHA, WHO, ICRC, UNHCR,
 * NRC, IEA Electricity 2026, Lancet Countdown 2026, Reuters DNR 2026,
 * NewsGuard + Pangram Labs 2026, Milli et al. PNAS Nexus).
 *
 * ZERO private notes or personal data. Pure static ES module.
 */

import { articles } from "../content.js";
import { diversityStats, perspectivesSummary } from "../perspectives.js";

export { articles, diversityStats, perspectivesSummary };

export const PROJECTION_LAYERS = [
  {
    id: "L0",
    depthMeters: "−120m",
    name: "Physical Ground",
    shortName: "Physical Ground",
    kicker: "Layer 0 · Before any observer",
    summary: "Continuous wavelengths, fuel tanks, wet-bulb heat, checkpoints, hospital power lines, and bodies in physical space before any person or sensor compresses them.",
    loss: "Cannot be viewed raw without an instrument or sensory boundary.",
    color: "#57c492"
  },
  {
    id: "L1",
    depthMeters: "−70m",
    name: "Perceptual Shell (Umwelt)",
    shortName: "Perceptual Shell",
    kicker: "Layer 1 · Observer interface",
    summary: "Color does not exist 'out there' — trichromatic human cones compress infinite spectra into 3 opponent channels; a fly sees 250 Hz UV; a satellite sees infrared; an LLM sees only token co-occurrence.",
    loss: "Every shell makes one slice vivid while rendering other wavelengths literally invisible.",
    color: "#7ab0ff"
  },
  {
    id: "L2",
    depthMeters: "−35m",
    name: "Language & Oral Resonance",
    shortName: "Language & Sound",
    kicker: "Layer 2 · Compression into words",
    summary: "Spoken voice carries cadence, urgency, and somatic reality (as ancient oral traditions like Vedic śruti recognized); flat written text freezes living processes into static nouns.",
    loss: "Translating lived experience into English headlines strips breath, context, and qualifiers.",
    color: "#e6cd86"
  },
  {
    id: "L3",
    depthMeters: "−12m",
    name: "Collective Story & Seminar",
    shortName: "Collective Story",
    kicker: "Layer 3 · Shared narratives",
    summary: "Individual stories are biased hallucinations of what happened — yet holding multiple independent lenses side by side reveals what holds, where they pull apart, and what remains open.",
    loss: "Isolated groups optimize belonging over correspondence; only cross-lens contradiction corrects error.",
    color: "#d99b38"
  },
  {
    id: "L4",
    depthMeters: "0m",
    name: "Algorithmic Feed State",
    shortName: "Algorithmic Feed",
    kicker: "Layer 4 · Late-2026 internet surface",
    summary: "54% now get news via social/video feeds (Reuters DNR 2026); 3,749 AI content farms and engagement rankers amplify outrage while 42% withdraw into news avoidance and slow mega-crises vanish.",
    loss: "10 synthetic rewrites of one memo masquerade as consensus; anger outranks physical severity.",
    color: "#e5522d"
  }
];

export const OBSERVER_SHELLS = [
  {
    id: "feed",
    name: "Viral Feed",
    layer: "L4",
    bandwidth: "12s clip · outrage-ranked",
    color: "#e5522d",
    accentSoft: "rgba(229, 82, 45, 0.22)",
    blindSpot: "Drops slow logistics, fuel, maintenance, and non-partisan suffering."
  },
  {
    id: "ai",
    name: "Synthetic AI",
    layer: "L4",
    bandwidth: "Zero-click summary · 35% false-claim rate",
    color: "#c084fc",
    accentSoft: "rgba(192, 132, 252, 0.20)",
    blindSpot: "Flattens dissent into smooth neutral prose; hides single-origin circularity."
  },
  {
    id: "agency",
    name: "Agency Sitrep",
    layer: "L3",
    bandwidth: "UN / WHO / IEA systemic telemetry",
    color: "#4ea8de",
    accentSoft: "rgba(78, 168, 222, 0.20)",
    blindSpot: "Diplomatic language omits named checkpoints, local fees, and block-level power cuts."
  },
  {
    id: "local",
    name: "Field Responder",
    layer: "L1",
    bandwidth: "On-site medic, nurse, ERR volunteer",
    color: "#57c492",
    accentSoft: "rgba(87, 196, 146, 0.22)",
    blindSpot: "Sees the exact broken link immediately, but lacks national funding & macro trend lines."
  },
  {
    id: "resident",
    name: "Affected Person",
    layer: "L0–L1",
    bandwidth: "Embodied thermal, hunger, safety load",
    color: "#e6cd86",
    accentSoft: "rgba(230, 205, 134, 0.22)",
    blindSpot: "Lives the exact consequence while cut off from who controls permits, grids, or supply."
  }
];

/**
 * 4 grounded late-2026 Refraction Scenarios directly tied to Synergy's verified
 * briefs in `content.js`. Every scenario exposes the SAME physical event across
 * incompatible observer shells so users physically experience perceptual distortion.
 */
export const REFRACTION_CASES = [
  {
    id: "sudan-corridor",
    articleId: "sudan-access",
    secondaryArticleId: "hospital-network",
    domain: "Conflict · Logistics",
    title: "A halted convoy and a dark clinic on a Darfur corridor",
    headlineCompressed: "Aid is blocked in Sudan",
    attentionGap: "NRC #1 Most Neglected Crisis · >33M in need · <50% funded",
    physicalGround: "40 km outside a besieged town: a rotated checkpoint commander rejects yesterday's permit stamp; the neighborhood clinic's diesel tank hits empty at 03:00; local Emergency Response Room (ERR) volunteers keep one community kitchen running while fake UN fee-scam pages circulate on Facebook.",
    whatHolds: "Movement, permits, fuel, and local protection — not port warehouse tonnage — decide whether civilians survive.",
    whereTheyPullApart: "Agency sitreps stay high-level and diplomatic; field medics and ERRs track exact checkpoints, detention risks, and diesel hours; Western feeds barely surface the crisis at all.",
    stillOpen: "Which local authority holds binding clearance on a given road today, and which corridor deals quietly failed?",
    lever: "Route flexible direct funding to local ERRs & WRRs and publish checkpoint obstruction ledgers beside donor disbursement totals.",
    shells: {
      feed: {
        headline: "SILENCE IN WESTERN FEEDS — OR PARTISAN SMEAR CLIPS",
        excerpt: "Near-zero reach outside diaspora feeds; 12-second out-of-context clips accuse local volunteers of spying while scam pages harvest transfer fees under fake UN logos.",
        distortion: 0.94,
        angleDeg: -38,
        freqHz: 2.8,
        visibleFacts: ["Viral outrage clip", "Fake registration form"],
        hiddenFacts: ["Diesel tank empty at 03:00", "ERR community kitchen", "Checkpoint stamp rotation"]
      },
      ai: {
        headline: "Ongoing humanitarian crisis driven by logistical challenges",
        excerpt: "“Sudan faces severe aid shortages due to conflict and logistical challenges. International organizations are working to deliver food and medical supplies.”",
        distortion: 0.72,
        angleDeg: -20,
        freqHz: 2.1,
        visibleFacts: ["Millions displaced", "Aid shortages"],
        hiddenFacts: ["Checkpoint leverage", "ERR mutual aid", "2026 funding gap <50%"]
      },
      agency: {
        headline: "Access constraints & >33M in need across Sudan (UN OCHA / UNHCR)",
        excerpt: "“Humanitarian access remains a decisive factor in whether assistance reaches people in need; over 33M require assistance and ~13M are displaced.”",
        distortion: 0.28,
        angleDeg: 8,
        freqHz: 1.0,
        visibleFacts: [">33M in need", "~13M displaced", "IHL protection mandate"],
        hiddenFacts: ["Exact checkpoint commander", "Clinic generator dry at 03:00"]
      },
      local: {
        headline: "Port tonnage means nothing when Checkpoint B rotates & diesel hits zero",
        excerpt: "“Our clinic is still standing, but C-sections stopped at 03:00 when fuel ran out. Two ERR kitchen volunteers were detained after a Facebook smear. Send flexible cash and keep coordinates private.”",
        distortion: 0.14,
        angleDeg: 24,
        freqHz: 1.5,
        visibleFacts: ["Checkpoint stamp rejected", "Clinic generator dry", "ERR kitchen running"],
        hiddenFacts: ["National HNRP funding curve"]
      },
      resident: {
        headline: "Three hours on foot to a standing hospital with locked doors",
        excerpt: "“We heard trucks reached the border, so we walked to the clinic — the walls are intact, but there is no power and the nurse left Tuesday. Everyone has a WhatsApp link; nobody knows what is real.”",
        distortion: 0.10,
        angleDeg: 36,
        freqHz: 1.25,
        visibleFacts: ["Locked clinic doors", "Scam uncertainty", "Tomorrow's sorghum supply"],
        hiddenFacts: ["International corridor talks"]
      }
    },
    physicalNodes: [
      { id: "port", label: "Port warehouse", x: 0.14, y: 0.38, spectrum: ["agency", "ai"], thermal: 0.25 },
      { id: "checkpoint", label: "Checkpoint B permit", x: 0.44, y: 0.50, spectrum: ["local", "agency"], thermal: 0.88 },
      { id: "diesel", label: "Clinic diesel: 0h", x: 0.68, y: 0.62, spectrum: ["local", "resident"], thermal: 0.96 },
      { id: "kitchen", label: "ERR mutual-aid kitchen", x: 0.56, y: 0.28, spectrum: ["local", "resident"], thermal: 0.72 },
      { id: "scam", label: "Fake UN Facebook page", x: 0.80, y: 0.22, spectrum: ["feed", "resident"], thermal: 0.65 }
    ]
  },
  {
    id: "night-heat-grid",
    articleId: "heat-health",
    secondaryArticleId: "sleep-infrastructure",
    domain: "Climate · Energy · Sleep",
    title: "Four 30°C+ nights collide with peak cooling & AI grid load",
    headlineCompressed: "City hits 41°C summer high",
    attentionGap: "Lancet 2026: 573B work hours lost · IEA 2026: Cooling 30% peak load",
    physicalGround: "Four consecutive nights never fall below 30°C. Simultaneous residential AC demand (~30% of peak load) and rising data-center baseload trip a neighborhood feeder; tin-roof tenements lose power for 14 hours, ER admissions spike at 04:00 among isolated elders and dawn roofers, and shift nurses lose recovery sleep.",
    whatHolds: "Heat mortality is jointly produced by physiology, night minimums, housing, work rules, and grid uptime — never the daytime airport thermometer alone.",
    whereTheyPullApart: "Feeds turn heat into either red weather graphics or green-vs-AI culture-war dunking; official alerts assume car access and working AC; ER nurses watch 04:00 organ-failure surges from powerless bedrooms.",
    stillOpen: "Which block-level outreach lists and utility demand-response rules actually cut excess mortality in low-canopy informal housing?",
    lever: "Bind municipal heat alerts to named elder check-in lists, enforceable paid rest breaks, clinic backup-power priority, and peak grid load-shedding scored by deaths prevented.",
    shells: {
      feed: {
        headline: "RED MAP PANIC + GREEN-VS-AI GRID CULTURE WAR",
        excerpt: "Splits into glossy 'summer aesthetic' reels, partisan blame threads over power grids, and generic 'hydrate and stay indoors!' advice useless to outdoor workers and dark apartments.",
        distortion: 0.92,
        angleDeg: -36,
        freqHz: 2.9,
        visibleFacts: ["41°C airport peak", "Partisan grid blame"],
        hiddenFacts: ["30°C overnight floor", "14h feeder blackout", "Isolated elders on top floors"]
      },
      ai: {
        headline: "Officials advise residents to hydrate and visit cooling centers",
        excerpt: "“Extreme temperatures caused temporary outages and increased ER visits. Residents should avoid outdoor activity and visit air-conditioned cooling centers.”",
        distortion: 0.68,
        angleDeg: -18,
        freqHz: 2.0,
        visibleFacts: ["High temperatures", "Cooling centers exist"],
        hiddenFacts: ["Centers close at 18:00", "Night-shift nurse sleep debt", "Roofers lack paid rest"]
      },
      agency: {
        headline: "~489k–710k annual heat deaths; cooling overtakes heating (WHO / Lancet / IEA 2026)",
        excerpt: "“Vulnerability is shaped by physiology and socio-economic exposure (WHO); 573B potential work hours lost in 2025 (Lancet 2026); cooling drives up to 30% of peak grid demand (IEA 2026).”",
        distortion: 0.24,
        angleDeg: 10,
        freqHz: 1.0,
        visibleFacts: ["+85% mortality >65", "573B lost work hours", "30% peak cooling load"],
        hiddenFacts: ["Which specific street feeder tripped at 23:00"]
      },
      local: {
        headline: "ER bays filled at 04:00 because nobody's body cooled for 72 hours",
        excerpt: "“The daytime high missed the real killer: three hot nights plus a tripped feeder at 23:00. Half our acute cases are isolated elders and dawn-shift crews — and our own night nurses can't recover.”",
        distortion: 0.12,
        angleDeg: 25,
        freqHz: 1.5,
        visibleFacts: ["04:00 ER surge", "3-night sleep loss", "Dawn-shift heatstroke"],
        hiddenFacts: ["Global IEA cooling crossover"]
      },
      resident: {
        headline: "The fan died at 11 p.m. and the cooling center closed at 6",
        excerpt: "“The cooling center is three buses away and locks its doors before the hottest bedroom hours start. Concrete walls radiate heat until sunrise, and my neighbor down the hall hasn't answered.”",
        distortion: 0.08,
        angleDeg: 38,
        freqHz: 1.25,
        visibleFacts: ["Dead fan at 23:00", "Radiating walls", "Unanswered neighbor door"],
        hiddenFacts: ["Grid wholesale load curve"]
      }
    },
    physicalNodes: [
      { id: "thermometer", label: "Airport thermometer: 41°C", x: 0.16, y: 0.28, spectrum: ["feed", "ai"], thermal: 0.35 },
      { id: "substation", label: "Tripped feeder (14h dark)", x: 0.44, y: 0.42, spectrum: ["local", "agency"], thermal: 0.85 },
      { id: "tenement", label: "Tin-roof 31°C bedroom (03:00)", x: 0.66, y: 0.64, spectrum: ["local", "resident"], thermal: 0.98 },
      { id: "clinic", label: "ER surge & nurse shift debt", x: 0.78, y: 0.38, spectrum: ["local", "agency"], thermal: 0.82 },
      { id: "datacenter", label: "Peak cooling vs baseload", x: 0.30, y: 0.72, spectrum: ["agency", "feed"], thermal: 0.68 }
    ]
  },
  {
    id: "glp1-patent-counterfeit",
    articleId: "glp1-willpower",
    secondaryArticleId: "human-review",
    domain: "Health · Bio-Agency",
    title: "Post-patent generic GLP-1s meet insulin-laced social counterfeits",
    headlineCompressed: "Weight-loss shots go generic in 2026",
    attentionGap: "WHO <10% reach by 2030 · Mar 2026 patent cliff (IN/BR/CA)",
    physicalGround: "Semaglutide's core patent expires in India, Brazil, and Canada in March 2026 while US/EU stay locked into the 2030s. Public clinics begin rolling out regulated generics without enough behavioral care, while TikTok/DM grey-market sellers ship falsified pens containing insulin, sending buyers to the ER in hypoglycemic shock.",
    whatHolds: "Multi-pathway incretins measurably quiet biological craving load, yet WHO warns <10% of eligible people may gain safe access without deliberate pricing, supply verification, and behavioral scaffolds.",
    whereTheyPullApart: "Social feeds turn pharmacology into celebrity vanity, willpower shaming, and unregulated peptide links; clinical and WHO lenses focus on essential-medicine equity, counterfeit insulin toxicity, and obesogenic food/attention design.",
    stillOpen: "How public health systems pair post-patent generics with long-term behavioral support and supply-chain verification without widening class inequality.",
    lever: "Serialize supply chains against social-media counterfeits, pair generic access with clinic behavioral scaffolds, and redesign craving-maximizing food & feed defaults.",
    shells: {
      feed: {
        headline: "CELEBRITY TRANSFORMATION vs 'CHEATING WILLPOWER' + $60 DM PEPTIDES",
        excerpt: "Millions of views debate moral discipline and conflate semaglutide, tirzepatide, and unapproved triple agonists while affiliate posts push unverified 'research pens.'",
        distortion: 0.95,
        angleDeg: -40,
        freqHz: 2.7,
        visibleFacts: ["Before/after vanity clips", "Grey-market promo codes"],
        hiddenFacts: ["Insulin-laced counterfeit ER shock", "WHO <10% reach warning", "Country-specific patent split"]
      },
      ai: {
        headline: "Weight-loss drugs get cheaper in 2026; experts urge diet and exercise",
        excerpt: "“Ozempic and Mounjaro are becoming more affordable as patents expire; watch out for fake versions and maintain healthy lifestyle habits.”",
        distortion: 0.70,
        angleDeg: -19,
        freqHz: 2.1,
        visibleFacts: ["Some patents expired", "Counterfeits exist"],
        hiddenFacts: ["US/EU locked till 2030s", "Single vs dual vs triple distinction", "Environmental craving load"]
      },
      agency: {
        headline: "EML for high-risk diabetes · <10% projected reach · Alert N°2/2024 (WHO)",
        excerpt: "“Conditional long-term GLP-1 use must pair with intensive behavioral support; medicines alone will not solve obesity, and falsified batches have penetrated regulated chains.”",
        distortion: 0.22,
        angleDeg: 9,
        freqHz: 1.0,
        visibleFacts: [">1B obesity globally", "WHO EML + Dec 2025 guideline", "Falsified pen alert"],
        hiddenFacts: ["Local clinic 4-month queue"]
      },
      local: {
        headline: "Two ER hypoglycemic comas from TikTok pens in the same week generics launched",
        excerpt: "“Regulated generics finally give high-risk diabetic patients a chance, yet we have zero counseling slots — and two buyers just crashed on unlabeled insulin sold as semaglutide.”",
        distortion: 0.14,
        angleDeg: 24,
        freqHz: 1.5,
        visibleFacts: ["Hypoglycemic ER shock", "Cold-chain & counseling shortage", "Regulated generic rollout"],
        hiddenFacts: ["Algorithmic willpower framing"]
      },
      resident: {
        headline: "Every scroll calls me lazy — or sells a $60 pen I can't verify",
        excerpt: "“My clinic has a four-month waitlist, my insurer denies coverage, and there is no plain way to know if the cheaper pen in my feed is licensed medicine or a coma in a box.”",
        distortion: 0.10,
        angleDeg: 37,
        freqHz: 1.25,
        visibleFacts: ["4-month clinic queue", "Verification blindness", "Daily craving fatigue"],
        hiddenFacts: ["Phase 3 NEJM trial curves"]
      }
    },
    physicalNodes: [
      { id: "feedad", label: "TikTok peptide reseller", x: 0.18, y: 0.26, spectrum: ["feed", "resident"], thermal: 0.88 },
      { id: "counterfeit", label: "Insulin-laced fake pen", x: 0.45, y: 0.62, spectrum: ["local", "agency"], thermal: 0.96 },
      { id: "clinicq", label: "Public clinic 4-mo queue", x: 0.74, y: 0.56, spectrum: ["local", "resident"], thermal: 0.80 },
      { id: "generic", label: "Mar 2026 generic (IN/BR/CA)", x: 0.62, y: 0.26, spectrum: ["agency", "local"], thermal: 0.48 },
      { id: "foodenv", label: "Obesogenic + feed craving load", x: 0.30, y: 0.44, spectrum: ["agency", "resident"], thermal: 0.74 }
    ]
  },
  {
    id: "ai-slop-consensus",
    articleId: "human-review",
    secondaryArticleId: "psychological-first-aid",
    domain: "Knowing · Internet · AI",
    title: "Ten fluent summaries trace back to one unverified memo",
    headlineCompressed: "Multiple sources confirm viral claim",
    attentionGap: "3,749 AI content farms (June 2026) · 35% chatbot false-claim rate",
    physicalGround: "One unverified secondary post gets rewritten across dozens of programmatic AI content farms (3,749 tracked by NewsGuard/Pangram by June 2026); real-time search chatbots ingest those clones and output confident, citation-free prose (35% false-claim rate), driving 42% of citizens into exhausted news avoidance.",
    whatHolds: "Agent count and prose fluency are NOT evidence independence. Trustworthy knowledge requires exact primary spans, typed disagreement, and accountable human review.",
    whereTheyPullApart: "Engagement feeds and zero-click chatbots optimize smooth certainty and speed; Epistemedia and field verification deliberately slow down to show lineage, contradiction, and missing counter-sources.",
    stillOpen: "Which lightweight provenance protocols survive across open web, local companions, and mobile feeds without creating centralized censorship choke points?",
    lever: "Collapse circular citations to independent witnesses, expose thin single-source claims honestly, and turn reading into 3-minute span verification with an explicit stopping point.",
    shells: {
      feed: {
        headline: "TEN ACCOUNTS POSTING THE SAME SHOCKING SCREENSHOT",
        excerpt: "Engagement ranking boosts outrage replies over reverse-chronological timelines (Milli et al., PNAS Nexus); cloned headlines feel like overwhelming consensus.",
        distortion: 0.96,
        angleDeg: -39,
        freqHz: 3.0,
        visibleFacts: ["10 viral reposts", "High reply heat"],
        hiddenFacts: ["All 10 share 1 unverified root", "Original document says the opposite"]
      },
      ai: {
        headline: "Broad consensus across reports confirms the emerging narrative",
        excerpt: "“Several sources report consistent findings on this issue.” (Zero refusal rate on live web search blends 3,749 content farms into authoritative, uncertainty-free prose.)",
        distortion: 0.84,
        angleDeg: -22,
        freqHz: 2.3,
        visibleFacts: ["Smooth synthesized certainty"],
        hiddenFacts: ["Hidden source dependence", "35% false-claim failure rate", "Dissenting field evidence"]
      },
      agency: {
        headline: "54% social/video news · 37% record-low trust · 42% avoidance (Reuters DNR 2026)",
        excerpt: "“Pew mid-2026 finds ~10% of .com pages carry AI markers; NewsGuard/Pangram track 3,749 AI content farms; only 20% trust AI chatbots for news even as youth adoption rises to 16%.”",
        distortion: 0.22,
        angleDeg: 10,
        freqHz: 1.0,
        visibleFacts: ["3,749 AI farms", "42% news avoidance", "37% global trust"],
        hiddenFacts: ["How one specific claim mutated on the ground"]
      },
      local: {
        headline: "Trace every span back to one primary witness — label thin slides honestly",
        excerpt: "“Separate source snapshot, exact passage, claim, relation, and human reviewer. Reward the person who catches a disconfirming quote, not the model that ships ten summaries.”",
        distortion: 0.12,
        angleDeg: 25,
        freqHz: 1.5,
        visibleFacts: ["Single upstream memo exposed", "Verbatim span vs paraphrase", "Named human reviewer"],
        hiddenFacts: ["Ad-tech programmatic spend"]
      },
      resident: {
        headline: "Everything sounds certain and nothing feels true — so I stopped reading",
        excerpt: "“Half the posts feel like ragebait, half feel AI-written, and when I ask a chatbot it agrees with whatever I type. Give me one honest brief with the receipts, then let me close the tab.”",
        distortion: 0.08,
        angleDeg: 37,
        freqHz: 1.25,
        visibleFacts: ["Cognitive exhaustion", "42% withdrawal loop", "Need for bounded action"],
        hiddenFacts: ["Backend syndication graph"]
      }
    },
    physicalNodes: [
      { id: "rootmemo", label: "1 unverified upstream memo", x: 0.16, y: 0.52, spectrum: ["local", "agency"], thermal: 0.92 },
      { id: "farms", label: "3,749 AI content farms", x: 0.44, y: 0.26, spectrum: ["feed", "ai", "agency"], thermal: 0.90 },
      { id: "chatbot", label: "Zero-click fluent summary", x: 0.68, y: 0.34, spectrum: ["ai", "feed"], thermal: 0.80 },
      { id: "witness", label: "Primary verbatim span", x: 0.52, y: 0.74, spectrum: ["local", "resident"], thermal: 0.42 },
      { id: "avoidance", label: "42% exhausted withdrawal", x: 0.82, y: 0.66, spectrum: ["resident", "agency"], thermal: 0.76 }
    ]
  }
];
