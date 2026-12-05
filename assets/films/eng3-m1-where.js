(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m1-where', { lang:'ru-RU', v:3, scenes:[
    { say:"Чтобы спросить, откуда человек, скажи Where are you from? — Откуда ты?",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Откуда ты?",{s:8.5,d:.2})+w(80,38,"Where are you from?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Отвечаем: I'm from Kazakhstan — я из Казахстана. Другая страна: Great Britain — Великобритания.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Из какой страны",{s:8.5,d:.2})+w(80,38,"I'm from Kazakhstan. · Great Britain",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Когда знакомимся, говорим Nice to meet you! — приятно познакомиться.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Приятно познакомиться",{s:8.5,d:.2})+w(80,38,"Nice to meet you!",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Местоимения: I — я, you — ты, he — он, she — она, it — оно, we — мы, they — они.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Местоимения",{s:8.5,d:.2})+w(80,38,"I · you · he · she · it · we · they",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"С местоимениями: I am, you are, he is, she is, it is, we are, they are. Например: We are friends — мы друзья.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"am, is, are",{s:8.5,d:.2})+w(80,38,"I am · he is · we are · they are",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
