# Person relationship audit

Completed November 5, 2026. This pass reviewed all 2,987 existing person records for supported family and affiliation links. It changed 1,427 notes and added 1,636 ontology wikilink occurrences. Reciprocal family entries count separately; these totals are not counts of unique historical relationships or graph edges.

## Results

| Measure | Count |
|---|---:|
| Person files reviewed | 2987 |
| Person notes changed | 1427 |
| New ontology wikilinks | 1636 |
| Existing link occurrences supplied with additional text evidence | 160 |
| Notes with no additional accepted evidence; preserved | 1560 |
| Table rows updated | 1679 |
| Other ontology notes preserved | 2037 |
| Passage links added | 0 |

## New links by table field

| Field | Added link occurrences |
|---|---:|
| Father | 313 |
| Children | 358 |
| Ancestry | 700 |
| Mother | 45 |
| Spouses | 54 |
| Siblings | 124 |
| Tribe | 22 |
| People | 20 |

## Evidence and method

Additions use the external Berean Standard Bible (BSB), identified in each new Evidence citation. The local Bible folder was not accessed. Scripture references remain plain text and create no passage connections. Evidence cells include the relevant wording; longer original contexts are retained in evidence.json. Ellipses indicate excerpts. Existing citations and metadata were preserved.

Candidate identities and relationships came from the structured fields of [STEPBible TIPNR](https://github.com/STEPBible/STEPBible-Data), snapshot 5de0a47f35f0fc13dfe1430d104e5db8a4285f9c, STEPBible.org, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Adaptation: mapped candidates to existing naming records and required explicit Scripture wording or individually reviewed context before accepting a link. Generated biographical descriptions were not imported. Source proposals alone were insufficient evidence.

The Scripture distribution was [BSB USFM](https://github.com/dharmatech/bsb-usfm/tree/5186f55fb2ffdcd63a94aa4e6f9073f06606f72c/usfm), commit 5186f55fb2ffdcd63a94aa4e6f9073f06606f72c. The Berean text is [public domain](https://berean.bible/licensing.htm). Headings, footnotes, and cross-references were excluded from relationship matching. This is a Scripture text check, not an independent audit of every translation choice.

## Decisions and limits

- Accepted direct kinship wording, identifiable birth narratives, explicit spouse/concubine descriptions, and clear ethnic or tribal designations. Citizenship remains distinct from ethnicity and tribe.
- Sibling links can also follow from a shared immediate parent established by separate text evidence. Such entries identify the shared parent and do not assume both parents are shared.
- Genealogical father/son designations without independently established immediate generation are placed in Ancestry and qualified. They do not populate direct-parent fields merely because two names appear in a genealogy.
- Kept uncertain identities, competing name harmonizations, and source-marked uncertainties out of new links. Mismatched qualified naming scopes were deferred. Agag and records already marked identity-review were not automatically equated with other identities.
- Left disputed maternal referents in 1 Chronicles 4:17-18 for research rather than adopting a translation-specific resolution.
- Preserved existing information. Unverified fields remain Not yet researched. A field with some entries may still be incomplete.
- This was a conservative candidate-and-text pass across the full person inventory, with additional individual context review. It is not an exhaustive manual biography of every person; an unlinked candidate is not a finding that the relationship is false.

## Audit files

- evidence.json: every person record, accepted link evidence, method, and deferred proposals. Deferred entries may describe different reasons for the same pair, and include unresolved mapping candidates.
- verification.json: saved-file, metadata, table, target-resolution, and preservation checks.
- before-changes.json: original contents of the person notes changed by this pass.
