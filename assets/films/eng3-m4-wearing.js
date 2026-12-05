(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m4-wearing', { lang:'ru-RU', v:3, scenes:[
    { say:"Чтобы спросить, что надето прямо сейчас, говорим What are you wearing?",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Что надето?",{s:8.5,d:.2})+w(80,38,"What are you wearing?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Отвечаем: I'm wearing a red hat and a blue scarf. I'm wearing = I am wearing.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Что на мне",{s:8.5,d:.2})+w(80,38,"I'm wearing a red hat.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Про другого: Is he wearing a hat? Yes, he is. Is she wearing a yellow T-shirt? No, she isn't.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Про него и неё",{s:8.5,d:.2})+w(80,38,"Is he wearing a hat? · Yes, he is.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Если мы говорим вообще (не сейчас), используем wear: I don't wear trousers in summer. He doesn't wear a T-shirt in winter.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Не ношу",{s:8.5,d:.2})+w(80,38,"I don't wear · he doesn't wear",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Запомни: после doesn't глагол без s: He doesn't wear shorts. Он носит: He wears shorts.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Без s после doesn't",{s:8.5,d:.2})+w(80,38,"He wears · he doesn't wear",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
