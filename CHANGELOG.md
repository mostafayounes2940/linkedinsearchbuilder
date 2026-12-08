# Changelog

## 2026-12-08 — repository bootstrap
- Document purpose, accepted UX, working URL design, Manus v1.0.0 baseline and Phase 2 requirements.
- Add AGENTS.md, CLAUDE.md, Copilot instructions, research archive conventions, 141 historical company-sector leads for independent reconciliation.
- Preserve exact original Manus production JSON, market report and integration guide; compare Git blob hashes to owner attachments, store SHA-256 manifest for all five originals.
- JSON parses: 217 companies, 218 entities, 223 memberships. Original ZIP and XLSX binary import remains pending.
- Add owner signed-in testing protocol. No new independently verified IDs, deployment, website implementation or signed-in test claims.

## Manus v1.0.0 — 2026-11-30 (reported)
217 verified companies / 218 IDs / 223 memberships. 1,473 master records. Target not reached; signed-in capacity not tested. Phase 2 pending.

## 2026-12-08 — private preview
Standalone HTML, reusable source, versioned data manifest and build/test scripts. 888 core assertions passed. Browser UI and authenticated LinkedIn tests remain pending. No deployment.

## 2026-12-08 — ESTITONIC-inspired interface
Comfortaa/Zain, dark cyan/blue visual system, light theme, responsive custom pickers, profile link with temporary initials. Preserve exact dataset and URL core. Browser visual testing pending.

## 2026-12-08 — compact bilingual UI
Unified width, reduced vertical spacing, removed Free Professional Tools, added owner-provided cropped avatar and LinkedIn brand mark, English/Arabic switch, RTL, four-step guide. No data or URL core changes. 888 core assertions passed; UI syntax parsed.

## 2026-12-08 — logo and usability polish
Theme-aware LinkedIn mark: original vector geometry retained, removed white backing, neutral blue-grey on dark and LinkedIn blue on light; compact low-contrast tile. Minor text contrast/readability and mobile touch-target refinements. Clear stale copy confirmation when generated URL changes. Original data, profile image/link and search core preserved. 888 core assertions passed; UI JavaScript parses. Actual browser visual and signed-in LinkedIn tests not run.

## 2026-12-08 — approved workspace layout
Owner approved visual reference: centered Comfortaa hero, branded header with real avatar, icon-led compact stats, aligned two-column builder and how-it-works timeline, explicit title-only global action, footer status. Zain RTL and light mode retained; single column under 820px, mobile actions stack. Original dataset, core and existing UI JavaScript unchanged; 888 core assertions passed, static element references and syntax verified. No actual browser screenshot comparison or authenticated LinkedIn tests in this environment. The approved visual is a guide, not a pixel-perfect asset.

- Match approved logo contrast: white lettering inside the blue LinkedIn mark in both themes.

## 2026-12-08 — v1.1.1
Import all 466 source companies and 467 IDs; independently expand sector memberships with recorded URLs. Keep original identifiers and approved workspace. Public-safe projection, no raw evidence or contacts. 894 core assertions passed.

## 2026-12-08 — v1.2.0
Recover 19 distinct companies from nonproduction entity evidence and confirm UAE/activity scope from public sources. Add 21 memberships. Current totals 485 / 486 IDs / 521 memberships; 894 assertions passed. No live ID re-fetch or signed-in tests.

## 2026-12-08 — v1.3.0 expansion branch
18 evidenced sector additions, optional manual lossless batch links, unchanged company IDs and taxonomy; no new numeric IDs. See release audit. Main unchanged pending review.

## 2026-12-08 — v1.4.0 mixed coverage branch
359 new directory-listed names, 400 new memberships; total 844 company records and 939 memberships, including 100 MEP entries (17 exact-ID and 83 name-only). 485 exact-ID companies retained. Separate name keyword links and copy-all action, all selected by default; exact search unchanged. 2,534 JS assertions passed; UI syntax and embedded data checks passed; browser/signed-in tests outstanding. No new numeric IDs verified. Source sampling, not exhaustive.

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
