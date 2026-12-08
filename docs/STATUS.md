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
