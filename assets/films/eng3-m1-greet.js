(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m1-greet', { lang:'ru-RU', v:3, scenes:[
    { say:"Чтобы поздороваться, скажи Hello или Hi. Утром говорим Good morning, днём Good afternoon, вечером Good evening.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Здороваемся",{s:8.5,d:.2})+w(80,38,"Hello · Hi · Good morning · Good afternoon · Good evening",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Чтобы попрощаться, скажи Goodbye или Bye. Ещё можно сказать See you later — увидимся. На ночь говорим Good night.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Прощаемся",{s:8.5,d:.2})+w(80,38,"Goodbye · Bye · See you later · Good night",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Чтобы узнать имя, спроси What's your name? — Как тебя зовут?",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Спрашиваем имя",{s:8.5,d:.2})+w(80,38,"What's your name?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Отвечаем: My name is Aru. Или короче: I'm Aru. Обе фразы значат «Меня зовут Ару».",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Называем имя",{s:8.5,d:.2})+w(80,38,"My name is Aru. · I'm Aru.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Вот маленький диалог: Hello! — Hi! — What's your name? — I'm Aru. — Nice to meet you!",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Мини-диалог",{s:8.5,d:.2})+w(80,38,"Hello! · What's your name? · I'm Aru.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
