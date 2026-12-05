RusLesson.run({
 "key": "bilim_eng3_m4-like_v1",
 "film": "eng3-m4-like",
 "skills": {
  "know": "Знание правила",
  "calc": "Применение правила"
 },
 "tips": {
  "know": "шаг 1 «Разбор» и видео",
  "calc": "шаги «Впиши» и «Сортировка»"
 },
 "intro": {
  "title": "I like… I don't like… Что тебе нравится",
  "goal": "говорить, что тебе нравится и не нравится: I like summer. I don't like cold weather",
  "html": "<div class=\"rule\"><b>Запомни:</b><ul><li>I like summer. — «Мне нравится лето»</li><li>I don't like winter. — «Мне не нравится зима». don't = do not</li><li>Do you like rain? — «Тебе нравится дождь?». Yes, I do. / No, I don't.</li><li>I like summer too. — «Мне тоже нравится лето»</li></ul></div>"
 },
 "sort": {
  "title": "Нравится или нет?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "I like…",
    "why": "I like…"
   },
   {
    "id": 2,
    "label": "I don't like…",
    "why": "I don't like…"
   }
  ],
  "items": [
   [
    "I like summer.",
    1
   ],
   [
    "I like sunny days.",
    1
   ],
   [
    "I like swimming.",
    1
   ],
   [
    "I like snow.",
    1
   ],
   [
    "I don't like cold weather.",
    2
   ],
   [
    "I don't like rain.",
    2
   ],
   [
    "I don't like windy days.",
    2
   ],
   [
    "I don't like winter.",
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
    "Что значит I like summer? (по-русски)",
    [
     "мне нравится лето",
     "я люблю лето"
    ],
    "I like — «мне нравится»."
   ],
   [
    "Что значит I don't like winter? (по-русски)",
    [
     "мне не нравится зима",
     "я не люблю зиму"
    ],
    "I don't like — «мне не нравится»."
   ],
   [
    "Что значит too? (по-русски)",
    [
     "тоже"
    ],
    "Too — «тоже»."
   ],
   [
    "Ответь: Do you like rain? Да. (Yes, I ...)",
    [
     "do",
     "Yes, I do"
    ],
    "Yes, I do."
   ],
   [
    "Ответь: Do you like snow? Нет. (No, I ...)",
    [
     "don't",
     "do not",
     "No, I don't"
    ],
    "No, I don't."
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
     "I like значит «мне нравится»",
     1
    ],
    [
     "I don't like значит «мне нравится»",
     0,
     "I don't like — «мне не нравится»"
    ],
    [
     "Too значит «тоже»",
     1
    ]
   ],
   [
    [
     "Do you like rain? — Yes, I do.",
     1
    ],
    [
     "I like summer too — «Мне тоже нравится лето»",
     1
    ],
    [
     "Do you like snow? — Yes, I does.",
     0,
     "С I говорим do: Yes, I do"
    ]
   ]
  ]
 },
 "write": {
  "task": "Напиши по-английски, какое время года тебе нравится и какая погода не нравится. Можно добавить перевод.",
  "ph": "Запиши решение и ответ",
  "sample": "I like summer. I don't like cold weather. — Мне нравится лето. Мне не нравится холодная погода.",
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
    "q": "Как сказать «Мне нравится осень»?",
    "opts": [
     [
      "a",
      "I like autumn."
     ],
     [
      "b",
      "I don't like autumn."
     ],
     [
      "c",
      "I autumn like."
     ]
    ],
    "a": "a",
    "expl": "I like autumn."
   },
   {
    "q": "Как сказать «Мне не нравится дождь»?",
    "opts": [
     [
      "a",
      "I don't like rain."
     ],
     [
      "b",
      "I like rain."
     ],
     [
      "c",
      "I not rain."
     ]
    ],
    "a": "a",
    "expl": "I don't like rain."
   },
   {
    "q": "Как спросить «Тебе нравится зима?»",
    "opts": [
     [
      "a",
      "Do you like winter?"
     ],
     [
      "b",
      "Are you like winter?"
     ],
     [
      "c",
      "You like winter is?"
     ]
    ],
    "a": "a",
    "expl": "Do you like winter?"
   },
   {
    "q": "Что значит too?",
    "opts": [
     [
      "a",
      "тоже"
     ],
     [
      "b",
      "очень"
     ],
     [
      "c",
      "потом"
     ]
    ],
    "a": "a",
    "expl": "Too — «тоже»."
   },
   {
    "q": "Как ответить «Да, нравится»?",
    "opts": [
     [
      "a",
      "Yes, I do."
     ],
     [
      "b",
      "Yes, I am."
     ],
     [
      "c",
      "Yes, I have."
     ]
    ],
    "a": "a",
    "expl": "Yes, I do."
   }
  ]
 }
});
