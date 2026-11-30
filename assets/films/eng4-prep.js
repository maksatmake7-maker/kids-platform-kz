(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4-prep', { lang:'ru-RU', v:3, scenes:[
    { say:"Where is it? Где это?. Наша цель — говорим, где что находится и куда идти: in, on, under, next to, turn left.",
      svg:h.svg(w(80,16,"Where is it? Где это?",{s:8,c:Y,d:.1})+w(80,34,"Цель урока",{s:7,c:'#FFD21F',d:0.8})+w(80,46,"говорим, где что находится и",{s:6,c:'#fff',d:1.8})+w(80,58,"куда идти: in, on, under,",{s:6,c:'#fff',d:2.8})+w(80,70,"next to, turn left",{s:6,c:'#fff',d:3.8}),'board'), dur:12 },
    { say:"Где находится. in — в. on — на. under — под.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Где находится",{s:8.5,d:.2})+w(80,38,"in — в",{s:6.5,c:'#fff',d:0.8})+w(80,52,"on — на",{s:6.5,c:'#fff',d:1.8})+w(80,66,"under — под",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Направления. turn left — поверни налево. turn right — поверни направо. go straight — иди прямо.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Направления",{s:8.5,d:.2})+w(80,38,"turn left — поверни налево",{s:6.5,c:'#fff',d:0.8})+w(80,52,"turn right — поверни направо",{s:6.5,c:'#fff',d:1.8})+w(80,66,"go straight — иди прямо",{s:6.5,c:'#fff',d:2.8}),'board'), dur:10 },
    { say:"Места в городе. park — парк. shop — магазин. bank — банк.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Места в городе",{s:8.5,d:.2})+w(80,38,"park — парк",{s:6.5,c:'#fff',d:0.8})+w(80,52,"shop — магазин",{s:6.5,c:'#fff',d:1.8})+w(80,66,"bank — банк",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Теперь — практика!",
      svg:h.svg(w(80,16,"Итог",{s:8,c:Y,d:.1})+w(80,34,"Теперь — практика!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
