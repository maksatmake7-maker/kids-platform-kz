RusLesson.run({
 "key": "bilim_eng3k_m3-days_v1",
 "film": "eng3k-m3-days",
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
  "title": "Days and time: апта күндері және уақыт",
  "goal": "апта күндерін, сағат бойынша уақытты (o'clock) атау және сағат нешеде тұратыныңды айту",
  "html": "<div class=\"rule\"><b>Есіңде болсын:</b><ul><li>Monday — дүйсенбі, Tuesday — сейсенбі, Wednesday — сәрсенбі, Thursday — бейсенбі, Friday — жұма, Saturday — сенбі, Sunday — жексенбі</li><li>What's the time? — «Сағат неше?». It's three o'clock. — «Сағат үш»</li><li>get up — «тұру», go to school — «мектепке бару», go to bed — «ұйықтауға жату»</li><li>I get up at seven o'clock. — «Мен сағат жетіде тұрамын»</li></ul></div>"
 },
 "sort": {
  "title": "Бұл не?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Апта күндері",
    "why": "Апта күндері"
   },
   {
    "id": 2,
    "label": "Менің күнім",
    "why": "Менің күнім"
   },
   {
    "id": 3,
    "label": "Уақыт",
    "why": "Уақыт"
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
    "Monday не білдіреді? (қазақша)",
    [
     "дүйсенбі"
    ],
    "Monday — «дүйсенбі»."
   ],
   [
    "Sunday не білдіреді? (қазақша)",
    [
     "жексенбі"
    ],
    "Sunday — «жексенбі»."
   ],
   [
    "get up не білдіреді? (қазақша)",
    [
     "тұру",
     "ұйқыдан тұру"
    ],
    "Get up — «тұру»."
   ],
   [
    "It's three o'clock не білдіреді? (қазақша)",
    [
     "сағат үш",
     "қазір сағат үш"
    ],
    "It's three o'clock — «Сағат үш»."
   ],
   [
    "Сөзді жаз: What time do you get ____? (тұру)",
    [
     "up"
    ],
    "Get up — «тұру»."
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
     "Monday — дүйсенбі",
     1
    ],
    [
     "Friday — сенбі",
     0,
     "Friday — жұма, ал сенбі — Saturday"
    ],
    [
     "Sunday — жексенбі",
     1
    ]
   ],
   [
    [
     "Get up «тұру» дегенді білдіреді",
     1
    ],
    [
     "Go to bed «мектепке бару» дегенді білдіреді",
     0,
     "Go to bed — «ұйықтауға жату»"
    ],
    [
     "It's five o'clock «Сағат бес» дегенді білдіреді",
     1
    ]
   ]
  ]
 },
 "write": {
  "task": "Сағат нешеде тұратыныңды және сағат нешеде мектепке баратыныңды ағылшынша жаз. Аудармасын қосуға болады.",
  "ph": "Осында жаз",
  "sample": "I get up at seven o'clock. I go to school at eight o'clock. — Мен сағат жетіде тұрамын. Мен сағат сегізде мектепке барамын.",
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
    "q": "«Жұма» ағылшынша қалай болады?",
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
    "expl": "Жұма — Friday."
   },
   {
    "q": "go to bed не білдіреді?",
    "opts": [
     [
      "a",
      "ұйықтауға жату"
     ],
     [
      "b",
      "мектепке бару"
     ],
     [
      "c",
      "тұру"
     ]
    ],
    "a": "a",
    "expl": "Go to bed — ұйықтауға жату."
   },
   {
    "q": "«Сағат неше?» деп қалай сұрайды",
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
    "q": "«Мен сағат жетіде тұрамын» деп қалай айтады?",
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
    "q": "Қай күндер — демалыс күндері?",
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
    "expl": "Демалыс күндері — Saturday және Sunday."
   }
  ]
 }
});
