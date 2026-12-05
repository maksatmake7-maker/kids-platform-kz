RusLesson.run({
 "key": "bilim_eng3_m4-wearing_v1",
 "film": "eng3-m4-wearing",
 "skills": {
  "know": "Знание правила",
  "calc": "Применение правила"
 },
 "tips": {
  "know": "шаг 1 «Разбор» и видео",
  "calc": "шаги «Впиши» и «Сортировка»"
 },
 "intro": {
  "title": "What are you wearing? Что на тебе надето",
  "goal": "спрашивать и говорить, что на ком надето, и использовать don't и doesn't с wear",
  "html": "<div class=\"rule\"><b>Запомни:</b><ul><li>What are you wearing? — «Что на тебе надето?». I'm wearing a hat. — «На мне шапка»</li><li>Is he wearing a hat? — «На нём шапка?». Yes, he is. / No, he isn't.</li><li>I don't wear trousers in summer. — «Летом я не ношу брюки»</li><li>He doesn't wear a T-shirt in winter. — «Зимой он не носит футболку»</li></ul></div>"
 },
 "sort": {
  "title": "Это о чём?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Сейчас (wearing)",
    "why": "Сейчас (wearing)"
   },
   {
    "id": 2,
    "label": "Вообще (wear)",
    "why": "Вообще (wear)"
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
    "Что значит What are you wearing? (по-русски)",
    [
     "что на тебе надето",
     "что ты носишь"
    ],
    "What are you wearing? — «Что на тебе надето?»"
   ],
   [
    "Что значит I'm wearing a hat? (по-русски)",
    [
     "на мне шапка",
     "на мне шляпа"
    ],
    "I'm wearing a hat — «На мне шапка»."
   ],
   [
    "Ответь: Is he wearing boots? Да. (Yes, he ...)",
    [
     "is",
     "Yes, he is"
    ],
    "Yes, he is."
   ],
   [
    "Впиши doesn't или don't: He ____ wear shorts in winter.",
    [
     "doesn't",
     "does not"
    ],
    "С he говорим doesn't."
   ],
   [
    "Впиши doesn't или don't: I ____ wear trousers in summer.",
    [
     "don't",
     "do not"
    ],
    "С I говорим don't."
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
     "I'm wearing — «На мне надето»",
     1
    ],
    [
     "He doesn't wears a hat",
     0,
     "После doesn't глагол без s: He doesn't wear a hat"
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
     "Yes, he does — ответ на Is he wearing?",
     0,
     "На Is he wearing? отвечаем Yes, he is"
    ]
   ]
  ]
 },
 "write": {
  "task": "Опиши по-английски, что надето на тебе или на друге (I'm wearing…, He's wearing…). Можно добавить перевод.",
  "ph": "Запиши решение и ответ",
  "sample": "I'm wearing a blue jumper and jeans. My friend is wearing a red T-shirt. — На мне синий свитер и джинсы. На моём друге красная футболка.",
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
    "q": "Как спросить «Что на тебе надето?»",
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
    "q": "Как сказать «На мне шапка»?",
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
    "q": "Как сказать «Он не носит шорты зимой»?",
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
    "expl": "С he — doesn't wear."
   },
   {
    "q": "Как ответить «Да, на нём шапка»?",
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
    "q": "Что значит I don't wear trousers in summer?",
    "opts": [
     [
      "a",
      "Летом я не ношу брюки."
     ],
     [
      "b",
      "Летом я ношу брюки."
     ],
     [
      "c",
      "Брюки лежат в сумке."
     ]
    ],
    "a": "a",
    "expl": "Don't wear — «не ношу»."
   }
  ]
 }
});
