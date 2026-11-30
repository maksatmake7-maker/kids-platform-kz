RusLesson.run({
 "key": "bilim_eng4-be_lesson_v1",
 "film": "eng4-be",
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
  "title": "I am, you are, he is",
  "goal": "рассказываем о себе и других: имя, возраст, страна и профессия.",
  "html": "<table class=\"t\"><tr><th>English</th><th>По-русски</th><th>Тема</th></tr><tr><td class=\"l\">teacher</td><td>учитель</td><td>Профессии</td></tr><tr><td class=\"l\">doctor</td><td>врач</td><td>Профессии</td></tr><tr><td class=\"l\">driver</td><td>водитель</td><td>Профессии</td></tr><tr><td class=\"l\">cook</td><td>повар</td><td>Профессии</td></tr><tr><td class=\"l\">Kazakhstan</td><td>Казахстан</td><td>Страны</td></tr><tr><td class=\"l\">Russia</td><td>Россия</td><td>Страны</td></tr><tr><td class=\"l\">China</td><td>Китай</td><td>Страны</td></tr><tr><td class=\"l\">England</td><td>Англия</td><td>Страны</td></tr><tr><td class=\"l\">happy</td><td>счастливый</td><td>Как ты себя чувствуешь</td></tr><tr><td class=\"l\">sad</td><td>грустный</td><td>Как ты себя чувствуешь</td></tr><tr><td class=\"l\">tired</td><td>усталый</td><td>Как ты себя чувствуешь</td></tr><tr><td class=\"l\">hungry</td><td>голодный</td><td>Как ты себя чувствуешь</td></tr></table>"
 },
 "sort": {
  "title": "Разложи слова по темам",
  "skill": "conc",
  "cols": [
   {
    "id": 1,
    "label": "Профессии",
    "why": "слова на тему «Профессии»"
   },
   {
    "id": 2,
    "label": "Страны",
    "why": "слова на тему «Страны»"
   },
   {
    "id": 3,
    "label": "Как ты себя чувствуешь",
    "why": "слова на тему «Как ты себя чувствуешь»"
   }
  ],
  "items": [
   [
    "teacher",
    1
   ],
   [
    "doctor",
    1
   ],
   [
    "driver",
    1
   ],
   [
    "cook",
    1
   ],
   [
    "Kazakhstan",
    2
   ],
   [
    "Russia",
    2
   ],
   [
    "China",
    2
   ],
   [
    "England",
    2
   ],
   [
    "happy",
    3
   ],
   [
    "sad",
    3
   ],
   [
    "tired",
    3
   ],
   [
    "hungry",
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
     "С «he» говорим «are».",
     0,
     "He is."
    ],
    [
     "С «I» говорим «am».",
     1
    ],
    [
     "С «they» говорим «are».",
     1
    ],
    [
     "«She is» значит «Она есть, она».",
     1
    ]
   ],
   [
    [
     "«I am nine» значит «Мне девять лет».",
     1
    ],
    [
     "Вопрос: «Is you ready?»",
     0,
     "Are you ready?"
    ],
    [
     "С «I» говорим «am».",
     1
    ],
    [
     "С «they» говорим «are».",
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
    "q": "Я Айдар — I ___ Aidar.",
    "opts": [
     [
      "a",
      "am"
     ],
     [
      "b",
      "is"
     ],
     [
      "c",
      "are"
     ]
    ],
    "a": "a",
    "expl": "С I говорим am."
   },
   {
    "q": "Он мой друг — He ___ my friend.",
    "opts": [
     [
      "a",
      "am"
     ],
     [
      "b",
      "is"
     ],
     [
      "c",
      "are"
     ]
    ],
    "a": "b",
    "expl": "С he, she, it говорим is."
   },
   {
    "q": "Мы из Казахстана — We ___ from Kazakhstan.",
    "opts": [
     [
      "a",
      "is"
     ],
     [
      "b",
      "am"
     ],
     [
      "c",
      "are"
     ]
    ],
    "a": "c",
    "expl": "С we, you, they говорим are."
   },
   {
    "q": "Они учителя — They ___ teachers.",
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
    "expl": "С they говорим are."
   },
   {
    "q": "Как сказать: «Мне девять»?",
    "opts": [
     [
      "a",
      "I nine am."
     ],
     [
      "b",
      "I am nine."
     ],
     [
      "c",
      "Am I nine."
     ]
    ],
    "a": "b",
    "expl": "Сначала I, потом am."
   },
   {
    "q": "Как сказать: «Она учитель»?",
    "opts": [
     [
      "a",
      "She a teacher is."
     ],
     [
      "b",
      "Is she a teacher."
     ],
     [
      "c",
      "She is a teacher."
     ]
    ],
    "a": "c",
    "expl": "She is + кто она."
   },
   {
    "q": "Как сказать: «Ты готов»?",
    "opts": [
     [
      "a",
      "Are you ready?"
     ],
     [
      "b",
      "You are ready?"
     ],
     [
      "c",
      "Ready are you?"
     ]
    ],
    "a": "a",
    "expl": "Вопрос: Are + кто + какой."
   },
   {
    "q": "Как сказать: «Они из Китая»?",
    "opts": [
     [
      "a",
      "They from China are."
     ],
     [
      "b",
      "They are from China."
     ],
     [
      "c",
      "Are they from China."
     ]
    ],
    "a": "b",
    "expl": "They are + откуда."
   }
  ]
 }
});
