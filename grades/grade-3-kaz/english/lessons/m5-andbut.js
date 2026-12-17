RusLesson.run({
 "key": "bilim_eng3k_m5-andbut_v1",
 "film": "eng3k-m5-andbut",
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
  "title": "And, but, so do I: және, бірақ, мен де",
  "goal": "ойларды and және but сөздерімен жалғау және «мен де», «мен олай емес» деп жауап беру: So do I. I don't",
  "html": "<div class=\"rule\"><b>Есіңде болсын:</b><ul><li>and — «және». I like swimming and skiing. — «Маған жүзу мен шаңғы тебу ұнайды»</li><li>but — «бірақ». I like tennis, but I don't like volleyball. — «Маған теннис ұнайды, бірақ волейбол ұнамайды»</li><li>So do I. — «Мен де» (I like swimming дегеннен кейін)</li><li>I don't. — «Ал маған ұнамайды» (I like football дегеннен кейін, саған ұнамаса)</li></ul></div>"
 },
 "sort": {
  "title": "Не дейміз?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "And (және)",
    "why": "And (және)"
   },
   {
    "id": 2,
    "label": "But (бірақ)",
    "why": "But (бірақ)"
   },
   {
    "id": 3,
    "label": "So do I / I don't",
    "why": "So do I / I don't"
   }
  ],
  "items": [
   [
    "I like skiing and swimming.",
    1
   ],
   [
    "He plays tennis and basketball.",
    1
   ],
   [
    "I like tennis, but I don't like volleyball.",
    2
   ],
   [
    "She likes football, but she doesn't like tennis.",
    2
   ],
   [
    "So do I.",
    3
   ],
   [
    "I don't.",
    3
   ],
   [
    "I like swimming. — So do I.",
    3
   ],
   [
    "I like running. — I don't.",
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
    "and не білдіреді? (қазақша)",
    [
     "және"
    ],
    "And — «және»."
   ],
   [
    "but не білдіреді? (қазақша)",
    [
     "бірақ",
     "ал"
    ],
    "But — «бірақ»."
   ],
   [
    "So do I не білдіреді? (қазақша)",
    [
     "мен де",
     "маған да"
    ],
    "So do I — «мен де»."
   ],
   [
    "and немесе but жаз: I like tennis, ____ I don't like football.",
    [
     "but"
    ],
    "Ойлар әртүрлі, сондықтан but."
   ],
   [
    "and немесе but жаз: I like skiing ____ swimming.",
    [
     "and"
    ],
    "Ойлар ұқсас, сондықтан and."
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
     "And «және» дегенді білдіреді",
     1
    ],
    [
     "But «да, де» дегенді білдіреді",
     0,
     "But — «бірақ», ал «да, де» — too"
    ],
    [
     "So do I «мен де» дегенді білдіреді",
     1
    ]
   ],
   [
    [
     "I like tennis, but I don't like football — дұрыс",
     1
    ],
    [
     "I like swimming, and I don't like swimming",
     0,
     "Әртүрлі ойлар үшін but керек: I like swimming, but I don't like skiing"
    ],
    [
     "I don't — «ал маған ұнамайды»",
     1
    ]
   ]
  ]
 },
 "write": {
  "task": "Ағылшынша екі сөйлем жаз: саған не ұнайды (and-пен) және саған не ұнайды, не ұнамайды (but-пен). Аудармасын қосуға болады.",
  "ph": "Осында жаз",
  "sample": "I like skiing and swimming. I like football, but I don't like tennis. — Маған шаңғы тебу мен жүзу ұнайды. Маған футбол ұнайды, бірақ теннис ұнамайды.",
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
    "q": "Қай сөз «бірақ» дегенді білдіреді?",
    "opts": [
     [
      "a",
      "but"
     ],
     [
      "b",
      "and"
     ],
     [
      "c",
      "too"
     ]
    ],
    "a": "a",
    "expl": "But — «бірақ»."
   },
   {
    "q": "Дос: I like swimming. Саған да ұнаса, не деп жауап бересің?",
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
      "No, thanks."
     ]
    ],
    "a": "a",
    "expl": "So do I — «мен де»."
   },
   {
    "q": "Дос: I like running. Саған ұнамаса, не деп жауап бересің?",
    "opts": [
     [
      "a",
      "I don't."
     ],
     [
      "b",
      "So do I."
     ],
     [
      "c",
      "Yes, I do."
     ]
    ],
    "a": "a",
    "expl": "I don't."
   },
   {
    "q": "Қандай сөйлем дұрыс?",
    "opts": [
     [
      "a",
      "I like skiing and swimming."
     ],
     [
      "b",
      "I like skiing but swimming."
     ],
     [
      "c",
      "I like skiing swimming."
     ]
    ],
    "a": "a",
    "expl": "And ұқсас нәрсені жалғайды."
   },
   {
    "q": "I like tennis, but I don't like volleyball не білдіреді?",
    "opts": [
     [
      "a",
      "Маған теннис ұнайды, бірақ волейбол ұнамайды."
     ],
     [
      "b",
      "Маған теннис пен волейбол ұнайды."
     ],
     [
      "c",
      "Маған теннис ұнамайды."
     ]
    ],
    "a": "a",
    "expl": "But — «бірақ»."
   }
  ]
 }
});
