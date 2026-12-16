RusLesson.run({
 "key": "bilim_eng3k_m5-check_v1",
 "film": "eng3k-m5-check",
 "lang": "kk",
 "skills": {
  "know": "Ережені білу",
  "calc": "Ережені қолдану"
 },
 "tips": {
  "know": "1-қадам «Талдау» және бейне",
  "calc": "«Жаз» және «Сұрыптау» қадамдары"
 },
 "intro": {
  "title": "My free time: қайталау және тексеру",
  "goal": "«Бос уақыт» модулін қайталау: can, спорт, ойындар, апта күндері, and және but",
  "html": "<div class=\"rule\"><b>Есіңде болсын:</b><ul><li>can / can't: I can swim; Can you swim? Yes, I can</li><li>go skiing, go swimming, Let's go…; I like swimming</li><li>play football; Do you play tennis? On Mondays, I…</li><li>and, but; So do I; I don't</li></ul></div>"
 },
 "sort": {
  "title": "Қайсысына жатады?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Істей аламын (can)",
    "why": "Істей аламын (can)"
   },
   {
    "id": 2,
    "label": "Спорт",
    "why": "Спорт"
   },
   {
    "id": 3,
    "label": "Доппен ойналатын ойындар",
    "why": "Доппен ойналатын ойындар"
   }
  ],
  "items": [
   [
    "I can swim.",
    1
   ],
   [
    "Can you dance?",
    1
   ],
   [
    "go skiing",
    2
   ],
   [
    "go swimming",
    2
   ],
   [
    "Let's go sailing!",
    2
   ],
   [
    "play football",
    3
   ],
   [
    "play tennis",
    3
   ],
   [
    "play volleyball",
    3
   ]
  ],
  "hint1": "Бейне талдаудағы ережені есіңе түсір.",
  "hint2": "Сабақтың ережесі бойынша тағы тексер."
 },
 "init": {
  "tab": "Жаз",
  "skill": "calc",
  "title": "Жауабын жаз",
  "rule": "Ойлан да, сөзді не санды жаз.",
  "lead": "Жауабын жаз.",
  "ph": "жауап",
  "miss": "Тағы ойлан, ережені есіңе түсір.",
  "hint": "Бейне талдаудағы ережені есіңе түсір.",
  "items": [
   [
    "I can't fly не білдіреді? (қазақша)",
    [
     "мен ұша алмаймын",
     "мен ұшуды білмеймін"
    ],
    "Can't — «алмаймын»."
   ],
   [
    "Жауап бер: Can you swim? Иә. (Yes, I ...)",
    [
     "can",
     "Yes, I can"
    ],
    "Yes, I can."
   ],
   [
    "Сөзді жаз: I like ____. (ski + ing)",
    [
     "skiing"
    ],
    "Ski + ing = skiing."
   ],
   [
    "On Mondays не білдіреді? (қазақша)",
    [
     "дүйсенбі сайын"
    ],
    "On Mondays — «дүйсенбі сайын»."
   ],
   [
    "but не білдіреді? (қазақша)",
    [
     "бірақ",
     "ал"
    ],
    "But — «бірақ»."
   ]
  ]
 },
 "err": {
  "skill": "know",
  "lead": "Әр тізімде бір тұжырым қате. Соны бас.",
  "hint": "Әр тұжырымды сабақ ережесі бойынша тексер.",
  "sets": [
   [
    [
     "Can't «алмаймын» дегенді білдіреді",
     1
    ],
    [
     "Let's «біз» дегенді білдіреді",
     0,
     "Let's — «...айық, ...ейік»"
    ],
    [
     "On Mondays — «дүйсенбі сайын»",
     1
    ]
   ],
   [
    [
     "Do you play tennis? — Yes, I do.",
     1
    ],
    [
     "Can you swim? — Yes, I can.",
     1
    ],
    [
     "I like swimming, and I don't like swimming.",
     0,
     "Әртүрлі ойларды but сөзімен жалғаймыз"
    ]
   ]
  ]
 },
 "write": {
  "task": "Бос уақытың туралы ағылшынша үш сөйлеммен айт: нені істей аласың, не ұнатасың және белгілі күндері не істейсің. Аудармасын қосуға болады.",
  "ph": "Осында жаз",
  "sample": "I can swim. I like football, but I don't like tennis. On Fridays, I go swimming. — Мен жүзе аламын. Маған футбол ұнайды, бірақ теннис ұнамайды. Жұма сайын жүзуге барамын.",
  "checks": [
   "Өзім жаздым",
   "Мысал келтірдім"
  ]
 },
 "final": {
  "skill": "know",
  "pass": 4,
  "qs": [
   {
    "q": "«Мен жүзе аламын» деп қалай айтады?",
    "opts": [
     [
      "a",
      "I can swim."
     ],
     [
      "b",
      "I can't swim."
     ],
     [
      "c",
      "I swim can."
     ]
    ],
    "a": "a",
    "expl": "I can swim."
   },
   {
    "q": "Let's go skiing не білдіреді?",
    "opts": [
     [
      "a",
      "Шаңғы тебуге барайық."
     ],
     [
      "b",
      "Мен шаңғы тебе аламын."
     ],
     [
      "c",
      "Маған шаңғы тебу ұнамайды."
     ]
    ],
    "a": "a",
    "expl": "Let's — «...айық, ...ейік»."
   },
   {
    "q": "«Мен футбол ойнаймын» деп қалай айтады?",
    "opts": [
     [
      "a",
      "I play football."
     ],
     [
      "b",
      "I play a football."
     ],
     [
      "c",
      "I playing football."
     ]
    ],
    "a": "a",
    "expl": "I play football."
   },
   {
    "q": "Қай сөз «және» дегенді білдіреді?",
    "opts": [
     [
      "a",
      "and"
     ],
     [
      "b",
      "but"
     ],
     [
      "c",
      "on"
     ]
    ],
    "a": "a",
    "expl": "And — «және»."
   },
   {
    "q": "I like football дегенге, саған да ұнаса, не деп жауап бересің?",
    "opts": [
     [
      "a",
      "So do I."
     ],
     [
      "b",
      "I don't."
     ],
     [
      "c",
      "No, I can't."
     ]
    ],
    "a": "a",
    "expl": "So do I — «мен де»."
   }
  ]
 }
});
