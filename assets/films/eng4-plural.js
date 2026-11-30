(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4-plural', { lang:'ru-RU', v:3, scenes:[
    { say:"One or many? Единственное и множественное. Наша цель — одна вещь и много вещей: books, boxes, children; a, an, the; Aidar’s book.",
      svg:h.svg(w(80,16,"One or many? Единственное и…",{s:8,c:Y,d:.1})+w(80,34,"Цель урока",{s:7,c:'#FFD21F',d:0.8})+w(80,46,"одна вещь и много вещей:",{s:6,c:'#fff',d:1.8})+w(80,58,"books, boxes, children; a,",{s:6,c:'#fff',d:2.8})+w(80,70,"an, the; Aidar’s book",{s:6,c:'#fff',d:3.8}),'board'), dur:14 },
    { say:"Окончание -s. book — книга. pen — ручка. cat — кошка.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Окончание -s",{s:8.5,d:.2})+w(80,38,"book — книга",{s:6.5,c:'#fff',d:0.8})+w(80,52,"pen — ручка",{s:6.5,c:'#fff',d:1.8})+w(80,66,"cat — кошка",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Окончание -es. box — коробка. bus — автобус. watch — часы.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Окончание -es",{s:8.5,d:.2})+w(80,38,"box — коробка",{s:6.5,c:'#fff',d:0.8})+w(80,52,"bus — автобус",{s:6.5,c:'#fff',d:1.8})+w(80,66,"watch — часы",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Особые формы. child — ребёнок (children). man — мужчина (men). woman — женщина (women).",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Особые формы",{s:8.5,d:.2})+w(80,38,"child — ребёнок (children)",{s:6.5,c:'#fff',d:0.8})+w(80,52,"man — мужчина (men)",{s:6.5,c:'#fff',d:1.8})+w(80,66,"woman — женщина (women)",{s:6.5,c:'#fff',d:2.8}),'board'), dur:9 },
    { say:"Теперь — практика!",
      svg:h.svg(w(80,16,"Итог",{s:8,c:Y,d:.1})+w(80,34,"Теперь — практика!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
