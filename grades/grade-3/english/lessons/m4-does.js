RusLesson.run({
 "key": "bilim_eng3_m4-does_v1",
 "film": "eng3-m4-does",
 "skills": {
  "know": "Знание правила",
  "calc": "Применение правила"
 },
 "tips": {
  "know": "шаг 1 «Разбор» и видео",
  "calc": "шаги «Впиши» и «Сортировка»"
 },
 "intro": {
  "title": "Do you…? Does he…? Вопросы о привычках",
  "goal": "спрашивать о привычках и отвечать: Do you go to school at eight? Does he swim in summer?",
  "html": "<div class=\"rule\"><b>Запомни:</b><ul><li>Do you go to school at eight? — «Ты ходишь в школу в восемь?». Yes, I do. / No, I don't.</li><li>Does he swim in summer? — «Он плавает летом?». Yes, he does. / No, he doesn't.</li><li>С I, you, we, they используем Do. С he, she, it используем Does</li><li>После does глагол без s: Does he play? (не plays)</li></ul></div>"
 },
 "sort": {
  "title": "Do или Does?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Do",
    "why": "Do"
   },
   {
    "id": 2,
    "label": "Does",
    "why": "Does"
   }
  ],
  "items": [
   [
    "Do you swim?",
    1
   ],
   [
    "Do they play?",
    1
   ],
   [
    "Do we go to school?",
    1
   ],
   [
    "Do I like rain?",
    1
   ],
   [
    "Does he swim?",
    2
   ],
   [
    "Does she play?",
    2
   ],
   [
    "Does it snow?",
    2
   ],
   [
    "Does Madina go to school?",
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
    "Впиши Do или Does: ____ you go to school at eight?",
    [
     "Do"
    ],
    "С you говорим Do."
   ],
   [
    "Впиши Do или Does: ____ he swim in summer?",
    [
     "Does"
    ],
    "С he говорим Does."
   ],
   [
    "Ответь: Does she play in the park? Да. (Yes, she ...)",
    [
     "does",
     "Yes, she does"
    ],
    "Yes, she does."
   ],
   [
    "Ответь: Do you swim in winter? Нет. (No, I ...)",
    [
     "don't",
     "do not",
     "No, I don't"
    ],
    "No, I don't."
   ],
   [
    "Что значит Does he swim in summer? (по-русски)",
    [
     "он плавает летом"
    ],
    "Does he swim in summer? — «Он плавает летом?»"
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
     "С he говорим Does",
     1
    ],
    [
     "С they говорим Does",
     0,
     "С they говорим Do"
    ],
    [
     "С you говорим Do",
     1
    ]
   ],
   [
    [
     "Do you like rain? — Yes, I do.",
     1
    ],
    [
     "Does he play? — No, he doesn't.",
     1
    ],
    [
     "Does he plays in the park?",
     0,
     "После does глагол без s: Does he play?"
    ]
   ]
  ]
 },
 "write": {
  "task": "Напиши по-английски два вопроса другу: один с Do you…? и один с Does he…? или Does she…?, и ответы. Можно добавить перевод.",
  "ph": "Запиши решение и ответ",
  "sample": "Do you swim in summer? Yes, I do. Does your brother play in the park? No, he doesn't. — Ты плаваешь летом? Да. Твой брат играет в парке? Нет.",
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
    "q": "Как спросить «Ты плаваешь летом?»",
    "opts": [
     [
      "a",
      "Do you swim in summer?"
     ],
     [
      "b",
      "Does you swim in summer?"
     ],
     [
      "c",
      "You swim in summer?"
     ]
    ],
    "a": "a",
    "expl": "С you — Do."
   },
   {
    "q": "Как спросить «Он играет в парке?»",
    "opts": [
     [
      "a",
      "Does he play in the park?"
     ],
     [
      "b",
      "Do he play in the park?"
     ],
     [
      "c",
      "Does he plays in the park?"
     ]
    ],
    "a": "a",
    "expl": "С he — Does, и play без s."
   },
   {
    "q": "Как ответить «Нет, он не играет»?",
    "opts": [
     [
      "a",
      "No, he doesn't."
     ],
     [
      "b",
      "No, he don't."
     ],
     [
      "c",
      "No, he isn't."
     ]
    ],
    "a": "a",
    "expl": "No, he doesn't."
   },
   {
    "q": "Что значит Yes, I do?",
    "opts": [
     [
      "a",
      "Да, я делаю (так)."
     ],
     [
      "b",
      "Да, я есть."
     ],
     [
      "c",
      "Да, у меня есть."
     ]
    ],
    "a": "a",
    "expl": "Yes, I do — «да»."
   },
   {
    "q": "Какое слово нужно: ___ they go to school?",
    "opts": [
     [
      "a",
      "Do"
     ],
     [
      "b",
      "Does"
     ],
     [
      "c",
      "Is"
     ]
    ],
    "a": "a",
    "expl": "С they — Do."
   }
  ]
 }
});
