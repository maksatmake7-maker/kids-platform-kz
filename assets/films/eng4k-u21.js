(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4k-u21', { lang:'ru-RU', v:3, scenes:[
    { say:"My family and friends — менің отбасым және достарым. Біздің мақсатымыз — отбасы, үй шаруасы, тиесілілік және көпше түрі.",
      svg:h.svg(w(80,16,"My family and friends — менің…",{s:8,c:Y,d:.1})+w(80,34,"Сабақтың мақсаты",{s:7,c:'#FFD21F',d:0.8})+w(80,46,"отбасы, үй шаруасы,",{s:6,c:'#fff',d:1.8})+w(80,58,"тиесілілік және",{s:6,c:'#fff',d:2.8})+w(80,70,"көпше түрі",{s:6,c:'#fff',d:3.8}),'board'), dur:12 },
    { say:"Отбасы. mother — ана. father — әке. grandmother — әже.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Отбасы",{s:8.5,d:.2})+w(80,38,"mother — ана",{s:6.5,c:'#fff',d:0.8})+w(80,52,"father — әке",{s:6.5,c:'#fff',d:1.8})+w(80,66,"grandmother — әже",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Үй шаруасы. do the dishes — ыдыс жуу. do the shopping — сауда жасауға бару. feed the fish — балықтарға жем беру.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Үй шаруасы",{s:8.5,d:.2})+w(80,38,"do the dishes — ыдыс жуу",{s:6.5,c:'#fff',d:0.8})+w(80,52,"do the shopping — сауда жасауға бару",{s:6.5,c:'#fff',d:1.8})+w(80,66,"feed the fish — балықтарға жем беру",{s:6.5,c:'#fff',d:2.8}),'board'), dur:12 },
    { say:"Көпше: -s, -es, -ies, -ves. beds — төсектер. boxes — қораптар. dishes — табақтар.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Көпше: -s, -es, -ies,…",{s:8.5,d:.2})+w(80,38,"beds — төсектер",{s:6.5,c:'#fff',d:0.8})+w(80,52,"boxes — қораптар",{s:6.5,c:'#fff',d:1.8})+w(80,66,"dishes — табақтар",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Ерекше формалар. children — балалар. men — ерлер. women — әйелдер.",
      svg:h.svg('<rect width="160" height="22" fill="#8E5BD9"/>'+w(80,15,"Ерекше формалар",{s:8.5,d:.2})+w(80,38,"children — балалар",{s:6.5,c:'#fff',d:0.8})+w(80,52,"men — ерлер",{s:6.5,c:'#fff',d:1.8})+w(80,66,"women — әйелдер",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Енді — жаттығу!",
      svg:h.svg(w(80,16,"Қорытынды",{s:8,c:Y,d:.1})+w(80,34,"Енді — жаттығу!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
