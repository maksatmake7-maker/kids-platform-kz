RusLesson.run({
 "key": "bilim_eng3_m6-meal_v1",
 "film": "eng3-m6-meal",
 "skills": {
  "know": "Знание правила",
  "calc": "Применение правила"
 },
 "tips": {
  "know": "шаг 1 «Разбор» и видео",
  "calc": "шаги «Впиши» и «Сортировка»"
 },
 "intro": {
  "title": "My favourite meal: любимое блюдо",
  "goal": "говорить о любимой еде, предлагать угощение и отвечать вежливо: Would you like some?",
  "html": "<div class=\"rule\"><b>Запомни:</b><ul><li>My favourite meal is beshbarmak. — «Моё любимое блюдо — бешбармак»</li><li>It's yummy! It's delicious! — «Вкусно!»</li><li>Would you like some? — «Хочешь немного?». That would be great, thanks. — «Было бы здорово, спасибо»</li><li>Bon appetit! — «Приятного аппетита!»</li></ul></div>"
 },
 "sort": {
  "title": "Что это?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Блюда Казахстана",
    "why": "Блюда Казахстана"
   },
   {
    "id": 2,
    "label": "Вежливые фразы",
    "why": "Вежливые фразы"
   },
   {
    "id": 3,
    "label": "Вкусно",
    "why": "Вкусно"
   }
  ],
  "items": [
   [
    "beshbarmak",
    1
   ],
   [
    "baursak",
    1
   ],
   [
    "kymyz",
    1
   ],
   [
    "Would you like some?",
    2
   ],
   [
    "That would be great, thanks.",
    2
   ],
   [
    "Bon appetit!",
    2
   ],
   [
    "yummy",
    3
   ],
   [
    "delicious",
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
    "Что значит favourite? (по-русски)",
    [
     "любимый",
     "любимая",
     "любимое"
    ],
    "Favourite — «любимый»."
   ],
   [
    "Что значит delicious? (по-русски)",
    [
     "очень вкусный",
     "вкусный",
     "вкусно"
    ],
    "Delicious — «очень вкусный»."
   ],
   [
    "Что значит Bon appetit? (по-русски)",
    [
     "приятного аппетита"
    ],
    "Bon appetit — «Приятного аппетита»."
   ],
   [
    "Что значит Would you like some? (по-русски)",
    [
     "хочешь немного",
     "хотите немного",
     "не хочешь немного"
    ],
    "Would you like some? — «Хочешь немного?»"
   ],
   [
    "Впиши слово: My ____ meal is pasta. (любимое)",
    [
     "favourite",
     "favorite"
    ],
    "Favourite — «любимый»."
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
     "Favourite значит «любимый»",
     1
    ],
    [
     "Delicious значит «невкусный»",
     0,
     "Delicious — «очень вкусный»"
    ],
    [
     "Bon appetit — «Приятного аппетита!»",
     1
    ]
   ],
   [
    [
     "Would you like some? — That would be great, thanks.",
     1
    ],
    [
     "Beshbarmak — это казахское блюдо",
     1
    ],
    [
     "Yummy значит «горячий»",
     0,
     "Yummy — «вкусный»"
    ]
   ]
  ]
 },
 "write": {
  "task": "Напиши по-английски, какое твоё любимое блюдо и почему оно вкусное. Можно добавить перевод.",
  "ph": "Запиши решение и ответ",
  "sample": "My favourite meal is beshbarmak. It's delicious! — Моё любимое блюдо — бешбармак. Оно очень вкусное!",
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
    "q": "Как сказать «Моё любимое блюдо — суп»?",
    "opts": [
     [
      "a",
      "My favourite meal is soup."
     ],
     [
      "b",
      "My meal favourite soup."
     ],
     [
      "c",
      "I favourite soup."
     ]
    ],
    "a": "a",
    "expl": "My favourite meal is soup."
   },
   {
    "q": "Как предложить угощение?",
    "opts": [
     [
      "a",
      "Would you like some?"
     ],
     [
      "b",
      "Are you some?"
     ],
     [
      "c",
      "What time is it?"
     ]
    ],
    "a": "a",
    "expl": "Would you like some?"
   },
   {
    "q": "Что значит yummy?",
    "opts": [
     [
      "a",
      "вкусный"
     ],
     [
      "b",
      "горячий"
     ],
     [
      "c",
      "здоровый"
     ]
    ],
    "a": "a",
    "expl": "Yummy — «вкусный»."
   },
   {
    "q": "Как вежливо согласиться?",
    "opts": [
     [
      "a",
      "That would be great, thanks."
     ],
     [
      "b",
      "No way."
     ],
     [
      "c",
      "I don't like it."
     ]
    ],
    "a": "a",
    "expl": "That would be great, thanks."
   },
   {
    "q": "Как пожелать приятного аппетита?",
    "opts": [
     [
      "a",
      "Bon appetit!"
     ],
     [
      "b",
      "Good night!"
     ],
     [
      "c",
      "See you later!"
     ]
    ],
    "a": "a",
    "expl": "Bon appetit!"
   }
  ]
 }
});
