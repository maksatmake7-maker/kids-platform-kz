RusLesson.run({
 "key": "bilim_eng3_m7-next_v1",
 "film": "eng3-m7-next",
 "skills": {
  "know": "Знание правила",
  "calc": "Применение правила"
 },
 "tips": {
  "know": "шаг 1 «Разбор» и видео",
  "calc": "шаги «Впиши» и «Сортировка»"
 },
 "intro": {
  "title": "Where is it? Next to, between, behind",
  "goal": "говорить, где предмет, точнее: next to (рядом), between (между), behind (за), in, on, under",
  "html": "<div class=\"rule\"><b>Запомни:</b><ul><li>next to — «рядом с», between — «между», behind — «за, позади»</li><li>in — «в», on — «на», under — «под»</li><li>Where's Zippy? — «Где Зиппи?». In the living room, next to the sofa. — «В гостиной, рядом с диваном»</li><li>The lamp is behind the sofa. — «Лампа за диваном»</li></ul></div>"
 },
 "sort": {
  "title": "Где предмет?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "In / on / under",
    "why": "In / on / under"
   },
   {
    "id": 2,
    "label": "Next to",
    "why": "Next to"
   },
   {
    "id": 3,
    "label": "Between / behind",
    "why": "Between / behind"
   }
  ],
  "items": [
   [
    "in the bag",
    1
   ],
   [
    "on the bed",
    1
   ],
   [
    "under the table",
    1
   ],
   [
    "next to the sofa",
    2
   ],
   [
    "next to the lamp",
    2
   ],
   [
    "between the bed and the desk",
    3
   ],
   [
    "behind the sofa",
    3
   ],
   [
    "between two chairs",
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
    "Что значит next to? (по-русски)",
    [
     "рядом с",
     "около"
    ],
    "Next to — «рядом с»."
   ],
   [
    "Что значит between? (по-русски)",
    [
     "между"
    ],
    "Between — «между»."
   ],
   [
    "Что значит behind? (по-русски)",
    [
     "за",
     "позади",
     "сзади"
    ],
    "Behind — «за, позади»."
   ],
   [
    "Впиши слово: The lamp is ____ the sofa. (за)",
    [
     "behind"
    ],
    "За — behind."
   ],
   [
    "Впиши слово: The cat is ____ the bed and the desk. (между)",
    [
     "between"
    ],
    "Между — between."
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
     "Next to значит «рядом с»",
     1
    ],
    [
     "Under значит «за»",
     0,
     "Under — «под», а «за» — behind"
    ],
    [
     "Between значит «между»",
     1
    ]
   ],
   [
    [
     "The lamp is behind the sofa — «Лампа за диваном»",
     1
    ],
    [
     "The cat is between the bed — правильно",
     0,
     "Между нужны два предмета: between the bed and the desk"
    ],
    [
     "Where's Zippy? — «Где Зиппи?»",
     1
    ]
   ]
  ]
 },
 "write": {
  "task": "Напиши по-английски две фразы о том, где лежат две вещи в твоей комнате (next to, between или behind). Можно добавить перевод.",
  "ph": "Запиши решение и ответ",
  "sample": "The lamp is next to the bed. The bag is behind the chair. — Лампа рядом с кроватью. Сумка за стулом.",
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
    "q": "Как сказать «за диваном»?",
    "opts": [
     [
      "a",
      "behind the sofa"
     ],
     [
      "b",
      "next the sofa"
     ],
     [
      "c",
      "under between sofa"
     ]
    ],
    "a": "a",
    "expl": "За — behind."
   },
   {
    "q": "Что значит The lamp is next to the bed?",
    "opts": [
     [
      "a",
      "Лампа рядом с кроватью."
     ],
     [
      "b",
      "Лампа под кроватью."
     ],
     [
      "c",
      "Лампа в кровати."
     ]
    ],
    "a": "a",
    "expl": "Next to — «рядом с»."
   },
   {
    "q": "Какое слово значит «между»?",
    "opts": [
     [
      "a",
      "between"
     ],
     [
      "b",
      "behind"
     ],
     [
      "c",
      "under"
     ]
    ],
    "a": "a",
    "expl": "Between — «между»."
   },
   {
    "q": "Как спросить «Где Зиппи?»",
    "opts": [
     [
      "a",
      "Where's Zippy?"
     ],
     [
      "b",
      "What's Zippy?"
     ],
     [
      "c",
      "Who is Zippy?"
     ]
    ],
    "a": "a",
    "expl": "Where's Zippy?"
   },
   {
    "q": "Какое слово значит «на»?",
    "opts": [
     [
      "a",
      "on"
     ],
     [
      "b",
      "in"
     ],
     [
      "c",
      "at"
     ]
    ],
    "a": "a",
    "expl": "On — «на»."
   }
  ]
 }
});
