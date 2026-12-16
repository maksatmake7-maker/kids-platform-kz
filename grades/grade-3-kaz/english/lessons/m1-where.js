RusLesson.run({
 "key": "bilim_eng3k_m1-where_v1",
 "film": "eng3k-m1-where",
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
  "title": "Where are you from? Сен қайдансың",
  "goal": "қайдан екеніңді айту және to be етістігімен I, we, they қолдану",
  "html": "<div class=\"rule\"><b>Есіңде болсын:</b><ul><li>Where are you from? — «Сен қайдансың?». I'm from Kazakhstan. — «Мен Қазақстанданмын»</li><li>Nice to meet you! — «Танысқаныма қуаныштымын!»</li><li>I — «мен», you — «сен, сіз», he — «ол», she — «ол», it — «ол, бұл», we — «біз», they — «олар»</li><li>I am, you are, he is, she is, it is, we are, they are</li></ul></div>"
 },
 "sort": {
  "title": "Бұл не?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Елдер",
    "why": "Елдер"
   },
   {
    "id": 2,
    "label": "Есімдіктер",
    "why": "Есімдіктер"
   },
   {
    "id": 3,
    "label": "Танысу",
    "why": "Танысу"
   }
  ],
  "items": [
   [
    "Kazakhstan",
    1
   ],
   [
    "Great Britain",
    1
   ],
   [
    "I",
    2
   ],
   [
    "we",
    2
   ],
   [
    "they",
    2
   ],
   [
    "Nice to meet you!",
    3
   ],
   [
    "Where are you from?",
    3
   ],
   [
    "I'm from Kazakhstan.",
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
    "I'm from Kazakhstan не білдіреді? (қазақша)",
    [
     "мен қазақстанданмын"
    ],
    "I'm from Kazakhstan — «Мен Қазақстанданмын»."
   ],
   [
    "Where are you from? не білдіреді? (қазақша)",
    [
     "сен қайдансың",
     "сіз қайдансыз"
    ],
    "Where are you from? — «Сен қайдансың?»"
   ],
   [
    "Nice to meet you не білдіреді? (қазақша)",
    [
     "танысқаныма қуаныштымын"
    ],
    "Nice to meet you! — «Танысқаныма қуаныштымын!»"
   ],
   [
    "we не білдіреді? (қазақша)",
    [
     "біз"
    ],
    "We — «біз»."
   ],
   [
    "they не білдіреді? (қазақша)",
    [
     "олар"
    ],
    "They — «олар»."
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
     "I am «мен ...-мын» дегенді білдіреді",
     1
    ],
    [
     "We are friends «Біз доспыз» дегенді білдіреді",
     1
    ],
    [
     "They «біз» дегенді білдіреді",
     0,
     "They — «олар», ал «біз» — we"
    ]
   ],
   [
    [
     "Where are you from? — елге қатысты сұрақ",
     1
    ],
    [
     "Nice to meet you! деп қоштасқанда айтамыз",
     0,
     "Nice to meet you! деп танысқанда айтады"
    ],
    [
     "Great Britain — бұл Ұлыбритания",
     1
    ]
   ]
  ]
 },
 "write": {
  "task": "Өзіңді ағылшынша таныстыр: атыңды ата, Қазақстаннан екеніңді және танысқаныңа қуанышты екеніңді айт. Аудармасын қосуға болады.",
  "ph": "Осында жаз",
  "sample": "I'm Aru. I'm from Kazakhstan. Nice to meet you! — Мен Ару. Мен Қазақстанданмын. Танысқаныма қуаныштымын!",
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
    "q": "«Мен Қазақстанданмын» деп қалай айтады?",
    "opts": [
     [
      "a",
      "I'm from Kazakhstan."
     ],
     [
      "b",
      "I'm Kazakhstan."
     ],
     [
      "c",
      "Kazakhstan from I."
     ]
    ],
    "a": "a",
    "expl": "I'm from Kazakhstan."
   },
   {
    "q": "Where are you from? не білдіреді?",
    "opts": [
     [
      "a",
      "Сен қайдансың?"
     ],
     [
      "b",
      "Неше жастасың?"
     ],
     [
      "c",
      "Атың кім?"
     ]
    ],
    "a": "a",
    "expl": "Where are you from? — «Сен қайдансың?»"
   },
   {
    "q": "«Біз» ағылшынша қалай болады?",
    "opts": [
     [
      "a",
      "we"
     ],
     [
      "b",
      "they"
     ],
     [
      "c",
      "she"
     ]
    ],
    "a": "a",
    "expl": "«Біз» — we."
   },
   {
    "q": "«Олар – достар» деп қалай айтады?",
    "opts": [
     [
      "a",
      "They are friends."
     ],
     [
      "b",
      "They is friends."
     ],
     [
      "c",
      "They am friends."
     ]
    ],
    "a": "a",
    "expl": "They-мен are айтамыз."
   },
   {
    "q": "Танысқанда не айтамыз?",
    "opts": [
     [
      "a",
      "Nice to meet you!"
     ],
     [
      "b",
      "Good night!"
     ],
     [
      "c",
      "See you later!"
     ]
    ],
    "a": "a",
    "expl": "Танысқанда: Nice to meet you!"
   }
  ]
 }
});
