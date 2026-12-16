RusLesson.run({
 "key": "bilim_eng3k_m4-like_v1",
 "film": "eng3k-m4-like",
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
  "title": "I like… I don't like… Саған не ұнайды",
  "goal": "саған не ұнайтынын және не ұнамайтынын айту: I like summer. I don't like cold weather",
  "html": "<div class=\"rule\"><b>Есіңде болсын:</b><ul><li>I like summer. — «Маған жаз ұнайды»</li><li>I don't like winter. — «Маған қыс ұнамайды». don't = do not</li><li>Do you like rain? — «Саған жаңбыр ұнай ма?». Yes, I do. / No, I don't.</li><li>I like summer too. — «Маған да жаз ұнайды»</li></ul></div>"
 },
 "sort": {
  "title": "Ұнай ма, жоқ па?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "I like…",
    "why": "I like…"
   },
   {
    "id": 2,
    "label": "I don't like…",
    "why": "I don't like…"
   }
  ],
  "items": [
   [
    "I like summer.",
    1
   ],
   [
    "I like sunny days.",
    1
   ],
   [
    "I like swimming.",
    1
   ],
   [
    "I like snow.",
    1
   ],
   [
    "I don't like cold weather.",
    2
   ],
   [
    "I don't like rain.",
    2
   ],
   [
    "I don't like windy days.",
    2
   ],
   [
    "I don't like winter.",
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
    "I like summer не білдіреді? (қазақша)",
    [
     "маған жаз ұнайды",
     "мен жазды жақсы көремін"
    ],
    "I like — «маған ұнайды»."
   ],
   [
    "I don't like winter не білдіреді? (қазақша)",
    [
     "маған қыс ұнамайды",
     "мен қысты жақсы көрмеймін"
    ],
    "I don't like — «маған ұнамайды»."
   ],
   [
    "too не білдіреді? (қазақша)",
    [
     "да",
     "де",
     "та",
     "те"
    ],
    "Too — «да, де»."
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
    "Жауап бер: Do you like snow? Жоқ. (No, I ...)",
    [
     "don't",
     "do not",
     "No, I don't"
    ],
    "No, I don't."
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
     "I like «маған ұнайды» дегенді білдіреді",
     1
    ],
    [
     "I don't like «маған ұнайды» дегенді білдіреді",
     0,
     "I don't like — «маған ұнамайды»"
    ],
    [
     "Too «да, де» дегенді білдіреді",
     1
    ]
   ],
   [
    [
     "Do you like rain? — Yes, I do.",
     1
    ],
    [
     "I like summer too — «Маған да жаз ұнайды»",
     1
    ],
    [
     "Do you like snow? — Yes, I does.",
     0,
     "I-мен do деп айтамыз: Yes, I do"
    ]
   ]
  ]
 },
 "write": {
  "task": "Қай мезгіл саған ұнайтынын және қандай ауа райы ұнамайтынын ағылшынша жаз. Аудармасын қосуға болады.",
  "ph": "Осында жаз",
  "sample": "I like summer. I don't like cold weather. — Маған жаз ұнайды. Маған суық ауа райы ұнамайды.",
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
    "q": "«Маған күз ұнайды» деп қалай айтады?",
    "opts": [
     [
      "a",
      "I like autumn."
     ],
     [
      "b",
      "I don't like autumn."
     ],
     [
      "c",
      "I autumn like."
     ]
    ],
    "a": "a",
    "expl": "I like autumn."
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
      "I not rain."
     ]
    ],
    "a": "a",
    "expl": "I don't like rain."
   },
   {
    "q": "«Саған қыс ұнай ма?» деп қалай сұрайды",
    "opts": [
     [
      "a",
      "Do you like winter?"
     ],
     [
      "b",
      "Are you like winter?"
     ],
     [
      "c",
      "You like winter is?"
     ]
    ],
    "a": "a",
    "expl": "Do you like winter?"
   },
   {
    "q": "too не білдіреді?",
    "opts": [
     [
      "a",
      "да | де | та | те"
     ],
     [
      "b",
      "өте"
     ],
     [
      "c",
      "сосын"
     ]
    ],
    "a": "a",
    "expl": "Too — «да, де»."
   },
   {
    "q": "«Иә, ұнайды» деп қалай жауап береді?",
    "opts": [
     [
      "a",
      "Yes, I do."
     ],
     [
      "b",
      "Yes, I am."
     ],
     [
      "c",
      "Yes, I have."
     ]
    ],
    "a": "a",
    "expl": "Yes, I do."
   }
  ]
 }
});
