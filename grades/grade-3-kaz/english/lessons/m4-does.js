RusLesson.run({
 "key": "bilim_eng3k_m4-does_v1",
 "film": "eng3k-m4-does",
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
  "title": "Do you…? Does he…? Әдеттер туралы сұрақтар",
  "goal": "әдеттер туралы сұрап, жауап беру: Do you go to school at eight? Does he swim in summer?",
  "html": "<div class=\"rule\"><b>Есіңде болсын:</b><ul><li>Do you go to school at eight? — «Сен сағат сегізде мектепке барасың ба?». Yes, I do. / No, I don't.</li><li>Does he swim in summer? — «Ол жазда жүзе ме?». Yes, he does. / No, he doesn't.</li><li>I, you, we, they-мен Do қолданамыз. he, she, it-пен Does қолданамыз</li><li>does-тан кейін етістік s-сіз тұрады: Does he play? (plays емес)</li></ul></div>"
 },
 "sort": {
  "title": "Do немесе Does?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Do",
    "why": "Do"
   },
   {
    "id": 2,
    "label": "Does",
    "why": "Does"
   }
  ],
  "items": [
   [
    "Do you swim?",
    1
   ],
   [
    "Do they play?",
    1
   ],
   [
    "Do we go to school?",
    1
   ],
   [
    "Do I like rain?",
    1
   ],
   [
    "Does he swim?",
    2
   ],
   [
    "Does she play?",
    2
   ],
   [
    "Does it snow?",
    2
   ],
   [
    "Does Madina go to school?",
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
    "Do немесе Does жаз: ____ you go to school at eight?",
    [
     "Do"
    ],
    "you-мен Do деп айтамыз."
   ],
   [
    "Do немесе Does жаз: ____ he swim in summer?",
    [
     "Does"
    ],
    "he-мен Does деп айтамыз."
   ],
   [
    "Жауап бер: Does she play in the park? Иә. (Yes, she ...)",
    [
     "does",
     "Yes, she does"
    ],
    "Yes, she does."
   ],
   [
    "Жауап бер: Do you swim in winter? Жоқ. (No, I ...)",
    [
     "don't",
     "do not",
     "No, I don't"
    ],
    "No, I don't."
   ],
   [
    "Does he swim in summer? не білдіреді? (қазақша)",
    [
     "ол жазда жүзеді",
     "ол жазда жүзе ме"
    ],
    "Does he swim in summer? — «Ол жазда жүзе ме?»"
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
     "he-мен Does деп айтамыз",
     1
    ],
    [
     "they-мен Does деп айтамыз",
     0,
     "they-мен Do деп айтамыз"
    ],
    [
     "you-мен Do деп айтамыз",
     1
    ]
   ],
   [
    [
     "Do you like rain? — Yes, I do.",
     1
    ],
    [
     "Does he play? — No, he doesn't.",
     1
    ],
    [
     "Does he plays in the park?",
     0,
     "does-тан кейін етістік s-сіз тұрады: Does he play?"
    ]
   ]
  ]
 },
 "write": {
  "task": "Досыңа ағылшынша екі сұрақ жаз: біреуі Do you…? деп, екіншісі Does he…? немесе Does she…? деп басталсын, жауаптарымен бірге. Аудармасын қосуға болады.",
  "ph": "Осында жаз",
  "sample": "Do you swim in summer? Yes, I do. Does your brother play in the park? No, he doesn't. — Сен жазда жүзесің бе? Иә. Ағаң саябақта ойнай ма? Жоқ.",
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
    "q": "«Сен жазда жүзесің бе?» деп қалай сұрайды",
    "opts": [
     [
      "a",
      "Do you swim in summer?"
     ],
     [
      "b",
      "Does you swim in summer?"
     ],
     [
      "c",
      "You swim in summer?"
     ]
    ],
    "a": "a",
    "expl": "you-мен — Do."
   },
   {
    "q": "«Ол саябақта ойнай ма?» деп қалай сұрайды",
    "opts": [
     [
      "a",
      "Does he play in the park?"
     ],
     [
      "b",
      "Do he play in the park?"
     ],
     [
      "c",
      "Does he plays in the park?"
     ]
    ],
    "a": "a",
    "expl": "he-мен — Does, ал play s-сіз."
   },
   {
    "q": "«Жоқ, ол ойнамайды» деп қалай жауап береді?",
    "opts": [
     [
      "a",
      "No, he doesn't."
     ],
     [
      "b",
      "No, he don't."
     ],
     [
      "c",
      "No, he isn't."
     ]
    ],
    "a": "a",
    "expl": "No, he doesn't."
   },
   {
    "q": "Yes, I do не білдіреді?",
    "opts": [
     [
      "a",
      "Иә, мен (солай) істеймін."
     ],
     [
      "b",
      "Иә, мен барман."
     ],
     [
      "c",
      "Иә, менде бар."
     ]
    ],
    "a": "a",
    "expl": "Yes, I do — «иә»."
   },
   {
    "q": "Қандай сөз керек: ___ they go to school?",
    "opts": [
     [
      "a",
      "Do"
     ],
     [
      "b",
      "Does"
     ],
     [
      "c",
      "Is"
     ]
    ],
    "a": "a",
    "expl": "they-мен — Do."
   }
  ]
 }
});
