# «Счёт до десяти» — сборка ролика (kz)

Исходника русского ролика `assets/video/grade1-math-count10.mp4` в репозитории нет, поэтому ролик пересобран заново
с настоящим Барсиком из `assets/barsik.js`. Фон, шарики, плашки и тайминг сняты с оригинала; это близкая копия, а не пиксель-в-пиксель.

## Файлы
- `captions.kk.json` — казахский текст субтитров (правится вручную). Строки с `"todo": true` — текст ещё не вставлен.
- `make_timeline.py` — собирает `timeline.provisional.json` (тайминг оригинала + текст из `captions.kk.json`).
- `scene.html` — сцена: любой кадр рисуется по времени `t`.
- `render.py` — кадры (Chromium/Playwright) → mp4 (ffmpeg), 1280×720, 30 к/с.
- `fonts/` — Nunito и Baloo 2 (лицензия OFL), с казахскими буквами.

## Команды (из корня репозитория)
```
python3 tools/count10/make_timeline.py
python3 tools/count10/render.py --out out.mp4                 # весь ролик
python3 tools/count10/render.py --frames 12,47 --png /tmp/f   # отдельные кадры
python3 tools/count10/render.py --out out.mp4 --audio voice.mp3   # со звуком
```

## Со звуком (казахская озвучка)
```
python3 tools/count10/make_audio_timeline.py <папка с kz-*.mp3> <рабочая папка>   # тайминг + дорожка voice-mix.wav
python3 tools/count10/render.py --tl timeline.kz-audio.json --audio <рабочая папка>/voice-mix.wav --out out.mp4
```
Озвучку делает страница `tools/voice-count10-kz.html` (37 файлов: фразы и числа по отдельности).
