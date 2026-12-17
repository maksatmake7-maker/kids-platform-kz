RusLesson.run({
 "key": "bilim_eng3k_m8-check_v1",
 "film": "eng3k-m8-check",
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
  "title": "My holidays: қайталау және тексеру",
  "goal": "«Демалыс» модулін қайталау: орындар, Let's, көлік, Where's my…?, бағалар, жұмыс уақыты",
  "html": "<div class=\"rule\"><b>Есіңде болсын:</b><ul><li>Where do you go on holidays? I go to the mountains with my family</li><li>Let's take a photo! Good idea!</li><li>By bus, by train, by plane</li><li>Where's my hat? How much is the mug? Opens at 9 a.m.</li></ul></div>"
 },
 "sort": {
  "title": "Қайсысына жатады?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Демалыс",
    "why": "Демалыс"
   },
   {
    "id": 2,
    "label": "Көлік",
    "why": "Көлік"
   },
   {
    "id": 3,
    "label": "Сауда",
    "why": "Сауда"
   }
  ],
  "items": [
   [
    "island",
    1
   ],
   [
    "go hiking",
    1
   ],
   [
    "bus",
    2
   ],
   [
    "plane",
    2
   ],
   [
    "by train",
    2
   ],
   [
    "How much is it?",
    3
   ],
   [
    "postcard",
    3
   ],
   [
    "pound",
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
    "Let's take a photo не білдіреді? (қазақша)",
    [
     "суретке түсейік",
     "суретке түсірейік",
     "фото түсірейік"
    ],
    "Let's — «...айық, ...ейік»."
   ],
   [
    "is немесе are жаз: Where ____ my sunglasses?",
    [
     "are"
    ],
    "Sunglasses — көп, демек Where are."
   ],
   [
    "by plane не білдіреді? (қазақша)",
    [
     "ұшақпен",
     "ұшаққа мініп"
    ],
    "By plane — «ұшақпен»."
   ],
   [
    "How much is the mug не білдіреді? (қазақша)",
    [
     "саптыаяқ қанша тұрады"
    ],
    "How much is the mug? — «Саптыаяқ қанша тұрады?»"
   ],
   [
    "closes не білдіреді? (қазақша)",
    [
     "жабылады",
     "жабық"
    ],
    "Closes — «жабылады»."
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
     "Let's «...айық, ...ейік» дегенді білдіреді",
     1
    ],
    [
     "Boat «ұшақ» дегенді білдіреді",
     0,
     "Boat — «қайық», ал ұшақ — plane"
    ],
    [
     "Opens — «ашылады»",
     1
    ]
   ],
   [
    [
     "How much are the postcards? — They're £2.",
     1
    ],
    [
     "Where's my hat? — It's on my head.",
     1
    ],
    [
     "Where's my sunglasses? — дұрыс",
     0,
     "Көзілдірік — көп: Where are my sunglasses?"
    ]
   ]
  ]
 },
 "write": {
  "task": "Демалыс туралы ағылшынша үш сөйлеммен айт: қайда барасың, қалай барасың және онда не істейсіңдер. Аудармасын қосуға болады.",
  "ph": "Осында жаз",
  "sample": "I go to the mountains by bus. We go hiking. It's very nice there! — Мен тауға автобуспен барамын. Біз жорыққа шығамыз. Онда өте жақсы!",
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
      "Who do you go with?"
     ],
     [
      "c",
      "When do you go?"
     ]
    ],
    "a": "a",
    "expl": "Where do you go on holidays?"
   },
   {
    "q": "Суретке түсуді қалай ұсынады?",
    "opts": [
     [
      "a",
      "Let's take a photo!"
     ],
     [
      "b",
      "Take photo let's!"
     ],
     [
      "c",
      "I take a photo let."
     ]
    ],
    "a": "a",
    "expl": "Let's take a photo!"
   },
   {
    "q": "«Автобуспен» деп қалай айтады?",
    "opts": [
     [
      "a",
      "by bus"
     ],
     [
      "b",
      "in a bus by"
     ],
     [
      "c",
      "bus by"
     ]
    ],
    "a": "a",
    "expl": "By bus."
   },
   {
    "q": "«Қалпақ қанша тұрады?» деп қалай сұрайды",
    "opts": [
     [
      "a",
      "How much is the hat?"
     ],
     [
      "b",
      "How many is hat?"
     ],
     [
      "c",
      "Where is the hat?"
     ]
    ],
    "a": "a",
    "expl": "How much is the hat?"
   },
   {
    "q": "Closes at 5 p.m. не білдіреді?",
    "opts": [
     [
      "a",
      "Кешкі бесте жабылады."
     ],
     [
      "b",
      "Таңғы бесте ашылады."
     ],
     [
      "c",
      "Бес сағат жұмыс істейді."
     ]
    ],
    "a": "a",
    "expl": "Closes at 5 p.m. — «кешкі бесте жабылады»."
   }
  ]
 }
});
