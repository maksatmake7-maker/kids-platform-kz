RusLesson.run({
 "key": "bilim_eng3k_m7-check_v1",
 "film": "eng3k-m7-check",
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
  "title": "Buildings: қайталау және тексеру",
  "goal": "«Ғимараттар» модулін қайталау: бөлмелер, заттар, қайда тұр, қала, сандар",
  "html": "<div class=\"rule\"><b>Есіңде болсын:</b><ul><li>Бөлмелер: bedroom, kitchen, living room, garden</li><li>Заттар: bed, desk, shelf — shelves, lamp, rug</li><li>next to, between, behind; Is there…? Are there…?</li><li>Қала: museum, cinema, zoo; сандар 20–100</li></ul></div>"
 },
 "sort": {
  "title": "Қайсысына жатады?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Үй",
    "why": "Үй"
   },
   {
    "id": 2,
    "label": "Қайда тұр",
    "why": "Қайда тұр"
   },
   {
    "id": 3,
    "label": "Қала",
    "why": "Қала"
   }
  ],
  "items": [
   [
    "kitchen",
    1
   ],
   [
    "wardrobe",
    1
   ],
   [
    "next to",
    2
   ],
   [
    "between",
    2
   ],
   [
    "behind",
    2
   ],
   [
    "museum",
    3
   ],
   [
    "zoo",
    3
   ],
   [
    "stadium",
    3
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
    "living room не білдіреді? (қазақша)",
    [
     "қонақ бөлме"
    ],
    "Living room — «қонақ бөлме»."
   ],
   [
    "behind не білдіреді? (қазақша)",
    [
     "артында",
     "ар жағында"
    ],
    "Behind — «артында»."
   ],
   [
    "is немесе are жаз: ____ there a park?",
    [
     "Is"
    ],
    "Park — біреу, демек Is there."
   ],
   [
    "fifty сөзінің саны қандай? (санмен)",
    [
     "50"
    ],
    "Fifty — 50."
   ],
   [
    "Көптік түрін жаз: one shelf, two ____",
    [
     "shelves"
    ],
    "Shelf → shelves."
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
     "Bedroom «жатын бөлме» дегенді білдіреді",
     1
    ],
    [
     "Between «қасында» дегенді білдіреді",
     0,
     "Between — «арасында», ал «қасында» — next to"
    ],
    [
     "Cinema «кинотеатр» дегенді білдіреді",
     1
    ]
   ],
   [
    [
     "Are there any dogs? — Yes, there are.",
     1
    ],
    [
     "Seventy — бұл 70",
     1
    ],
    [
     "Is there a bed? — Yes, there are.",
     0,
     "Is there…? сұрағына Yes, there is деп жауап береміз"
    ]
   ]
  ]
 },
 "write": {
  "task": "Үйің немесе қалаң туралы ағылшынша үш сөйлеммен айт: қандай бөлмелер немесе ғимараттар бар, қайда тұр, қанша. Аудармасын қосуға болады.",
  "ph": "Осында жаз",
  "sample": "There's a kitchen and a bedroom. The lamp is next to the bed. There are twenty shops in my town. — Ас үй және жатын бөлме бар. Шам төсектің қасында. Менің қаламда жиырма дүкен бар.",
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
    "q": "«Шам диванның артында» деп қалай айтады?",
    "opts": [
     [
      "a",
      "The lamp is behind the sofa."
     ],
     [
      "b",
      "The lamp is between sofa."
     ],
     [
      "c",
      "The lamp is under sofa behind."
     ]
    ],
    "a": "a",
    "expl": "Behind — «артында»."
   },
   {
    "q": "Are there any dogs? не білдіреді?",
    "opts": [
     [
      "a",
      "Иттер бар ма?"
     ],
     [
      "b",
      "Ит бар ма?"
     ],
     [
      "c",
      "Қанша ит бар?"
     ]
    ],
    "a": "a",
    "expl": "Are there any…? — «…бар ма?»"
   },
   {
    "q": "«Хайуанаттар бағы» ағылшынша қалай болады?",
    "opts": [
     [
      "a",
      "zoo"
     ],
     [
      "b",
      "museum"
     ],
     [
      "c",
      "shop"
     ]
    ],
    "a": "a",
    "expl": "Хайуанаттар бағы — zoo."
   },
   {
    "q": "90 ағылшынша қалай болады?",
    "opts": [
     [
      "a",
      "ninety"
     ],
     [
      "b",
      "nineteen"
     ],
     [
      "c",
      "nine"
     ]
    ],
    "a": "a",
    "expl": "90 — ninety."
   },
   {
    "q": "There's a bed in my room не білдіреді?",
    "opts": [
     [
      "a",
      "Менің бөлмемде төсек бар."
     ],
     [
      "b",
      "Менің бөлмем бар."
     ],
     [
      "c",
      "Төсек бөлменің астында жатыр."
     ]
    ],
    "a": "a",
    "expl": "There's a bed — «Төсек бар»."
   }
  ]
 }
});
