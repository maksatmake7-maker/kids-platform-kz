RusLesson.run({
 "key": "bilim_eng3_m1-where_v1",
 "film": "eng3-m1-where",
 "skills": {
  "know": "Знание правила",
  "calc": "Применение правила"
 },
 "tips": {
  "know": "шаг 1 «Разбор» и видео",
  "calc": "шаги «Впиши» и «Сортировка»"
 },
 "intro": {
  "title": "Where are you from? Откуда ты",
  "goal": "говорить, откуда ты, и использовать I, we, they с глаголом to be",
  "html": "<div class=\"rule\"><b>Запомни:</b><ul><li>Where are you from? — «Откуда ты?». I'm from Kazakhstan. — «Я из Казахстана»</li><li>Nice to meet you! — «Приятно познакомиться!»</li><li>I — «я», you — «ты, вы», he — «он», she — «она», it — «оно, это», we — «мы», they — «они»</li><li>I am, you are, he is, she is, it is, we are, they are</li></ul></div>"
 },
 "sort": {
  "title": "Что это?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Страны",
    "why": "Страны"
   },
   {
    "id": 2,
    "label": "Местоимения",
    "why": "Местоимения"
   },
   {
    "id": 3,
    "label": "Знакомство",
    "why": "Знакомство"
   }
  ],
  "items": [
   [
    "Kazakhstan",
    1
   ],
   [
    "Great Britain",
    1
   ],
   [
    "I",
    2
   ],
   [
    "we",
    2
   ],
   [
    "they",
    2
   ],
   [
    "Nice to meet you!",
    3
   ],
   [
    "Where are you from?",
    3
   ],
   [
    "I'm from Kazakhstan.",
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
    "Что значит I'm from Kazakhstan? (по-русски)",
    [
     "я из казахстана"
    ],
    "I'm from Kazakhstan — «Я из Казахстана»."
   ],
   [
    "Что значит Where are you from? (по-русски)",
    [
     "откуда ты",
     "откуда вы"
    ],
    "Where are you from? — «Откуда ты?»"
   ],
   [
    "Что значит Nice to meet you? (по-русски)",
    [
     "приятно познакомиться"
    ],
    "Nice to meet you! — «Приятно познакомиться!»"
   ],
   [
    "Что значит we? (по-русски)",
    [
     "мы"
    ],
    "We — «мы»."
   ],
   [
    "Что значит they? (по-русски)",
    [
     "они"
    ],
    "They — «они»."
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
     "I am значит «я есть, я»",
     1
    ],
    [
     "We are friends значит «Мы друзья»",
     1
    ],
    [
     "They значит «мы»",
     0,
     "They — «они», а «мы» — we"
    ]
   ],
   [
    [
     "Where are you from? — вопрос о стране",
     1
    ],
    [
     "Nice to meet you! мы говорим, когда прощаемся",
     0,
     "Nice to meet you! говорят при знакомстве"
    ],
    [
     "Great Britain — это Великобритания",
     1
    ]
   ]
  ]
 },
 "write": {
  "task": "Представься по-английски: назови имя, скажи, что ты из Казахстана, и скажи, что рад познакомиться. Можно добавить перевод.",
  "ph": "Запиши решение и ответ",
  "sample": "I'm Aru. I'm from Kazakhstan. Nice to meet you! — Я Ару. Я из Казахстана. Приятно познакомиться!",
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
    "q": "Как сказать «Я из Казахстана»?",
    "opts": [
     [
      "a",
      "I'm from Kazakhstan."
     ],
     [
      "b",
      "I'm Kazakhstan."
     ],
     [
      "c",
      "Kazakhstan from I."
     ]
    ],
    "a": "a",
    "expl": "I'm from Kazakhstan."
   },
   {
    "q": "Что значит Where are you from?",
    "opts": [
     [
      "a",
      "Откуда ты?"
     ],
     [
      "b",
      "Сколько тебе лет?"
     ],
     [
      "c",
      "Как тебя зовут?"
     ]
    ],
    "a": "a",
    "expl": "Where are you from? — «Откуда ты?»"
   },
   {
    "q": "Как по-английски «мы»?",
    "opts": [
     [
      "a",
      "we"
     ],
     [
      "b",
      "they"
     ],
     [
      "c",
      "she"
     ]
    ],
    "a": "a",
    "expl": "«Мы» — we."
   },
   {
    "q": "Как сказать «Они друзья»?",
    "opts": [
     [
      "a",
      "They are friends."
     ],
     [
      "b",
      "They is friends."
     ],
     [
      "c",
      "They am friends."
     ]
    ],
    "a": "a",
    "expl": "С they говорим are."
   },
   {
    "q": "Что говорим, когда знакомимся?",
    "opts": [
     [
      "a",
      "Nice to meet you!"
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
    "expl": "При знакомстве: Nice to meet you!"
   }
  ]
 }
});
