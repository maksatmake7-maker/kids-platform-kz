RusLesson.run({
 "key": "bilim_eng3_m4-seasons_v1",
 "film": "eng3-m4-seasons",
 "skills": {
  "know": "Знание правила",
  "calc": "Применение правила"
 },
 "tips": {
  "know": "шаг 1 «Разбор» и видео",
  "calc": "шаги «Впиши» и «Сортировка»"
 },
 "intro": {
  "title": "Seasons: времена года и что мы делаем",
  "goal": "называть времена года и рассказывать, что делаешь в каждое время года",
  "html": "<div class=\"rule\"><b>Запомни:</b><ul><li>spring — весна, summer — лето, autumn — осень, winter — зима</li><li>swim — плавать, play — играть, plant trees — сажать деревья, park — парк, snow — снег</li><li>In summer, I swim. — «Летом я плаваю». In winter, I play in the snow. — «Зимой я играю в снегу»</li><li>С I, you, we, they глагол не меняем: I swim. С he, she, it добавляем s: He swims</li></ul></div>"
 },
 "sort": {
  "title": "Когда это бывает?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Spring",
    "why": "Spring"
   },
   {
    "id": 2,
    "label": "Summer",
    "why": "Summer"
   },
   {
    "id": 3,
    "label": "Autumn",
    "why": "Autumn"
   },
   {
    "id": 4,
    "label": "Winter",
    "why": "Winter"
   }
  ],
  "items": [
   [
    "plant trees",
    1
   ],
   [
    "flowers",
    1
   ],
   [
    "swim",
    2
   ],
   [
    "sun",
    2
   ],
   [
    "play in the park",
    3
   ],
   [
    "yellow leaves",
    3
   ],
   [
    "snow",
    4
   ],
   [
    "play in the snow",
    4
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
    "Что значит winter? (по-русски)",
    [
     "зима"
    ],
    "Winter — «зима»."
   ],
   [
    "Что значит summer? (по-русски)",
    [
     "лето"
    ],
    "Summer — «лето»."
   ],
   [
    "Что значит autumn? (по-русски)",
    [
     "осень"
    ],
    "Autumn — «осень»."
   ],
   [
    "Что значит swim? (по-русски)",
    [
     "плавать",
     "плыть"
    ],
    "Swim — «плавать»."
   ],
   [
    "Впиши слово: He ____ in summer. (swim с буквой s)",
    [
     "swims"
    ],
    "С he добавляем s: swims."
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
     "Spring — весна",
     1
    ],
    [
     "Winter — лето",
     0,
     "Winter — «зима», а «лето» — summer"
    ],
    [
     "Autumn — осень",
     1
    ]
   ],
   [
    [
     "I swim in summer — «Летом я плаваю»",
     1
    ],
    [
     "She plays in the park — «Она играет в парке»",
     1
    ],
    [
     "He swim in summer — правильно",
     0,
     "С he добавляем s: He swims"
    ]
   ]
  ]
 },
 "write": {
  "task": "Напиши по-английски, что ты делаешь летом и зимой (In summer, I … In winter, I …). Можно добавить перевод.",
  "ph": "Запиши решение и ответ",
  "sample": "In summer, I swim. In winter, I play in the snow. — Летом я плаваю. Зимой я играю в снегу.",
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
    "q": "Как по-английски «весна»?",
    "opts": [
     [
      "a",
      "spring"
     ],
     [
      "b",
      "summer"
     ],
     [
      "c",
      "winter"
     ]
    ],
    "a": "a",
    "expl": "Весна — spring."
   },
   {
    "q": "Что значит plant trees?",
    "opts": [
     [
      "a",
      "сажать деревья"
     ],
     [
      "b",
      "играть в парке"
     ],
     [
      "c",
      "плавать"
     ]
    ],
    "a": "a",
    "expl": "Plant trees — «сажать деревья»."
   },
   {
    "q": "Как сказать «Летом я плаваю»?",
    "opts": [
     [
      "a",
      "In summer, I swim."
     ],
     [
      "b",
      "In winter, I swim."
     ],
     [
      "c",
      "I swim summer."
     ]
    ],
    "a": "a",
    "expl": "In summer, I swim."
   },
   {
    "q": "Какое предложение правильное?",
    "opts": [
     [
      "a",
      "She plays in the park."
     ],
     [
      "b",
      "She play in the park."
     ],
     [
      "c",
      "She plays in a park play."
     ]
    ],
    "a": "a",
    "expl": "С she добавляем s: plays."
   },
   {
    "q": "Что значит autumn?",
    "opts": [
     [
      "a",
      "осень"
     ],
     [
      "b",
      "зима"
     ],
     [
      "c",
      "весна"
     ]
    ],
    "a": "a",
    "expl": "Autumn — «осень»."
   }
  ]
 }
});
