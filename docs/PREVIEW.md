# Open the private builder
Download [index.html](../index.html) from the current main branch using GitHub's Download raw file button, then open it locally in a browser. Or pull main and double-click index.html. It is self-contained, with no server or API token needed. Internet and LinkedIn sign-in are needed for searches. GitHub's file viewer is not a hosted running page; old downloads do not automatically update.

For AI agents: on 'open LinkedIn Search Builder', fetch current main, read AGENTS.md and the preview manifest, present the latest committed index.html or open it using an authorized environment. Do not reconstruct stale chat data. After edits regenerate and commit the preview, source, docs and status. Private repo requires authorization; no permanent background agent access.

## Maintenance
Source: app/preview-source.json points to the immutable Manus v1.0.0 release; app/core.mjs and app/ui.js implement the logic; app/template.html is the layout. Run node scripts/build.mjs and node scripts/test.mjs. Update manifest only after reviewing the next data release. The output embeds a minimal UI projection, not private evidence files. Preview is not approval for public launch.

## Validation
888 assertions passed in the JS execution environment against the actual GitHub dataset, using the same core functions embedded in the generated HTML. Covers 11 sectors, keys, membership hierarchy, full URL roundtrip, deduplication, individual and group selection, global explicit search, special-character encoding and invalid inputs. Browser UI and signed-in LinkedIn tests were not executed. Full-sector links include all selected IDs, with capacity warning; no silent truncation. FM has no verified eligible companies in v1.0.0.

No public hosting or personal website integration.

## Visual update — ESTITONIC-inspired
Use Comfortaa and Zain via Google Fonts with local system fallback (no copied private font assets). Dark palette and gradient reference the ESTITONIC website design, with optional persistent light mode. Custom searchable job picker, sector picker, rounded cards, mobile inline menus, keyboard navigation, and a header link to the owner's public LinkedIn profile. Avatar initials are a temporary fallback pending an owner-provided photograph; no copied or unverified image. Business logic and embedded research data unchanged. GitHub Pages is now owner-enabled; public preview is not a final data release. UI reference/embedded data checks only; browser testing pending.

## Compact bilingual UI
Owner supplied portrait on 2026-12-08; embed only a small square WebP avatar, not the full original. Keep existing LinkedIn profile URL; owner should confirm destination. LinkedIn mark uses the Bootstrap Icons LinkedIn path in brand blue, source https://github.com/twbs/icons/blob/main/icons/linkedin.svg (MIT). No affiliation implied. Single aligned 880px shell, compact spacing, responsive scrolling when needed. English/Arabic switch persists, RTL with Zain, translations for UI and main sectors, original English job titles/company names/technical subcategories retained for search fidelity. Four-step guide and explicit global search. Dataset unchanged. 888 core assertions passed; UI syntax parsed. Browser/mobile visual and live LinkedIn tests remain pending.

## Theme-aware logo polish
Theme-aware LinkedIn mark: original vector geometry retained, removed white backing, neutral blue-grey on dark and LinkedIn blue on light; compact low-contrast tile. Minor text contrast/readability and mobile touch-target refinements. Clear stale copy confirmation when generated URL changes. Original data, profile image/link and search core preserved. 888 core assertions passed; UI JavaScript parses. Actual browser visual and signed-in LinkedIn tests not run.

## Owner-approved workspace layout
Owner approved visual reference: centered Comfortaa hero, branded header with real avatar, icon-led compact stats, aligned two-column builder and how-it-works timeline, explicit title-only global action, footer status. Zain RTL and light mode retained; single column under 820px, mobile actions stack. Original dataset, core and existing UI JavaScript unchanged; 888 core assertions passed, static element references and syntax verified. No actual browser screenshot comparison or authenticated LinkedIn tests in this environment. The approved visual is a guide, not a pixel-perfect asset.


Current data: v1.1.1 sanitized frontend projection. Read data/releases/v1.1.1/AUDIT.md. UI unchanged. Raw archive remains offline.


Latest v1.2.0 preview uses 485 companies and 521 memberships; see data/releases/v1.2.0/AUDIT.md. No further Manus request required; independently maintain verification backlog. No UI change.

## UI v1.6.0 — approved Floating Card design system
Owner selected Floating Card: stats lift 8px, main cards 5px, 280ms easing with neutral natural shadows, no glow and no nested movement. Buttons 180ms hover/press and external arrow movement, dropdown 220ms slide/fade and aligned arrow, checkbox feedback 150ms, details entrance 250ms, theme colors 250ms, staggered entrance 350ms using independent translate property, reduced-motion override. Shared 1160px grid, refined hierarchy/spacing and flat aligned footer, mobile and RTL rules retained. Data v1.4.1 and search core untouched. 4587 JS assertions executed; generated data equality, UI syntax and DOM references checked. Visual browser tests and signed-in LinkedIn tests not executed.
