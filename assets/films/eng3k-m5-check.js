(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m5-check', { lang:'ru-RU', v:3, scenes:[
    { say:"can қайталаймыз: I can dance. I can't fly. Can you swim? Yes, I can. No, I can't.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Can",{s:8.5,d:.2})+w(80,38,"I can · I can't · Can you…?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Спортты қайталаймыз: go skiing, go sailing, go swimming. I like swimming. Let's go skiing!",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Спорт",{s:8.5,d:.2})+w(80,38,"go skiing · I like swimming · Let's go…",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Ойындарды қайталаймыз: play football, play tennis, play volleyball. Do you play tennis? Yes, I do.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Ойындар",{s:8.5,d:.2})+w(80,38,"play football · Do you play…?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Аптаны қайталаймыз: On Mondays, I play football. What day is it today? Today is Friday.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Апта",{s:8.5,d:.2})+w(80,38,"On Mondays · Today is Friday",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"and және but қайталаймыз: I like tennis and football, but I don't like volleyball. So do I. I don't.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"And және but",{s:8.5,d:.2})+w(80,38,"and · but · So do I",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
