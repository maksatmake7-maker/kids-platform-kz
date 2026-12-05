(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m1-friends', { lang:'ru-RU', v:3, scenes:[
    { say:"Чтобы спросить «как дела», скажи How are you? Ответ: Fine, thanks. Можно ещё: I'm great, thanks!",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Как дела?",{s:8.5,d:.2})+w(80,38,"How are you? · Fine, thanks. · I'm great, thanks!",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Friend — это друг или подруга. Представляем друга так: This is Tom. This — «это».",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Это мой друг",{s:8.5,d:.2})+w(80,38,"friend — друг · This is Tom.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"He is — он, значит о мальчике. Коротко: He's. Пример: He's my friend — он мой друг.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"He's — он",{s:8.5,d:.2})+w(80,38,"He is = He's · He's my friend.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"She is — она, значит о девочке. Коротко: She's. Пример: She's my friend — она моя подруга.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"She's — она",{s:8.5,d:.2})+w(80,38,"She is = She's · She's my friend.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Вместе: This is Mia. She's my friend. How are you, Mia? — Fine, thanks.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Мини-диалог",{s:8.5,d:.2})+w(80,38,"This is Mia. She's my friend.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
