RusLesson.run({
 "key": "bilim_eng3_m7-rooms_v1",
 "film": "eng3-m7-rooms",
 "skills": {
  "know": "Знание правила",
  "calc": "Применение правила"
 },
 "tips": {
  "know": "шаг 1 «Разбор» и видео",
  "calc": "шаги «Впиши» и «Сортировка»"
 },
 "intro": {
  "title": "My house: комнаты в доме",
  "goal": "называть комнаты дома и говорить, где что находится: Where's the cat? It's here. It's there",
  "html": "<div class=\"rule\"><b>Запомни:</b><ul><li>bedroom — спальня, bathroom — ванная, kitchen — кухня, living room — гостиная, dining room — столовая, hall — прихожая, stairs — лестница, garden — сад</li><li>house — дом, flat — квартира</li><li>here — «здесь» (близко), there — «там» (далеко)</li><li>Where's the cat? — «Где кошка?». It's in the kitchen. — «Она на кухне»</li></ul></div>"
 },
 "sort": {
  "title": "Что это?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Спальня и ванная",
    "why": "Спальня и ванная"
   },
   {
    "id": 2,
    "label": "Кухня и столовая",
    "why": "Кухня и столовая"
   },
   {
    "id": 3,
    "label": "Вне комнат",
    "why": "Вне комнат"
   }
  ],
  "items": [
   [
    "bedroom",
    1
   ],
   [
    "bathroom",
    1
   ],
   [
    "kitchen",
    2
   ],
   [
    "dining room",
    2
   ],
   [
    "living room",
    2
   ],
   [
    "hall",
    3
   ],
   [
    "stairs",
    3
   ],
   [
    "garden",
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
    "Что значит kitchen? (по-русски)",
    [
     "кухня"
    ],
    "Kitchen — «кухня»."
   ],
   [
    "Что значит bedroom? (по-русски)",
    [
     "спальня"
    ],
    "Bedroom — «спальня»."
   ],
   [
    "Что значит garden? (по-русски)",
    [
     "сад"
    ],
    "Garden — «сад»."
   ],
   [
    "Что значит flat? (по-русски)",
    [
     "квартира"
    ],
    "Flat — «квартира»."
   ],
   [
    "Что значит Where's the cat? (по-русски)",
    [
     "где кошка",
     "где кот"
    ],
    "Where's the cat? — «Где кошка?»"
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
     "Bathroom значит «ванная»",
     1
    ],
    [
     "Hall значит «сад»",
     0,
     "Hall — «прихожая», а «сад» — garden"
    ],
    [
     "Stairs значит «лестница»",
     1
    ]
   ],
   [
    [
     "Here значит «здесь»",
     1
    ],
    [
     "There значит «здесь»",
     0,
     "There — «там», а «здесь» — here"
    ],
    [
     "Where's Mum? She's in the kitchen.",
     1
    ]
   ]
  ]
 },
 "write": {
  "task": "Напиши по-английски, какие комнаты есть в твоём доме или квартире. Можно добавить перевод.",
  "ph": "Запиши решение и ответ",
  "sample": "There is a bedroom, a bathroom, a kitchen and a living room. — Есть спальня, ванная, кухня и гостиная.",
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
    "q": "Как по-английски «ванная»?",
    "opts": [
     [
      "a",
      "bathroom"
     ],
     [
      "b",
      "bedroom"
     ],
     [
      "c",
      "kitchen"
     ]
    ],
    "a": "a",
    "expl": "Ванная — bathroom."
   },
   {
    "q": "Как спросить «Где кошка?»",
    "opts": [
     [
      "a",
      "Where's the cat?"
     ],
     [
      "b",
      "What's the cat?"
     ],
     [
      "c",
      "Who's the cat?"
     ]
    ],
    "a": "a",
    "expl": "Where's the cat?"
   },
   {
    "q": "Что значит living room?",
    "opts": [
     [
      "a",
      "гостиная"
     ],
     [
      "b",
      "столовая"
     ],
     [
      "c",
      "кухня"
     ]
    ],
    "a": "a",
    "expl": "Living room — «гостиная»."
   },
   {
    "q": "Что значит there?",
    "opts": [
     [
      "a",
      "там"
     ],
     [
      "b",
      "здесь"
     ],
     [
      "c",
      "тогда"
     ]
    ],
    "a": "a",
    "expl": "There — «там»."
   },
   {
    "q": "Где мы готовим еду?",
    "opts": [
     [
      "a",
      "in the kitchen"
     ],
     [
      "b",
      "in the bathroom"
     ],
     [
      "c",
      "in the garden"
     ]
    ],
    "a": "a",
    "expl": "Готовим на кухне."
   }
  ]
 }
});
