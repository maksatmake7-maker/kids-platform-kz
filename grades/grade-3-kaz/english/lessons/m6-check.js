RusLesson.run({
 "key": "bilim_eng3k_m6-check_v1",
 "film": "eng3k-m6-check",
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
  "title": "Health: қайталау және тексеру",
  "goal": "«Денсаулық» модулін қайталау: дене, қозғалыстар, тағам, There is / There are, сүйікті тағам",
  "html": "<div class=\"rule\"><b>Есіңде болсын:</b><ul><li>Дене: head, eye, ear, nose, hand, leg, foot — feet</li><li>Қозғалыстар: touch, take, put; Touch your nose!</li><li>Тағам: chicken, fish, rice, cheese, milk; Do you eat fish every day?</li><li>There is / There are; Would you like some?</li></ul></div>"
 },
 "sort": {
  "title": "Қайсысына жатады?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Дене",
    "why": "Дене"
   },
   {
    "id": 2,
    "label": "Тағам",
    "why": "Тағам"
   },
   {
    "id": 3,
    "label": "Қозғалыстар",
    "why": "Қозғалыстар"
   }
  ],
  "items": [
   [
    "knee",
    1
   ],
   [
    "feet",
    1
   ],
   [
    "nose",
    1
   ],
   [
    "cheese",
    2
   ],
   [
    "soup",
    2
   ],
   [
    "pizza",
    2
   ],
   [
    "touch",
    3
   ],
   [
    "put",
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
    "hand не білдіреді? (қазақша)",
    [
     "қол басы",
     "қол"
    ],
    "Hand — «қол басы»."
   ],
   [
    "Жаз: one foot, two ____",
    [
     "feet"
    ],
    "Foot → feet."
   ],
   [
    "is немесе are жаз: There ____ onions in the soup.",
    [
     "are"
    ],
    "Onions — көп, демек There are."
   ],
   [
    "Would you like some не білдіреді? (қазақша)",
    [
     "аздап алғың келе ме",
     "аздап алғыңыз келе ме"
    ],
    "Would you like some? — «Аздап алғың келе ме?»"
   ],
   [
    "«Сүт» ағылшынша қалай болады? (бір сөз)",
    [
     "milk"
    ],
    "«Сүт» — milk."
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
     "Leg «аяқ» дегенді білдіреді",
     1
    ],
    [
     "Fish «ет» дегенді білдіреді",
     0,
     "Fish — «балық», ал «ет» — meat"
    ],
    [
     "Touch «тию» дегенді білдіреді",
     1
    ]
   ],
   [
    [
     "There are onions — «Пияз бар (көп)»",
     1
    ],
    [
     "Bon appetit — «Ас болсын»",
     1
    ],
    [
     "Is there rice? — No, there aren't.",
     0,
     "Is there…? сұрағынан кейін No, there isn't деп жауап береміз"
    ]
   ]
  ]
 },
 "write": {
  "task": "Тағам туралы ағылшынша үш сөйлеммен айт: күн сайын не жейсің, сүйікті тағамың қандай және досыңа не ұсынасың. Аудармасын қосуға болады.",
  "ph": "Осында жаз",
  "sample": "I eat soup every day. My favourite meal is pasta. Would you like some? — Мен күн сайын сорпа ішемін. Менің сүйікті тағамым — паста. Аздап алғың келе ме?",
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
    "q": "«Мұрныңа тис» деп қалай айтады?",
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
      "Help your nose!"
     ]
    ],
    "a": "a",
    "expl": "Touch your nose!"
   },
   {
    "q": "«Сен күн сайын балық жейсің бе?» деп қалай сұрайды",
    "opts": [
     [
      "a",
      "Do you eat fish every day?"
     ],
     [
      "b",
      "Are you eat fish?"
     ],
     [
      "c",
      "You fish eat?"
     ]
    ],
    "a": "a",
    "expl": "Do you eat fish every day?"
   },
   {
    "q": "«Сыр бар» деп қалай айтады?",
    "opts": [
     [
      "a",
      "There is cheese."
     ],
     [
      "b",
      "There are cheese."
     ],
     [
      "c",
      "There cheese is."
     ]
    ],
    "a": "a",
    "expl": "Cheese — There is."
   },
   {
    "q": "My favourite meal is soup не білдіреді?",
    "opts": [
     [
      "a",
      "Менің сүйікті тағамым — сорпа."
     ],
     [
      "b",
      "Мен күн сайын сорпа ішемін."
     ],
     [
      "c",
      "Сорпа ыстық."
     ]
    ],
    "a": "a",
    "expl": "Favourite — «сүйікті»."
   },
   {
    "q": "«Ас болсын» деп қалай айтады?",
    "opts": [
     [
      "a",
      "Bon appetit!"
     ],
     [
      "b",
      "Good morning!"
     ],
     [
      "c",
      "Goodbye!"
     ]
    ],
    "a": "a",
    "expl": "Bon appetit!"
   }
  ]
 }
});
