(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4-u72', { lang:'ru-RU', v:3, scenes:[
    { say:"Kazakhstan and Great Britain — Казахстан и Великобритания. Наша цель — две страны, путешествия, как пройти, must и mustn't.",
      svg:h.svg(w(80,16,"Kazakhstan and Great Britain…",{s:8,c:Y,d:.1})+w(80,34,"Цель урока",{s:7,c:'#FFD21F',d:0.8})+w(80,48,"две страны, путешествия, как",{s:6,c:'#fff',d:1.8})+w(80,62,"пройти, must и mustn't",{s:6,c:'#fff',d:2.8}),'board'), dur:13 },
    { say:"Страны и города. Kazakhstan — Казахстан. Astana — Астана. Great Britain — Великобритания.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Страны и города",{s:8.5,d:.2})+w(80,38,"Kazakhstan — Казахстан",{s:6.5,c:'#fff',d:0.8})+w(80,52,"Astana — Астана",{s:6.5,c:'#fff',d:1.8})+w(80,66,"Great Britain — Великобритания",{s:6.5,c:'#fff',d:2.8}),'board'), dur:9 },
    { say:"Кто откуда. Kazakh — казахстанский, казах. British — британский, британец. English — английский.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Кто откуда",{s:8.5,d:.2})+w(80,38,"Kazakh — казахстанский, казах",{s:6.5,c:'#fff',d:0.8})+w(80,52,"British — британский, британец",{s:6.5,c:'#fff',d:1.8})+w(80,66,"English — английский",{s:6.5,c:'#fff',d:2.8}),'board'), dur:10 },
    { say:"Символы и места. flag — флаг. Big Ben — Биг-Бен. Baiterek — Байтерек.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Символы и места",{s:8.5,d:.2})+w(80,38,"flag — флаг",{s:6.5,c:'#fff',d:0.8})+w(80,52,"Big Ben — Биг-Бен",{s:6.5,c:'#fff',d:1.8})+w(80,66,"Baiterek — Байтерек",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Как мы путешествуем. by plane — на самолёте. by train — на поезде. by car — на машине.",
      svg:h.svg('<rect width="160" height="22" fill="#8E5BD9"/>'+w(80,15,"Как мы путешествуем",{s:8.5,d:.2})+w(80,38,"by plane — на самолёте",{s:6.5,c:'#fff',d:0.8})+w(80,52,"by train — на поезде",{s:6.5,c:'#fff',d:1.8})+w(80,66,"by car — на машине",{s:6.5,c:'#fff',d:2.8}),'board'), dur:9 },
    { say:"Теперь — практика!",
      svg:h.svg(w(80,16,"Итог",{s:8,c:Y,d:.1})+w(80,34,"Теперь — практика!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
