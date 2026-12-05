RusLesson.run({
 "key": "bilim_eng3_m2-check_v1",
 "film": "eng3-m2-check",
 "skills": {
  "know": "Знание правила",
  "calc": "Применение правила"
 },
 "tips": {
  "know": "шаг 1 «Разбор» и видео",
  "calc": "шаги «Впиши» и «Сортировка»"
 },
 "intro": {
  "title": "My school: повторение и проверка",
  "goal": "повторить модуль «Школа»: команды, вещи, this/that, I've got, in/on/under, числа до 20",
  "html": "<div class=\"rule\"><b>Запомни:</b><ul><li>Команды: Stand up, Sit down, Open your book</li><li>Вещи: pen, pencil, ruler, rubber, book, bag; a/an</li><li>What's this? This/that, these/those; I've got / I haven't got</li><li>in, on, under; числа 11–20; There is / There are</li></ul></div>"
 },
 "sort": {
  "title": "Куда относится?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Команды",
    "why": "Команды"
   },
   {
    "id": 2,
    "label": "Вещи в сумке",
    "why": "Вещи в сумке"
   },
   {
    "id": 3,
    "label": "Где это?",
    "why": "Где это?"
   }
  ],
  "items": [
   [
    "Stand up!",
    1
   ],
   [
    "Sit down!",
    1
   ],
   [
    "pen",
    2
   ],
   [
    "ruler",
    2
   ],
   [
    "rubber",
    2
   ],
   [
    "in",
    3
   ],
   [
    "on",
    3
   ],
   [
    "under",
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
    "Что значит Close your book? (по-русски)",
    [
     "закрой книгу",
     "закрой свою книгу"
    ],
    "Close your book — «Закрой книгу»."
   ],
   [
    "Впиши a или an: It's ___ orange.",
    [
     "an"
    ],
    "Orange начинается с гласного звука, значит an."
   ],
   [
    "Что значит I haven't got a pen? (по-русски)",
    [
     "у меня нет ручки"
    ],
    "Haven't got — «нет»."
   ],
   [
    "Впиши слово: The book is ____ the desk. (на)",
    [
     "on"
    ],
    "На — on."
   ],
   [
    "Какая цифра у слова fifteen? (цифрами)",
    [
     "15"
    ],
    "Fifteen — это 15."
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
     "Stand up значит «встань»",
     1
    ],
    [
     "Under значит «на»",
     0,
     "Under — «под»"
    ],
    [
     "Pen значит «ручка»",
     1
    ]
   ],
   [
    [
     "There are ten desks — «Есть десять парт»",
     1
    ],
    [
     "These are books — «Эти — книги»",
     1
    ],
    [
     "I've got значит «у меня нет»",
     0,
     "I've got — «у меня есть»"
    ]
   ]
  ]
 },
 "write": {
  "task": "Расскажи по-английски о своём классе или сумке в трёх фразах: что у тебя есть, где лежит и сколько. Можно добавить перевод.",
  "ph": "Запиши решение и ответ",
  "sample": "I've got a pen and a book. The book is in my bag. There are fifteen desks in my class. — У меня есть ручка и книга. Книга в моей сумке. В моём классе пятнадцать парт.",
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
    "q": "Как сказать «Открой книгу»?",
    "opts": [
     [
      "a",
      "Open your book."
     ],
     [
      "b",
      "Close your book."
     ],
     [
      "c",
      "Stand up."
     ]
    ],
    "a": "a",
    "expl": "Open your book."
   },
   {
    "q": "Что значит These are books?",
    "opts": [
     [
      "a",
      "Это книги."
     ],
     [
      "b",
      "Это книга."
     ],
     [
      "c",
      "Где книги?"
     ]
    ],
    "a": "a",
    "expl": "These are books — «Эти — книги»."
   },
   {
    "q": "Как сказать «У меня есть ручка»?",
    "opts": [
     [
      "a",
      "I've got a pen."
     ],
     [
      "b",
      "I haven't got a pen."
     ],
     [
      "c",
      "I'm a pen."
     ]
    ],
    "a": "a",
    "expl": "I've got a pen."
   },
   {
    "q": "Что значит under?",
    "opts": [
     [
      "a",
      "под"
     ],
     [
      "b",
      "на"
     ],
     [
      "c",
      "в"
     ]
    ],
    "a": "a",
    "expl": "Under — «под»."
   },
   {
    "q": "Как сказать «Есть двенадцать парт»?",
    "opts": [
     [
      "a",
      "There are twelve desks."
     ],
     [
      "b",
      "There is twelve desks."
     ],
     [
      "c",
      "Twelve desks is."
     ]
    ],
    "a": "a",
    "expl": "Парт много — There are."
   }
  ]
 }
});
