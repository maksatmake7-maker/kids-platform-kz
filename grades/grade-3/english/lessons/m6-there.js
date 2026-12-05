RusLesson.run({
 "key": "bilim_eng3_m6-there_v1",
 "film": "eng3-m6-there",
 "skills": {
  "know": "Знание правила",
  "calc": "Применение правила"
 },
 "tips": {
  "know": "шаг 1 «Разбор» и видео",
  "calc": "шаги «Впиши» и «Сортировка»"
 },
 "intro": {
  "title": "Is there…? Are there…? Что есть в тарелке",
  "goal": "говорить, что есть и чего нет: There is cheese. There aren't noodles. Is there rice?",
  "html": "<div class=\"rule\"><b>Запомни:</b><ul><li>There is — «есть» (одно, или еда без счёта): There is cheese in the soup</li><li>There are — «есть» (много): There are onions in the soup</li><li>There isn't, There aren't — «нет»</li><li>Is there rice? — Yes, there is. / No, there isn't. Are there noodles? — Yes, there are. / No, there aren't.</li></ul></div>"
 },
 "sort": {
  "title": "Is, are, isn't или aren't?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "There is / Is there",
    "why": "There is / Is there"
   },
   {
    "id": 2,
    "label": "There are / Are there",
    "why": "There are / Are there"
   },
   {
    "id": 3,
    "label": "Нет (isn't / aren't)",
    "why": "Нет (isn't / aren't)"
   }
  ],
  "items": [
   [
    "There is cheese.",
    1
   ],
   [
    "Is there rice?",
    1
   ],
   [
    "There are onions.",
    2
   ],
   [
    "Are there noodles?",
    2
   ],
   [
    "There isn't any meat.",
    3
   ],
   [
    "There aren't any beans.",
    3
   ],
   [
    "No, there isn't.",
    3
   ],
   [
    "No, there aren't.",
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
    "Впиши is или are: There ____ cheese in the soup.",
    [
     "is"
    ],
    "Cheese — одно, значит There is."
   ],
   [
    "Впиши is или are: There ____ onions in the soup.",
    [
     "are"
    ],
    "Onions — много, значит There are."
   ],
   [
    "Ответь: Is there rice? Да. (Yes, there ...)",
    [
     "is",
     "Yes, there is"
    ],
    "Yes, there is."
   ],
   [
    "Ответь: Are there noodles? Нет. (No, there ...)",
    [
     "aren't",
     "are not",
     "No, there aren't"
    ],
    "No, there aren't."
   ],
   [
    "Что значит There isn't any meat? (по-русски)",
    [
     "нет мяса",
     "мяса нет"
    ],
    "There isn't any meat — «Мяса нет»."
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
     "There is cheese — «Есть сыр»",
     1
    ],
    [
     "There is onions — правильно",
     0,
     "Лука много, говорим There are onions"
    ],
    [
     "There aren't any noodles — «Лапши нет»",
     1
    ]
   ],
   [
    [
     "Are there noodles? — Yes, there are.",
     1
    ],
    [
     "Is there rice? — Yes, there is.",
     1
    ],
    [
     "Is there meat? — No, there aren't.",
     0,
     "После Is there…? отвечаем No, there isn't"
    ]
   ]
  ]
 },
 "write": {
  "task": "Напиши по-английски две фразы о своём супе или обеде: что в нём есть и чего нет. Можно добавить перевод.",
  "ph": "Запиши решение и ответ",
  "sample": "There are carrots in my soup. There isn't any meat. — В моём супе есть морковь. Мяса нет.",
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
    "q": "Как спросить «Есть ли сыр?»",
    "opts": [
     [
      "a",
      "Is there cheese?"
     ],
     [
      "b",
      "Are there cheese?"
     ],
     [
      "c",
      "There is cheese?"
     ]
    ],
    "a": "a",
    "expl": "Cheese — Is there."
   },
   {
    "q": "Как сказать «Есть луковицы»?",
    "opts": [
     [
      "a",
      "There are onions."
     ],
     [
      "b",
      "There is onions."
     ],
     [
      "c",
      "There onions are."
     ]
    ],
    "a": "a",
    "expl": "Onions — There are."
   },
   {
    "q": "Как ответить «Нет, нету»? (на Is there rice?)",
    "opts": [
     [
      "a",
      "No, there isn't."
     ],
     [
      "b",
      "No, there aren't."
     ],
     [
      "c",
      "No, there don't."
     ]
    ],
    "a": "a",
    "expl": "No, there isn't."
   },
   {
    "q": "Что значит any?",
    "opts": [
     [
      "a",
      "какой-нибудь, никакой"
     ],
     [
      "b",
      "всегда"
     ],
     [
      "c",
      "каждый"
     ]
    ],
    "a": "a",
    "expl": "Any — «какой-нибудь»."
   },
   {
    "q": "Как спросить «Есть ли у нас рыба?» (запас)",
    "opts": [
     [
      "a",
      "Have we got any fish?"
     ],
     [
      "b",
      "Is we got fish?"
     ],
     [
      "c",
      "Do we fish?"
     ]
    ],
    "a": "a",
    "expl": "Have we got any fish?"
   }
  ]
 }
});
