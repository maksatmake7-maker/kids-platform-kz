#!/usr/bin/env python3
"""Рендер ролика: Chromium + Playwright рисуют кадры по времени, ffmpeg склеивает в mp4.
  python3 tools/count10/render.py --tl timeline.provisional.json --out out.mp4 [--frames 12.0,24.5] [--audio a.mp3]
"""
import argparse, json, os, subprocess, sys, http.server, threading, functools
from playwright.sync_api import sync_playwright
ap = argparse.ArgumentParser()
ap.add_argument('--tl', default='timeline.provisional.json'); ap.add_argument('--out', default='out.mp4')
ap.add_argument('--frames', default=''); ap.add_argument('--audio', default=''); ap.add_argument('--fps', type=int, default=30)
ap.add_argument('--png', default='')
a = ap.parse_args()
repo = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
H = functools.partial(http.server.SimpleHTTPRequestHandler, directory=repo)
H.log_message = lambda *x, **k: None
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H); port = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()
tl = json.load(open(os.path.join(os.path.dirname(__file__), a.tl), encoding='utf-8'))
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width':1280,'height':720}, device_scale_factor=1)
    pg.goto(f'http://127.0.0.1:{port}/tools/count10/scene.html?tl={a.tl}'); pg.wait_for_function('window.__ready===true')
    if a.frames:
        for t in [float(x) for x in a.frames.split(',')]:
            for s in (t-0.5, t):  # короткий разгон, чтобы переходы/состояния были в правильной точке
                pg.evaluate('t=>window.__render(t)', max(0, s))
            pg.screenshot(path=f'{a.png or "frame"}_{t:.2f}.png', clip={'x':0,'y':0,'width':1280,'height':720})
        b.close(); sys.exit(0)
    n = int(round(tl['duration'] * a.fps))
    tmp = a.out + '.part.mp4'
    cmd = ['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate',str(a.fps),'-c:v','mjpeg','-i','-']
    if a.audio: cmd += ['-i', a.audio]
    cmd += ['-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-movflags','+faststart']
    if a.audio: cmd += ['-c:a','aac','-b:a','160k','-shortest']
    cmd += [tmp]
    ff = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    step = 1.0 / a.fps
    for i in range(n):
        t = i * step
        # шаг 1/30 с, переходы CSS считаются от первого показа — идём строго по порядку
        pg.evaluate('t=>window.__render(t)', t)
        ff.stdin.write(pg.screenshot(type='jpeg', quality=92, clip={'x':0,'y':0,'width':1280,'height':720}))
        if i % 150 == 0: print(f'{i}/{n}', flush=True)
    ff.stdin.close(); rc = ff.wait(); b.close()
    if rc == 0: os.replace(tmp, a.out); print('готово', a.out)
    else: sys.exit('ffmpeg error')
