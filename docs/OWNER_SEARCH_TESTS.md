# Owner signed-in LinkedIn test protocol

No large-selection limit has been verified. Owner confirmed earlier 27 company/group labels work; exact ID count may be higher. Manus v1.0.0 did static tests only. Test 10, 25, 50, 75, 100, 150, 200, 250+ verified IDs where available; test the whole sector before considering batches. Record selected company labels and unique IDs separately.

For each case record database version, title query, sector, intended unique IDs, URL and encoded length, browser/account context without credentials, date, whether URL opens, redirect, retained Current Company names/count and any mismatch, results behavior, outcome and notes. Empty results alone do not prove filters were rejected. Confirm retained filters independently. Test duplicate IDs, custom title, short Boolean title groups, zero selection, individual and group exclusion. Check desktop and mobile. Do not put geoUrn in links.

Status: outstanding. No verified 25-ID/1800-character cap. Only introduce explicit lossless batching if evidence requires it. Never silently truncate or revert to long company-name Boolean strings. No automatic outreach.

## Optional manual fallback (v1.3.0)
If full link loses filters, expand View generated URL, choose batch size and open each link manually. Confirm retained filters and that the union equals intended IDs. Batch size is not a confirmed LinkedIn limit. Full link remains default.
