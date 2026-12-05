(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m6-food', { lang:'ru-RU', v:3, scenes:[
    { say:"Еда: chicken — курица, egg — яйцо, salad — салат, fish — рыба.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Еда (1)",{s:8.5,d:.2})+w(80,38,"chicken · egg · salad · fish",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Ещё еда: rice — рис, meat — мясо, soup — суп.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Еда (2)",{s:8.5,d:.2})+w(80,38,"rice · meat · soup",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Глагол eat — «есть». I eat rice. We eat soup. She eats fish. С he, she добавляем s: eats.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"eat",{s:8.5,d:.2})+w(80,38,"I eat rice. · She eats fish.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Как часто? every day — каждый день. on Sundays — по воскресеньям. I eat fish on Saturdays.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Как часто",{s:8.5,d:.2})+w(80,38,"every day · on Sundays",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Вопрос: Do you eat eggs every day? Yes, I do. No, I don't. Про других: Do they eat salad? Yes, they do.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Вопрос",{s:8.5,d:.2})+w(80,38,"Do you eat eggs every day?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
