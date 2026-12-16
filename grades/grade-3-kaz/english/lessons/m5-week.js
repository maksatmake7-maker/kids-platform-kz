RusLesson.run({
 "key": "bilim_eng3k_m5-week_v1",
 "film": "eng3k-m5-week",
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
  "title": "This week: апта ішінде не істеймін",
  "goal": "аптаның әр күні не істейтініңді айту: On Mondays, I play football",
  "html": "<div class=\"rule\"><b>Есіңде болсын:</b><ul><li>On Mondays, I play football. — «Дүйсенбі сайын мен футбол ойнаймын»</li><li>paint — сурет салу, sing — ән салу, run — жүгіру, jump — секіру, ride a bike — велосипед тебу</li><li>What day is it today? — «Бүгін қай күн?». Today is Friday. — «Бүгін жұма»</li><li>Апта күнінің алдына on қоямыз: on Monday, on Sunday</li></ul></div>"
 },
 "sort": {
  "title": "Не істейміз?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Қозғаламыз",
    "why": "Қозғаламыз"
   },
   {
    "id": 2,
    "label": "Шығармашылықпен айналысамыз",
    "why": "Шығармашылықпен айналысамыз"
   }
  ],
  "items": [
   [
    "run",
    1
   ],
   [
    "jump",
    1
   ],
   [
    "ride a bike",
    1
   ],
   [
    "play football",
    1
   ],
   [
    "paint",
    2
   ],
   [
    "sing",
    2
   ],
   [
    "dance",
    2
   ],
   [
    "draw",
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
    "paint не білдіреді? (қазақша)",
    [
     "сурет салу",
     "бояу"
    ],
    "Paint — «сурет салу»."
   ],
   [
    "run не білдіреді? (қазақша)",
    [
     "жүгіру",
     "жүгіріп бару"
    ],
    "Run — «жүгіру»."
   ],
   [
    "What day is it today? не білдіреді? (қазақша)",
    [
     "бүгін қай күн"
    ],
    "What day is it today? — «Бүгін қай күн?»"
   ],
   [
    "Сөзді жаз: ____ Mondays, I play football. (сайын)",
    [
     "On"
    ],
    "Апта күнінің алдына on қоямыз."
   ],
   [
    "Сөзді жаз: She ____ on Saturdays. (sing, s-пен)",
    [
     "sings"
    ],
    "she-мен s қосамыз: sings."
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
     "On Monday — «дүйсенбіде»",
     1
    ],
    [
     "In Monday — «дүйсенбіде»",
     0,
     "Апта күнінің алдына on қоямыз: on Monday"
    ],
    [
     "Paint «сурет салу» дегенді білдіреді",
     1
    ]
   ],
   [
    [
     "Today is Friday — «Бүгін жұма»",
     1
    ],
    [
     "She sing on Saturdays — дұрыс",
     0,
     "she-мен s қосамыз: She sings"
    ],
    [
     "Ride a bike — «велосипед тебу»",
     1
    ]
   ]
  ]
 },
 "write": {
  "task": "Дүйсенбі, жұма және жексенбі күндері не істейтініңді ағылшынша жаз. Аудармасын қосуға болады.",
  "ph": "Осында жаз",
  "sample": "On Mondays, I play football. On Fridays, I go swimming. On Sundays, I ride my bike. — Дүйсенбі сайын футбол ойнаймын. Жұма сайын жүзуге барамын. Жексенбі сайын велосипед тебемін.",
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
    "q": "«Дүйсенбі сайын» деп қалай айтады?",
    "opts": [
     [
      "a",
      "On Mondays"
     ],
     [
      "b",
      "In Monday"
     ],
     [
      "c",
      "At Monday"
     ]
    ],
    "a": "a",
    "expl": "On Mondays."
   },
   {
    "q": "jump не білдіреді?",
    "opts": [
     [
      "a",
      "секіру"
     ],
     [
      "b",
      "жүгіру"
     ],
     [
      "c",
      "ән салу"
     ]
    ],
    "a": "a",
    "expl": "Jump — «секіру»."
   },
   {
    "q": "«Бүгін қай күн?» деп қалай сұрайды",
    "opts": [
     [
      "a",
      "What day is it today?"
     ],
     [
      "b",
      "What time is it?"
     ],
     [
      "c",
      "Where is it?"
     ]
    ],
    "a": "a",
    "expl": "What day is it today?"
   },
   {
    "q": "«Ол (қыз бала) сенбі сайын ән салады» деп қалай айтады?",
    "opts": [
     [
      "a",
      "She sings on Saturdays."
     ],
     [
      "b",
      "She sing on Saturdays."
     ],
     [
      "c",
      "She is sing on Saturdays."
     ]
    ],
    "a": "a",
    "expl": "she-мен s қосамыз."
   },
   {
    "q": "ride a bike не білдіреді?",
    "opts": [
     [
      "a",
      "велосипед тебу"
     ],
     [
      "b",
      "жүгіру"
     ],
     [
      "c",
      "жүзу"
     ]
    ],
    "a": "a",
    "expl": "Ride a bike — «велосипед тебу»."
   }
  ]
 }
});
