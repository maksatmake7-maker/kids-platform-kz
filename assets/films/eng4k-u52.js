(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4k-u52', { lang:'ru-RU', v:3, scenes:[
    { say:"Daily meals — күнделікті тамақтану. Біздің мақсатымыз — таңғы, түскі және кешкі ас, қимыл-әрекет үстеулері.",
      svg:h.svg(w(80,16,"Daily meals — күнделікті…",{s:8,c:Y,d:.1})+w(80,34,"Сабақтың мақсаты",{s:7,c:'#FFD21F',d:0.8})+w(80,48,"таңғы, түскі және кешкі ас,",{s:6,c:'#fff',d:1.8})+w(80,62,"қимыл-әрекет үстеулері",{s:6,c:'#fff',d:2.8}),'board'), dur:10 },
    { say:"Тамақтану уақыты. breakfast — таңғы ас. lunch — түскі ас. dinner — кешкі ас.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Тамақтану уақыты",{s:8.5,d:.2})+w(80,38,"breakfast — таңғы ас",{s:6.5,c:'#fff',d:0.8})+w(80,52,"lunch — түскі ас",{s:6.5,c:'#fff',d:1.8})+w(80,66,"dinner — кешкі ас",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Тағам. cereal — жарма (дәнді ұнтақ). butter — май. jam — джем.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Тағам",{s:8.5,d:.2})+w(80,38,"cereal — жарма (дәнді ұнтақ)",{s:6.5,c:'#fff',d:0.8})+w(80,52,"butter — май",{s:6.5,c:'#fff',d:1.8})+w(80,66,"jam — джем",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Сусындар. cocoa — какао. milk — сүт. water — су.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Сусындар",{s:8.5,d:.2})+w(80,38,"cocoa — какао",{s:6.5,c:'#fff',d:0.8})+w(80,52,"milk — сүт",{s:6.5,c:'#fff',d:1.8})+w(80,66,"water — су",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Қалай істейміз. quickly — тез. happily — қуана. carefully — абайлап.",
      svg:h.svg('<rect width="160" height="22" fill="#8E5BD9"/>'+w(80,15,"Қалай істейміз",{s:8.5,d:.2})+w(80,38,"quickly — тез",{s:6.5,c:'#fff',d:0.8})+w(80,52,"happily — қуана",{s:6.5,c:'#fff',d:1.8})+w(80,66,"carefully — абайлап",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Енді — жаттығу!",
      svg:h.svg(w(80,16,"Қорытынды",{s:8,c:Y,d:.1})+w(80,34,"Енді — жаттығу!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
