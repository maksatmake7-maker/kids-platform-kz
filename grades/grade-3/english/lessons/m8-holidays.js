RusLesson.run({
 "key": "bilim_eng3_m8-holidays_v1",
 "film": "eng3-m8-holidays",
 "skills": {
  "know": "Знание правила",
  "calc": "Применение правила"
 },
 "tips": {
  "know": "шаг 1 «Разбор» и видео",
  "calc": "шаги «Впиши» и «Сортировка»"
 },
 "intro": {
  "title": "Family holidays: каникулы с семьёй",
  "goal": "рассказывать, куда, с кем и когда ты ездишь на каникулы: I go to the mountains with my family",
  "html": "<div class=\"rule\"><b>Запомни:</b><ul><li>island — остров, village — деревня, mountains — горы, beach — пляж, sea — море</li><li>go hiking — ходить в поход, go fishing — ловить рыбу, go mountain climbing — заниматься скалолазанием</li><li>Where do you go on holidays? — «Куда ты ездишь на каникулах?». I go to the mountains.</li><li>Who do you go with? — «С кем ты ездишь?». With my family. When? — «Когда?». In summer.</li></ul></div>"
 },
 "sort": {
  "title": "Это что?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Место",
    "why": "Место"
   },
   {
    "id": 2,
    "label": "Занятие",
    "why": "Занятие"
   }
  ],
  "items": [
   [
    "island",
    1
   ],
   [
    "village",
    1
   ],
   [
    "mountains",
    1
   ],
   [
    "beach",
    1
   ],
   [
    "go hiking",
    2
   ],
   [
    "go fishing",
    2
   ],
   [
    "go swimming",
    2
   ],
   [
    "go mountain climbing",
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
    "Что значит island? (по-русски)",
    [
     "остров"
    ],
    "Island — «остров»."
   ],
   [
    "Что значит village? (по-русски)",
    [
     "деревня",
     "село"
    ],
    "Village — «деревня»."
   ],
   [
    "Что значит go fishing? (по-русски)",
    [
     "ловить рыбу",
     "ходить на рыбалку",
     "рыбалка"
    ],
    "Go fishing — «ловить рыбу»."
   ],
   [
    "Что значит Who do you go with? (по-русски)",
    [
     "с кем ты ездишь",
     "с кем ты ходишь",
     "с кем ты едешь"
    ],
    "Who do you go with? — «С кем ты ездишь?»"
   ],
   [
    "Впиши слово: I go to the ____. (горы)",
    [
     "mountains"
    ],
    "Горы — mountains."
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
     "Island значит «остров»",
     1
    ],
    [
     "Beach значит «деревня»",
     0,
     "Beach — «пляж», деревня — village"
    ],
    [
     "Go hiking значит «ходить в поход»",
     1
    ]
   ],
   [
    [
     "Where do you go on holidays? — «Куда ты ездишь на каникулах?»",
     1
    ],
    [
     "When do you go? — «Когда ты ездишь?»",
     1
    ],
    [
     "Who значит «когда»",
     0,
     "Who — «кто», а «когда» — when"
    ]
   ]
  ]
 },
 "write": {
  "task": "Напиши по-английски, куда и с кем ты ездишь на каникулах. Можно добавить перевод.",
  "ph": "Запиши решение и ответ",
  "sample": "I go to the mountains with my family. I go hiking in summer. — Я езжу в горы с семьёй. Летом я хожу в поход.",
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
    "q": "Как спросить «Куда ты ездишь на каникулах?»",
    "opts": [
     [
      "a",
      "Where do you go on holidays?"
     ],
     [
      "b",
      "Who do you go?"
     ],
     [
      "c",
      "What do you go to?"
     ]
    ],
    "a": "a",
    "expl": "Where do you go on holidays?"
   },
   {
    "q": "Как ответить «С семьёй»?",
    "opts": [
     [
      "a",
      "With my family."
     ],
     [
      "b",
      "To my family."
     ],
     [
      "c",
      "My family go."
     ]
    ],
    "a": "a",
    "expl": "With my family."
   },
   {
    "q": "Что значит mountains?",
    "opts": [
     [
      "a",
      "горы"
     ],
     [
      "b",
      "пляж"
     ],
     [
      "c",
      "остров"
     ]
    ],
    "a": "a",
    "expl": "Mountains — «горы»."
   },
   {
    "q": "Как сказать «Я хожу в поход»?",
    "opts": [
     [
      "a",
      "I go hiking."
     ],
     [
      "b",
      "I hiking go."
     ],
     [
      "c",
      "I am hike."
     ]
    ],
    "a": "a",
    "expl": "I go hiking."
   },
   {
    "q": "Какое слово значит «когда»?",
    "opts": [
     [
      "a",
      "when"
     ],
     [
      "b",
      "who"
     ],
     [
      "c",
      "where"
     ]
    ],
    "a": "a",
    "expl": "When — «когда»."
   }
  ]
 }
});
