RusLesson.run({
 "key": "bilim_eng3_m7-numbers_v1",
 "film": "eng3-m7-numbers",
 "skills": {
  "know": "Знание правила",
  "calc": "Применение правила"
 },
 "tips": {
  "know": "шаг 1 «Разбор» и видео",
  "calc": "шаги «Впиши» и «Сортировка»"
 },
 "intro": {
  "title": "Numbers 20–100: большие числа",
  "goal": "считать от двадцати до ста и говорить, сколько зданий в городе",
  "html": "<div class=\"rule\"><b>Запомни:</b><ul><li>20 twenty, 30 thirty, 40 forty, 50 fifty, 60 sixty, 70 seventy, 80 eighty, 90 ninety, 100 a hundred</li><li>21 twenty-one, 22 twenty-two, 35 thirty-five, 68 sixty-eight</li><li>Складываем: twenty + four = twenty-four. Пишем через дефис</li><li>There are twenty-four museums in the town. — «В городе двадцать четыре музея»</li></ul></div>"
 },
 "sort": {
  "title": "Какое это число?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "От 20 до 40",
    "why": "От 20 до 40"
   },
   {
    "id": 2,
    "label": "От 50 до 100",
    "why": "От 50 до 100"
   }
  ],
  "items": [
   [
    "twenty",
    1
   ],
   [
    "twenty-four",
    1
   ],
   [
    "thirty",
    1
   ],
   [
    "forty",
    1
   ],
   [
    "fifty",
    2
   ],
   [
    "seventy",
    2
   ],
   [
    "ninety",
    2
   ],
   [
    "a hundred",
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
    "Какая цифра у слова thirty? (цифрами)",
    [
     "30"
    ],
    "Thirty — 30."
   ],
   [
    "Какая цифра у слова sixty? (цифрами)",
    [
     "60"
    ],
    "Sixty — 60."
   ],
   [
    "Как по-английски 40? (словом)",
    [
     "forty"
    ],
    "40 — forty."
   ],
   [
    "Как по-английски 80? (словом)",
    [
     "eighty"
    ],
    "80 — eighty."
   ],
   [
    "Какая цифра у слова twenty-four? (цифрами)",
    [
     "24"
    ],
    "Twenty-four — 24."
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
     "Forty — это 40",
     1
    ],
    [
     "Fifty — это 15",
     0,
     "Fifty — это 50, а fifteen — 15"
    ],
    [
     "Ninety — это 90",
     1
    ]
   ],
   [
    [
     "Twenty-one — это 21",
     1
    ],
    [
     "A hundred — это 100",
     1
    ],
    [
     "Seventy — это 17",
     0,
     "Seventy — 70, а seventeen — 17"
    ]
   ]
  ]
 },
 "write": {
  "task": "Напиши по-английски, сколько парт или стульев в твоём классе (числом от 20 до 100). Можно добавить перевод.",
  "ph": "Запиши решение и ответ",
  "sample": "There are thirty-two desks in my class. — В моём классе тридцать две парты.",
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
    "q": "Как по-английски 50?",
    "opts": [
     [
      "a",
      "fifty"
     ],
     [
      "b",
      "fifteen"
     ],
     [
      "c",
      "fifth"
     ]
    ],
    "a": "a",
    "expl": "50 — fifty."
   },
   {
    "q": "Какая цифра у слова ninety?",
    "opts": [
     [
      "a",
      "90"
     ],
     [
      "b",
      "19"
     ],
     [
      "c",
      "99"
     ]
    ],
    "a": "a",
    "expl": "Ninety — 90."
   },
   {
    "q": "Как по-английски 35?",
    "opts": [
     [
      "a",
      "thirty-five"
     ],
     [
      "b",
      "fifty-three"
     ],
     [
      "c",
      "thirteen-five"
     ]
    ],
    "a": "a",
    "expl": "35 — thirty-five."
   },
   {
    "q": "Какое число идёт после ninety-nine?",
    "opts": [
     [
      "a",
      "a hundred"
     ],
     [
      "b",
      "a thousand"
     ],
     [
      "c",
      "ninety"
     ]
    ],
    "a": "a",
    "expl": "После 99 идёт 100."
   },
   {
    "q": "Что значит sixty-eight?",
    "opts": [
     [
      "a",
      "68"
     ],
     [
      "b",
      "86"
     ],
     [
      "c",
      "16"
     ]
    ],
    "a": "a",
    "expl": "Sixty-eight — 68."
   }
  ]
 }
});
