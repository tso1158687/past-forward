"""Turns a saved web page into plain text that grep can search, one paragraph per block.

Usage:
    python3 tools/research/html2txt.py <page.html> <page.txt>

Used on the chapters of official histories published as HTML, so that every quotation in a
research document can be found again by file and line. Keep the texts outside the project.
"""
import html
import re
import sys

if len(sys.argv) != 3:
    sys.exit(__doc__)
page = open(sys.argv[1], encoding='utf-8', errors='replace').read()
page = re.sub(r'(?is)<(script|style).*?</\1>', '', page)
page = re.sub(r'(?i)<br\s*/?>', '\n', page)
page = re.sub(r'(?i)</(p|div|h[1-6]|li|tr|blockquote)>', '\n\n', page)
page = html.unescape(re.sub(r'(?s)<[^>]+>', '', page))
page = re.sub(r'[ \t]+', ' ', page)
page = re.sub(r'\n\s*\n+', '\n\n', page)
open(sys.argv[2], 'w', encoding='utf-8').write(page.strip() + '\n')
