#!/usr/bin/env python3
"""Тайминг ролика по казахской озвучке.
  python3 make_audio_timeline.py <папка с kz-*.mp3> <рабочая папка>
Делает: timeline.kz-audio.json (для scene.html) и voice-mix.wav (вся дорожка с паузами и затуханием в конце)."""
import json, os, re, subprocess, sys
here = os.path.dirname(os.path.abspath(__file__))
src, work = sys.argv[1], sys.argv[2]
os.makedirs(work, exist_ok=True)
L = json.load(open(os.path.join(here, 'captions.kk.json'), encoding='utf-8'))['lines']

def sh(*a): return subprocess.run(a, capture_output=True, text=True)
def dur(p): return float(sh('ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p).stdout)
def trim(name):
    out = os.path.join(work, name.replace('.mp3', '.wav'))
    sr = 'silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.03'
    sh('ffmpeg','-y','-loglevel','error','-i',os.path.join(src,name),'-af',f'{sr},areverse,{sr},areverse','-ar','44100','-ac','1',out)
    return out, dur(out)

def split_5(path, total):
    r = sh('ffmpeg','-i',path,'-af','silencedetect=noise=-38dB:d=0.08','-f','null','-')
    st = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', r.stderr)]
    en = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', r.stderr)]
    best = None
    for s, e in zip(st, en):
        if 0.25 < s < total - 0.25 and (best is None or e - s > best[1] - best[0]): best = (s, e)
    return (best[0] + best[1]) / 2 if best else total * 0.5

G = 0.32  # пауза между фразами
seq = [('1',G),('2',G),('3',G),('4',G),('5',G),('6',0.4)]
seq += [(f'07-{n:02d}',0.30) for n in range(3,11)]
seq += [('8',G),('9',G),('10',G),('11',0.5)]
seq += [(f'12-{n}',0.30) for n in range(9,-1,-1)]
seq += [('13',G),('14',G),('15',G),('16',G),('17',G),('18',None),('19',G),('20',G),('21',None)]
RING = 4.85
clips, t, T = {}, 0.2, {}
for key, gap in seq:
    name = f'kz-{key.zfill(2) if key.isdigit() else key}.mp3'
    path, d = trim(name)
    T[key] = dict(start=round(t,3), end=round(t+d,3), file=path, dur=d)
    t = t + d + (gap if gap is not None else 0)
    if key == '18': t = T['18']['end'] + 0.3 + RING + 0.1
end21 = T['21']['end']
split5 = T['5']['start'] + split_5(T['5']['file'], T['5']['dur'])

s = lambda k: T[k]['start']; e = lambda k: T[k]['end']
order = [k for k,_ in seq]
def nxt(k):
    i = order.index(k); return s(order[i+1]) if i+1 < len(order) else end21 + 0.6
caps = []
def cap(k, text, t0, t1): caps.append({'t0':round(t0,3),'t1':round(t1,3),'text':text})
for k in ['1','2','3','4']: cap(k, L[k]['text'], s(k), nxt(k))
cap('5a', L['5a']['text'], s('5'), split5); cap('5b', L['5b']['text'], split5, s('6') if False else nxt('5'))
cap('6', L['6']['text'], s('6'), e('6')+0.4)
for k in ['8','9','10']: cap(k, L[k]['text'], s(k), nxt(k))
cap('11', L['11']['text'], s('11'), e('11')+0.4)
for k in ['13','14','15','16','17','18','19','20','21']: cap(k, L[k]['text'], s(k), nxt(k) if k != '21' else end21 + 0.6)
caps.sort(key=lambda c: c['t0'])

up = [s('5')+0.1, s('6')+0.1] + [s(f'07-{n:02d}') for n in range(3,11)]
cd = {n: s(f'12-{n}') for n in range(9,-1,-1)}
badge = [{'t':round(x,3),'n':i+1} for i,x in enumerate(up)] + [{'t':round(x,3),'n':n} for n,x in cd.items()]
badge += [{'t':round(s('15')+0.2,3),'n':None},{'t':s('19'),'n':7}] + [{'t':round(s('21')+0.15*i,3),'n':i+1} for i in range(10)]
badge.sort(key=lambda b: b['t'])
talk = sorted([[T[k]['start'], T[k]['end']] for k in order])
states = [(0,'wave'),(s('8'),'happy'),(s('9'),'oops'),(s('11'),'wave'),(s('13'),'oops'),(s('14'),'think'),(s('15'),'happy'),(s('16'),'wave'),(s('17'),'think'),(s('19'),'happy')]
ring0 = T['18']['end'] + 0.3
dur_total = round(end21 + 1.0, 3)
tl = dict(duration=dur_total, captions=caps, badge=badge, count_up=[round(x,3) for x in up],
  leave1=[round(cd[k]+0.15,3) for k in range(10)], talk=[[round(a,3),round(b,3)] for a,b in talk],
  states=[{'t0':round(a,3),'state':b} for a,b in states], wind=[s('9'), s('11')], inflate1=round(s('3')+0.7,3),
  round2_appear=[round(s('16')+0.15+0.22*i,3) for i in range(7)], round2_numbers=s('19'), recap_t0=s('21'),
  empty=[s('13'), s('15')], ring=[round(ring0,3), round(s('19')-0.1,3)], confetti=[[s('8'), s('9')],[s('19'), end21+0.6]],
  fade=[round(end21+0.15,3), dur_total])
json.dump(tl, open(os.path.join(here,'timeline.kz-audio.json'),'w',encoding='utf-8'), ensure_ascii=False, indent=1)

# дорожка: все клипы по своим местам, плавное затухание в конце
cmd = ['ffmpeg','-y','-loglevel','error']
for k in order: cmd += ['-i', T[k]['file']]
fl = ''.join(f'[{i}:a]adelay={int(s(k)*1000)}:all=1[a{i}];' for i,k in enumerate(order))
fl += ''.join(f'[a{i}]' for i in range(len(order))) + f'amix=inputs={len(order)}:normalize=0:duration=longest,apad=whole_dur={dur_total},atrim=0:{dur_total},afade=t=out:st={end21+0.1:.3f}:d=0.9[m]'
cmd += ['-filter_complex', fl, '-map','[m]','-ar','44100','-ac','2', os.path.join(work,'voice-mix.wav')]
r = subprocess.run(cmd, capture_output=True, text=True); print(r.stderr[-400:] or 'mix ok')
print('длительность', dur_total, '| сплит «Бір шар / Қызыл»', round(split5,2), '| ring', tl['ring'])
for k in order: print(k, T[k]['start'], T[k]['end'])
