RusLesson.run({
 "key": "bilim_eng3k_m8-holidays_v1",
 "film": "eng3k-m8-holidays",
 "lang": "kk",
 "skills": {
  "know": "Ережені білу",
  "calc": "Ережені қолдану"
 },
 "tips": {
  "know": "1-қадам «Талдау» және бейне",
  "calc": "«Жаз» және «Сұрыптау» қадамдары"
 },
 "intro": {
  "title": "Family holidays: отбасымен демалыс",
  "goal": "демалысқа қайда, кіммен және қашан баратыныңды айту: I go to the mountains with my family",
  "html": "<div class=\"rule\"><b>Есіңде болсын:</b><ul><li>island — арал, village — ауыл, mountains — тау, beach — жағажай, sea — теңіз</li><li>go hiking — жорыққа шығу, go fishing — балық аулау, go mountain climbing — тауға өрмелеу</li><li>Where do you go on holidays? — «Демалысқа қайда барасың?». I go to the mountains.</li><li>Who do you go with? — «Кіммен барасың?». With my family. When? — «Қашан?». In summer.</li></ul></div>"
 },
 "sort": {
  "title": "Бұл не?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Орын",
    "why": "Орын"
   },
   {
    "id": 2,
    "label": "Іс-әрекет",
    "why": "Іс-әрекет"
   }
  ],
  "items": [
   [
    "island",
    1
   ],
   [
    "village",
    1
   ],
   [
    "mountains",
    1
   ],
   [
    "beach",
    1
   ],
   [
    "go hiking",
    2
   ],
   [
    "go fishing",
    2
   ],
   [
    "go swimming",
    2
   ],
   [
    "go mountain climbing",
    2
   ]
  ],
  "hint1": "Бейне талдаудағы ережені есіңе түсір.",
  "hint2": "Сабақтың ережесі бойынша тағы тексер."
 },
 "init": {
  "tab": "Жаз",
  "skill": "calc",
  "title": "Жауабын жаз",
  "rule": "Ойлан да, сөзді не санды жаз.",
  "lead": "Жауабын жаз.",
  "ph": "жауап",
  "miss": "Тағы ойлан, ережені есіңе түсір.",
  "hint": "Бейне талдаудағы ережені есіңе түсір.",
  "items": [
   [
    "island не білдіреді? (қазақша)",
    [
     "арал"
    ],
    "Island — «арал»."
   ],
   [
    "village не білдіреді? (қазақша)",
    [
     "ауыл",
     "село"
    ],
    "Village — «ауыл»."
   ],
   [
    "go fishing не білдіреді? (қазақша)",
    [
     "балық аулау",
     "балық аулауға бару",
     "балықшылық"
    ],
    "Go fishing — «балық аулау»."
   ],
   [
    "Who do you go with не білдіреді? (қазақша)",
    [
     "кіммен барасың",
     "кіммен жүресің",
     "кіммен кетесің"
    ],
    "Who do you go with? — «Кіммен барасың?»"
   ],
   [
    "Сөзді жаз: I go to the ____. (тау)",
    [
     "mountains"
    ],
    "Тау — mountains."
   ]
  ]
 },
 "err": {
  "skill": "know",
  "lead": "Әр тізімде бір тұжырым қате. Соны бас.",
  "hint": "Әр тұжырымды сабақ ережесі бойынша тексер.",
  "sets": [
   [
    [
     "Island «арал» дегенді білдіреді",
     1
    ],
    [
     "Beach «ауыл» дегенді білдіреді",
     0,
     "Beach — «жағажай», ал ауыл — village"
    ],
    [
     "Go hiking «жорыққа шығу» дегенді білдіреді",
     1
    ]
   ],
   [
    [
     "Where do you go on holidays? — «Демалысқа қайда барасың?»",
     1
    ],
    [
     "When do you go? — «Қашан барасың?»",
     1
    ],
    [
     "Who «қашан» дегенді білдіреді",
     0,
     "Who — «кім», ал «қашан» — when"
    ]
   ]
  ]
 },
 "write": {
  "task": "Демалысқа қайда және кіммен баратыныңды ағылшынша жаз. Аудармасын қосуға болады.",
  "ph": "Осында жаз",
  "sample": "I go to the mountains with my family. I go hiking in summer. — Мен отбасыммен тауға барамын. Жазда жорыққа шығамын.",
  "checks": [
   "Өзім жаздым",
   "Мысал келтірдім"
  ]
 },
 "final": {
  "skill": "know",
  "pass": 4,
  "qs": [
   {
    "q": "«Демалысқа қайда барасың?» деп қалай сұрайды",
    "opts": [
     [
      "a",
      "Where do you go on holidays?"
     ],
     [
      "b",
      "Who do you go?"
     ],
     [
      "c",
      "What do you go to?"
     ]
    ],
    "a": "a",
    "expl": "Where do you go on holidays?"
   },
   {
    "q": "«Отбасыммен» деп қалай жауап береді?",
    "opts": [
     [
      "a",
      "With my family."
     ],
     [
      "b",
      "To my family."
     ],
     [
      "c",
      "My family go."
     ]
    ],
    "a": "a",
    "expl": "With my family."
   },
   {
    "q": "mountains не білдіреді?",
    "opts": [
     [
      "a",
      "тау"
     ],
     [
      "b",
      "жағажай"
     ],
     [
      "c",
      "арал"
     ]
    ],
    "a": "a",
    "expl": "Mountains — «тау»."
   },
   {
    "q": "«Мен жорыққа шығамын» деп қалай айтады?",
    "opts": [
     [
      "a",
      "I go hiking."
     ],
     [
      "b",
      "I hiking go."
     ],
     [
      "c",
      "I am hike."
     ]
    ],
    "a": "a",
    "expl": "I go hiking."
   },
   {
    "q": "Қай сөз «қашан» дегенді білдіреді?",
    "opts": [
     [
      "a",
      "when"
     ],
     [
      "b",
      "who"
     ],
     [
      "c",
      "where"
     ]
    ],
    "a": "a",
    "expl": "When — «қашан»."
   }
  ]
 }
});
