#!/usr/bin/env python3
"""Список файлов для работы без интернета (пилот: математика 4 класса, русское отделение).
Запуск из корня репозитория:  python3 tools/build-offline-manifest.py
Результат: offline/math-4-ru.json — по четвертям: страницы, скрипты, стили и озвучка каждого урока нового формата.
Файл нужно пересобирать после добавления или изменения уроков (скрипт сам проверяет, что все файлы существуют)."""
import re, os, json, hashlib, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
SUBJ = 'grades/grade-4/math'
EXTRA = ['assets/ru-speech.js']          # minifilm.js подгружает его сам
def rel(base_dir, ref):
    p = os.path.normpath(os.path.join(base_dir, ref.split('?')[0].split('#')[0]))
    return p.replace(os.sep, '/')
idx = open(f'{SUBJ}/index.html', encoding='utf-8').read()
heads = [(m.start(), int(m.group(1))) for m in re.finditer(r'data-i18n="q(\d)_heading"', idx)]
cards = [(m.start(), m.group(1)) for m in re.finditer(r'<a href="([^"#?]+-lesson\.html)"', idx)]
def quarter_of(pos):
    q = 1
    for p, n in heads:
        if p <= pos: q = n
    return q
packs = {q: [] for q in (1, 2, 3, 4)}
for pos, href in cards:
    packs[quarter_of(pos)].append(href)
out = {'id': 'math-4-ru', 'title': 'Математика, 4 класс', 'quarters': []}
total_lessons = 0
for q in (1, 2, 3, 4):
    files, audio, seen = [], [], set()
    def add(path, bucket=files):
        if path in seen: return
        if not os.path.exists(path): sys.exit('НЕТ ФАЙЛА: ' + path)
        seen.add(path); bucket.append({'u': path, 's': os.path.getsize(path)})
    if q == 1: add(f'{SUBJ}/index.html')
    for href in packs[q]:
        page = f'{SUBJ}/{href}'; add(page)
        html = open(page, encoding='utf-8').read()
        for ref in re.findall(r'(?:src|href)="([^"]+)"', html):
            if re.match(r'(https?:)?//', ref) or ref.startswith('#'): continue
            if ref.endswith('.html'): continue
            add(rel(SUBJ, ref))
        for fid in re.findall(r'films/(math4-[a-z0-9]+)\.js', html):
            src = open(f'assets/films/{fid}.js', encoding='utf-8').read()
            n = len(re.findall(r'say:\s*"', src))
            for i in range(1, n + 1):
                add(f'assets/audio/films/{fid}-{i}.mp3', audio)
    for e in EXTRA: add(e)
    total_lessons += len(packs[q])
    h = hashlib.sha1(json.dumps([files, audio], sort_keys=True).encode()).hexdigest()[:10]
    out['quarters'].append({'q': q, 'lessons': len(packs[q]), 'version': h, 'files': files, 'audio': audio,
                            'bytes': sum(x['s'] for x in files + audio)})
assert total_lessons == len(cards), 'не все уроки попали в четверти'
os.makedirs('offline', exist_ok=True)
json.dump(out, open('offline/math-4-ru.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
for q in out['quarters']:
    print(q['q'], 'четверть:', q['lessons'], 'уроков,', len(q['files']), 'файлов,', len(q['audio']), 'озвучек,', round(q['bytes'] / 1048576, 1), 'МБ')
