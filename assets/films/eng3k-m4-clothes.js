(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m4-clothes', { lang:'ru-RU', v:3, scenes:[
    { say:"Жеңіл киім: T-shirt — футболка, shorts — шорты, dress — көйлек, skirt — юбка, sandals — сандал.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Жазғы киім",{s:8.5,d:.2})+w(80,38,"T-shirt · shorts · dress · skirt · sandals",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Жылы киім: coat — пальто, jacket — күртке, jumper — свитер, scarf — шарф, hat — бөрік, boots — етік.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Қысқы киім",{s:8.5,d:.2})+w(80,38,"coat · jacket · jumper · scarf · hat · boots",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Басқа киім: shirt — жейде, trousers — шалбар, jeans — джинсы.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Күнделікті киім",{s:8.5,d:.2})+w(80,38,"shirt · trousers · jeans",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"wear сөзі «киіп жүру» дегенді білдіреді. I wear shorts in summer. I wear a coat in winter.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"wear — киіп жүру",{s:8.5,d:.2})+w(80,38,"I wear shorts in summer.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Затты сұраймыз: Give me my coat, please. It's winter. It's cold.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Затты сұраймыз",{s:8.5,d:.2})+w(80,38,"Give me my coat, please.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
