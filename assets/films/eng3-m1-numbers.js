(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m1-numbers', { lang:'ru-RU', v:3, scenes:[
    { say:"Считаем от одного до пяти: one, two, three, four, five.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Числа 1–5",{s:8.5,d:.2})+w(80,38,"1 one · 2 two · 3 three · 4 four · 5 five",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Продолжаем: six, seven, eight, nine, ten.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Числа 6–10",{s:8.5,d:.2})+w(80,38,"6 six · 7 seven · 8 eight · 9 nine · 10 ten",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Чтобы узнать возраст, спроси How old are you? Это значит: сколько тебе лет?",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Спрашиваем возраст",{s:8.5,d:.2})+w(80,38,"How old are you?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Отвечаем: I'm nine — мне девять. I'm ten — мне десять. После I'm ставим число.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Называем возраст",{s:8.5,d:.2})+w(80,38,"I'm nine. · I'm ten.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Вместе: How old are you? — I'm eight. And you? — I'm nine.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Мини-диалог",{s:8.5,d:.2})+w(80,38,"How old are you? · I'm eight.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
