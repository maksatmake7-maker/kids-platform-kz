RusLesson.run({
 "key": "bilim_eng3k_m7-isthere_v1",
 "film": "eng3k-m7-isthere",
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
  "title": "Is there…? Are there any…? Үй туралы сұрақтар",
  "goal": "айналада не бар екенін сұрау: Is there a park? Are there any dogs? How many…?",
  "html": "<div class=\"rule\"><b>Есіңде болсын:</b><ul><li>Is there a park? — «Саябақ бар ма?». Yes, there is. / No, there isn't.</li><li>Are there any dogs? — «Иттер бар ма?». Yes, there are. / No, there aren't.</li><li>How many ducks are there? — «Онда қанша үйрек бар?»</li><li>Көптік: shelf — shelves, box — boxes. some және any-ден кейін сөз көптік түрде тұрады</li></ul></div>"
 },
 "sort": {
  "title": "Біреу ме, көп пе?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Is there… / There is… (біреу)",
    "why": "Is there… / There is… (біреу)"
   },
   {
    "id": 2,
    "label": "Are there… / There are… (көп)",
    "why": "Are there… / There are… (көп)"
   }
  ],
  "items": [
   [
    "Is there a park?",
    1
   ],
   [
    "There is a bed.",
    1
   ],
   [
    "Is there a computer?",
    1
   ],
   [
    "No, there isn't.",
    1
   ],
   [
    "Are there any dogs?",
    2
   ],
   [
    "There are two shelves.",
    2
   ],
   [
    "How many ducks are there?",
    2
   ],
   [
    "No, there aren't.",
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
    "is немесе are жаз: ____ there a park?",
    [
     "Is"
    ],
    "Park — біреу, демек Is there."
   ],
   [
    "is немесе are жаз: ____ there any dogs?",
    [
     "Are"
    ],
    "Dogs — көп, демек Are there."
   ],
   [
    "Жауап бер: Is there a bed? Иә. (Yes, there ...)",
    [
     "is",
     "Yes, there is"
    ],
    "Yes, there is."
   ],
   [
    "Көптік түрін жаз: one shelf, two ____",
    [
     "shelves"
    ],
    "Shelf → shelves."
   ],
   [
    "How many не білдіреді? (қазақша)",
    [
     "қанша"
    ],
    "How many? — «Қанша?»"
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
     "Is there a park? — Yes, there is.",
     1
    ],
    [
     "Are there any dogs? — Yes, there is.",
     0,
     "Are there…? сұрағына Yes, there are деп жауап береміз"
    ],
    [
     "How many? «қанша?» дегенді білдіреді",
     1
    ]
   ],
   [
    [
     "Box → boxes",
     1
    ],
    [
     "Shelf → shelfs",
     0,
     "Дұрысы shelves"
    ],
    [
     "There are two shelves — «Екі сөре бар»",
     1
    ]
   ]
  ]
 },
 "write": {
  "task": "Досыңның бөлмесі туралы ағылшынша екі сұрақ жаз (Is there…? Are there any…?) және жауаптарын. Аудармасын қосуға болады.",
  "ph": "Осында жаз",
  "sample": "Is there a TV in your room? No, there isn't. Are there any shelves? Yes, there are. — Сенің бөлмеңде теледидар бар ма? Жоқ. Сөрелер бар ма? Иә.",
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
    "q": "«Саябақ бар ма?» деп қалай сұрайды",
    "opts": [
     [
      "a",
      "Is there a park?"
     ],
     [
      "b",
      "Are there a park?"
     ],
     [
      "c",
      "There is park?"
     ]
    ],
    "a": "a",
    "expl": "Park — Is there."
   },
   {
    "q": "«Иә, бар» деп қалай жауап береді (Is there a bed? сұрағына)",
    "opts": [
     [
      "a",
      "Yes, there is."
     ],
     [
      "b",
      "Yes, there are."
     ],
     [
      "c",
      "Yes, it is."
     ]
    ],
    "a": "a",
    "expl": "Yes, there is."
   },
   {
    "q": "«Қанша үйрек?» деп қалай сұрайды",
    "opts": [
     [
      "a",
      "How many ducks are there?"
     ],
     [
      "b",
      "How much ducks is?"
     ],
     [
      "c",
      "What ducks are?"
     ]
    ],
    "a": "a",
    "expl": "How many ducks are there?"
   },
   {
    "q": "«Екі сөре» қалай болады?",
    "opts": [
     [
      "a",
      "two shelves"
     ],
     [
      "b",
      "two shelfs"
     ],
     [
      "c",
      "two shelf"
     ]
    ],
    "a": "a",
    "expl": "Two shelves."
   },
   {
    "q": "Are there any bikes? сұрағына «Жоқ» деген қандай жауап?",
    "opts": [
     [
      "a",
      "No, there aren't."
     ],
     [
      "b",
      "No, there isn't."
     ],
     [
      "c",
      "No, there don't."
     ]
    ],
    "a": "a",
    "expl": "No, there aren't."
   }
  ]
 }
});
