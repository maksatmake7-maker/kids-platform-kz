RusLesson.run({
 "key": "bilim_eng3_m3-plural_v1",
 "film": "eng3-m3-plural",
 "skills": {
  "know": "Знание правила",
  "calc": "Применение правила"
 },
 "tips": {
  "know": "шаг 1 «Разбор» и видео",
  "calc": "шаги «Впиши» и «Сортировка»"
 },
 "intro": {
  "title": "One and many: один и много (-s)",
  "goal": "говорить про один предмет и про много предметов: brother — brothers",
  "html": "<div class=\"rule\"><b>Запомни:</b><ul><li>Один предмет — singular (a cat). Много — plural (cats)</li><li>Чтобы получить много, чаще добавляем -s: brother → brothers, sister → sisters</li><li>cat → cats, pencil → pencils, sock → socks, book → books</li><li>How many sisters have you got? — «Сколько у тебя сестёр?»</li></ul></div>"
 },
 "sort": {
  "title": "Один или много?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Один (singular)",
    "why": "Один (singular)"
   },
   {
    "id": 2,
    "label": "Много (plural)",
    "why": "Много (plural)"
   }
  ],
  "items": [
   [
    "a cat",
    1
   ],
   [
    "a pencil",
    1
   ],
   [
    "a sister",
    1
   ],
   [
    "one book",
    1
   ],
   [
    "three cats",
    2
   ],
   [
    "two pencils",
    2
   ],
   [
    "two sisters",
    2
   ],
   [
    "five books",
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
    "Впиши слово во множественном числе: one brother, two ____",
    [
     "brothers"
    ],
    "Добавляем s: brothers."
   ],
   [
    "Впиши во множественном числе: one cat, three ____",
    [
     "cats"
    ],
    "Cat → cats."
   ],
   [
    "Впиши во множественном числе: one book, five ____",
    [
     "books"
    ],
    "Book → books."
   ],
   [
    "Что значит How many? (по-русски)",
    [
     "сколько"
    ],
    "How many? — «Сколько?»"
   ],
   [
    "Что значит two sisters? (по-русски)",
    [
     "две сестры"
    ],
    "Two sisters — «две сестры»."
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
     "Cat → cats",
     1
    ],
    [
     "Pencil → pencil",
     0,
     "Много карандашей — pencils"
    ],
    [
     "Book → books",
     1
    ]
   ],
   [
    [
     "How many? значит «сколько?»",
     1
    ],
    [
     "Two brother — правильно",
     0,
     "После two говорим brothers"
    ],
    [
     "I've got one sister — «У меня одна сестра»",
     1
    ]
   ]
  ]
 },
 "write": {
  "task": "Напиши по-английски, сколько у тебя братьев и сестёр. Если их нет, напиши, что их нет. Можно добавить перевод.",
  "ph": "Запиши решение и ответ",
  "sample": "I've got one sister. I haven't got any brothers. — У меня одна сестра. У меня нет братьев.",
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
    "q": "Как будет «две сестры»?",
    "opts": [
     [
      "a",
      "two sisters"
     ],
     [
      "b",
      "two sister"
     ],
     [
      "c",
      "twos sister"
     ]
    ],
    "a": "a",
    "expl": "Две сестры — two sisters."
   },
   {
    "q": "Как будет «три кошки»?",
    "opts": [
     [
      "a",
      "three cats"
     ],
     [
      "b",
      "three cat"
     ],
     [
      "c",
      "cats three"
     ]
    ],
    "a": "a",
    "expl": "Three cats."
   },
   {
    "q": "Что значит How many sisters?",
    "opts": [
     [
      "a",
      "Сколько сестёр?"
     ],
     [
      "b",
      "Где сёстры?"
     ],
     [
      "c",
      "Кто сестра?"
     ]
    ],
    "a": "a",
    "expl": "How many — «сколько»."
   },
   {
    "q": "Что нужно добавить, чтобы получить много?",
    "opts": [
     [
      "a",
      "-s"
     ],
     [
      "b",
      "-a"
     ],
     [
      "c",
      "-the"
     ]
    ],
    "a": "a",
    "expl": "Чаще всего добавляем -s."
   },
   {
    "q": "Какое слово во множественном числе?",
    "opts": [
     [
      "a",
      "books"
     ],
     [
      "b",
      "book"
     ],
     [
      "c",
      "a book"
     ]
    ],
    "a": "a",
    "expl": "Books — много."
   }
  ]
 }
});
