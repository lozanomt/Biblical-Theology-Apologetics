# Biblical proper-name index: Joshua through Revelation

Completed November 5, 2026.

Indexed 61 books using 2,038 local ESV passage notes. Created 3,654 ontology notes and updated 562 existing notes. The affected notes contain 21,306 unique passage rows, including preserved references from previous indexing. 34,691 note–verse/fragment associations were checked against literal name forms.

Records include people, peoples and tribes, places, divine designations, named times, objects, textual sources, and other explicitly named subjects. These are naming profiles, not a verified count of distinct historical people, sites, or surviving works. A separately scoped note does not establish that two profiles represent different historical entities. Some identifications remain open. Ordinary capitalized words, unexpressed names supplied only by interpretation, and non-ESV textual variants were excluded. Scripture superscriptions were included when present in the passage body; editorial section headings were excluded. Unnumbered opening Scripture fragments are identified as fragments in the JSON rather than assigned an invented verse number.

## Format

Each affected note has populated id, type, aliases, status, and kind properties. An empty aliases list means no additional verified name form was available. A Passages table beneath the properties lists Book, Chapter, Verses, and Passage link. Rows use full passage ranges and display passage titles. Existing note content, metadata values, aliases, and earlier passage rows were retained. New duplicate-named profiles have qualified filenames. No Bible files were modified.

## Method and source

The candidate and disambiguation aid was [STEPBible TIPNR](https://github.com/STEPBible/STEPBible-Data), STEPBible.org, commit `5de0a47f35f0fc13dfe1430d104e5db8a4285f9c`, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [Exact dataset snapshot](https://raw.githubusercontent.com/STEPBible/STEPBible-Data/5de0a47f35f0fc13dfe1430d104e5db8a4285f9c/Proper%20Nouns/TIPNR%20-%20Translators%20Individualised%20Proper%20Names%20with%20all%20References%20-%20STEPBible.org%20CC%20BY.txt).

Adaptation: extracted naming records and reference candidates; checked literal ESV spellings in the local text; corrected translation-label and spelling omissions; supplemented with a capitalization audit and text-wide searches; separated ancestors from collective uses, people from places, repeated names, royal titles from inferred rulers, deity names from biblical divine designations, and uncertain geographical or personal equivalences. The final coverage audit resolved 154 additional literal ESV occurrences from immediate narrative or genealogy context. AI-generated biographical descriptions in TIPNR were not imported. References do not assert the truth of a proposed identification or interpretation.

## Profiles requiring identity review

- Aharah
- Elijah (person - 1 Chronicles 8.27)
- Elijah (person - Ezra 10.21)
- Elijah (person - Ezra 10.26)
- Hermes (person - Romans 16.14)
- Shephuphan
- Aroer (Gad)
- James (James 1.1)
- James (Jude 1.1)
- Jude (letter sender)
- James (son of Mary)
- Mary wife of Clopas
- Alphaeus (father of Levi)
- Cleopas
- Clopas

## Audit files

- `index.json`: record-to-file mapping, source keys, literal name evidence, passage targets, per-book totals, and coverage decisions.
- `before-change-notes.json`: original contents of the existing notes updated by this pass.
- `verification.json`: saved-file and preservation checks.
- `before-vault-guide.md.txt`: guide contents before this indexing update.

## Book coverage

| Book | Passage notes searched | Named notes linked | Verified associations |
| --- | ---: | ---: | ---: |
| Joshua | 43 | 516 | 1892 |
| Judges | 39 | 246 | 1388 |
| Ruth | 8 | 29 | 134 |
| 1 Samuel | 51 | 202 | 1877 |
| 2 Samuel | 50 | 303 | 1681 |
| 1 Kings | 63 | 285 | 1716 |
| 2 Kings | 72 | 300 | 1821 |
| 1 Chronicles | 57 | 1586 | 3152 |
| 2 Chronicles | 71 | 413 | 2142 |
| Ezra | 20 | 392 | 771 |
| Nehemiah | 25 | 576 | 1027 |
| Esther | 15 | 62 | 358 |
| Job | 43 | 40 | 324 |
| Psalms | 150 | 110 | 1563 |
| Proverbs | 21 | 15 | 122 |
| Ecclesiastes | 21 | 8 | 53 |
| Song of Solomon | 14 | 21 | 40 |
| Isaiah | 101 | 216 | 1434 |
| Jeremiah | 83 | 281 | 2444 |
| Lamentations | 5 | 14 | 87 |
| Ezekiel | 80 | 163 | 1329 |
| Daniel | 28 | 48 | 352 |
| Hosea | 13 | 53 | 248 |
| Joel | 8 | 21 | 75 |
| Amos | 13 | 71 | 265 |
| Obadiah | 4 | 24 | 39 |
| Jonah | 7 | 9 | 63 |
| Micah | 12 | 52 | 135 |
| Nahum | 3 | 19 | 31 |
| Habakkuk | 7 | 16 | 30 |
| Zephaniah | 6 | 36 | 78 |
| Haggai | 5 | 12 | 78 |
| Zechariah | 22 | 70 | 334 |
| Malachi | 8 | 16 | 98 |
| Matthew | 151 | 163 | 812 |
| Mark | 93 | 108 | 485 |
| Luke | 151 | 206 | 922 |
| John | 78 | 97 | 939 |
| Acts | 85 | 290 | 1594 |
| Romans | 41 | 80 | 453 |
| 1 Corinthians | 33 | 40 | 310 |
| 2 Corinthians | 23 | 32 | 208 |
| Galatians | 16 | 34 | 165 |
| Ephesians | 15 | 15 | 151 |
| Philippians | 12 | 24 | 119 |
| Colossians | 10 | 27 | 96 |
| 1 Thessalonians | 9 | 19 | 107 |
| 2 Thessalonians | 8 | 11 | 66 |
| 1 Timothy | 12 | 20 | 76 |
| 2 Timothy | 9 | 49 | 100 |
| Titus | 5 | 17 | 39 |
| Philemon | 4 | 16 | 35 |
| Hebrews | 22 | 48 | 220 |
| James | 12 | 11 | 41 |
| 1 Peter | 10 | 24 | 94 |
| 2 Peter | 6 | 16 | 52 |
| 1 John | 13 | 10 | 91 |
| 2 John | 3 | 4 | 10 |
| 3 John | 3 | 5 | 6 |
| Jude | 4 | 20 | 38 |
| Revelation | 42 | 64 | 281 |
