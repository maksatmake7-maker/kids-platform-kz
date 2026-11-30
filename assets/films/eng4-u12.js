(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4-u12', { lang:'ru-RU', v:3, scenes:[
    { say:"My daily routine — мой распорядок дня. Наша цель — рассказываем, что и когда делаем каждый день.",
      svg:h.svg(w(80,16,"My daily routine — мой…",{s:8,c:Y,d:.1})+w(80,34,"Цель урока",{s:7,c:'#FFD21F',d:0.8})+w(80,48,"рассказываем, что и когда",{s:6,c:'#fff',d:1.8})+w(80,62,"делаем каждый день",{s:6,c:'#fff',d:2.8}),'board'), dur:10 },
    { say:"Распорядок дня. get up — вставать. have breakfast — завтракать. go to school — идти в школу.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Распорядок дня",{s:8.5,d:.2})+w(80,38,"get up — вставать",{s:6.5,c:'#fff',d:0.8})+w(80,52,"have breakfast — завтракать",{s:6.5,c:'#fff',d:1.8})+w(80,66,"go to school — идти в школу",{s:6.5,c:'#fff',d:2.8}),'board'), dur:10 },
    { say:"Части дня. in the morning — утром. in the afternoon — днём. in the evening — вечером.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Части дня",{s:8.5,d:.2})+w(80,38,"in the morning — утром",{s:6.5,c:'#fff',d:0.8})+w(80,52,"in the afternoon — днём",{s:6.5,c:'#fff',d:1.8})+w(80,66,"in the evening — вечером",{s:6.5,c:'#fff',d:2.8}),'board'), dur:9 },
    { say:"Как часто. always — всегда. usually — обычно. often — часто.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Как часто",{s:8.5,d:.2})+w(80,38,"always — всегда",{s:6.5,c:'#fff',d:0.8})+w(80,52,"usually — обычно",{s:6.5,c:'#fff',d:1.8})+w(80,66,"often — часто",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Время. o'clock — ровно (о времени). clock — часы. every day — каждый день.",
      svg:h.svg('<rect width="160" height="22" fill="#8E5BD9"/>'+w(80,15,"Время",{s:8.5,d:.2})+w(80,38,"o'clock — ровно (о времени)",{s:6.5,c:'#fff',d:0.8})+w(80,52,"clock — часы",{s:6.5,c:'#fff',d:1.8})+w(80,66,"every day — каждый день",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Теперь — практика!",
      svg:h.svg(w(80,16,"Итог",{s:8,c:Y,d:.1})+w(80,34,"Теперь — практика!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
