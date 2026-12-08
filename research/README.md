# Research archive

Preserve original release files byte-for-byte in research/releases/v1.0.0/original/ and future versions in corresponding folders. The current handoff includes extracted-text copies of the Manus integration guide and market research report under v1.0.0 (not claimed byte-identical to uploads). Original archive, Excel and production JSON should be imported from owner attachments; check actual paths before assuming any exist.

Original supplied filenames:
- UAE_LINKEDIN_SEARCH_DATABASE_FINAL.zip
- UAE_Company_Master_Database.xlsx
- linkedin_search_database.json
- Platform-independent integration guide.md
- UAE LinkedIn Search Database — market research report.md

Extract archive into research/releases/v1.0.0/package/ after checking safe paths; preserve original ZIP as well. Compute SHA-256 manifest for originals and compare duplicate standalone files to package. Never silently edit original research. Store approved production dataset separately under data/ only after audit. Archive next version similarly; keep changelog and evidence. Verify source/publication rights before any public release. Repo remains private.

Historical prototype leads in historical_id_leads.tsv are supplied only for reconciliation, not production. Some IDs are group or subsidiary pages; validate each binding. Do not silently promote. The original interactive chat UI was not a repository source file. Its accepted behavior is documented in PROJECT_SPEC.md.
