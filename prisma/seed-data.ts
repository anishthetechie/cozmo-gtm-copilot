// Real US restoration franchises + P&C insurance carriers — the two customer
// types Cozmo sells to. Public-knowledge facts are used here for demo seeding.
// `cozmoFitHooks` are written from Cozmo's positioning (verified loss record
// before adjuster, sub-1.5s voice latency, bottom-up TPA, Allianz anchor,
// $120B annual P&C fraud loss reference).

export type ProspectType = "RESTORATION_FRANCHISE" | "INSURANCE_CARRIER";

export interface SeedProspect {
  name: string;
  type: ProspectType;
  oneLiner: string;
  summary: string;
  locations: string[];
  size: string;
  publicSignals: string[];
  cozmoFitHooks: string[];
  website?: string;
}

// ---------------------------------------------------------------------------
// RESTORATION FRANCHISES (Cozmo's contractor-side customer)
// ---------------------------------------------------------------------------

const FRANCHISES: SeedProspect[] = [
  {
    name: "Servpro",
    type: "RESTORATION_FRANCHISE",
    oneLiner: "Largest US restoration franchise — water, fire, mold, biohazard.",
    summary:
      "Servpro is the dominant US restoration franchise network with ~2,200 independently-owned franchises serving over 90% of US zip codes. Recently acquired by Blackstone (2019) and aggressively expanding national accounts. Public partner of the National Football League. Long history of trying to standardize job intake and estimate quality across a wildly decentralized franchise base.",
    locations: ["Gallatin, TN (HQ)", "National"],
    size: "~2,200 franchises · ~$3.5B system-wide revenue",
    publicSignals: [
      "Owned by Blackstone since 2019",
      "Expanding national-accounts division with insurance carriers",
      "Franchise standardization is a stated strategic priority",
    ],
    cozmoFitHooks: [
      "Top 5 US restoration franchise — Cozmo's stated target list explicitly includes 'two of the top five US restoration franchises' onboarding now",
      "Decentralized 2,200-franchise network is the exact place Cozmo's contractor-phone AI compounds — every franchise gets the same intake quality without retraining",
      "National-accounts push with carriers means Servpro headquarters cares about verified loss records as much as the carrier does",
    ],
    website: "https://www.servpro.com",
  },
  {
    name: "BELFOR Property Restoration",
    type: "RESTORATION_FRANCHISE",
    oneLiner: "World's largest property restoration company — heavy on commercial + cat response.",
    summary:
      "BELFOR is the largest restoration company globally, with strong commercial / large-loss / catastrophe response presence. Headquartered in Birmingham, MI, ~$2B+ revenue, operations in 56+ US offices and 20+ countries. Owned by American Securities (PE). Differentiated from Servpro by heavier commercial book and direct-employee model (vs. franchise).",
    locations: ["Birmingham, MI (HQ)", "National", "International"],
    size: "~$2B+ revenue · 56+ US offices · 20+ countries",
    publicSignals: [
      "PE-owned (American Securities) — focused on operational efficiency + margin",
      "Heavy commercial book — meaning bigger losses, bigger fraud exposure per claim",
      "Public partner with multiple Lloyd's syndicates and global reinsurers",
    ],
    cozmoFitHooks: [
      "Top 5 restoration franchise — directly named in Cozmo's TAM",
      "Commercial / large-loss work means a single fraudulent estimate is 10-100x more expensive than residential — verified loss records are worth more per claim",
      "Direct-employee model (vs. franchise) means a cleaner top-down rollout once one regional VP signs",
    ],
    website: "https://www.belfor.com",
  },
  {
    name: "ServiceMaster Restore",
    type: "RESTORATION_FRANCHISE",
    oneLiner: "ServiceMaster's restoration franchise arm, post Roark Capital acquisition.",
    summary:
      "ServiceMaster Restore is the disaster-restoration franchise system inside ServiceMaster (now owned by Roark Capital after the 2020 take-private). Strong residential book with a national insurance-referral network and a recently-rebuilt vendor portal. Operates alongside Terminix and Merry Maids under the broader ServiceMaster umbrella.",
    locations: ["Memphis, TN (HQ)", "National"],
    size: "~$1.5B+ system-wide revenue · ~1,800 franchise locations",
    publicSignals: [
      "Roark Capital take-private (2020) means tight P&L scrutiny — operational AI is a budget unlock",
      "Rebuilt vendor portal in 2024 — actively investing in carrier-facing tech",
      "Insurance-referral network is one of their biggest channels",
    ],
    cozmoFitHooks: [
      "Carrier-referral network is the exact place a verified loss record changes the unit economics — better record = more referrals",
      "Tech investment is already happening — Cozmo replaces the 'vendor portal' with something that actually does the intake itself",
      "Roark's playbook is operational efficiency at scale — Cozmo's pitch lands hard with PE-owned operators",
    ],
    website: "https://www.servicemasterrestore.com",
  },
  {
    name: "PuroClean",
    type: "RESTORATION_FRANCHISE",
    oneLiner: "Fast-growing residential restoration franchise — water, fire, mold.",
    summary:
      "PuroClean is the #3-4 US residential restoration franchise system with ~430 franchises across the US and Canada. Headquartered in Tamarac, FL. Strong franchise-owner growth program, very community-marketing-driven. Owned by Riata Capital Group (PE).",
    locations: ["Tamarac, FL (HQ)", "US + Canada"],
    size: "~430 franchise units",
    publicSignals: [
      "PE-owned (Riata Capital) — growth mode",
      "Heavy franchise-recruitment marketing — adding franchises monthly",
      "Mostly residential / sub-$50K loss book",
    ],
    cozmoFitHooks: [
      "430-franchise long tail is exactly where intake quality varies wildly — Cozmo's voice agent gives every franchise the same gold-standard intake",
      "Sub-$50K residential losses are exactly where first-72-hour fraud is most common and least audited",
      "Growth-mode PE owner will move fast on a unit-economics-changing AI deal",
    ],
    website: "https://www.puroclean.com",
  },
  {
    name: "Paul Davis Restoration",
    type: "RESTORATION_FRANCHISE",
    oneLiner: "Top-tier US restoration franchise — water, fire, storm response.",
    summary:
      "Paul Davis is a 320+ franchise network across the US and Canada, founded 1966. Owned by FirstService Brands (parent of California Closets, Pillar to Post, etc.). Mid-market residential + light commercial. Strong insurance-carrier relationships.",
    locations: ["Jacksonville, FL (HQ)", "US + Canada"],
    size: "~320 franchises · ~$700M system-wide",
    publicSignals: [
      "FirstService Brands parent — cross-brand operational standards",
      "Insurance-carrier preferred-vendor lists across multiple top-10 carriers",
      "Long-established (1966) means slower-moving but trusted brand",
    ],
    cozmoFitHooks: [
      "Carrier preferred-vendor status means the carrier already trusts their data — verified loss records from Cozmo just make the existing trust auditable",
      "FirstService parent has a brand-portfolio playbook — winning Paul Davis is a wedge into multi-brand expansion",
      "Mid-market loss size ($25k-$100k) is the sweet spot for Cozmo's photo-based line-item estimate generation",
    ],
    website: "https://www.pauldavis.com",
  },
  {
    name: "Rainbow Restoration",
    type: "RESTORATION_FRANCHISE",
    oneLiner: "Neighborly's restoration franchise — water, fire, smoke, mold.",
    summary:
      "Rainbow Restoration (rebranded from Rainbow International) is part of the Neighborly franchise portfolio (Mr. Rooter, Glass Doctor, etc.). ~250 franchises across North America. Neighborly is PE-owned by KKR — focused on shared services and brand-wide tech investment.",
    locations: ["Waco, TX (HQ via Neighborly)", "US + Canada"],
    size: "~250 franchises",
    publicSignals: [
      "KKR PE-owned through Neighborly parent",
      "Neighborly is centralizing shared tech across 30+ home-service brands",
      "Rainbow is part of a top-3 ranked franchise opportunity (Entrepreneur magazine 2024)",
    ],
    cozmoFitHooks: [
      "Neighborly's central tech investment is exactly the right entry point — winning Rainbow is winning a 30-brand parent",
      "Cross-brand intake (water damage today, plumbing emergency tomorrow) is a natural Cozmo expansion play after the first brand",
      "KKR's playbook is operational scale + roll-up — Cozmo's unit economics align with the carry case",
    ],
    website: "https://www.rainbowrestores.com",
  },
  {
    name: "1-800 WATER DAMAGE",
    type: "RESTORATION_FRANCHISE",
    oneLiner: "Specialty water-damage franchise — fast-growing residential book.",
    summary:
      "1-800 WATER DAMAGE is owned by BELFOR Franchise Group (the franchise arm of BELFOR Property Restoration). ~250 franchise locations and growing aggressively. Specialty positioning on the 'water damage' SEO/inbound vertical with a memorable phone number.",
    locations: ["Ann Arbor, MI (HQ)", "National"],
    size: "~250 franchises",
    publicSignals: [
      "Owned by BELFOR Franchise Group — shares parent with BELFOR Property Restoration",
      "Phone-number brand identity means inbound volume is high — the intake call IS the product",
      "Active franchise sales (~20+ new franchises/year)",
    ],
    cozmoFitHooks: [
      "Phone-number-as-brand means EVERY first interaction is a call — Cozmo's voice agent is a 1:1 replacement for the inbound CSR they currently pay for",
      "Same parent as BELFOR — winning one is a wedge into the other and into BELFOR Franchise Group's full portfolio",
      "Specialty water-damage book is the highest-fraud-rate restoration vertical (per industry reports)",
    ],
    website: "https://www.1800waterdamage.com",
  },
  {
    name: "AdvantaClean",
    type: "RESTORATION_FRANCHISE",
    oneLiner: "Light commercial + residential moisture, mold and water-damage restoration.",
    summary:
      "AdvantaClean is a specialty moisture-control + restoration franchise with ~250 franchises. Owned by Home Franchise Concepts (which also owns Budget Blinds, Tailored Living, etc.). Strong indoor-air-quality positioning — distinct from the pure cat-response players.",
    locations: ["Huntersville, NC (HQ)", "National"],
    size: "~250 franchises",
    publicSignals: [
      "Owned by Home Franchise Concepts (HFC) — multi-brand home services parent",
      "Indoor-air-quality differentiator means longer / more documented jobs (good for verified records)",
      "Active national-accounts pursuit with carriers",
    ],
    cozmoFitHooks: [
      "Multi-day moisture jobs are exactly where contractor-side AI documentation becomes a moat — every reading, photo, dehumidifier log timestamped",
      "Home Franchise Concepts parent gives Cozmo a multi-brand expansion path post-win",
      "National-accounts push is the conversation Cozmo wants to be in",
    ],
    website: "https://www.advantaclean.com",
  },
  {
    name: "Restoration 1",
    type: "RESTORATION_FRANCHISE",
    oneLiner: "Mid-market restoration franchise — water, fire, mold, smoke.",
    summary:
      "Restoration 1 is one of the fastest-growing US restoration franchises, with ~300 franchises (US + Canada). Owned by Authority Brands (PE-backed by Apax Partners). Strong franchise-owner training program and a developing carrier-vendor network.",
    locations: ["Waco, TX (HQ)", "US + Canada"],
    size: "~300 franchises",
    publicSignals: [
      "Apax Partners PE through Authority Brands parent",
      "Aggressive franchise unit growth (+15% YoY)",
      "Developing carrier-vendor network — gap they're trying to fill",
    ],
    cozmoFitHooks: [
      "Developing carrier-vendor network is exactly the gap Cozmo fills — verified loss records get them on the preferred lists faster",
      "Authority Brands parent (Apax PE) means deal motion is sophisticated and ROI-focused",
      "Newer franchise units = clean tech adoption (no legacy CRM to migrate)",
    ],
    website: "https://www.restoration1.com",
  },
  {
    name: "DKI Services",
    type: "RESTORATION_FRANCHISE",
    oneLiner: "Member-network of independent restoration contractors across North America.",
    summary:
      "DKI is a network (not a franchise) of ~250 independent restoration contractors across the US and Canada — a co-op model. Members keep their identity and gain national-accounts access. Strong large-loss and catastrophe-response capability.",
    locations: ["Wood Dale, IL (HQ)", "US + Canada"],
    size: "~250 member contractors",
    publicSignals: [
      "Network/co-op model — different from franchise",
      "Large-loss & cat-response focus",
      "National-accounts division actively pursuing carrier deals",
    ],
    cozmoFitHooks: [
      "Co-op model means a single Cozmo deal at HQ unlocks ~250 contractors at once with no individual-contractor rollouts",
      "Cat-response work is the highest-stress, highest-fraud-window scenario — Cozmo's first-72-hour verified record is most valuable here",
      "Large-loss commercial book = high $/claim, making the ROI conversation easier",
    ],
    website: "https://www.dkiservices.com",
  },
  {
    name: "ATI Restoration",
    type: "RESTORATION_FRANCHISE",
    oneLiner: "Direct-employee commercial restoration leader on the West Coast.",
    summary:
      "ATI Restoration is one of the largest direct-employee (non-franchise) restoration companies in the US, ~$500M+ revenue. Headquartered in Anaheim, CA. Heavy commercial book — hospitals, hotels, schools, large multifamily.",
    locations: ["Anaheim, CA (HQ)", "Western US"],
    size: "~$500M+ revenue · 70+ offices",
    publicSignals: [
      "Direct-employee model — top-down decision-making",
      "Commercial-heavy book — average loss is 5-10x residential",
      "Cat response on West Coast wildfire + earthquake events",
    ],
    cozmoFitHooks: [
      "Direct-employee model means one HQ deal, one rollout — much faster than franchise systems",
      "Wildfire cat-response is the worst-case scenario for first-72-hour fraud — Cozmo's verified record is the difference between paying $50M vs $80M on the same event",
      "Commercial-heavy book means individual estimates are larger and worth more per verification",
    ],
    website: "https://www.atirestoration.com",
  },
  {
    name: "Cotton Holdings",
    type: "RESTORATION_FRANCHISE",
    oneLiner: "Texas-rooted large-loss + commercial restoration powerhouse.",
    summary:
      "Cotton Holdings (parent of Cotton Commercial USA, Cotton Logistics, etc.) is a Houston / Katy TX-based commercial and cat-response restoration leader. Strong cat-response infrastructure, oilfield services, and federal disaster contracts.",
    locations: ["Katy, TX (HQ)", "National"],
    size: "Privately held · est. $300-500M revenue",
    publicSignals: [
      "Federal disaster contracts (FEMA, USACE)",
      "Oilfield + industrial restoration vertical",
      "Frequent cat-response deployments (hurricanes, floods)",
    ],
    cozmoFitHooks: [
      "Federal disaster work has the most rigorous documentation requirements — Cozmo's timestamped verified record maps directly to FEMA reporting",
      "Cat-response cycles mean periods of extreme intake spikes — Cozmo scales without hiring temp CSRs",
      "Industrial / oilfield work has the highest single-loss values in the restoration industry",
    ],
    website: "https://www.cottongds.com",
  },
  {
    name: "United Water Restoration Group",
    type: "RESTORATION_FRANCHISE",
    oneLiner: "Florida-rooted residential & commercial water/fire restoration franchise.",
    summary:
      "United Water Restoration Group (UWRG) is a growing franchise system with ~120 locations, headquartered in Ormond Beach, FL. Heavy hurricane-belt focus (FL, GA, SC, TX). Owner-operator culture with strong local branding flexibility.",
    locations: ["Ormond Beach, FL (HQ)", "US Southeast"],
    size: "~120 franchises",
    publicSignals: [
      "Hurricane-belt focus — FL, GA, SC, TX",
      "Aggressive franchise growth in 2024-25",
      "Strong owner-operator culture",
    ],
    cozmoFitHooks: [
      "Hurricane-belt geography means concentrated cat-response spikes — Cozmo's voice agent absorbs intake without hiring",
      "Owner-operator culture means decisions get made in days, not quarters",
      "Florida market is the highest-claim-fraud state in the US per multiple insurance studies",
    ],
    website: "https://www.unitedwaterrestoration.com",
  },
  {
    name: "Bio-One",
    type: "RESTORATION_FRANCHISE",
    oneLiner: "Specialty biohazard, crime-scene, and trauma restoration franchise.",
    summary:
      "Bio-One is the leading US franchise system for biohazard, crime-scene cleanup, and trauma remediation. ~150 franchises. Highly regulated, insurance-billed, and emotionally sensitive work — intake quality matters enormously.",
    locations: ["Westminster, CO (HQ)", "National"],
    size: "~150 franchises",
    publicSignals: [
      "Specialty biohazard vertical — niche but high-margin",
      "Insurance-billed for most jobs (homeowners + commercial liability)",
      "Featured on A&E's 'Hoarders' and similar — strong brand recognition",
    ],
    cozmoFitHooks: [
      "Biohazard intake is the single most emotionally-loaded moment in the restoration industry — Cozmo's voice agent (calm, compliant, scripted) is a hard upgrade over a chaotic phone CSR",
      "Insurance billing is core to their business — verified loss record IS the deliverable to the carrier",
      "Highly regulated vertical means timestamped audit trails aren't a nice-to-have, they're a compliance requirement",
    ],
    website: "https://www.bioone.com",
  },
  {
    name: "Lightning Restoration",
    type: "RESTORATION_FRANCHISE",
    oneLiner: "Tampa-based commercial-focused restoration company.",
    summary:
      "Lightning Restoration is a direct-employee restoration company headquartered in Tampa, FL, focused on the Southeast US commercial and high-end residential market. ~$80M revenue. Strong hurricane-response infrastructure.",
    locations: ["Tampa, FL (HQ)", "FL, GA, AL, TN"],
    size: "~$80M revenue",
    publicSignals: [
      "Hurricane / cat-response focused (Florida is ground zero)",
      "Commercial & high-end residential book",
      "Recent expansion into AL, TN markets",
    ],
    cozmoFitHooks: [
      "Florida hurricane cycles mean Cozmo's first-72-hour intake quality compounds 50x during a single storm event",
      "Mid-sized (~$80M) means decisions get made by one or two people you can get on a call within a week",
      "High-end residential book = higher per-claim values, easier ROI math",
    ],
    website: "https://www.lightningrestoration.com",
  },
];

// ---------------------------------------------------------------------------
// INSURANCE CARRIERS (Cozmo's downstream customer — receives the verified records)
// ---------------------------------------------------------------------------

const CARRIERS: SeedProspect[] = [
  {
    name: "State Farm",
    type: "INSURANCE_CARRIER",
    oneLiner: "Largest US homeowners + auto P&C carrier by premium.",
    summary:
      "State Farm is the largest US homeowners insurance carrier (~$28B in homeowners premiums) and largest auto carrier (~$50B). Mutual company headquartered in Bloomington, IL with a captive agent network. Known for slow but deliberate technology adoption — but recently announced a $500M+ AI investment.",
    locations: ["Bloomington, IL (HQ)", "National"],
    size: "$73B+ P&C premiums · ~58,000 employees · ~19,000 agents",
    publicSignals: [
      "Announced $500M+ AI investment program in 2024",
      "Recently exited some catastrophe-exposed states (CA, FL property) — fraud reduction is a path back",
      "Captive agent network means controlled claim intake — but huge volume",
    ],
    cozmoFitHooks: [
      "Largest US homeowners carrier — winning State Farm is the biggest possible reference logo",
      "$500M AI investment program is the budget Cozmo's pitch lives inside",
      "California/Florida exits are about loss ratio — verified records reducing claim severity could enable re-entry",
    ],
    website: "https://www.statefarm.com",
  },
  {
    name: "Allstate",
    type: "INSURANCE_CARRIER",
    oneLiner: "Top-5 US P&C carrier — 'You're in good hands'.",
    summary:
      "Allstate is a top-5 US P&C carrier, public (NYSE: ALL), ~$50B premiums. Headquartered in Northbrook, IL. Heavy investment in claim automation including a recently-publicized photo-based estimating partnership. Known for one of the most automated claims operations in the industry.",
    locations: ["Northbrook, IL (HQ)", "National"],
    size: "~$50B P&C premiums · publicly traded NYSE",
    publicSignals: [
      "Publicized photo-based estimating partnership (2024)",
      "Highly automated claims org — open to AI vendors",
      "Recent rate hikes driven by elevated severity / fraud loss ratio",
    ],
    cozmoFitHooks: [
      "Already invested in photo-based estimating means the buying motion is warm — Cozmo's photo-to-line-item-estimate is the next step",
      "Rate-hike pressure from severity means fraud reduction = ability to hold rates and keep policy retention",
      "Automated claims org culture means a technical eval will be fair (vs. carriers that decide on relationships only)",
    ],
    website: "https://www.allstate.com",
  },
  {
    name: "Travelers",
    type: "INSURANCE_CARRIER",
    oneLiner: "Top-3 US commercial + personal P&C carrier.",
    summary:
      "Travelers (NYSE: TRV) is one of the largest US commercial P&C carriers (~$40B premiums), with a strong personal lines book as well. Headquartered in Hartford, CT. Long history of investing in claims tech and partnering with restoration networks directly. CEO has publicly called out commercial property claim severity as a key 2025 focus.",
    locations: ["Hartford, CT (HQ)", "National + International"],
    size: "~$40B P&C premiums · publicly traded NYSE",
    publicSignals: [
      "Public CEO commentary on commercial property claim severity (2025)",
      "Long-standing restoration-network partnerships (preferred vendors)",
      "Active claims-tech innovation team",
    ],
    cozmoFitHooks: [
      "Commercial property claim severity is exactly the loss number Cozmo's verified record attacks",
      "Existing restoration partnerships mean the data-pipe from Cozmo-equipped contractors is a natural extension, not a new vendor introduction",
      "Public CEO focus on this loss number = budget and exec attention are already there",
    ],
    website: "https://www.travelers.com",
  },
  {
    name: "Liberty Mutual",
    type: "INSURANCE_CARRIER",
    oneLiner: "Global P&C carrier — auto, home, commercial.",
    summary:
      "Liberty Mutual is the 6th-largest US P&C insurer and the largest in Boston / Massachusetts. ~$43B in net written premium. Mutual ownership structure. Strong innovation arm (Solaria Labs) that has historically been a smart early-adopter customer for insurtech.",
    locations: ["Boston, MA (HQ)", "National + International"],
    size: "~$43B P&C premiums · mutual ownership",
    publicSignals: [
      "Solaria Labs innovation arm actively pilots insurtech vendors",
      "Mutual ownership = longer time horizons, less quarterly pressure",
      "Recent focus on operational efficiency in claims",
    ],
    cozmoFitHooks: [
      "Solaria Labs is the named entry point for new vendor pilots — they fund the first 6 months of integration",
      "Mutual structure means strategic-fit conversations win over short-term ROI debates",
      "Existing operational-efficiency focus means the claims org is incentivized to find AI wins",
    ],
    website: "https://www.libertymutual.com",
  },
  {
    name: "Progressive",
    type: "INSURANCE_CARRIER",
    oneLiner: "Auto-leader expanding aggressively into homeowners.",
    summary:
      "Progressive (NYSE: PGR) is the largest US auto insurer by some measures (~$50B premiums) and is now aggressively scaling its homeowners business via partnerships with Homesite, ASI, and direct underwriting. Known for the most data-driven culture in the industry.",
    locations: ["Mayfield Village, OH (HQ)", "National"],
    size: "~$50B premiums · publicly traded NYSE",
    publicSignals: [
      "Aggressive homeowners expansion via Homesite + ASI partnerships",
      "Most data-driven culture in P&C — wins on math, not relationships",
      "Public CEO focus on combined ratio discipline",
    ],
    cozmoFitHooks: [
      "Homeowners expansion means Progressive doesn't have legacy claim-handling muscle for property losses — Cozmo gives them instant maturity",
      "Data-driven culture means a quantitative pitch (verified records → severity reduction → combined ratio improvement) gets a fair hearing",
      "Combined-ratio focus means every $1 of severity reduction goes directly to the CEO scorecard",
    ],
    website: "https://www.progressive.com",
  },
  {
    name: "USAA",
    type: "INSURANCE_CARRIER",
    oneLiner: "Military-family-focused P&C carrier — top-tier customer-experience reputation.",
    summary:
      "USAA serves US military members and their families across P&C, banking, and investments. ~$28B in P&C premiums. Known for the best customer-experience scores in the industry, but historically slow vendor-onboarding cycles. Headquartered in San Antonio, TX.",
    locations: ["San Antonio, TX (HQ)", "National"],
    size: "~$28B P&C premiums · membership-based",
    publicSignals: [
      "Highest customer-experience scores in P&C (JD Power consistently)",
      "Recently increased property rates significantly due to severity",
      "Long vendor-onboarding cycles but extreme loyalty post-onboarding",
    ],
    cozmoFitHooks: [
      "CX-first culture means a homeowner experiencing a loss is the single most important moment — Cozmo's voice agent makes that moment frictionless",
      "Severity pressure (recent rate hikes) means fraud reduction is now a strategic priority",
      "Long onboarding cycle is the cost; the lifetime contract value is enormous",
    ],
    website: "https://www.usaa.com",
  },
  {
    name: "Farmers Insurance",
    type: "INSURANCE_CARRIER",
    oneLiner: "Top-10 US P&C carrier — auto, home, commercial through agent network.",
    summary:
      "Farmers Insurance Group (~$22B premiums) is a top-10 US carrier with a captive agent network similar to State Farm. Owned by Zurich Insurance Group + Farmers Exchanges. Recently announced workforce restructuring + claims modernization.",
    locations: ["Woodland Hills, CA (HQ)", "National"],
    size: "~$22B premiums · agent-network distribution",
    publicSignals: [
      "Zurich parent — European-style approach to vendor evaluation",
      "Recent claims modernization investment",
      "California-heavy exposure (wildfire, earthquake)",
    ],
    cozmoFitHooks: [
      "Claims modernization budget is open — Cozmo fits the bill",
      "California wildfire exposure is exactly where first-72-hour verified records matter most",
      "Zurich parent already evaluates Cozmo's European peers — familiar buying motion",
    ],
    website: "https://www.farmers.com",
  },
  {
    name: "Chubb",
    type: "INSURANCE_CARRIER",
    oneLiner: "Premium personal + commercial P&C carrier — high-value homes & specialty.",
    summary:
      "Chubb (NYSE: CB) is the leading US high-net-worth personal lines carrier and a top global commercial P&C carrier (~$40B+ premiums). Known for white-glove service and the highest-value individual claims in the industry. Headquartered in Warren, NJ.",
    locations: ["Warren, NJ (HQ)", "Global"],
    size: "~$40B+ premiums · publicly traded NYSE",
    publicSignals: [
      "Highest individual-claim values in the industry (HNW homes)",
      "White-glove service expectation — vendor evaluations are rigorous",
      "Specialty + commercial book has unique fraud profiles",
    ],
    cozmoFitHooks: [
      "Per-claim value at Chubb is 5-50x industry average — every verified record is worth more than at any other carrier",
      "HNW segment expects timestamped, premium-grade audit trails — Cozmo's verified record IS the deliverable",
      "Rigorous vendor evals are slow but, once cleared, the contract is meaningful",
    ],
    website: "https://www.chubb.com",
  },
  {
    name: "Nationwide",
    type: "INSURANCE_CARRIER",
    oneLiner: "Top-10 P&C carrier with strong personal + commercial book.",
    summary:
      "Nationwide Mutual Insurance Company is a top-10 US P&C carrier (~$26B premiums) with a strong personal-lines and small-business commercial book. Headquartered in Columbus, OH. Mutual ownership. Recently announced multi-year claims-modernization initiative.",
    locations: ["Columbus, OH (HQ)", "National"],
    size: "~$26B P&C premiums · mutual ownership",
    publicSignals: [
      "Multi-year claims modernization announcement (2024)",
      "Mutual structure — long horizons",
      "Strong SMB commercial book",
    ],
    cozmoFitHooks: [
      "Claims modernization initiative is the literal RFP Cozmo answers",
      "SMB commercial book has both residential-style intake patterns AND commercial-style loss values — Cozmo fits both",
      "Mutual structure means strategic conversations win",
    ],
    website: "https://www.nationwide.com",
  },
  {
    name: "American Family Insurance",
    type: "INSURANCE_CARRIER",
    oneLiner: "Top-15 mutual P&C carrier — auto, home, and commercial lines.",
    summary:
      "American Family Insurance is a Wisconsin-based mutual P&C carrier (~$13B premiums) with a strong Midwest + Mountain West footprint. Owner of Homesite Insurance and recently acquired Main Street America. Innovation-friendly culture with a dedicated venture arm.",
    locations: ["Madison, WI (HQ)", "Midwest + Mountain West + National"],
    size: "~$13B premiums · mutual structure",
    publicSignals: [
      "American Family Ventures actively invests in P&C-adjacent startups",
      "Owner of Homesite (direct-to-consumer property) and Main Street America (small commercial)",
      "Recent severe-weather exposure in midwest (tornadoes, hail)",
    ],
    cozmoFitHooks: [
      "American Family Ventures is the soft entry — partnership / pilot first, full carrier deal second",
      "Multi-brand structure (AmFam + Homesite + MSA) means one HQ deal unlocks three carrier brands",
      "Tornado / hail cat events are first-72-hour-fraud windows — Cozmo's positioning maps directly",
    ],
    website: "https://www.amfam.com",
  },
  {
    name: "The Hartford",
    type: "INSURANCE_CARRIER",
    oneLiner: "Commercial + personal P&C carrier with strong SMB focus.",
    summary:
      "The Hartford (NYSE: HIG) is a top-15 US P&C carrier (~$13B premiums) with the strongest US small-commercial book in the industry. Headquartered in Hartford, CT. Long-standing AARP personal-lines partnership. Heavy investment in workflow automation.",
    locations: ["Hartford, CT (HQ)", "National"],
    size: "~$13B P&C premiums · publicly traded NYSE",
    publicSignals: [
      "Largest US small-commercial P&C carrier",
      "AARP partnership — older-skewing personal book",
      "Recent workflow-automation investments",
    ],
    cozmoFitHooks: [
      "Small-commercial book = many small losses = lots of intake volume Cozmo absorbs cheaply",
      "Older-skewing AARP personal book values calm, scripted phone intake — Cozmo's voice agent shines here",
      "Workflow-automation budget already exists — Cozmo is a horizontal extension",
    ],
    website: "https://www.thehartford.com",
  },
  {
    name: "Hippo Insurance",
    type: "INSURANCE_CARRIER",
    oneLiner: "Modern home insurance carrier built on smart-home + proactive prevention.",
    summary:
      "Hippo (NYSE: HIPO) is a modern home-insurance company built on smart-home sensors and proactive loss prevention. Headquartered in Palo Alto, CA. ~$1B annualized premiums. AI-friendly culture, fast vendor evaluation cycles.",
    locations: ["Palo Alto, CA (HQ)", "US national"],
    size: "~$1B annualized premiums",
    publicSignals: [
      "Built on smart-home + proactive prevention thesis",
      "AI-friendly culture — already use ML for underwriting + pricing",
      "Public company with quarterly transparency about loss ratio",
    ],
    cozmoFitHooks: [
      "AI-friendly culture means evaluation cycle is weeks, not quarters",
      "Smart-home / proactive prevention thesis fits Cozmo's 'verified record from the source' positioning",
      "Public quarterly loss-ratio scrutiny means severity-reduction wins matter immediately",
    ],
    website: "https://www.hippo.com",
  },
  {
    name: "Lemonade",
    type: "INSURANCE_CARRIER",
    oneLiner: "AI-native insurance carrier — renters, homeowners, pet, car.",
    summary:
      "Lemonade (NYSE: LMND) is the AI-native US insurance carrier — built ground-up on chatbots, instant payouts, and ML pricing. ~$700M annualized premiums. Headquartered in NYC. Public company. Their entire brand is 'we run on AI' — making them the most receptive carrier on this list to a vendor pitch like Cozmo's.",
    locations: ["New York, NY (HQ)", "US + International"],
    size: "~$700M annualized premiums",
    publicSignals: [
      "Entire brand is 'AI-native insurance' — open about the tech stack",
      "Famously short claim-handling cycles (sometimes seconds)",
      "Public CEO commentary on every quarterly call about AI investments",
    ],
    cozmoFitHooks: [
      "Most AI-receptive carrier on the list — Lemonade's CEO publicly looks for tools like Cozmo",
      "Their instant-payout brand is at risk if fraud creeps in — Cozmo's verified record is a brand-defense, not just a cost-saving tool",
      "Public quarterly scrutiny on AI investments means a press-worthy partnership has value beyond the contract size",
    ],
    website: "https://www.lemonade.com",
  },
  {
    name: "Erie Insurance",
    type: "INSURANCE_CARRIER",
    oneLiner: "Top-15 regional P&C carrier with strong agent network.",
    summary:
      "Erie Insurance (NASDAQ: ERIE) is a top-15 US P&C carrier (~$10B premiums) with a Pennsylvania-rooted captive-agent network. Strong Mid-Atlantic and Midwest presence. Known for stable financials and disciplined underwriting.",
    locations: ["Erie, PA (HQ)", "Mid-Atlantic + Midwest"],
    size: "~$10B premiums",
    publicSignals: [
      "Disciplined underwriting culture — value buyers, not impulse buyers",
      "Captive agent network similar to State Farm",
      "Recent technology modernization initiative",
    ],
    cozmoFitHooks: [
      "Disciplined-underwriting culture means a quantitative ROI pitch (severity reduction → combined ratio) is the right framing",
      "Captive agents have direct relationships with local restoration contractors — Cozmo bridges both sides naturally",
      "Tech modernization initiative is the budget envelope",
    ],
    website: "https://www.erieinsurance.com",
  },
  {
    name: "Mercury Insurance",
    type: "INSURANCE_CARRIER",
    oneLiner: "California-headquartered personal-lines P&C carrier.",
    summary:
      "Mercury Insurance (NYSE: MCY) is a California-rooted personal-lines P&C carrier (~$5B premiums) with a strong Western US footprint. Headquartered in Los Angeles. Heavy exposure to California wildfire and earthquake risk.",
    locations: ["Los Angeles, CA (HQ)", "Western US"],
    size: "~$5B premiums",
    publicSignals: [
      "Heavy California wildfire / earthquake exposure",
      "Personal-lines focus (auto + home)",
      "Independent-agent distribution",
    ],
    cozmoFitHooks: [
      "California wildfire claim spikes are exactly when first-72-hour verified records matter most — Cozmo's value is concentrated in cat events",
      "Personal-lines focus means high claim volume, low individual size — Cozmo's voice agent absorbs the volume",
      "Independent-agent distribution means agents themselves benefit from a faster, cleaner claim experience — internal champions are easy to find",
    ],
    website: "https://www.mercuryinsurance.com",
  },
];

export const SEED_PROSPECTS: SeedProspect[] = [...FRANCHISES, ...CARRIERS];
