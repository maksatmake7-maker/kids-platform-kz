(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('tru3r1-t3-check2', { lang:'ru-RU', v:3, scenes:[
    { say:"Вспомни скульптуру и скульптора.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Скульптура",{s:8.5,d:.2})+w(80,38,"объём",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Вспомни виды скульптуры и материалы.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Виды",{s:8.5,d:.2})+w(80,38,"три вида",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Вспомни казахстанских космонавтов.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Космонавты",{s:8.5,d:.2})+w(80,38,"три имени",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Вспомни, что такое портрет и портретист.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Портрет",{s:8.5,d:.2})+w(80,38,"человек",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Вспомни рельеф и пластилинографию.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Рельеф",{s:8.5,d:.2})+w(80,38,"выпуклое",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
