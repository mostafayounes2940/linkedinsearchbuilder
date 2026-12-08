# Instructions for AI agents

Owner: Mostafa Younes. Project: LinkedIn Search Builder. This repository is the persistent project context, not a deployed application.
 
## Start every session
1. Read README.md, this file, docs/PROJECT_SPEC.md, docs/STATUS.md and CHANGELOG.md.
2. Read docs/MANUS_PHASE_2.md and research/README.md before touching data. Inspect actual repository contents and current git status; do not assume uploaded artifacts exist.
3. Reconcile the newest Manus release against prior releases, not against a guessed dataset. Record blockers and evidence. Do not restart the project or discard valid work.
4. Update STATUS and CHANGELOG after meaningful work; commit small, traceable changes. Leave a handoff explaining what was tested, not tested, changed and remains.

## Non-negotiable
- Owner's personal website, not ESTITONIC; no website changes, public launch, deployment or visibility changes without owner instruction.
- UAE first. Two main selectors: Job Title and Target Sector; all verified companies selected by default. Optional individual/subcategory deselection. Copy Search Link and Search LinkedIn. No country selector; apply location on LinkedIn.
- Numeric LinkedIn Current Company filters, not long company-name Boolean expressions. No login credentials, outreach automation, rate-limit circumvention or undisclosed scraping.
- Preserve one search per entire sector wherever supported; never silently truncate. A fallback may use lossless batches only with explicit user-facing notice when necessary.
- Company identity, ID evidence, market relevance, and sector membership are distinct verification gates. Never guess IDs or treat historical leads as confirmed. Preserve stable internal IDs and record merge/alias mappings. Only evidenced memberships and verified entity IDs are eligible for selection.
- Never claim live LinkedIn tests from static encoding checks. Owner has confirmed 27 company/group labels work; larger capacity is unknown.
- Preserve original research releases; validate newer versions before promoting. Do not overwrite originals or commit credentials, personal profile exports, tokens or proprietary secrets.
- Use a branch/PR for substantive changes after initial bootstrap; no force pushes. Do not merge unrelated changes.

## Definition of done
Test schema, IDs, foreign keys, deduplication, sector coverage, cross-sector bindings, lossless URL encoding and full selection. Record before/after counts, evidence and unresolved risks. Signed-in tests must be recorded separately. Do not claim the 1,000-company target is reached unless actually verified.

## Open the builder
Fetch latest main and use committed index.html on owner requests to open the builder. See docs/PREVIEW.md. Rebuild and test after changes; commit the source, generated preview and documentation together. Never reconstruct stale chat data. Preview does not constitute public release approval.
