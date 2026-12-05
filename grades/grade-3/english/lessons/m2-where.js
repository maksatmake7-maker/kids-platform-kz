RusLesson.run({
 "key": "bilim_eng3_m2-where_v1",
 "film": "eng3-m2-where",
 "skills": {
  "know": "Знание правила",
  "calc": "Применение правила"
 },
 "tips": {
  "know": "шаг 1 «Разбор» и видео",
  "calc": "шаги «Впиши» и «Сортировка»"
 },
 "intro": {
  "title": "Where is it? In, on, under",
  "goal": "говорить, где находится предмет: in (в), on (на), under (под)",
  "html": "<div class=\"rule\"><b>Запомни:</b><ul><li>in — «в, внутри». The pen is in the bag. — «Ручка в сумке»</li><li>on — «на». The book is on the desk. — «Книга на парте»</li><li>under — «под». The ball is under the chair. — «Мяч под стулом»</li><li>Where is it? — «Где это?». It's in the bag. — «Это в сумке»</li></ul></div>"
 },
 "sort": {
  "title": "Где предмет?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "In (в)",
    "why": "In (в)"
   },
   {
    "id": 2,
    "label": "On (на)",
    "why": "On (на)"
   },
   {
    "id": 3,
    "label": "Under (под)",
    "why": "Under (под)"
   }
  ],
  "items": [
   [
    "The pen is in the bag.",
    1
   ],
   [
    "The apple is in the box.",
    1
   ],
   [
    "The book is on the desk.",
    2
   ],
   [
    "The laptop is on the table.",
    2
   ],
   [
    "The pencil case is on the sofa.",
    2
   ],
   [
    "The ball is under the chair.",
    3
   ],
   [
    "The bag is under the desk.",
    3
   ],
   [
    "The cat is under the bed.",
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
    "Что значит in? (по-русски)",
    [
     "в",
     "внутри"
    ],
    "In — «в, внутри»."
   ],
   [
    "Что значит on? (по-русски)",
    [
     "на"
    ],
    "On — «на»."
   ],
   [
    "Что значит under? (по-русски)",
    [
     "под"
    ],
    "Under — «под»."
   ],
   [
    "Впиши слово: The book is ____ the desk. (на)",
    [
     "on"
    ],
    "На — on."
   ],
   [
    "Впиши слово: The ball is ____ the chair. (под)",
    [
     "under"
    ],
    "Под — under."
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
     "In значит «в»",
     1
    ],
    [
     "On значит «под»",
     0,
     "On — «на», а «под» — under"
    ],
    [
     "Under значит «под»",
     1
    ]
   ],
   [
    [
     "Where is it? — «Где это?»",
     1
    ],
    [
     "The pen is in the bag — «Ручка в сумке»",
     1
    ],
    [
     "The book is under the desk — «Книга на парте»",
     0,
     "Under — «под»; «на парте» — on the desk"
    ]
   ]
  ]
 },
 "write": {
  "task": "Напиши по-английски, где лежат две вещи в твоей комнате или в классе (in, on или under). Можно добавить перевод.",
  "ph": "Запиши решение и ответ",
  "sample": "The book is on the desk. The bag is under the chair. — Книга на парте. Сумка под стулом.",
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
    "q": "Как сказать «в сумке»?",
    "opts": [
     [
      "a",
      "in the bag"
     ],
     [
      "b",
      "on the bag"
     ],
     [
      "c",
      "under the bag"
     ]
    ],
    "a": "a",
    "expl": "В — in."
   },
   {
    "q": "Как сказать «на парте»?",
    "opts": [
     [
      "a",
      "on the desk"
     ],
     [
      "b",
      "in the desk"
     ],
     [
      "c",
      "under the desk"
     ]
    ],
    "a": "a",
    "expl": "На — on."
   },
   {
    "q": "Что значит under the bed?",
    "opts": [
     [
      "a",
      "под кроватью"
     ],
     [
      "b",
      "на кровати"
     ],
     [
      "c",
      "в кровати"
     ]
    ],
    "a": "a",
    "expl": "Under — «под»."
   },
   {
    "q": "Как спросить «Где это?»",
    "opts": [
     [
      "a",
      "Where is it?"
     ],
     [
      "b",
      "What's this?"
     ],
     [
      "c",
      "Who is it?"
     ]
    ],
    "a": "a",
    "expl": "Where is it?"
   },
   {
    "q": "Где лежит мяч: The ball is on the chair?",
    "opts": [
     [
      "a",
      "на стуле"
     ],
     [
      "b",
      "под стулом"
     ],
     [
      "c",
      "в стуле"
     ]
    ],
    "a": "a",
    "expl": "On the chair — «на стуле»."
   }
  ]
 }
});
