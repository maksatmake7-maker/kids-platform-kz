RusLesson.run({
 "key": "bilim_eng3_m2-have_v1",
 "film": "eng3-m2-have",
 "skills": {
  "know": "Знание правила",
  "calc": "Применение правила"
 },
 "tips": {
  "know": "шаг 1 «Разбор» и видео",
  "calc": "шаги «Впиши» и «Сортировка»"
 },
 "intro": {
  "title": "I've got: у меня есть. My, your, his, her",
  "goal": "говорить, что у тебя есть и чего нет (I've got, I haven't got), и использовать my, your, his, her",
  "html": "<div class=\"rule\"><b>Запомни:</b><ul><li>I've got a pencil. — «У меня есть карандаш». I've got = I have got</li><li>I haven't got a pen. — «У меня нет ручки». haven't = have not</li><li>my — «мой», your — «твой», his — «его», her — «её»</li><li>Has/he, she: He's got, She's got. Нет: He hasn't got, She hasn't got</li></ul></div>"
 },
 "sort": {
  "title": "Есть или нет?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "У меня есть",
    "why": "У меня есть"
   },
   {
    "id": 2,
    "label": "У меня нет",
    "why": "У меня нет"
   }
  ],
  "items": [
   [
    "I've got a pencil.",
    1
   ],
   [
    "I've got a bag.",
    1
   ],
   [
    "You've got a ruler.",
    1
   ],
   [
    "She's got a book.",
    1
   ],
   [
    "I haven't got a pen.",
    2
   ],
   [
    "You haven't got a rubber.",
    2
   ],
   [
    "He hasn't got a bag.",
    2
   ],
   [
    "I haven't got an apple.",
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
    "Что значит I've got a pencil? (по-русски)",
    [
     "у меня есть карандаш"
    ],
    "I've got — «у меня есть»."
   ],
   [
    "Что значит I haven't got a pen? (по-русски)",
    [
     "у меня нет ручки"
    ],
    "Haven't got — «нет»."
   ],
   [
    "Как по-английски «мой»? (одно слово)",
    [
     "my"
    ],
    "«Мой» — my."
   ],
   [
    "Как по-английски «её»? (одно слово)",
    [
     "her"
    ],
    "«Её» — her."
   ],
   [
    "Как по-английски «его»? (одно слово)",
    [
     "his"
    ],
    "«Его» — his."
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
     "I've got значит «у меня есть»",
     1
    ],
    [
     "I haven't got значит «у меня есть»",
     0,
     "I haven't got — «у меня нет»"
    ],
    [
     "She's got — «у неё есть»",
     1
    ]
   ],
   [
    [
     "My — «мой»",
     1
    ],
    [
     "His — «её»",
     0,
     "His — «его», а «её» — her"
    ],
    [
     "Your — «твой»",
     1
    ]
   ]
  ]
 },
 "write": {
  "task": "Напиши по-английски, что у тебя есть в сумке и чего нет: две фразы. Можно добавить перевод.",
  "ph": "Запиши решение и ответ",
  "sample": "I've got a pen. I haven't got a ruler. — У меня есть ручка. У меня нет линейки.",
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
    "q": "Как сказать «У меня нет книги»?",
    "opts": [
     [
      "a",
      "I haven't got a book."
     ],
     [
      "b",
      "I've got a book."
     ],
     [
      "c",
      "I'm a book."
     ]
    ],
    "a": "a",
    "expl": "I haven't got a book."
   },
   {
    "q": "Что значит her?",
    "opts": [
     [
      "a",
      "её"
     ],
     [
      "b",
      "его"
     ],
     [
      "c",
      "мой"
     ]
    ],
    "a": "a",
    "expl": "Her — «её»."
   },
   {
    "q": "Что значит your?",
    "opts": [
     [
      "a",
      "твой"
     ],
     [
      "b",
      "мой"
     ],
     [
      "c",
      "его"
     ]
    ],
    "a": "a",
    "expl": "Your — «твой»."
   },
   {
    "q": "Как сказать «У неё есть сумка»?",
    "opts": [
     [
      "a",
      "She's got a bag."
     ],
     [
      "b",
      "She haven't got a bag."
     ],
     [
      "c",
      "She's a bag."
     ]
    ],
    "a": "a",
    "expl": "She's got a bag."
   }
  ]
 }
});
