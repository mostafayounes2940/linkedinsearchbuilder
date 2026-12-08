# UAE LinkedIn Search Database — market research report

Owner: Mostafa Younes. Research date: 2026-11-30.

This release contains **217 unique verified searchable companies**, 218 distinct production LinkedIn Company IDs and 223 verified sector memberships. The normalized research master contains 1,473 distinct company/candidate records from 1,492 discovery occurrences. 1,256 records remain outside production; unresolved candidates are not counted as verified unique businesses.

The target of at least 1,000 unique verified companies was not met. Sector files and a complete taxonomy do not establish comprehensive market coverage. Signed-in LinkedIn search capacity and results were **not tested**; the owner must validate the supplied links before public launch. The existing approximately 140-entry prototype was not provided, so no row-level migration, retention or overlap comparison is claimed.

## Reconciled sector coverage

| Sector | Discovered occurrences | Unique companies | Verified | Verified IDs | Partial | Pending ID | Ambiguous | No page | Inactive | Excluded | Verification % | Verified subcategories / leaves |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Developers & Malls | 150 | 150 | 3 | 3 | 0 | 144 | 3 | 0 | 0 | 0 | 2.0 | 5 / 13 |
| Main & General Contractors | 127 | 127 | 6 | 6 | 13 | 107 | 1 | 0 | 0 | 0 | 4.72 | 7 / 18 |
| MEP Contractors | 121 | 121 | 1 | 1 | 1 | 119 | 0 | 0 | 0 | 0 | 0.83 | 4 / 15 |
| Data Centers & Mission Critical | 207 | 207 | 111 | 112 | 42 | 28 | 15 | 0 | 1 | 8 | 53.62 | 73 / 81 |
| Consultants & Project Management | 146 | 146 | 36 | 37 | 0 | 109 | 1 | 0 | 0 | 0 | 24.66 | 18 / 19 |
| HVAC Manufacturers & Suppliers | 103 | 103 | 29 | 29 | 2 | 72 | 0 | 0 | 0 | 0 | 28.16 | 18 / 22 |
| Plumbing Manufacturers & Suppliers | 121 | 121 | 3 | 3 | 0 | 118 | 0 | 0 | 0 | 0 | 2.48 | 9 / 18 |
| Fire Fighting & Fire Protection | 157 | 157 | 18 | 18 | 0 | 139 | 0 | 0 | 0 | 0 | 11.46 | 18 / 20 |
| Facilities Management | 111 | 111 | 0 | 0 | 0 | 111 | 0 | 0 | 0 | 0 | 0.0 | 0 / 17 |
| District Cooling & Energy | 91 | 91 | 12 | 12 | 5 | 61 | 11 | 0 | 2 | 0 | 13.19 | 10 / 15 |
| Oil & Gas / EPC Contractors | 158 | 157 | 4 | 4 | 4 | 148 | 1 | 0 | 0 | 0 | 2.55 | 12 / 22 |

Unique company counts across sectors overlap and must not be summed as the global unique-company total. A company master record can have many memberships. A corporate group, a legal entity, a brand and a LinkedIn page are not interchangeable. Only separately established company identities count as unique companies.

## Research synthesis and source-supported findings

# UAE LinkedIn Search Database — Cross-Sector Market Coverage and Data-Center Ecosystem Synthesis

**Evidence cut-off and research date: 30 November 2026.** This report reduces the completed research inventory against the original assignment. It does not repeat item-level research, add invented companies or IDs, or substitute a directory census for a verified employer database. All eleven successful sector JSON files were fully ingested; all eleven sector reports, the job-title output/report, and search-constraints output/report were reviewed. Original requirements are in `/home/ubuntu/upload/pasted_content.txt`.

Owner: Mostafa Younes. This is a platform-independent research package intended for future use on his personal professional website. No website was built, redesigned, published or integrated. ESTITONIC references in underlying research are historical assignment labels, not the publishing platform.

## 1. Executive conclusion

The research is a useful, traceable expansion queue, but **the original objective of at least 1,000 unique verified searchable companies has not been achieved**. There are **1,492 sector research records**, not 1,492 independently verified companies. The source files mark **224 sector-level records VERIFIED**, containing **219 distinct VERIFIED numeric LinkedIn IDs** before final adjudication. Five repeated verified IDs are valid cross-sector overlaps, not new companies.

One material source-status exception requires correction: the Data Centers record **Pacific Controls, ID 105665**, resolves in its saved raw API response to **Pacific Controls Pty. Ltd., an Australian valve business at paccon.com.au**. Its generic name in a UAE colocation participant list does not identity-match that company. The reducer recommends **quarantining that ID and its production membership**. Applying that exception alone leaves an upper review pool of **223 source sector records and 218 distinct IDs**; other identity and membership checks may reduce or reorganize it further. These are page/entity counts, not an independent legal-company census, and no signed-in searches were verified.

The strategic Data Centers sector is the strongest completed research unit: **207 research records; 152 with both UAE and DC relevance as coded by the source researcher; 112 source-VERIFIED records**. The Pacific Controls exception reduces the recommended review pool to **111 DC IDs** and the admissible identity-matched relevance pool to at most **151** before further QA. The breadth spans owners/cloud, delivery, design, cooling, power, commissioning, controls, IT and operations; it is not a complete UAE ecosystem. Five mandatory DC subcategories remain unrepresented, several have just one attributable participant, and Umm Al Quwain is a geographic gap.

The weakest immediate production sectors are FM (**zero source-VERIFIED IDs**), MEP (**one**), Developers (**three**), Plumbing (**three**) and Oil & Gas (**four**). The problem is predominantly verification closure, not the absence of relevant employers. All eleven sectors having files establishes execution coverage, **not comprehensive market coverage or acceptance of all original requirements**.

## 2. Count definitions and reconciliation rules

A **research record** is an entry retained by one sector investigator, including pending, ambiguous, historical and explicitly excluded cases. A **sector membership** is a supported relationship between a master company/entity and a sector; a DC research record can have an empty sector list when scope remains unconfirmed. A **LinkedIn entity/page** is an organization represented by one actual numeric ID. A **unique company** is a normalized intended business identity, which may have more than one page and may belong to several sectors. A **corporate group** is not interchangeable with every subsidiary or operating arm.

The sector files contain no duplicated numeric IDs within an individual sector's VERIFIED subset. Their display labels are individually unique after punctuation/case normalization, but that does not establish unique legal identities. Across sectors, punctuation/case normalization gives **1,468 name keys**, a lexical diagnostic only. It must not become a claimed unique-company total: it incorrectly treats ALEC Holdings and ALEC Construction as one label and misses supported trading-name aliases such as Farnek/Farnek Services LLC. Nor does it undo DAFOOS and other already aggregated candidate-group names.

There are **257 primary numeric-ID occurrences across all statuses**, representing **249 distinct IDs**; only **224 occurrences / 219 distinct IDs** carry source VERIFIED status. Thus an ID existing in a partial or excluded record is not authorization to use it in production. The reducer's decisions do not upgrade sector memberships automatically. In particular, merging the Cundall master identity must preserve the unsupported DC membership; combining Daikin MEA spelling variants cannot create DC experience.

The authoritative final unique-company, post-merge status, duplicate-removal and production counts must be computed by the parent from the normalized master and approved entity/membership evidence. This report intentionally provides transparent **pre-normalization source counts** and separately identifies exceptions, rather than fabricating a final legal-company count.

### 2.1 Sector status and original-target matrix

The original assignment's numeric targets are quality-constrained research objectives. Columns below are source JSON counts, not post-merge legal companies. `Partial` means PARTIALLY_VERIFIED, `Historical` means INACTIVE_OR_ACQUIRED, and verification completion is VERIFIED / retained research records. Each sector's source-VERIFIED entity count and unique VERIFIED ID count are identical here; the exception is adjudication after this table, not a hidden change to its denominator.

| Sector | Original target | Research records | Source VERIFIED / IDs | Partial | Pending ID | Ambiguous | Historical | Excluded | Completion |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Developers & Malls | 150 | 150 | 3 | 0 | 144 | 3 | 0 | 0 | 2.0% |
| Main & General Contractors | 250 | 127 | 6 | 13 | 107 | 1 | 0 | 0 | 4.7% |
| MEP Contractors | 250 | 121 | 1 | 1 | 119 | 0 | 0 | 0 | 0.8% |
| Data Centers & Mission Critical | 150 | 207 | 112 | 45 | 27 | 14 | 1 | 8 | 54.1% |
| Consultants & Project Management | 150 | 146 | 36 | 0 | 109 | 1 | 0 | 0 | 24.7% |
| HVAC Manufacturers & Suppliers | 150 | 103 | 29 | 2 | 72 | 0 | 0 | 0 | 28.2% |
| Plumbing Manufacturers & Suppliers | 150 | 121 | 3 | 0 | 118 | 0 | 0 | 0 | 2.5% |
| Fire Fighting & Fire Protection | 100 | 157 | 18 | 0 | 139 | 0 | 0 | 0 | 11.5% |
| Facilities Management | 150 | 111 | 0 | 0 | 111 | 0 | 0 | 0 | 0.0% |
| District Cooling & Energy | 60 | 91 | 12 | 5 | 61 | 11 | 2 | 0 | 13.2% |
| Oil & Gas / EPC Contractors | 150 | 158 | 4 | 4 | 150 | 0 | 0 | 0 | 2.5% |
| TOTAL sector records | 1710 | 1492 | 224 | 70 | 1157 | 30 | 3 | 8 | 15.0% |

These totals do not sum to unique companies. The 1,492 records include eight exclusions and three acquired/historical records; some DC cases have no admissible sector membership. The final production gate must use identity, numeric ID, UAE relevance, sector evidence and exception decisions, not a target quota. The inventory preserves the original sector counts (including the DC investigator's 112 VERIFIED), while the production builder must act on the Pacific Controls correction.

### 2.2 Unmet numerical objectives

| Sector | Raw discovery versus original target | Source VERIFIED shortfall to target |
| --- | --- | --- |
| Developers & Malls | +0 | 147 |
| Main & General Contractors | -123 | 244 |
| MEP Contractors | -129 | 249 |
| Data Centers & Mission Critical | +57 | 38 |
| Consultants & Project Management | -4 | 114 |
| HVAC Manufacturers & Suppliers | -47 | 121 |
| Plumbing Manufacturers & Suppliers | -29 | 147 |
| Fire Fighting & Fire Protection | +57 | 82 |
| Facilities Management | -39 | 150 |
| District Cooling & Energy | +31 | 48 |
| Oil & Gas / EPC Contractors | +8 | 146 |

Raw research records fall **218** short of the original **1,710 sector-membership objective** before any exclusions or deduplication. The source VERIFIED sector records fall **1,486** short of that same membership objective; the Pacific exception increases that gap by one. More importantly, even treating every one of the 218 recommended distinct ID pages as a different company gives only an upper **21.8% proxy** for the 1,000-company goal, at least **782** short on that optimistic basis. Legal/group adjudication can only make this comparison more conservative; the 1,500–2,000 preferred outcome is also unmet.

The original district-energy target was **60+**, not 100–160. Its 91 raw candidates exceed the original discovery number but its 12 verified records do not. The district-energy investigator's stated shortfall against an internal 100–160 batch target is a different measure. Likewise, Main Contractors and MEP had original targets of **250+ each**; the approximately 100–160-candidate delegated batches are not fulfillment of those original targets. A consultant sample was intentionally capped despite 741 additional current-dated DMT rows being available. Those execution choices materially limit any claim of comprehensive coverage.

## 3. UAE geographic coverage

The following matrix uses the actual source records' emirate tags, including pending/partial/excluded records. Counts overlap across emirates and across sectors. They describe documented location/service mentions, **not market sizes, staffed-office counts or a seven-emirate licence audit**. A directory's service area can be wider than its company's branches. An empty emirate list can coexist with a credible UAE market connection.

| Sector | Dubai | Abu Dhabi | Sharjah | Ajman | Ras Al Khaimah | Fujairah | Umm Al Quwain |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Developers & Malls | 24 | 111 | 5 | 4 | 3 | 1 | 2 |
| Main & General Contractors | 33 | 103 | 4 | 0 | 1 | 0 | 0 |
| MEP Contractors | 30 | 91 | 3 | 3 | 4 | 3 | 2 |
| Data Centers & Mission Critical | 74 | 29 | 6 | 2 | 5 | 1 | 0 |
| Consultants & Project Management | 16 | 125 | 6 | 5 | 5 | 6 | 1 |
| HVAC Manufacturers & Suppliers | 33 | 7 | 12 | 4 | 6 | 0 | 2 |
| Plumbing Manufacturers & Suppliers | 38 | 21 | 52 | 17 | 7 | 3 | 1 |
| Fire Fighting & Fire Protection | 95 | 32 | 27 | 14 | 9 | 9 | 4 |
| Facilities Management | 79 | 28 | 5 | 7 | 3 | 4 | 2 |
| District Cooling & Energy | 66 | 20 | 4 | 3 | 2 | 1 | 1 |
| Oil & Gas / EPC Contractors | 25 | 28 | 6 | 9 | 2 | 0 | 0 |

Al Ain is a city within Abu Dhabi Emirate, not an eighth emirate. Some MEP, Fire, FM and District Energy source records retain a separate `Al Ain` tag; normalize it to Abu Dhabi while deduplicating a record already tagged Abu Dhabi. Do not allocate the vague `Northern Emirates` tag across five emirates. This table deliberately shows the literal seven-emirate tags so the source counts remain reproducible.

### 3.1 Production-evidence geography

Even the VERIFIED-source geography is uneven; a numeric ID does not independently validate every location assertion. The next matrix shows only literal emirate tags among source-VERIFIED records. It is before entity merging and before the Pacific Controls quarantine (that record has no emirate tags, so the figures below are unaffected).

| Sector | Dubai | Abu Dhabi | Sharjah | Ajman | Ras Al Khaimah | Fujairah | Umm Al Quwain |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Developers & Malls | 3 | 1 | 0 | 0 | 0 | 0 | 0 |
| Main & General Contractors | 6 | 5 | 0 | 0 | 0 | 0 | 0 |
| MEP Contractors | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| Data Centers & Mission Critical | 53 | 24 | 3 | 1 | 2 | 0 | 0 |
| Consultants & Project Management | 16 | 20 | 5 | 5 | 4 | 4 | 1 |
| HVAC Manufacturers & Suppliers | 19 | 1 | 5 | 2 | 1 | 0 | 0 |
| Plumbing Manufacturers & Suppliers | 3 | 1 | 1 | 1 | 0 | 0 | 0 |
| Fire Fighting & Fire Protection | 16 | 5 | 7 | 4 | 2 | 2 | 2 |
| Facilities Management | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| District Cooling & Energy | 9 | 5 | 1 | 0 | 0 | 0 | 0 |
| Oil & Gas / EPC Contractors | 0 | 3 | 1 | 0 | 0 | 0 | 0 |

Abu Dhabi dominates long-tail discovery through DMT, while Dubai dominates the matched contractor, supplier, FM and data-center footprints. Sharjah supplies a meaningful plumbing/fire manufacturing and trading layer. Ajman and Ras Al Khaimah are visible through manufacturers, local consultants, facilities and specialist projects, but are not uniformly covered. Fujairah lacks admitted Main Contractor, HVAC and Oil & Gas rosters in these files. Umm Al Quwain lacks a DC participant and an Oil & Gas candidate; its MEP/FM/consultant coverage is often an all-emirate service claim rather than an emirate-specific employer list. No recorded district-cooling specialist is VERIFIED in Fujairah or UAQ; EtihadWE utility geography is not equivalent to a district-cooling operating market.

The DC investigator's narrower relevance-qualified emirate counts are **Dubai 67, Abu Dhabi 28, Sharjah 6, Ajman 2, Ras Al Khaimah 5, Fujairah 1 and UAQ 0**. They differ from the raw DC matrix (74 Dubai / 29 Abu Dhabi) because the latter includes unqualified and excluded hypotheses. Neither count should be silently substituted for the other.

## 4. Cross-sector findings and functional gaps

### Developers & Malls

The 150 candidates are heavily driven by MPINV's Abu Dhabi project-based developer roster: 111 source records mention Abu Dhabi, versus 24 Dubai. Tanami, selected RevenueBase previews, official developer sites and zone authorities broaden the set. Residential development has 121 candidate tags, but Real Estate Investment Groups only two, Asset Management four and Commercial Development four. All thirteen mandatory subcategories have some candidate assignment; only five have any source-VERIFIED member. Emaar, Nakheel and DAMAC Properties are the only three confirmed IDs in this unit. Independent mall operators, retail-property and asset-management employers deserve further identity/ID work rather than additional residential-directory repetition. RAKEZ, SAIF, JAFZA, KEZAD, Fujairah Free Zone, Bader Developments and Ajman developer sources give useful northern/industrial geographic leads, not a comprehensive employer census.

### Main & General Contractors

The 127-record set includes 84 sampled DMT contracting rows and UAE Contractors Association members, bringing a useful SME layer beyond the seed list. Six IDs are source-VERIFIED: ALEC construction arm, ASGC, Khansaheb Civil Engineering, BESIX, Dhabi Contracting and Al Rostamani Pegel. Candidate tagging is deepest in Specialist Construction (66), Building (58), Civil/Infrastructure (23) and Marine (13). The actual JSON has **zero** tags for Industrial Construction, Design and Build and Modular/Prefabricated Construction, even though the narrative report describes broader modular/precast observations. Follow the JSON-supported classification rather than asserting a represented mandatory bucket from prose alone. Tier 2 and Tier 3 are also unassigned. ASGC's single Tier 1 tag is its source self-description, not a comparable independently ranked tier scale. The named roster has no Ajman/Fujairah/UAQ records.

### MEP Contractors

The 121 candidates combine DMT and UAE electromechanical listings with trade profiles; 119 are pending, one is partial and MENASCO alone is source-VERIFIED. Integrated electromechanical tags (119) and Electrical Contractors (90) mask a thin specialist layer: Mechanical has two, Plumbing seven, Fire four and Testing/Commissioning four. Industrial MEP, High-Rise MEP, Building Automation/BMS and Specialist Mechanical have no candidate tags. All three tiers remain unassigned. The one Data Center MEP tag on MENASCO comes from its returned specialties, not an independently documented UAE DC contract; the MEP investigator did not add a general cross-sector DC membership. Resolve the MENASCO group versus mechanical LLC relationship before applying any group ID. The correct UAE Powermech remains partial, and the unrelated UK ID is rejected.

### Consultants & Project Management

Of 146 records, 36 have matched IDs. The long tail is a reproducible 110-row DMT sample from 851 current-dated consultancy offices; **741 additional source rows were not processed**. The sampling is purposive, not statistically representative. There are **105 records without a supported detailed subcategory**; registration as a consultancy office is not proof of architecture, MEP, QS or commissioning. Architecture, multidisciplinary, civil/structural and project management lead the classified set. Independent Engineering Consultants is empty; Claims/Disputes, Testing/Commissioning and Specialist Technical Consultancy each have one. Cost/QS, planning, controls and sustainability are thin. Global corporate-page IDs and DMT branch names must remain separately described. WSP's global and Middle East pages are distinct organization entities; KEO Group's returned ID was not matched to the Abu Dhabi KEO consultancy branch.

### HVAC Manufacturers & Suppliers

This file has 103 candidates and 29 matched IDs, with strong local duct/manufacturing, ventilation, controls and service coverage. Ductwork has 33 candidate tags / 23 source-VERIFIED tags; Local Manufacturers 22 / 20. In contrast, the broad HVAC Distributors bucket has 44 candidates but four verified members. Mandatory Cooling Towers/Dry Coolers, BMS and Authorized Dealers have no tags, and Data Center Cooling has one candidate but no source-VERIFIED member in this sector. The separate DC unit has evidenced cooling manufacturers; do not force their names into HVAC without an audited membership map. Exhibitor participation and represented-brand lists are indirect UAE links, not staffed offices, exclusive distribution or continuing stock. There is no Fujairah record. AHI Carrier, Daikin UAE/MEA, FJCare/FJ Group, Bin Dasmal entities and Leminar manufacture/trading identities need group-specific handling.

### Plumbing Manufacturers & Suppliers

The 121 records are dominated by Sanitary Ware (94), Bathroom Fixtures (92) and Distributors/Dealers (106); these are overlapping discovery tags. Only Gerab, Polyfab and Victaulic have source-VERIFIED IDs. Crucially, there are **no source-VERIFIED sanitaryware/bathroom memberships**, despite the apparent discovery depth. Plumbing Controls/Accessories is empty; Water Heaters and Interceptors each have one candidate; Water Tanks and Wastewater each two. Treatment/filtration and regional pump specialists require further primary evidence. Directory locations may describe service markets. One within-sector duplicate merge was reported before delivery, but its before/after candidate ledger is not sufficient to infer additional unique-company totals here.

### Fire Fighting & Fire Protection

The 157 candidates and 18 matched IDs include local passive-fire/firestopping specialists as well as equipment businesses. Fire Contractors (98), Alarms (49), Detection (45) and Distributors (48) dominate discovery. Passive protection (11 candidates / ten verified tags) and firestopping (eight / seven) are comparatively strong in the verified specialist subset. Water Mist is empty. Foam, Smoke Management and Fire Safety Consultancy each have only one candidate; the consultancy bucket has no verified member. No live Civil Defence approval register was matched; company marketing and the code document are not approval evidence. The existing DAFOOS aggregation combines different EST/LLC/group labels without same-identity proof and remains a candidate-group warning, not an approved legal-company merge. Similar caution applies to New Fire Engineers, City Tec and Al Shahba pre-groupings.

### Facilities Management

There are 111 candidates but **zero matched numeric IDs**, so this sector has no production selection from its own research file. IFM (42), Soft FM (38), Technical Maintenance (31), Hard FM (26) and MEP Maintenance (22) provide a useful queue. Twenty-four candidates have unassigned/unclear detailed scope. Airport FM is empty; critical FM, data-center FM and Retrofit/ESCO each have one candidate. Healthcare and hospitality remain thin. Farnek's matched public page metadata did not expose an ID; Imdaad and Emirates National FM likewise remain pending. Noble Care states that it is preparing to provide services and has zero active sites; it must not be presented as currently active. Historical Petrofac/Transfield directory labels require successor and operational checks, not speculative renames.

### District Cooling & Energy

The 91-record set includes 12 matched production-evidence candidates, led by Tabreed, Empower, Emicool, ADC and piping/plant specialists. Seventeen records contain numeric IDs, but five remain partial. Cooling Plant Contractors has 35 candidate tags, Plant O&M 22 and District Operators 12, whereas TES has two, Utility Metering two and Heat Exchangers three. Renewable Energy has no candidate assignment. Five mandatory subcategories have no source-VERIFIED member, including dedicated design, TES, heat exchangers, broad power/utility and renewables. Commercial district-cooling directory categories can overstate generic MEP firms' specialist role. PAL portfolio acquisition evidence is secondary; do not equate a purchased asset portfolio with dissolution of every corporate vehicle. ELIPS aliases are one business, while Empower itself is a distinct organization.

### Oil & Gas / EPC

The 158-record file has only four confirmed IDs (ADNOC Group, Lamprell, NMDC Energy and York General Contracting). Equipment/Suppliers (106) and Oilfield Services (56) dominate a queue partly sourced from ADIPEC and trade directories. The JSON has no Refineries or PMC/Project Controls tag. Industrial Maintenance, Fabrication, Piping, E&I and specialist commissioning are lightly represented, with zero source-VERIFIED equipment-supplier and oilfield-services memberships. Foreign exhibitors' UAE event presence is not a local office. Fujairah appears only as a directory count, not an admitted named employer; UAQ is absent. The saved EIC block for Alfa Laval itself describes Agitate Ultrasonics and links its website: quarantine that internally inconsistent mapping rather than polluting the correct Alfa Laval master. Other EIC-relative website paths also require URL normalization from actual displayed domains.

## 5. Data Centers & Mission Critical — separate ecosystem analysis

### 5.1 What the dedicated sector establishes

Keep **Data Centers & Mission Critical as one independent Target Sector**, with the entire supported ecosystem selectable in one action and individual subcategories available. Do not scatter it among general construction/equipment sectors or classify every MEP/general contractor as a DC specialist. The source JSON contains 180 records with a DC sector assignment and 27 with no sector assignment; **152** have both an admitted DC assignment and confirmed UAE relevance. The remaining records include missing IDs, unresolved UAE links, ambiguous names, acquired brands and explicit scope exclusions.

The source-VERIFIED 112 records combine operators/cloud with design/delivery and infrastructure suppliers. The sector supplies **50.0% of all source-VERIFIED sector records**, illustrating a verification imbalance rather than the DC sector's share of UAE employment. Of 140 DC records carrying retrieved IDs, 28 are not VERIFIED. Their locally generated single-company URLs must not leak into the production ID list. The Pacific Controls exception is a separate reducer-level identity correction; its saved ID is real, but it belongs to the wrong intended entity.

### 5.2 Value-chain strengths and unresolved bottlenecks

**Owners, developers, operators and cloud.** Khazna, Gulf Data Hub, DAMAC Digital, Moro, Equinix, DataVolt, du, AWS, Microsoft, Google, G42 and Core42 provide a broad matched-page base. Ownership/operating entities and hyperscaler brands should be distinguished from every related group. Core42 and G42 are different pages; DAMAC Digital's EDGNEX rename is one record, not a second operator. Retail colocation has no specific membership even though Colocation Operators is populated; the taxonomy gap is not proof that retail colocation does not exist. Corrected colocation verified membership falls by one when the false Pacific Controls match is removed.

**Construction and MEP.** The evidenced ecosystem includes ALEC-related delivery, ALEMCO, Group AMANA, Laing O'Rourke, McLaren, Jones, Core Emirates and other specialists. Page identity is critical: the DC display label ALEC currently maps to ALEC Holdings, not the construction-arm page retrieved in Main Contractors. The same domain does not justify combining their two IDs. General contractors with verified DC projects has one coded member; specialist builders and mission-critical contractors have greater breadth, but project-role evidence must stay attached to the specific entity. Procurement should distinguish a subcontractor, modular supplier and general builder rather than use an undifferentiated contractor bucket.

**Design, PMC, cost and controls.** Fourteen source-VERIFIED DC-design tags contrast with two project-management, two cost-management and one each QS, construction management and project controls. B&W, RED, AESG and other specialist evidence complements multi-disciplinary globals. A global DC service menu and UAE office can show relevant market participation, but not a specific UAE project. The Cundall source file intentionally holds DC classification back despite a confirmed ID and UAE presence. This is a valid negative gate, not a gap to fill by reputation.

**Cooling and mechanical.** CRAC/CRAH, chillers, containment, liquid cooling and regional products/services are represented through companies such as Vertiv, STULZ, Airedale, Munters, Johnson Controls, Danfoss, Güntner, EVAPCO, Grundfos, Benoit and others. Pumps/valves have one attributable member; cooling towers one, in-row cooling one and prefabricated cooling one in the relevance-qualified set. Rear-door heat exchangers remain zero. Liquid cooling has six relevance-qualified candidates but three source-VERIFIED members; immersion and direct-to-chip each have one candidate and no verified member. The 2022 ALEC DCS/Submer discussion is historic partnership evidence, not proof of an unchanged current contract. Do not count foreign cooling brands automatically as UAE subsidiaries.

**Power and backup generation.** Schneider, ABB, Siemens, Eaton, Cummins, Caterpillar, Rolls-Royce, Socomec, Riello, Delta, Al-Bahar, Jubaili and other page-level records cover UPS, backup, distribution and emergency-power roles. Transformers and dedicated Diesel Engine Manufacturers are empty as precise coded subcategories. Rolls-Royce corporate ID is not independently a verified Rolls-Royce Power Systems legal entity; similarly a distributor and the OEM are distinct employers. Fuel systems has one relevance-qualified candidate but no verified member. Generation product relationships should not become duplicate parent/brand IDs.

**Commissioning, certification and reliability.** Seven source-VERIFIED Commissioning Agents and four IST tags provide a useful specialist core (SESC, Sutton, Uptime, EPI and related services). Testing/balancing, third-party inspection and Uptime certification each have one relevance-qualified coded member. Uptime client/certification evidence is not a blanket construction-contractor credential; facility Tier certifications must not become corporate Tier rankings. Integrated systems testing, seasonal TAB and maintenance are different functions.

**BMS, EPMS, DCIM, IT and physical infrastructure.** The qualified set covers controls/monitoring, DCIM software, racks, cabling, networks, IT hardware and security with local specialists and international manufacturers. Digital Twins remains zero as a DC-specific coded membership even though general digital-twin specialties occur in a consultant's API profile; do not infer a dedicated UAE DC offering from a broad specialty list. Source-VERIFIED Network Infrastructure has two tags, Structured Cabling three, Physical Security two and Access Control one. This is not a comprehensive ELV/cybersecurity supply chain.

**Critical operations and maintenance.** Five relevance-qualified DC-FM candidates, four source-VERIFIED, contrast with one Critical Operations tag and two Specialized Mission-Critical Services candidates (one verified). General FM cannot fill this gap without DC-specific evidence. The ENGIE Gulf Data Hub five-year contract demonstrates historic O&M experience but does not prove that the term remains current in November 2026. Farnek is pending; a market commentary on its site alone should not be treated as a named critical-facility contract.

### 5.3 DC geography and project timing

The best evidenced project/office cluster is Dubai/Abu Dhabi. The source supports Northern Emirates examples: Integrated Industries' RAK factory, SESC offices, Siada's rak-1 sovereign AI cloud, and the XDS Sharjah immersion-cooled facility. XDS remains ambiguous as a company/ID despite the project evidence. Khazna's Ajman AI facility is an announced project with a future completion target: a future date must not be converted into evidence of operational completion. Fujairah is represented through a telecom-related relevance lead, not a broad local DC contractor roster. UAQ has no sufficiently attributable company/project, and UAE-wide sales were not automatically allocated there.

### 5.4 Complete mandatory DC subcategory matrix

`Qualified` below means both confirmed UAE relevance and a retained DC sector assignment in the source JSON; `Source VERIFIED` is that investigator's VERIFIED subset. Counts overlap, measure memberships, and do not sum to unique companies. The only reducer-level count adjustment shown is Pacific Controls, which affects Colocation Operators. The table preserves all **81 mandatory DC subcategories**, including explicit zeros.

| Mandatory DC subcategory | Qualified source memberships | Source VERIFIED | After Pacific quarantine |
| --- | --- | --- | --- |
| Colocation operators | 9 | 8 | 7 |
| Wholesale data center operators | 2 | 2 | 2 |
| Retail colocation | 0 | 0 | 0 |
| Hyperscale data center developers | 3 | 3 | 3 |
| Edge data center operators | 1 | 1 | 1 |
| Telecommunications operators with data centers | 2 | 1 | 1 |
| Government and enterprise data center operators | 1 | 1 | 1 |
| Cloud infrastructure operators | 5 | 5 | 5 |
| AI infrastructure providers | 5 | 4 | 4 |
| Enterprise cloud companies | 4 | 4 | 4 |
| Regional cloud service providers | 4 | 2 | 2 |
| General contractors with verified data center projects | 1 | 1 | 1 |
| Mission critical construction companies | 8 | 5 | 5 |
| Specialist data center builders | 10 | 7 | 7 |
| Modular data center providers | 3 | 2 | 2 |
| Data center HVAC contractors | 3 | 2 | 2 |
| Electrical and power contractors | 3 | 2 | 2 |
| Mechanical infrastructure contractors | 1 | 1 | 1 |
| Integrated mission critical MEP companies | 5 | 4 | 4 |
| Data center design consultants | 17 | 14 | 14 |
| Mission critical engineering | 3 | 3 | 3 |
| MEP engineering specialists | 1 | 1 | 1 |
| Architectural consultants | 2 | 1 | 1 |
| Sustainability and energy consultants | 1 | 1 | 1 |
| Project management consultancies | 2 | 2 | 2 |
| Cost management companies | 2 | 2 | 2 |
| Quantity surveying firms | 1 | 1 | 1 |
| Construction management consultants | 1 | 1 | 1 |
| Project controls specialists | 1 | 1 | 1 |
| CRAC and CRAH manufacturers | 4 | 2 | 2 |
| Chillers | 4 | 3 | 3 |
| Air handling systems | 3 | 2 | 2 |
| In-row cooling | 1 | 1 | 1 |
| Rear-door heat exchangers | 0 | 0 | 0 |
| Liquid cooling | 6 | 3 | 3 |
| Immersion cooling | 1 | 0 | 0 |
| Direct-to-chip cooling | 1 | 0 | 0 |
| Cooling towers | 1 | 1 | 1 |
| Dry coolers | 2 | 2 | 2 |
| Pumps and valves | 1 | 1 | 1 |
| Heat exchangers | 2 | 2 | 2 |
| Air containment systems | 4 | 3 | 3 |
| Prefabricated cooling infrastructure | 1 | 1 | 1 |
| UPS manufacturers | 5 | 5 | 5 |
| Battery systems | 2 | 2 | 2 |
| Transformers | 0 | 0 | 0 |
| Switchgear | 2 | 2 | 2 |
| Power distribution units | 2 | 2 | 2 |
| Busway systems | 1 | 1 | 1 |
| Electrical protection | 2 | 2 | 2 |
| Backup power systems | 2 | 2 | 2 |
| Power monitoring systems | 3 | 3 | 3 |
| Generator manufacturers | 3 | 3 | 3 |
| Diesel engine manufacturers | 0 | 0 | 0 |
| Generator distributors | 2 | 2 | 2 |
| Fuel systems | 1 | 0 | 0 |
| Emergency power specialists | 1 | 1 | 1 |
| Integrated Systems Testing | 4 | 4 | 4 |
| Commissioning agents | 7 | 7 | 7 |
| Testing and balancing | 1 | 1 | 1 |
| Uptime certification | 1 | 1 | 1 |
| Third-party inspection | 1 | 1 | 1 |
| Reliability assessment | 2 | 2 | 2 |
| Electrical and mechanical testing | 2 | 2 | 2 |
| Building management systems | 2 | 1 | 1 |
| Data center infrastructure management | 4 | 3 | 3 |
| Electrical power monitoring | 3 | 2 | 2 |
| Environmental monitoring | 2 | 2 | 2 |
| Automation and controls | 3 | 2 | 2 |
| Digital twins | 0 | 0 | 0 |
| Network infrastructure | 5 | 2 | 2 |
| Structured cabling | 4 | 3 | 3 |
| Fiber optics | 1 | 1 | 1 |
| Server racks | 7 | 6 | 6 |
| IT hardware | 11 | 6 | 6 |
| Physical security | 2 | 2 | 2 |
| Access control | 1 | 1 | 1 |
| Data center facilities management | 5 | 4 | 4 |
| Critical operations | 1 | 1 | 1 |
| Mechanical and electrical maintenance | 4 | 4 | 4 |
| Specialized mission critical service providers | 2 | 1 | 1 |

### 5.5 Highest-priority DC gap closure

Prioritize the five zero buckets (Retail Colocation, Rear-Door Heat Exchangers, Transformers, Diesel Engine Manufacturers and Digital Twins) using explicit UAE product/project attribution, not names pulled from global product lists. Next close the low-depth Fuel Systems, Critical Operations, TAB, specialist electrical/mechanical commissioning, TES interfaces, dedicated QS/project controls, access-control/physical security and northern-emirate specialist supply chain. For candidates with actual IDs but unresolved UAE/DC evidence, primary project/office/distributor proof is more useful than another API ID lookup. For ID-pending specialists such as ESAN, Petrovision, Topnet, Siada and GCC Data Center Solutions, exact entity matching and lawful numeric-ID retrieval are the gating tasks. None of these recommendations is a claim that new verifiable companies were added by this reducer.

## 6. Identity reconciliation, aliases and parent-brand collisions

The machine-readable `duplicate_decisions.json` contains conservative, evidence-backed identity consolidations, relationships, exclusions and warnings. It is **not** authority to merge every similarly named company. Exact numeric-ID matches permit AECOM, AESG, Jacobs, AtkinsRéalis, Cundall, Midea Group and SPX page-level consolidation across source files. Same-domain/trading-page evidence supports Farnek, Future Pipe, SGS, Polycon, Dutco Tennant, Daikin MEA spelling variants and SPP Pumps duplicate candidates. Official renaming supports EDGNEX → DAMAC Digital, Sudlows Consulting → Kent Data Centres, NPCC → NMDC Energy, and ELIPS legacy/current aliases. FIREX is the matched factory's trading brand, not an extra company.

Concrete non-merges are as important as approved merges:

- **ALEC Holdings ID 581258 / ALEC construction arm ID 105107045:** the same raw display name and shared alec.ae domain conceal a parent/operating-arm distinction. Relabel the DC entity to its actual returned name and preserve the relationship. Do not attach a project's construction-arm evidence indiscriminately to every group company.
- **WSP ID 222949 / WSP in the Middle East ID 3882285:** global/regional page relationship, not same-ID duplication or proof of two separately incorporated legal companies.
- **MENASCO ID 13242834 / MENASCO Mechanical Contracting LLC:** source domains differ and the LLC-to-group entity match is unresolved. The group ID is not the LLC's proven ID.
- **Daikin MEA / Daikin UAE, Midea Group / Midea Building Technologies, Bin Dasmal Group / General Trading, FJ Group / FJCare / DCServe, Tabreed / Energy Services / EPPI, Empower / ELIPS:** keep entity-specific evidence. Shared brands, parentage or distribution relationships do not constitute same-identity proof.
- **Carrier / AHI Carrier:** joint-venture/distribution relationship, not two IDs for Carrier. Leminar Industries and Leminar Air Conditioning are not automatically one employer.
- **Alfa Laval / Agitate Ultrasonics:** quarantine the inconsistent Oil & Gas source block. ID 5050 correctly matches Alfa Laval in DC/District Energy; do not merge the oil_gas website/description with it by display name.
- **Pacific Controls:** actual ID 105665 belongs to the Australian valve entity; the intended UAE DC identity remains unresolved. This is a wrong-entity match, not an invented ID.
- **DAFOOS, New Fire Engineers, City Tec and Al Shahba pre-groupings:** the sector already grouped directory variants without demonstrating that different legal forms/locations are the same business. Preserve them as unresolved candidate groups and do not count their alternative labels as verified aliases or subsidiaries.

HPE's completed Juniper acquisition is source-evidenced; it does not by itself prove the Juniper brand ceased operations. The historical/current page and ID remain unresolved in this dataset. The PAL label is an acquired asset portfolio, not an independently verified employer. SNC Lavalin Gulf Contractors' old local directory identity is not a demonstrated legal rename to the entire AtkinsRéalis group.

The previously rejected Aldar restaurant, UK Powermech, Trojan small-group, Egyptian Target Engineering, charity G42, Australian EAnD, Italian Condor and Elephant House ehdf responses must remain rejected. A successful API response, recognizable name or plausible vanity slug is not identity proof. Do not infer replacement IDs.

### 6.1 Duplicate count reporting

There are five redundant VERIFIED ID occurrences across sectors: AECOM, AESG, Jacobs, AtkinsRéalis and Midea Group. Collapsing master records while retaining both legitimate memberships removes duplicate masters but does **not** remove those five membership relationships. Eight all-status same-ID overlap groups exist when Cundall, Alfa Laval and SPX are included. The decisions file lists additional alias consolidations, some already internal to one source record; its number of merge groups is not a count of additional records removed. Do not report 24 lexical name collisions or 24 decision groups as 24 proven removed companies. The final builder must produce a before/after ledger identifying the exact source row IDs, retained master, entity IDs and preserved memberships.

## 7. Source quality, verification boundaries and maintainability

### 7.1 What was verified

Matched numeric IDs were retrieved using the legitimate company-details API or observed in legitimate public employee-search/page references. The source-VERIFIED records record intended name/page identity, UAE connection and sector evidence; the DC investigator additionally coded DC-specific scope. Saved raw responses are important audit material. A file-presence audit found **1,120 raw-evidence-path references among source-VERIFIED records**, all present, representing **302 distinct referenced files**; these include reused raw responses and saved source notes, not 302 independently audited IDs. This reducer verified availability and reviewed selected collision responses, not every source's current web status or a fresh legal registry.

The remaining 1,157 pending, 70 partial and 30 ambiguous sector records are not production-eligible under the assignment. Three historical/acquired and eight explicitly excluded records are also retained for audit rather than silently deleted. The source investigator's status is not infallible: Pacific Controls demonstrates why a reducer exception gate and record-level QA are necessary.

### 7.2 What was not verified

No authenticated LinkedIn People-search, Current Company filter-preservation or signed-in result test was performed. No universal current trading/licence/ownership audit was performed. Many official websites are absent from directory-only candidates; some API-returned websites were not separately opened. Most detailed legal forms, sizes, contractor tiers, subsidiary shares and project roles are unknown. A public page's company-verification badge does not mean this project has independently verified its UAE sector identity. A source's retrieval timestamp is not its publication date.

**1,430 of 1,492 research records (95.8%) have UNKNOWN operational status**, 59 ACTIVE_EVIDENCED and three historical/acquired. UNKNOWN is not necessarily inactive and is not proof of active operations. Keep it visible; do not convert a fresh retrieval or current classification expiry into active-trading assurance. Recent dated company evidence can support activity, but no record is a procurement prequalification or legal opinion.

### 7.3 Source-family limitations

**Government/municipal sources** support named registration/classification and broad local discovery, but DMT is Abu Dhabi-jurisdictional and was sampled. It does not independently supply every firm's service discipline or trading activity. DMT First/Second/Special classifications are not a comparable ESTITONIC contractor Tier system. Dubai/MOEI dynamic registers and Arabic-first RAK lists were not fully converted into named English company matches.

**Commercial and trade directories** provide SMEs and product/city leads, but may be stale, broad, duplicated or internally inconsistent. MPINV is project-based developer discovery; RevenueBase is a selected public preview, not its full headline totals; UAECSD/ATN/Reach/EasyUAE/Kompass and association memberships are not company licensing audits. Avoid converting source catalogue totals into discovered companies. The Alfa Laval EIC block shows that even a named event source can contain contradictory heading/body/website information.

**Events and distributor portfolios** support UAE-market engagement or an indirect local distribution link, not office presence, stock, exclusivity, active post-event operation or independently incorporated UAE subsidiaries. ADIPEC 2025 participation is historical at this cut-off; HVACR 2026 exhibitor evidence likewise has a specific event basis. Dynamic Intersec results were not exposed in extraction and did not substantiate individual fire candidates.

**Market-participant lists and company project pages** support scope and useful relationships, but forecasts and vendor lists are not a complete installed-base census. This report does not extrapolate a market revenue/MW/company count from those publications. Announced projects, historic contracts, group names and general service menus require exact attribution. Source relationships are retained with confidence notes rather than converted into current subcontracting guarantees.

**LinkedIn/company API access** was constrained by explicit 429 limits, 400/invalid username cases, empty results, public login pages and 403 challenges. The sector reports preserve failures and do not treat them as proof that no LinkedIn page exists. Most batches stopped or did not retry rate-limited requests; DC reports a later cooldown/sequential approach. This reducer made no new API calls or access-control workarounds. HVAC's first batch attempted 128 calls despite a 120-call comment; Fire's first batch queried display names rather than proper usernames. These execution caveats limit efficiency and must remain in the audit record.

## 8. Search mechanism and testing readiness

Preserve the assignment's primary mechanism: LinkedIn People search with `keywords` encoded separately and `currentCompany` containing one percent-encoded JSON array of **deduplicated numeric ID strings**. Do not concatenate hundreds of company names into Boolean keywords. Do not add a geographic filter; users apply LinkedIn's native Locations filter after opening. Global Search must be an explicit company-unrestricted mode, not an accidental fallback for an empty sector.

The public constraints research establishes that Current Company exists as a People filter and IDs are numeric, while encoding is valid at the URI/JavaScript level. It does not establish an official stable hand-built parameter contract, maximum ID count, LinkedIn URL length or result reliability. The owner's earlier prototype success is recorded in the original assignment, **not independently reproduced by this research**.

The eight representative sizes **10, 25, 50, 75, 100, 150, 200 and 250 IDs all remain untested by the search-constraints unit**. JavaScript/JSON syntax checks are not actual-company URL tests. The DC file has 140 locally encoded and decoded single-company URLs, including partial/excluded IDs; none was opened or checked in a signed-in browser. Local encoding is therefore separate from browser opening, redirect/filter preservation and actual results. The parent must generate a valid final test set; with an upper 218 distinct eligible IDs, a 250-unique-ID single-link case cannot be created from this release without additional verified companies. Repeating IDs to claim a 250-company test would be invalid.

The proposed **25 IDs / 1,800 URL characters** is a conservative starter configuration, not a proven platform limit or success guarantee. If validated batching is required, preserve all selected IDs, return all batch links with an explicit count, never truncate silently, and never revert to long company-name Boolean searches. Clipboard permission, popup handling and browser session behavior must be independently observed. A reference builder that rejects empty/blank titles does not fulfill the requested company-only empty-title behavior test; that case remains open.

## 9. Job-title library

The 685 records exceed the 300-title/variant target in total. **127 are exact source-attested strings and 558 are curated spelling/role/seniority variants anchored to a source-attested base**. Curated records are useful editorial search options, not 558 additional observed vacancy titles. Global postings were included for functionally relevant naming, and do not all attest UAE location. Titles include construction, procurement, estimation, commercial, design, project controls, commissioning, FM, data center, operations, technical sales and related support functions.

Every recommended exact-title string is a keyword query, not a native current-title or seniority filter. Short Boolean title groups contain at most four terms and remain optional; exact individual titles remain available. Vacancy expiry and varied regional conventions limit recall, and no signed-in keyword matching was tested. The title library satisfies the quantity objective with provenance disclosure, not a complete census of market naming conventions.

## 10. Evidence-based proposals for additional sectors

These are **future taxonomy/research proposals**, not newly verified company inventories. They preserve the original eleven mandatory sectors and one-action DC sector. Supporting sources below are reused from completed files; cross-memberships must be admitted individually and no new-company counts are claimed.

| Proposed sector | Why it merits independent scope | Existing evidence anchors / remaining boundary |
| --- | --- | --- |
| Electrical Infrastructure Manufacturers & Suppliers | UPS, switchgear, cabling, busway, protection and backup power are a major procurement/employer chain outside HVAC/MEP. | Schneider, ABB, Siemens, Eaton, Nexans and DC power evidence; https://www.nexans.com/electrification-solutions/markets/distribution/data-centers/ . Transformer supplier coverage remains a gap. |
| Building Automation, ELV & Smart Buildings | BMS, controls, EPMS/DCIM, access/security and digital delivery should not be forced into unrelated mechanical buckets. | Dutco portfolio and AESG specialties; https://www.dutcotennant.com/category/instrumentation-automation-and-network-monitoring/process-instrumentation/contact-level-measurement and https://aesg.com/ . DC digital-twin attribution is still unproven. |
| Water & Wastewater Infrastructure | Networks, treatment, filtration, pumping, tanks and industrial water projects span suppliers, owners and EPC. | Polyfab, Gerab, Future Pipe and Polycon source records; https://polycongulf.com/ and https://www.futurepipe.com/ . Specialist treatment EPC/utility identities need additional work. |
| Industrial, Logistics & Economic-Zone Infrastructure | Zone developers, industrial property and factory/warehouse delivery have distinct employer populations. | KEZAD, JAFZA, RAKEZ, SAIF and Fujairah Free Zone sources: https://www.kezadgroup.com/ , https://www.jafza.ae/ , https://rakez.com/ . Zone authorities must not be equated with every tenant employer. |
| AI Compute & Sovereign Cloud Infrastructure | GPU-as-a-service and sovereign cloud have specialist roles beyond physical DC construction. | The DC proposal cites https://siada.cloud/ and https://www.core42.ai/ ; Siada is ID-pending. Use as optional cross-cutting future sector without removing Data Centers. |
| Ports, Marine & Offshore Infrastructure | Marine construction, surveys and offshore delivery bridge civil infrastructure and energy but have distinct specialists. | Main-contractor marine candidates, EIWAA consultancy evidence and NMDC/Lamprell energy records; https://www.nmdc-energy.com/ . Port-owner and non-energy marine supply-chain discovery remains incomplete. |
| Transport, Airports & Aviation Infrastructure | Airport/rail owners, delivery, controls and specialist FM are not covered by general construction selection alone. | Consultant infrastructure services and WSP aviation menu; https://www.wsp.com/ and https://www.jacobs.com/locations/middle-east/united-arab-emirates . Airport FM is empty; no comprehensive transport employer inventory was built. |
| Specialist Construction, Fit-Out & Building Systems | Fit-out, facade, passive fire, modular and building-material employers deserve explicit specialist selection. | Main-contractor Fit-Out/Foundation/Steel and Fire passive-protection evidence, including https://www.saskoprime.com/passive-fire-protection-system . Modular and industrial contractor classifications still need evidence. |

Renewable Energy, Healthcare Infrastructure and ESCO/Retrofit are also plausible future sectors, but the current record-level evidence is too thin for a stand-alone verified inventory. District Energy has no Renewable Energy tag; FM has only one Retrofit/ESCO and six Healthcare tags. Present these as research opportunities, not completed market sectors. Expansion into KSA/Egypt/GCC or other markets must preserve separate headquarters, operating-country and market-presence fields; UAE event relevance is not evidence of operations in those new countries. A Global Search mode is not country-specific company coverage.

## 11. Prioritized completion and release recommendations

**First, correct identity defects and enforce production separation.** Quarantine Pacific Controls ID 105665, correct ALEC Holdings display attribution, isolate the corrupted oil_gas Alfa Laval mapping and malformed event-relative websites, and keep parent/brand/regional distinctions. Retain original source status/history and add reducer decisions rather than rewriting history. Validate exact numeric ID-to-page-to-intended entity mappings and prevent every partial/excluded URL from entering production.

**Second, close the numeric-ID bottleneck using the existing queue.** Prioritize FM and MEP, then Developers, Plumbing and Oil & Gas, especially primary-source-backed employers and local specialists rather than directory-only leads. Resume lawful API access only within provider limits, use actual source-derived public handles and stop/cool down according to the supported interface. Public employee-search metadata is usable when legitimately accessible and individually identity-matched. A no-result/429 is not a negative page-existence finding. Do not spend another large batch on guessed handles without source matching.

**Third, expand missing geography and functional evidence.** Process remaining DMT rows incrementally; use legitimate municipality/MOEI/DDA dynamic rendering and Arabic-name matching where available. Add named northern-emirate SMEs and location-specific source evidence rather than extrapolating all-UAE service language. Give specialist BMS/commissioning/DC-MEP, independent mall/asset management, water treatment, FM critical operations, DC components and oil-gas controls/QS/PMC priority. Preserve classifications only when company-level sources establish them.

**Fourth, validate the search experience owner-side.** Generate representative links from final eligible IDs, record local decoding separately from opening, post-redirect Current Company preservation and signed-in results, test exact/short-Boolean/empty-title and duplicate behavior honestly, and determine a validated batch policy. Mark unavailable tests NOT_TESTED; do not claim an unlimited one-link sector search.

**Finally, reconcile the integrated package.** The parent must produce normalized JSON/CSV/workbook/manifest counts, a before/after duplicate ledger, evidence links, stable IDs and separate pending/excluded tables. All expected package outputs and ZIP integrity are outside this reducer's delivery and must be checked by the parent. This reducer supplies the synthesis, decisions and successful/failure inventory; it does not certify that the final Excel, production JSON or ZIP already passes the original package acceptance tests.

A defensible release statement is: **“Evidence-backed UAE engineering/construction company-search dataset with substantial research backlog, uneven sector coverage and owner-side LinkedIn search validation pending.”** It is not “1,000 verified companies,” “all UAE employers,” “all sectors comprehensive,” or “search capacity validated.”

## 12. Acceptance status against the original brief

| Requirement | Synthesis assessment |
| --- | --- |
| All 11 independently researched sectors | Eleven successful files exist with distinct sector source work; comprehensive breadth is NOT established. Sampling, geographic and specialist gaps remain. |
| Meaningful internal subcategories | Taxonomy names are available, but numerous zero buckets and 156 unassigned detailed-scope records remain across Consultants/DC/FM. See Appendix A; zeros are not manufactured memberships. |
| Complete separately structured Data Centers ecosystem | Separate sector and all 81 mandatory names can be retained; complete coverage is NOT achieved. Five zero buckets, eight source-VERIFIED zero buckets and narrow geography. |
| Substantial searchable expansion beyond ~140 entries | 224 source-VERIFIED sector records before normalization, at most 223 after the mandatory quarantine. This is not a net-new comparison to the owner baseline: its actual old dataset was not supplied for overlap reconciliation. |
| 1,000 unique verified companies | NOT achieved; 219 distinct source-VERIFIED IDs / at most 218 after quarantine are page counts, not certified legal-company counts. |
| Genuine IDs and traceable evidence | Saved raw evidence supports the source pool, but a wrong-entity Pacific Controls exception must be removed. Remaining final ID/entity QA is required. |
| Correct duplicates/parents and pending separation | Conservative reducer decisions delivered; normalization and post-merge QA still belong to parent. Source group pre-aggregation warnings remain. |
| Current Company mechanism preserved | Supplied reference mechanism/configuration retained; no long company Boolean replacement or automatic geography. |
| Search scalability investigated | Public/static constraints documented; no established LinkedIn maximum and all representative signed-in tests remain open. |
| Downloadable normalized JSON/CSV/XLSX/ZIP and integration guide | Not adjudicated by this reducer; final package build and cross-format count tests required. |
| 300-title objective | Quantity met: 685 total, transparently 127 source-attested and 558 editorial variants; keyword behavior untested. |
| Future international expansion | Architecture recommendations preserve country markets separately; no new country employer census was researched. |

## Appendix A. All-sector mandatory subcategory gaps

Candidate and VERIFIED coverage below use exact mandatory names against the actual JSON tags. No tag means an explicit coverage/classification gap, not absence of the business activity in the UAE. A firm can have multiple tags. The DC detailed matrix appears in section 5.4.

### Developers & Malls

Mandatory buckets: 13. Candidate-populated: 13. Source-VERIFIED-populated: 5. Records with no detailed subcategory: 0.

| Mandatory subcategory | All candidate records | Source VERIFIED records |
| --- | --- | --- |
| Major Real Estate Developers | 12 | 3 |
| Government and Government-Related Developers | 7 | 0 |
| Residential Developers | 121 | 1 |
| Commercial Developers | 4 | 0 |
| Hospitality and Mixed-Use Developers | 7 | 0 |
| Master Developers | 13 | 3 |
| Industrial and Logistics Developers | 5 | 0 |
| Shopping Mall Owners | 13 | 1 |
| Shopping Mall Operators | 14 | 1 |
| Retail Property Groups | 17 | 0 |
| Asset Management Companies | 4 | 0 |
| Real Estate Investment Groups | 2 | 0 |
| Free-Zone and Economic-Zone Developers | 6 | 0 |

### Main & General Contractors

Mandatory buckets: 18. Candidate-populated: 13. Source-VERIFIED-populated: 7. Records with no detailed subcategory: 0.

| Mandatory subcategory | All candidate records | Source VERIFIED records |
| --- | --- | --- |
| Tier 1 Main Contractors | 1 | 1 |
| Tier 2 Main Contractors | 0 | 0 |
| Tier 3 General Contractors | 0 | 0 |
| Building Construction Contractors | 58 | 6 |
| High-Rise Construction Contractors | 12 | 3 |
| Residential Construction Contractors | 14 | 1 |
| Commercial Construction Contractors | 16 | 2 |
| Hospitality Construction Contractors | 1 | 1 |
| Civil and Infrastructure Contractors | 23 | 3 |
| Roads and Transportation Contractors | 7 | 0 |
| Industrial Construction Contractors | 0 | 0 |
| Design and Build Contractors | 0 | 0 |
| Modular and Prefabricated Construction | 0 | 0 |
| Marine Construction Contractors | 13 | 0 |
| Foundation and Geotechnical Contractors | 4 | 0 |
| Structural Steel Contractors | 1 | 0 |
| Specialist Construction Contractors | 66 | 0 |
| Fit-Out and Interior Contractors | 4 | 0 |

### MEP Contractors

Mandatory buckets: 15. Candidate-populated: 8. Source-VERIFIED-populated: 4. Records with no detailed subcategory: 0.

| Mandatory subcategory | All candidate records | Source VERIFIED records |
| --- | --- | --- |
| Tier 1 MEP Contractors | 0 | 0 |
| Tier 2 MEP Contractors | 0 | 0 |
| Tier 3 MEP Contractors | 0 | 0 |
| Integrated Electromechanical Contractors | 119 | 1 |
| Mechanical Contractors | 2 | 0 |
| HVAC Installation Contractors | 9 | 1 |
| Plumbing and Drainage Contractors | 7 | 0 |
| Electrical Contractors | 90 | 0 |
| Fire Protection Contractors | 4 | 0 |
| Industrial MEP Contractors | 0 | 0 |
| High-Rise MEP Contractors | 0 | 0 |
| Data Center MEP Contractors | 1 | 1 |
| Building Automation and BMS Contractors | 0 | 0 |
| Testing and Commissioning Contractors | 4 | 1 |
| Specialist Mechanical Contractors | 0 | 0 |

### Consultants & Project Management

Mandatory buckets: 19. Candidate-populated: 18. Source-VERIFIED-populated: 18. Records with no detailed subcategory: 105.

| Mandatory subcategory | All candidate records | Source VERIFIED records |
| --- | --- | --- |
| Architecture | 25 | 20 |
| Civil and Structural Engineering | 19 | 14 |
| MEP Design Consultants | 9 | 9 |
| Multidisciplinary Engineering | 22 | 21 |
| Infrastructure Engineering | 11 | 10 |
| Project Management Consultants | 21 | 19 |
| Programme Management | 5 | 5 |
| Construction Management | 12 | 10 |
| Cost Consultancy | 4 | 4 |
| Quantity Surveying | 5 | 5 |
| Commercial and Contracts Management | 2 | 2 |
| Claims and Dispute Resolution | 1 | 1 |
| Project Controls | 3 | 3 |
| Planning and Scheduling | 2 | 2 |
| BIM and Digital Engineering | 6 | 6 |
| Sustainability and Energy | 2 | 2 |
| Testing and Commissioning | 1 | 1 |
| Specialist Technical Consultancy | 1 | 1 |
| Independent Engineering Consultants | 0 | 0 |

### HVAC Manufacturers & Suppliers

Mandatory buckets: 22. Candidate-populated: 19. Source-VERIFIED-populated: 18. Records with no detailed subcategory: 0.

| Mandatory subcategory | All candidate records | Source VERIFIED records |
| --- | --- | --- |
| Chillers | 4 | 3 |
| AHUs and FAHUs | 2 | 2 |
| FCUs | 2 | 2 |
| DX and Packaged Units | 3 | 1 |
| VRF and VRV Systems | 2 | 2 |
| Ventilation Fans | 11 | 8 |
| Air Distribution | 4 | 2 |
| Dampers and Louvers | 5 | 5 |
| Ductwork | 33 | 23 |
| Pumps | 3 | 3 |
| Hydronic Valves | 3 | 2 |
| Heat Exchangers | 3 | 2 |
| Cooling Towers and Dry Coolers | 0 | 0 |
| HVAC Controls | 11 | 9 |
| BMS | 0 | 0 |
| Insulation | 5 | 3 |
| Refrigeration | 7 | 5 |
| Data Center Cooling | 1 | 0 |
| HVAC Distributors | 44 | 4 |
| Authorized Dealers | 0 | 0 |
| Local Manufacturers | 22 | 20 |
| HVAC Service and Maintenance Companies | 23 | 18 |

### Plumbing Manufacturers & Suppliers

Mandatory buckets: 18. Candidate-populated: 17. Source-VERIFIED-populated: 9. Records with no detailed subcategory: 0.

| Mandatory subcategory | All candidate records | Source VERIFIED records |
| --- | --- | --- |
| Pipes and Fittings | 31 | 3 |
| Water Supply Systems | 5 | 0 |
| Drainage Systems | 12 | 1 |
| Plumbing Valves | 9 | 2 |
| Water Pumps and Booster Systems | 4 | 1 |
| Water Tanks | 2 | 0 |
| Water Heaters | 1 | 0 |
| Water Treatment | 3 | 1 |
| Filtration Systems | 3 | 0 |
| Sanitary Ware | 94 | 0 |
| Bathroom Fixtures | 92 | 0 |
| Floor Drains | 9 | 1 |
| Interceptors and Separators | 1 | 0 |
| Sewage and Wastewater Systems | 2 | 0 |
| Irrigation | 3 | 1 |
| Plumbing Controls and Accessories | 0 | 0 |
| Local Manufacturers | 14 | 1 |
| Distributors and Authorized Dealers | 106 | 1 |

### Fire Fighting & Fire Protection

Mandatory buckets: 20. Candidate-populated: 19. Source-VERIFIED-populated: 18. Records with no detailed subcategory: 0.

| Mandatory subcategory | All candidate records | Source VERIFIED records |
| --- | --- | --- |
| Fire Protection Contractors | 98 | 13 |
| Fire Fighting Equipment Manufacturers | 5 | 2 |
| Fire Pumps | 7 | 4 |
| Sprinkler Systems | 5 | 4 |
| Fire Valves | 2 | 2 |
| Hydrants and Hose Reels | 2 | 2 |
| Fire Alarm Systems | 49 | 9 |
| Fire Detection | 45 | 5 |
| Clean Agent Suppression | 3 | 3 |
| Gas Suppression Systems | 5 | 4 |
| Foam Systems | 1 | 1 |
| Water Mist Systems | 0 | 0 |
| Passive Fire Protection | 11 | 10 |
| Firestopping | 8 | 7 |
| Smoke Management | 1 | 1 |
| Emergency Lighting | 5 | 4 |
| Life Safety Systems | 2 | 2 |
| Fire Safety Consultancy | 1 | 0 |
| Testing and Certification | 4 | 3 |
| Authorized Distributors | 48 | 1 |

### Facilities Management

Mandatory buckets: 17. Candidate-populated: 16. Source-VERIFIED-populated: 0. Records with no detailed subcategory: 24.

| Mandatory subcategory | All candidate records | Source VERIFIED records |
| --- | --- | --- |
| Integrated Facilities Management | 42 | 0 |
| Hard FM | 26 | 0 |
| Soft FM | 38 | 0 |
| Technical Maintenance | 31 | 0 |
| HVAC Maintenance | 11 | 0 |
| MEP Maintenance | 22 | 0 |
| Building Operations | 7 | 0 |
| Property and Asset Management | 5 | 0 |
| Critical Facilities Management | 1 | 0 |
| Data Center FM | 1 | 0 |
| Hospital and Healthcare FM | 6 | 0 |
| Airport FM | 0 | 0 |
| Hospitality FM | 4 | 0 |
| Energy Management | 10 | 0 |
| Retrofit and ESCO Services | 1 | 0 |
| Smart Facilities Management | 8 | 0 |
| Specialist Maintenance Contractors | 20 | 0 |

### District Cooling & Energy

Mandatory buckets: 15. Candidate-populated: 14. Source-VERIFIED-populated: 10. Records with no detailed subcategory: 0.

| Mandatory subcategory | All candidate records | Source VERIFIED records |
| --- | --- | --- |
| District Cooling Developers | 5 | 2 |
| District Cooling Operators | 12 | 3 |
| District Cooling EPC Contractors | 6 | 2 |
| District Cooling Design Consultants | 4 | 0 |
| Cooling Plant Contractors | 35 | 3 |
| Chiller Manufacturers | 4 | 2 |
| Pump and Hydronic Systems | 11 | 4 |
| Thermal Energy Storage | 2 | 0 |
| Heat Exchangers | 3 | 0 |
| Utility Metering | 2 | 1 |
| Energy Management | 6 | 1 |
| ESCO Companies | 2 | 1 |
| Power and Utility Companies | 8 | 0 |
| Renewable Energy | 0 | 0 |
| Plant Operations and Maintenance | 22 | 6 |

### Oil & Gas / EPC Contractors

Mandatory buckets: 22. Candidate-populated: 20. Source-VERIFIED-populated: 12. Records with no detailed subcategory: 0.

| Mandatory subcategory | All candidate records | Source VERIFIED records |
| --- | --- | --- |
| Oil and Gas Owners and Operators | 5 | 1 |
| National Oil Companies | 1 | 1 |
| Upstream | 3 | 1 |
| Midstream | 2 | 1 |
| Downstream | 7 | 1 |
| Offshore Engineering | 1 | 1 |
| Onshore Engineering | 1 | 1 |
| EPC and EPCM Contractors | 21 | 2 |
| Industrial Construction | 1 | 0 |
| Pipeline Contractors | 1 | 1 |
| Petrochemical Companies | 2 | 0 |
| Refineries | 0 | 0 |
| Mechanical and Piping Contractors | 3 | 1 |
| Electrical and Instrumentation Contractors | 3 | 0 |
| Fabrication Companies | 3 | 2 |
| Oilfield Services | 56 | 0 |
| Engineering Consultants | 10 | 0 |
| PMC and Project Controls | 0 | 0 |
| Commissioning | 1 | 1 |
| Industrial Maintenance | 2 | 0 |
| Marine and Offshore Services | 29 | 0 |
| Equipment Manufacturers and Suppliers | 106 | 0 |

## Appendix B. Research input inventory and traceability

The machine-readable `workflow_inventory.json` preserves all thirteen successful research units and an empty failures list. A successful unit means an artifact was returned; it does not mean its target or full verification protocol passed. The sector JSON is the record-level evidence authority, the sector Markdown supplies methods/limitations, and the reducer decisions supply additional identity safeguards.

Primary input paths are `/home/ubuntu/estitonic_work/sector_research/{sector_id}.json` and corresponding `.md`, plus `job_titles.json`, `job_titles_report.md`, `search_constraints.json` and `search_constraints.md`. Evidence paths are under each sector's `{sector_id}_evidence/`. `synthesis_reconciliation.json` is the deterministic diagnostic, not a production company database; `duplicate_decisions.json` is the adjudication handoff, not a permission to promote every candidate.

### Selected evidence anchors reused in this synthesis

- DMT engineering register: https://pages.dmt.gov.ae/en/Engineering-Firms ; UAE Contractors Association: https://www.uaecontractors.org/membership-list.php .
- Developer discovery: https://www.mpinv.ae/developers and https://www.tanamiproperties.com/Developers ; selected mall previews and official MAIR/Dubai Holding sources are retained in developers.json.
- DC market participants: https://www.arizton.com/market-reports/united-arab-emirates-data-center-market , https://www.mordorintelligence.com/industry-reports/united-arab-emirates-data-center-construction-market/companies and the cooling/power participant pages cited in data_centers.json. These do not establish exhaustive coverage.
- Specialist DC evidence: https://core-group.me/mission-critical-data-centres/ , https://www.sescgroup.ae/data-centre-commissioning , https://btlme.com/precision-cooling-units/ , https://www.grundfos.com/us/about-us/cases/grundfos-integrated-pump-solutions-adeptly-address-space-constraints-in-a-uae-data-centre and https://www.dosteen.com/case-studies/khazna-data-center-dubai .
- Northern-emirate project evidence: https://www.datacenterdynamics.com/en/news/uae-based-xds-inaugurates-1mw-immersion-cooled-data-center/ and https://www.datacenterdynamics.com/en/news/data-center-opened-inside-the-uaes-innovation-city/ .
- Ajman announcement, not completion: https://www.g42.ai/resources/news/khazna-announces-uaes-first-ai-optimized-data-center-and-largest-its-portfolio .
- District-energy regulations: https://www.doe.gov.ae/en/Legislation-and-Compliance/Economic-Regulations/District-Cooling and https://rsbdubai.gov.ae/en/regulating-efficient-cooling . Regulatory context is not company-specific approval.
- Event evidence with limitations: https://www.the-eic.com/Events/Exhibitions/ADIPEC2025/MeetOurExhibitors and https://exhibitors.hvacr-world.com/hvacr-world-2026/Exhibitor .
- Public filter/ID guidance: https://www.linkedin.com/help/linkedin/answer/a525054 and https://www.linkedin.com/help/linkedin/answer/a415420/associate-your-linkedin-company-id-with-the-linkedin-job-board-faqs .

**Reducer scope:** synthesis of completed evidence only, deterministic reconciliation and conservative identity adjudication. No item-level research rerun, no new LinkedIn lookup, no authenticated account access, no website redesign, and no unsupported claim of comprehensive market coverage.


## Release boundaries

The database is platform-independent and prepared for future integration into the owner’s personal professional website. No website was built, redesigned, published or integrated, and no public announcement was made. Unknown size, legal identity detail, ownership and contractor classifications remain null or explicitly unknown. This is not a legal corporate registry.

The normalized tables, consolidated production file and supplied Excel/CSV all derive from one build. Company IDs in searches are deduplicated numeric strings. LinkedIn keyword search is not a native seniority/current-title filter. Users set location manually on LinkedIn.

## How to close remaining gaps

Prioritize pending candidates with established UAE presence and correct official pages. Retrieve numeric IDs by accessible page metadata, an authoritative company reference or the legitimate organizational-data API, then identity-match each returned entity. Add evidence rather than changing status alone. Expand underrepresented emirates using municipality classifications, free-zone directories, procurement lists and named project supply chains. Recheck acquired or renamed businesses before promotion. Preserve the internal identity registry and evidence history on future updates.
