RusLesson.run({
 "key": "bilim_eng3_m8-fun_v1",
 "film": "eng3-m8-fun",
 "skills": {
  "know": "Знание правила",
  "calc": "Применение правила"
 },
 "tips": {
  "know": "шаг 1 «Разбор» и видео",
  "calc": "шаги «Впиши» и «Сортировка»"
 },
 "intro": {
  "title": "Let's have some fun! Давай повеселимся",
  "goal": "предлагать друг другу занятие: Let's take a photo! — и отвечать: Good idea! / Sorry, I don't want to",
  "html": "<div class=\"rule\"><b>Запомни:</b><ul><li>Let's + глагол — «давай…»: Let's eat ice cream. Let's listen to music.</li><li>Согласие: Good idea! — «Хорошая идея!»</li><li>Сомнение: I'm not sure. — «Я не уверен». Отказ: Sorry, I don't want to. — «Прости, не хочу»</li><li>Can we go shopping on holiday? — «Мы можем пойти за покупками?». Yes, we can.</li></ul></div>"
 },
 "sort": {
  "title": "Что это?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Предлагаю (Let's…)",
    "why": "Предлагаю (Let's…)"
   },
   {
    "id": 2,
    "label": "Отвечаю «да»",
    "why": "Отвечаю «да»"
   },
   {
    "id": 3,
    "label": "Отвечаю «нет»",
    "why": "Отвечаю «нет»"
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
    "Что значит Let's take a photo? (по-русски)",
    [
     "давай сфотографируем",
     "давай сфотографируемся",
     "давай сделаем фото"
    ],
    "Let's — «давай»."
   ],
   [
    "Что значит Good idea? (по-русски)",
    [
     "хорошая идея",
     "отличная идея"
    ],
    "Good idea — «хорошая идея»."
   ],
   [
    "Что значит Sorry, I don't want to? (по-русски)",
    [
     "прости не хочу",
     "извини не хочу",
     "извините не хочу"
    ],
    "Sorry, I don't want to — «Прости, не хочу»."
   ],
   [
    "Что значит eat ice cream? (по-русски)",
    [
     "есть мороженое",
     "съесть мороженое"
    ],
    "Eat ice cream — «есть мороженое»."
   ],
   [
    "Впиши слово: ____ listen to music! (давай)",
    [
     "Let's",
     "Lets"
    ],
    "Let's — «давай»."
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
     "Let's значит «давай»",
     1
    ],
    [
     "Good idea значит «не хочу»",
     0,
     "Good idea — «хорошая идея»"
    ],
    [
     "Take a photo — «фотографировать»",
     1
    ]
   ],
   [
    [
     "Let's play the guitar! — «Давай поиграем на гитаре!»",
     1
    ],
    [
     "Can we go shopping? — Yes, we can.",
     1
    ],
    [
     "Let's to eat ice cream — правильно",
     0,
     "После Let's сразу глагол: Let's eat ice cream"
    ]
   ]
  ]
 },
 "write": {
  "task": "Напиши по-английски три предложения другу: что вы можете сделать на каникулах (Let's…). Можно добавить перевод.",
  "ph": "Запиши решение и ответ",
  "sample": "Let's go swimming! Let's take a photo! Let's eat ice cream! — Давай поплаваем! Давай сфотографируем! Давай съедим мороженое!",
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
    "q": "Как предложить «Давай послушаем музыку»?",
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
    "q": "Как согласиться?",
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
    "q": "Как вежливо отказаться?",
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
    "q": "Что значит make a sandcastle?",
    "opts": [
     [
      "a",
      "строить замок из песка"
     ],
     [
      "b",
      "искать ракушки"
     ],
     [
      "c",
      "играть на гитаре"
     ]
    ],
    "a": "a",
    "expl": "Make a sandcastle — строить замок из песка."
   },
   {
    "q": "Как спросить «Мы можем пойти за покупками?»",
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
