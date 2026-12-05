RusLesson.run({
 "key": "bilim_eng3_m5-canyou_v1",
 "film": "eng3-m5-canyou",
 "skills": {
  "know": "Знание правила",
  "calc": "Применение правила"
 },
 "tips": {
  "know": "шаг 1 «Разбор» и видео",
  "calc": "шаги «Впиши» и «Сортировка»"
 },
 "intro": {
  "title": "Can you…? Ты умеешь?",
  "goal": "спрашивать, что кто умеет, и отвечать: Can you swim? Yes, I can. No, I can't",
  "html": "<div class=\"rule\"><b>Запомни:</b><ul><li>Can you swim? — «Ты умеешь плавать?»</li><li>Yes, I can. — «Да, умею». No, I can't. — «Нет, не умею»</li><li>Can he sing? — «Он умеет петь?». Yes, he can. / No, he can't.</li><li>What can you do? — «Что ты умеешь?». I can dance and I can sing.</li></ul></div>"
 },
 "sort": {
  "title": "Что это?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Вопрос с can",
    "why": "Вопрос с can"
   },
   {
    "id": 2,
    "label": "Ответ «да»",
    "why": "Ответ «да»"
   },
   {
    "id": 3,
    "label": "Ответ «нет»",
    "why": "Ответ «нет»"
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
    "Что значит Can you swim? (по-русски)",
    [
     "ты умеешь плавать",
     "ты можешь плавать"
    ],
    "Can you swim? — «Ты умеешь плавать?»"
   ],
   [
    "Ответь: Can you dance? Да. (Yes, I ...)",
    [
     "can",
     "Yes, I can"
    ],
    "Yes, I can."
   ],
   [
    "Ответь: Can he fly? Нет. (No, he ...)",
    [
     "can't",
     "cannot",
     "No, he can't"
    ],
    "No, he can't."
   ],
   [
    "Что значит What can you do? (по-русски)",
    [
     "что ты умеешь",
     "что ты умеешь делать"
    ],
    "What can you do? — «Что ты умеешь?»"
   ],
   [
    "Что значит but? (по-русски)",
    [
     "но",
     "а"
    ],
    "But — «но»."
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
     "Can you swim? — «Ты умеешь плавать?»",
     1
    ],
    [
     "Can he sing? — Yes, he does.",
     0,
     "На Can he…? отвечаем Yes, he can"
    ],
    [
     "No, I can't — «Нет, не умею»",
     1
    ]
   ],
   [
    [
     "What can you do? — «Что ты умеешь?»",
     1
    ],
    [
     "But значит «но»",
     1
    ],
    [
     "Can you swim? — Yes, I am.",
     0,
     "На Can you…? отвечаем Yes, I can"
    ]
   ]
  ]
 },
 "write": {
  "task": "Напиши по-английски вопрос другу (Can you…?) и ответ, и расскажи, что умеешь ты. Можно добавить перевод.",
  "ph": "Запиши решение и ответ",
  "sample": "Can you swim? Yes, I can. I can dance, but I can't sing. — Ты умеешь плавать? Да. Я умею танцевать, но не умею петь.",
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
    "q": "Как спросить «Ты умеешь плавать?»",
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
    "q": "Как ответить «Да, умею»?",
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
    "q": "Как ответить «Нет, он не умеет»?",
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
    "q": "Как спросить «Что ты умеешь?»",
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
    "q": "Что значит but?",
    "opts": [
     [
      "a",
      "но"
     ],
     [
      "b",
      "и"
     ],
     [
      "c",
      "тоже"
     ]
    ],
    "a": "a",
    "expl": "But — «но»."
   }
  ]
 }
});
