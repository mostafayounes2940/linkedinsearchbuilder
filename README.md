# LinkedIn Search Builder — Mostafa Younes

Private project workspace for a future free networking tool on Mostafa Younes's personal website (NOT ESTITONIC). UAE first. No public deployment yet.

## Start here
- [AGENTS.md](AGENTS.md): instructions for every AI coding/research agent.
- [CLAUDE.md](CLAUDE.md): Claude entry point.
- [Project specification](docs/PROJECT_SPEC.md): UX, decisions and search mechanism.
- [Current status](docs/STATUS.md): baseline and outstanding work.
- [Manus Phase 2](docs/MANUS_PHASE_2.md): research and verification acceptance criteria.
- [Archive instructions](research/README.md): original research files and versioning.
- [Change log](CHANGELOG.md).

## Goal
Select a job title and a target sector; all verified companies in that sector are selected by default. Copy a search link or open LinkedIn People Search. Optional company/subcategory exclusions. Select location inside LinkedIn, not in this tool. No credentials or automated outreach.

The original company-name Boolean approach failed as it grew. The owner confirmed that the numeric Current Company filter approach worked for 27 company/group labels. Larger filter capacity is still unconfirmed.

Manus v1.0.0 reports 217 verified companies, 218 IDs, 223 sector memberships and 1,473 master records. Target: 1,000+ verified unique companies if evidence supports it. Phase 2 is outstanding. Do not call the dataset complete or publish yet.

This repository is the shared project handoff, not an always-running agent. Future agents require authorized GitHub access. Keep research evidence, decisions and status up to date in commits.

## Private HTML preview
[Download index.html](index.html) and open locally. See [preview instructions](docs/PREVIEW.md). Always use the latest main version. Research preview only; no deployment.

## Latest preview (v1.2.0)
[Open live builder](https://mostafayounes2940.github.io/linkedinsearchbuilder/). 485 unique companies, 486 numeric IDs, 521 sector memberships; [audit](data/releases/v1.2.0/AUDIT.md). Earlier counts above are historical. This is a research preview, not comprehensive coverage. Approved design retained.

## v1.3.0 expansion branch
18 additional evidenced sector memberships and optional manual lossless search batches. See [audit](data/releases/v1.3.0/AUDIT.md). No new unique IDs; authenticated validation outstanding. Main remains unchanged until reviewed.

## V1.4.0 mixed coverage — expansion PR
844 total company records: 485 inherited exact-ID companies, 359 directory-listed names without confirmed IDs; 939 sector memberships, all 11 sectors expanded. Name-only keyword searches separate from exact filters. See [audit](data/releases/v1.4.0/AUDIT.md). Main deployment unchanged; real LinkedIn/browser testing outstanding.
