RusLesson.run({
 "key": "bilim_eng3k_m6-move_v1",
 "film": "eng3k-m6-move",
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
  "title": "How can we move? Денемізбен қозғаламыз",
  "goal": "денемізбен нені істей алатынымызды айту: I can touch my nose. Touch your ear!",
  "html": "<div class=\"rule\"><b>Есіңде болсын:</b><ul><li>touch — «тию», take — «алу», put — «қою», cross — «айқастыру»</li><li>I can touch my nose. — «Мен мұрныма тие аламын»</li><li>Touch your ear! — «Құлағыңа тис!» Бұл — бұйрық</li><li>Can you touch your toes? — «Сен аяқ саусақтарыңа тие аласың ба?». Yes, I can.</li></ul></div>"
 },
 "sort": {
  "title": "Не істейміз?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Тиеміз",
    "why": "Тиеміз"
   },
   {
    "id": 2,
    "label": "Аламыз және қоямыз",
    "why": "Аламыз және қоямыз"
   },
   {
    "id": 3,
    "label": "Көмек сұраймыз",
    "why": "Көмек сұраймыз"
   }
  ],
  "items": [
   [
    "touch your nose",
    1
   ],
   [
    "touch your toes",
    1
   ],
   [
    "touch your ear",
    1
   ],
   [
    "take your hand",
    2
   ],
   [
    "put your hand on your head",
    2
   ],
   [
    "put your foot down",
    2
   ],
   [
    "help me, please",
    3
   ],
   [
    "can you help me?",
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
    "touch не білдіреді? (қазақша)",
    [
     "тию",
     "тиіп көру",
     "ұстау"
    ],
    "Touch — «тию»."
   ],
   [
    "put не білдіреді? (қазақша)",
    [
     "қою",
     "салу",
     "орналастыру"
    ],
    "Put — «қою»."
   ],
   [
    "help не білдіреді? (қазақша)",
    [
     "көмектесу",
     "көмек"
    ],
    "Help — «көмектесу»."
   ],
   [
    "Жауап бер: Can you touch your nose? Иә. (Yes, I ...)",
    [
     "can",
     "Yes, I can"
    ],
    "Yes, I can."
   ],
   [
    "Сөзді жаз: I can ____ my nose. (тию)",
    [
     "touch"
    ],
    "Touch — «тию»."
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
     "Touch «тию» дегенді білдіреді",
     1
    ],
    [
     "Put «алу» дегенді білдіреді",
     0,
     "Put — «қою», ал «алу» — take"
    ],
    [
     "Help «көмектесу» дегенді білдіреді",
     1
    ]
   ],
   [
    [
     "I can touch my toes — «Мен аяқ саусақтарыма тие аламын»",
     1
    ],
    [
     "Touch your ear! — бұйрық",
     1
    ],
    [
     "Can you help me? — Yes, I do.",
     0,
     "Can you…? сұрағына Yes, I can деп жауап береміз"
    ]
   ]
  ]
 },
 "write": {
  "task": "Досыңа ағылшынша үш бұйрық жаз: денемен не істеу керек (мысалы, Touch your nose!). Аудармасын қосуға болады.",
  "ph": "Осында жаз",
  "sample": "Touch your nose! Put your hand on your head! Cross your fingers! — Мұрныңа тис! Қолыңды басыңа қой! Саусақтарыңды айқастыр!",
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
    "q": "«Мұрныңа тис!» деп қалай айтады?",
    "opts": [
     [
      "a",
      "Touch your nose!"
     ],
     [
      "b",
      "Take your nose!"
     ],
     [
      "c",
      "Put your nose!"
     ]
    ],
    "a": "a",
    "expl": "Touch your nose!"
   },
   {
    "q": "«Маған көмектесші, өтінемін» деп қалай айтады?",
    "opts": [
     [
      "a",
      "Help me, please."
     ],
     [
      "b",
      "I help you."
     ],
     [
      "c",
      "Me help."
     ]
    ],
    "a": "a",
    "expl": "Help me, please."
   },
   {
    "q": "cross your fingers не білдіреді?",
    "opts": [
     [
      "a",
      "саусақтарыңды айқастыр"
     ],
     [
      "b",
      "саусақтарыңды көрсет"
     ],
     [
      "c",
      "саусақтарыңды сындыр"
     ]
    ],
    "a": "a",
    "expl": "Cross — «айқастыру»."
   },
   {
    "q": "Can you touch your toes не білдіреді?",
    "opts": [
     [
      "a",
      "Сен аяқ саусақтарыңа тие аласың ба?"
     ],
     [
      "b",
      "Сенің аяқ саусақтарың бар ма?"
     ],
     [
      "c",
      "Сен аяқ саусақтарыңды жақсы көресің бе?"
     ]
    ],
    "a": "a",
    "expl": "Can you…? — «Сен ... аласың ба?»"
   },
   {
    "q": "«Жоқ, алмаймын» деп қалай жауап береді?",
    "opts": [
     [
      "a",
      "No, I can't."
     ],
     [
      "b",
      "No, I don't."
     ],
     [
      "c",
      "No, I haven't."
     ]
    ],
    "a": "a",
    "expl": "No, I can't."
   }
  ]
 }
});
