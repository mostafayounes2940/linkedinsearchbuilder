# Research archive and source of truth

Original Manus v1.0.0 attachments are stored under [releases/v1.0.0/original/](releases/v1.0.0/original/). The SHA-256 manifest records all five original attachment hashes; three files have been uploaded and their Git blob hashes match the original attachments exactly.

| Original | Status |
|---|---|
| linkedin_search_database.json | Stored, byte-identical (Git blob hash compared); JSON parses, 217 companies / 218 entities / 223 memberships |
| Platform-independent integration guide.md | Stored, byte-identical (Git blob hash compared) |
| UAE LinkedIn Search Database — market research report.md | Stored, byte-identical (Git blob hash compared) |
| UAE_LINKEDIN_SEARCH_DATABASE_FINAL.zip | Pending binary import; owner attachment available in original chat |
| UAE_Company_Master_Database.xlsx | Pending binary import; owner attachment available in original chat |

The ZIP contains 510 archive entries (including possible directory entries), approximately 44 MB uncompressed. The chat GitHub connection cannot transfer those original binary attachments directly. Do not claim the ZIP, workbook or full extracted package is already committed. The JSON is the as-delivered Manus production candidate, not independently approved for public release. Read the market report and status first.

## Import remaining originals (next authorized agent or owner)
- Obtain the exact ZIP and workbook from the owner; copy them into original/ without renaming or modifying them.
- Verify SHA-256 for all originals against releases/v1.0.0/SHA256SUMS.txt.
- Inspect archive paths, symlinks, secrets and sensitive content before extracting; reject traversal/absolute paths. Extract to releases/v1.0.0/package/ without modifying originals. Review before committing expanded sources. Do not publish credentials, private personal data or data lacking redistribution rights.
- Compare standalone files against corresponding archive members by hash. Record discrepancies instead of silently replacing. Keep v1.0.0 immutable and preserve all evidence. Store future v1.1.0 originals under their own release directory with a separate manifest.
- After audit, promote the approved production dataset under data/ and update docs/STATUS.md and CHANGELOG.md. Do not overwrite original research.

Historical prototype leads in [historical_id_leads.tsv](historical_id_leads.tsv) are 141 sector/company labels with candidate IDs from earlier chat. They are not production evidence. Independently verify every binding, including affiliated IDs and sector relevance. The chat prototype itself was not a repository source file; its accepted behavior is documented in docs/PROJECT_SPEC.md.

Keep this repository private. The future public tool should expose only the approved, necessary company and title data. No website deployment now.
