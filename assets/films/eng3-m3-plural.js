(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m3-plural', { lang:'ru-RU', v:3, scenes:[
    { say:"Brother — это один брат. Чтобы сказать «братья», добавляем s: brothers. Sister — sisters.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Brother — brothers",{s:8.5,d:.2})+w(80,38,"brother → brothers · sister → sisters",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Так же с вещами: cat → cats, pencil → pencils, sock → socks, book → books.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Ещё примеры",{s:8.5,d:.2})+w(80,38,"cat → cats · pencil → pencils · book → books",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Когда один, говорим a или an: a book. Когда много, a не нужен: two books.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"a и много",{s:8.5,d:.2})+w(80,38,"a book → two books",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Чтобы спросить количество, говорим How many? How many sisters have you got? — Сколько у тебя сестёр?",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"How many?",{s:8.5,d:.2})+w(80,38,"How many sisters have you got?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Ответ: I've got two sisters and one brother. После two и больше говорим sisters, а после one — brother.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Ответ",{s:8.5,d:.2})+w(80,38,"two sisters · one brother",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
