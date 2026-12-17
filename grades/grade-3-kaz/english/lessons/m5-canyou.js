RusLesson.run({
 "key": "bilim_eng3k_m5-canyou_v1",
 "film": "eng3k-m5-canyou",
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
  "title": "Can you…? Сен істей аласың ба?",
  "goal": "біреудің нені істей алатынын сұрап, жауап беру: Can you swim? Yes, I can. No, I can't",
  "html": "<div class=\"rule\"><b>Есіңде болсын:</b><ul><li>Can you swim? — «Сен жүзе аласың ба?»</li><li>Yes, I can. — «Иә, аламын». No, I can't. — «Жоқ, алмаймын»</li><li>Can he sing? — «Ол ән сала ала ма?». Yes, he can. / No, he can't.</li><li>What can you do? — «Сен не істей аласың?». I can dance and I can sing.</li></ul></div>"
 },
 "sort": {
  "title": "Бұл не?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "can-мен сұрақ",
    "why": "can-мен сұрақ"
   },
   {
    "id": 2,
    "label": "Жауап «иә»",
    "why": "Жауап «иә»"
   },
   {
    "id": 3,
    "label": "Жауап «жоқ»",
    "why": "Жауап «жоқ»"
   }
  ],
  "items": [
   [
    "Can you swim?",
    1
   ],
   [
    "Can he sing?",
    1
   ],
   [
    "Can they dance?",
    1
   ],
   [
    "Yes, I can.",
    2
   ],
   [
    "Yes, he can.",
    2
   ],
   [
    "Yes, they can.",
    2
   ],
   [
    "No, I can't.",
    3
   ],
   [
    "No, she can't.",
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
    "Can you swim не білдіреді? (қазақша)",
    [
     "сен жүзе аласың",
     "сен жүзуді білесің"
    ],
    "Can you swim? — «Сен жүзе аласың ба?»"
   ],
   [
    "Жауап бер: Can you dance? Иә. (Yes, I ...)",
    [
     "can",
     "Yes, I can"
    ],
    "Yes, I can."
   ],
   [
    "Жауап бер: Can he fly? Жоқ. (No, he ...)",
    [
     "can't",
     "cannot",
     "No, he can't"
    ],
    "No, he can't."
   ],
   [
    "What can you do не білдіреді? (қазақша)",
    [
     "сен не істей аласың",
     "сен нені білесің"
    ],
    "What can you do? — «Сен не істей аласың?»"
   ],
   [
    "but не білдіреді? (қазақша)",
    [
     "бірақ",
     "ал"
    ],
    "But — «бірақ»."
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
     "Can you swim? — «Сен жүзе аласың ба?»",
     1
    ],
    [
     "Can he sing? — Yes, he does.",
     0,
     "Can he…? сұрағына Yes, he can деп жауап береміз"
    ],
    [
     "No, I can't — «Жоқ, алмаймын»",
     1
    ]
   ],
   [
    [
     "What can you do? — «Сен не істей аласың?»",
     1
    ],
    [
     "But «бірақ» дегенді білдіреді",
     1
    ],
    [
     "Can you swim? — Yes, I am.",
     0,
     "Can you…? сұрағына Yes, I can деп жауап береміз"
    ]
   ]
  ]
 },
 "write": {
  "task": "Досыңа ағылшынша сұрақ жаз (Can you…?) және жауабын, сосын өзің нені істей алатыныңды айт. Аудармасын қосуға болады.",
  "ph": "Осында жаз",
  "sample": "Can you swim? Yes, I can. I can dance, but I can't sing. — Сен жүзе аласың ба? Иә. Мен билей аламын, бірақ ән сала алмаймын.",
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
    "q": "«Сен жүзе аласың ба?» деп қалай сұрайды",
    "opts": [
     [
      "a",
      "Can you swim?"
     ],
     [
      "b",
      "Do you can swim?"
     ],
     [
      "c",
      "You swim can?"
     ]
    ],
    "a": "a",
    "expl": "Can you swim?"
   },
   {
    "q": "«Иә, аламын» деп қалай жауап береді?",
    "opts": [
     [
      "a",
      "Yes, I can."
     ],
     [
      "b",
      "Yes, I do."
     ],
     [
      "c",
      "Yes, I am."
     ]
    ],
    "a": "a",
    "expl": "Yes, I can."
   },
   {
    "q": "«Жоқ, ол алмайды» деп қалай жауап береді?",
    "opts": [
     [
      "a",
      "No, he can't."
     ],
     [
      "b",
      "No, he doesn't."
     ],
     [
      "c",
      "No, he isn't."
     ]
    ],
    "a": "a",
    "expl": "No, he can't."
   },
   {
    "q": "«Сен не істей аласың?» деп қалай сұрайды",
    "opts": [
     [
      "a",
      "What can you do?"
     ],
     [
      "b",
      "What do you can?"
     ],
     [
      "c",
      "What are you can?"
     ]
    ],
    "a": "a",
    "expl": "What can you do?"
   },
   {
    "q": "but не білдіреді?",
    "opts": [
     [
      "a",
      "бірақ"
     ],
     [
      "b",
      "және"
     ],
     [
      "c",
      "да, де"
     ]
    ],
    "a": "a",
    "expl": "But — «бірақ»."
   }
  ]
 }
});
