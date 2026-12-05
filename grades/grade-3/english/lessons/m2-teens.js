RusLesson.run({
 "key": "bilim_eng3_m2-teens_v1",
 "film": "eng3-m2-teens",
 "skills": {
  "know": "Знание правила",
  "calc": "Применение правила"
 },
 "tips": {
  "know": "шаг 1 «Разбор» и видео",
  "calc": "шаги «Впиши» и «Сортировка»"
 },
 "intro": {
  "title": "Numbers 11–20 и There is, There are",
  "goal": "считать от 11 до 20 и говорить, сколько предметов в классе: There is, There are",
  "html": "<div class=\"rule\"><b>Запомни:</b><ul><li>11 eleven, 12 twelve, 13 thirteen, 14 fourteen, 15 fifteen</li><li>16 sixteen, 17 seventeen, 18 eighteen, 19 nineteen, 20 twenty</li><li>There is a book. — «Есть (одна) книга». There are ten pens. — «Есть десять ручек»</li><li>Один предмет — There is. Много предметов — There are</li></ul></div>"
 },
 "sort": {
  "title": "Какое это число?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "От 11 до 14",
    "why": "От 11 до 14"
   },
   {
    "id": 2,
    "label": "От 15 до 20",
    "why": "От 15 до 20"
   }
  ],
  "items": [
   [
    "eleven",
    1
   ],
   [
    "twelve",
    1
   ],
   [
    "thirteen",
    1
   ],
   [
    "fourteen",
    1
   ],
   [
    "fifteen",
    2
   ],
   [
    "eighteen",
    2
   ],
   [
    "nineteen",
    2
   ],
   [
    "twenty",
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
    "Какая цифра у слова twelve? (цифрами)",
    [
     "12"
    ],
    "Twelve — это 12."
   ],
   [
    "Какая цифра у слова seventeen? (цифрами)",
    [
     "17"
    ],
    "Seventeen — это 17."
   ],
   [
    "Как по-английски цифра 20? (словом)",
    [
     "twenty"
    ],
    "20 — twenty."
   ],
   [
    "Впиши is или are: There ____ a board. (одна доска)",
    [
     "is"
    ],
    "Доска одна — There is."
   ],
   [
    "Впиши is или are: There ____ ten desks. (десять парт)",
    [
     "are"
    ],
    "Парт много — There are."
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
     "Eleven — это 11",
     1
    ],
    [
     "Sixteen — это 15",
     0,
     "Sixteen — это 16, а fifteen — 15"
    ],
    [
     "Twenty — это 20",
     1
    ]
   ],
   [
    [
     "There is a book — «Есть одна книга»",
     1
    ],
    [
     "There are ten pens — «Есть десять ручек»",
     1
    ],
    [
     "There is ten desks",
     0,
     "Парт много, поэтому There are ten desks"
    ]
   ]
  ]
 },
 "write": {
  "task": "Напиши по-английски две фразы о своём классе: что там есть (There is / There are) и сколько. Можно добавить перевод.",
  "ph": "Запиши решение и ответ",
  "sample": "There is a board. There are twelve desks. — Есть доска. Есть двенадцать парт.",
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
    "q": "Как по-английски 13?",
    "opts": [
     [
      "a",
      "thirteen"
     ],
     [
      "b",
      "thirty"
     ],
     [
      "c",
      "fourteen"
     ]
    ],
    "a": "a",
    "expl": "13 — thirteen."
   },
   {
    "q": "Какая цифра у слова eighteen?",
    "opts": [
     [
      "a",
      "18"
     ],
     [
      "b",
      "8"
     ],
     [
      "c",
      "80"
     ]
    ],
    "a": "a",
    "expl": "Eighteen — 18."
   },
   {
    "q": "Как сказать «Есть книга»?",
    "opts": [
     [
      "a",
      "There is a book."
     ],
     [
      "b",
      "There are a book."
     ],
     [
      "c",
      "There am a book."
     ]
    ],
    "a": "a",
    "expl": "Одна книга — There is."
   },
   {
    "q": "Как сказать «Есть двадцать стульев»?",
    "opts": [
     [
      "a",
      "There are twenty chairs."
     ],
     [
      "b",
      "There is twenty chairs."
     ],
     [
      "c",
      "There twenty chairs."
     ]
    ],
    "a": "a",
    "expl": "Стульев много — There are."
   },
   {
    "q": "Какое число после nineteen?",
    "opts": [
     [
      "a",
      "twenty"
     ],
     [
      "b",
      "eighteen"
     ],
     [
      "c",
      "seventeen"
     ]
    ],
    "a": "a",
    "expl": "После 19 идёт 20 — twenty."
   }
  ]
 }
});
