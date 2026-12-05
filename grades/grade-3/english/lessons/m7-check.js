RusLesson.run({
 "key": "bilim_eng3_m7-check_v1",
 "film": "eng3-m7-check",
 "skills": {
  "know": "Знание правила",
  "calc": "Применение правила"
 },
 "tips": {
  "know": "шаг 1 «Разбор» и видео",
  "calc": "шаги «Впиши» и «Сортировка»"
 },
 "intro": {
  "title": "Buildings: повторение и проверка",
  "goal": "повторить модуль «Здания»: комнаты, вещи, где находится, город, числа",
  "html": "<div class=\"rule\"><b>Запомни:</b><ul><li>Комнаты: bedroom, kitchen, living room, garden</li><li>Вещи: bed, desk, shelf — shelves, lamp, rug</li><li>next to, between, behind; Is there…? Are there…?</li><li>Город: museum, cinema, zoo; числа 20–100</li></ul></div>"
 },
 "sort": {
  "title": "Куда относится?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Дом",
    "why": "Дом"
   },
   {
    "id": 2,
    "label": "Где находится",
    "why": "Где находится"
   },
   {
    "id": 3,
    "label": "Город",
    "why": "Город"
   }
  ],
  "items": [
   [
    "kitchen",
    1
   ],
   [
    "wardrobe",
    1
   ],
   [
    "next to",
    2
   ],
   [
    "between",
    2
   ],
   [
    "behind",
    2
   ],
   [
    "museum",
    3
   ],
   [
    "zoo",
    3
   ],
   [
    "stadium",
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
    "Что значит living room? (по-русски)",
    [
     "гостиная"
    ],
    "Living room — «гостиная»."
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
    "Впиши is или are: ____ there a park?",
    [
     "Is"
    ],
    "Park — один, значит Is there."
   ],
   [
    "Какая цифра у слова fifty? (цифрами)",
    [
     "50"
    ],
    "Fifty — 50."
   ],
   [
    "Впиши множественное число: one shelf, two ____",
    [
     "shelves"
    ],
    "Shelf → shelves."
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
     "Bedroom значит «спальня»",
     1
    ],
    [
     "Between значит «рядом с»",
     0,
     "Between — «между», а «рядом с» — next to"
    ],
    [
     "Cinema значит «кинотеатр»",
     1
    ]
   ],
   [
    [
     "Are there any dogs? — Yes, there are.",
     1
    ],
    [
     "Seventy — это 70",
     1
    ],
    [
     "Is there a bed? — Yes, there are.",
     0,
     "На Is there…? отвечаем Yes, there is"
    ]
   ]
  ]
 },
 "write": {
  "task": "Расскажи по-английски о своём доме или городе в трёх фразах: какие комнаты или здания есть, где что находится, сколько. Можно добавить перевод.",
  "ph": "Запиши решение и ответ",
  "sample": "There's a kitchen and a bedroom. The lamp is next to the bed. There are twenty shops in my town. — Есть кухня и спальня. Лампа рядом с кроватью. В моём городе двадцать магазинов.",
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
    "q": "Как сказать «Лампа за диваном»?",
    "opts": [
     [
      "a",
      "The lamp is behind the sofa."
     ],
     [
      "b",
      "The lamp is between sofa."
     ],
     [
      "c",
      "The lamp is under sofa behind."
     ]
    ],
    "a": "a",
    "expl": "Behind — «за»."
   },
   {
    "q": "Что значит Are there any dogs?",
    "opts": [
     [
      "a",
      "Есть ли собаки?"
     ],
     [
      "b",
      "Есть ли собака?"
     ],
     [
      "c",
      "Сколько собак?"
     ]
    ],
    "a": "a",
    "expl": "Are there any…? — «Есть ли…?»"
   },
   {
    "q": "Как по-английски «зоопарк»?",
    "opts": [
     [
      "a",
      "zoo"
     ],
     [
      "b",
      "museum"
     ],
     [
      "c",
      "shop"
     ]
    ],
    "a": "a",
    "expl": "Зоопарк — zoo."
   },
   {
    "q": "Как по-английски 90?",
    "opts": [
     [
      "a",
      "ninety"
     ],
     [
      "b",
      "nineteen"
     ],
     [
      "c",
      "nine"
     ]
    ],
    "a": "a",
    "expl": "90 — ninety."
   },
   {
    "q": "Что значит There's a bed in my room?",
    "opts": [
     [
      "a",
      "В моей комнате есть кровать."
     ],
     [
      "b",
      "У меня есть комната."
     ],
     [
      "c",
      "Кровать лежит под комнатой."
     ]
    ],
    "a": "a",
    "expl": "There's a bed — «Есть кровать»."
   }
  ]
 }
});
