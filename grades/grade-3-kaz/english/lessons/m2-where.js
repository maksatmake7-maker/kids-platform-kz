RusLesson.run({
 "key": "bilim_eng3k_m2-where_v1",
 "film": "eng3k-m2-where",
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
  "title": "Where is it? In, on, under",
  "goal": "заттың қайда тұрғанын айту: in (ішінде), on (үстінде), under (астында)",
  "html": "<div class=\"rule\"><b>Есіңде болсын:</b><ul><li>in — «ішінде». The pen is in the bag. — «Қалам сөмкенің ішінде»</li><li>on — «үстінде». The book is on the desk. — «Кітап партаның үстінде»</li><li>under — «астында». The ball is under the chair. — «Доп орындықтың астында»</li><li>Where is it? — «Бұл қайда?». It's in the bag. — «Бұл – сөмкенің ішінде»</li></ul></div>"
 },
 "sort": {
  "title": "Зат қайда?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "In (ішінде)",
    "why": "In (ішінде)"
   },
   {
    "id": 2,
    "label": "On (үстінде)",
    "why": "On (үстінде)"
   },
   {
    "id": 3,
    "label": "Under (астында)",
    "why": "Under (астында)"
   }
  ],
  "items": [
   [
    "The pen is in the bag.",
    1
   ],
   [
    "The apple is in the box.",
    1
   ],
   [
    "The book is on the desk.",
    2
   ],
   [
    "The laptop is on the table.",
    2
   ],
   [
    "The pencil case is on the sofa.",
    2
   ],
   [
    "The ball is under the chair.",
    3
   ],
   [
    "The bag is under the desk.",
    3
   ],
   [
    "The cat is under the bed.",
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
    "in не білдіреді? (қазақша)",
    [
     "ішінде",
     "іште"
    ],
    "In — «ішінде»."
   ],
   [
    "on не білдіреді? (қазақша)",
    [
     "үстінде",
     "үстіне"
    ],
    "On — «үстінде»."
   ],
   [
    "under не білдіреді? (қазақша)",
    [
     "астында",
     "астына"
    ],
    "Under — «астында»."
   ],
   [
    "Сөзді жаз: The book is ____ the desk. (үстінде)",
    [
     "on"
    ],
    "Үстінде — on."
   ],
   [
    "Сөзді жаз: The ball is ____ the chair. (астында)",
    [
     "under"
    ],
    "Астында — under."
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
     "In «ішінде» дегенді білдіреді",
     1
    ],
    [
     "On «астында» дегенді білдіреді",
     0,
     "On — «үстінде», ал «астында» — under"
    ],
    [
     "Under «астында» дегенді білдіреді",
     1
    ]
   ],
   [
    [
     "Where is it? — «Бұл қайда?»",
     1
    ],
    [
     "The pen is in the bag — «Қалам сөмкенің ішінде»",
     1
    ],
    [
     "The book is under the desk — «Кітап партаның үстінде»",
     0,
     "Under — «астында»; «партаның үстінде» — on the desk"
    ]
   ]
  ]
 },
 "write": {
  "task": "Бөлмеңдегі немесе сыныптағы екі заттың қайда жатқанын ағылшынша жаз (in, on немесе under). Аудармасын қосуға болады.",
  "ph": "Осында жаз",
  "sample": "The book is on the desk. The bag is under the chair. — Кітап партаның үстінде. Сөмке орындықтың астында.",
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
    "q": "«Сөмкенің ішінде» деп қалай айтады?",
    "opts": [
     [
      "a",
      "in the bag"
     ],
     [
      "b",
      "on the bag"
     ],
     [
      "c",
      "under the bag"
     ]
    ],
    "a": "a",
    "expl": "Ішінде — in."
   },
   {
    "q": "«Партаның үстінде» деп қалай айтады?",
    "opts": [
     [
      "a",
      "on the desk"
     ],
     [
      "b",
      "in the desk"
     ],
     [
      "c",
      "under the desk"
     ]
    ],
    "a": "a",
    "expl": "Үстінде — on."
   },
   {
    "q": "under the bed не білдіреді?",
    "opts": [
     [
      "a",
      "төсектің астында"
     ],
     [
      "b",
      "төсектің үстінде"
     ],
     [
      "c",
      "төсектің ішінде"
     ]
    ],
    "a": "a",
    "expl": "Under — «астында»."
   },
   {
    "q": "«Бұл қайда?» деп қалай сұрайды",
    "opts": [
     [
      "a",
      "Where is it?"
     ],
     [
      "b",
      "What's this?"
     ],
     [
      "c",
      "Who is it?"
     ]
    ],
    "a": "a",
    "expl": "Where is it?"
   },
   {
    "q": "Доп қайда жатыр: The ball is on the chair?",
    "opts": [
     [
      "a",
      "орындықтың үстінде"
     ],
     [
      "b",
      "орындықтың астында"
     ],
     [
      "c",
      "орындықтың ішінде"
     ]
    ],
    "a": "a",
    "expl": "On the chair — «орындықтың үстінде»."
   }
  ]
 }
});
