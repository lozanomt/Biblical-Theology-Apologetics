# Vault Guide

Last updated: November 6, 2026.

This is the working reference for continuing development of Biblical Theology & Apologetics. Read it before proposing or applying vault changes. The owner's current instructions take precedence over older plans, generated tools, templates, and audit recommendations.

## Current directory structure — November 6, 2026

This section supersedes older directory paths, counts, and centralized-template instructions below. Historical audit sections describe earlier states and are not migration instructions.

The owner authorized a shallow reorganization, preserving existing records and using local templates named `==Template Name==.md`. No notes were merged and no research claims were added. Filing is provisional organization, not a theological conclusion or identity verification.

| Folder | Placement rule |
|---|---|
| Ontology/People | Individual humans; retain qualified names and uncertain identities |
| Ontology/Beings | Divine and supernatural beings, kinds of beings, and existing deity-name records; disputed identities remain disputed |
| Ontology/Groups | Peoples, nations, tribes, families, and collective bodies |
| Ontology/Places | Geographic places, sacred spaces, and named cosmic realms |
| Ontology/Objects | Physical objects, furnishings, and cult objects |
| Ontology/Concepts | Themes, events, roles, titles, practices, methods, and interpretations |
| Lexicon/Hebrew | Hebrew words, roots, and disputed readings |
| Lexicon/Aramaic | Biblical Aramaic entries |
| Lexicon/Greek | Greek entries from both NT and Septuagint; distinguish corpus when developing notes |
| Lexicon/Comparative | Other ancient-language entries, including Old Aramaic; preserve language-qualified titles |
| Lexicon/Methods | Lexical method, grammar, and cross-language methodology |
| Literature/Ancient | Ancient works, parts, named textual sources, versions, and manuscript witnesses |
| Literature/Sources | Modern sources and original attachments; existing author/transcript and audit folders retained |
| Lessons | Teaching notes and the passage-study template, outside the excluded Bible folder |

Use one canonical home. Put Moses in People; priesthood as a role or theme in Concepts; Hebrew kohen in Lexicon/Hebrew; a source discussing priesthood in Literature. An entity and a title are distinct research scopes. Named text records moved to Literature/Ancient without claiming that a surviving edition exists. Event notes use Concepts rather than a separate chronology hierarchy. Retain existing disambiguation; do not merge homonyms automatically.

Heiser's Deuteronomy 32 worldview is the owner's current study focus. The existing Deuteronomy 32 Worldview note is in Ontology/Concepts. This focus does not authorize filling notes, automatically adding relationships, or treating an interpretation as an established lexical meaning.

### Local templates

The separate Templates directory has been removed. Each active research category has a local `==Name==.md` form, including `Ontology/People/==Person==.md`. Collection roots also contain a general form. Literature/Ancient retains both Ancient Work and Textual Witness forms. Sources includes Source, Heiser Source, and Podcast Episode forms in their respective working folders. Lessons contains Lesson and Passage Study forms. Audit archives are historical records, not new-note destinations, and have no templates.

Copy the relevant form and give the new note its own descriptive filename. The equals-sign convention is intended for name sorting; no Obsidian settings or plugins were changed. Templates do not grant permission to bulk-populate notes. New research-category forms use the blank properties scaffold; the existing Person form preserves the Bibliography table. The Bible folder remains excluded, so no templates were added inside it and incoming links from it were not checked or rewritten.

### Preservation and verification scope

Moved 5,855 existing files, including source attachments and the five former templates. Added 17 local templates. Preserved subject-note contents and populated metadata. Updated the active source identity/evidence indexes to relocated paths; preserved historical before-change JSON snapshots verbatim. Removed only empty legacy directories. Verification covers Ontology, Lexicon, Literature, Lessons, and this guide. Initial discovery inadvertently read the excluded Bible folder before this guide was found; it was then removed from the working inventory and was not modified or used in subsequent verification.

## ESV reference convention — November 6, 2026

The owner requests ESV throughout Ontology. All Scripture citations in ontology evidence tables now designate the English Standard Version. Removed 1,796 BSB quotation fragments from 1,427 notes, retaining their chapter-and-verse references and existing relationship assertions. These are reference-only citations, not ESV quotations. Changing the designated translation does not mean that prior BSB-derived relationship claims have been independently re-verified against ESV wording; that textual validation remains outstanding. Preserve this provenance distinction when researching differences in names, genealogies, or readings. Do not label wording from another translation as ESV. Future quotations must be checked against an identified ESV source. Names, metadata, ontology links, and unresearched fields were preserved. No local Bible files were accessed.

## Owner's standing instructions

1. **Stay out of the Bible folder.** Automated work must not enter, enumerate, search, open, read, hash, write, or validate links into it. Do not perform a whole-vault recursive scan, a whole-vault backup/hash operation, or another indirect operation that includes it. Scripture references may be recorded as plain text in permitted notes. A Scripture reference is not permission to access a local Scripture file.
2. **Do not fill in research notes without an explicit request.** Creating structure, setting up properties, auditing, or maintaining the vault does not authorize writing research prose. Do not insert headings, summaries, arguments, conclusions, quotes, citations, links, or placeholder sections into subject notes by default.
3. **The three research collections use blank properties-only scaffolds.** Keep the standard properties block below at the top of every Markdown file in Ontology, Lexicon, and Other Literature. Leave its values blank until the owner requests otherwise. Do not automatically assign classifications, IDs, statuses, aliases, passages, or interpretations.
4. **Keep this guide developed and current.** The guide may contain the operational information needed to continue work. It is deliberately different from a subject note.
5. **No Theology hierarchy.** The owner removed Theology because theological understanding should emerge from study. Do not recreate it or replace it with another doctrine-first hierarchy. Existing subject labels are things to investigate, not required beliefs or conclusions.
6. Preserve existing user work. Do not overwrite content, rename/move records, delete directories, clear trash, change application settings, install plugins, or commit changes unless the task authorizes those actions. In any ambiguity, prepare a concrete proposal within the permitted scope before applying it.

7. **Ontology passage references and links are curated manually by the owner.** Do not automatically add passage tables, passage sections, or Bible passage links to ontology notes. The owner searches the Bible text for keywords and creates links manually. This supersedes earlier instructions to generate linked or plain-text Passages tables; add them only when expressly requested.

## Historical research structure before November 6 reorganization

| Collection | Directories, including root | Markdown files | Current intended contents |
|---|---:|---:|---|
| Ontology | 151 | 5024 | Naming records retain their properties; passage tables removed; links are curated by the owner |
| Lexicon | 36 | 139 | Properties-only notes; populate only as requested |
| Other Literature | 118 | 210 | Properties-only notes; populate only as requested |
| **Total** | **305** | **5373** | **Research scaffolds and indexed naming records** |

Ontology was recounted and verified November 5, 2026, after the Joshua–Revelation naming pass. Lexicon and Other Literature counts are carried forward from the November 4 inventory. Earlier counts below are historical. Preserve subsequent owner additions.

The standard block is YAML frontmatter, displayed by Obsidian as Properties:

```yaml
---
id:
type:
aliases: []
status:
kind:
passages:
---
```

There is no heading or body below it by default. `aliases: []` is an empty list, not a populated alias. The other blank values are intentional. A properties-only note is a research scaffold; it is no longer a zero-byte file. Empty properties do not establish a classification or a conclusion.

## Person tables authorized November 5, 2026

The owner requested the standard **Bibliography** table in person records, with links only to existing ontology subjects for clear family relationships and ontological affiliations. This is an explicit exception to the default properties-only scaffold for these records. Preserve the existing metadata; biographical facts belong in the body rather than additional Obsidian properties.

Use three columns: **Field**, **Information**, and **Evidence**. The standard rows are Identity, Names, Father, Mother, Spouses, Children, Siblings, Ancestry, Clan, Tribe, People, Nation, Roles, Titles, Period, Locations, and Death. The reusable form is `Ontology/People/%3D%3DPerson%3D%3D.md`.

The **Nation** row can record political affiliation and citizenship, explicitly labelled as legal status and kept distinct from **People** (ethnic/cultural affiliation), **Tribe**, and **Locations**. Citizenship does not establish ethnicity or residence in the capital. Paul's Roman citizenship by birth is recorded here with an ontology link to `Roman Citizenship` and plain-text evidence, Acts 22:25-29.

Use **Not yet researched** for fields not examined. Use **Not stated** only after checking the relevant evidence, and **Uncertain** or **Disputed** when warranted. Names and identity initially copied from existing metadata are labelled as such, rather than presented as a new identity audit. Family lists may be partial; a populated row does not establish completeness. Distinguish biological, legal, concubine, genealogical, and ancestral relationships. Shared parentage alone does not establish both parents. Genealogical eponyms must remain distinct from similarly named peoples, tribes, nations, territories, and titles; label ancestral affiliations explicitly.

Scripture evidence remains plain text. Do not create passage links or passage tables. Do not infer relationships from name co-occurrence or automatically merge same-name records. The initial implementation added this table to 2,987 existing person records and populated a conservative initial set of family/affiliation facts in 134 records. Unresearched fields remain for the owner's study. Other ontology subjects retain their existing format.

### Person relationship text review, November 5, 2026

The owner requested a review of all person records to establish confident ontology links from text evidence and leave uncertain links for personal research. Reviewed 2987 person notes; updated 1427 and added 1636 ontology wikilink occurrences. Additions cite the external **Berean Standard Bible (BSB)** with supporting wording and plain-text references. The local Bible folder remains excluded. See `Literature/Sources/Person-Relationship-Audit-2026-11-05/README.md` for methods, evidence, deferred proposals, and limits. A conservative text check is not a complete biography or a complete identity audit. Preserve unresearched fields; do not infer relationships from name co-occurrence, automatic synonym harmonizations, or shared political geography.

Genealogical relationships with unestablished generation distance belong in **Ancestry** with a qualification. Direct-parent and child rows require evidence supporting immediate parentage. Siblings may be established by explicit wording or a verified shared immediate parent; identify which parent is shared rather than assuming full sibling status. Spouse and affiliation links should identify concubine relationships, ancestral associations, or legal citizenship when relevant. No passage links or passage tables are authorized.

## Collection responsibilities

| Location | Purpose | Scope rule |
|---|---|---|
| Ontology | 151 | 5024 | Naming records retain their properties; passage tables removed; links are curated by the owner |
| Lexicon | Language-specific lexemes, roots, lexical methods, and disputed linguistic readings | Distinguish language, grammatical identity, senses, and corpus |
| Other Literature | Ancient works, components, and existing corpus-specific textual witnesses | Distinguish a work, a part, a witness, an edition, and a modern study |
| Sources | Original PDFs and records for modern sources actually consulted | Preserve attachments; attribute claims to the actual speaker/author |
| Lessons | Teaching derived from research | Separate audience adaptation from the evidence and research record |
| Local ==Name== templates | Reusable forms inside their destination folders | Optional work aids, not permission to populate notes |
| Vault Guide.md | Instructions, architecture, conventions, and continuity information | Keep current when the owner changes the workflow |

The excluded collection is outside automated scope. Its contents, formatting, counts, and integrity must not be inspected or inferred from this guide. No passage-study location inside it is authorized.

### Composition, copying, and canon

The added directory is:

`Ontology/22 — Biblical Literature and Interpretation/Composition Authorship and Dating`

It is reserved for research into composition, attribution, editing, and dating methods. Copying variants and manuscript criticism belong in the existing Manuscripts and Textual Criticism branch. Canon recognition and textual traditions belong in their existing branch. Record the distinction here rather than generating a note just because a folder exists.

## Adding a new subject or directory

1. Identify the exact request and the permitted collections. Read this guide first. Search only explicitly named permitted roots.
2. Search existing titles, any owner-populated aliases/IDs, and likely synonyms. Mechanical filename uniqueness does not prove semantic uniqueness.
3. Decide whether the proposed record is a subject, language-specific lexical item, work, component, witness, modern source, or teaching artifact. Choose one canonical home.
4. Use an individual, substantive title. A folder may contain many notes or none. Never derive one Markdown note from every directory title.
5. If scaffolding is requested, create the new Markdown file with the exact blank properties block and no body. Do not fill property values unless requested. Never replace an existing file to impose the scaffold.
6. Add a folder only when a real, stable group of records needs a distinct scope that current branches cannot express clearly. Document its boundary in this guide. Avoid speculative hierarchies created merely to increase coverage or counts.
7. Preview concrete paths and changes, apply only the authorized scope, and verify only that scope. Update this guide's inventory totals if they change.

Keep directory and note inventories independent. Filenames should be safe on Windows: avoid reserved device names and characters such as colons, slashes, and question marks within a filename. Use UTF-8 and preserve original-language characters. Normalize Unicode for duplicate checks without silently renaming existing user files.

## Metadata conventions, only when population is requested

The properties remain blank by default. The following describes future choices, not values to insert automatically.

| Property | Meaning when the owner chooses to use it |
|---|---|
| id | Graph display title when populated; use readable punctuation here while keeping filenames Windows-safe |
| type | Kind of record, such as subject, lexical-entry, ancient-work, textual-witness, source, passage-study, or lesson |
| aliases | Confirmed alternative names for the same scoped subject or work |
| status | Research progress, such as draft, in-progress, or reviewed; never proof of truth |
| kind | A more specific subject category when useful |
| passages | Relevant Scripture references; plain references do not authorize local folder access |

Add language, entry kind, lemma/root, corpora, related records, sources, parent work, witness identifier, proposed date range, edition, or provenance only when useful and explicitly requested. Unknown information stays unknown. Do not invent values to complete a form. Local record IDs are bookkeeping, not recognized scholarly catalog identifiers.

## Canonical identity and overlap

- **One subject, one canonical record.** Link other relevant classifications when the owner is developing that subject; do not duplicate the note across folders.
- **Title variants:** the audit identified Kirta Epic, Keret Epic, and Legend of King Keret as names for the same work in the consulted podcast discussion. Keep the existing Kirta Epic location. These aliases are documented here for future disambiguation; its actual note currently has an empty aliases list by the owner's choice.
- **Disputed identifications:** a proposed identification of Queen of Heaven with a particular goddess is a claim to argue, not a confirmed alias.
- **Interpretive proposals:** believing loyalty/allegiance can be investigated in relation to Faith. Do not silently make that proposal the only meaning or an identity alias.
- **Lexical versus conceptual records:** Hebrew elohim and Divine Council are different research objects. Similar spelling across languages or among homographs does not prove identity.
- **Whole versus component:** an ancient work and a scoped component may have different records with an explicit parent relation when developed. Do not duplicate the whole work for each witness or corpus.
- **Shared NT/LXX Greek:** retain a shared lemma at its one existing canonical path; distinguish corpora and contextual senses when research is requested. An index can eventually link to it without creating another copy.
- **Existing witness locations:** retain Qumran witness records in their current corpus locations and existing codex records in Ontology. Do not perform a mass migration merely to make the legacy arrangement uniform.

## Research method, when explicitly authorized

The sequence is text and context, evidence and interpretation, then provisional synthesis. A subject's presence in the inventory does not make any position true. A meaningful conclusion may change as evidence grows.

Keep separate:

- observations about a source or text;
- an author's or speaker's interpretation;
- evidence and objections for alternatives;
- the owner's inference or provisional assessment;
- unresolved questions and sources still to consult.

A synthesis normally belongs within its canonical subject. A genuinely distinct cross-subject research question can have its own appropriately scoped record in an existing permitted branch, if requested. It should connect underlying evidence rather than copy entire subject treatments. No doctrinal hierarchy is needed for this work.

Do not infer every usage of a word from a root, a similar sound, a cognate, or the combined meanings of all its occurrences. Record actual forms, syntax, agreement, senses, and contexts. Keep etymological claims distinct from contextual meaning. Distinguish a story's setting, a work's proposed composition date, and the date of a surviving witness. Later Jewish material is not automatically evidence of a contemporary belief in an earlier period.

## Sources and citation practice

The local podcast PDFs are stored at:

`Sources/Dr. Michael S. Heiser/naked_bible_heiser_transcripts`

The architecture audit extracted and topic-searched 453 PDFs totaling 8,282 physical PDF pages, then closely reviewed 39 selected pages from 29 episodes. This was a filing/coverage stress test, not a close reading of the entire corpus or proof of scholarly consensus. Filename numbering gaps were 034, 055, 077, 078, and 188; these were not independently established to be missing published episodes. Source inventories can change, so recheck only the permitted Sources directory if a later task requires current counts.

Six assistant-written source records were created earlier for NB 076, 109, 212, 233, 302, and 348. They sit beside the PDFs. The subsequent properties-only update did not change Sources. Treat these as prior assistant drafts, not the owner's completed research, and do not automatically expand them or generate records for all episodes. Alter them only when requested.

For authorized source work:

1. Keep one record per consulted episode/publication, not copies under each subject.
2. Identify author, host, guest, quoted scholar, reviewer, and the speaker responsible for each claim. A podcast quoting a review of a book is a chain of voices.
3. Place a precise locator beside the claim it supports. A source list alone is insufficient. For transcripts, distinguish physical PDF position from printed page labels and spoken timestamps. Use timestamps only when verified.
4. A permitted PDF link can use `#page=N`. Verify the source file and page within Sources, never through an excluded folder or a whole-vault scan.
5. Mark an ancient work or modern book as indirectly consulted when it is only quoted or summarized by the transcript. Do not imply that its edition or original argument was independently read.
6. Record editions, translations, witnesses, proposed dates, and uncertainty as they are actually consulted. Avoid importing historical advertisements, prices, employment, or “latest edition” claims as current facts.
7. Read complete relevant pages and enough surrounding context to identify the argument and speaker. Text extraction, a keyword hit, or a valid page link does not prove a claim is supported.
8. Preserve opposing interpretations from their own advocates when those sources are consulted; do not invent citations to balance a single-source account.

## Templates and teaching

Seven templates were created earlier: Subject, Lexical Entry, Ancient Work, Textual Witness, Source, Passage Study, and Lesson. They contain fuller research-section prompts, and some record-type defaults. They are optional forms for explicitly requested work; they are **not** the default properties-only scaffold and must not be bulk-applied to the three research collections.

The properties-only rule in this guide takes precedence over older template instructions. Do not copy a prefilled template ID into multiple records. No plugin installation or settings change is authorized merely because templates exist. The passage-study template does not grant permission to access the excluded folder or create studies there. Teaching should draw on actual research rather than treating placeholders as completed evidence.

## Fifteen recent subject additions

These were added as individual subjects and now contain only the standard blank properties:

- Monotheism
- Nephilim
- Rephaim as Shades
- Evil Eye
- Divorce and Remarriage
- Binding and Loosing
- Relevance Theory
- Discourse Analysis
- Illegitimate Totality Transfer
- Faith
- Messiah Son of Joseph
- New Perspective on Paul
- Queen of Heaven
- Biblical Inspiration
- Biblical Inerrancy

They are a prioritized sample from the audit, not an exhaustive subject catalog. Their inclusion is not permission to write them up. Rephaim as Shades has a deliberately narrower scope than all giant-clan references. The current Nephilim storage location is pragmatic, not a decision about an origin theory. Research subjects such as Inspiration or Inerrancy do not impose a doctrine.

Possible future archaeology/material-culture, philosophical-apologetics, modern-religion, church-history, or pastoral expansions need their own real working corpus and filing test. No such additional hierarchy is currently required by the audit.

## Older tools, reports, and continuity

The earlier implementation package is outside the active vault in the Codex task workspace. It contained a builder, apply tool, verifier, inventories, and preservation baseline. Those artifacts describe the **previous sourced-starter state**, before the owner required properties-only files. Its earlier PASS report and record counts do not certify the present properties-only state.

**Do not replay that apply package as a restoration plan.** It contains assistant-authored prose that the owner has rejected for these subject notes. Its old verifier expects that prose and will report mismatches after this deliberate change. The builder's default empty-file creation also predates the new standard properties block. Adapt and review tools against this guide and the current permitted state before any future use; never restore the old state just to make an old test pass.

The properties-only operation recorded a new external verification summary: 858 Ontology, 236 Lexicon, and 355 Other Literature Markdown files; all 1,449 had the blank block only. There were 1,448 writes because Divine Council already matched the desired block. Nine assistant-authored bodies were removed. Before-change material was saved outside the vault for traceability, not as a recommendation to repopulate the notes.

External diagnostic files belong outside the active vault unless the owner requests otherwise. Do not automatically restore previously removed root-level scripts, reports, source registers, or the Theology directory. This guide is intentionally retained as the active continuity document.

## Safe continuation and verification

- Use explicit root allowlists. For properties maintenance, the scope is only Ontology, Lexicon, and Other Literature. Guide maintenance addresses this file specifically. Sources, Lessons, and Templates require relevance to the task; the excluded folder remains forbidden.
- Inspect applicable instructions only within permitted paths. Reject symlinks/junctions that redirect operations outside scope before traversal; cloud placeholder metadata alone does not authorize broader access.
- Build the concrete change list before writes. Preserve concurrent edits and all existing owner content. Keep before-change copies outside the vault when appropriate.
- For a properties-only operation, check that the block is at the beginning, values remain blank, there is no added body, filenames/counts remain correct, and no duplicate records were created. Do not erase owner content merely to satisfy a scaffold check.
- For expressly authorized developed content, check claim-level evidence, speaker attribution, scope, unique populated IDs/aliases, and only links within permitted collections. Metadata blanks are intentional and are not failed uniqueness checks.
- For tools, require preview without writes, directories-only support where applicable, independent inventories, repeat-run safety, conflict handling, Unicode support, and preservation of nonempty work. Test on isolated temporary fixtures before applying to permitted vault paths.
- Do not use whole-vault search, recursive inventory, version-control status scans that inspect the excluded worktree, root-wide link checking, or a global checksum to prove preservation. Say explicitly what the permitted verification covered; never imply that excluded contents were checked.
- Finish with the concrete changes, verified scope, and any material limitation. Update this guide when the owner changes the workflow or the architecture.

The practical goal is a stable, expandable research environment whose notes the owner develops through study. Counts, properties, folders, and graph density are organizational aids, not completed scholarship.

## Genesis explicit-name indexing — November 4, 2026

The owner expressly authorized finding Genesis proper nouns on ESV.org, creating missing Markdown notes, and populating standard properties only. This is an exception to blank metadata, not permission to write research bodies or extend the pass to another book. No local Bible folder was accessed for this pass.

All 50 chapters (1,533 verses) were retrieved from ESV.org. The pass created 465 notes and populated 22 existing notes, covering 487 named records and 2,659 explicit name–verse associations. These records include people, places, peoples, divine titles, and explicitly named features/designations; the number is not a count of distinct people. One canonical home is used per scoped record. Other names elsewhere in Scripture have not been exhaustively resolved.

Populated fields are `id` (readable graph title), `type: subject`, confirmed `aliases`, `status: references-indexed`, descriptive `kind`, and plain-text `passages`. This status means references were indexed, not that research is complete. No biographies, doctrinal conclusions, or research sections were added. Existing values and bodies were preserved. Future records remain blank unless population is requested.

Primary source: https://www.esv.org/Genesis+1/ through chapter 50. A reference requires a literal name form in that verse, not a pronoun, implied appearance, or later identification. Explicit renamings share a record; different people with the same name use qualified filenames and display IDs. Pharaoh is a royal-title record, not an inferred single individual. Spirit of God is indexed as that explicit designation, without equating it to Holy Spirit. God/LORD and compound titles can overlap in a verse without asserting different divine persons.

Anah and Zibeon retain explicit name references without adjudicating disputed genealogical identities. The existing unqualified Deborah note was preserved; the Genesis nurse has a qualified note. Review these scopes before adding later-book identities. `Named Sites and Landmarks` under Biblical Geography and Sites houses named wells, trees, heaps, and other landmarks that do not fit the city/region branches. This pass adds no Theology hierarchy.

Candidate discovery and name disambiguation were assisted by STEPBible TIPNR (Translators Individualised Proper Names with all References), STEPBible.org, CC BY 4.0, repository https://github.com/STEPBible/STEPBible-Data, commit 5de0a47f35f0fc13dfe1430d104e5db8a4285f9c. Adaptation: Genesis-only candidates, ESV.org literal-form verification, explicit-renaming merges, and qualified scopes. Its generated descriptions were not imported. Attribution/license: https://creativecommons.org/licenses/by/4.0/ .

The external Genesis audit includes a name/path/reference index, identity-review notes, source manifest, change plan, and before-change backups. Do not restore old scaffolding counts or replay prior tools. Continue one explicitly requested book at a time, preserve existing non-Genesis references, and check aliases and scopes before creating any new subject.

## Exodus explicit-name indexing — November 4, 2026

The owner authorized the same properties-only pass for Exodus using ESV.org. All 40 chapters (1,213 verses) were retrieved and checked for complete coverage. This pass created 72 notes and updated 64 existing notes, covering 136 named records and 1,605 explicit name–verse associations. The categories include people, peoples, places, divine names/designations, named festivals/times, texts, sacred spaces, and named objects. These counts are not a count of distinct people.

Existing Genesis references, populated metadata, and bodies were preserved. No research prose was added to subject notes, and the local Bible folder was not accessed. Only Ontology notes and this guide were changed. Lexicon and Other Literature were checked for potential matches and preservation; their contents were unchanged. The standard six properties remain the format; new records use subject, references-indexed, a descriptive kind, readable graph id, confirmed literal aliases, and plain Exodus references.

Canonical continuity: qualified Genesis person records were matched by identity, rather than creating another copy under an unqualified name. Jacob/Israel refers to the patriarch in Exodus 1:1, 6:14, and 32:13; the national designation Israel is recorded under Israelites elsewhere. Dan, Judah, and Levi references were separated from explicit tribal/collective usage. Amalek in the Exodus battle is indexed under Amalekites, not the Genesis individual. Pharaoh remains a royal-title record. The Exodus Succoth campsite is separate from the Genesis Succoth location. Holy Place excludes the inner Most Holy Place, which uses the existing Holy of Holies record. The named altar The LORD Is My Banner is not filed as a separate deity.

Alternate names are kept together: Jethro/Reuel, Rameses/Raamses, Mount Sinai/Horeb, Feast of Weeks/Feast of Harvest, and Feast of Booths/Feast of Ingathering. These conventional naming equivalences do not identify modern archaeological locations. The wilderness of Sinai is scoped separately from the mountain. Book of the Covenant is the named written document in Exodus 24:7; the existing Covenant Code study is a separate literary/legal subject and was not populated by inference. Bread of the Presence is distinct from the existing table object. Asherim records the cult objects in Exodus 34:13 without assigning them a personal identity. Urim and Thummim each have one record.

Hur is deliberately a proper-name reference record: Exodus 17/24 appearances and the ancestor of Bezalel in Exodus 31/35/38 are not adjudicated as one biographical individual. Review this scope before expanding his biography or adding later-book identities. Other homonymous personal names use qualified filenames when needed. No pronoun-only or inferred appearances were added.

Primary source: https://www.esv.org/Exodus+1/ through chapter 40. Candidate aid: STEPBible TIPNR, STEPBible.org, CC BY 4.0, https://github.com/STEPBible/STEPBible-Data, commit 5de0a47f35f0fc13dfe1430d104e5db8a4285f9c. Adaptation: Exodus-only candidates, literal ESV.org verification, corrected person/group/place scopes, canonical matching, and naming-equivalence merges; generated descriptions were not imported. License: https://creativecommons.org/licenses/by/4.0/ .

The external Exodus audit contains all note paths and references, source manifest, change plan, and before-change backups. Continue with another book only when requested. Use the current notes and both Genesis/Exodus scoped records for matching; never recreate all notes from a title list or replace existing passage lists.

## Leviticus explicit-name indexing — November 4, 2026

The owner authorized the same ESV.org properties-only indexing pass for Leviticus. All 27 chapters (859 verses) were retrieved with no gaps or conflicting overlaps. The pass created 4 notes and updated 33 existing notes: 37 named records and 648 explicit name–verse associations. As in earlier passes, this includes people, peoples, places, divine designations, named festivals/times, and sacred spaces/items, rather than only personal names. New notes: Dibri, Shelomith (person — Leviticus 24:11), Molech, and The Name. No directories were added.

Only standard properties were populated. Existing Genesis/Exodus references and metadata were preserved; no research bodies were added. The 1,349 other pre-existing notes in the three permitted collections were unchanged. The local Bible folder was not accessed. Current collection counts above supersede older inventory totals.

Canonical matching uses both Genesis and Exodus identity/path indexes. Israel/Israelite/Israelites is the national or people designation in this book; Jacob in Leviticus 26:42 is the patriarch. Dan in Leviticus 24:11 is the tribe, not a geographic site or an additional reference to the individual. The unnamed blasphemer and unnamed Egyptian father were not given invented identities or individual notes. Egyptians records the explicit gentilic, not an identification of a named person.

Sacred-space context matters: Holy Place in Leviticus 6:30 updates the existing Holy Place record. The seven occurrences in chapter 16 refer to the inner sanctuary and update Holy of Holies. The wording Holy Place is retained in the evidence index for those seven references without adding that ambiguous alias to Holy of Holies. Mount Sinai and its wilderness are separate scoped records, both explicitly named in Leviticus 7:38.

Azazel's three explicit verses update the existing Azazel note with kind proper name; no personal nature, demon identification, or etymology is asserted by this indexing pass. Its pre-existing filing location was preserved. Molech's five explicit verses are recorded with the neutral kind named entity; no further historical identification was added. The capitalized Name in Leviticus 24:11 and 24:16 has the designation record The Name, without adding other implied divine-name occurrences.

Only explicit names are attached to festivals. Day of Atonement receives Leviticus 23:27, 23:28, and 25:9; chapter 16 was not added merely because it describes the ritual. Feast of Weeks and Feast of Trumpets were not populated from descriptions that lack those names. Jubilee Year records the explicit jubilee wording (18 verses), despite its lowercase rendering; Sabbaths remain under the existing Sabbath record. No ritual summaries or doctrinal prose were added.

Primary source: https://www.esv.org/Leviticus+1/ through chapter 27. Candidate aid: STEPBible TIPNR, STEPBible.org, CC BY 4.0, https://github.com/STEPBible/STEPBible-Data, commit 5de0a47f35f0fc13dfe1430d104e5db8a4285f9c. Adaptation: Leviticus-only candidates, literal ESV.org verification, corrected individual/group scopes, contextual sacred-space matching, and reuse of existing canonical notes. Generated descriptions were not imported. License: https://creativecommons.org/licenses/by/4.0/ .

The external Leviticus audit contains all paths and references, source manifest, change plan, and before-change backups. Continue another book only when requested. Match against current notes and all completed book indexes, preserve existing passage lists, and keep reference indexing separate from interpretive research.

## Numbers explicit-name indexing — November 4, 2026

The owner authorized the ESV.org properties-only pass for Numbers. All 36 chapters (1,288 verses) were retrieved with no gaps or conflicting overlaps. This pass creates 299 notes and updates 151 existing notes: 450 scoped naming records and 2,241 explicit name–verse associations. Categories include 204 personal-name records, 124 place records, 99 people/clan records, and 23 other named subjects. These are naming records, not a verified count of distinct historical people.

Only standard properties are populated; no research bodies or directories are added. Existing metadata and Genesis, Exodus, and Leviticus references are preserved. The 1,235 other pre-existing notes in the three permitted collections remain unchanged. The local Bible folder is not accessed. The current inventory table supersedes older counts.

Canonical matching uses all three earlier book indexes and current notes. Imnah and Jahzeel reuse their Genesis records despite differing auxiliary keys. Elizaphan son of Uzziel updates Elzaphan; Elizaphan son of Parnach is separate. Joshua/Hoshea share a record because Numbers 13:16 explicitly gives the renaming. Deuel/Reuel for Eliasaph's father share a record; Reuel in 10:29 updates Jethro instead. The Numbers Noah, Milcah, Beor, and Joseph (Igal's father) are separated from earlier homonyms.

Ancestors, tribes, clans, and places are scoped separately. Jacob/Israel in Balaam's oracles names the people; Jacob in 32:11 and Israel in 1:20/26:5 refer to the patriarch. Hezronites and Zerahites have branch-qualified clan records. Gilead is separated into ancestor, region, and Gileadites. Kittim reuses the existing people-group record without a modern geographical identification. On is indexed only at 16:1, avoiding the sentence-initial preposition. Nephilim receives 13:33 without an origin interpretation.

Geography: Meribah at Kadesh is separate from Exodus's Meribah at Rephidim. Mount Hor on the Edom border is separate from the northern-boundary Mount Hor. Nebo town is separate from Mount Nebo in the Abarim itinerary. Sin and Zin remain distinct. Dibon's references exclude Dibon-gad. Alternate forms share records where appropriate: Kadesh/Kadesh-barnea, Pi-hahiroth/Hahiroth, Iye-abarim/Iyim, Kenath/Nobah (place), Baal-meon/Beon, Beth-nimrah/Nimrah, Sibmah/Sebam, and Shittim/Abel-shittim. Nobah the person is separate. The River in 22:5 updates Euphrates River because ESV.org's footnote explicitly identifies it as the Euphrates.

Identity review: Kain, Sheth, and Zur remain name-level records without an asserted identity with Cain, Seth, or a reconstructed single biography. Parallel genealogy names remain for review: Ahiram/Ehi, Arod/Arodi, Hupham/Huppim, Jashub/Yob, Nemuel/Jemuel, Ozni/Ezbon, Shephupham/Muppim, Shuham/Hushim, Zephon/Ziphion, and Zerah/Zohar. Their scoped notes assert neither distinct historical persons nor a completed identification. Resolve these correspondences before biographical development or merging. The auxiliary index's Nahaliel/Lasha identification was not adopted. Peor the mountain, Baal of Peor, and the Peor incident designation have separate scopes.

Book of the Wars of the LORD is filed under Biblical Literature and Interpretation / Literary Genres and Devices; this does not imply an independently consulted surviving edition. King's Highway is a named route. Bread of the Presence and its table reuse separate existing notes. Passover and Feast of Weeks receive explicit named references; unnamed descriptions do not populate Feast of Booths, Day of Atonement, or Feast of Trumpets. Jubilee Year records the explicit jubilee wording in 36:4. Almighty and Most High update El Shaddai and El Elyon. No doctrinal prose is added.

Primary source: https://www.esv.org/Numbers+1/ through chapter 36. Candidate aid: STEPBible TIPNR, STEPBible.org, CC BY 4.0, https://github.com/STEPBible/STEPBible-Data, commit 5de0a47f35f0fc13dfe1430d104e5db8a4285f9c. Adaptation: Numbers-only candidates, literal ESV.org checks, reviewed clan/gentilic discovery, contextual scope partitions, selective naming-equivalence merges, and canonical-path matching. Generated descriptions were not imported. License: https://creativecommons.org/licenses/by/4.0/ .

The external Numbers audit includes all paths/references, scope-review notes, source manifest, concrete change plan, and before-change backups. Future work must preserve existing passage lists and inspect all completed book indexes. Resolve uncertain genealogy correspondences before making biographical claims. Continue another book only when requested.

## Deuteronomy explicit-name indexing — November 4, 2026

The owner authorized the same ESV.org properties-only pass for Deuteronomy. All 34 chapters (959 verses) were retrieved with no gaps or conflicting overlaps. This pass creates 34 notes and updates 126 existing notes, covering 160 scoped named records and 1,338 explicit name–verse associations. Records include people, tribes/peoples, places, divine designations, named texts, festivals, and other named subjects; these counts are not counts of distinct people.

Only standard properties are populated. Existing metadata and all Genesis, Exodus, Leviticus, and Numbers references are preserved; no research bodies or directories are added. The 1,559 other pre-existing notes in the permitted collections remain unchanged. The local Bible folder is not accessed. Current inventory totals supersede earlier historical counts.

Canonical matching uses all four previous book indexes and current notes. The tribal blessings and tribal lists are recorded under tribes or Levites rather than automatically under the founding individual. Joseph's tribal blessing uses Tribes of Joseph. Machir in Deuteronomy 3:15 uses Machirites. Dan in 27:13 and 33:22 is tribal; Dan in 34:1 is geographic. The seven oath/remembrance references naming Jacob personally update Jacob; Jacob as the people and Jeshurun update Israelites. Esau in 2:5 is the ancestor; explicit people/sons of Esau wording updates Edomites. Lot remains an explicitly named ancestor.

Divine names/designations: the five capitalized Rock occurrences in chapter 32 form the Rock title record. Ordinary lowercase rock wording is excluded. Most High updates El Elyon. LORD, Lord, God, and small-cap GOD retain their established display distinctions without implying distinct divine persons. Asherah in 16:21 joins Asherim as an explicit cult-object form; it does not populate a goddess biography. Baal of Peor and the Baal-peor incident wording in 4:3 use their respective existing deity-name and incident-designation records. Rephaim uses the people-group note, not Rephaim as Shades; Emim and Zamzummim remain scoped named groups rather than automatically becoming aliases for every Rephaim occurrence.

Geography: Mount Hermon includes Hermon, Sirion, Mount Sirion, and Senir because 3:9 and 4:48 explicitly identify those names. This is not an identification with the northern Mount Hor. Horeb/Sinai reuses Mount Sinai. Mount Seir and Mount Paran have separate mountain scopes from the broader Seir and Paran region records. Mount Nebo reuses the Numbers mountain record. Meribah-kadesh in 32:51 updates Meribah (Kadesh), while Meribah paired with Massah in 33:8 updates the existing Exodus Meribah record. The Plain in 34:3 is explicitly identified as the Valley of Jericho and receives one scoped record. Jericho also retains its explicit city of palm trees designation.

Beeroth Bene-jaakan updates the existing Bene-jaakan record. Gudgodah and Moserah remain named-place records pending comparison with Hor-haggidgad and Moseroth; no itinerary reconciliation or modern site identification is asserted. Ramoth in 4:43 is a city record and was not merged with Galeed merely because an auxiliary index shared a key. Laban in 1:1 is a qualified place record, separate from Laban the person. Rabbah is the named city, not an alias for all Ammon references. Euphrates/River, the Salt Sea/Dead Sea, and Chinnereth/Sea of Galilee reuse established canonical records.

Book of the Law is the named document record with explicit references at 29:21, 30:10, and 31:26; unspecified lower-case law/book wording is not swept into it. Ten Commandments receives explicit named references rather than every verse in the Decalogue. Passover, Feast of Weeks, Feast of Booths, Feast of Unleavened Bread, Abib, and Sabbath use their existing notes. Unnamed descriptions of observances are excluded. No doctrinal or research prose is inserted into subject notes.

Primary source: https://www.esv.org/Deuteronomy+1/ through chapter 34. Candidate aid: STEPBible TIPNR, STEPBible.org, CC BY 4.0, https://github.com/STEPBible/STEPBible-Data, commit 5de0a47f35f0fc13dfe1430d104e5db8a4285f9c. Adaptation: Deuteronomy-only candidates; literal ESV.org verification; reviewed capitalized-name discovery; contextual ancestor/tribe/place distinctions; selective explicit naming-equivalence merges; and canonical-path matching. Generated descriptions were not imported. Generic translations such as mankind, worthless, villages, wilderness, and lowland were excluded as individual proper-name records. License: https://creativecommons.org/licenses/by/4.0/ .

The external Deuteronomy audit contains paths/references, scope notes, source manifest, concrete change plan, and before-change backups. Future work must use all completed book indexes, preserve existing passage lists, and review unresolved name correspondences before merging or writing biographies. Continue another book only when requested.

## Genesis-indexed subject passage tables - November 4, 2026

The owner requested Abraham's references as a body table below Properties, then authorized the same format for all other ontology notes indexed from Genesis. Converted 487 additional notes, representing 5,874 existing verse associations and 2,166 passage rows. Together with Abraham, 488 Genesis-linked notes now use this format. Existing references from other books were carried forward; this conversion does not constitute a new whole-Bible name audit for each subject. Abraham's separate whole-Bible name search remains specific to Abraham.

For these notes, use a `## Passages` heading and a Markdown table with Book, Chapter, Verses, and Passage link columns. Keep one row per passage, sorted by canonical book and passage order. The chapter and verse columns describe the full passage range, including explicit chapter-qualified segments when a passage spans chapters. Use the existing passage filename as the link target and its passage title as the display text; escape the link separator within Markdown tables. Remove the duplicate `passages` frontmatter property. Preserve all remaining metadata values and any unrelated body content. Existing aliases and subject classifications were not changed.

The owner expressly authorized the passage lookup needed for this work. Passage metadata was read to resolve existing verse references; no Bible files were modified. This is a scoped exception to the earlier access restriction, not standing authorization for unrelated Bible-folder work. All converted references mapped successfully; saved note metadata, table row counts, and remaining Genesis properties were checked. Other subject notes retain their existing conventions until requested.

## Exodus-indexed subject passage tables - November 4, 2026

The owner authorized applying Abraham's passage-table format to the remaining Exodus-indexed ontology notes. Converted 80 notes, mapping all 1,464 existing verse associations into 622 unique passage rows. Preserved references from Leviticus, Numbers, and Deuteronomy, all remaining metadata values, and unrelated content. Notes already converted during the Genesis pass were left unchanged. This is a formatting conversion of existing indexed references, not a new whole-Bible name audit.

These notes now use the same four-column Passages table and filename-target/title-display links documented above, with canonical ordering and no duplicate `passages` frontmatter property. Passage metadata was read as expressly authorized for resolving these links; no Bible files were modified. Saved metadata and row counts were verified, and no Exodus references remain in ontology passages properties. Other books require their own request.

## Leviticus-indexed subject passage tables - November 4, 2026

The owner authorized the same passage-table format for Leviticus-indexed ontology notes. Converted the remaining 7 notes, mapping all 34 existing verse associations into 14 unique passage rows. Existing metadata and unrelated content were preserved; notes already converted in the Genesis and Exodus passes were unchanged. All Leviticus-linked ontology notes now use the four-column Passages table with passage-title links and without the duplicate frontmatter property. This converts existing references rather than performing a new name audit.

Passage metadata was read under the owner's scoped authorization to resolve these references; no Bible files were modified. Saved metadata, passage mappings, and row counts were verified, and no Leviticus references remain in ontology passages properties. Other books require their own request.

## Numbers-indexed subject passage tables - November 4, 2026

The owner authorized applying the same passage-table format to Numbers-indexed ontology notes. Converted the remaining 310 notes, mapping all 943 existing verse associations into 655 unique passage rows, including existing references from other books. Remaining metadata and unrelated content were preserved; previously converted notes were left unchanged. The four-column Passages table uses canonical ordering and passage-title links, with no duplicate `passages` frontmatter property. This converts existing references rather than conducting a new name audit.

Passage metadata was read under the owner's scoped authorization to resolve references; no Bible files were modified. All converted reference mappings, saved metadata, and table row counts were checked. No Numbers references remain in ontology passages properties. Other books require their own request.

## Deuteronomy-indexed subject passage tables - November 4, 2026

The owner authorized the same passage-table format for Deuteronomy-indexed ontology notes. Converted the remaining 34 notes, mapping all 62 existing verse associations into 51 unique passage rows. Other metadata and unrelated content were preserved; notes already converted in preceding book passes were unchanged. All Deuteronomy-linked ontology notes now use the four-column Passages table, canonical ordering, and passage-title links, without the duplicate `passages` frontmatter property. This is a conversion of existing indexed references, not a new name audit.

Passage metadata was read under the owner's scoped authorization to resolve these references; no Bible files were modified. All converted reference mappings, saved metadata, and row counts were checked, and no Deuteronomy references remain in ontology passages properties. Other books require their own request.

## Joshua–Revelation proper-name indexing - November 5, 2026

The owner explicitly authorized finding proper nouns throughout the 61 remaining Bible books, completing the corresponding ontology properties, and adding linked Passages tables. Read 2,038 local ESV passage notes from Joshua through Revelation. Created 3,654 ontology notes and updated 562 existing notes, including 46 previously blank scaffolds. The affected 4,216 notes contain 21,306 passage rows, including preserved references from earlier passes. A total of 34,691 note–verse/fragment associations were verified against literal name forms. These are scoped naming records, not a verified count of distinct historical people or sites.

Use id, type, aliases, status, and kind properties for these indexed notes, with no duplicate passages property. Empty aliases lists are valid when no additional verified form is available. Preserve owner-populated metadata. Put the Book / Chapter / Verses / Passage link table under `## Passages`, order it canonically, and display passage titles while targeting their actual filenames. Fifteen profiles retain `identity-review` status. Do not merge unresolved genealogy correspondences, same-named people, or disputed place identifications solely because an auxiliary index groups them together.

Candidate aid: STEPBible TIPNR, STEPBible.org, CC BY 4.0, commit `5de0a47f35f0fc13dfe1430d104e5db8a4285f9c`. Naming records and reference candidates were checked against the local ESV text. Generic translations, ordinary capitalized words, editorial headings, and absent textual variants were excluded. A final coverage audit added 154 explicit ESV name occurrences not captured by the initial candidate matching, with narrative/genealogy context used for identification. Source AI-generated biographical descriptions were not imported. Ancestors, tribes/peoples, places, royal titles, named deities and divine designations, named objects, textual sources, and uncertain profiles have separately scoped records. The literal-reference index does not complete biographical, historical, or theological research.

This request expressly authorized the Bible-folder reads necessary for the remaining-book name search and passage validation. No Bible files were modified. Every new association was checked for a literal name form; every saved note and table row count was verified; all 808 pre-existing ontology notes outside the change plan were verified unchanged. Final Ontology inventory: 151 directories and 5,024 Markdown files, with 4,619 notes containing Passages tables.

Audit, attribution, scope decisions, per-book totals, original copies of updated notes, and verification results are saved in `Sources/Name-Index-Joshua-Revelation-2026-11-05/`. Its `index.json` maps source keys to canonical paths and literal references for future work. Reuse this mapping, preserve existing tables, and reassess unresolved identities before merging records. Source: https://github.com/STEPBible/STEPBible-Data ; license: https://creativecommons.org/licenses/by/4.0/ .

## Removal of generated ontology passage links - November 5, 2026

The owner requested removal of all generated passage links from Ontology and will make connections manually. Removed 21,950 passage wikilinks from 4,619 notes, retaining their displayed passage titles as plain text and renaming the table column to Passage. All 5,024 ontology Markdown files and their property values were preserved. Other content and non-passage links were preserved. Only Ontology notes and this guide were changed; the Bible folder was not accessed for this removal.

The complete ontology scan verified that no Bible passage wikilinks remain. Keep reference tables as plain text and let the owner decide which connections deserve graph links. Earlier linked-index descriptions above are historical and do not authorize recreating those links.

## Removal of ontology passage tables - November 5, 2026

The owner requested removal of all passage tables and will use keyword searches to find passages. Removed the generated Passages headings and tables from 4,619 ontology notes. All 5,024 Markdown files, their frontmatter property values, and other content were preserved. Saved files were checked and no passage tables remain. Do not recreate passage tables, sections, or links without an explicit request. Earlier indexing and table-format instructions are historical and are superseded by this preference. The Bible folder was not accessed or modified.
