RusLesson.run({
 "key": "bilim_eng3_m3-days_v1",
 "film": "eng3-m3-days",
 "skills": {
  "know": "Знание правила",
  "calc": "Применение правила"
 },
 "tips": {
  "know": "шаг 1 «Разбор» и видео",
  "calc": "шаги «Впиши» и «Сортировка»"
 },
 "intro": {
  "title": "Days and time: дни недели и время",
  "goal": "называть дни недели, время по часам (o'clock) и рассказывать, во сколько встаёшь",
  "html": "<div class=\"rule\"><b>Запомни:</b><ul><li>Monday — понедельник, Tuesday — вторник, Wednesday — среда, Thursday — четверг, Friday — пятница, Saturday — суббота, Sunday — воскресенье</li><li>What's the time? — «Который час?». It's three o'clock. — «Три часа»</li><li>get up — «вставать», go to school — «идти в школу», go to bed — «ложиться спать»</li><li>I get up at seven o'clock. — «Я встаю в семь часов»</li></ul></div>"
 },
 "sort": {
  "title": "Что это?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Дни недели",
    "why": "Дни недели"
   },
   {
    "id": 2,
    "label": "Мой день",
    "why": "Мой день"
   },
   {
    "id": 3,
    "label": "Время",
    "why": "Время"
   }
  ],
  "items": [
   [
    "Monday",
    1
   ],
   [
    "Friday",
    1
   ],
   [
    "Sunday",
    1
   ],
   [
    "get up",
    2
   ],
   [
    "go to school",
    2
   ],
   [
    "go to bed",
    2
   ],
   [
    "three o'clock",
    3
   ],
   [
    "seven o'clock",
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
    "Что значит Monday? (по-русски)",
    [
     "понедельник"
    ],
    "Monday — «понедельник»."
   ],
   [
    "Что значит Sunday? (по-русски)",
    [
     "воскресенье"
    ],
    "Sunday — «воскресенье»."
   ],
   [
    "Что значит get up? (по-русски)",
    [
     "вставать",
     "встать"
    ],
    "Get up — «вставать»."
   ],
   [
    "Что значит It's three o'clock? (по-русски)",
    [
     "три часа",
     "сейчас три часа"
    ],
    "It's three o'clock — «Три часа»."
   ],
   [
    "Впиши слово: What time do you get ____? (вставать)",
    [
     "up"
    ],
    "Get up — «вставать»."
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
     "Monday — понедельник",
     1
    ],
    [
     "Friday — суббота",
     0,
     "Friday — пятница, суббота — Saturday"
    ],
    [
     "Sunday — воскресенье",
     1
    ]
   ],
   [
    [
     "Get up значит «вставать»",
     1
    ],
    [
     "Go to bed значит «идти в школу»",
     0,
     "Go to bed — «ложиться спать»"
    ],
    [
     "It's five o'clock значит «Пять часов»",
     1
    ]
   ]
  ]
 },
 "write": {
  "task": "Напиши по-английски, во сколько ты встаёшь и во сколько идёшь в школу. Можно добавить перевод.",
  "ph": "Запиши решение и ответ",
  "sample": "I get up at seven o'clock. I go to school at eight o'clock. — Я встаю в семь часов. Я иду в школу в восемь часов.",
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
    "q": "Как по-английски «пятница»?",
    "opts": [
     [
      "a",
      "Friday"
     ],
     [
      "b",
      "Monday"
     ],
     [
      "c",
      "Thursday"
     ]
    ],
    "a": "a",
    "expl": "Пятница — Friday."
   },
   {
    "q": "Что значит go to bed?",
    "opts": [
     [
      "a",
      "ложиться спать"
     ],
     [
      "b",
      "идти в школу"
     ],
     [
      "c",
      "вставать"
     ]
    ],
    "a": "a",
    "expl": "Go to bed — ложиться спать."
   },
   {
    "q": "Как спросить «Который час?»",
    "opts": [
     [
      "a",
      "What's the time?"
     ],
     [
      "b",
      "How old are you?"
     ],
     [
      "c",
      "Where is it?"
     ]
    ],
    "a": "a",
    "expl": "What's the time?"
   },
   {
    "q": "Как сказать «Я встаю в семь часов»?",
    "opts": [
     [
      "a",
      "I get up at seven o'clock."
     ],
     [
      "b",
      "I go up seven."
     ],
     [
      "c",
      "I get seven."
     ]
    ],
    "a": "a",
    "expl": "I get up at seven o'clock."
   },
   {
    "q": "Какие дни — выходные?",
    "opts": [
     [
      "a",
      "Saturday and Sunday"
     ],
     [
      "b",
      "Monday and Tuesday"
     ],
     [
      "c",
      "Friday and Monday"
     ]
    ],
    "a": "a",
    "expl": "Выходные — Saturday и Sunday."
   }
  ]
 }
});
