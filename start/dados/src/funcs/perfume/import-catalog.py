"""Build the bundled compact catalog from the original semicolon-delimited CSV.
Usage: python import-catalog.py path/to/fra_cleaned.csv
No packages or network access required. See README.md for source and attribution.
"""
import csv
import gzip
import json
import re
import sys
from pathlib import Path

source = Path(sys.argv[1])
rows = {}
with source.open(encoding='latin1', newline='') as file:
    for row in csv.DictReader(file, delimiter=';'):
        url = row.get('url', '')
        match = re.search(r'-(\d+)\.html$', url)
        if not match:
            continue
        def notes(key):
            return [n.strip() for n in row.get(key, '').split(',') if n.strip() and n.strip().lower() not in ('unknown', 'nan')]
        def title(value):
            return value.replace('-', ' ').title()
        year = row.get('Year', '')
        item = {
            'id': match.group(1), 'name': title(row['Perfume']), 'brand': title(row['Brand']),
            'gender': row.get('Gender', ''), 'year': int(float(year)) if re.fullmatch(r'\d+(?:\.0)?', year) else None,
            'votes': int(row.get('Rating Count', '0').replace(',', '').replace('.', '') or '0'),
            'accords': [row[f'mainaccord{i}'].strip() for i in range(1, 6) if row.get(f'mainaccord{i}', '').strip() not in ('', 'unknown', 'nan')],
            'top': notes('Top'), 'middle': notes('Middle'), 'base': notes('Base'), 'source': url
        }
        rows[item['id']] = item
target = Path(__file__).parent / 'data' / 'catalog.json.gz'
target.parent.mkdir(parents=True, exist_ok=True)
with target.open('wb') as file:
    with gzip.GzipFile(filename='', mode='wb', fileobj=file, mtime=0) as compressed:
        compressed.write(json.dumps(list(rows.values()), ensure_ascii=False, separators=(',', ':')).encode('utf8'))
print(f'{len(rows)} perfumes -> {target} ({target.stat().st_size} bytes)')
