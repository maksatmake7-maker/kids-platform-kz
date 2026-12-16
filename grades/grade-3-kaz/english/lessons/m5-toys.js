RusLesson.run({
 "key": "bilim_eng3k_m5-toys_v1",
 "film": "eng3k-m5-toys",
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
  "title": "Toys and sports: ойыншықтар және доппен ойналатын ойындар",
  "goal": "ойыншықтарды және командалық ойындарды атау, неге ойнайтыныңды айту: I play football",
  "html": "<div class=\"rule\"><b>Есіңде болсын:</b><ul><li>ball — доп, doll — қуыршақ, car — машина; pink — қызғылт, orange — қызғылт сары</li><li>football — футбол, basketball — баскетбол, volleyball — волейбол, tennis — теннис</li><li>I play football. — «Мен футбол ойнаймын». I don't play basketball. — «Мен баскетбол ойнамаймын»</li><li>Do you play tennis? — «Сен теннис ойнайсың ба?». Yes, I do. / No, I don't.</li></ul></div>"
 },
 "sort": {
  "title": "Бұл не?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Ойыншық",
    "why": "Ойыншық"
   },
   {
    "id": 2,
    "label": "Доппен ойналатын ойын",
    "why": "Доппен ойналатын ойын"
   },
   {
    "id": 3,
    "label": "Түс",
    "why": "Түс"
   }
  ],
  "items": [
   [
    "ball",
    1
   ],
   [
    "doll",
    1
   ],
   [
    "car",
    1
   ],
   [
    "football",
    2
   ],
   [
    "basketball",
    2
   ],
   [
    "volleyball",
    2
   ],
   [
    "pink",
    3
   ],
   [
    "orange",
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
    "doll не білдіреді? (қазақша)",
    [
     "қуыршақ"
    ],
    "Doll — «қуыршақ»."
   ],
   [
    "basketball не білдіреді? (қазақша)",
    [
     "баскетбол"
    ],
    "Basketball — «баскетбол»."
   ],
   [
    "pink не білдіреді? (қазақша)",
    [
     "қызғылт"
    ],
    "Pink — «қызғылт»."
   ],
   [
    "Жауап бер: Do you play football? Иә. (Yes, I ...)",
    [
     "do",
     "Yes, I do"
    ],
    "Yes, I do."
   ],
   [
    "Сөзді жаз: He ____ play tennis. (ойнамайды)",
    [
     "doesn't",
     "does not"
    ],
    "he-мен doesn't деп айтамыз."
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
     "Ball «доп» дегенді білдіреді",
     1
    ],
    [
     "Doll «машина» дегенді білдіреді",
     0,
     "Doll — «қуыршақ», ал машина — car"
    ],
    [
     "Pink «қызғылт» дегенді білдіреді",
     1
    ]
   ],
   [
    [
     "I play football — «Мен футбол ойнаймын»",
     1
    ],
    [
     "He doesn't play tennis — «Ол теннис ойнамайды»",
     1
    ],
    [
     "Does he play football? — Yes, he do.",
     0,
     "he-мен does деп айтамыз: Yes, he does"
    ]
   ]
  ]
 },
 "write": {
  "task": "Не ойнайтыныңды және не ойнамайтыныңды ағылшынша жаз. Аудармасын қосуға болады.",
  "ph": "Осында жаз",
  "sample": "I play football. I don't play tennis. — Мен футбол ойнаймын. Мен теннис ойнамаймын.",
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
    "q": "«Сен теннис ойнайсың ба?» деп қалай сұрайды",
    "opts": [
     [
      "a",
      "Do you play tennis?"
     ],
     [
      "b",
      "Does you play tennis?"
     ],
     [
      "c",
      "You play tennis?"
     ]
    ],
    "a": "a",
    "expl": "you-мен — Do."
   },
   {
    "q": "volleyball не білдіреді?",
    "opts": [
     [
      "a",
      "волейбол"
     ],
     [
      "b",
      "баскетбол"
     ],
     [
      "c",
      "футбол"
     ]
    ],
    "a": "a",
    "expl": "Volleyball — «волейбол»."
   },
   {
    "q": "«Қуыршақ» ағылшынша қалай болады?",
    "opts": [
     [
      "a",
      "doll"
     ],
     [
      "b",
      "ball"
     ],
     [
      "c",
      "car"
     ]
    ],
    "a": "a",
    "expl": "Қуыршақ — doll."
   },
   {
    "q": "«Ол теннис ойнамайды» деп қалай айтады?",
    "opts": [
     [
      "a",
      "He doesn't play tennis."
     ],
     [
      "b",
      "He don't play tennis."
     ],
     [
      "c",
      "He doesn't plays tennis."
     ]
    ],
    "a": "a",
    "expl": "He doesn't play tennis."
   }
  ]
 }
});
