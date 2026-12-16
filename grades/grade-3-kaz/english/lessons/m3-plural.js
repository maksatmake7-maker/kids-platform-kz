RusLesson.run({
 "key": "bilim_eng3k_m3-plural_v1",
 "film": "eng3k-m3-plural",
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
  "title": "One and many: бір және көп (-s)",
  "goal": "бір зат және көп зат туралы айту: brother — brothers",
  "html": "<div class=\"rule\"><b>Есіңде болсын:</b><ul><li>Бір зат — singular (a cat). Көп зат — plural (cats)</li><li>Көптік алу үшін көбіне -s қосамыз: brother → brothers, sister → sisters</li><li>cat → cats, pencil → pencils, sock → socks, book → books</li><li>How many sisters have you got? — «Сенің неше әпкең бар?»</li></ul></div>"
 },
 "sort": {
  "title": "Бір ме, көп пе?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "Бір (singular)",
    "why": "Бір (singular)"
   },
   {
    "id": 2,
    "label": "Көп (plural)",
    "why": "Көп (plural)"
   }
  ],
  "items": [
   [
    "a cat",
    1
   ],
   [
    "a pencil",
    1
   ],
   [
    "a sister",
    1
   ],
   [
    "one book",
    1
   ],
   [
    "three cats",
    2
   ],
   [
    "two pencils",
    2
   ],
   [
    "two sisters",
    2
   ],
   [
    "five books",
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
    "Көптік түрде жаз: one brother, two ____",
    [
     "brothers"
    ],
    "s қосамыз: brothers."
   ],
   [
    "Көптік түрде жаз: one cat, three ____",
    [
     "cats"
    ],
    "Cat → cats."
   ],
   [
    "Көптік түрде жаз: one book, five ____",
    [
     "books"
    ],
    "Book → books."
   ],
   [
    "How many? не білдіреді? (қазақша)",
    [
     "қанша",
     "неше"
    ],
    "How many? — «Қанша?»"
   ],
   [
    "two sisters не білдіреді? (қазақша)",
    [
     "екі әпке",
     "екі қарындас"
    ],
    "Two sisters — «екі әпке»."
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
     "Cat → cats",
     1
    ],
    [
     "Pencil → pencil",
     0,
     "Көп қарындаш — pencils"
    ],
    [
     "Book → books",
     1
    ]
   ],
   [
    [
     "How many? «қанша?» дегенді білдіреді",
     1
    ],
    [
     "Two brother — дұрыс",
     0,
     "two-дан кейін brothers дейміз"
    ],
    [
     "I've got one sister — «Менің бір әпкем бар»",
     1
    ]
   ]
  ]
 },
 "write": {
  "task": "Аға-інілерің мен әпке-қарындастарың қанша екенін ағылшынша жаз. Егер олар жоқ болса, жоқ екенін жаз. Аудармасын қосуға болады.",
  "ph": "Осында жаз",
  "sample": "I've got one sister. I haven't got any brothers. — Менің бір әпкем бар. Менің аға-інім жоқ.",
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
    "q": "«Екі әпке» қалай болады?",
    "opts": [
     [
      "a",
      "two sisters"
     ],
     [
      "b",
      "two sister"
     ],
     [
      "c",
      "twos sister"
     ]
    ],
    "a": "a",
    "expl": "Екі әпке — two sisters."
   },
   {
    "q": "«Үш мысық» қалай болады?",
    "opts": [
     [
      "a",
      "three cats"
     ],
     [
      "b",
      "three cat"
     ],
     [
      "c",
      "cats three"
     ]
    ],
    "a": "a",
    "expl": "Three cats."
   },
   {
    "q": "How many sisters? не білдіреді?",
    "opts": [
     [
      "a",
      "Неше әпке?"
     ],
     [
      "b",
      "Әпкелер қайда?"
     ],
     [
      "c",
      "Әпке кім?"
     ]
    ],
    "a": "a",
    "expl": "How many — «қанша»."
   },
   {
    "q": "Көптік алу үшін не қосу керек?",
    "opts": [
     [
      "a",
      "-s"
     ],
     [
      "b",
      "-a"
     ],
     [
      "c",
      "-the"
     ]
    ],
    "a": "a",
    "expl": "Көбіне -s қосамыз."
   },
   {
    "q": "Қай сөз көптік түрде?",
    "opts": [
     [
      "a",
      "books"
     ],
     [
      "b",
      "book"
     ],
     [
      "c",
      "a book"
     ]
    ],
    "a": "a",
    "expl": "Books — көп."
   }
  ]
 }
});
