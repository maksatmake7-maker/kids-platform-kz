RusLesson.run({
 "key": "bilim_eng3_m4-check_v1",
 "film": "eng3-m4-check",
 "skills": {
  "know": "Знание правила",
  "calc": "Применение правила"
 },
 "tips": {
  "know": "шаг 1 «Разбор» и видео",
  "calc": "шаги «Впиши» и «Сортировка»"
 },
 "intro": {
  "title": "Weather: повторение и проверка",
  "goal": "повторить модуль «Погода»: времена года, погода, I like, Do/Does, одежда",
  "html": "<div class=\"rule\"><b>Запомни:</b><ul><li>Времена года и дела: In summer, I swim</li><li>Погода: hot, cold, sunny, rainy; What's the weather like?</li><li>I like / I don't like; Do you like…? Yes, I do</li><li>Do/Does; одежда: coat, boots, shorts; I'm wearing</li></ul></div>"
 },
 "sort": {
  "title": "Куда относится?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Времена года",
    "why": "Времена года"
   },
   {
    "id": 2,
    "label": "Погода",
    "why": "Погода"
   },
   {
    "id": 3,
    "label": "Одежда",
    "why": "Одежда"
   }
  ],
  "items": [
   [
    "summer",
    1
   ],
   [
    "autumn",
    1
   ],
   [
    "sunny",
    2
   ],
   [
    "windy",
    2
   ],
   [
    "snowy",
    2
   ],
   [
    "coat",
    3
   ],
   [
    "shorts",
    3
   ],
   [
    "scarf",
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
    "Что значит winter? (по-русски)",
    [
     "зима"
    ],
    "Winter — «зима»."
   ],
   [
    "Как по-английски «солнечный»? (одно слово)",
    [
     "sunny"
    ],
    "Sun + y = sunny."
   ],
   [
    "Впиши Do или Does: ____ she play in the park?",
    [
     "Does"
    ],
    "С she говорим Does."
   ],
   [
    "Ответь: Do you like rain? Да. (Yes, I ...)",
    [
     "do",
     "Yes, I do"
    ],
    "Yes, I do."
   ],
   [
    "Что значит boots? (по-русски)",
    [
     "ботинки",
     "сапоги"
    ],
    "Boots — «ботинки»."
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
     "Summer — лето",
     1
    ],
    [
     "Cold значит «жарко»",
     0,
     "Cold — «холодно», а «жарко» — hot"
    ],
    [
     "Coat — пальто",
     1
    ]
   ],
   [
    [
     "Does he swim? — Yes, he does.",
     1
    ],
    [
     "I like summer — «Мне нравится лето»",
     1
    ],
    [
     "He doesn't wears a hat",
     0,
     "После doesn't глагол без s: He doesn't wear a hat"
    ]
   ]
  ]
 },
 "write": {
  "task": "Расскажи по-английски о погоде и одежде в трёх фразах: какая сегодня погода, что тебе нравится и что на тебе надето. Можно добавить перевод.",
  "ph": "Запиши решение и ответ",
  "sample": "It's cold today. I like snowy days. I'm wearing a coat and boots. — Сегодня холодно. Мне нравятся снежные дни. На мне пальто и ботинки.",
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
    "q": "Как сказать «Какая погода?»",
    "opts": [
     [
      "a",
      "What's the weather like?"
     ],
     [
      "b",
      "What are you wearing?"
     ],
     [
      "c",
      "Do you like rain?"
     ]
    ],
    "a": "a",
    "expl": "What's the weather like?"
   },
   {
    "q": "Как сказать «Мне не нравится дождь»?",
    "opts": [
     [
      "a",
      "I don't like rain."
     ],
     [
      "b",
      "I like rain."
     ],
     [
      "c",
      "I rain don't."
     ]
    ],
    "a": "a",
    "expl": "I don't like rain."
   },
   {
    "q": "Как спросить про него «Он плавает?»",
    "opts": [
     [
      "a",
      "Does he swim?"
     ],
     [
      "b",
      "Do he swim?"
     ],
     [
      "c",
      "Is he swim?"
     ]
    ],
    "a": "a",
    "expl": "С he — Does."
   },
   {
    "q": "Что значит I'm wearing a scarf?",
    "opts": [
     [
      "a",
      "На мне шарф."
     ],
     [
      "b",
      "У меня есть шарф."
     ],
     [
      "c",
      "Я люблю шарф."
     ]
    ],
    "a": "a",
    "expl": "I'm wearing — «на мне надето»."
   },
   {
    "q": "Что носят зимой?",
    "opts": [
     [
      "a",
      "coat"
     ],
     [
      "b",
      "shorts"
     ],
     [
      "c",
      "sandals"
     ]
    ],
    "a": "a",
    "expl": "Coat — зимняя одежда."
   }
  ]
 }
});
