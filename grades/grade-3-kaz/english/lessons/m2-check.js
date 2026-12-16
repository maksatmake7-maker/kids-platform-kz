RusLesson.run({
 "key": "bilim_eng3k_m2-check_v1",
 "film": "eng3k-m2-check",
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
  "title": "My school: қайталау және тексеру",
  "goal": "«Мектеп» модулін қайталау: командалар, заттар, this/that, I've got, in/on/under, 20-ға дейінгі сандар",
  "html": "<div class=\"rule\"><b>Есіңде болсын:</b><ul><li>Командалар: Stand up, Sit down, Open your book</li><li>Заттар: pen, pencil, ruler, rubber, book, bag; a/an</li><li>What's this? This/that, these/those; I've got / I haven't got</li><li>in, on, under; 11–20 сандары; There is / There are</li></ul></div>"
 },
 "sort": {
  "title": "Қайсысына жатады?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Командалар",
    "why": "Командалар"
   },
   {
    "id": 2,
    "label": "Сөмкедегі заттар",
    "why": "Сөмкедегі заттар"
   },
   {
    "id": 3,
    "label": "Бұл қайда?",
    "why": "Бұл қайда?"
   }
  ],
  "items": [
   [
    "Stand up!",
    1
   ],
   [
    "Sit down!",
    1
   ],
   [
    "pen",
    2
   ],
   [
    "ruler",
    2
   ],
   [
    "rubber",
    2
   ],
   [
    "in",
    3
   ],
   [
    "on",
    3
   ],
   [
    "under",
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
    "Close your book не білдіреді? (қазақша)",
    [
     "кітабыңды жап",
     "кітабыңызды жабыңыз"
    ],
    "Close your book — «Кітабыңды жап»."
   ],
   [
    "a немесе an жаз: It's ___ orange.",
    [
     "an"
    ],
    "Orange дауысты дыбыстан басталады, демек an."
   ],
   [
    "I haven't got a pen не білдіреді? (қазақша)",
    [
     "менде қалам жоқ"
    ],
    "Haven't got — «жоқ»."
   ],
   [
    "Сөзді жаз: The book is ____ the desk. (үстінде)",
    [
     "on"
    ],
    "Үстінде — on."
   ],
   [
    "fifteen сөзінің саны қандай? (санмен)",
    [
     "15"
    ],
    "Fifteen — бұл 15."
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
     "Stand up «тұр» дегенді білдіреді",
     1
    ],
    [
     "Under «үстінде» дегенді білдіреді",
     0,
     "Under — «астында»"
    ],
    [
     "Pen «қалам» дегенді білдіреді",
     1
    ]
   ],
   [
    [
     "There are ten desks — «Он парта бар»",
     1
    ],
    [
     "These are books — «Мыналар – кітаптар»",
     1
    ],
    [
     "I've got «менде жоқ» дегенді білдіреді",
     0,
     "I've got — «менде бар»"
    ]
   ]
  ]
 },
 "write": {
  "task": "Сыныбың немесе сөмкең туралы ағылшынша үш сөйлеммен айт: сенде не бар, ол қайда жатыр және қанша. Аудармасын қосуға болады.",
  "ph": "Осында жаз",
  "sample": "I've got a pen and a book. The book is in my bag. There are fifteen desks in my class. — Менде қалам мен кітап бар. Кітап менің сөмкемнің ішінде. Менің сыныбымда он бес парта бар.",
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
    "q": "«Кітабыңды аш» деп қалай айтады?",
    "opts": [
     [
      "a",
      "Open your book."
     ],
     [
      "b",
      "Close your book."
     ],
     [
      "c",
      "Stand up."
     ]
    ],
    "a": "a",
    "expl": "Open your book."
   },
   {
    "q": "These are books не білдіреді?",
    "opts": [
     [
      "a",
      "Бұл – кітаптар."
     ],
     [
      "b",
      "Бұл – кітап."
     ],
     [
      "c",
      "Кітаптар қайда?"
     ]
    ],
    "a": "a",
    "expl": "These are books — «Мыналар – кітаптар»."
   },
   {
    "q": "«Менде қалам бар» деп қалай айтады?",
    "opts": [
     [
      "a",
      "I've got a pen."
     ],
     [
      "b",
      "I haven't got a pen."
     ],
     [
      "c",
      "I'm a pen."
     ]
    ],
    "a": "a",
    "expl": "I've got a pen."
   },
   {
    "q": "under не білдіреді?",
    "opts": [
     [
      "a",
      "астында"
     ],
     [
      "b",
      "үстінде"
     ],
     [
      "c",
      "ішінде"
     ]
    ],
    "a": "a",
    "expl": "Under — «астында»."
   },
   {
    "q": "«Он екі парта бар» деп қалай айтады?",
    "opts": [
     [
      "a",
      "There are twelve desks."
     ],
     [
      "b",
      "There is twelve desks."
     ],
     [
      "c",
      "Twelve desks is."
     ]
    ],
    "a": "a",
    "expl": "Парта көп — There are."
   }
  ]
 }
});
