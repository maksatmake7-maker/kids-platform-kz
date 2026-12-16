RusLesson.run({
 "key": "bilim_eng3k_m3-havegot_v1",
 "film": "eng3k-m3-havegot",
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
  "title": "Have you got…? Сенде бар ма?",
  "goal": "кімде не бар екенін сұрау және жауап беру: Have you got a sister? Yes, I have. He has got",
  "html": "<div class=\"rule\"><b>Есіңде болсын:</b><ul><li>Have you got a sister? — «Сенің әпкең бар ма?»</li><li>Yes, I have. — «Иә, бар». No, I haven't. — «Жоқ, жоқ»</li><li>I, you, we, they-мен have дейміз: I have got. he, she, it-пен has дейміз: He has got</li><li>He hasn't got a car. — «Оның көлігі жоқ». She's got a cat. — «Оның мысығы бар»</li></ul></div>"
 },
 "sort": {
  "title": "Have немесе has?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Have got",
    "why": "Have got"
   },
   {
    "id": 2,
    "label": "Has got",
    "why": "Has got"
   }
  ],
  "items": [
   [
    "I",
    1
   ],
   [
    "you",
    1
   ],
   [
    "we",
    1
   ],
   [
    "they",
    1
   ],
   [
    "he",
    2
   ],
   [
    "she",
    2
   ],
   [
    "it",
    2
   ],
   [
    "my mum",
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
    "have немесе has жаз: I ____ got a sister.",
    [
     "have"
    ],
    "I-мен have дейміз."
   ],
   [
    "have немесе has жаз: She ____ got a cat.",
    [
     "has"
    ],
    "she-мен has дейміз."
   ],
   [
    "Жауап бер: Have you got a pen? Иә. (Yes, I ...)",
    [
     "have",
     "Yes, I have"
    ],
    "Yes, I have."
   ],
   [
    "Жауап бер: Has he got a bike? Жоқ. (No, he ...)",
    [
     "hasn't",
     "has not",
     "No, he hasn't"
    ],
    "No, he hasn't."
   ],
   [
    "Have you got a brother? не білдіреді? (қазақша)",
    [
     "сенің ағаң бар ма",
     "сенде аға бар ма",
     "сенің інің бар ма"
    ],
    "Have you got a brother? — «Сенің ағаң бар ма?»"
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
     "she-мен has дейміз",
     1
    ],
    [
     "they-мен has дейміз",
     0,
     "they-мен have дейміз: They have got"
    ],
    [
     "I-мен have дейміз",
     1
    ]
   ],
   [
    [
     "Yes, I have — «Иә, менде бар»",
     1
    ],
    [
     "No, I haven't — «Жоқ, менде жоқ»",
     1
    ],
    [
     "Has he got a car? — Yes, he have.",
     0,
     "he-мен has дейміз: Yes, he has"
    ]
   ]
  ]
 },
 "write": {
  "task": "Досыңа ағылшынша екі сұрақ (Have you got …?) және оларға жауап жаз. Аудармасын қосуға болады.",
  "ph": "Осында жаз",
  "sample": "Have you got a sister? Yes, I have. Have you got a brother? No, I haven't. — Сенің әпкең бар ма? Иә. Сенің ағаң бар ма? Жоқ.",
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
    "q": "«Сенің әпкең бар ма?» деп қалай сұрайды",
    "opts": [
     [
      "a",
      "Have you got a sister?"
     ],
     [
      "b",
      "Has you got a sister?"
     ],
     [
      "c",
      "You have sister?"
     ]
    ],
    "a": "a",
    "expl": "you-мен — Have."
   },
   {
    "q": "«Оның мысығы бар» деп қалай айтады?",
    "opts": [
     [
      "a",
      "She has got a cat."
     ],
     [
      "b",
      "She have got a cat."
     ],
     [
      "c",
      "She is got a cat."
     ]
    ],
    "a": "a",
    "expl": "she-мен — has got."
   },
   {
    "q": "«Жоқ, менде жоқ» деп қалай жауап береді?",
    "opts": [
     [
      "a",
      "No, I haven't."
     ],
     [
      "b",
      "No, I hasn't."
     ],
     [
      "c",
      "No, I am not."
     ]
    ],
    "a": "a",
    "expl": "No, I haven't."
   },
   {
    "q": "He hasn't got a car не білдіреді?",
    "opts": [
     [
      "a",
      "Оның көлігі жоқ."
     ],
     [
      "b",
      "Оның көлігі бар."
     ],
     [
      "c",
      "Ол көлікпен жүреді."
     ]
    ],
    "a": "a",
    "expl": "Hasn't got — «жоқ»."
   },
   {
    "q": "Қандай сөз керек: They ___ got two cats.",
    "opts": [
     [
      "a",
      "have"
     ],
     [
      "b",
      "has"
     ],
     [
      "c",
      "is"
     ]
    ],
    "a": "a",
    "expl": "they-мен — have."
   }
  ]
 }
});
