RusLesson.run({
 "key": "bilim_eng3k_m5-sports_v1",
 "film": "eng3k-m5-sports",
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
  "title": "Go skiing! Спорт және ойындар",
  "goal": "спорт түрлерін атау және не істегенді ұнататыныңды айту: I like swimming. Let's go skiing!",
  "html": "<div class=\"rule\"><b>Есіңде болсын:</b><ul><li>go skiing — шаңғы тебу, go sailing — желкенмен жүзу, go windsurfing — виндсерфингпен айналысу, go snowboarding — сноуборд тебу, go swimming — жүзуге бару</li><li>I like swimming. — «Маған жүзу ұнайды»</li><li>Let's go skiing! — «Шаңғы тебуге барайық!»</li><li>like-тан кейін әрекет келсе, -ing қосамыз: swim → swimming</li></ul></div>"
 },
 "sort": {
  "title": "Бұл қайда болады?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Жазда (суда)",
    "why": "Жазда (суда)"
   },
   {
    "id": 2,
    "label": "Қыста (қарда)",
    "why": "Қыста (қарда)"
   }
  ],
  "items": [
   [
    "go swimming",
    1
   ],
   [
    "go sailing",
    1
   ],
   [
    "go windsurfing",
    1
   ],
   [
    "swim",
    1
   ],
   [
    "go skiing",
    2
   ],
   [
    "go snowboarding",
    2
   ],
   [
    "play in the snow",
    2
   ],
   [
    "ski",
    2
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
    "go skiing не білдіреді? (қазақша)",
    [
     "шаңғы тебу",
     "шаңғымен жүру"
    ],
    "Go skiing — «шаңғы тебу»."
   ],
   [
    "Let's go swimming не білдіреді? (қазақша)",
    [
     "жүзуге барайық",
     "жүзуге барайықшы",
     "жүзейік"
    ],
    "Let's — «...айық, ...ейік»."
   ],
   [
    "Сөзді жаз: I like ____. (swim + ing)",
    [
     "swimming"
    ],
    "Swim + ing = swimming."
   ],
   [
    "Сөзді жаз: I like ____. (ski + ing)",
    [
     "skiing"
    ],
    "Ski + ing = skiing."
   ],
   [
    "Great idea не білдіреді? (қазақша)",
    [
     "тамаша идея",
     "жақсы идея",
     "керемет"
    ],
    "Great idea — «тамаша идея»."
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
     "Go skiing — шаңғы тебу",
     1
    ],
    [
     "Go sailing — шаңғы тебу",
     0,
     "Go sailing — «желкенмен жүзу»"
    ],
    [
     "Let's «...айық, ...ейік» дегенді білдіреді",
     1
    ]
   ],
   [
    [
     "I like swimming — «Маған жүзу ұнайды»",
     1
    ],
    [
     "I like swim — дұрыс",
     0,
     "like-тан кейін -ing керек: I like swimming"
    ],
    [
     "Go snowboarding — «сноуборд тебу»",
     1
    ]
   ]
  ]
 },
 "write": {
  "task": "Қандай спорт ұнайтынын және досыңды қайда шақыратыныңды ағылшынша жаз (I like… Let's go…). Аудармасын қосуға болады.",
  "ph": "Осында жаз",
  "sample": "I like swimming. Let's go swimming! — Маған жүзу ұнайды. Жүзуге барайық!",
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
    "q": "«Шаңғы тебуге барайық!» деп қалай айтады?",
    "opts": [
     [
      "a",
      "Let's go skiing!"
     ],
     [
      "b",
      "I go skiing!"
     ],
     [
      "c",
      "Skiing go!"
     ]
    ],
    "a": "a",
    "expl": "Let's go skiing!"
   },
   {
    "q": "«Маған жүзу ұнайды» деп қалай айтады?",
    "opts": [
     [
      "a",
      "I like swimming."
     ],
     [
      "b",
      "I like swim."
     ],
     [
      "c",
      "I swimming like."
     ]
    ],
    "a": "a",
    "expl": "I like swimming."
   },
   {
    "q": "windsurfing не білдіреді?",
    "opts": [
     [
      "a",
      "виндсерфинг"
     ],
     [
      "b",
      "шаңғы"
     ],
     [
      "c",
      "жүзу"
     ]
    ],
    "a": "a",
    "expl": "Windsurfing — «виндсерфинг»."
   },
   {
    "q": "Let's не білдіреді?",
    "opts": [
     [
      "a",
      "...айық, ...ейік"
     ],
     [
      "b",
      "біз"
     ],
     [
      "c",
      "сау бол"
     ]
    ],
    "a": "a",
    "expl": "Let's — «...айық, ...ейік»."
   },
   {
    "q": "Шаңғыны қайда тебеді?",
    "opts": [
     [
      "a",
      "қарда"
     ],
     [
      "b",
      "суда"
     ],
     [
      "c",
      "сыныпта"
     ]
    ],
    "a": "a",
    "expl": "Шаңғы — қарда."
   }
  ]
 }
});
