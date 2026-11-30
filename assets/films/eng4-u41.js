(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4-u41', { lang:'ru-RU', v:3, scenes:[
    { say:"Professions — профессии. Наша цель — профессии, местоимения I/me/my/mine.",
      svg:h.svg(w(80,16,"Professions — профессии",{s:8,c:Y,d:.1})+w(80,34,"Цель урока",{s:7,c:'#FFD21F',d:0.8})+w(80,48,"профессии, местоимения",{s:6,c:'#fff',d:1.8})+w(80,62,"I/me/my/mine",{s:6,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Профессии. police officer — полицейский. firefighter — пожарный. doctor — врач.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Профессии",{s:8.5,d:.2})+w(80,38,"police officer — полицейский",{s:6.5,c:'#fff',d:0.8})+w(80,52,"firefighter — пожарный",{s:6.5,c:'#fff',d:1.8})+w(80,66,"doctor — врач",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Ещё профессии. postman — почтальон. teacher — учитель. vet — ветеринар.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Ещё профессии",{s:8.5,d:.2})+w(80,38,"postman — почтальон",{s:6.5,c:'#fff',d:0.8})+w(80,52,"teacher — учитель",{s:6.5,c:'#fff',d:1.8})+w(80,66,"vet — ветеринар",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Вещи и места. helmet — каска, шлем. van — фургон. shop — магазин.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Вещи и места",{s:8.5,d:.2})+w(80,38,"helmet — каска, шлем",{s:6.5,c:'#fff',d:0.8})+w(80,52,"van — фургон",{s:6.5,c:'#fff',d:1.8})+w(80,66,"shop — магазин",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Кто делает. I — я. you — ты, вы. he — он.",
      svg:h.svg('<rect width="160" height="22" fill="#8E5BD9"/>'+w(80,15,"Кто делает",{s:8.5,d:.2})+w(80,38,"I — я",{s:6.5,c:'#fff',d:0.8})+w(80,52,"you — ты, вы",{s:6.5,c:'#fff',d:1.8})+w(80,66,"he — он",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Теперь — практика!",
      svg:h.svg(w(80,16,"Итог",{s:8,c:Y,d:.1})+w(80,34,"Теперь — практика!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
