RusLesson.run({
 "key": "bilim_eng3k_m4-check_v1",
 "film": "eng3k-m4-check",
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
  "title": "Weather: қайталау және тексеру",
  "goal": "«Ауа райы» модулін қайталау: жыл мезгілдері, ауа райы, I like, Do/Does, киім",
  "html": "<div class=\"rule\"><b>Есіңде болсын:</b><ul><li>Жыл мезгілдері мен істер: In summer, I swim</li><li>Ауа райы: hot, cold, sunny, rainy; What's the weather like?</li><li>I like / I don't like; Do you like…? Yes, I do</li><li>Do/Does; киім: coat, boots, shorts; I'm wearing</li></ul></div>"
 },
 "sort": {
  "title": "Қайсысына жатады?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Жыл мезгілдері",
    "why": "Жыл мезгілдері"
   },
   {
    "id": 2,
    "label": "Ауа райы",
    "why": "Ауа райы"
   },
   {
    "id": 3,
    "label": "Киім",
    "why": "Киім"
   }
  ],
  "items": [
   [
    "summer",
    1
   ],
   [
    "autumn",
    1
   ],
   [
    "sunny",
    2
   ],
   [
    "windy",
    2
   ],
   [
    "snowy",
    2
   ],
   [
    "coat",
    3
   ],
   [
    "shorts",
    3
   ],
   [
    "scarf",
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
    "winter не білдіреді? (қазақша)",
    [
     "қыс"
    ],
    "Winter — «қыс»."
   ],
   [
    "«Шуақты» ағылшынша қалай болады? (бір сөз)",
    [
     "sunny"
    ],
    "Sun + y = sunny."
   ],
   [
    "Do немесе Does жаз: ____ she play in the park?",
    [
     "Does"
    ],
    "she-мен Does деп айтамыз."
   ],
   [
    "Жауап бер: Do you like rain? Иә. (Yes, I ...)",
    [
     "do",
     "Yes, I do"
    ],
    "Yes, I do."
   ],
   [
    "boots не білдіреді? (қазақша)",
    [
     "етік",
     "бәтеңке"
    ],
    "Boots — «етік»."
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
     "Summer — жаз",
     1
    ],
    [
     "Cold «ыстық» дегенді білдіреді",
     0,
     "Cold — «суық», ал «ыстық» — hot"
    ],
    [
     "Coat — пальто",
     1
    ]
   ],
   [
    [
     "Does he swim? — Yes, he does.",
     1
    ],
    [
     "I like summer — «Маған жаз ұнайды»",
     1
    ],
    [
     "He doesn't wears a hat",
     0,
     "doesn't-тан кейін етістік s-сіз тұрады: He doesn't wear a hat"
    ]
   ]
  ]
 },
 "write": {
  "task": "Ауа райы мен киім туралы ағылшынша үш сөйлеммен айт: бүгін ауа райы қандай, саған не ұнайды және үстіңде не бар. Аудармасын қосуға болады.",
  "ph": "Осында жаз",
  "sample": "It's cold today. I like snowy days. I'm wearing a coat and boots. — Бүгін суық. Маған қарлы күндер ұнайды. Үстімде пальто мен етік бар.",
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
    "q": "«Ауа райы қандай?» деп қалай айтады?",
    "opts": [
     [
      "a",
      "What's the weather like?"
     ],
     [
      "b",
      "What are you wearing?"
     ],
     [
      "c",
      "Do you like rain?"
     ]
    ],
    "a": "a",
    "expl": "What's the weather like?"
   },
   {
    "q": "«Маған жаңбыр ұнамайды» деп қалай айтады?",
    "opts": [
     [
      "a",
      "I don't like rain."
     ],
     [
      "b",
      "I like rain."
     ],
     [
      "c",
      "I rain don't."
     ]
    ],
    "a": "a",
    "expl": "I don't like rain."
   },
   {
    "q": "Ол (ұл бала) туралы «Ол жүзе ме?» деп қалай сұрайды",
    "opts": [
     [
      "a",
      "Does he swim?"
     ],
     [
      "b",
      "Do he swim?"
     ],
     [
      "c",
      "Is he swim?"
     ]
    ],
    "a": "a",
    "expl": "he-мен — Does."
   },
   {
    "q": "I'm wearing a scarf не білдіреді?",
    "opts": [
     [
      "a",
      "Үстімде шарф бар."
     ],
     [
      "b",
      "Менде шарф бар."
     ],
     [
      "c",
      "Мен шарфты жақсы көремін."
     ]
    ],
    "a": "a",
    "expl": "I'm wearing — «үстімде киілген»."
   },
   {
    "q": "Қыста не киеді?",
    "opts": [
     [
      "a",
      "coat"
     ],
     [
      "b",
      "shorts"
     ],
     [
      "c",
      "sandals"
     ]
    ],
    "a": "a",
    "expl": "Coat — қысқы киім."
   }
  ]
 }
});
