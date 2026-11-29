#!/usr/bin/env python3
"""Собирает timeline.provisional.json: тайминг взят из оригинального русского ролика,
текст — из captions.kk.json. Для финала тайминг заменяется таймингом казахской озвучки."""
import json, os
here = os.path.dirname(os.path.abspath(__file__))
L = json.load(open(os.path.join(here, 'captions.kk.json'), encoding='utf-8'))['lines']
caps_t = [('1',0.05,2.25),('2',2.25,5.8),('3',5.8,8.65),('4',8.65,10.35),('5a',10.35,11.6),('5b',11.6,12.6),
  ('6',12.6,13.95),('8',21.75,23.8),('9',23.8,25.05),('10',25.05,26.45),('11',26.45,28.4),('13',36.95,38.55),
  ('14',38.55,41.05),('15',41.05,42.45),('16',42.45,44.35),('17',44.35,45.9),('18',45.9,52.3),('19',52.3,53.85),
  ('20',53.85,54.95),('21',54.95,57.35)]
captions = [{'t0':a,'t1':b,'text':L[k]['text']} for k,a,b in caps_t]
up = [10.55,12.75,14.15,15.05,16.25,17.05,17.95,18.85,19.75,20.65]
cd = {9:28.55,8:29.45,7:30.30,6:31.15,5:31.85,4:32.70,3:33.30,2:34.15,1:34.70,0:36.10}
badge = [{'t':t,'n':i+1} for i,t in enumerate(up)] + [{'t':t,'n':n} for n,t in cd.items()]
badge += [{'t':41.25,'n':None},{'t':52.30,'n':7}] + [{'t':round(54.95+0.15*i,3),'n':i+1} for i in range(10)]
badge.sort(key=lambda e:e['t'])
leave1 = [round(cd[k]+0.15,3) for k in range(10)]
talk = [[a+0.0,b-0.12] for _,a,b in caps_t if _ not in ('5b',)]
talk += [[t-0.2,t+0.6] for t in up[2:]] + [[t-0.2,t+0.6] for t in cd.values()] + [[13.9,14.7]]
talk = sorted(talk)
states = [(0,'wave'),(21.75,'happy'),(23.8,'oops'),(26.45,'wave'),(36.95,'oops'),(38.55,'think'),(41.05,'happy'),
          (42.45,'wave'),(44.35,'think'),(52.3,'happy')]
tl = dict(duration=57.35, captions=captions, badge=badge, count_up=up, leave1=leave1, talk=talk,
  states=[{'t0':t,'state':s} for t,s in states], wind=[23.8,26.45], inflate1=6.5,
  round2_appear=[round(42.6+0.25*i,2) for i in range(7)], round2_numbers=52.3, recap_t0=54.95,
  empty=[36.95,41.05], ring=[47.45,52.3], confetti=[[21.75,23.8],[52.3,57.35]], fade=[56.5,57.3])
json.dump(tl, open(os.path.join(here,'timeline.provisional.json'),'w',encoding='utf-8'), ensure_ascii=False, indent=1)
print('ok', len(captions), 'captions')
