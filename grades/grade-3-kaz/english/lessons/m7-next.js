RusLesson.run({
 "key": "bilim_eng3k_m7-next_v1",
 "film": "eng3k-m7-next",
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
  "title": "Where is it? Next to, between, behind",
  "goal": "орынды дәлірек айту: next to (қасында), between (арасында), behind (артында), in, on, under",
  "html": "<div class=\"rule\"><b>Есіңде болсын:</b><ul><li>next to — «қасында», between — «арасында», behind — «артында»</li><li>in — «ішінде», on — «үстінде», under — «астында»</li><li>Where's Zippy? — «Зиппи қайда?». In the living room, next to the sofa. — «Қонақ бөлмеде, диванның қасында»</li><li>The lamp is behind the sofa. — «Шам диванның артында»</li></ul></div>"
 },
 "sort": {
  "title": "Зат қайда?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "In / on / under",
    "why": "In / on / under"
   },
   {
    "id": 2,
    "label": "Next to",
    "why": "Next to"
   },
   {
    "id": 3,
    "label": "Between / behind",
    "why": "Between / behind"
   }
  ],
  "items": [
   [
    "in the bag",
    1
   ],
   [
    "on the bed",
    1
   ],
   [
    "under the table",
    1
   ],
   [
    "next to the sofa",
    2
   ],
   [
    "next to the lamp",
    2
   ],
   [
    "between the bed and the desk",
    3
   ],
   [
    "behind the sofa",
    3
   ],
   [
    "between two chairs",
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
    "next to не білдіреді? (қазақша)",
    [
     "қасында",
     "жанында"
    ],
    "Next to — «қасында»."
   ],
   [
    "between не білдіреді? (қазақша)",
    [
     "арасында"
    ],
    "Between — «арасында»."
   ],
   [
    "behind не білдіреді? (қазақша)",
    [
     "артында",
     "ар жағында"
    ],
    "Behind — «артында»."
   ],
   [
    "Сөзді жаз: The lamp is ____ the sofa. (артында)",
    [
     "behind"
    ],
    "Артында — behind."
   ],
   [
    "Сөзді жаз: The cat is ____ the bed and the desk. (арасында)",
    [
     "between"
    ],
    "Арасында — between."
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
     "Next to «қасында» дегенді білдіреді",
     1
    ],
    [
     "Under «артында» дегенді білдіреді",
     0,
     "Under — «астында», ал «артында» — behind"
    ],
    [
     "Between «арасында» дегенді білдіреді",
     1
    ]
   ],
   [
    [
     "The lamp is behind the sofa — «Шам диванның артында»",
     1
    ],
    [
     "The cat is between the bed — дұрыс",
     0,
     "Between үшін екі зат керек: between the bed and the desk"
    ],
    [
     "Where's Zippy? — «Зиппи қайда?»",
     1
    ]
   ]
  ]
 },
 "write": {
  "task": "Бөлмеңдегі екі зат қайда жатқанын ағылшынша екі сөйлеммен жаз (next to, between немесе behind). Аудармасын қосуға болады.",
  "ph": "Осында жаз",
  "sample": "The lamp is next to the bed. The bag is behind the chair. — Шам төсектің қасында. Сөмке орындықтың артында.",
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
    "q": "«Диванның артында» деп қалай айтады?",
    "opts": [
     [
      "a",
      "behind the sofa"
     ],
     [
      "b",
      "next the sofa"
     ],
     [
      "c",
      "under between sofa"
     ]
    ],
    "a": "a",
    "expl": "Артында — behind."
   },
   {
    "q": "The lamp is next to the bed не білдіреді?",
    "opts": [
     [
      "a",
      "Шам төсектің қасында."
     ],
     [
      "b",
      "Шам төсектің астында."
     ],
     [
      "c",
      "Шам төсектің ішінде."
     ]
    ],
    "a": "a",
    "expl": "Next to — «қасында»."
   },
   {
    "q": "Қай сөз «арасында» дегенді білдіреді?",
    "opts": [
     [
      "a",
      "between"
     ],
     [
      "b",
      "behind"
     ],
     [
      "c",
      "under"
     ]
    ],
    "a": "a",
    "expl": "Between — «арасында»."
   },
   {
    "q": "«Зиппи қайда?» деп қалай сұрайды",
    "opts": [
     [
      "a",
      "Where's Zippy?"
     ],
     [
      "b",
      "What's Zippy?"
     ],
     [
      "c",
      "Who is Zippy?"
     ]
    ],
    "a": "a",
    "expl": "Where's Zippy?"
   },
   {
    "q": "Қай сөз «үстінде» дегенді білдіреді?",
    "opts": [
     [
      "a",
      "on"
     ],
     [
      "b",
      "in"
     ],
     [
      "c",
      "at"
     ]
    ],
    "a": "a",
    "expl": "On — «үстінде»."
   }
  ]
 }
});
