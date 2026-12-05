RusLesson.run({
 "key": "bilim_eng3_m5-check_v1",
 "film": "eng3-m5-check",
 "skills": {
  "know": "Знание правила",
  "calc": "Применение правила"
 },
 "tips": {
  "know": "шаг 1 «Разбор» и видео",
  "calc": "шаги «Впиши» и «Сортировка»"
 },
 "intro": {
  "title": "My free time: повторение и проверка",
  "goal": "повторить модуль «Свободное время»: can, спорт, игры, дни недели, and и but",
  "html": "<div class=\"rule\"><b>Запомни:</b><ul><li>can / can't: I can swim; Can you swim? Yes, I can</li><li>go skiing, go swimming, Let's go…; I like swimming</li><li>play football; Do you play tennis? On Mondays, I…</li><li>and, but; So do I; I don't</li></ul></div>"
 },
 "sort": {
  "title": "Куда относится?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Умею (can)",
    "why": "Умею (can)"
   },
   {
    "id": 2,
    "label": "Спорт",
    "why": "Спорт"
   },
   {
    "id": 3,
    "label": "Игры с мячом",
    "why": "Игры с мячом"
   }
  ],
  "items": [
   [
    "I can swim.",
    1
   ],
   [
    "Can you dance?",
    1
   ],
   [
    "go skiing",
    2
   ],
   [
    "go swimming",
    2
   ],
   [
    "Let's go sailing!",
    2
   ],
   [
    "play football",
    3
   ],
   [
    "play tennis",
    3
   ],
   [
    "play volleyball",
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
    "Что значит I can't fly? (по-русски)",
    [
     "я не умею летать",
     "я не могу летать"
    ],
    "Can't — «не умею»."
   ],
   [
    "Ответь: Can you swim? Да. (Yes, I ...)",
    [
     "can",
     "Yes, I can"
    ],
    "Yes, I can."
   ],
   [
    "Впиши слово: I like ____. (ski + ing)",
    [
     "skiing"
    ],
    "Ski + ing = skiing."
   ],
   [
    "Что значит On Mondays? (по-русски)",
    [
     "по понедельникам"
    ],
    "On Mondays — «по понедельникам»."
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
     "Can't значит «не умею»",
     1
    ],
    [
     "Let's значит «мы»",
     0,
     "Let's — «давай»"
    ],
    [
     "On Mondays — «по понедельникам»",
     1
    ]
   ],
   [
    [
     "Do you play tennis? — Yes, I do.",
     1
    ],
    [
     "Can you swim? — Yes, I can.",
     1
    ],
    [
     "I like swimming, and I don't like swimming.",
     0,
     "Разные мысли соединяем словом but"
    ]
   ]
  ]
 },
 "write": {
  "task": "Расскажи по-английски о своём свободном времени в трёх фразах: что умеешь, что любишь и что делаешь по определённым дням. Можно добавить перевод.",
  "ph": "Запиши решение и ответ",
  "sample": "I can swim. I like football, but I don't like tennis. On Fridays, I go swimming. — Я умею плавать. Мне нравится футбол, но не нравится теннис. По пятницам я хожу плавать.",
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
    "q": "Как сказать «Я умею плавать»?",
    "opts": [
     [
      "a",
      "I can swim."
     ],
     [
      "b",
      "I can't swim."
     ],
     [
      "c",
      "I swim can."
     ]
    ],
    "a": "a",
    "expl": "I can swim."
   },
   {
    "q": "Что значит Let's go skiing?",
    "opts": [
     [
      "a",
      "Давай пойдём кататься на лыжах."
     ],
     [
      "b",
      "Я умею кататься на лыжах."
     ],
     [
      "c",
      "Мне не нравятся лыжи."
     ]
    ],
    "a": "a",
    "expl": "Let's — «давай»."
   },
   {
    "q": "Как сказать «Я играю в футбол»?",
    "opts": [
     [
      "a",
      "I play football."
     ],
     [
      "b",
      "I play a football."
     ],
     [
      "c",
      "I playing football."
     ]
    ],
    "a": "a",
    "expl": "I play football."
   },
   {
    "q": "Какое слово значит «и»?",
    "opts": [
     [
      "a",
      "and"
     ],
     [
      "b",
      "but"
     ],
     [
      "c",
      "on"
     ]
    ],
    "a": "a",
    "expl": "And — «и»."
   },
   {
    "q": "Как ответить на I like football, если тебе тоже нравится?",
    "opts": [
     [
      "a",
      "So do I."
     ],
     [
      "b",
      "I don't."
     ],
     [
      "c",
      "No, I can't."
     ]
    ],
    "a": "a",
    "expl": "So do I — «я тоже»."
   }
  ]
 }
});
