# v1.1.1 release audit — 2026-12-08

Source: owner-supplied UAE_LINKEDIN_SEARCH_DATABASE_V1.1.0_FINAL.zip. Archive SHA-256 e4e08be0b3f7d6727c8bf2c2ac06d85a480f2424e02e2ef769105682235c1783; production JSON SHA-256 045adefa9c201dc90b72027bb2e752a496c79801604ad9d92657b41df1cc4076. Archive integrity check passed (2,432 entries); source examined locally. No raw evidence snapshots or contacts republished to public repository.

Source reports 1,482 master records, 466 searchable companies, 467 unique LinkedIn IDs, 481 sector memberships, 684 titles and 273 subcategories. All 217 former company keys retained with unchanged names and primary IDs. Taxonomy and titles exactly unchanged versus nested previous release. All 467 entity records link to an ID evidence record containing the numeric ID; this is structural verification, not independent confirmation of every claim. All 249 new records transferred with FNV-1a fingerprint db9cf98f and expected sector totals. MENASCO membership updated and ALEMCO membership added exactly as source. Two memberships have no subcategories in source (Carrier, Trane HVAC), still searchable at sector level.

v1.1.1 adds 19 independently researched sector memberships (existing source IDs) and 0 subcategory enrichments. No new numeric ID asserted. See sector-evidence.json. 1,016 nonproduction records remain outside searchable database; no inferred IDs. 534 additional unique companies needed for original 1,000 goal. Some source market relevance is event-exhibitor based, not UAE permanent office proof. LinkedIn capacity and signed-in results remain untested. No claim of exhaustive coverage.

|Sector|v1.0.0|v1.1.0|v1.1.1|
|---|---:|---:|---:|
|Developers & Malls|3|51|51|
|Main & General Contractors|6|23|28|
|MEP Contractors|1|8|11|
|Data Centers & Mission Critical|111|136|136|
|Consultants & Project Management|36|40|42|
|HVAC Manufacturers & Suppliers|29|48|52|
|Plumbing Manufacturers & Suppliers|3|17|20|
|Fire Fighting & Fire Protection|18|30|30|
|Facilities Management|0|18|19|
|District Cooling & Energy|12|27|28|
|Oil & Gas / EPC Contractors|4|83|83|

Core assertions: 894 baseline import, 894 enriched release. Preserve all selected IDs, existing UI and avatar. Browser interaction and signed-in tests outstanding. Public preview only. Original ZIP remains with owner, not committed.