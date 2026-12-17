RusLesson.run({
 "key": "bilim_eng3k_m8-shop_v1",
 "film": "eng3k-m8-shop",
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
  "title": "How much is it? Бағасы қанша",
  "goal": "бағасын сұрау және жауап беру: How much is the mug? It's £5. How much are the sunglasses? They're £50",
  "html": "<div class=\"rule\"><b>Есіңде болсын:</b><ul><li>postcard — ашықхат, mug — саптыаяқ, sunglasses — күн көзілдірігі, map — карта, hat — қалпақ</li><li>pound (£) — фунт, dollar ($) — доллар, tenge (₸) — теңге</li><li>How much is the mug? — «Саптыаяқ қанша тұрады?». It's £5. — «Бес фунт»</li><li>How much are the sunglasses? — «Көзілдірік қанша тұрады?». They're £50.</li></ul></div>"
 },
 "sort": {
  "title": "Бұл не?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Тауар",
    "why": "Тауар"
   },
   {
    "id": 2,
    "label": "Ақша",
    "why": "Ақша"
   }
  ],
  "items": [
   [
    "postcard",
    1
   ],
   [
    "mug",
    1
   ],
   [
    "map",
    1
   ],
   [
    "sunglasses",
    1
   ],
   [
    "pound",
    2
   ],
   [
    "dollar",
    2
   ],
   [
    "tenge",
    2
   ],
   [
    "£5",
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
    "How much is the mug не білдіреді? (қазақша)",
    [
     "саптыаяқ қанша тұрады",
     "саптыаяқтың бағасы қанша"
    ],
    "How much is the mug? — «Саптыаяқ қанша тұрады?»"
   ],
   [
    "postcard не білдіреді? (қазақша)",
    [
     "ашықхат"
    ],
    "Postcard — «ашықхат»."
   ],
   [
    "pound не білдіреді? (қазақша)",
    [
     "фунт"
    ],
    "Pound — «фунт»."
   ],
   [
    "is немесе are жаз: How much ____ the hat?",
    [
     "is"
    ],
    "Hat — бір зат, демек is."
   ],
   [
    "is немесе are жаз: How much ____ the postcards?",
    [
     "are"
    ],
    "Postcards — көп, демек are."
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
     "Mug «саптыаяқ» дегенді білдіреді",
     1
    ],
    [
     "Map «ашықхат» дегенді білдіреді",
     0,
     "Map — «карта», ал «ашықхат» — postcard"
    ],
    [
     "Pound «фунт» дегенді білдіреді",
     1
    ]
   ],
   [
    [
     "How much is the hat? — It's £20.",
     1
    ],
    [
     "How much are the sunglasses? — They're £50.",
     1
    ],
    [
     "How much is the postcards?",
     0,
     "Ашықхат көп: How much are the postcards?"
    ]
   ]
  ]
 },
 "write": {
  "task": "Дүкендегі диалогты ағылшынша жаз: бір заттың және бірнеше заттың бағасын сұра. Аудармасын қосуға болады.",
  "ph": "Осында жаз",
  "sample": "How much is the hat? It's twenty pounds. How much are the postcards? They're two pounds. — Қалпақ қанша тұрады? Жиырма фунт. Ашықхаттар қанша тұрады? Екі фунт.",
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
    "q": "«Саптыаяқ қанша тұрады?» деп қалай сұрайды",
    "opts": [
     [
      "a",
      "How much is the mug?"
     ],
     [
      "b",
      "How many is the mug?"
     ],
     [
      "c",
      "How is mug?"
     ]
    ],
    "a": "a",
    "expl": "How much is the mug?"
   },
   {
    "q": "«Көзілдірік қанша тұрады?» деп қалай сұрайды",
    "opts": [
     [
      "a",
      "How much are the sunglasses?"
     ],
     [
      "b",
      "How much is the sunglasses?"
     ],
     [
      "c",
      "How many sunglasses?"
     ]
    ],
    "a": "a",
    "expl": "Көзілдірік — көп: How much are."
   },
   {
    "q": "dollar не білдіреді?",
    "opts": [
     [
      "a",
      "доллар"
     ],
     [
      "b",
      "фунт"
     ],
     [
      "c",
      "теңге"
     ]
    ],
    "a": "a",
    "expl": "Dollar — «доллар»."
   },
   {
    "q": "«Ашықхат» ағылшынша қалай болады?",
    "opts": [
     [
      "a",
      "postcard"
     ],
     [
      "b",
      "mug"
     ],
     [
      "c",
      "map"
     ]
    ],
    "a": "a",
    "expl": "Ашықхат — postcard."
   },
   {
    "q": "«Бұл бес фунт» деп қалай жауап береді?",
    "opts": [
     [
      "a",
      "It's £5."
     ],
     [
      "b",
      "They're £5."
     ],
     [
      "c",
      "It's 5 much."
     ]
    ],
    "a": "a",
    "expl": "It's £5."
   }
  ]
 }
});
