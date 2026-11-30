RusLesson.run({
 "key": "bilim_eng4-have_lesson_v1",
 "film": "eng4-have",
 "skills": {
  "conc": "Слова и темы",
  "fact": "Верные и неверные утверждения",
  "fin": "Итоговые вопросы"
 },
 "tips": {
  "conc": "таблица слов и «Разложи слова по темам»",
  "fact": "«Найди ошибку» и правила урока",
  "fin": "итоговые вопросы"
 },
 "intro": {
  "title": "I have got, there is",
  "goal": "говорим, что у нас есть и что есть в комнате, в школе, в городе.",
  "html": "<table class=\"t\"><tr><th>English</th><th>По-русски</th><th>Тема</th></tr><tr><td class=\"l\">dog</td><td>собака</td><td>Домашние животные</td></tr><tr><td class=\"l\">cat</td><td>кошка</td><td>Домашние животные</td></tr><tr><td class=\"l\">rabbit</td><td>кролик</td><td>Домашние животные</td></tr><tr><td class=\"l\">hamster</td><td>хомяк</td><td>Домашние животные</td></tr><tr><td class=\"l\">bed</td><td>кровать</td><td>В комнате</td></tr><tr><td class=\"l\">table</td><td>стол</td><td>В комнате</td></tr><tr><td class=\"l\">lamp</td><td>лампа</td><td>В комнате</td></tr><tr><td class=\"l\">sofa</td><td>диван</td><td>В комнате</td></tr><tr><td class=\"l\">library</td><td>библиотека</td><td>В школе</td></tr><tr><td class=\"l\">gym</td><td>спортзал</td><td>В школе</td></tr><tr><td class=\"l\">canteen</td><td>столовая</td><td>В школе</td></tr><tr><td class=\"l\">desk</td><td>парта</td><td>В школе</td></tr></table>"
 },
 "sort": {
  "title": "Разложи слова по темам",
  "skill": "conc",
  "cols": [
   {
    "id": 1,
    "label": "Домашние животные",
    "why": "слова на тему «Домашние животные»"
   },
   {
    "id": 2,
    "label": "В комнате",
    "why": "слова на тему «В комнате»"
   },
   {
    "id": 3,
    "label": "В школе",
    "why": "слова на тему «В школе»"
   }
  ],
  "items": [
   [
    "dog",
    1
   ],
   [
    "cat",
    1
   ],
   [
    "rabbit",
    1
   ],
   [
    "hamster",
    1
   ],
   [
    "bed",
    2
   ],
   [
    "table",
    2
   ],
   [
    "lamp",
    2
   ],
   [
    "sofa",
    2
   ],
   [
    "library",
    3
   ],
   [
    "gym",
    3
   ],
   [
    "canteen",
    3
   ],
   [
    "desk",
    3
   ]
  ],
  "hint1": "Подумай, к какой теме относится слово.",
  "hint2": "Вспомни таблицу слов урока."
 },
 "err": {
  "skill": "fact",
  "lead": "В каждом списке одно утверждение неверно. Нажми на него.",
  "hint": "Вспомни определения и факты урока.",
  "sets": [
   [
    [
     "С «she» говорим «have got».",
     0,
     "She has got."
    ],
    [
     "С «I» говорим «have got».",
     1
    ],
    [
     "«There is» — для одного предмета.",
     1
    ],
    [
     "Вопрос: «Has he got a bike?»",
     1
    ]
   ],
   [
    [
     "С «I» говорим «have got».",
     1
    ],
    [
     "«There is» — для многих предметов.",
     0,
     "There are many books."
    ],
    [
     "«There is» — для одного предмета.",
     1
    ],
    [
     "Вопрос: «Has he got a bike?»",
     1
    ]
   ],
   [
    [
     "С «I» говорим «have got».",
     1
    ],
    [
     "«There is» — для одного предмета.",
     1
    ],
    [
     "Отрицание: «She haven’t got a pet».",
     0,
     "She hasn’t got a pet."
    ],
    [
     "Вопрос: «Has he got a bike?»",
     1
    ]
   ]
  ]
 },
 "final": {
  "skill": "fin",
  "pass": 6,
  "qs": [
   {
    "q": "У меня есть собака — I ___ a dog.",
    "opts": [
     [
      "a",
      "have got"
     ],
     [
      "b",
      "has got"
     ],
     [
      "c",
      "is got"
     ]
    ],
    "a": "a",
    "expl": "С I говорим have got."
   },
   {
    "q": "У неё есть кошка — She ___ a cat.",
    "opts": [
     [
      "a",
      "have got"
     ],
     [
      "b",
      "has got"
     ],
     [
      "c",
      "is got"
     ]
    ],
    "a": "b",
    "expl": "С he, she, it говорим has got."
   },
   {
    "q": "В комнате одна лампа — There ___ a lamp in the room.",
    "opts": [
     [
      "a",
      "are"
     ],
     [
      "b",
      "am"
     ],
     [
      "c",
      "is"
     ]
    ],
    "a": "c",
    "expl": "Один предмет — there is."
   },
   {
    "q": "В классе много парт — There ___ many desks in the class.",
    "opts": [
     [
      "a",
      "are"
     ],
     [
      "b",
      "is"
     ],
     [
      "c",
      "am"
     ]
    ],
    "a": "a",
    "expl": "Много предметов — there are."
   },
   {
    "q": "Как сказать: «У меня есть собака»?",
    "opts": [
     [
      "a",
      "I got have a dog."
     ],
     [
      "b",
      "I have got a dog."
     ],
     [
      "c",
      "Have I got a dog."
     ]
    ],
    "a": "b",
    "expl": "I have got + что."
   },
   {
    "q": "Как сказать: «В комнате есть лампа»?",
    "opts": [
     [
      "a",
      "There a lamp is in the room."
     ],
     [
      "b",
      "Is there a lamp in the room."
     ],
     [
      "c",
      "There is a lamp in the room."
     ]
    ],
    "a": "c",
    "expl": "There is + предмет + место."
   },
   {
    "q": "Как сказать: «У неё есть кошка»?",
    "opts": [
     [
      "a",
      "Has she got a cat?"
     ],
     [
      "b",
      "She has got a cat?"
     ],
     [
      "c",
      "Got she has a cat?"
     ]
    ],
    "a": "a",
    "expl": "Вопрос: Has + she + got."
   },
   {
    "q": "Как сказать: «Здесь два окна»?",
    "opts": [
     [
      "a",
      "There two are windows."
     ],
     [
      "b",
      "There are two windows."
     ],
     [
      "c",
      "Are there two windows."
     ]
    ],
    "a": "b",
    "expl": "There are + число + что."
   }
  ]
 }
});
