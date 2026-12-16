(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m3-happy', { lang:'ru-RU', v:3, scenes:[
    { say:"Сөздер: happy — көңілді, sad — мұңды, tall — ұзын бойлы, short — аласа бойлы.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Қандай адам?",{s:8.5,d:.2})+w(80,38,"happy · sad · tall · short",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Сен туралы сұрақ: Are you happy? Жауап: Yes, I am. Немесе: No, I'm not.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Өзің туралы",{s:8.5,d:.2})+w(80,38,"Are you happy? · Yes, I am. · No, I'm not.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Ол туралы сұрақ (ұл бала немесе қыз бала): Is he tall? Жауап: Yes, he is. Немесе: No, he isn't. Қыз бала туралы: Is she happy? Yes, she is.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Ұл бала және қыз бала туралы",{s:8.5,d:.2})+w(80,38,"Is he tall? · Yes, he is. · No, he isn't.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Көп адам туралы сұрақ: Are they sad? Жауап: Yes, they are. Немесе: No, they aren't.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Көп адам туралы",{s:8.5,d:.2})+w(80,38,"Are they sad? · Yes, they are.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Есіңде сақта: сұрақта am, is, are алға шығады: He is tall → Is he tall? You are happy → Are you happy?",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Сөздердің реті",{s:8.5,d:.2})+w(80,38,"Is he tall? · Are you happy?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
