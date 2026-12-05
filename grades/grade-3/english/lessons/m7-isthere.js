RusLesson.run({
 "key": "bilim_eng3_m7-isthere_v1",
 "film": "eng3-m7-isthere",
 "skills": {
  "know": "Знание правила",
  "calc": "Применение правила"
 },
 "tips": {
  "know": "шаг 1 «Разбор» и видео",
  "calc": "шаги «Впиши» и «Сортировка»"
 },
 "intro": {
  "title": "Is there…? Are there any…? Вопросы о доме",
  "goal": "спрашивать, что есть вокруг: Is there a park? Are there any dogs? How many…?",
  "html": "<div class=\"rule\"><b>Запомни:</b><ul><li>Is there a park? — «Есть парк?». Yes, there is. / No, there isn't.</li><li>Are there any dogs? — «Есть собаки?». Yes, there are. / No, there aren't.</li><li>How many ducks are there? — «Сколько там уток?»</li><li>Много: shelf — shelves, box — boxes. После some и any слово стоит во множественном числе</li></ul></div>"
 },
 "sort": {
  "title": "Один или много?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Is there… / There is… (один)",
    "why": "Is there… / There is… (один)"
   },
   {
    "id": 2,
    "label": "Are there… / There are… (много)",
    "why": "Are there… / There are… (много)"
   }
  ],
  "items": [
   [
    "Is there a park?",
    1
   ],
   [
    "There is a bed.",
    1
   ],
   [
    "Is there a computer?",
    1
   ],
   [
    "No, there isn't.",
    1
   ],
   [
    "Are there any dogs?",
    2
   ],
   [
    "There are two shelves.",
    2
   ],
   [
    "How many ducks are there?",
    2
   ],
   [
    "No, there aren't.",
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
    "Впиши is или are: ____ there a park?",
    [
     "Is"
    ],
    "Park — один, значит Is there."
   ],
   [
    "Впиши is или are: ____ there any dogs?",
    [
     "Are"
    ],
    "Dogs — много, значит Are there."
   ],
   [
    "Ответь: Is there a bed? Да. (Yes, there ...)",
    [
     "is",
     "Yes, there is"
    ],
    "Yes, there is."
   ],
   [
    "Впиши множественное число: one shelf, two ____",
    [
     "shelves"
    ],
    "Shelf → shelves."
   ],
   [
    "Что значит How many? (по-русски)",
    [
     "сколько"
    ],
    "How many? — «Сколько?»"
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
     "Is there a park? — Yes, there is.",
     1
    ],
    [
     "Are there any dogs? — Yes, there is.",
     0,
     "На Are there…? отвечаем Yes, there are"
    ],
    [
     "How many? значит «сколько?»",
     1
    ]
   ],
   [
    [
     "Box → boxes",
     1
    ],
    [
     "Shelf → shelfs",
     0,
     "Правильно shelves"
    ],
    [
     "There are two shelves — «Есть две полки»",
     1
    ]
   ]
  ]
 },
 "write": {
  "task": "Напиши по-английски два вопроса о комнате друга (Is there…? Are there any…?) и ответы. Можно добавить перевод.",
  "ph": "Запиши решение и ответ",
  "sample": "Is there a TV in your room? No, there isn't. Are there any shelves? Yes, there are. — В твоей комнате есть телевизор? Нет. Есть полки? Да.",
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
    "q": "Как спросить «Есть ли парк?»",
    "opts": [
     [
      "a",
      "Is there a park?"
     ],
     [
      "b",
      "Are there a park?"
     ],
     [
      "c",
      "There is park?"
     ]
    ],
    "a": "a",
    "expl": "Park — Is there."
   },
   {
    "q": "Как ответить «Да, есть» (на Is there a bed?)",
    "opts": [
     [
      "a",
      "Yes, there is."
     ],
     [
      "b",
      "Yes, there are."
     ],
     [
      "c",
      "Yes, it is."
     ]
    ],
    "a": "a",
    "expl": "Yes, there is."
   },
   {
    "q": "Как спросить «Сколько уток?»",
    "opts": [
     [
      "a",
      "How many ducks are there?"
     ],
     [
      "b",
      "How much ducks is?"
     ],
     [
      "c",
      "What ducks are?"
     ]
    ],
    "a": "a",
    "expl": "How many ducks are there?"
   },
   {
    "q": "Как будет «две полки»?",
    "opts": [
     [
      "a",
      "two shelves"
     ],
     [
      "b",
      "two shelfs"
     ],
     [
      "c",
      "two shelf"
     ]
    ],
    "a": "a",
    "expl": "Two shelves."
   },
   {
    "q": "Какой ответ: Are there any bikes? Нет.",
    "opts": [
     [
      "a",
      "No, there aren't."
     ],
     [
      "b",
      "No, there isn't."
     ],
     [
      "c",
      "No, there don't."
     ]
    ],
    "a": "a",
    "expl": "No, there aren't."
   }
  ]
 }
});
