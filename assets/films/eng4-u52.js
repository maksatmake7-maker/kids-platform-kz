(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4-u52', { lang:'ru-RU', v:3, scenes:[
    { say:"Daily meals — ежедневное питание. Наша цель — завтрак, обед и ужин, наречия образа действия.",
      svg:h.svg(w(80,16,"Daily meals — ежедневное…",{s:8,c:Y,d:.1})+w(80,34,"Цель урока",{s:7,c:'#FFD21F',d:0.8})+w(80,48,"завтрак, обед и ужин,",{s:6,c:'#fff',d:1.8})+w(80,62,"наречия образа действия",{s:6,c:'#fff',d:2.8}),'board'), dur:10 },
    { say:"Приёмы пищи. breakfast — завтрак. lunch — обед. dinner — ужин.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Приёмы пищи",{s:8.5,d:.2})+w(80,38,"breakfast — завтрак",{s:6.5,c:'#fff',d:0.8})+w(80,52,"lunch — обед",{s:6.5,c:'#fff',d:1.8})+w(80,66,"dinner — ужин",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Еда. cereal — хлопья. butter — масло. jam — джем.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Еда",{s:8.5,d:.2})+w(80,38,"cereal — хлопья",{s:6.5,c:'#fff',d:0.8})+w(80,52,"butter — масло",{s:6.5,c:'#fff',d:1.8})+w(80,66,"jam — джем",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Напитки. cocoa — какао. milk — молоко. water — вода.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Напитки",{s:8.5,d:.2})+w(80,38,"cocoa — какао",{s:6.5,c:'#fff',d:0.8})+w(80,52,"milk — молоко",{s:6.5,c:'#fff',d:1.8})+w(80,66,"water — вода",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Как делаем. quickly — быстро. happily — радостно. carefully — осторожно.",
      svg:h.svg('<rect width="160" height="22" fill="#8E5BD9"/>'+w(80,15,"Как делаем",{s:8.5,d:.2})+w(80,38,"quickly — быстро",{s:6.5,c:'#fff',d:0.8})+w(80,52,"happily — радостно",{s:6.5,c:'#fff',d:1.8})+w(80,66,"carefully — осторожно",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Теперь — практика!",
      svg:h.svg(w(80,16,"Итог",{s:8,c:Y,d:.1})+w(80,34,"Теперь — практика!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
