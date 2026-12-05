RusLesson.run({
 "key": "bilim_eng3_m2-whats_v1",
 "film": "eng3-m2-whats",
 "skills": {
  "know": "Знание правила",
  "calc": "Применение правила"
 },
 "tips": {
  "know": "шаг 1 «Разбор» и видео",
  "calc": "шаги «Впиши» и «Сортировка»"
 },
 "intro": {
  "title": "What's this? Что это? This, that, these, those",
  "goal": "спрашивать «Что это?», отвечать и показывать на предметы: this, that, these, those",
  "html": "<div class=\"rule\"><b>Запомни:</b><ul><li>What's this? — «Что это?». It's a pen. — «Это ручка»</li><li>Is it a pencil? — «Это карандаш?». Yes, it is. — «Да». No, it isn't. — «Нет»</li><li>this — «этот» (близко), that — «тот» (далеко)</li><li>these — «эти», those — «те» (много предметов)</li></ul></div>"
 },
 "sort": {
  "title": "This, that, these или those?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Один рядом (this)",
    "why": "Один рядом (this)"
   },
   {
    "id": 2,
    "label": "Один далеко (that)",
    "why": "Один далеко (that)"
   },
   {
    "id": 3,
    "label": "Много рядом (these)",
    "why": "Много рядом (these)"
   },
   {
    "id": 4,
    "label": "Много далеко (those)",
    "why": "Много далеко (those)"
   }
  ],
  "items": [
   [
    "This is a board.",
    1
   ],
   [
    "This is my bag.",
    1
   ],
   [
    "That is a boat.",
    2
   ],
   [
    "That is a desk.",
    2
   ],
   [
    "These are books.",
    3
   ],
   [
    "These are pens.",
    3
   ],
   [
    "Those are chairs.",
    4
   ],
   [
    "Those are laptops.",
    4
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
    "Что значит What's this? (по-русски)",
    [
     "что это"
    ],
    "What's this? — «Что это?»"
   ],
   [
    "Ответь: Is it a pen? Да. (Yes, it ...)",
    [
     "is",
     "Yes, it is"
    ],
    "Yes, it is."
   ],
   [
    "Ответь: Is it a book? Нет. (No, it ...)",
    [
     "isn't",
     "is not",
     "No, it isn't"
    ],
    "No, it isn't."
   ],
   [
    "Впиши this или these: ____ are books. (много книг рядом)",
    [
     "These"
    ],
    "Много предметов рядом — these."
   ],
   [
    "Что значит that? (по-русски)",
    [
     "тот",
     "то",
     "та"
    ],
    "That — «тот» (далеко)."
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
     "This is — один предмет рядом",
     1
    ],
    [
     "These are — один предмет далеко",
     0,
     "These are — много предметов рядом"
    ],
    [
     "Those are chairs — «Те — стулья»",
     1
    ]
   ],
   [
    [
     "Is it a pen? — Yes, it is.",
     1
    ],
    [
     "That is a boat — «Тот — лодка»",
     1
    ],
    [
     "Those is books",
     0,
     "Говорим Those are books, потому что книг много"
    ]
   ]
  ]
 },
 "write": {
  "task": "Покажи на предметы вокруг себя и напиши по-английски две фразы: одну с this, вторую с these. Можно добавить перевод.",
  "ph": "Запиши решение и ответ",
  "sample": "This is a pen. These are books. — Это ручка. Это книги.",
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
    "q": "Как спросить «Что это?»",
    "opts": [
     [
      "a",
      "What's this?"
     ],
     [
      "b",
      "Where is it?"
     ],
     [
      "c",
      "How old are you?"
     ]
    ],
    "a": "a",
    "expl": "What's this?"
   },
   {
    "q": "Как ответить «Да»?",
    "opts": [
     [
      "a",
      "Yes, it is."
     ],
     [
      "b",
      "No, it isn't."
     ],
     [
      "c",
      "It's a pen."
     ]
    ],
    "a": "a",
    "expl": "Yes, it is."
   },
   {
    "q": "Как сказать «Это книги» (рядом)?",
    "opts": [
     [
      "a",
      "These are books."
     ],
     [
      "b",
      "This are books."
     ],
     [
      "c",
      "That is books."
     ]
    ],
    "a": "a",
    "expl": "Много предметов рядом — These are books."
   },
   {
    "q": "Что значит those?",
    "opts": [
     [
      "a",
      "те"
     ],
     [
      "b",
      "эти"
     ],
     [
      "c",
      "этот"
     ]
    ],
    "a": "a",
    "expl": "Those — «те»."
   },
   {
    "q": "Какое слово показывает один предмет далеко?",
    "opts": [
     [
      "a",
      "that"
     ],
     [
      "b",
      "this"
     ],
     [
      "c",
      "these"
     ]
    ],
    "a": "a",
    "expl": "That — один предмет далеко."
   }
  ]
 }
});
