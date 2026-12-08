# Project status — 2026-12-08

Phase: data research and verification; website integration deferred. Manus research version 1.0.0 dated 2026-11-30; Phase 2 requested, updated package not yet received.

## Baseline as reported by Manus (not independent live verification)
1,473 normalized records; 217 production companies; 218 production LinkedIn IDs; 223 sector memberships; 1,256 outside production. 21.7% of minimum target. Signed-in testing unavailable to Manus. Owner previously tested 27 labels successfully. 

| Sector | Discovered | Production memberships | Historical prototype entries (reported, not fully reverified) |
|---|---:|---:|---:|
| Developers & Malls |150|3|31|
| Main Contractors |127|6|15|
| MEP Contractors |121|1|12|
| Data Centers |207|111|28|
| Consultants & PMC |146|36|8|
| HVAC |103|29|11|
| Plumbing |121|3|6|
| Fire |157|18|5|
| FM |111|0|7|
| District Cooling |91|12|10|
| Oil & Gas |157|4|7|

Do not sum discovered sector counts as unique companies. Historical numbers are diagnostic only. Verify actual counts from production JSON on import.

## Major blockers
- MEP, FM, developers, plumbing, oil & gas, main contractors weak; prioritize verification, not more pending names.
- Previous prototype IDs were not provided to Manus v1.0; reconcile historical leads independently.
- ALEMCO cross-sector duplicate/missing MEP binding identified in prior review; confirm against actual master and fix only with identity/membership evidence. Check other overlapping entities (Grundfos, Carrier, Victaulic, WSP, etc.).
- Manus report quarantined Pacific Controls ID 105665 (Australian valve business, wrong entity for intended UAE DC company); retain exclusion.
- 741 further DMT consultancy rows noted unprocessed; uneven geographic coverage.
- Signed-in search capacity unknown; do not impose 25 as a verified limit.
- This bootstrap documents work; original binary archive and data upload status is tracked in research/README.md. Do not assume they have been committed.

## Next work
Receive Manus v1.1.0 ZIP; archive v1.0.0 and v1.1.0 intact; validate schemas and compare evidence, counts, memberships, historical leads and regressions. Create audit report; test full-sector links with owner. Build card after database acceptance. Website and public launch later.

## Private preview
Owner requested a standalone HTML preview while research continues. index.html now generated from v1.0.0, not an approved public release. 888 core assertions executed; browser UI and signed-in search tests pending. See docs/PREVIEW.md.

## Public preview UI
GitHub Pages enabled by owner. Compact bilingual redesign committed; research v1.0.0 remains incomplete. No change to verification counts. Browser and profile destination validation outstanding.

## Logo refinement
Theme-aware LinkedIn mark: original vector geometry retained, removed white backing, neutral blue-grey on dark and LinkedIn blue on light; compact low-contrast tile. Minor text contrast/readability and mobile touch-target refinements. Clear stale copy confirmation when generated URL changes. Original data, profile image/link and search core preserved. 888 core assertions passed; UI JavaScript parses. Actual browser visual and signed-in LinkedIn tests not run.

## Approved workspace layout
Owner approved visual reference: centered Comfortaa hero, branded header with real avatar, icon-led compact stats, aligned two-column builder and how-it-works timeline, explicit title-only global action, footer status. Zain RTL and light mode retained; single column under 820px, mobile actions stack. Original dataset, core and existing UI JavaScript unchanged; 888 core assertions passed, static element references and syntax verified. No actual browser screenshot comparison or authenticated LinkedIn tests in this environment. The approved visual is a guide, not a pixel-perfect asset.


## 2026-12-08 — v1.1.1 public preview data
# v1.1.1 release audit — 2026-12-08

Source: owner-supplied UAE_LINKEDIN_SEARCH_DATABASE_V1.1.0_FINAL.zip. Archive SHA-256 e4e08be0b3f7d6727c8bf2c2ac06d85a480f2424e02e2ef769105682235c1783; production JSON SHA-256 045adefa9c201dc90b72027bb2e752a496c79801604ad9d92657b41df1cc4076. Archive integrity check passed (2,432 entries); source examined locally. No raw evidence snapshots or contacts republished to public repository.

Source reports 1,482 master records, 466 searchable companies, 467 unique LinkedIn IDs, 481 sector memberships, 684 titles and 273 subcategories. All 217 former company keys retained with unchanged names and primary IDs. Taxonomy and titles exactly unchanged versus nested previous release. All 467 entity records link to an ID evidence record containing the numeric ID; this is structural verification, not independent confirmation of every claim. All 249 new records transferred with FNV-1a fingerprint db9cf98f and expected sector totals. MENASCO membership updated and ALEMCO membership added exactly as source. Two memberships have no subcategories in source (Carrier, Trane HVAC), still searchable at sector level.

v1.1.1 adds 19 independently researched sector memberships (existing source IDs) and 0 subcategory enrichments. No new numeric ID asserted. See sector-evidence.json. 1,016 nonproduction records remain outside searchable database; no inferred IDs. 534 additional unique companies needed for original 1,000 goal. Some source market relevance is event-exhibitor based, not UAE permanent office proof. LinkedIn capacity and signed-in results remain untested. No claim of exhaustive coverage.

|Sector|v1.0.0|v1.1.0|v1.1.1|
|---|---:|---:|---:|
|Developers & Malls|3|51|51|
|Main & General Contractors|6|23|28|
|MEP Contractors|1|8|11|
|Data Centers & Mission Critical|111|136|136|
|Consultants & Project Management|36|40|42|
|HVAC Manufacturers & Suppliers|29|48|52|
|Plumbing Manufacturers & Suppliers|3|17|20|
|Fire Fighting & Fire Protection|18|30|30|
|Facilities Management|0|18|19|
|District Cooling & Energy|12|27|28|
|Oil & Gas / EPC Contractors|4|83|83|

Core assertions: 894 baseline import, 894 enriched release. Preserve all selected IDs, existing UI and avatar. Browser interaction and signed-in tests outstanding. Public preview only. Original ZIP remains with owner, not committed.


## v1.2.0 current preview — supersedes older counts
# v1.2.0 — independent verification closure
Date 2026-12-08. Based on v1.1.1 (all 466 Manus production companies plus 19 cross-sector additions). Review of original ZIP found 23 non-search-eligible LinkedIn entity records with confirmed numeric ID evidence. Promote 19 distinct company identities using those source IDs and independently checked UAE/activity evidence; 21 new memberships. This is evidence-backed expansion, not re-fetching numeric IDs directly from LinkedIn. Remaining four entity records: MOD Mission Critical (UAE evidence not established), Isnaad (showcase page rather than ordinary employer, filter behavior unverified), Raqmiyat (specific DC evidence insufficient in this pass), Midea Building Technologies (additional ID of existing Midea Group, separate entity/filter decision pending). No guessing, no direct new numeric-ID discovery. Source archive remains offline because public repo should not contain raw snapshots/contacts. No verification status assigned to remaining 997 master records outside preview without adequate evidence. See promotion-evidence.json and prior audit.

| Sector | v1.0.0 | Manus v1.1.0 | v1.1.1 | v1.2.0 |
|---|---:|---:|---:|---:|
|Developers & Malls|3|51|51|51|
|Main & General Contractors|6|23|28|28|
|MEP Contractors|1|8|11|12|
|Data Centers & Mission Critical|111|136|136|147|
|Consultants & Project Management|36|40|42|42|
|HVAC Manufacturers & Suppliers|29|48|52|58|
|Plumbing Manufacturers & Suppliers|3|17|20|21|
|Fire Fighting & Fire Protection|18|30|30|31|
|Facilities Management|0|18|19|20|
|District Cooling & Energy|12|27|28|28|
|Oil & Gas / EPC Contractors|4|83|83|83|

Unique companies 485, unique numeric IDs 486, sector memberships 521. 684 job titles and 273 subcategories unchanged. 515 unique companies short of 1,000 target. Source archive structural audit in v1.1.1. Review of specific gaps is not independent re-verification of every original ID. Some companies are international manufacturers/partners with UAE market relevance, not necessarily a separate local employing entity. User applies location on LinkedIn. 894 core assertions, generated HTML data equality passed. Signed-in actual LinkedIn filter behavior and desktop/mobile rendering remain untested. Approved UI preserved.

## v1.3.0 expansion branch
485 unique companies, 486 inherited IDs, 539 sector memberships (18 new, including five MEP). 894 existing + 1048 expansion assertions passed in JS isolate. No new ID verified; 8 MEP candidates pending. Original v1.1.0 ZIP/backlog unavailable in this session. See [audit](../data/releases/v1.3.0/AUDIT.md). Browser and signed-in LinkedIn tests outstanding; main unchanged.

## v1.4.0 — owner-authorized mixed coverage PR
844 total records (485 exact-ID, 359 directory-listed name-only), 939 memberships, 684 titles, 273 subcategories. All 11 sectors expanded in this pass. MEP 100 (17 exact-ID, 83 name-only). No new IDs verified; full Manus backlog unavailable. Name search is approximate and separately labeled. 2,534 assertions executed in JS isolate, UI syntax and generated data equality passed; no signed-in or interactive visual tests. Main unchanged. See [audit](../data/releases/v1.4.0/AUDIT.md).

## UI v1.5.0 — unified search plan and workspace polish (data v1.4.0)
Primary actions cover every selected company: exact-only opens/copies native LinkedIn URL, mixed or name-only shows one complete search plan and copies a portable version-bound URL. Name/ID links stay separate; manual navigation, no automatic tab burst. Compact selection encoding uses included or excluded stable IDs, validates title/sector/database version and fails closed. Consistent surface radii and spacing, centered CSS chevrons, profile text-only hover, shared card hover and footer alignment. Data unchanged (844 records, 485 exact-ID, 359 name-only). 894 + 1048 + 574 + 133 JavaScript assertions executed, static element references, UI syntax and embedded dataset verified. Actual visual and authenticated LinkedIn tests outstanding.

## UI v1.5.1 — card motion
Add desktop hover lift (stats 5px, workspace 3px), subtle entrance motion and button lift, with reduced-motion override and no movement while builder dropdown is expanded. No dataset, search core or company categorization change. 2,649 core assertions re-executed; generated HTML data equality and UI syntax checked. Visual browser test not performed.

## UI v1.5.2 / data v1.4.1 — consultant gaps and motion-only hover
Consultants expanded 70 to 102; 8 inherited exact-ID cross-sector memberships and 24 new sourced names without IDs. 868 total company records. SSH Design, Parsons, Egis, Ramboll and other entries added; Aurecon Middle East acquired by Zutari in 2020, existing Aurecon DC record preserved but not promoted to consultants. Unclear spoken name Crane not guessed. Existing v1.4.0 shared plans restore original selections. Card hover only lifts and returns; no colored border or shadow changes. 4443 JS assertions executed, generated HTML data equality and UI syntax checked. No authenticated LinkedIn/browser visual validation.

## UI v1.5.3 — direct search and neutral card elevation
Owner requested direct primary search and details below. Native LinkedIn anchor opens the full exact-ID selection when present; name-only selections open the first name search, with remaining links explicitly shown under Search details. Copy retains shareable full selection and individual links option. Neutral shadow and hover lift use any-hover and mouse/pen pointer events, with reduced-motion handling and no accent glow; footer restructured as aligned responsive surface. Dataset v1.4.1 unchanged. 4587 JS assertions executed; static UI syntax, references, and embedded dataset checked. No browser visual or signed-in search validation.

## UI v1.6.0 — approved Floating Card design system
Owner selected Floating Card: stats lift 8px, main cards 5px, 280ms easing with neutral natural shadows, no glow and no nested movement. Buttons 180ms hover/press and external arrow movement, dropdown 220ms slide/fade and aligned arrow, checkbox feedback 150ms, details entrance 250ms, theme colors 250ms, staggered entrance 350ms using independent translate property, reduced-motion override. Shared 1160px grid, refined hierarchy/spacing and flat aligned footer, mobile and RTL rules retained. Data v1.4.1 and search core untouched. 4587 JS assertions executed; generated data equality, UI syntax and DOM references checked. Visual browser tests and signed-in LinkedIn tests not executed.

## UI 1.6.1 / data 1.4.2 — coverage and display hardening
928 company records (60 added), 1074 memberships, 14 sectors. Added electrical, BMS, and testing sectors; existing IDs retained, new names directory-listed without confirmed IDs. Source evidence and possible aliases separately recorded. Shared links from v1.4.0 and v1.4.1 preserve selections. Initial theme set before paint; content is never hidden by entrance animation; visible error fallback; static chevrons remain aligned even with reduced-motion setting. 6583 JS assertions executed; UI syntax and embedded data checked. Blank dark-mode report not reproduced; authenticated LinkedIn and full live browser tests pending. Personal website integration and public launch remain separate.

## UI v1.7.0 — automatic search batches and visit counter
Removed footer entirely. Replaced advanced settings with deterministic batches: up to 25 numeric IDs (keep company IDs together, prefer URL length <=1800), then up to 3 name-only companies per search. Primary button opens batch 1 natively, numbered links cover every selected company, Copy preserves full selection; no automatic tab burst. Defaults are conservative heuristics, not validated LinkedIn limits. Dark mode neutral shadow strengthened, 8px stats/5px main lift maintained, reduced-motion respected. Public page-hit badge via hits.sh, no keys, no query/selection data sent, only on Pages host, no fake count on failure; counts requests not unique visitors, may include repeat requests/bots and be affected by caching/blockers. Data v1.4.2 and all titles preserved. 7004 JS assertions executed; UI syntax, DOM references, data checked. Actual badge rendering and signed-in LinkedIn result completeness not validated.

## UI 1.7.1 — paired direct actions and compact automatic batches
Every batch has matching Copy Search Link and Search LinkedIn buttons, each using the same native URL. No separate batch-one primary or configuration selectors. Copy all links remains optional. Numeric groups use up to 27 IDs, based on prior owner-confirmed 27 labels, not an official LinkedIn limit. Name groups use up to 5 names with a provisional five-operator budget reduced by title operators; consumer Boolean cap is unpublished (https://www.linkedin.com/help/linkedin/answer/a524411). These defaults require signed-in validation and do not guarantee results. All selected records represented once; dataset unchanged. 7004 core assertions; browser QA updated.

## UI 1.7.2 — public launch counter and bilingual guide
Owner accepted current paired batch search; search core and dataset unchanged. New independent counter namespace public-launch-20261208 starts without prior preview hits, first successful recorded request may display 1. Transparent number-only Hits SVG using invisible label, light/dark CSS, compact privacy link, unavailable fallback dash; no synthetic counts. External SVG font cannot be guaranteed identical to Comfortaa; actual hosted badge visual not verified, and no live launch counter request made by QA. How it works now gives five bilingual steps and explains exact vs name and full batch coverage. 7004 JS assertions executed; static UI and data checks passed. Signed-in LinkedIn coverage remains unverified.
