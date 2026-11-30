RusLesson.run({
 "key": "bilim_eng4-plural_lesson_v1",
 "film": "eng4-plural",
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
  "title": "One or many? Единственное и множественное",
  "goal": "одна вещь и много вещей: books, boxes, children; a, an, the; Aidar’s book.",
  "html": "<table class=\"t\"><tr><th>English</th><th>По-русски</th><th>Тема</th></tr><tr><td class=\"l\">book</td><td>книга</td><td>Окончание -s</td></tr><tr><td class=\"l\">pen</td><td>ручка</td><td>Окончание -s</td></tr><tr><td class=\"l\">cat</td><td>кошка</td><td>Окончание -s</td></tr><tr><td class=\"l\">bag</td><td>сумка</td><td>Окончание -s</td></tr><tr><td class=\"l\">box</td><td>коробка</td><td>Окончание -es</td></tr><tr><td class=\"l\">bus</td><td>автобус</td><td>Окончание -es</td></tr><tr><td class=\"l\">watch</td><td>часы</td><td>Окончание -es</td></tr><tr><td class=\"l\">dish</td><td>тарелка</td><td>Окончание -es</td></tr><tr><td class=\"l\">child</td><td>ребёнок (children)</td><td>Особые формы</td></tr><tr><td class=\"l\">man</td><td>мужчина (men)</td><td>Особые формы</td></tr><tr><td class=\"l\">woman</td><td>женщина (women)</td><td>Особые формы</td></tr><tr><td class=\"l\">foot</td><td>ступня (feet)</td><td>Особые формы</td></tr></table>"
 },
 "sort": {
  "title": "Разложи слова по темам",
  "skill": "conc",
  "cols": [
   {
    "id": 1,
    "label": "Окончание -s",
    "why": "слова на тему «Окончание -s»"
   },
   {
    "id": 2,
    "label": "Окончание -es",
    "why": "слова на тему «Окончание -es»"
   },
   {
    "id": 3,
    "label": "Особые формы",
    "why": "слова на тему «Особые формы»"
   }
  ],
  "items": [
   [
    "book",
    1
   ],
   [
    "pen",
    1
   ],
   [
    "cat",
    1
   ],
   [
    "bag",
    1
   ],
   [
    "box",
    2
   ],
   [
    "bus",
    2
   ],
   [
    "watch",
    2
   ],
   [
    "dish",
    2
   ],
   [
    "child",
    3
   ],
   [
    "man",
    3
   ],
   [
    "woman",
    3
   ],
   [
    "foot",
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
     "«a» ставим перед гласным звуком.",
     0,
     "Перед гласным — an."
    ],
    [
     "«an» ставим перед гласным звуком.",
     1
    ],
    [
     "Множественное от «box» — «boxes».",
     1
    ],
    [
     "«Aidar’s book» значит «книга Айдара».",
     1
    ]
   ],
   [
    [
     "Множественное от «man» — «men».",
     1
    ],
    [
     "Множественное от «child» — «childs».",
     0,
     "Child — children."
    ],
    [
     "«an» ставим перед гласным звуком.",
     1
    ],
    [
     "Множественное от «box» — «boxes».",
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
    "q": "Три книги — Three ___.",
    "opts": [
     [
      "a",
      "books"
     ],
     [
      "b",
      "book"
     ],
     [
      "c",
      "bookes"
     ]
    ],
    "a": "a",
    "expl": "Когда много, добавляем -s."
   },
   {
    "q": "Две коробки — Two ___.",
    "opts": [
     [
      "a",
      "boxs"
     ],
     [
      "b",
      "boxes"
     ],
     [
      "c",
      "box"
     ]
    ],
    "a": "b",
    "expl": "После x, s, ch, sh добавляем -es."
   },
   {
    "q": "У меня есть яблоко — I have ___ apple.",
    "opts": [
     [
      "a",
      "a"
     ],
     [
      "b",
      "the"
     ],
     [
      "c",
      "an"
     ]
    ],
    "a": "c",
    "expl": "Перед гласным звуком ставим an."
   },
   {
    "q": "Это книга Айдара — This is ___ book.",
    "opts": [
     [
      "a",
      "Aidar’s"
     ],
     [
      "b",
      "Aidars"
     ],
     [
      "c",
      "Aidars’"
     ]
    ],
    "a": "a",
    "expl": "Принадлежность: имя + ’s."
   },
   {
    "q": "Как сказать: «У меня две книги»?",
    "opts": [
     [
      "a",
      "I have two book."
     ],
     [
      "b",
      "I have two books."
     ],
     [
      "c",
      "I two have books."
     ]
    ],
    "a": "b",
    "expl": "Когда много, добавляем -s."
   },
   {
    "q": "Как сказать: «Это сумка Айдара»?",
    "opts": [
     [
      "a",
      "It is Aidars bag."
     ],
     [
      "b",
      "It Aidar’s is bag."
     ],
     [
      "c",
      "It is Aidar’s bag."
     ]
    ],
    "a": "c",
    "expl": "Принадлежность: имя + ’s."
   },
   {
    "q": "Как сказать: «Здесь три коробки»?",
    "opts": [
     [
      "a",
      "There are three boxes."
     ],
     [
      "b",
      "There are three boxs."
     ],
     [
      "c",
      "There three are boxes."
     ]
    ],
    "a": "a",
    "expl": "После x ставим -es."
   },
   {
    "q": "Как сказать: «У меня есть яблоко»?",
    "opts": [
     [
      "a",
      "I have a apple."
     ],
     [
      "b",
      "I have an apple."
     ],
     [
      "c",
      "I an have apple."
     ]
    ],
    "a": "b",
    "expl": "Перед гласным — an."
   }
  ]
 }
});
