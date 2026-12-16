(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m3-check', { lang:'ru-RU', v:3, scenes:[
    { say:"Отбасын қайталаймыз: mum, dad, brother, sister, grandma, grandpa. Who's that? It's my mum.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Отбасы",{s:8.5,d:.2})+w(80,38,"mum · dad · brother · sister",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Көптікті қайталаймыз: brother → brothers, cat → cats. How many sisters have you got?",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Бір және көп",{s:8.5,d:.2})+w(80,38,"brothers · cats · How many?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Сұрақтарды қайталаймыз: Are you happy? Is he tall? Have you got a sister? Yes, I am. Yes, he is. Yes, I have.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Сұрақтар",{s:8.5,d:.2})+w(80,38,"Are you happy? · Have you got…?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Сипаттауды қайталаймыз: She has got long hair and brown eyes. He hasn't got blue eyes.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Ол қандай болып көрінеді",{s:8.5,d:.2})+w(80,38,"long hair · brown eyes",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Күндер мен уақытты қайталаймыз: Monday, Sunday; It's three o'clock; I get up at seven o'clock.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Күндер және уақыт",{s:8.5,d:.2})+w(80,38,"Monday · o'clock · get up",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
