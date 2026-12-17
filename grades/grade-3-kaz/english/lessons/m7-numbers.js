RusLesson.run({
 "key": "bilim_eng3k_m7-numbers_v1",
 "film": "eng3k-m7-numbers",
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
  "title": "Numbers 20–100: үлкен сандар",
  "goal": "жиырмадан жүзге дейін санау және қалада қанша ғимарат бар екенін айту",
  "html": "<div class=\"rule\"><b>Есіңде болсын:</b><ul><li>20 twenty, 30 thirty, 40 forty, 50 fifty, 60 sixty, 70 seventy, 80 eighty, 90 ninety, 100 a hundred</li><li>21 twenty-one, 22 twenty-two, 35 thirty-five, 68 sixty-eight</li><li>Қосамыз: twenty + four = twenty-four. Сызықшамен жазамыз</li><li>There are twenty-four museums in the town. — «Қалада жиырма төрт мұражай бар»</li></ul></div>"
 },
 "sort": {
  "title": "Бұл қандай сан?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "20-дан 40-қа дейін",
    "why": "20-дан 40-қа дейін"
   },
   {
    "id": 2,
    "label": "50-ден 100-ге дейін",
    "why": "50-ден 100-ге дейін"
   }
  ],
  "items": [
   [
    "twenty",
    1
   ],
   [
    "twenty-four",
    1
   ],
   [
    "thirty",
    1
   ],
   [
    "forty",
    1
   ],
   [
    "fifty",
    2
   ],
   [
    "seventy",
    2
   ],
   [
    "ninety",
    2
   ],
   [
    "a hundred",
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
    "thirty сөзінің саны қандай? (санмен)",
    [
     "30"
    ],
    "Thirty — 30."
   ],
   [
    "sixty сөзінің саны қандай? (санмен)",
    [
     "60"
    ],
    "Sixty — 60."
   ],
   [
    "40 ағылшынша қалай болады? (сөзбен)",
    [
     "forty"
    ],
    "40 — forty."
   ],
   [
    "80 ағылшынша қалай болады? (сөзбен)",
    [
     "eighty"
    ],
    "80 — eighty."
   ],
   [
    "twenty-four сөзінің саны қандай? (санмен)",
    [
     "24"
    ],
    "Twenty-four — 24."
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
     "Forty — бұл 40",
     1
    ],
    [
     "Fifty — бұл 15",
     0,
     "Fifty — бұл 50, ал fifteen — 15"
    ],
    [
     "Ninety — бұл 90",
     1
    ]
   ],
   [
    [
     "Twenty-one — бұл 21",
     1
    ],
    [
     "A hundred — бұл 100",
     1
    ],
    [
     "Seventy — бұл 17",
     0,
     "Seventy — 70, ал seventeen — 17"
    ]
   ]
  ]
 },
 "write": {
  "task": "Сыныбыңда қанша парта немесе орындық бар екенін ағылшынша жаз (20-дан 100-ге дейінгі сан). Аудармасын қосуға болады.",
  "ph": "Осында жаз",
  "sample": "There are thirty-two desks in my class. — Менің сыныбымда отыз екі парта бар.",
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
    "q": "50 ағылшынша қалай болады?",
    "opts": [
     [
      "a",
      "fifty"
     ],
     [
      "b",
      "fifteen"
     ],
     [
      "c",
      "fifth"
     ]
    ],
    "a": "a",
    "expl": "50 — fifty."
   },
   {
    "q": "ninety сөзінің саны қандай?",
    "opts": [
     [
      "a",
      "90"
     ],
     [
      "b",
      "19"
     ],
     [
      "c",
      "99"
     ]
    ],
    "a": "a",
    "expl": "Ninety — 90."
   },
   {
    "q": "35 ағылшынша қалай болады?",
    "opts": [
     [
      "a",
      "thirty-five"
     ],
     [
      "b",
      "fifty-three"
     ],
     [
      "c",
      "thirteen-five"
     ]
    ],
    "a": "a",
    "expl": "35 — thirty-five."
   },
   {
    "q": "ninety-nine-нен кейін қандай сан келеді?",
    "opts": [
     [
      "a",
      "a hundred"
     ],
     [
      "b",
      "a thousand"
     ],
     [
      "c",
      "ninety"
     ]
    ],
    "a": "a",
    "expl": "99-дан кейін 100 келеді."
   },
   {
    "q": "sixty-eight не білдіреді?",
    "opts": [
     [
      "a",
      "68"
     ],
     [
      "b",
      "86"
     ],
     [
      "c",
      "16"
     ]
    ],
    "a": "a",
    "expl": "Sixty-eight — 68."
   }
  ]
 }
});
