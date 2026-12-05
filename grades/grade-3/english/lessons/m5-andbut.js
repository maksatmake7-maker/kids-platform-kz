RusLesson.run({
 "key": "bilim_eng3_m5-andbut_v1",
 "film": "eng3-m5-andbut",
 "skills": {
  "know": "Знание правила",
  "calc": "Применение правила"
 },
 "tips": {
  "know": "шаг 1 «Разбор» и видео",
  "calc": "шаги «Впиши» и «Сортировка»"
 },
 "intro": {
  "title": "And, but, so do I: и, но, я тоже",
  "goal": "соединять мысли словами and и but и отвечать «я тоже» и «я нет»: So do I. I don't",
  "html": "<div class=\"rule\"><b>Запомни:</b><ul><li>and — «и». I like swimming and skiing. — «Мне нравится плавание и лыжи»</li><li>but — «но». I like tennis, but I don't like volleyball. — «Мне нравится теннис, но не нравится волейбол»</li><li>So do I. — «Я тоже» (после I like swimming)</li><li>I don't. — «А мне нет» (после I like football, когда тебе не нравится)</li></ul></div>"
 },
 "sort": {
  "title": "Что говорим?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "And (и)",
    "why": "And (и)"
   },
   {
    "id": 2,
    "label": "But (но)",
    "why": "But (но)"
   },
   {
    "id": 3,
    "label": "So do I / I don't",
    "why": "So do I / I don't"
   }
  ],
  "items": [
   [
    "I like skiing and swimming.",
    1
   ],
   [
    "He plays tennis and basketball.",
    1
   ],
   [
    "I like tennis, but I don't like volleyball.",
    2
   ],
   [
    "She likes football, but she doesn't like tennis.",
    2
   ],
   [
    "So do I.",
    3
   ],
   [
    "I don't.",
    3
   ],
   [
    "I like swimming. — So do I.",
    3
   ],
   [
    "I like running. — I don't.",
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
    "Что значит and? (по-русски)",
    [
     "и"
    ],
    "And — «и»."
   ],
   [
    "Что значит but? (по-русски)",
    [
     "но",
     "а"
    ],
    "But — «но»."
   ],
   [
    "Что значит So do I? (по-русски)",
    [
     "я тоже"
    ],
    "So do I — «я тоже»."
   ],
   [
    "Впиши and или but: I like tennis, ____ I don't like football.",
    [
     "but"
    ],
    "Мысли разные, поэтому but."
   ],
   [
    "Впиши and или but: I like skiing ____ swimming.",
    [
     "and"
    ],
    "Мысли похожие, поэтому and."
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
     "And значит «и»",
     1
    ],
    [
     "But значит «тоже»",
     0,
     "But — «но», а «тоже» — too"
    ],
    [
     "So do I значит «я тоже»",
     1
    ]
   ],
   [
    [
     "I like tennis, but I don't like football — правильно",
     1
    ],
    [
     "I like swimming, and I don't like swimming",
     0,
     "Для разных мыслей нужно but: I like swimming, but I don't like skiing"
    ],
    [
     "I don't — «а мне нет»",
     1
    ]
   ]
  ]
 },
 "write": {
  "task": "Напиши по-английски две фразы: что тебе нравится (с and) и что тебе нравится, а что нет (с but). Можно добавить перевод.",
  "ph": "Запиши решение и ответ",
  "sample": "I like skiing and swimming. I like football, but I don't like tennis. — Мне нравятся лыжи и плавание. Мне нравится футбол, но не нравится теннис.",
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
    "q": "Какое слово значит «но»?",
    "opts": [
     [
      "a",
      "but"
     ],
     [
      "b",
      "and"
     ],
     [
      "c",
      "too"
     ]
    ],
    "a": "a",
    "expl": "But — «но»."
   },
   {
    "q": "Друг: I like swimming. Что ответить, если тебе тоже нравится?",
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
      "No, thanks."
     ]
    ],
    "a": "a",
    "expl": "So do I — «я тоже»."
   },
   {
    "q": "Друг: I like running. Что ответить, если тебе не нравится?",
    "opts": [
     [
      "a",
      "I don't."
     ],
     [
      "b",
      "So do I."
     ],
     [
      "c",
      "Yes, I do."
     ]
    ],
    "a": "a",
    "expl": "I don't."
   },
   {
    "q": "Какое предложение правильное?",
    "opts": [
     [
      "a",
      "I like skiing and swimming."
     ],
     [
      "b",
      "I like skiing but swimming."
     ],
     [
      "c",
      "I like skiing swimming."
     ]
    ],
    "a": "a",
    "expl": "And соединяет похожее."
   },
   {
    "q": "Что значит I like tennis, but I don't like volleyball?",
    "opts": [
     [
      "a",
      "Мне нравится теннис, но не нравится волейбол."
     ],
     [
      "b",
      "Мне нравится теннис и волейбол."
     ],
     [
      "c",
      "Мне не нравится теннис."
     ]
    ],
    "a": "a",
    "expl": "But — «но»."
   }
  ]
 }
});
