# Vault Guide

Last updated: November 3, 2026.

This is the working reference for continuing development of Biblical Theology & Apologetics. Read it before proposing or applying vault changes. The owner's current instructions take precedence over older plans, generated tools, templates, and audit recommendations.

## Owner's standing instructions

1. **Stay out of the Bible folder.** Automated work must not enter, enumerate, search, open, read, hash, write, or validate links into it. Do not perform a whole-vault recursive scan, a whole-vault backup/hash operation, or another indirect operation that includes it. Scripture references may be recorded as plain text in permitted notes. A Scripture reference is not permission to access a local Scripture file.
2. **Do not fill in research notes without an explicit request.** Creating structure, setting up properties, auditing, or maintaining the vault does not authorize writing research prose. Do not insert headings, summaries, arguments, conclusions, quotes, citations, links, or placeholder sections into subject notes by default.
3. **The three research collections use blank properties-only scaffolds.** Keep the standard properties block below at the top of every Markdown file in Ontology, Lexicon, and Other Literature. Leave its values blank until the owner requests otherwise. Do not automatically assign classifications, IDs, statuses, aliases, passages, or interpretations.
4. **Keep this guide developed and current.** The guide may contain the operational information needed to continue work. It is deliberately different from a subject note.
5. **No Theology hierarchy.** The owner removed Theology because theological understanding should emerge from study. Do not recreate it or replace it with another doctrine-first hierarchy. Existing subject labels are things to investigate, not required beliefs or conclusions.
6. Preserve existing user work. Do not overwrite content, rename/move records, delete directories, clear trash, change application settings, install plugins, or commit changes unless the task authorizes those actions. In any ambiguity, prepare a concrete proposal within the permitted scope before applying it.

## Current verified research structure

| Collection | Directories, including root | Markdown files | Current intended contents |
|---|---:|---:|---|
| Ontology | 160 | 858 | Blank properties block only |
| Lexicon | 38 | 236 | Blank properties block only |
| Other Literature | 151 | 355 | Blank properties block only |
| **Total** | **349** | **1,449** | **1,449 properties-only scaffolds** |

All 1,449 files were checked during the properties update. Nine remaining assistant-authored research bodies were removed; the owner had already cleared Divine Council. No user-authored research body was found in those three collections during that update. This records a point-in-time result; preserve any content the owner adds later rather than assuming it can be cleared again.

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

## Collection responsibilities

| Location | Purpose | Scope rule |
|---|---|---|
| Ontology | Canonical records for entities, concepts, events, places, practices, traditions, and methods | One record per distinct subject, with a clear scope when developed |
| Lexicon | Language-specific lexemes, roots, lexical methods, and disputed linguistic readings | Distinguish language, grammatical identity, senses, and corpus |
| Other Literature | Ancient works, components, and existing corpus-specific textual witnesses | Distinguish a work, a part, a witness, an edition, and a modern study |
| Sources | Original PDFs and records for modern sources actually consulted | Preserve attachments; attribute claims to the actual speaker/author |
| Lessons | Teaching derived from research | Separate audience adaptation from the evidence and research record |
| Templates | Reusable forms for work the owner explicitly requests | Templates are optional work aids, not permission to populate notes |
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
| id | Unique, stable local record identifier; retain it through renames/moves |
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
