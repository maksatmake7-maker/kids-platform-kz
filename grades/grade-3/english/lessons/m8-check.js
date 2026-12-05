RusLesson.run({
 "key": "bilim_eng3_m8-check_v1",
 "film": "eng3-m8-check",
 "skills": {
  "know": "Знание правила",
  "calc": "Применение правила"
 },
 "tips": {
  "know": "шаг 1 «Разбор» и видео",
  "calc": "шаги «Впиши» и «Сортировка»"
 },
 "intro": {
  "title": "My holidays: повторение и проверка",
  "goal": "повторить модуль «Каникулы»: места, Let's, транспорт, Where's my…?, цены, часы работы",
  "html": "<div class=\"rule\"><b>Запомни:</b><ul><li>Where do you go on holidays? I go to the mountains with my family</li><li>Let's take a photo! Good idea!</li><li>By bus, by train, by plane</li><li>Where's my hat? How much is the mug? Opens at 9 a.m.</li></ul></div>"
 },
 "sort": {
  "title": "Куда относится?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Каникулы",
    "why": "Каникулы"
   },
   {
    "id": 2,
    "label": "Транспорт",
    "why": "Транспорт"
   },
   {
    "id": 3,
    "label": "Покупки",
    "why": "Покупки"
   }
  ],
  "items": [
   [
    "island",
    1
   ],
   [
    "go hiking",
    1
   ],
   [
    "bus",
    2
   ],
   [
    "plane",
    2
   ],
   [
    "by train",
    2
   ],
   [
    "How much is it?",
    3
   ],
   [
    "postcard",
    3
   ],
   [
    "pound",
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
    "Что значит Let's take a photo? (по-русски)",
    [
     "давай сфотографируем",
     "давай сфотографируемся",
     "давай сделаем фото"
    ],
    "Let's — «давай»."
   ],
   [
    "Впиши is или are: Where ____ my sunglasses?",
    [
     "are"
    ],
    "Sunglasses — много, значит Where are."
   ],
   [
    "Что значит by plane? (по-русски)",
    [
     "на самолёте",
     "самолётом",
     "на самолете",
     "самолетом"
    ],
    "By plane — «на самолёте»."
   ],
   [
    "Что значит How much is the mug? (по-русски)",
    [
     "сколько стоит кружка"
    ],
    "How much is the mug? — «Сколько стоит кружка?»"
   ],
   [
    "Что значит closes? (по-русски)",
    [
     "закрывается",
     "закрыто"
    ],
    "Closes — «закрывается»."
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
     "Let's значит «давай»",
     1
    ],
    [
     "Boat значит «самолёт»",
     0,
     "Boat — «лодка», самолёт — plane"
    ],
    [
     "Opens — «открывается»",
     1
    ]
   ],
   [
    [
     "How much are the postcards? — They're £2.",
     1
    ],
    [
     "Where's my hat? — It's on my head.",
     1
    ],
    [
     "Where's my sunglasses? — правильно",
     0,
     "Очки — много: Where are my sunglasses?"
    ]
   ]
  ]
 },
 "write": {
  "task": "Расскажи по-английски о каникулах в трёх фразах: куда ты едешь, как добираешься и что вы там делаете. Можно добавить перевод.",
  "ph": "Запиши решение и ответ",
  "sample": "I go to the mountains by bus. We go hiking. It's very nice there! — Я еду в горы на автобусе. Мы ходим в поход. Там очень хорошо!",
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
      "Who do you go with?"
     ],
     [
      "c",
      "When do you go?"
     ]
    ],
    "a": "a",
    "expl": "Where do you go on holidays?"
   },
   {
    "q": "Как предложить сфотографироваться?",
    "opts": [
     [
      "a",
      "Let's take a photo!"
     ],
     [
      "b",
      "Take photo let's!"
     ],
     [
      "c",
      "I take a photo let."
     ]
    ],
    "a": "a",
    "expl": "Let's take a photo!"
   },
   {
    "q": "Как сказать «на автобусе»?",
    "opts": [
     [
      "a",
      "by bus"
     ],
     [
      "b",
      "in a bus by"
     ],
     [
      "c",
      "bus by"
     ]
    ],
    "a": "a",
    "expl": "By bus."
   },
   {
    "q": "Как спросить «Сколько стоит шляпа?»",
    "opts": [
     [
      "a",
      "How much is the hat?"
     ],
     [
      "b",
      "How many is hat?"
     ],
     [
      "c",
      "Where is the hat?"
     ]
    ],
    "a": "a",
    "expl": "How much is the hat?"
   },
   {
    "q": "Что значит Closes at 5 p.m.?",
    "opts": [
     [
      "a",
      "Закрывается в пять вечера."
     ],
     [
      "b",
      "Открывается в пять утра."
     ],
     [
      "c",
      "Работает пять часов."
     ]
    ],
    "a": "a",
    "expl": "Closes at 5 p.m. — «закрывается в пять вечера»."
   }
  ]
 }
});
