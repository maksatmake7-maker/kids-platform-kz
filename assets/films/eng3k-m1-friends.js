(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m1-friends', { lang:'ru-RU', v:3, scenes:[
    { say:"«Қалың қалай» деп сұрау үшін How are you? де. Жауабы: Fine, thanks. Тағы да айтуға болады: I'm great, thanks!",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Қалың қалай?",{s:8.5,d:.2})+w(80,38,"How are you? · Fine, thanks. · I'm great, thanks!",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Friend — бұл дос немесе құрбы. Досты былай таныстырамыз: This is Tom. This — «бұл».",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Бұл – менің досым",{s:8.5,d:.2})+w(80,38,"friend — дос · This is Tom.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"He is — «ол», ұл бала туралы айтылады. Қысқаша: He's. Мысал: He's my friend — ол менің досым.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"He's — ол (ұл бала)",{s:8.5,d:.2})+w(80,38,"He is = He's · He's my friend.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"She is — «ол», қыз бала туралы айтылады. Қысқаша: She's. Мысал: She's my friend — ол менің құрбым.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"She's — ол (қыз бала)",{s:8.5,d:.2})+w(80,38,"She is = She's · She's my friend.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Бірге: This is Mia. She's my friend. How are you, Mia? — Fine, thanks.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Шағын диалог",{s:8.5,d:.2})+w(80,38,"This is Mia. She's my friend.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
