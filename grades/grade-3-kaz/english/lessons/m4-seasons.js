RusLesson.run({
 "key": "bilim_eng3k_m4-seasons_v1",
 "film": "eng3k-m4-seasons",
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
  "title": "Seasons: жыл мезгілдері және біз не істейміз",
  "goal": "жыл мезгілдерін атау және әр мезгілде не істейтініңді айту",
  "html": "<div class=\"rule\"><b>Есіңде болсын:</b><ul><li>spring — көктем, summer — жаз, autumn — күз, winter — қыс</li><li>swim — жүзу, play — ойнау, plant trees — ағаш отырғызу, park — саябақ, snow — қар</li><li>In summer, I swim. — «Жазда мен жүземін». In winter, I play in the snow. — «Қыста мен қарда ойнаймын»</li><li>I, you, we, they-мен етістікті өзгертпейміз: I swim. he, she, it-пен s қосамыз: He swims</li></ul></div>"
 },
 "sort": {
  "title": "Бұл қашан болады?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Spring",
    "why": "Spring"
   },
   {
    "id": 2,
    "label": "Summer",
    "why": "Summer"
   },
   {
    "id": 3,
    "label": "Autumn",
    "why": "Autumn"
   },
   {
    "id": 4,
    "label": "Winter",
    "why": "Winter"
   }
  ],
  "items": [
   [
    "plant trees",
    1
   ],
   [
    "flowers",
    1
   ],
   [
    "swim",
    2
   ],
   [
    "sun",
    2
   ],
   [
    "play in the park",
    3
   ],
   [
    "yellow leaves",
    3
   ],
   [
    "snow",
    4
   ],
   [
    "play in the snow",
    4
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
    "winter не білдіреді? (қазақша)",
    [
     "қыс"
    ],
    "Winter — «қыс»."
   ],
   [
    "summer не білдіреді? (қазақша)",
    [
     "жаз"
    ],
    "Summer — «жаз»."
   ],
   [
    "autumn не білдіреді? (қазақша)",
    [
     "күз"
    ],
    "Autumn — «күз»."
   ],
   [
    "swim не білдіреді? (қазақша)",
    [
     "жүзу",
     "жүзеді"
    ],
    "Swim — «жүзу»."
   ],
   [
    "Сөзді жаз: He ____ in summer. (swim сөзі s әрпімен)",
    [
     "swims"
    ],
    "he-мен s қосамыз: swims."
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
     "Spring — көктем",
     1
    ],
    [
     "Winter — жаз",
     0,
     "Winter — «қыс», ал «жаз» — summer"
    ],
    [
     "Autumn — күз",
     1
    ]
   ],
   [
    [
     "I swim in summer — «Жазда мен жүземін»",
     1
    ],
    [
     "She plays in the park — «Ол саябақта ойнайды»",
     1
    ],
    [
     "He swim in summer — дұрыс",
     0,
     "he-мен s қосамыз: He swims"
    ]
   ]
  ]
 },
 "write": {
  "task": "Жазда және қыста не істейтініңді ағылшынша жаз (In summer, I … In winter, I …). Аудармасын қосуға болады.",
  "ph": "Осында жаз",
  "sample": "In summer, I swim. In winter, I play in the snow. — Жазда мен жүземін. Қыста мен қарда ойнаймын.",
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
    "q": "«Көктем» ағылшынша қалай болады?",
    "opts": [
     [
      "a",
      "spring"
     ],
     [
      "b",
      "summer"
     ],
     [
      "c",
      "winter"
     ]
    ],
    "a": "a",
    "expl": "Көктем — spring."
   },
   {
    "q": "plant trees не білдіреді?",
    "opts": [
     [
      "a",
      "ағаш отырғызу"
     ],
     [
      "b",
      "саябақта ойнау"
     ],
     [
      "c",
      "жүзу"
     ]
    ],
    "a": "a",
    "expl": "Plant trees — «ағаш отырғызу»."
   },
   {
    "q": "«Жазда мен жүземін» деп қалай айтады?",
    "opts": [
     [
      "a",
      "In summer, I swim."
     ],
     [
      "b",
      "In winter, I swim."
     ],
     [
      "c",
      "I swim summer."
     ]
    ],
    "a": "a",
    "expl": "In summer, I swim."
   },
   {
    "q": "Қай сөйлем дұрыс?",
    "opts": [
     [
      "a",
      "She plays in the park."
     ],
     [
      "b",
      "She play in the park."
     ],
     [
      "c",
      "She plays in a park play."
     ]
    ],
    "a": "a",
    "expl": "she-мен s қосамыз: plays."
   },
   {
    "q": "autumn не білдіреді?",
    "opts": [
     [
      "a",
      "күз"
     ],
     [
      "b",
      "қыс"
     ],
     [
      "c",
      "көктем"
     ]
    ],
    "a": "a",
    "expl": "Autumn — «күз»."
   }
  ]
 }
});
