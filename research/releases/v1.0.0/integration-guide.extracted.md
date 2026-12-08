# Platform-independent integration guide

Owner: Mostafa Younes. This document describes future integration into any frontend, including the owner’s personal professional website. No website implementation, publication or integration occurred in this assignment.

## Load the consolidated database

Fetch `production/linkedin_search_database.json` as a static JSON asset. Check `database_version`, `last_updated`, `market_coverage` and `data_quality_metadata`. Load only this production file for selectable companies; the master and pending CSV are research outputs, not selectable data. The consolidated file contains its own companies, entities, memberships, taxonomy, title library, search configuration and record-level evidence.

Use `company_id` as the stable frontend key. Never use a display name, array position or LinkedIn numeric ID as the internal record key. Preserve `data/identity_registry.json` when updating names so renamed businesses retain identity. Retain previous releases and evidence snapshots; append changes to `data/company_verification_history.json` on future verification updates rather than overwriting the only audit record.

```js
const db = await fetch('/assets/linkedin_search_database.json').then(r => {
  if (!r.ok) throw new Error('Database unavailable');
  return r.json();
});
const companyById = new Map(db.companies.map(c => [c.company_id, c]));
const entityByCompany = new Map();
for (const e of db.company_linkedin_entities) {
  if (!e.search_eligible || e.verification_status !== 'VERIFIED') continue;
  const ids = entityByCompany.get(e.company_id) ?? [];
  ids.push(e.linkedin_company_id);
  entityByCompany.set(e.company_id, ids);
}
```

## Populate titles, sectors and subcategory cards

Sort titles by professional function and seniority or alphabetically, using `display_name` as the label and `title_id` as the value. Use `recommended_search_keyword` for the default exact-title keyword search. Alternative variants and optional short Boolean expressions are choices, not an automatic hundreds-of-title Boolean expression. A keyword match can occur anywhere LinkedIn considers searchable; it is not a verified native current-title or seniority filter.

Sort categories by `display_order`; show `name_en` or the provided Arabic sector display name. Subcategories link to `category_id` and optional `parent_subcategory_id`. Data centers is one independent sector with 13 selectable parent groups. A group’s company set is the union of its descendants and any directly assigned companies. Keep zero-company branches as disabled explanatory empty states or hide them with an explicit coverage note; never pad them with irrelevant companies.

When a sector is chosen, collect its eligible memberships, then set `selectedCompanyIds` to all unique internal company IDs in that sector. Store selection once per company, not once per card or membership. The same company can appear in several subcategories without generating duplicate IDs. Show a simple checked/unchecked/mixed state for subcategory selection, based on the union of its company IDs. Deselecting a company updates all its occurrences. If a subcategory is deselected, remove all of its companies from the shared selection set, even if also visible elsewhere; the UI must reflect the resulting mixed states. Re-selecting the subcategory restores its companies. This explicit company-level rule avoids inconsistent overlap behavior.

```js
function companiesInSector(db, sectorId, market = 'AE') {
  return [...new Set(db.company_sector_memberships
    .filter(m => m.category_id === sectorId && m.production_eligible
      && m.market_codes.includes(market))
    .map(m => m.company_id))];
}
let selectedCompanyIds = new Set(companiesInSector(db, selectedSectorId));
function setCompany(id, checked) {
  checked ? selectedCompanyIds.add(id) : selectedCompanyIds.delete(id);
}
function setSubcategory(companyIds, checked) {
  for (const id of companyIds) setCompany(id, checked);
}
function linkedInIdsForSelection(selectedIds) {
  return [...new Set([...selectedIds].flatMap(id => entityByCompany.get(id) ?? []))];
}
```

## Minimal Current Company search URL function

```js
export function buildLinkedInSearchUrl(jobTitleQuery, companyIds, {globalSearch = false} = {}) {
  if (typeof jobTitleQuery !== 'string') throw new TypeError('Title query must be a string');
  if (!Array.isArray(companyIds)) throw new TypeError('Company IDs must be an array');
  const ids = [...new Set(companyIds.map(id => {
    if (typeof id !== 'string' || !/^[1-9][0-9]*$/.test(id)) {
      throw new TypeError('LinkedIn company IDs must be verified numeric strings');
    }
    return id;
  }))];
  if (!globalSearch && ids.length === 0) throw new Error('Select at least one verified company');
  const base = 'https://www.linkedin.com/search/results/people/?';
  const keywordPart = 'keywords=' + encodeURIComponent(jobTitleQuery);
  return base + keywordPart + (globalSearch ? '' : '&currentCompany=' +
    encodeURIComponent(JSON.stringify(ids)));
}
```

Deduplicate the LinkedIn entity IDs, not only company names. Empty-company selection must display an error, not silently become Global Search. Global Search is an explicit user choice; it uses title keywords without `currentCompany` and does not claim country-specific company coverage. Do not include `geoUrn`, locations, country parameters or company-name Boolean keywords. Users apply Locations in LinkedIn.

## Search capacity and lossless batching

No reliable authenticated company-filter maximum is established by this release. `owner_validated_max_company_ids` and `owner_validated_max_url_characters` are null. The 25-ID / 1,800-character fallback defaults are precautionary configuration choices, not LinkedIn guarantees. Until the owner validates larger arrays, offer visibly numbered fallback links and an explicitly unvalidated complete-selection link; never silently discard companies.

Build batches greedily under both configured ID-count and URL-character limits. Check the encoded URL length, not the raw JSON length. If even one ID plus the selected title exceeds the limit, reject with an explanatory error rather than dropping it. Verify that the union of all batch ID arrays equals the original unique selection and that each ID appears once. Keep the same title query for every batch. Prefer one complete-sector search only when signed-in tests support its size. Do not revert to long Boolean company expressions.

The supplied `search_builder.js` is an ES module. Its defensive production functions require nonempty title keywords; the blank-title URL in the validation file is a separate exploratory encoding test, not a supported default UI flow.

```js
import {buildCompanySearchLinks, buildGlobalSearchUrl} from './search_builder.js';
const links = buildCompanySearchLinks({
  keywords: selectedTitle.recommended_search_keyword,
  companyIds: linkedInIdsForSelection(selectedCompanyIds),
  maxIds: db.search_configuration.fallback_max_company_ids,
  maxUrlChars: db.search_configuration.fallback_max_url_characters,
});
// Show index/total and an Open / Copy button for each returned link.
const globalUrl = buildGlobalSearchUrl({keywords: selectedTitle.recommended_search_keyword});
```

Open or copy links only on a direct user gesture. Numbered batch buttons are preferable to automatically opening many tabs, which browsers may block.

```js
await navigator.clipboard.writeText(url); // secure context; handle denied access with visible fallback
const opened = window.open(url, '_blank', 'noopener,noreferrer');
// If blocked, show an ordinary clickable link; never require account credentials.
```

## Owner testing before public launch

Use `validation/search_url_test_cases.json` for 10, 25, 50, 75, 100, 150, 200 and 250-ID cases when available, plus duplicate, empty-title, exact-title and short-Boolean cases. While signed in to your own LinkedIn account, verify redirect behavior, retained company filters and actual search results separately. Record the final URL, retained companies, errors, date and account/browser context without sharing credentials. A generated URL or HTTP status alone is not a signed-in pass. Set configuration limits only after observed testing.

## Database updates and international expansion

Load categories and titles from the database rather than hard-coding them. Keep existing stable IDs and increment the database version. Validate every new record against evidence requirements and the shipped schema, foreign-key checks and production eligibility gate. Never promote a candidate simply because it has a vanity URL.

Use ISO country codes for headquarters and market membership. `operating_countries` is independent of `headquarters_country`; sector membership has `market_codes`. Add Saudi Arabia, Egypt, GCC countries, Australia and other markets as new evidenced memberships and market descriptors, without changing the company master key or UI architecture. The search still contains no automatically imposed location. Retain the UAE-focused coverage description until those markets actually have researched datasets.

## Source and operational cautions

Some third-party page/API sources are self-reported or cached, and websites can change. Legal active trading, size, contractor tiers and global corporate ownership are not inferred from page existence. Numeric company IDs may belong to a group or a global company page; show entity relationship notes where needed. Respect applicable LinkedIn and source terms when publishing derived data. This package contains no LinkedIn credentials or automatic outreach capability.
