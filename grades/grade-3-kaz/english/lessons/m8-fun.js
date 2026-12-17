RusLesson.run({
 "key": "bilim_eng3k_m8-fun_v1",
 "film": "eng3k-m8-fun",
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
  "title": "Let's have some fun! Көңіл көтерейік",
  "goal": "бір-біріне іс ұсыну: Let's take a photo! — және жауап беру: Good idea! / Sorry, I don't want to",
  "html": "<div class=\"rule\"><b>Есіңде болсын:</b><ul><li>Let's + етістік — «...айық, ...ейік»: Let's eat ice cream. Let's listen to music.</li><li>Келісім: Good idea! — «Жақсы идея!»</li><li>Күмән: I'm not sure. — «Мен сенімді емеспін». Бас тарту: Sorry, I don't want to. — «Кешір, қаламаймын»</li><li>Can we go shopping on holiday? — «Біз демалыста сауда жасауға бара аламыз ба?». Yes, we can.</li></ul></div>"
 },
 "sort": {
  "title": "Бұл не?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Ұсынамын (Let's…)",
    "why": "Ұсынамын (Let's…)"
   },
   {
    "id": 2,
    "label": "«Иә» деп жауап беремін",
    "why": "«Иә» деп жауап беремін"
   },
   {
    "id": 3,
    "label": "«Жоқ» деп жауап беремін",
    "why": "«Жоқ» деп жауап беремін"
   }
  ],
  "items": [
   [
    "Let's eat ice cream!",
    1
   ],
   [
    "Let's take a photo!",
    1
   ],
   [
    "Let's play the guitar!",
    1
   ],
   [
    "Good idea!",
    2
   ],
   [
    "Yes, we can.",
    2
   ],
   [
    "Sorry, I don't want to.",
    3
   ],
   [
    "I'm not sure.",
    3
   ],
   [
    "No, we can't.",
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
    "Let's take a photo не білдіреді? (қазақша)",
    [
     "суретке түсейік",
     "суретке түсірейік",
     "фото түсірейік"
    ],
    "Let's — «...айық, ...ейік»."
   ],
   [
    "Good idea не білдіреді? (қазақша)",
    [
     "жақсы идея",
     "тамаша идея"
    ],
    "Good idea — «жақсы идея»."
   ],
   [
    "Sorry, I don't want to не білдіреді? (қазақша)",
    [
     "кешір қаламаймын",
     "кешіріңіз қаламаймын",
     "кешір, қаламаймын"
    ],
    "Sorry, I don't want to — «Кешір, қаламаймын»."
   ],
   [
    "eat ice cream не білдіреді? (қазақша)",
    [
     "балмұздақ жеу"
    ],
    "Eat ice cream — «балмұздақ жеу»."
   ],
   [
    "Сөзді жаз: ____ listen to music! (...айық)",
    [
     "Let's",
     "Lets"
    ],
    "Let's — «...айық, ...ейік»."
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
     "Let's «...айық, ...ейік» дегенді білдіреді",
     1
    ],
    [
     "Good idea «қаламаймын» дегенді білдіреді",
     0,
     "Good idea — «жақсы идея»"
    ],
    [
     "Take a photo — «суретке түсіру»",
     1
    ]
   ],
   [
    [
     "Let's play the guitar! — «Гитарада ойнайық!»",
     1
    ],
    [
     "Can we go shopping? — Yes, we can.",
     1
    ],
    [
     "Let's to eat ice cream — дұрыс",
     0,
     "Let's-тен кейін бірден етістік тұрады: Let's eat ice cream"
    ]
   ]
  ]
 },
 "write": {
  "task": "Досыңа ағылшынша үш сөйлем жаз: демалыста не істей аласыңдар (Let's…). Аудармасын қосуға болады.",
  "ph": "Осында жаз",
  "sample": "Let's go swimming! Let's take a photo! Let's eat ice cream! — Жүзейік! Суретке түсейік! Балмұздақ жейік!",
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
    "q": "«Музыка тыңдайық» деп қалай ұсынады?",
    "opts": [
     [
      "a",
      "Let's listen to music."
     ],
     [
      "b",
      "Let's to listen music."
     ],
     [
      "c",
      "Listen music let."
     ]
    ],
    "a": "a",
    "expl": "Let's listen to music."
   },
   {
    "q": "Қалай келіседі?",
    "opts": [
     [
      "a",
      "Good idea!"
     ],
     [
      "b",
      "Sorry, I don't want to."
     ],
     [
      "c",
      "I'm not sure."
     ]
    ],
    "a": "a",
    "expl": "Good idea!"
   },
   {
    "q": "Қалай сыпайы бас тартады?",
    "opts": [
     [
      "a",
      "Sorry, I don't want to."
     ],
     [
      "b",
      "Good idea!"
     ],
     [
      "c",
      "Yes, we can."
     ]
    ],
    "a": "a",
    "expl": "Sorry, I don't want to."
   },
   {
    "q": "make a sandcastle не білдіреді?",
    "opts": [
     [
      "a",
      "құмнан қамал жасау"
     ],
     [
      "b",
      "бақалшақ іздеу"
     ],
     [
      "c",
      "гитарада ойнау"
     ]
    ],
    "a": "a",
    "expl": "Make a sandcastle — құмнан қамал жасау."
   },
   {
    "q": "«Біз сауда жасауға бара аламыз ба?» деп қалай сұрайды",
    "opts": [
     [
      "a",
      "Can we go shopping?"
     ],
     [
      "b",
      "We can go shopping?"
     ],
     [
      "c",
      "Do we can shopping?"
     ]
    ],
    "a": "a",
    "expl": "Can we go shopping?"
   }
  ]
 }
});
