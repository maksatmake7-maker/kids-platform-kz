RusLesson.run({
 "key": "bilim_eng3_m6-check_v1",
 "film": "eng3-m6-check",
 "skills": {
  "know": "Знание правила",
  "calc": "Применение правила"
 },
 "tips": {
  "know": "шаг 1 «Разбор» и видео",
  "calc": "шаги «Впиши» и «Сортировка»"
 },
 "intro": {
  "title": "Health: повторение и проверка",
  "goal": "повторить модуль «Здоровье»: тело, движения, еда, There is / There are, любимое блюдо",
  "html": "<div class=\"rule\"><b>Запомни:</b><ul><li>Тело: head, eye, ear, nose, hand, leg, foot — feet</li><li>Движения: touch, take, put; Touch your nose!</li><li>Еда: chicken, fish, rice, cheese, milk; Do you eat fish every day?</li><li>There is / There are; Would you like some?</li></ul></div>"
 },
 "sort": {
  "title": "Куда относится?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Тело",
    "why": "Тело"
   },
   {
    "id": 2,
    "label": "Еда",
    "why": "Еда"
   },
   {
    "id": 3,
    "label": "Движения",
    "why": "Движения"
   }
  ],
  "items": [
   [
    "knee",
    1
   ],
   [
    "feet",
    1
   ],
   [
    "nose",
    1
   ],
   [
    "cheese",
    2
   ],
   [
    "soup",
    2
   ],
   [
    "pizza",
    2
   ],
   [
    "touch",
    3
   ],
   [
    "put",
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
    "Что значит hand? (по-русски)",
    [
     "кисть",
     "кисть руки",
     "рука"
    ],
    "Hand — «кисть руки»."
   ],
   [
    "Впиши: one foot, two ____",
    [
     "feet"
    ],
    "Foot → feet."
   ],
   [
    "Впиши is или are: There ____ onions in the soup.",
    [
     "are"
    ],
    "Onions — много, значит There are."
   ],
   [
    "Что значит Would you like some? (по-русски)",
    [
     "хочешь немного",
     "хотите немного"
    ],
    "Would you like some? — «Хочешь немного?»"
   ],
   [
    "Как по-английски «молоко»? (одно слово)",
    [
     "milk"
    ],
    "«Молоко» — milk."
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
     "Leg значит «нога»",
     1
    ],
    [
     "Fish значит «мясо»",
     0,
     "Fish — «рыба», а «мясо» — meat"
    ],
    [
     "Touch значит «коснуться»",
     1
    ]
   ],
   [
    [
     "There are onions — «Есть лук (луковицы)»",
     1
    ],
    [
     "Bon appetit — «Приятного аппетита»",
     1
    ],
    [
     "Is there rice? — No, there aren't.",
     0,
     "После Is there…? отвечаем No, there isn't"
    ]
   ]
  ]
 },
 "write": {
  "task": "Расскажи по-английски о еде в трёх фразах: что ты ешь каждый день, твоё любимое блюдо и что предлагаешь другу. Можно добавить перевод.",
  "ph": "Запиши решение и ответ",
  "sample": "I eat soup every day. My favourite meal is pasta. Would you like some? — Я ем суп каждый день. Моё любимое блюдо — паста. Хочешь немного?",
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
    "q": "Как сказать «Коснись носа»?",
    "opts": [
     [
      "a",
      "Touch your nose!"
     ],
     [
      "b",
      "Take your nose!"
     ],
     [
      "c",
      "Help your nose!"
     ]
    ],
    "a": "a",
    "expl": "Touch your nose!"
   },
   {
    "q": "Как спросить «Ты ешь рыбу каждый день?»",
    "opts": [
     [
      "a",
      "Do you eat fish every day?"
     ],
     [
      "b",
      "Are you eat fish?"
     ],
     [
      "c",
      "You fish eat?"
     ]
    ],
    "a": "a",
    "expl": "Do you eat fish every day?"
   },
   {
    "q": "Как сказать «Есть сыр»?",
    "opts": [
     [
      "a",
      "There is cheese."
     ],
     [
      "b",
      "There are cheese."
     ],
     [
      "c",
      "There cheese is."
     ]
    ],
    "a": "a",
    "expl": "Cheese — There is."
   },
   {
    "q": "Что значит My favourite meal is soup?",
    "opts": [
     [
      "a",
      "Моё любимое блюдо — суп."
     ],
     [
      "b",
      "Я ем суп каждый день."
     ],
     [
      "c",
      "Суп горячий."
     ]
    ],
    "a": "a",
    "expl": "Favourite — «любимый»."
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
      "Good morning!"
     ],
     [
      "c",
      "Goodbye!"
     ]
    ],
    "a": "a",
    "expl": "Bon appetit!"
   }
  ]
 }
});
