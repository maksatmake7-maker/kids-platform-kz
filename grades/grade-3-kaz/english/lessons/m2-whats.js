RusLesson.run({
 "key": "bilim_eng3k_m2-whats_v1",
 "film": "eng3k-m2-whats",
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
  "title": "What's this? Бұл не? This, that, these, those",
  "goal": "«Бұл не?» деп сұрау, жауап беру және заттарды көрсету: this, that, these, those",
  "html": "<div class=\"rule\"><b>Есіңде болсын:</b><ul><li>What's this? — «Бұл не?». It's a pen. — «Бұл – қалам»</li><li>Is it a pencil? — «Бұл қарындаш па?». Yes, it is. — «Иә». No, it isn't. — «Жоқ»</li><li>this — «мынау» (жақын), that — «анау» (алыс)</li><li>these — «мыналар», those — «анаулар» (көп зат)</li></ul></div>"
 },
 "sort": {
  "title": "This, that, these немесе those?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Бір зат жақын (this)",
    "why": "Бір зат жақын (this)"
   },
   {
    "id": 2,
    "label": "Бір зат алыс (that)",
    "why": "Бір зат алыс (that)"
   },
   {
    "id": 3,
    "label": "Көп зат жақын (these)",
    "why": "Көп зат жақын (these)"
   },
   {
    "id": 4,
    "label": "Көп зат алыс (those)",
    "why": "Көп зат алыс (those)"
   }
  ],
  "items": [
   [
    "This is a board.",
    1
   ],
   [
    "This is my bag.",
    1
   ],
   [
    "That is a boat.",
    2
   ],
   [
    "That is a desk.",
    2
   ],
   [
    "These are books.",
    3
   ],
   [
    "These are pens.",
    3
   ],
   [
    "Those are chairs.",
    4
   ],
   [
    "Those are laptops.",
    4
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
    "What's this? не білдіреді? (қазақша)",
    [
     "бұл не"
    ],
    "What's this? — «Бұл не?»"
   ],
   [
    "Жауап бер: Is it a pen? Иә. (Yes, it ...)",
    [
     "is",
     "Yes, it is"
    ],
    "Yes, it is."
   ],
   [
    "Жауап бер: Is it a book? Жоқ. (No, it ...)",
    [
     "isn't",
     "is not",
     "No, it isn't"
    ],
    "No, it isn't."
   ],
   [
    "this немесе these жаз: ____ are books. (жақын жерде көп кітап)",
    [
     "These"
    ],
    "Жақын жерде көп зат — these."
   ],
   [
    "that не білдіреді? (қазақша)",
    [
     "анау",
     "ана"
    ],
    "That — «анау» (алыс)."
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
     "This is — жақын жердегі бір зат",
     1
    ],
    [
     "These are — алыстағы бір зат",
     0,
     "These are — жақын жердегі көп зат"
    ],
    [
     "Those are chairs — «Анаулар – орындықтар»",
     1
    ]
   ],
   [
    [
     "Is it a pen? — Yes, it is.",
     1
    ],
    [
     "That is a boat — «Анау – қайық»",
     1
    ],
    [
     "Those is books",
     0,
     "Those are books дейміз, өйткені кітап көп"
    ]
   ]
  ]
 },
 "write": {
  "task": "Айналаңдағы заттарды көрсетіп, ағылшынша екі сөйлем жаз: біреуі this-пен, екіншісі these-пен. Аудармасын қосуға болады.",
  "ph": "Осында жаз",
  "sample": "This is a pen. These are books. — Бұл – қалам. Бұл – кітаптар.",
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
    "q": "«Бұл не?» деп қалай сұрайды",
    "opts": [
     [
      "a",
      "What's this?"
     ],
     [
      "b",
      "Where is it?"
     ],
     [
      "c",
      "How old are you?"
     ]
    ],
    "a": "a",
    "expl": "What's this?"
   },
   {
    "q": "«Иә» деп қалай жауап береді?",
    "opts": [
     [
      "a",
      "Yes, it is."
     ],
     [
      "b",
      "No, it isn't."
     ],
     [
      "c",
      "It's a pen."
     ]
    ],
    "a": "a",
    "expl": "Yes, it is."
   },
   {
    "q": "«Бұл – кітаптар» (жақын) деп қалай айтады?",
    "opts": [
     [
      "a",
      "These are books."
     ],
     [
      "b",
      "This are books."
     ],
     [
      "c",
      "That is books."
     ]
    ],
    "a": "a",
    "expl": "Жақын жерде көп зат — These are books."
   },
   {
    "q": "those не білдіреді?",
    "opts": [
     [
      "a",
      "анаулар"
     ],
     [
      "b",
      "мыналар"
     ],
     [
      "c",
      "мынау"
     ]
    ],
    "a": "a",
    "expl": "Those — «анаулар»."
   },
   {
    "q": "Қай сөз алыстағы бір затты көрсетеді?",
    "opts": [
     [
      "a",
      "that"
     ],
     [
      "b",
      "this"
     ],
     [
      "c",
      "these"
     ]
    ],
    "a": "a",
    "expl": "That — алыстағы бір зат."
   }
  ]
 }
});
