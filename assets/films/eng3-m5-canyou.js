(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m5-canyou', { lang:'ru-RU', v:3, scenes:[
    { say:"Вопрос с can: can идёт вперёд. You can swim → Can you swim?",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Вопрос",{s:8.5,d:.2})+w(80,38,"You can swim. → Can you swim?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Ответ «да»: Yes, I can. Ответ «нет»: No, I can't.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Ответы",{s:8.5,d:.2})+w(80,38,"Yes, I can. · No, I can't.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Про других: Can he sing? Yes, he can. Can she dance? No, she can't. Can they swim? Yes, they can.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Про других",{s:8.5,d:.2})+w(80,38,"Can he sing? · Yes, he can.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Чтобы узнать всё, что человек умеет, спроси What can you do?",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Что умеешь?",{s:8.5,d:.2})+w(80,38,"What can you do?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Ответ: I can dance and I can sing. But I can't paint. But значит «но».",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"И, но",{s:8.5,d:.2})+w(80,38,"I can dance and sing, but I can't paint.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
