RusLesson.run({
 "key": "bilim_eng4-hobby_lesson_v1",
 "film": "eng4-hobby",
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
  "title": "Hobbies — увлечения",
  "goal": "рассказываем об увлечениях: I like reading, I go swimming, I use a book to learn.",
  "html": "<table class=\"t\"><tr><th>English</th><th>По-русски</th><th>Тема</th></tr><tr><td class=\"l\">reading</td><td>чтение</td><td>Занятия</td></tr><tr><td class=\"l\">drawing</td><td>рисование</td><td>Занятия</td></tr><tr><td class=\"l\">swimming</td><td>плавание</td><td>Занятия</td></tr><tr><td class=\"l\">dancing</td><td>танцы</td><td>Занятия</td></tr><tr><td class=\"l\">football</td><td>футбол</td><td>Спорт</td></tr><tr><td class=\"l\">tennis</td><td>теннис</td><td>Спорт</td></tr><tr><td class=\"l\">chess</td><td>шахматы</td><td>Спорт</td></tr><tr><td class=\"l\">volleyball</td><td>волейбол</td><td>Спорт</td></tr><tr><td class=\"l\">like</td><td>нравится</td><td>Нравится</td></tr><tr><td class=\"l\">love</td><td>обожаю</td><td>Нравится</td></tr><tr><td class=\"l\">enjoy</td><td>получаю удовольствие</td><td>Нравится</td></tr><tr><td class=\"l\">hate</td><td>ненавижу</td><td>Нравится</td></tr></table>"
 },
 "sort": {
  "title": "Разложи слова по темам",
  "skill": "conc",
  "cols": [
   {
    "id": 1,
    "label": "Занятия",
    "why": "слова на тему «Занятия»"
   },
   {
    "id": 2,
    "label": "Спорт",
    "why": "слова на тему «Спорт»"
   },
   {
    "id": 3,
    "label": "Нравится",
    "why": "слова на тему «Нравится»"
   }
  ],
  "items": [
   [
    "reading",
    1
   ],
   [
    "drawing",
    1
   ],
   [
    "swimming",
    1
   ],
   [
    "dancing",
    1
   ],
   [
    "football",
    2
   ],
   [
    "tennis",
    2
   ],
   [
    "chess",
    2
   ],
   [
    "volleyball",
    2
   ],
   [
    "like",
    3
   ],
   [
    "love",
    3
   ],
   [
    "enjoy",
    3
   ],
   [
    "hate",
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
     "«hate» значит «обожаю».",
     0,
     "Hate — ненавижу; love — обожаю."
    ],
    [
     "После «like» глагол ставим с «-ing»: «I like swimming».",
     1
    ],
    [
     "«go swimming» значит «ходить плавать».",
     1
    ],
    [
     "«would like» значит «хотел бы».",
     1
    ]
   ],
   [
    [
     "«I want to play» — правильно.",
     1
    ],
    [
     "«enjoy» значит «ненавижу».",
     0,
     "Enjoy — получаю удовольствие."
    ],
    [
     "После «like» глагол ставим с «-ing»: «I like swimming».",
     1
    ],
    [
     "«go swimming» значит «ходить плавать».",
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
    "q": "Я люблю читать — I like ___.",
    "opts": [
     [
      "a",
      "reading"
     ],
     [
      "b",
      "read"
     ],
     [
      "c",
      "reads"
     ]
    ],
    "a": "a",
    "expl": "После like глагол с -ing."
   },
   {
    "q": "Она любит танцевать — She ___ dancing.",
    "opts": [
     [
      "a",
      "like"
     ],
     [
      "b",
      "likes"
     ],
     [
      "c",
      "liking"
     ]
    ],
    "a": "b",
    "expl": "С she — likes."
   },
   {
    "q": "Мы любим плавать — We ___ swimming.",
    "opts": [
     [
      "a",
      "likes"
     ],
     [
      "b",
      "liking"
     ],
     [
      "c",
      "like"
     ]
    ],
    "a": "c",
    "expl": "С we — like."
   },
   {
    "q": "Я хожу плавать — I go ___.",
    "opts": [
     [
      "a",
      "swimming"
     ],
     [
      "b",
      "swim"
     ],
     [
      "c",
      "swims"
     ]
    ],
    "a": "a",
    "expl": "Go + глагол с -ing."
   },
   {
    "q": "Как сказать: «Я люблю читать»?",
    "opts": [
     [
      "a",
      "I reading like."
     ],
     [
      "b",
      "I like reading."
     ],
     [
      "c",
      "I like read."
     ]
    ],
    "a": "b",
    "expl": "I like + глагол с -ing."
   },
   {
    "q": "Как сказать: «Она ходит плавать»?",
    "opts": [
     [
      "a",
      "She go swimming."
     ],
     [
      "b",
      "She goes swim."
     ],
     [
      "c",
      "She goes swimming."
     ]
    ],
    "a": "c",
    "expl": "She goes + глагол с -ing."
   },
   {
    "q": "Как сказать: «Он хочет играть»?",
    "opts": [
     [
      "a",
      "He wants to play."
     ],
     [
      "b",
      "He wants play."
     ],
     [
      "c",
      "He want to play."
     ]
    ],
    "a": "a",
    "expl": "Wants + to + глагол."
   },
   {
    "q": "Как сказать: «Мы любим танцевать»?",
    "opts": [
     [
      "a",
      "We enjoy dance."
     ],
     [
      "b",
      "We enjoy dancing."
     ],
     [
      "c",
      "We dancing enjoy."
     ]
    ],
    "a": "b",
    "expl": "Enjoy + глагол с -ing."
   }
  ]
 }
});
