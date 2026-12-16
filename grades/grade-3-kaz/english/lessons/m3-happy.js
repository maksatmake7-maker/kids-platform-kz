RusLesson.run({
 "key": "bilim_eng3k_m3-happy_v1",
 "film": "eng3k-m3-happy",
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
  "title": "Are you happy? Ол қандай?",
  "goal": "адамдар туралы сұрау және жауап беру: Are you happy? Is he tall? Yes, he is. No, he isn't",
  "html": "<div class=\"rule\"><b>Есіңде болсын:</b><ul><li>happy — көңілді, бақытты; sad — мұңды; tall — ұзын бойлы; short — аласа бойлы</li><li>Are you happy? — «Сен қуаныштысың ба?». Yes, I am. — «Иә». No, I'm not. — «Жоқ»</li><li>Is he tall? — «Ол ұзын бойлы ма?». Yes, he is. / No, he isn't.</li><li>Are they sad? — «Олар мұңды ма?». Yes, they are. / No, they aren't.</li></ul></div>"
 },
 "sort": {
  "title": "Бұл қандай адам?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Көңіл-күй",
    "why": "Көңіл-күй"
   },
   {
    "id": 2,
    "label": "Бой және өлшем",
    "why": "Бой және өлшем"
   }
  ],
  "items": [
   [
    "happy",
    1
   ],
   [
    "sad",
    1
   ],
   [
    "funny",
    1
   ],
   [
    "cool",
    1
   ],
   [
    "tall",
    2
   ],
   [
    "short",
    2
   ],
   [
    "big",
    2
   ],
   [
    "small",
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
    "happy не білдіреді? (қазақша)",
    [
     "көңілді",
     "бақытты",
     "қуанышты"
    ],
    "Happy — «көңілді, бақытты»."
   ],
   [
    "tall не білдіреді? (қазақша)",
    [
     "ұзын бойлы",
     "ұзын"
    ],
    "Tall — «ұзын бойлы»."
   ],
   [
    "Жауап бер: Is she happy? Иә. (Yes, she ...)",
    [
     "is",
     "Yes, she is"
    ],
    "Yes, she is."
   ],
   [
    "Жауап бер: Is he tall? Жоқ. (No, he ...)",
    [
     "isn't",
     "is not",
     "No, he isn't"
    ],
    "No, he isn't."
   ],
   [
    "Сөзді жаз: ____ they sad? (Are немесе Is)",
    [
     "Are"
    ],
    "they-мен Are дейміз."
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
     "Happy «көңілді» дегенді білдіреді",
     1
    ],
    [
     "Tall «аласа бойлы» дегенді білдіреді",
     0,
     "Tall — «ұзын бойлы», ал «аласа бойлы» — short"
    ],
    [
     "Sad «мұңды» дегенді білдіреді",
     1
    ]
   ],
   [
    [
     "Is he tall? — Yes, he is.",
     1
    ],
    [
     "Are they sad? — Yes, they are.",
     1
    ],
    [
     "Is she happy? — Yes, she are.",
     0,
     "she-мен is дейміз: Yes, she is"
    ]
   ]
  ]
 },
 "write": {
  "task": "Отбасынан біреу туралы ағылшынша екі сұрақ (мысалы, Is your dad tall?) және оларға жауап жаз. Аудармасын қосуға болады.",
  "ph": "Осында жаз",
  "sample": "Is my dad tall? Yes, he is. Is my sister sad? No, she isn't. — Менің папам ұзын бойлы ма? Иә. Менің әпкем мұңды ма? Жоқ.",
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
    "q": "«Сен қуаныштысың ба?» деп қалай сұрайды",
    "opts": [
     [
      "a",
      "Are you happy?"
     ],
     [
      "b",
      "Is you happy?"
     ],
     [
      "c",
      "Do you happy?"
     ]
    ],
    "a": "a",
    "expl": "you-мен Are дейміз."
   },
   {
    "q": "«Иә, мен қуаныштымын» деп қалай жауап береді?",
    "opts": [
     [
      "a",
      "Yes, I am."
     ],
     [
      "b",
      "Yes, I'm not."
     ],
     [
      "c",
      "Yes, I is."
     ]
    ],
    "a": "a",
    "expl": "Yes, I am."
   },
   {
    "q": "Ол туралы «Ол ұзын бойлы ма?» деп қалай сұрайды",
    "opts": [
     [
      "a",
      "Is he tall?"
     ],
     [
      "b",
      "Are he tall?"
     ],
     [
      "c",
      "He tall is?"
     ]
    ],
    "a": "a",
    "expl": "he-мен Is дейміз."
   },
   {
    "q": "«Жоқ, ол ұзын бойлы емес» деп қалай жауап береді?",
    "opts": [
     [
      "a",
      "No, he isn't."
     ],
     [
      "b",
      "No, he aren't."
     ],
     [
      "c",
      "No, he am not."
     ]
    ],
    "a": "a",
    "expl": "No, he isn't."
   },
   {
    "q": "sad не білдіреді?",
    "opts": [
     [
      "a",
      "мұңды"
     ],
     [
      "b",
      "көңілді"
     ],
     [
      "c",
      "ұзын бойлы | ұзын"
     ]
    ],
    "a": "a",
    "expl": "Sad — «мұңды»."
   }
  ]
 }
});
