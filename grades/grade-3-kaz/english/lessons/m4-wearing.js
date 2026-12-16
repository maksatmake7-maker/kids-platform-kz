RusLesson.run({
 "key": "bilim_eng3k_m4-wearing_v1",
 "film": "eng3k-m4-wearing",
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
  "title": "What are you wearing? Сен не киіп тұрсың",
  "goal": "кімнің үстінде не киілгенін сұрау және айту, wear-мен don't және doesn't қолдану",
  "html": "<div class=\"rule\"><b>Есіңде болсын:</b><ul><li>What are you wearing? — «Сен не киіп тұрсың?». I'm wearing a hat. — «Мен қалпақ киіп тұрмын»</li><li>Is he wearing a hat? — «Ол қалпақ киіп тұр ма?». Yes, he is. / No, he isn't.</li><li>I don't wear trousers in summer. — «Жазда мен шалбар кимеймін»</li><li>He doesn't wear a T-shirt in winter. — «Қыста ол футболка кимейді»</li></ul></div>"
 },
 "sort": {
  "title": "Бұл не туралы?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Қазір (wearing)",
    "why": "Қазір (wearing)"
   },
   {
    "id": 2,
    "label": "Жалпы (wear)",
    "why": "Жалпы (wear)"
   }
  ],
  "items": [
   [
    "I'm wearing a hat.",
    1
   ],
   [
    "She's wearing a scarf.",
    1
   ],
   [
    "Is he wearing boots?",
    1
   ],
   [
    "What are you wearing?",
    1
   ],
   [
    "I wear shorts in summer.",
    2
   ],
   [
    "He doesn't wear a coat in summer.",
    2
   ],
   [
    "I don't wear trousers in summer.",
    2
   ],
   [
    "She wears a dress.",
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
    "What are you wearing? не білдіреді? (қазақша)",
    [
     "сен не киіп тұрсың",
     "сенің үстіңде не бар",
     "сен не киесің"
    ],
    "What are you wearing? — «Сен не киіп тұрсың?»"
   ],
   [
    "I'm wearing a hat не білдіреді? (қазақша)",
    [
     "мен қалпақ киіп тұрмын",
     "мен бөрік киіп тұрмын"
    ],
    "I'm wearing a hat — «Мен қалпақ киіп тұрмын»."
   ],
   [
    "Жауап бер: Is he wearing boots? Иә. (Yes, he ...)",
    [
     "is",
     "Yes, he is"
    ],
    "Yes, he is."
   ],
   [
    "doesn't немесе don't жаз: He ____ wear shorts in winter.",
    [
     "doesn't",
     "does not"
    ],
    "he-мен doesn't дейміз."
   ],
   [
    "doesn't немесе don't жаз: I ____ wear trousers in summer.",
    [
     "don't",
     "do not"
    ],
    "I-мен don't дейміз."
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
     "I'm wearing — «Мен киіп тұрмын»",
     1
    ],
    [
     "He doesn't wears a hat",
     0,
     "doesn't-тен кейін етістік s-сіз: He doesn't wear a hat"
    ],
    [
     "Is she wearing a hat? — Yes, she is",
     1
    ]
   ],
   [
    [
     "I don't wear boots in summer",
     1
    ],
    [
     "He doesn't wear a scarf in summer",
     1
    ],
    [
     "Yes, he does — Is he wearing? сұрағына жауап",
     0,
     "Is he wearing? сұрағына Yes, he is деп жауап береміз"
    ]
   ]
  ]
 },
 "write": {
  "task": "Өзіңнің немесе досыңның үстінде не бар екенін ағылшынша сипатта (I'm wearing…, He's wearing…). Аудармасын қосуға болады.",
  "ph": "Осында жаз",
  "sample": "I'm wearing a blue jumper and jeans. My friend is wearing a red T-shirt. — Мен көк свитер мен джинсы киіп тұрмын. Менің досым қызыл футболка киіп тұр.",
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
    "q": "«Сен не киіп тұрсың?» деп қалай сұрайды",
    "opts": [
     [
      "a",
      "What are you wearing?"
     ],
     [
      "b",
      "What do you wear is?"
     ],
     [
      "c",
      "Who are you wearing?"
     ]
    ],
    "a": "a",
    "expl": "What are you wearing?"
   },
   {
    "q": "«Мен қалпақ киіп тұрмын» деп қалай айтады?",
    "opts": [
     [
      "a",
      "I'm wearing a hat."
     ],
     [
      "b",
      "I wearing hat."
     ],
     [
      "c",
      "I'm wear a hat."
     ]
    ],
    "a": "a",
    "expl": "I'm wearing a hat."
   },
   {
    "q": "«Қыста ол шорты кимейді» деп қалай айтады?",
    "opts": [
     [
      "a",
      "He doesn't wear shorts in winter."
     ],
     [
      "b",
      "He don't wear shorts in winter."
     ],
     [
      "c",
      "He doesn't wears shorts in winter."
     ]
    ],
    "a": "a",
    "expl": "he-мен — doesn't wear."
   },
   {
    "q": "«Иә, ол қалпақ киіп тұр» деп қалай жауап береді?",
    "opts": [
     [
      "a",
      "Yes, he is."
     ],
     [
      "b",
      "Yes, he does."
     ],
     [
      "c",
      "Yes, he has."
     ]
    ],
    "a": "a",
    "expl": "Yes, he is."
   },
   {
    "q": "I don't wear trousers in summer не білдіреді?",
    "opts": [
     [
      "a",
      "Жазда мен шалбар кимеймін."
     ],
     [
      "b",
      "Жазда мен шалбар киемін."
     ],
     [
      "c",
      "Шалбар сөмкеде жатыр."
     ]
    ],
    "a": "a",
    "expl": "Don't wear — «кимеймін»."
   }
  ]
 }
});
