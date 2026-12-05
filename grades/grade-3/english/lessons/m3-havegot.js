RusLesson.run({
 "key": "bilim_eng3_m3-havegot_v1",
 "film": "eng3-m3-havegot",
 "skills": {
  "know": "Знание правила",
  "calc": "Применение правила"
 },
 "tips": {
  "know": "шаг 1 «Разбор» и видео",
  "calc": "шаги «Впиши» и «Сортировка»"
 },
 "intro": {
  "title": "Have you got…? У тебя есть?",
  "goal": "спрашивать и отвечать, что у кого есть: Have you got a sister? Yes, I have. He has got",
  "html": "<div class=\"rule\"><b>Запомни:</b><ul><li>Have you got a sister? — «У тебя есть сестра?»</li><li>Yes, I have. — «Да, есть». No, I haven't. — «Нет, нету»</li><li>С I, you, we, they говорим have: I have got. С he, she, it говорим has: He has got</li><li>He hasn't got a car. — «У него нет машины». She's got a cat. — «У неё есть кошка»</li></ul></div>"
 },
 "sort": {
  "title": "Have или has?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Have got",
    "why": "Have got"
   },
   {
    "id": 2,
    "label": "Has got",
    "why": "Has got"
   }
  ],
  "items": [
   [
    "I",
    1
   ],
   [
    "you",
    1
   ],
   [
    "we",
    1
   ],
   [
    "they",
    1
   ],
   [
    "he",
    2
   ],
   [
    "she",
    2
   ],
   [
    "it",
    2
   ],
   [
    "my mum",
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
    "Впиши have или has: I ____ got a sister.",
    [
     "have"
    ],
    "С I говорим have."
   ],
   [
    "Впиши have или has: She ____ got a cat.",
    [
     "has"
    ],
    "С she говорим has."
   ],
   [
    "Ответь: Have you got a pen? Да. (Yes, I ...)",
    [
     "have",
     "Yes, I have"
    ],
    "Yes, I have."
   ],
   [
    "Ответь: Has he got a bike? Нет. (No, he ...)",
    [
     "hasn't",
     "has not",
     "No, he hasn't"
    ],
    "No, he hasn't."
   ],
   [
    "Что значит Have you got a brother? (по-русски)",
    [
     "у тебя есть брат"
    ],
    "Have you got a brother? — «У тебя есть брат?»"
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
     "С she говорим has",
     1
    ],
    [
     "С they говорим has",
     0,
     "С they говорим have: They have got"
    ],
    [
     "С I говорим have",
     1
    ]
   ],
   [
    [
     "Yes, I have — «Да, у меня есть»",
     1
    ],
    [
     "No, I haven't — «Нет, у меня нет»",
     1
    ],
    [
     "Has he got a car? — Yes, he have.",
     0,
     "С he говорим has: Yes, he has"
    ]
   ]
  ]
 },
 "write": {
  "task": "Напиши по-английски два вопроса другу (Have you got …?) и ответы на них. Можно добавить перевод.",
  "ph": "Запиши решение и ответ",
  "sample": "Have you got a sister? Yes, I have. Have you got a brother? No, I haven't. — У тебя есть сестра? Да. У тебя есть брат? Нет.",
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
    "q": "Как спросить «У тебя есть сестра?»",
    "opts": [
     [
      "a",
      "Have you got a sister?"
     ],
     [
      "b",
      "Has you got a sister?"
     ],
     [
      "c",
      "You have sister?"
     ]
    ],
    "a": "a",
    "expl": "С you — Have."
   },
   {
    "q": "Как сказать «У неё есть кошка»?",
    "opts": [
     [
      "a",
      "She has got a cat."
     ],
     [
      "b",
      "She have got a cat."
     ],
     [
      "c",
      "She is got a cat."
     ]
    ],
    "a": "a",
    "expl": "С she — has got."
   },
   {
    "q": "Как ответить «Нет, у меня нет»?",
    "opts": [
     [
      "a",
      "No, I haven't."
     ],
     [
      "b",
      "No, I hasn't."
     ],
     [
      "c",
      "No, I am not."
     ]
    ],
    "a": "a",
    "expl": "No, I haven't."
   },
   {
    "q": "Что значит He hasn't got a car?",
    "opts": [
     [
      "a",
      "У него нет машины."
     ],
     [
      "b",
      "У него есть машина."
     ],
     [
      "c",
      "Он едет на машине."
     ]
    ],
    "a": "a",
    "expl": "Hasn't got — «нет»."
   },
   {
    "q": "Какое слово нужно: They ___ got two cats.",
    "opts": [
     [
      "a",
      "have"
     ],
     [
      "b",
      "has"
     ],
     [
      "c",
      "is"
     ]
    ],
    "a": "a",
    "expl": "С they — have."
   }
  ]
 }
});
