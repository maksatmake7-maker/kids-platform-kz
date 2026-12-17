RusLesson.run({
 "key": "bilim_eng3k_m8-lost_v1",
 "film": "eng3k-m8-lost",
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
  "title": "Where's my…? Менің заттарым қайда",
  "goal": "заттарды іздеу: Where's my hat? Where are my sunglasses? They're on my head!",
  "html": "<div class=\"rule\"><b>Есіңде болсын:</b><ul><li>Where's my hat? — «Менің қалпағым қайда?». It's on my head. — «Менің басымда»</li><li>Where are my sunglasses? — «Менің көзілдірігім қайда?». They're on my head.</li><li>It isn't in the box. — «Ол қорапта жоқ». They aren't in my bag. — «Олар менің сөмкемде жоқ»</li><li>Бір зат: It's / It isn't. Көп: They're / They aren't</li></ul></div>"
 },
 "sort": {
  "title": "Бір зат па, бірнеше зат па?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Бір (It's / Where's)",
    "why": "Бір (It's / Where's)"
   },
   {
    "id": 2,
    "label": "Бірнеше (They're / Where are)",
    "why": "Бірнеше (They're / Where are)"
   }
  ],
  "items": [
   [
    "Where's my hat?",
    1
   ],
   [
    "It's on my head.",
    1
   ],
   [
    "It isn't in the box.",
    1
   ],
   [
    "Where's my map?",
    1
   ],
   [
    "Where are my sunglasses?",
    2
   ],
   [
    "They're on my head.",
    2
   ],
   [
    "They aren't in my bag.",
    2
   ],
   [
    "Where are my shells?",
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
    "is немесе are жаз: Where ____ my hat?",
    [
     "is",
     "'s"
    ],
    "Hat — бір зат, демек Where is (Where's)."
   ],
   [
    "is немесе are жаз: Where ____ my sunglasses?",
    [
     "are"
    ],
    "Sunglasses — көп, демек Where are."
   ],
   [
    "It's on my head не білдіреді? (қазақша)",
    [
     "ол менің басымда",
     "менің басымда"
    ],
    "It's on my head — «Ол менің басымда»."
   ],
   [
    "They aren't in my bag не білдіреді? (қазақша)",
    [
     "олар менің сөмкемде жоқ",
     "олар сөмкеде жоқ"
    ],
    "They aren't — «олар жоқ»."
   ],
   [
    "sunglasses не білдіреді? (қазақша)",
    [
     "күн көзілдірігі",
     "көзілдірік"
    ],
    "Sunglasses — «күн көзілдірігі»."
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
     "Where's my hat? — «Менің қалпағым қайда?»",
     1
    ],
    [
     "Where's my sunglasses? — дұрыс",
     0,
     "Көзілдірік — көп: Where are my sunglasses?"
    ],
    [
     "It isn't in the box — «Ол қорапта жоқ»",
     1
    ]
   ],
   [
    [
     "They're on my head — «Олар менің басымда»",
     1
    ],
    [
     "They aren't in my bag — «Олар сөмкеде жоқ»",
     1
    ],
    [
     "It aren't in the box.",
     0,
     "it-пен isn't деп айтамыз: It isn't in the box"
    ]
   ]
  ]
 },
 "write": {
  "task": "Өз затың қайда екенін (бір немесе бірнеше) ағылшынша сұра және жауабын жаз. Аудармасын қосуға болады.",
  "ph": "Осында жаз",
  "sample": "Where are my sunglasses? They're on my head! — Менің көзілдірігім қайда? Ол менің басымда!",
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
    "q": "«Менің қалпағым қайда?» деп қалай сұрайды",
    "opts": [
     [
      "a",
      "Where's my hat?"
     ],
     [
      "b",
      "Where are my hat?"
     ],
     [
      "c",
      "What's my hat?"
     ]
    ],
    "a": "a",
    "expl": "Hat — бір зат: Where's."
   },
   {
    "q": "«Менің көзілдірігім қайда?» деп қалай сұрайды",
    "opts": [
     [
      "a",
      "Where are my sunglasses?"
     ],
     [
      "b",
      "Where's my sunglasses?"
     ],
     [
      "c",
      "Where sunglasses?"
     ]
    ],
    "a": "a",
    "expl": "Көзілдірік — көп: Where are."
   },
   {
    "q": "«Олар қорапта жоқ» деп қалай айтады?",
    "opts": [
     [
      "a",
      "They aren't in the box."
     ],
     [
      "b",
      "They isn't in the box."
     ],
     [
      "c",
      "It aren't box."
     ]
    ],
    "a": "a",
    "expl": "they-мен — aren't."
   },
   {
    "q": "on my head не білдіреді?",
    "opts": [
     [
      "a",
      "менің басымда"
     ],
     [
      "b",
      "менің ойымда"
     ],
     [
      "c",
      "менің басымның астында"
     ]
    ],
    "a": "a",
    "expl": "On — «үстінде»."
   },
   {
    "q": "«Ол үстелдің үстінде» деп қалай айтады?",
    "opts": [
     [
      "a",
      "It's on the desk."
     ],
     [
      "b",
      "They're on the desk."
     ],
     [
      "c",
      "It on desk."
     ]
    ],
    "a": "a",
    "expl": "Бір зат — It's."
   }
  ]
 }
});
