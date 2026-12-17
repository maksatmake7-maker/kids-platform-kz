(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m8-fun', { lang:'ru-RU', v:3, scenes:[
    { say:"Іс-әрекеттер: paint a picture — сурет салу, listen to music — музыка тыңдау, take a photo — суретке түсіру, eat ice cream — балмұздақ жеу.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Іс-әрекеттер (1)",{s:8.5,d:.2})+w(80,38,"paint a picture · listen to music · take a photo · eat ice cream",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Тағы: play the guitar — гитарада ойнау, read a book — кітап оқу, catch a fish — балық ұстау, make a sandcastle — құмнан қамал жасау, look for shells — бақалшақ іздеу.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Іс-әрекеттер (2)",{s:8.5,d:.2})+w(80,38,"play the guitar · read a book · catch a fish · make a sandcastle",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Ұсыныс жасау үшін Let's және етістік айт: Let's take a photo! Let's eat ice cream!",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Let's…",{s:8.5,d:.2})+w(80,38,"Let's take a photo! · Let's eat ice cream!",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Жауап береміз: Good idea! Немесе: I'm not sure. Немесе: Sorry, I don't want to.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Жауаптар",{s:8.5,d:.2})+w(80,38,"Good idea! · I'm not sure. · Sorry, I don't want to.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Сұрауға болады: Can we go shopping? Yes, we can. No, we can't. We can — «біз аламыз».",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Can we…?",{s:8.5,d:.2})+w(80,38,"Can we go shopping? · Yes, we can.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
