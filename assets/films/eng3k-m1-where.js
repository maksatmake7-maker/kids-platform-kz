(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m1-where', { lang:'ru-RU', v:3, scenes:[
    { say:"Адамның қайдан екенін сұрау үшін Where are you from? де — Сен қайдансың?",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Сен қайдансың?",{s:8.5,d:.2})+w(80,38,"Where are you from?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Жауап береміз: I'm from Kazakhstan — мен Қазақстанданмын. Басқа ел: Great Britain — Ұлыбритания.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Қай елден",{s:8.5,d:.2})+w(80,38,"I'm from Kazakhstan. · Great Britain",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Танысқанда Nice to meet you! деп айтамыз — танысқаныма қуаныштымын.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Танысқаныма қуаныштымын",{s:8.5,d:.2})+w(80,38,"Nice to meet you!",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Есімдіктер: I — мен, you — сен, he — ол, she — ол, it — ол (зат, жануар), we — біз, they — олар.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Есімдіктер",{s:8.5,d:.2})+w(80,38,"I · you · he · she · it · we · they",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Есімдіктермен: I am, you are, he is, she is, it is, we are, they are. Мысалы: We are friends — біз доспыз.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"am, is, are",{s:8.5,d:.2})+w(80,38,"I am · he is · we are · they are",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
