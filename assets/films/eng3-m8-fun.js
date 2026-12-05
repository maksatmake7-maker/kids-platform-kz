(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m8-fun', { lang:'ru-RU', v:3, scenes:[
    { say:"Занятия: paint a picture — рисовать, listen to music — слушать музыку, take a photo — фотографировать, eat ice cream — есть мороженое.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Занятия (1)",{s:8.5,d:.2})+w(80,38,"paint a picture · listen to music · take a photo · eat ice cream",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Ещё: play the guitar — играть на гитаре, read a book — читать, catch a fish — поймать рыбу, make a sandcastle — строить замок из песка, look for shells — искать ракушки.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Занятия (2)",{s:8.5,d:.2})+w(80,38,"play the guitar · read a book · catch a fish · make a sandcastle",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Чтобы предложить, скажи Let's и глагол: Let's take a photo! Let's eat ice cream!",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Let's…",{s:8.5,d:.2})+w(80,38,"Let's take a photo! · Let's eat ice cream!",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Отвечаем: Good idea! Или: I'm not sure. Или: Sorry, I don't want to.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Ответы",{s:8.5,d:.2})+w(80,38,"Good idea! · I'm not sure. · Sorry, I don't want to.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Можно спросить: Can we go shopping? Yes, we can. No, we can't. С we can — «мы можем».",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Can we…?",{s:8.5,d:.2})+w(80,38,"Can we go shopping? · Yes, we can.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
