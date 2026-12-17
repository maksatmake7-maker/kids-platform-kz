RusLesson.run({
 "key": "bilim_eng3k_m6-meal_v1",
 "film": "eng3k-m6-meal",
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
  "title": "My favourite meal: сүйікті тағам",
  "goal": "сүйікті тағамың туралы айту, тамақ ұсыну және сыпайы жауап беру: Would you like some?",
  "html": "<div class=\"rule\"><b>Есіңде болсын:</b><ul><li>My favourite meal is beshbarmak. — «Менің сүйікті тағамым — бешбармақ»</li><li>It's yummy! It's delicious! — «Дәмді!»</li><li>Would you like some? — «Аздап алғың келе ме?». That would be great, thanks. — «Керемет болар еді, рахмет»</li><li>Bon appetit! — «Ас болсын!»</li></ul></div>"
 },
 "sort": {
  "title": "Бұл не?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Қазақстан тағамдары",
    "why": "Қазақстан тағамдары"
   },
   {
    "id": 2,
    "label": "Сыпайы сөздер",
    "why": "Сыпайы сөздер"
   },
   {
    "id": 3,
    "label": "Дәмді",
    "why": "Дәмді"
   }
  ],
  "items": [
   [
    "beshbarmak",
    1
   ],
   [
    "baursak",
    1
   ],
   [
    "kymyz",
    1
   ],
   [
    "Would you like some?",
    2
   ],
   [
    "That would be great, thanks.",
    2
   ],
   [
    "Bon appetit!",
    2
   ],
   [
    "yummy",
    3
   ],
   [
    "delicious",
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
    "favourite не білдіреді? (қазақша)",
    [
     "сүйікті",
     "жақсы көретін"
    ],
    "Favourite — «сүйікті»."
   ],
   [
    "delicious не білдіреді? (қазақша)",
    [
     "өте дәмді",
     "дәмді"
    ],
    "Delicious — «өте дәмді»."
   ],
   [
    "Bon appetit не білдіреді? (қазақша)",
    [
     "ас болсын"
    ],
    "Bon appetit — «Ас болсын»."
   ],
   [
    "Would you like some не білдіреді? (қазақша)",
    [
     "аздап алғың келе ме",
     "аздап алғыңыз келе ме",
     "аздап алғың келмей ме"
    ],
    "Would you like some? — «Аздап алғың келе ме?»"
   ],
   [
    "Сөзді жаз: My ____ meal is pasta. (сүйікті)",
    [
     "favourite",
     "favorite"
    ],
    "Favourite — «сүйікті»."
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
     "Favourite «сүйікті» дегенді білдіреді",
     1
    ],
    [
     "Delicious «дәмсіз» дегенді білдіреді",
     0,
     "Delicious — «өте дәмді»"
    ],
    [
     "Bon appetit — «Ас болсын!»",
     1
    ]
   ],
   [
    [
     "Would you like some? — That would be great, thanks.",
     1
    ],
    [
     "Beshbarmak — қазақ тағамы",
     1
    ],
    [
     "Yummy «ыстық» дегенді білдіреді",
     0,
     "Yummy — «дәмді»"
    ]
   ]
  ]
 },
 "write": {
  "task": "Сүйікті тағамың не екенін және неге дәмді екенін ағылшынша жаз. Аудармасын қосуға болады.",
  "ph": "Осында жаз",
  "sample": "My favourite meal is beshbarmak. It's delicious! — Менің сүйікті тағамым — бешбармақ. Ол өте дәмді!",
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
    "q": "«Менің сүйікті тағамым — сорпа» деп қалай айтады?",
    "opts": [
     [
      "a",
      "My favourite meal is soup."
     ],
     [
      "b",
      "My meal favourite soup."
     ],
     [
      "c",
      "I favourite soup."
     ]
    ],
    "a": "a",
    "expl": "My favourite meal is soup."
   },
   {
    "q": "Тағамды қалай ұсынады?",
    "opts": [
     [
      "a",
      "Would you like some?"
     ],
     [
      "b",
      "Are you some?"
     ],
     [
      "c",
      "What time is it?"
     ]
    ],
    "a": "a",
    "expl": "Would you like some?"
   },
   {
    "q": "yummy не білдіреді?",
    "opts": [
     [
      "a",
      "дәмді"
     ],
     [
      "b",
      "ыстық"
     ],
     [
      "c",
      "пайдалы"
     ]
    ],
    "a": "a",
    "expl": "Yummy — «дәмді»."
   },
   {
    "q": "Сыпайы түрде қалай келіседі?",
    "opts": [
     [
      "a",
      "That would be great, thanks."
     ],
     [
      "b",
      "No way."
     ],
     [
      "c",
      "I don't like it."
     ]
    ],
    "a": "a",
    "expl": "That would be great, thanks."
   },
   {
    "q": "«Ас болсын» деп қалай айтады?",
    "opts": [
     [
      "a",
      "Bon appetit!"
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
    "expl": "Bon appetit!"
   }
  ]
 }
});
