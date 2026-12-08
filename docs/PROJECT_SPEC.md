# Product specification and decision record

## Purpose
A free, independent professional networking utility for engineers and job seekers. Future host: Mostafa Younes's personal professional website (mostafa-younes.com was the intended name; confirm actual deployment domain before integration). Not ESTITONIC. Initial market UAE; data model allows future countries. Not affiliated with LinkedIn.

## Accepted UX
Responsive clean card, desktop and mobile. Main selectors: Job Title (predefined groups, exact titles and custom title) and Target Sector. Display selected company count. Select all eligible companies automatically. Expand sector subcategories and individually select/deselect companies; one canonical company selection shared across overlapping subcategories. Select all/clear all optional. One Copy Search Link and one Search LinkedIn button for the selected sector. Keep controls compact. User signs in to LinkedIn separately, pastes URL into browser address bar (not search text box) or clicks Search LinkedIn, then chooses Locations inside LinkedIn. Global title-only search can be optional; it is not a sector-specific company directory and does not automatically apply industry. No country selector, no required configuration, no automated connections.

## Search decision
Long company-name Boolean strings repeatedly failed. A direct People Search URL using numeric IDs succeeded on the owner's account, first with 15 and then 27 company/group labels (some mapped to multiple IDs). This is evidence of a working approach, not proof every ID was correct or of unlimited filter capacity.

    https://www.linkedin.com/search/results/people/?keywords=%22Estimation%20Manager%22&currentCompany=%5B%22110553%22%2C%22163334%22%5D

Generate: base + encodeURIComponent(jobTitleQuery) + '&currentCompany=' + encodeURIComponent(JSON.stringify(uniqueCompanyIds)). IDs are numeric strings, deduplicated. Quote exact titles, keep grouped Boolean title queries short. Keyword matching is not a verified native current-title or seniority filter. No geoUrn parameter. Explicit global search omits currentCompany; empty company selection must not silently become global.

One sector = one full selection URL preferred. Test 10/25/50/75/100/150/200/250+ IDs, redirects, retained filters and actual results while signed in. 25 IDs/1800 characters are Manus precautionary fallback defaults, not known LinkedIn limits. If necessary, use transparent lossless batches, never silently discard IDs.

## Required sectors and initial research targets
| Sector | Target memberships |
|---|---:|
| Developers & Malls | 150+ |
| Main & General Contractors | 250+ |
| MEP Contractors | 250+ |
| Data Centers & Mission Critical | 150+ |
| Consultants & Project Management | 150+ |
| HVAC Manufacturers & Suppliers | 150+ |
| Plumbing Manufacturers & Suppliers | 150+ |
| Fire Fighting & Fire Protection | 100+ |
| Facilities Management | 150+ |
| District Cooling & Energy | 60+ |
| Oil & Gas / EPC Contractors | 150+ |

1,710 target memberships before deduplication, not a census. Goal 1,000+ unique verified companies (prefer 1,500–2,000 if evidence permits). Research all seven emirates, local SMEs and international companies with evidence of UAE relevance. Other sectors may be proposed but not replace mandatory 11.

Data Centers is one independent sector with 13 parent groups: owners/developers/operators; hyperscalers/cloud; main contractors/design-build; MEP/critical infrastructure; engineering/design consultants; PMC/cost/controls; cooling/mechanical; electrical/UPS/power; generators/backup power; testing/commissioning/certification; BMS/EPMS/DCIM; IT/physical infrastructure; critical operations and maintenance. Detailed subcategories under these groups; require evidence of DC activity, not generic competence.

## Data architecture
Static frontend-ready JSON; no backend necessary for initial scope. One master canonical company identity; separate LinkedIn entity/page records, sector/subcategory memberships, evidence, country markets, job titles, version manifest. Store raw research and pending candidates separately; production gate requires identity, numeric ID, UAE relevance and membership evidence. Multi-ID parent/affiliate relations require individual validation. Preserve sources and last-verified dates. Do not equate page IDs with legal companies. Cross-sector duplicates share verified IDs only where company identity and sector evidence match.

## Release gates
1. Preserve and ingest original research release.
2. Audit and improve data; reconcile historic prototype leads and close verification backlog.
3. Test static URL logic and signed-in actual behavior with owner.
4. Build and test standalone card against approved dataset.
5. Integrate with personal site design only after owner approval.
6. Public launch with accurate coverage statement and instructions.

## 2026-12-08 owner-approved mixed coverage (supersedes ID-only eligibility)
Retain exact currentCompany search for all previously confirmed numeric IDs. Add UAE directory-listed name-only companies with source and category, no invented ID, clear status. All selected by default; exact link and additional separate keyword links cover the union. Name keyword searches use (title) AND (quoted name or short OR group), default one name per link, optionally two or three. No claim of native current employer matching or complete results; verify employer and UAE location in LinkedIn. Copy all links includes both modes. Existing main design and manual exact-ID fallback retained. Distinguish listed names from verified IDs in statistics, evidence and reporting.

## UI v1.5.3 — direct search and neutral card elevation
Owner requested direct primary search and details below. Native LinkedIn anchor opens the full exact-ID selection when present; name-only selections open the first name search, with remaining links explicitly shown under Search details. Copy retains shareable full selection and individual links option. Neutral shadow and hover lift use any-hover and mouse/pen pointer events, with reduced-motion handling and no accent glow; footer restructured as aligned responsive surface. Dataset v1.4.1 unchanged. 4587 JS assertions executed; static UI syntax, references, and embedded dataset checked. No browser visual or signed-in search validation.

## UI 1.6.1 / data 1.4.2 — coverage and display hardening
928 company records (60 added), 1074 memberships, 14 sectors. Added electrical, BMS, and testing sectors; existing IDs retained, new names directory-listed without confirmed IDs. Source evidence and possible aliases separately recorded. Shared links from v1.4.0 and v1.4.1 preserve selections. Initial theme set before paint; content is never hidden by entrance animation; visible error fallback; static chevrons remain aligned even with reduced-motion setting. 6583 JS assertions executed; UI syntax and embedded data checked. Blank dark-mode report not reproduced; authenticated LinkedIn and full live browser tests pending. Personal website integration and public launch remain separate.

## UI v1.7.0 — automatic search batches and visit counter
Removed footer entirely. Replaced advanced settings with deterministic batches: up to 25 numeric IDs (keep company IDs together, prefer URL length <=1800), then up to 3 name-only companies per search. Primary button opens batch 1 natively, numbered links cover every selected company, Copy preserves full selection; no automatic tab burst. Defaults are conservative heuristics, not validated LinkedIn limits. Dark mode neutral shadow strengthened, 8px stats/5px main lift maintained, reduced-motion respected. Public page-hit badge via hits.sh, no keys, no query/selection data sent, only on Pages host, no fake count on failure; counts requests not unique visitors, may include repeat requests/bots and be affected by caching/blockers. Data v1.4.2 and all titles preserved. 7004 JS assertions executed; UI syntax, DOM references, data checked. Actual badge rendering and signed-in LinkedIn result completeness not validated.

## UI 1.7.1 — paired direct actions and compact automatic batches
Every batch has matching Copy Search Link and Search LinkedIn buttons, each using the same native URL. No separate batch-one primary or configuration selectors. Copy all links remains optional. Numeric groups use up to 27 IDs, based on prior owner-confirmed 27 labels, not an official LinkedIn limit. Name groups use up to 5 names with a provisional five-operator budget reduced by title operators; consumer Boolean cap is unpublished (https://www.linkedin.com/help/linkedin/answer/a524411). These defaults require signed-in validation and do not guarantee results. All selected records represented once; dataset unchanged. 7004 core assertions; browser QA updated.
