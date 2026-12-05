RusLesson.run({
 "key": "bilim_eng3_m6-move_v1",
 "film": "eng3-m6-move",
 "skills": {
  "know": "Знание правила",
  "calc": "Применение правила"
 },
 "tips": {
  "know": "шаг 1 «Разбор» и видео",
  "calc": "шаги «Впиши» и «Сортировка»"
 },
 "intro": {
  "title": "How can we move? Двигаем телом",
  "goal": "говорить, что умеем делать телом: I can touch my nose. Touch your ear!",
  "html": "<div class=\"rule\"><b>Запомни:</b><ul><li>touch — «трогать, касаться», take — «брать», put — «класть», cross — «скрестить»</li><li>I can touch my nose. — «Я могу коснуться носа»</li><li>Touch your ear! — «Коснись уха!» Это команда</li><li>Can you touch your toes? — «Ты можешь коснуться пальцев ног?». Yes, I can.</li></ul></div>"
 },
 "sort": {
  "title": "Что делаем?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Касаемся",
    "why": "Касаемся"
   },
   {
    "id": 2,
    "label": "Берём и кладём",
    "why": "Берём и кладём"
   },
   {
    "id": 3,
    "label": "Просим о помощи",
    "why": "Просим о помощи"
   }
  ],
  "items": [
   [
    "touch your nose",
    1
   ],
   [
    "touch your toes",
    1
   ],
   [
    "touch your ear",
    1
   ],
   [
    "take your hand",
    2
   ],
   [
    "put your hand on your head",
    2
   ],
   [
    "put your foot down",
    2
   ],
   [
    "help me, please",
    3
   ],
   [
    "can you help me?",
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
    "Что значит touch? (по-русски)",
    [
     "коснуться",
     "касаться",
     "трогать"
    ],
    "Touch — «касаться»."
   ],
   [
    "Что значит put? (по-русски)",
    [
     "положить",
     "класть",
     "поставить"
    ],
    "Put — «положить»."
   ],
   [
    "Что значит help? (по-русски)",
    [
     "помогать",
     "помочь",
     "помощь"
    ],
    "Help — «помогать»."
   ],
   [
    "Ответь: Can you touch your nose? Да. (Yes, I ...)",
    [
     "can",
     "Yes, I can"
    ],
    "Yes, I can."
   ],
   [
    "Впиши слово: I can ____ my nose. (коснуться)",
    [
     "touch"
    ],
    "Touch — «коснуться»."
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
     "Touch значит «коснуться»",
     1
    ],
    [
     "Put значит «брать»",
     0,
     "Put — «класть», а «брать» — take"
    ],
    [
     "Help значит «помогать»",
     1
    ]
   ],
   [
    [
     "I can touch my toes — «Я могу коснуться пальцев ног»",
     1
    ],
    [
     "Touch your ear! — команда",
     1
    ],
    [
     "Can you help me? — Yes, I do.",
     0,
     "На Can you…? отвечаем Yes, I can"
    ]
   ]
  ]
 },
 "write": {
  "task": "Напиши по-английски три команды для друга: что нужно сделать телом (например, Touch your nose!). Можно добавить перевод.",
  "ph": "Запиши решение и ответ",
  "sample": "Touch your nose! Put your hand on your head! Cross your fingers! — Коснись носа! Положи руку на голову! Скрести пальцы!",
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
    "q": "Как сказать «Коснись носа!»?",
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
      "Put your nose!"
     ]
    ],
    "a": "a",
    "expl": "Touch your nose!"
   },
   {
    "q": "Как сказать «Помоги мне, пожалуйста»?",
    "opts": [
     [
      "a",
      "Help me, please."
     ],
     [
      "b",
      "I help you."
     ],
     [
      "c",
      "Me help."
     ]
    ],
    "a": "a",
    "expl": "Help me, please."
   },
   {
    "q": "Что значит cross your fingers?",
    "opts": [
     [
      "a",
      "скрести пальцы"
     ],
     [
      "b",
      "покажи пальцы"
     ],
     [
      "c",
      "сломай пальцы"
     ]
    ],
    "a": "a",
    "expl": "Cross — «скрестить»."
   },
   {
    "q": "Что значит Can you touch your toes?",
    "opts": [
     [
      "a",
      "Ты можешь коснуться пальцев ног?"
     ],
     [
      "b",
      "У тебя есть пальцы ног?"
     ],
     [
      "c",
      "Ты любишь пальцы ног?"
     ]
    ],
    "a": "a",
    "expl": "Can you…? — «Ты можешь…?»"
   },
   {
    "q": "Как ответить «Нет, не могу»?",
    "opts": [
     [
      "a",
      "No, I can't."
     ],
     [
      "b",
      "No, I don't."
     ],
     [
      "c",
      "No, I haven't."
     ]
    ],
    "a": "a",
    "expl": "No, I can't."
   }
  ]
 }
});
