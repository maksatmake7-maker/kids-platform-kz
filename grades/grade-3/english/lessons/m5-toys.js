RusLesson.run({
 "key": "bilim_eng3_m5-toys_v1",
 "film": "eng3-m5-toys",
 "skills": {
  "know": "Знание правила",
  "calc": "Применение правила"
 },
 "tips": {
  "know": "шаг 1 «Разбор» и видео",
  "calc": "шаги «Впиши» и «Сортировка»"
 },
 "intro": {
  "title": "Toys and sports: игрушки и игры с мячом",
  "goal": "называть игрушки и командные игры и говорить, во что ты играешь: I play football",
  "html": "<div class=\"rule\"><b>Запомни:</b><ul><li>ball — мяч, doll — кукла, car — машинка; pink — розовый, orange — оранжевый</li><li>football — футбол, basketball — баскетбол, volleyball — волейбол, tennis — теннис</li><li>I play football. — «Я играю в футбол». I don't play basketball. — «Я не играю в баскетбол»</li><li>Do you play tennis? — «Ты играешь в теннис?». Yes, I do. / No, I don't.</li></ul></div>"
 },
 "sort": {
  "title": "Что это?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Игрушка",
    "why": "Игрушка"
   },
   {
    "id": 2,
    "label": "Игра с мячом",
    "why": "Игра с мячом"
   },
   {
    "id": 3,
    "label": "Цвет",
    "why": "Цвет"
   }
  ],
  "items": [
   [
    "ball",
    1
   ],
   [
    "doll",
    1
   ],
   [
    "car",
    1
   ],
   [
    "football",
    2
   ],
   [
    "basketball",
    2
   ],
   [
    "volleyball",
    2
   ],
   [
    "pink",
    3
   ],
   [
    "orange",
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
    "Что значит doll? (по-русски)",
    [
     "кукла"
    ],
    "Doll — «кукла»."
   ],
   [
    "Что значит basketball? (по-русски)",
    [
     "баскетбол"
    ],
    "Basketball — «баскетбол»."
   ],
   [
    "Что значит pink? (по-русски)",
    [
     "розовый"
    ],
    "Pink — «розовый»."
   ],
   [
    "Ответь: Do you play football? Да. (Yes, I ...)",
    [
     "do",
     "Yes, I do"
    ],
    "Yes, I do."
   ],
   [
    "Впиши слово: He ____ play tennis. (не играет)",
    [
     "doesn't",
     "does not"
    ],
    "С he говорим doesn't."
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
     "Ball значит «мяч»",
     1
    ],
    [
     "Doll значит «машинка»",
     0,
     "Doll — «кукла», машинка — car"
    ],
    [
     "Pink значит «розовый»",
     1
    ]
   ],
   [
    [
     "I play football — «Я играю в футбол»",
     1
    ],
    [
     "He doesn't play tennis — «Он не играет в теннис»",
     1
    ],
    [
     "Does he play football? — Yes, he do.",
     0,
     "С he говорим does: Yes, he does"
    ]
   ]
  ]
 },
 "write": {
  "task": "Напиши по-английски, во что ты играешь и во что не играешь. Можно добавить перевод.",
  "ph": "Запиши решение и ответ",
  "sample": "I play football. I don't play tennis. — Я играю в футбол. Я не играю в теннис.",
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
    "q": "Как сказать «Я играю в футбол»?",
    "opts": [
     [
      "a",
      "I play football."
     ],
     [
      "b",
      "I play a football."
     ],
     [
      "c",
      "I playing football."
     ]
    ],
    "a": "a",
    "expl": "I play football."
   },
   {
    "q": "Как спросить «Ты играешь в теннис?»",
    "opts": [
     [
      "a",
      "Do you play tennis?"
     ],
     [
      "b",
      "Does you play tennis?"
     ],
     [
      "c",
      "You play tennis?"
     ]
    ],
    "a": "a",
    "expl": "С you — Do."
   },
   {
    "q": "Что значит volleyball?",
    "opts": [
     [
      "a",
      "волейбол"
     ],
     [
      "b",
      "баскетбол"
     ],
     [
      "c",
      "футбол"
     ]
    ],
    "a": "a",
    "expl": "Volleyball — «волейбол»."
   },
   {
    "q": "Как по-английски «кукла»?",
    "opts": [
     [
      "a",
      "doll"
     ],
     [
      "b",
      "ball"
     ],
     [
      "c",
      "car"
     ]
    ],
    "a": "a",
    "expl": "Кукла — doll."
   },
   {
    "q": "Как сказать «Он не играет в теннис»?",
    "opts": [
     [
      "a",
      "He doesn't play tennis."
     ],
     [
      "b",
      "He don't play tennis."
     ],
     [
      "c",
      "He doesn't plays tennis."
     ]
    ],
    "a": "a",
    "expl": "He doesn't play tennis."
   }
  ]
 }
});
