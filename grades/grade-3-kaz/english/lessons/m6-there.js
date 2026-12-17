RusLesson.run({
 "key": "bilim_eng3k_m6-there_v1",
 "film": "eng3k-m6-there",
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
  "title": "Is there…? Are there…? Тәрелкеде не бар",
  "goal": "не бар екенін және не жоқ екенін айту: There is cheese. There aren't noodles. Is there rice?",
  "html": "<div class=\"rule\"><b>Есіңде болсын:</b><ul><li>There is — «бар» (біреу немесе санауға келмейтін тағам): There is cheese in the soup</li><li>There are — «бар» (көп): There are onions in the soup</li><li>There isn't, There aren't — «жоқ»</li><li>Is there rice? — Yes, there is. / No, there isn't. Are there noodles? — Yes, there are. / No, there aren't.</li></ul></div>"
 },
 "sort": {
  "title": "Is, are, isn't немесе aren't?",
  "skill": "calc",
  "cols": [
   {
    "id": 1,
    "label": "There is / Is there",
    "why": "There is / Is there"
   },
   {
    "id": 2,
    "label": "There are / Are there",
    "why": "There are / Are there"
   },
   {
    "id": 3,
    "label": "Жоқ (isn't / aren't)",
    "why": "Жоқ (isn't / aren't)"
   }
  ],
  "items": [
   [
    "There is cheese.",
    1
   ],
   [
    "Is there rice?",
    1
   ],
   [
    "There are onions.",
    2
   ],
   [
    "Are there noodles?",
    2
   ],
   [
    "There isn't any meat.",
    3
   ],
   [
    "There aren't any beans.",
    3
   ],
   [
    "No, there isn't.",
    3
   ],
   [
    "No, there aren't.",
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
    "is немесе are жаз: There ____ cheese in the soup.",
    [
     "is"
    ],
    "Cheese — біреу, демек There is."
   ],
   [
    "is немесе are жаз: There ____ onions in the soup.",
    [
     "are"
    ],
    "Onions — көп, демек There are."
   ],
   [
    "Жауап бер: Is there rice? Иә. (Yes, there ...)",
    [
     "is",
     "Yes, there is"
    ],
    "Yes, there is."
   ],
   [
    "Жауап бер: Are there noodles? Жоқ. (No, there ...)",
    [
     "aren't",
     "are not",
     "No, there aren't"
    ],
    "No, there aren't."
   ],
   [
    "There isn't any meat не білдіреді? (қазақша)",
    [
     "ет жоқ"
    ],
    "There isn't any meat — «Ет жоқ»."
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
     "There is cheese — «Сыр бар»",
     1
    ],
    [
     "There is onions — дұрыс",
     0,
     "Пияз көп, сондықтан There are onions деп айтамыз"
    ],
    [
     "There aren't any noodles — «Кеспе жоқ»",
     1
    ]
   ],
   [
    [
     "Are there noodles? — Yes, there are.",
     1
    ],
    [
     "Is there rice? — Yes, there is.",
     1
    ],
    [
     "Is there meat? — No, there aren't.",
     0,
     "Is there…? сұрағынан кейін No, there isn't деп жауап береміз"
    ]
   ]
  ]
 },
 "write": {
  "task": "Сорпаң немесе түскі асың туралы ағылшынша екі сөйлем жаз: онда не бар және не жоқ. Аудармасын қосуға болады.",
  "ph": "Осында жаз",
  "sample": "There are carrots in my soup. There isn't any meat. — Менің сорпамда сәбіз бар. Ет жоқ.",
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
    "q": "«Сыр бар ма?» деп қалай сұрайды",
    "opts": [
     [
      "a",
      "Is there cheese?"
     ],
     [
      "b",
      "Are there cheese?"
     ],
     [
      "c",
      "There is cheese?"
     ]
    ],
    "a": "a",
    "expl": "Cheese — Is there."
   },
   {
    "q": "«Пияздар бар» деп қалай айтады?",
    "opts": [
     [
      "a",
      "There are onions."
     ],
     [
      "b",
      "There is onions."
     ],
     [
      "c",
      "There onions are."
     ]
    ],
    "a": "a",
    "expl": "Onions — There are."
   },
   {
    "q": "«Жоқ, жоқ» деп қалай жауап береді? (Is there rice? сұрағына)",
    "opts": [
     [
      "a",
      "No, there isn't."
     ],
     [
      "b",
      "No, there aren't."
     ],
     [
      "c",
      "No, there don't."
     ]
    ],
    "a": "a",
    "expl": "No, there isn't."
   },
   {
    "q": "any не білдіреді?",
    "opts": [
     [
      "a",
      "қандай да бір, ешқандай"
     ],
     [
      "b",
      "әрқашан"
     ],
     [
      "c",
      "әрбір"
     ]
    ],
    "a": "a",
    "expl": "Any — «қандай да бір»."
   },
   {
    "q": "«Бізде балық бар ма?» деп қалай сұрайды (қордағы)",
    "opts": [
     [
      "a",
      "Have we got any fish?"
     ],
     [
      "b",
      "Is we got fish?"
     ],
     [
      "c",
      "Do we fish?"
     ]
    ],
    "a": "a",
    "expl": "Have we got any fish?"
   }
  ]
 }
});
