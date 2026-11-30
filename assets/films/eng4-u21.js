(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4-u21', { lang:'ru-RU', v:3, scenes:[
    { say:"My family and friends — моя семья и друзья. Наша цель — семья, домашние дела, принадлежность и множественное число.",
      svg:h.svg(w(80,16,"My family and friends — моя…",{s:8,c:Y,d:.1})+w(80,34,"Цель урока",{s:7,c:'#FFD21F',d:0.8})+w(80,46,"семья, домашние дела,",{s:6,c:'#fff',d:1.8})+w(80,58,"принадлежность и",{s:6,c:'#fff',d:2.8})+w(80,70,"множественное число",{s:6,c:'#fff',d:3.8}),'board'), dur:12 },
    { say:"Семья. mother — мама. father — папа. grandmother — бабушка.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Семья",{s:8.5,d:.2})+w(80,38,"mother — мама",{s:6.5,c:'#fff',d:0.8})+w(80,52,"father — папа",{s:6.5,c:'#fff',d:1.8})+w(80,66,"grandmother — бабушка",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Дела по дому. do the dishes — мыть посуду. do the shopping — ходить за покупками. feed the fish — кормить рыбок.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Дела по дому",{s:8.5,d:.2})+w(80,38,"do the dishes — мыть посуду",{s:6.5,c:'#fff',d:0.8})+w(80,52,"do the shopping — ходить за покупками",{s:6.5,c:'#fff',d:1.8})+w(80,66,"feed the fish — кормить рыбок",{s:6.5,c:'#fff',d:2.8}),'board'), dur:12 },
    { say:"Много: -s, -es, -ies, -ves. beds — кровати. boxes — коробки. dishes — тарелки.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Много: -s, -es, -ies,…",{s:8.5,d:.2})+w(80,38,"beds — кровати",{s:6.5,c:'#fff',d:0.8})+w(80,52,"boxes — коробки",{s:6.5,c:'#fff',d:1.8})+w(80,66,"dishes — тарелки",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Особые формы. children — дети. men — мужчины. women — женщины.",
      svg:h.svg('<rect width="160" height="22" fill="#8E5BD9"/>'+w(80,15,"Особые формы",{s:8.5,d:.2})+w(80,38,"children — дети",{s:6.5,c:'#fff',d:0.8})+w(80,52,"men — мужчины",{s:6.5,c:'#fff',d:1.8})+w(80,66,"women — женщины",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Теперь — практика!",
      svg:h.svg(w(80,16,"Итог",{s:8,c:Y,d:.1})+w(80,34,"Теперь — практика!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
