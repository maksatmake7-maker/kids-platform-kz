RusLesson.run({
 "key": "bilim_eng3_m8-shop_v1",
 "film": "eng3-m8-shop",
 "skills": {
  "know": "Знание правила",
  "calc": "Применение правила"
 },
 "tips": {
  "know": "шаг 1 «Разбор» и видео",
  "calc": "шаги «Впиши» и «Сортировка»"
 },
 "intro": {
  "title": "How much is it? Сколько стоит",
  "goal": "спрашивать цену и отвечать: How much is the mug? It's £5. How much are the sunglasses? They're £50",
  "html": "<div class=\"rule\"><b>Запомни:</b><ul><li>postcard — открытка, mug — кружка, sunglasses — солнечные очки, map — карта, hat — шляпа</li><li>pound (£) — фунт, dollar ($) — доллар, tenge (₸) — тенге</li><li>How much is the mug? — «Сколько стоит кружка?». It's £5. — «Пять фунтов»</li><li>How much are the sunglasses? — «Сколько стоят очки?». They're £50.</li></ul></div>"
 },
 "sort": {
  "title": "Что это?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Товар",
    "why": "Товар"
   },
   {
    "id": 2,
    "label": "Деньги",
    "why": "Деньги"
   }
  ],
  "items": [
   [
    "postcard",
    1
   ],
   [
    "mug",
    1
   ],
   [
    "map",
    1
   ],
   [
    "sunglasses",
    1
   ],
   [
    "pound",
    2
   ],
   [
    "dollar",
    2
   ],
   [
    "tenge",
    2
   ],
   [
    "£5",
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
    "Что значит How much is the mug? (по-русски)",
    [
     "сколько стоит кружка"
    ],
    "How much is the mug? — «Сколько стоит кружка?»"
   ],
   [
    "Что значит postcard? (по-русски)",
    [
     "открытка"
    ],
    "Postcard — «открытка»."
   ],
   [
    "Что значит pound? (по-русски)",
    [
     "фунт"
    ],
    "Pound — «фунт»."
   ],
   [
    "Впиши is или are: How much ____ the hat?",
    [
     "is"
    ],
    "Hat — одна вещь, значит is."
   ],
   [
    "Впиши is или are: How much ____ the postcards?",
    [
     "are"
    ],
    "Postcards — много, значит are."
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
     "Mug значит «кружка»",
     1
    ],
    [
     "Map значит «открытка»",
     0,
     "Map — «карта», а «открытка» — postcard"
    ],
    [
     "Pound значит «фунт»",
     1
    ]
   ],
   [
    [
     "How much is the hat? — It's £20.",
     1
    ],
    [
     "How much are the sunglasses? — They're £50.",
     1
    ],
    [
     "How much is the postcards?",
     0,
     "Открыток много: How much are the postcards?"
    ]
   ]
  ]
 },
 "write": {
  "task": "Напиши по-английски диалог в магазине: спроси цену одной вещи и нескольких. Можно добавить перевод.",
  "ph": "Запиши решение и ответ",
  "sample": "How much is the hat? It's twenty pounds. How much are the postcards? They're two pounds. — Сколько стоит шляпа? Двадцать фунтов. Сколько стоят открытки? Два фунта.",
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
    "q": "Как спросить «Сколько стоит кружка?»",
    "opts": [
     [
      "a",
      "How much is the mug?"
     ],
     [
      "b",
      "How many is the mug?"
     ],
     [
      "c",
      "How is mug?"
     ]
    ],
    "a": "a",
    "expl": "How much is the mug?"
   },
   {
    "q": "Как спросить «Сколько стоят очки?»",
    "opts": [
     [
      "a",
      "How much are the sunglasses?"
     ],
     [
      "b",
      "How much is the sunglasses?"
     ],
     [
      "c",
      "How many sunglasses?"
     ]
    ],
    "a": "a",
    "expl": "Очки — много: How much are."
   },
   {
    "q": "Что значит dollar?",
    "opts": [
     [
      "a",
      "доллар"
     ],
     [
      "b",
      "фунт"
     ],
     [
      "c",
      "тенге"
     ]
    ],
    "a": "a",
    "expl": "Dollar — «доллар»."
   },
   {
    "q": "Как по-английски «открытка»?",
    "opts": [
     [
      "a",
      "postcard"
     ],
     [
      "b",
      "mug"
     ],
     [
      "c",
      "map"
     ]
    ],
    "a": "a",
    "expl": "Открытка — postcard."
   },
   {
    "q": "Как ответить «Это пять фунтов»?",
    "opts": [
     [
      "a",
      "It's £5."
     ],
     [
      "b",
      "They're £5."
     ],
     [
      "c",
      "It's 5 much."
     ]
    ],
    "a": "a",
    "expl": "It's £5."
   }
  ]
 }
});
