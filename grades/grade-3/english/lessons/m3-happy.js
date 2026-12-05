RusLesson.run({
 "key": "bilim_eng3_m3-happy_v1",
 "film": "eng3-m3-happy",
 "skills": {
  "know": "Знание правила",
  "calc": "Применение правила"
 },
 "tips": {
  "know": "шаг 1 «Разбор» и видео",
  "calc": "шаги «Впиши» и «Сортировка»"
 },
 "intro": {
  "title": "Are you happy? Какой он?",
  "goal": "спрашивать и отвечать про людей: Are you happy? Is he tall? Yes, he is. No, he isn't",
  "html": "<div class=\"rule\"><b>Запомни:</b><ul><li>happy — весёлый, счастливый; sad — грустный; tall — высокий; short — низкий</li><li>Are you happy? — «Ты рад?». Yes, I am. — «Да». No, I'm not. — «Нет»</li><li>Is he tall? — «Он высокий?». Yes, he is. / No, he isn't.</li><li>Are they sad? — «Они грустные?». Yes, they are. / No, they aren't.</li></ul></div>"
 },
 "sort": {
  "title": "Это какой человек?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Настроение",
    "why": "Настроение"
   },
   {
    "id": 2,
    "label": "Рост и размер",
    "why": "Рост и размер"
   }
  ],
  "items": [
   [
    "happy",
    1
   ],
   [
    "sad",
    1
   ],
   [
    "funny",
    1
   ],
   [
    "cool",
    1
   ],
   [
    "tall",
    2
   ],
   [
    "short",
    2
   ],
   [
    "big",
    2
   ],
   [
    "small",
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
    "Что значит happy? (по-русски)",
    [
     "весёлый",
     "счастливый",
     "радостный"
    ],
    "Happy — «весёлый, счастливый»."
   ],
   [
    "Что значит tall? (по-русски)",
    [
     "высокий"
    ],
    "Tall — «высокий»."
   ],
   [
    "Ответь: Is she happy? Да. (Yes, she ...)",
    [
     "is",
     "Yes, she is"
    ],
    "Yes, she is."
   ],
   [
    "Ответь: Is he tall? Нет. (No, he ...)",
    [
     "isn't",
     "is not",
     "No, he isn't"
    ],
    "No, he isn't."
   ],
   [
    "Впиши слово: ____ they sad? (Are или Is)",
    [
     "Are"
    ],
    "С they говорим Are."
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
     "Happy значит «весёлый»",
     1
    ],
    [
     "Tall значит «низкий»",
     0,
     "Tall — «высокий», а «низкий» — short"
    ],
    [
     "Sad значит «грустный»",
     1
    ]
   ],
   [
    [
     "Is he tall? — Yes, he is.",
     1
    ],
    [
     "Are they sad? — Yes, they are.",
     1
    ],
    [
     "Is she happy? — Yes, she are.",
     0,
     "С she говорим is: Yes, she is"
    ]
   ]
  ]
 },
 "write": {
  "task": "Напиши по-английски два вопроса о ком-то из семьи (например, Is your dad tall?) и ответы на них. Можно добавить перевод.",
  "ph": "Запиши решение и ответ",
  "sample": "Is my dad tall? Yes, he is. Is my sister sad? No, she isn't. — Мой папа высокий? Да. Моя сестра грустная? Нет.",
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
    "q": "Как спросить «Ты рад?»",
    "opts": [
     [
      "a",
      "Are you happy?"
     ],
     [
      "b",
      "Is you happy?"
     ],
     [
      "c",
      "Do you happy?"
     ]
    ],
    "a": "a",
    "expl": "С you говорим Are."
   },
   {
    "q": "Как ответить «Да, я рад»?",
    "opts": [
     [
      "a",
      "Yes, I am."
     ],
     [
      "b",
      "Yes, I'm not."
     ],
     [
      "c",
      "Yes, I is."
     ]
    ],
    "a": "a",
    "expl": "Yes, I am."
   },
   {
    "q": "Как спросить про него «Он высокий?»",
    "opts": [
     [
      "a",
      "Is he tall?"
     ],
     [
      "b",
      "Are he tall?"
     ],
     [
      "c",
      "He tall is?"
     ]
    ],
    "a": "a",
    "expl": "С he говорим Is."
   },
   {
    "q": "Как ответить «Нет, он не высокий»?",
    "opts": [
     [
      "a",
      "No, he isn't."
     ],
     [
      "b",
      "No, he aren't."
     ],
     [
      "c",
      "No, he am not."
     ]
    ],
    "a": "a",
    "expl": "No, he isn't."
   },
   {
    "q": "Что значит sad?",
    "opts": [
     [
      "a",
      "грустный"
     ],
     [
      "b",
      "весёлый"
     ],
     [
      "c",
      "высокий"
     ]
    ],
    "a": "a",
    "expl": "Sad — «грустный»."
   }
  ]
 }
});
