#!/usr/bin/env python3
"""Список файлов для работы без интернета (пилот: математика 4 класса, русское отделение).
Запуск из корня репозитория:  python3 tools/build-offline-manifest.py
Результат: offline/math-4-ru.json — по четвертям: страницы, скрипты, стили и озвучка каждого урока нового формата.
Файл нужно пересобирать после добавления или изменения уроков (скрипт сам проверяет, что все файлы существуют)."""
import re, os, json, hashlib, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
PACKS = {   # id: (папка предмета, шаблон id фильмов, название, файл результата)
    'math-4-ru': ('grades/grade-4/math', r'math4-[a-z0-9]+', 'Математика, 4 класс'),
    'math-1-ru': ('grades/grade-1/math', r'math1-[a-z0-9]+', 'Математика, 1 класс'),
    'math-2-ru': ('grades/grade-2/math', r'math2-[a-z0-9]+', 'Математика, 2 класс'),
    'math-3-ru': ('grades/grade-3/math', r'math3-[a-z0-9]+', 'Математика, 3 класс'),
    'alp-1-kz': ('grades/grade-1-kaz/alippe', r'alp1-[a-z0-9]+', 'Әліппе, 1 сынып'),
    'mat-3-kz': ('grades/grade-3-kaz/math', r'matk3-[a-z0-9]+', 'Математика, 3 сынып'),
    'mat-2-kz': ('grades/grade-2-kaz/math', r'matk2-[a-z0-9]+', 'Математика, 2 сынып'),
    'mat-1-kz': ('grades/grade-1-kaz/matematika', r'matk1-[a-z0-9]+', 'Математика, 1 сынып'),
    'ana-1-kz': ('grades/grade-1-kaz/anatili', r'ana1-[a-z0-9]+', 'Ана тілі, 1 сынып'),
    'gram-1-ru': ('grades/grade-1/reading', r'gram1-[a-z0-9]+', 'Грамота, 1 класс'),
    'lit-2-ru': ('grades/grade-2/literature', r'lit2-[a-z0-9]+', 'Литературное чтение, 2 класс'),
    'rus-2-ru': ('grades/grade-2/russian', r'rus2-[a-z0-9]+', 'Русский язык, 2 класс'),
    'rus-3-ru': ('grades/grade-3/russian', r'rus3-[a-z0-9]+', 'Русский язык, 3 класс'),
    'rus-4-ru': ('grades/grade-4/russian', r'rus4-[a-z0-9]+', 'Русский язык, 4 класс'),
    'rus-4-kz': ('grades/grade-4-kaz/rusyaz', r'rus4k-[a-z0-9]+', 'Русский язык, 4 класс (каз. отделение)'),
    'dig-4-ru': ('grades/grade-4/digital', r'dig4-[a-z0-9_-]+', 'Цифровая грамотность, 4 класс'),
    'dig-4-kz': ('grades/grade-4-kaz/digital', r'dig4k-[a-z0-9-]+', 'Цифрлық сауаттылық, 4 сынып'),
    'est-4-ru': ('grades/grade-4/estestvo', r'est4-[a-z0-9_-]+', 'Естествознание, 4 класс'),
    'izo-4-ru': ('grades/grade-4/izo', r'izo4-[a-z0-9_-]+', 'Изобразительное искусство, 4 класс'),
    'muz-4-ru': ('grades/grade-4/muzyka', r'muz4-[a-z0-9_-]+', 'Музыка, 4 класс'),
    'poz-2-kz': ('grades/grade-2-kaz/poznanie', r'poz2k-[a-z0-9]+', 'Дүниетану, 2 сынып'),
    'est-2-kz': ('grades/grade-2-kaz/estestvo', r'estk2-[a-z0-9]+', 'Жаратылыстану, 2 сынып'),
    'est-3-ru': ('grades/grade-3/estestvo', r'est3-[a-z0-9]+', 'Естествознание, 3 класс'),
    'poz-3-ru': ('grades/grade-3/poznanie', r'poz3-[a-z0-9]+', 'Познание мира, 3 класс'),
    'est-3-kz': ('grades/grade-3-kaz/estestvo', r'estk3-[a-z0-9]+', 'Жаратылыстану, 3 сынып'),
    'fiz-4-kz': ('grades/grade-4-kaz/fizra', r'fiz4k-[a-z0-9_-]+', 'Дене тәрбиесі, 4 сынып'),
    'mat-4-kz': ('grades/grade-4-kaz/math', r'math4k-[a-z0-9_-]+', 'Математика, 4 сынып'),
    'est-4-kz': ('grades/grade-4-kaz/estestvo', r'est4k-[a-z0-9]+', 'Жаратылыстану, 4 сынып'),
    'rus-3-kz': ('grades/grade-3-kaz/rusyaz', r'rus3k-[a-z0-9]+', 'Русский язык, 3 класс (каз. отделение)'),
    'eng-3': ('grades/grade-3/english', r'eng3-[a-z0-9-]+', 'Английский язык, 3 класс'),
    'dig-3': ('grades/grade-3/digital', r'dig3-[a-z0-9-]+', 'Цифровая грамотность, 3 класс'),
    'izo-3': ('grades/grade-3/izo', r'izo3r1-[a-z0-9-]+', 'Изобразительное искусство, 3 класс'),
    'hud-3': ('grades/grade-3/hudtrud', r'hud3r1-[a-z0-9-]+', 'Художественный труд, 3 класс'),
    'muz-3': ('grades/grade-3/muzyka', r'muz3r1-[a-z0-9-]+', 'Музыка, 3 класс'),
    'sam-3': ('grades/grade-3/samopoznanie', r'sam3-[a-z0-9-]+', 'Самопознание, 3 класс'),
    'kaz-3-ru': ('grades/grade-3/kazakh', r'kaz3r-[a-z0-9]+', 'Казахский язык, 3 класс'),
    'poz-3-kz': ('grades/grade-3-kaz/poznanie', r'poz3k-[a-z0-9]+', 'Дүниетану, 3 сынып'),
    'poz-2-ru': ('grades/grade-2/poznanie', r'poz2-[a-z0-9]+', 'Познание мира, 2 класс'),
    'poz-4-ru': ('grades/grade-4/poznanie', r'poz4-[a-z0-9_-]+', 'Познание мира, 4 класс'),
    'poz-4-kz': ('grades/grade-4-kaz/poznanie', r'poz4k-[a-z0-9_-]+', 'Дүниетану, 4 сынып'),
    'izo-4-kz': ('grades/grade-4-kaz/izo', r'izo4k-[a-z0-9_-]+', 'Бейнелеу өнері, 4 сынып'),
    'eng-4-kz': ('grades/grade-4-kaz/english', r'eng4k-[a-z0-9_-]+', 'Ағылшын тілі, 4 сынып'),
    'tru-4-kz': ('grades/grade-4-kaz/trud', r'tru4k-[a-z0-9_-]+', 'Еңбекке баулу, 4 сынып'),
    'muz-4-kz': ('grades/grade-4-kaz/muzyka', r'muz4k-[a-z0-9_-]+', 'Музыка, 4 сынып'),
    'fiz-4-ru': ('grades/grade-4/fizra', r'fiz4-[a-z0-9_-]+', 'Физическая культура, 4 класс'),
    'tru-3': ('grades/grade-3/trud', r'tru3r1-[a-z0-9-]+', 'Трудовое обучение, 3 класс'),
    'tru-4-ru': ('grades/grade-4/trud', r'tru4-[a-z0-9_-]+', 'Трудовое обучение, 4 класс'),
    'lit-4-ru': ('grades/grade-4/literature', r'lit4-[a-z0-9]+', 'Литературное чтение, 4 класс'),
    'lit-3-ru': ('grades/grade-3/literature', r'lit3-[a-z0-9]+', 'Литературное чтение, 3 класс'),
    'eng-4-ru': ('grades/grade-4/english', r'eng4-[a-z0-9_-]+', 'Английский язык, 4 класс'),
    'kaz-4-ru': ('grades/grade-4/kazakh', r'kaz4-[a-z0-9_-]+', 'Казахский язык, 4 класс'),
    'kaz-4-kz': ('grades/grade-4-kaz/kazakh', r'kaz4k-[a-z0-9_-]+', 'Қазақ тілі, 4 сынып'),
    'adeb-4-kz': ('grades/grade-4-kaz/adebiet', r'adeb4k-[a-z0-9_-]+', 'Әдебиеттік оқу, 4 сынып'),
    'hud-3-kz': ('grades/grade-3-kaz/hudtrud', r'hud3k-[a-z0-9_-]+', 'Көркем еңбек, 3 сынып'),
    'izo-3-kz': ('grades/grade-3-kaz/izo', r'izo3k-[a-z0-9_-]+', 'Бейнелеу өнері, 3 сынып'),
    'trud-3-kz': ('grades/grade-3-kaz/trud', r'tru3k-[a-z0-9_-]+', 'Еңбекке баулу, 3 сынып'),
    'eng-3-kz': ('grades/grade-3-kaz/english', r'eng3k-[a-z0-9_-]+', 'Ағылшын тілі, 3 сынып'),
    'dig-3-kz': ('grades/grade-3-kaz/digital', r'dig3k-[a-z0-9_-]+', 'Цифрлық сауаттылық, 3 сынып'),
    'muz-3-kz': ('grades/grade-3-kaz/muzyka', r'muz3k-[a-z0-9_-]+', 'Музыка, 3 сынып'),
    'kaz-3-kz': ('grades/grade-3-kaz/kazakh', r'kaz3k-[a-z0-9_-]+', 'Қазақ тілі, 3 сынып'),
    'adeb-3-kz': ('grades/grade-3-kaz/adebiet', r'adeb3k-[a-z0-9_-]+', 'Әдебиеттік оқу, 3 сынып'),
    'sam-3-kz': ('grades/grade-3-kaz/samopoznanie', r'sam3k-[a-z0-9_-]+', 'Өзін-өзі тану, 3 сынып'),
    'sam-4-kz': ('grades/grade-4-kaz/samopoznanie', r'sam4k-[a-z0-9_-]+', 'Өзін-өзі тану, 4 сынып'),
    'samo-4-ru': ('grades/grade-4/samopoznanie', r'samo4-[a-z0-9_-]+', 'Самопознание, 4 класс'),
    'logic': ('logic', None, 'Задачи на логику, 1–11 классы'),
}
PID = sys.argv[1] if len(sys.argv) > 1 else 'math-4-ru'
SUBJ, FILM, TITLE = PACKS[PID]
EXTRA = ['assets/ru-speech.js']          # minifilm.js подгружает его сам
def rel(base_dir, ref):
    p = os.path.normpath(os.path.join(base_dir, ref.split('?')[0].split('#')[0]))
    return p.replace(os.sep, '/')
if PID == 'logic':   # одна страница + скрипты и данные задач: единый блок
    def add_one(path, bucket, seen):
        if path in seen: return
        if not os.path.exists(path): sys.exit('НЕТ ФАЙЛА: ' + path)
        seen.add(path); bucket.append({'u': path, 's': os.path.getsize(path)})
    files, seen = [], set(); add_one('logic/index.html', files, seen)
    html = open('logic/index.html', encoding='utf-8').read()
    for ref in re.findall(r'(?:src|href)="([^"]+)"', html):
        if re.match(r'(https?:)?//', ref) or ref.startswith('#') or ref.endswith('.html'): continue
        if ref.split('?')[0].endswith(('.js', '.css')): add_one(rel('logic', ref), files, seen)
    tasks = sum(len(re.findall(r'"id":', open(f, encoding='utf-8').read())) for f in [x['u'] for x in files] if f.startswith('assets/logic-data/'))
    h = hashlib.sha1(json.dumps(files, sort_keys=True).encode()).hexdigest()[:10]
    out = {'id': PID, 'title': TITLE, 'quarters': [{'label': 'Все задачи', 'unit': 'задач', 'q': 1, 'lessons': tasks, 'version': h, 'files': files, 'audio': [], 'bytes': sum(x['s'] for x in files)}]}
    os.makedirs('offline', exist_ok=True)
    json.dump(out, open(f'offline/{PID}.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print('логика:', tasks, 'задач,', len(files), 'файлов,', round(out['quarters'][0]['bytes'] / 1048576, 2), 'МБ')
    sys.exit(0)
idx = open(f'{SUBJ}/index.html', encoding='utf-8').read()
heads = [(m.start(), int(m.group(1))) for m in re.finditer(r'data-i18n="q(\d)_heading"', idx)]
LABEL = None
if not heads:   # разделы «Часть N» вместо четвертей
    heads = [(m.start(), int(m.group(1))) for m in re.finditer(r'quarter-heading">Часть (\d)', idx)]
    LABEL = 'Часть '
cards = [(m.start(), m.group(1)) for m in re.finditer(r'<a href="([^"#?]+-lesson\.html)"', idx)]
def quarter_of(pos):
    q = 1
    for p, n in heads:
        if p <= pos: q = n
    return q
QS = sorted({n for _, n in heads}) or [1]
_used = sorted({quarter_of(pos) for pos, _ in cards})
if len(_used) == 1 and PID != 'math-4-ru':   # все уроки одним списком (русский язык)
    QS = _used; LABEL = 'Все уроки'
packs = {q: [] for q in QS}
for pos, href in cards:
    packs[quarter_of(pos)].append(href)
out = {'id': PID, 'title': TITLE, 'quarters': []}
total_lessons = 0
for q in QS:
    files, audio, seen = [], [], set()
    def add(path, bucket=files):
        if path in seen: return
        if not os.path.exists(path): sys.exit('НЕТ ФАЙЛА: ' + path)
        seen.add(path); bucket.append({'u': path, 's': os.path.getsize(path)})
    if q == QS[0]: add(f'{SUBJ}/index.html')
    for href in packs[q]:
        page = f'{SUBJ}/{href}'; add(page)
        html = open(page, encoding='utf-8').read()
        for ref in re.findall(r'(?:src|href)="([^"]+)"', html):
            if re.match(r'(https?:)?//', ref) or ref.startswith('#'): continue
            if ref.endswith('.html'): continue
            add(rel(SUBJ, ref))
        for fid in re.findall(r'films/(' + FILM + r')\.js', html):
            src = open(f'assets/films/{fid}.js', encoding='utf-8').read()
            n = len(re.findall(r'say:\s*"', src))
            for i in range(1, n + 1):
                if os.path.exists(f'assets/audio/films/{fid}-{i}.mp3'): add(f'assets/audio/films/{fid}-{i}.mp3', audio)
    for e in EXTRA: add(e)
    total_lessons += len(packs[q])
    h = hashlib.sha1(json.dumps([files, audio], sort_keys=True).encode()).hexdigest()[:10]
    out['quarters'].append({**({'label': LABEL if LABEL == 'Все уроки' else LABEL + str(q)} if LABEL else {}), 'q': q, 'lessons': len(packs[q]), 'version': h, 'files': files, 'audio': audio,
                            'bytes': sum(x['s'] for x in files + audio)})
assert total_lessons == len(cards), 'не все уроки попали в четверти'
os.makedirs('offline', exist_ok=True)
json.dump(out, open(f'offline/{PID}.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
for q in out['quarters']:
    print(q['q'], 'четверть:', q['lessons'], 'уроков,', len(q['files']), 'файлов,', len(q['audio']), 'озвучек,', round(q['bytes'] / 1048576, 1), 'МБ')

# общий список пакетов для экрана «Без интернета» (offline-manager.html)
_ix = []
for _f in sorted(os.listdir('offline')):
    if _f.endswith('.json') and _f != 'index.json':
        _m = json.load(open('offline/' + _f, encoding='utf-8')); _ix.append({'id': _m['id'], 'title': _m['title']})
_first = ['math-4-ru', 'rus-4-ru', 'rus-4-kz', 'lit-4-ru', 'eng-4-ru']
_ix.sort(key=lambda p: (_first.index(p['id']) if p['id'] in _first else 50, p['id']))
json.dump({'packs': _ix}, open('offline/index.json', 'w', encoding='utf-8'), ensure_ascii=False)
