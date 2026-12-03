#!/usr/bin/env python3
"""Insert ^chapter-verse identifiers into Bible Markdown, in place.

Usage: python verse_block_ids.py Genesis.md

Only marker text (and, if needed, a separating space) is inserted. Existing
line breaks, including CRLF versus LF, are preserved byte-for-byte. This
script does not create new paragraphs or insert any newline characters.
"""

import argparse
import os
import re
import stat
import tempfile
from collections import defaultdict
from pathlib import Path

# Chapters begin with a bold number at the start of a physical line.
# IMPORTANT: Psalms often has a title between that number and verse 1:
#     **3** A PSALM OF DAVID.
#
# Requiring <sup>1</sup> immediately after **3** would incorrectly leave us
# in Psalm 2 and raise "Unexpected verse 2:1; expected 2:13".
# Headings also close the preceding verse so markers go before section titles.
TOKEN = re.compile(
    r"(?m)^(?P<heading>[ \t]*#{1,6}[ \t]+[^\r\n]*)"
    r"|(?P<chapter>"
    r"(?:^[ \t]*|(?<=\s))"
    r"\*\*(?P<chapter_no>\d+)\*\*"
    r"(?=[ \t\u00a0]+<sup>1</sup>|[ \t]*$)"
    r")"
    r"|(?P<verse><sup>(?P<verse_no>\d+)</sup>)"
)
BLOCK_ID_AT_END = re.compile(r"(?<!\S)\^(\d+)-(\d+)$")
ANY_BLOCK_ID = re.compile(r"(?<!\S)\^\d+-\d+(?!\S)")


def insert_block_ids(source: str) -> tuple[str, int, int]:
    """Return (modified_text, chapter_count, verse_count).

    Preserves existing line breaks and formatting.
    Allows skipped verse numbers while reporting gaps.
    Reprocessing is idempotent.
    """
    chapter = None
    current = None
    last_verse = defaultdict(int)
    chapters = []
    insertions = []
    verse_count = 0
    verse_gaps = []

    def close_verse(stop: int) -> None:
        nonlocal current, verse_count

        if current is None:
            return

        ch, v, start = current
        end = stop

        while end > start and source[end - 1].isspace():
            end -= 1

        if end == start:
            raise ValueError(f"Empty verse {ch}:{v}")

        verse_body = source[start:end]
        existing = BLOCK_ID_AT_END.search(verse_body)

        if existing:
            old = (int(existing.group(1)), int(existing.group(2)))

            if old != (ch, v):
                raise ValueError(
                    f"Incorrect existing ID ^{old[0]}-{old[1]} "
                    f"at the end of verse {ch}:{v}"
                )
        else:
            if ANY_BLOCK_ID.search(verse_body):
                raise ValueError(
                    f"Misplaced or duplicate block ID in verse {ch}:{v}"
                )

            marker = f" ^{ch}-{v}"

            if (
                end == stop
                and stop < len(source)
                and not source[stop].isspace()
            ):
                marker += " "

            insertions.append((end, marker))

        verse_count += 1
        current = None

    for token in TOKEN.finditer(source):
        if token.group("heading") is not None:
            close_verse(token.start())

        elif token.group("chapter") is not None:
            close_verse(token.start())

            new_chapter = int(token.group("chapter_no"))

            if chapters and new_chapter != chapters[-1] + 1:
                raise ValueError(
                    f"Unexpected chapter {new_chapter} "
                    f"after {chapters[-1]}"
                )

            chapters.append(new_chapter)
            chapter = new_chapter

        else:
            close_verse(token.start())

            verse = int(token.group("verse_no"))

            if chapter is None:
                raise ValueError(
                    "Found a verse before its chapter number"
                )

            previous_verse = last_verse[chapter]

            # Reject duplicates and decreasing verse numbers.
            if verse <= previous_verse:
                raise ValueError(
                    f"Duplicate or out-of-order verse "
                    f"{chapter}:{verse}; "
                    f"previous verse was "
                    f"{chapter}:{previous_verse}"
                )

            # Allow gaps, but record them for review.
            if verse > previous_verse + 1:
                missing = list(
                    range(previous_verse + 1, verse)
                )
                verse_gaps.append((chapter, missing))

            last_verse[chapter] = verse
            current = (chapter, verse, token.end())

    close_verse(len(source))

    if not chapters or not verse_count:
        raise ValueError(
            "No chapters and verses detected"
        )

    # Apply insertions right-to-left.
    result = source

    for offset, marker in reversed(insertions):
        result = (
            result[:offset]
            + marker
            + result[offset:]
        )

    # Verify that line endings are unchanged.
    if (
        result.count("\r") != source.count("\r")
        or result.count("\n") != source.count("\n")
    ):
        raise AssertionError(
            "A line ending was unexpectedly added or removed"
        )

    # Report omitted or potentially missing verses.
    if verse_gaps:
        print("\nNOTICE: Verse numbering gaps detected:")

        for chapter_no, missing in verse_gaps:
            missing_text = ", ".join(
                str(v) for v in missing
            )
            print(
                f"  Chapter {chapter_no}: "
                f"missing verse(s) {missing_text}"
            )

        print(
            "Review these gaps against "
            "the source translation.\n"
        )

    return result, len(chapters), verse_count

def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input", type=Path, help="Markdown file to update in place")
    args = parser.parse_args()
    path = args.input

    # read_text() uses universal-newline translation; decoding raw bytes
    # directly is necessary to preserve CRLF exactly.
    original_bytes = path.read_bytes()
    source = original_bytes.decode("utf-8")
    updated, chapters, verses = insert_block_ids(source)
    updated_bytes = updated.encode("utf-8")

    if updated_bytes != original_bytes:
        temp_name = None
        try:
            with tempfile.NamedTemporaryFile(
                mode="wb", dir=path.parent, prefix=f".{path.name}.",
                suffix=".tmp", delete=False
            ) as temp:
                temp_name = temp.name
                temp.write(updated_bytes)
            os.chmod(temp_name, stat.S_IMODE(path.stat().st_mode))
            os.replace(temp_name, path)
        finally:
            if temp_name is not None and os.path.exists(temp_name):
                os.unlink(temp_name)

    status = "Updated" if updated_bytes != original_bytes else "Already up to date"
    print(f"{status}: {path} ({chapters} chapters, {verses} verse IDs)")


if __name__ == "__main__":
    main()
