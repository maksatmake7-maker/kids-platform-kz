RusLesson.run({
 "key": "bilim_eng4-this_lesson_v1",
 "film": "eng4-this",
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
  "title": "This, that, these, those",
  "goal": "показываем на предметы и заменяем имена словами I, you, he, she, it, we, they.",
  "html": "<table class=\"t\"><tr><th>English</th><th>По-русски</th><th>Тема</th></tr><tr><td class=\"l\">I</td><td>я</td><td>Кто (подлежащее)</td></tr><tr><td class=\"l\">you</td><td>ты, вы</td><td>Кто (подлежащее)</td></tr><tr><td class=\"l\">he</td><td>он</td><td>Кто (подлежащее)</td></tr><tr><td class=\"l\">she</td><td>она</td><td>Кто (подлежащее)</td></tr><tr><td class=\"l\">me</td><td>меня, мне</td><td>Кого, кому</td></tr><tr><td class=\"l\">you</td><td>тебя, тебе</td><td>Кого, кому</td></tr><tr><td class=\"l\">him</td><td>его, ему</td><td>Кого, кому</td></tr><tr><td class=\"l\">her</td><td>её, ей</td><td>Кого, кому</td></tr><tr><td class=\"l\">my</td><td>мой</td><td>Чей: мой, твой</td></tr><tr><td class=\"l\">your</td><td>твой</td><td>Чей: мой, твой</td></tr><tr><td class=\"l\">his</td><td>его</td><td>Чей: мой, твой</td></tr><tr><td class=\"l\">her</td><td>её</td><td>Чей: мой, твой</td></tr></table>"
 },
 "sort": {
  "title": "Разложи слова по темам",
  "skill": "conc",
  "cols": [
   {
    "id": 1,
    "label": "Кто (подлежащее)",
    "why": "слова на тему «Кто (подлежащее)»"
   },
   {
    "id": 2,
    "label": "Кого, кому",
    "why": "слова на тему «Кого, кому»"
   },
   {
    "id": 3,
    "label": "Чей: мой, твой",
    "why": "слова на тему «Чей: мой, твой»"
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
    "he",
    1
   ],
   [
    "she",
    1
   ],
   [
    "me",
    2
   ],
   [
    "you (тебя, тебе)",
    2
   ],
   [
    "him",
    2
   ],
   [
    "her (её, ей)",
    2
   ],
   [
    "my",
    3
   ],
   [
    "your",
    3
   ],
   [
    "his",
    3
   ],
   [
    "her",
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
     "«Those» — это один предмет.",
     0,
     "Those — те (много)."
    ],
    [
     "«This» — этот предмет рядом.",
     1
    ],
    [
     "«me» значит «меня, мне».",
     1
    ],
    [
     "«mine» значит «мой» (без слова после).",
     1
    ]
   ],
   [
    [
     "«This» — этот предмет рядом.",
     1
    ],
    [
     "После глагола ставим «they».",
     0,
     "После глагола — them."
    ],
    [
     "«me» значит «меня, мне».",
     1
    ],
    [
     "«mine» значит «мой» (без слова после).",
     1
    ]
   ],
   [
    [
     "«This» — этот предмет рядом.",
     1
    ],
    [
     "«me» значит «меня, мне».",
     1
    ],
    [
     "«your» и «yours» — одно и то же.",
     0,
     "Your book / the book is yours."
    ],
    [
     "«mine» значит «мой» (без слова после).",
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
    "q": "Это мой карандаш (рядом) — ___ is my pencil.",
    "opts": [
     [
      "a",
      "This"
     ],
     [
      "b",
      "These"
     ],
     [
      "c",
      "Those"
     ]
    ],
    "a": "a",
    "expl": "This — этот (один рядом)."
   },
   {
    "q": "Те дома далеко — ___ houses are far.",
    "opts": [
     [
      "a",
      "This"
     ],
     [
      "b",
      "Those"
     ],
     [
      "c",
      "That"
     ]
    ],
    "a": "b",
    "expl": "Those — те (много, далеко)."
   },
   {
    "q": "Эти книги интересные — ___ books are interesting.",
    "opts": [
     [
      "a",
      "This"
     ],
     [
      "b",
      "That"
     ],
     [
      "c",
      "These"
     ]
    ],
    "a": "c",
    "expl": "These — эти (много, рядом)."
   },
   {
    "q": "Дай мне, пожалуйста, эту ручку — Give ___ the pen, please.",
    "opts": [
     [
      "a",
      "me"
     ],
     [
      "b",
      "I"
     ],
     [
      "c",
      "my"
     ]
    ],
    "a": "a",
    "expl": "После глагола — me (меня, мне)."
   },
   {
    "q": "Как сказать: «Это мой карандаш»?",
    "opts": [
     [
      "a",
      "This my is pencil."
     ],
     [
      "b",
      "This is my pencil."
     ],
     [
      "c",
      "Is this my pencil."
     ]
    ],
    "a": "b",
    "expl": "This is + что это."
   },
   {
    "q": "Как сказать: «Те книги мои»?",
    "opts": [
     [
      "a",
      "Those are mine books."
     ],
     [
      "b",
      "Mine those books are."
     ],
     [
      "c",
      "Those books are mine."
     ]
    ],
    "a": "c",
    "expl": "Предмет + are + чьи."
   },
   {
    "q": "Как сказать: «Дай мне ручку»?",
    "opts": [
     [
      "a",
      "Give me the pen."
     ],
     [
      "b",
      "Give I the pen."
     ],
     [
      "c",
      "Me give the pen."
     ]
    ],
    "a": "a",
    "expl": "Give me + что."
   },
   {
    "q": "Как сказать: «Та сумка твоя»?",
    "opts": [
     [
      "a",
      "That is bag yours?"
     ],
     [
      "b",
      "Is that bag yours?"
     ],
     [
      "c",
      "Yours that bag is?"
     ]
    ],
    "a": "b",
    "expl": "Вопрос: Is + предмет + чей."
   }
  ]
 }
});
