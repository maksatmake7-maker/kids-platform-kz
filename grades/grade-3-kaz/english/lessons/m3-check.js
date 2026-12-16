RusLesson.run({
 "key": "bilim_eng3k_m3-check_v1",
 "film": "eng3k-m3-check",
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
  "title": "People I love: қайталау және тексеру",
  "goal": "«Мен жақсы көретін адамдар» модулін қайталау: отбасы, көптік жалғау, have got, адамды сипаттау, апта күндері және уақыт",
  "html": "<div class=\"rule\"><b>Есіңде болсын:</b><ul><li>Отбасы: mum, dad, brother, sister, grandma, grandpa</li><li>Көп: brothers, sisters; How many?</li><li>Have you got…? Yes, I have; He has got; Is he tall? Yes, he is</li><li>Көз бен шаш; апта күндері; It's three o'clock</li></ul></div>"
 },
 "sort": {
  "title": "Қайсысына жатады?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Отбасы",
    "why": "Отбасы"
   },
   {
    "id": 2,
    "label": "Сипаттау",
    "why": "Сипаттау"
   },
   {
    "id": 3,
    "label": "Күндер және уақыт",
    "why": "Күндер және уақыт"
   }
  ],
  "items": [
   [
    "grandma",
    1
   ],
   [
    "sister",
    1
   ],
   [
    "long hair",
    2
   ],
   [
    "blue eyes",
    2
   ],
   [
    "tall",
    2
   ],
   [
    "Monday",
    3
   ],
   [
    "get up",
    3
   ],
   [
    "three o'clock",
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
    "Көптік түрде жаз: one sister, two ____",
    [
     "sisters"
    ],
    "Sister → sisters."
   ],
   [
    "have немесе has жаз: He ____ got a sister.",
    [
     "has"
    ],
    "he-мен has дейміз."
   ],
   [
    "Жауап бер: Is she happy? Иә. (Yes, she ...)",
    [
     "is",
     "Yes, she is"
    ],
    "Yes, she is."
   ],
   [
    "brown eyes не білдіреді? (қазақша)",
    [
     "қоңыр көз",
     "қоңыр көздер"
    ],
    "Brown eyes — «қоңыр көз»."
   ],
   [
    "Tuesday не білдіреді? (қазақша)",
    [
     "сейсенбі"
    ],
    "Tuesday — «сейсенбі»."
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
     "she-мен has дейміз",
     1
    ],
    [
     "Brother сөзінің көпше түрі — brother",
     0,
     "Көп аға-іні — brothers"
    ],
    [
     "Friday — жұма",
     1
    ]
   ],
   [
    [
     "Is he tall? — Yes, he is.",
     1
    ],
    [
     "How many? «қанша?» дегенді білдіреді",
     1
    ],
    [
     "Get up «ұйықтауға жату» дегенді білдіреді",
     0,
     "Get up — «тұру», ал «ұйықтауға жату» — go to bed"
    ]
   ]
  ]
 },
 "write": {
  "task": "Отбасың туралы ағылшынша үш сөйлеммен айт: онда кім бар, бір адам қандай болып көрінеді және сағат нешеде тұрасың. Аудармасын қосуға болады.",
  "ph": "Осында жаз",
  "sample": "I've got a mum, a dad and two sisters. My dad is tall. I get up at seven o'clock. — Менің мамам, папам және екі әпкем бар. Менің папам ұзын бойлы. Мен сағат жетіде тұрамын.",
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
    "q": "«Менің екі әпкем бар» деп қалай айтады?",
    "opts": [
     [
      "a",
      "I've got two sisters."
     ],
     [
      "b",
      "I have two sister."
     ],
     [
      "c",
      "I am two sisters."
     ]
    ],
    "a": "a",
    "expl": "I've got two sisters."
   },
   {
    "q": "Is he tall? не білдіреді?",
    "opts": [
     [
      "a",
      "Ол ұзын бойлы ма?"
     ],
     [
      "b",
      "Ол мұңды ма?"
     ],
     [
      "c",
      "Ол үлкен бе?"
     ]
    ],
    "a": "a",
    "expl": "Is he tall? — «Ол ұзын бойлы ма?»"
   },
   {
    "q": "«Оның мысығы бар» деп қалай айтады?",
    "opts": [
     [
      "a",
      "She has got a cat."
     ],
     [
      "b",
      "She have got a cat."
     ],
     [
      "c",
      "She are a cat."
     ]
    ],
    "a": "a",
    "expl": "she-мен — has got."
   },
   {
    "q": "long hair не білдіреді?",
    "opts": [
     [
      "a",
      "ұзын шаш"
     ],
     [
      "b",
      "қара шаш"
     ],
     [
      "c",
      "қоңыр көз"
     ]
    ],
    "a": "a",
    "expl": "Long hair — ұзын шаш."
   },
   {
    "q": "It's five o'clock не білдіреді?",
    "opts": [
     [
      "a",
      "Сағат бес."
     ],
     [
      "b",
      "Бес жас."
     ],
     [
      "c",
      "Бес минут."
     ]
    ],
    "a": "a",
    "expl": "O'clock — «дәл сағат»."
   }
  ]
 }
});
