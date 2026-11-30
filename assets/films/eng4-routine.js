(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4-routine', { lang:'ru-RU', v:3, scenes:[
    { say:"My day — мой день. Наша цель — рассказываем, что делаем каждый день и как часто: always, usually, never.",
      svg:h.svg(w(80,16,"My day — мой день",{s:8,c:Y,d:.1})+w(80,34,"Цель урока",{s:7,c:'#FFD21F',d:0.8})+w(80,46,"рассказываем, что делаем",{s:6,c:'#fff',d:1.8})+w(80,58,"каждый день и как часто:",{s:6,c:'#fff',d:2.8})+w(80,70,"always, usually, never",{s:6,c:'#fff',d:3.8}),'board'), dur:11 },
    { say:"Действия за день. get up — вставать. wash — умываться. have breakfast — завтракать.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Действия за день",{s:8.5,d:.2})+w(80,38,"get up — вставать",{s:6.5,c:'#fff',d:0.8})+w(80,52,"wash — умываться",{s:6.5,c:'#fff',d:1.8})+w(80,66,"have breakfast — завтракать",{s:6.5,c:'#fff',d:2.8}),'board'), dur:9 },
    { say:"Как часто. always — всегда. usually — обычно. often — часто.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Как часто",{s:8.5,d:.2})+w(80,38,"always — всегда",{s:6.5,c:'#fff',d:0.8})+w(80,52,"usually — обычно",{s:6.5,c:'#fff',d:1.8})+w(80,66,"often — часто",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Время. morning — утро. afternoon — день. evening — вечер.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Время",{s:8.5,d:.2})+w(80,38,"morning — утро",{s:6.5,c:'#fff',d:0.8})+w(80,52,"afternoon — день",{s:6.5,c:'#fff',d:1.8})+w(80,66,"evening — вечер",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Теперь — практика!",
      svg:h.svg(w(80,16,"Итог",{s:8,c:Y,d:.1})+w(80,34,"Теперь — практика!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
