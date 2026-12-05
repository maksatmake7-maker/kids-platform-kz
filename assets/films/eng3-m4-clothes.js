(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m4-clothes', { lang:'ru-RU', v:3, scenes:[
    { say:"Лёгкая одежда: T-shirt — футболка, shorts — шорты, dress — платье, skirt — юбка, sandals — сандалии.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Летняя одежда",{s:8.5,d:.2})+w(80,38,"T-shirt · shorts · dress · skirt · sandals",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Тёплая одежда: coat — пальто, jacket — куртка, jumper — свитер, scarf — шарф, hat — шапка, boots — ботинки.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Зимняя одежда",{s:8.5,d:.2})+w(80,38,"coat · jacket · jumper · scarf · hat · boots",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Другая одежда: shirt — рубашка, trousers — брюки, jeans — джинсы.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Повседневная одежда",{s:8.5,d:.2})+w(80,38,"shirt · trousers · jeans",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Слово wear значит «носить». I wear shorts in summer. I wear a coat in winter.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"wear — носить",{s:8.5,d:.2})+w(80,38,"I wear shorts in summer.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Просим вещь: Give me my coat, please. It's winter. It's cold.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Просим вещь",{s:8.5,d:.2})+w(80,38,"Give me my coat, please.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
