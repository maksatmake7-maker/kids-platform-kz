RusLesson.run({
 "key": "bilim_eng3_m5-week_v1",
 "film": "eng3-m5-week",
 "skills": {
  "know": "Знание правила",
  "calc": "Применение правила"
 },
 "tips": {
  "know": "шаг 1 «Разбор» и видео",
  "calc": "шаги «Впиши» и «Сортировка»"
 },
 "intro": {
  "title": "This week: что я делаю на неделе",
  "goal": "рассказывать, что ты делаешь в разные дни недели: On Mondays, I play football",
  "html": "<div class=\"rule\"><b>Запомни:</b><ul><li>On Mondays, I play football. — «По понедельникам я играю в футбол»</li><li>paint — рисовать, sing — петь, run — бегать, jump — прыгать, ride a bike — ездить на велосипеде</li><li>What day is it today? — «Какой сегодня день?». Today is Friday. — «Сегодня пятница»</li><li>Перед днём недели ставим on: on Monday, on Sunday</li></ul></div>"
 },
 "sort": {
  "title": "Что делаем?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Двигаемся",
    "why": "Двигаемся"
   },
   {
    "id": 2,
    "label": "Занимаемся творчеством",
    "why": "Занимаемся творчеством"
   }
  ],
  "items": [
   [
    "run",
    1
   ],
   [
    "jump",
    1
   ],
   [
    "ride a bike",
    1
   ],
   [
    "play football",
    1
   ],
   [
    "paint",
    2
   ],
   [
    "sing",
    2
   ],
   [
    "dance",
    2
   ],
   [
    "draw",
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
    "Что значит paint? (по-русски)",
    [
     "рисовать",
     "красить"
    ],
    "Paint — «рисовать»."
   ],
   [
    "Что значит run? (по-русски)",
    [
     "бегать",
     "бежать"
    ],
    "Run — «бегать»."
   ],
   [
    "Что значит What day is it today? (по-русски)",
    [
     "какой сегодня день"
    ],
    "What day is it today? — «Какой сегодня день?»"
   ],
   [
    "Впиши слово: ____ Mondays, I play football. (по)",
    [
     "On"
    ],
    "Перед днём недели ставим on."
   ],
   [
    "Впиши слово: She ____ on Saturdays. (sing с s)",
    [
     "sings"
    ],
    "С she добавляем s: sings."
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
     "On Monday — «в понедельник»",
     1
    ],
    [
     "In Monday — «в понедельник»",
     0,
     "Перед днём недели ставим on: on Monday"
    ],
    [
     "Paint значит «рисовать»",
     1
    ]
   ],
   [
    [
     "Today is Friday — «Сегодня пятница»",
     1
    ],
    [
     "She sing on Saturdays — правильно",
     0,
     "С she добавляем s: She sings"
    ],
    [
     "Ride a bike — «ездить на велосипеде»",
     1
    ]
   ]
  ]
 },
 "write": {
  "task": "Напиши по-английски, что ты делаешь в понедельник, пятницу и воскресенье. Можно добавить перевод.",
  "ph": "Запиши решение и ответ",
  "sample": "On Mondays, I play football. On Fridays, I go swimming. On Sundays, I ride my bike. — По понедельникам я играю в футбол. По пятницам хожу плавать. По воскресеньям катаюсь на велосипеде.",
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
    "q": "Как сказать «По понедельникам»?",
    "opts": [
     [
      "a",
      "On Mondays"
     ],
     [
      "b",
      "In Monday"
     ],
     [
      "c",
      "At Monday"
     ]
    ],
    "a": "a",
    "expl": "On Mondays."
   },
   {
    "q": "Что значит jump?",
    "opts": [
     [
      "a",
      "прыгать"
     ],
     [
      "b",
      "бегать"
     ],
     [
      "c",
      "петь"
     ]
    ],
    "a": "a",
    "expl": "Jump — «прыгать»."
   },
   {
    "q": "Как спросить «Какой сегодня день?»",
    "opts": [
     [
      "a",
      "What day is it today?"
     ],
     [
      "b",
      "What time is it?"
     ],
     [
      "c",
      "Where is it?"
     ]
    ],
    "a": "a",
    "expl": "What day is it today?"
   },
   {
    "q": "Как сказать «Она поёт по субботам»?",
    "opts": [
     [
      "a",
      "She sings on Saturdays."
     ],
     [
      "b",
      "She sing on Saturdays."
     ],
     [
      "c",
      "She is sing on Saturdays."
     ]
    ],
    "a": "a",
    "expl": "С she добавляем s."
   },
   {
    "q": "Что значит ride a bike?",
    "opts": [
     [
      "a",
      "ездить на велосипеде"
     ],
     [
      "b",
      "бегать"
     ],
     [
      "c",
      "плавать"
     ]
    ],
    "a": "a",
    "expl": "Ride a bike — «ездить на велосипеде»."
   }
  ]
 }
});
