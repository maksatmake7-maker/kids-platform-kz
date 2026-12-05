RusLesson.run({
 "key": "bilim_eng3_m6-food_v1",
 "film": "eng3-m6-food",
 "skills": {
  "know": "Знание правила",
  "calc": "Применение правила"
 },
 "tips": {
  "know": "шаг 1 «Разбор» и видео",
  "calc": "шаги «Впиши» и «Сортировка»"
 },
 "intro": {
  "title": "Healthy food (1): еда",
  "goal": "называть продукты и рассказывать, что ты ешь: I eat fish. Do you eat eggs every day?",
  "html": "<div class=\"rule\"><b>Запомни:</b><ul><li>chicken — курица, egg — яйцо, salad — салат, fish — рыба, rice — рис, meat — мясо, soup — суп</li><li>eat — есть. I eat fish. — «Я ем рыбу»</li><li>every day — каждый день, on Sundays — по воскресеньям</li><li>Do you eat fish every day? — «Ты ешь рыбу каждый день?». Yes, I do. / No, I don't.</li></ul></div>"
 },
 "sort": {
  "title": "Что это?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Мясо и рыба",
    "why": "Мясо и рыба"
   },
   {
    "id": 2,
    "label": "Овощи и крупы",
    "why": "Овощи и крупы"
   },
   {
    "id": 3,
    "label": "Суп и яйца",
    "why": "Суп и яйца"
   }
  ],
  "items": [
   [
    "chicken",
    1
   ],
   [
    "meat",
    1
   ],
   [
    "fish",
    1
   ],
   [
    "salad",
    2
   ],
   [
    "rice",
    2
   ],
   [
    "potatoes",
    2
   ],
   [
    "soup",
    3
   ],
   [
    "egg",
    3
   ]
  ],
  "hint1": "Вспомни правило из видео-разбора.",
  "hint2": "Проверь ещё раз по правилу урока."
 },
 "init": {
  "tab": "Впиши",
  "skill": "calc",
  "title": "Впиши ответ",
  "rule": "Подумай и впиши слово или число.",
  "lead": "Впиши ответ.",
  "ph": "ответ",
  "miss": "Подумай ещё и вспомни правило.",
  "hint": "Вспомни правило из видео-разбора.",
  "items": [
   [
    "Что значит chicken? (по-русски)",
    [
     "курица"
    ],
    "Chicken — «курица»."
   ],
   [
    "Что значит fish? (по-русски)",
    [
     "рыба"
    ],
    "Fish — «рыба»."
   ],
   [
    "Что значит soup? (по-русски)",
    [
     "суп"
    ],
    "Soup — «суп»."
   ],
   [
    "Что значит every day? (по-русски)",
    [
     "каждый день"
    ],
    "Every day — «каждый день»."
   ],
   [
    "Впиши слово: She ____ fish. (eat с s)",
    [
     "eats"
    ],
    "С she добавляем s: eats."
   ]
  ]
 },
 "err": {
  "skill": "know",
  "lead": "В каждом списке одно утверждение неверно. Нажми на него.",
  "hint": "Проверь каждое утверждение по правилу урока.",
  "sets": [
   [
    [
     "Egg значит «яйцо»",
     1
    ],
    [
     "Rice значит «мясо»",
     0,
     "Rice — «рис», а «мясо» — meat"
    ],
    [
     "Salad значит «салат»",
     1
    ]
   ],
   [
    [
     "Do you eat fish? — Yes, I do.",
     1
    ],
    [
     "Every day значит «каждый день»",
     1
    ],
    [
     "She eat soup every day.",
     0,
     "С she добавляем s: She eats soup"
    ]
   ]
  ]
 },
 "write": {
  "task": "Напиши по-английски, что ты ешь каждый день и что ешь по воскресеньям. Можно добавить перевод.",
  "ph": "Запиши решение и ответ",
  "sample": "I eat soup every day. I eat fish on Sundays. — Я ем суп каждый день. Я ем рыбу по воскресеньям.",
  "checks": [
   "Я написал сам, своими словами",
   "Я привёл пример из своей жизни"
  ]
 },
 "final": {
  "skill": "know",
  "pass": 4,
  "qs": [
   {
    "q": "Как по-английски «рис»?",
    "opts": [
     [
      "a",
      "rice"
     ],
     [
      "b",
      "meat"
     ],
     [
      "c",
      "egg"
     ]
    ],
    "a": "a",
    "expl": "Рис — rice."
   },
   {
    "q": "Как спросить «Ты ешь рыбу каждый день?»",
    "opts": [
     [
      "a",
      "Do you eat fish every day?"
     ],
     [
      "b",
      "Does you eat fish every day?"
     ],
     [
      "c",
      "You eat fish every day?"
     ]
    ],
    "a": "a",
    "expl": "С you — Do."
   },
   {
    "q": "Что значит salad?",
    "opts": [
     [
      "a",
      "салат"
     ],
     [
      "b",
      "суп"
     ],
     [
      "c",
      "мясо"
     ]
    ],
    "a": "a",
    "expl": "Salad — «салат»."
   },
   {
    "q": "Как сказать «Она ест курицу»?",
    "opts": [
     [
      "a",
      "She eats chicken."
     ],
     [
      "b",
      "She eat chicken."
     ],
     [
      "c",
      "She is eat chicken."
     ]
    ],
    "a": "a",
    "expl": "She eats chicken."
   },
   {
    "q": "Что значит on Sundays?",
    "opts": [
     [
      "a",
      "по воскресеньям"
     ],
     [
      "b",
      "каждый день"
     ],
     [
      "c",
      "в понедельник"
     ]
    ],
    "a": "a",
    "expl": "On Sundays — «по воскресеньям»."
   }
  ]
 }
});
