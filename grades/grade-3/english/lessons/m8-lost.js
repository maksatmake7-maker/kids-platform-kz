RusLesson.run({
 "key": "bilim_eng3_m8-lost_v1",
 "film": "eng3-m8-lost",
 "skills": {
  "know": "Знание правила",
  "calc": "Применение правила"
 },
 "tips": {
  "know": "шаг 1 «Разбор» и видео",
  "calc": "шаги «Впиши» и «Сортировка»"
 },
 "intro": {
  "title": "Where's my…? Где мои вещи",
  "goal": "искать вещи: Where's my hat? Where are my sunglasses? They're on my head!",
  "html": "<div class=\"rule\"><b>Запомни:</b><ul><li>Where's my hat? — «Где моя шапка?». It's on my head. — «На моей голове»</li><li>Where are my sunglasses? — «Где мои очки?». They're on my head.</li><li>It isn't in the box. — «Её нет в коробке». They aren't in my bag. — «Их нет в сумке»</li><li>Один предмет: It's / It isn't. Много: They're / They aren't</li></ul></div>"
 },
 "sort": {
  "title": "Одна вещь или несколько?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Одна (It's / Where's)",
    "why": "Одна (It's / Where's)"
   },
   {
    "id": 2,
    "label": "Несколько (They're / Where are)",
    "why": "Несколько (They're / Where are)"
   }
  ],
  "items": [
   [
    "Where's my hat?",
    1
   ],
   [
    "It's on my head.",
    1
   ],
   [
    "It isn't in the box.",
    1
   ],
   [
    "Where's my map?",
    1
   ],
   [
    "Where are my sunglasses?",
    2
   ],
   [
    "They're on my head.",
    2
   ],
   [
    "They aren't in my bag.",
    2
   ],
   [
    "Where are my shells?",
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
    "Впиши is или are: Where ____ my hat?",
    [
     "is",
     "'s"
    ],
    "Hat — одна вещь, значит Where is (Where's)."
   ],
   [
    "Впиши is или are: Where ____ my sunglasses?",
    [
     "are"
    ],
    "Sunglasses — много, значит Where are."
   ],
   [
    "Что значит It's on my head? (по-русски)",
    [
     "она на моей голове",
     "оно на моей голове",
     "он на моей голове",
     "на моей голове"
    ],
    "It's on my head — «Она на моей голове»."
   ],
   [
    "Что значит They aren't in my bag? (по-русски)",
    [
     "их нет в моей сумке",
     "их нет в сумке"
    ],
    "They aren't — «их нет»."
   ],
   [
    "Что значит sunglasses? (по-русски)",
    [
     "солнечные очки",
     "очки"
    ],
    "Sunglasses — «солнечные очки»."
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
     "Where's my hat? — «Где моя шапка?»",
     1
    ],
    [
     "Where's my sunglasses? — правильно",
     0,
     "Очки — много: Where are my sunglasses?"
    ],
    [
     "It isn't in the box — «Её нет в коробке»",
     1
    ]
   ],
   [
    [
     "They're on my head — «Они на моей голове»",
     1
    ],
    [
     "They aren't in my bag — «Их нет в сумке»",
     1
    ],
    [
     "It aren't in the box.",
     0,
     "С it говорим isn't: It isn't in the box"
    ]
   ]
  ]
 },
 "write": {
  "task": "Напиши по-английски вопрос, где твоя вещь (одна или несколько), и ответ. Можно добавить перевод.",
  "ph": "Запиши решение и ответ",
  "sample": "Where are my sunglasses? They're on my head! — Где мои очки? Они на моей голове!",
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
    "q": "Как спросить «Где моя шапка?»",
    "opts": [
     [
      "a",
      "Where's my hat?"
     ],
     [
      "b",
      "Where are my hat?"
     ],
     [
      "c",
      "What's my hat?"
     ]
    ],
    "a": "a",
    "expl": "Hat — одна вещь: Where's."
   },
   {
    "q": "Как спросить «Где мои очки?»",
    "opts": [
     [
      "a",
      "Where are my sunglasses?"
     ],
     [
      "b",
      "Where's my sunglasses?"
     ],
     [
      "c",
      "Where sunglasses?"
     ]
    ],
    "a": "a",
    "expl": "Очки — много: Where are."
   },
   {
    "q": "Как сказать «Их нет в коробке»?",
    "opts": [
     [
      "a",
      "They aren't in the box."
     ],
     [
      "b",
      "They isn't in the box."
     ],
     [
      "c",
      "It aren't box."
     ]
    ],
    "a": "a",
    "expl": "С they — aren't."
   },
   {
    "q": "Что значит on my head?",
    "opts": [
     [
      "a",
      "на моей голове"
     ],
     [
      "b",
      "в моей голове"
     ],
     [
      "c",
      "под моей головой"
     ]
    ],
    "a": "a",
    "expl": "On — «на»."
   },
   {
    "q": "Как сказать «Она на столе»?",
    "opts": [
     [
      "a",
      "It's on the desk."
     ],
     [
      "b",
      "They're on the desk."
     ],
     [
      "c",
      "It on desk."
     ]
    ],
    "a": "a",
    "expl": "Одна вещь — It's."
   }
  ]
 }
});
