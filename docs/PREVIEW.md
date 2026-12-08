# Open the private builder
Download [index.html](../index.html) from the current main branch using GitHub's Download raw file button, then open it locally in a browser. Or pull main and double-click index.html. It is self-contained, with no server or API token needed. Internet and LinkedIn sign-in are needed for searches. GitHub's file viewer is not a hosted running page; old downloads do not automatically update.

For AI agents: on 'open LinkedIn Search Builder', fetch current main, read AGENTS.md and the preview manifest, present the latest committed index.html or open it using an authorized environment. Do not reconstruct stale chat data. After edits regenerate and commit the preview, source, docs and status. Private repo requires authorization; no permanent background agent access.

## Maintenance
Source: app/preview-source.json points to the immutable Manus v1.0.0 release; app/core.mjs and app/ui.js implement the logic; app/template.html is the layout. Run node scripts/build.mjs and node scripts/test.mjs. Update manifest only after reviewing the next data release. The output embeds a minimal UI projection, not private evidence files. Preview is not approval for public launch.

## Validation
888 assertions passed in the JS execution environment against the actual GitHub dataset, using the same core functions embedded in the generated HTML. Covers 11 sectors, keys, membership hierarchy, full URL roundtrip, deduplication, individual and group selection, global explicit search, special-character encoding and invalid inputs. Browser UI and signed-in LinkedIn tests were not executed. Full-sector links include all selected IDs, with capacity warning; no silent truncation. FM has no verified eligible companies in v1.0.0.

No public hosting or personal website integration.
