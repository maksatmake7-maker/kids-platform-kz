RusLesson.run({
 "key": "bilim_eng3k_m2-teens_v1",
 "film": "eng3k-m2-teens",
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
  "title": "Numbers 11–20 және There is, There are",
  "goal": "11-ден 20-ға дейін санау және сыныпта қанша зат бар екенін айту: There is, There are",
  "html": "<div class=\"rule\"><b>Есіңде болсын:</b><ul><li>11 eleven, 12 twelve, 13 thirteen, 14 fourteen, 15 fifteen</li><li>16 sixteen, 17 seventeen, 18 eighteen, 19 nineteen, 20 twenty</li><li>There is a book. — «Бір кітап бар». There are ten pens. — «Он қалам бар»</li><li>Бір зат — There is. Көп зат — There are</li></ul></div>"
 },
 "sort": {
  "title": "Бұл қандай сан?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "11-ден 14-ке дейін",
    "why": "11-ден 14-ке дейін"
   },
   {
    "id": 2,
    "label": "15-тен 20-ға дейін",
    "why": "15-тен 20-ға дейін"
   }
  ],
  "items": [
   [
    "eleven",
    1
   ],
   [
    "twelve",
    1
   ],
   [
    "thirteen",
    1
   ],
   [
    "fourteen",
    1
   ],
   [
    "fifteen",
    2
   ],
   [
    "eighteen",
    2
   ],
   [
    "nineteen",
    2
   ],
   [
    "twenty",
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
    "twelve сөзінің саны қандай? (санмен)",
    [
     "12"
    ],
    "Twelve — бұл 12."
   ],
   [
    "seventeen сөзінің саны қандай? (санмен)",
    [
     "17"
    ],
    "Seventeen — бұл 17."
   ],
   [
    "20 санының ағылшынша атауы қандай? (сөзбен)",
    [
     "twenty"
    ],
    "20 — twenty."
   ],
   [
    "is немесе are жаз: There ____ a board. (бір тақта)",
    [
     "is"
    ],
    "Тақта біреу — There is."
   ],
   [
    "is немесе are жаз: There ____ ten desks. (он парта)",
    [
     "are"
    ],
    "Парта көп — There are."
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
     "Eleven — бұл 11",
     1
    ],
    [
     "Sixteen — бұл 15",
     0,
     "Sixteen — бұл 16, ал fifteen — 15"
    ],
    [
     "Twenty — бұл 20",
     1
    ]
   ],
   [
    [
     "There is a book — «Бір кітап бар»",
     1
    ],
    [
     "There are ten pens — «Он қалам бар»",
     1
    ],
    [
     "There is ten desks",
     0,
     "Парта көп, сондықтан There are ten desks"
    ]
   ]
  ]
 },
 "write": {
  "task": "Сыныбың туралы ағылшынша екі сөйлем жаз: онда не бар (There is / There are) және қанша. Аудармасын қосуға болады.",
  "ph": "Осында жаз",
  "sample": "There is a board. There are twelve desks. — Бір тақта бар. Он екі парта бар.",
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
    "q": "13 ағылшынша қалай болады?",
    "opts": [
     [
      "a",
      "thirteen"
     ],
     [
      "b",
      "thirty"
     ],
     [
      "c",
      "fourteen"
     ]
    ],
    "a": "a",
    "expl": "13 — thirteen."
   },
   {
    "q": "eighteen сөзінің саны қандай?",
    "opts": [
     [
      "a",
      "18"
     ],
     [
      "b",
      "8"
     ],
     [
      "c",
      "80"
     ]
    ],
    "a": "a",
    "expl": "Eighteen — 18."
   },
   {
    "q": "«Кітап бар» деп қалай айтады?",
    "opts": [
     [
      "a",
      "There is a book."
     ],
     [
      "b",
      "There are a book."
     ],
     [
      "c",
      "There am a book."
     ]
    ],
    "a": "a",
    "expl": "Бір кітап — There is."
   },
   {
    "q": "«Жиырма орындық бар» деп қалай айтады?",
    "opts": [
     [
      "a",
      "There are twenty chairs."
     ],
     [
      "b",
      "There is twenty chairs."
     ],
     [
      "c",
      "There twenty chairs."
     ]
    ],
    "a": "a",
    "expl": "Орындық көп — There are."
   },
   {
    "q": "nineteen санынан кейін қай сан келеді?",
    "opts": [
     [
      "a",
      "twenty"
     ],
     [
      "b",
      "eighteen"
     ],
     [
      "c",
      "seventeen"
     ]
    ],
    "a": "a",
    "expl": "19-дан кейін 20 келеді — twenty."
   }
  ]
 }
});
