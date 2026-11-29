"""Checks that the quotations in a research document really occur in the source texts.

Usage:
    python3 tools/research/check_quotes.py <folder of source .txt files> <research document.md> [--fuzzy]

A quotation is text in backticks, in 「」, or in double quotes that contains Latin letters. One
quotation may be given in pieces separated by " / " or " … " (line breaks or elisions); each piece
is looked for on its own. Whitespace is ignored when comparing, because scanned texts break lines
and double their spaces unpredictably.

Without --fuzzy the script lists every piece it could not find word for word. With --fuzzy it
then looks for the closest passage, ignoring case, punctuation and recognition noise, and says how
alike it is: OK (0.90 and up) is the same sentence with scanning noise; NEAR is worth reading by
eye; NONE means the piece is not in these texts, which is right for a quotation from a web page
and wrong for one that claims to come from them.

The source texts stay outside the project: only public-domain or author-published texts may be
kept for searching at all (see CLAUDE.md).
"""
import difflib
import glob
import os
import re
import sys


def squeeze(text):
    return re.sub(r'\s+', '', text)


def letters(text):
    return re.sub(r'[^a-z0-9]', '', text.lower())


def quoted_pieces(document):
    quotes = (
        re.findall(r'`([^`\n]{12,})`', document)
        + re.findall(r'「([^」\n]{12,})」', document)
        + re.findall(r'"([^"\n]{12,})"', document)
        + re.findall(r'“([^”\n]{12,})”', document)
    )
    for quote in quotes:
        if not re.search(r'[A-Za-z]{4,}', quote):
            continue
        if quote.startswith(('docs/', 'src/', 'tools/', '/', 'http')):
            continue
        if re.search(r'\.(txt|md|json|jpg|png|ts|mjs)\b', quote) and ' ' not in quote.strip():
            continue
        for piece in re.split(r'\s+/\s+|\s*…\s*|\s*\.\.\.\s*', quote):
            piece = piece.strip()
            if len(squeeze(piece)) >= 10 and re.search(r'[A-Za-z]{3,}', piece):
                yield piece


def closest(piece, sources):
    """The best match of a piece in any source: (similarity from 0 to 1, file name)."""
    wanted = letters(piece)
    best = (0.0, '')
    if len(wanted) < 14:
        return best
    for name, text in sources.items():
        for start in range(0, max(1, len(wanted) - 12), 6):
            anchor = wanted[start:start + 12]
            at = text.find(anchor)
            while at != -1:
                window = text[max(0, at - start - 5): at - start + len(wanted) + 5]
                ratio = difflib.SequenceMatcher(None, wanted, window).ratio()
                if ratio > best[0]:
                    best = (ratio, name)
                if best[0] > 0.97:
                    return best
                at = text.find(anchor, at + 1)
    return best


def main():
    arguments = [argument for argument in sys.argv[1:] if not argument.startswith('--')]
    if len(arguments) != 2:
        sys.exit(__doc__)
    source_folder, document_path = arguments
    fuzzy = '--fuzzy' in sys.argv
    texts = {}
    for path in glob.glob(os.path.join(source_folder, '*.txt')):
        texts[os.path.basename(path)] = open(path, encoding='utf-8', errors='replace').read()
    exact = {name: squeeze(text) for name, text in texts.items()}
    loose = {name: letters(text) for name, text in texts.items()} if fuzzy else {}

    checked = missing = 0
    for piece in quoted_pieces(open(document_path, encoding='utf-8').read()):
        checked += 1
        variants = [squeeze(piece), squeeze(piece.replace('’', "'").replace('–', '-'))]
        if any(variant in text for variant in variants for text in exact.values()):
            continue
        missing += 1
        if fuzzy:
            ratio, name = closest(piece, loose)
            verdict = 'OK  ' if ratio >= 0.9 else ('NEAR' if ratio >= 0.75 else 'NONE')
            print(f'{verdict} {ratio:.2f} {name:16s} {piece[:100]}')
        else:
            print('MISSING:', piece[:110])
    print(f'{os.path.basename(document_path)}: {checked} quoted pieces, {missing} not found word for word')


if __name__ == '__main__':
    main()
