(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4k-u51', { lang:'ru-RU', v:3, scenes:[
    { say:"Traditional food — дәстүрлі тағам. Біздің мақсатымыз — тағамдар мен дәмдер, тағамдарды салыстыру: sweet — sweeter.",
      svg:h.svg(w(80,16,"Traditional food —…",{s:8,c:Y,d:.1})+w(80,34,"Сабақтың мақсаты",{s:7,c:'#FFD21F',d:0.8})+w(80,48,"тағамдар мен дәмдер, тағамдарды",{s:6,c:'#fff',d:1.8})+w(80,62,"салыстыру: sweet — sweeter",{s:6,c:'#fff',d:2.8}),'board'), dur:10 },
    { say:"Тағамдар. paella — паэлья. beshbarmak — бешбармақ. plov — палау.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Тағамдар",{s:8.5,d:.2})+w(80,38,"paella — паэлья",{s:6.5,c:'#fff',d:0.8})+w(80,52,"beshbarmak — бешбармақ",{s:6.5,c:'#fff',d:1.8})+w(80,66,"plov — палау",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Азық-түлік. rice — күріш. noodles — кеспе. bread — нан.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Азық-түлік",{s:8.5,d:.2})+w(80,38,"rice — күріш",{s:6.5,c:'#fff',d:0.8})+w(80,52,"noodles — кеспе",{s:6.5,c:'#fff',d:1.8})+w(80,66,"bread — нан",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Сусындар. tea — шай. kymyz — қымыз. juice — шырын.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Сусындар",{s:8.5,d:.2})+w(80,38,"tea — шай",{s:6.5,c:'#fff',d:0.8})+w(80,52,"kymyz — қымыз",{s:6.5,c:'#fff',d:1.8})+w(80,66,"juice — шырын",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Дәмдер. sweet — тәтті. salty — тұзды. sour — қышқыл.",
      svg:h.svg('<rect width="160" height="22" fill="#8E5BD9"/>'+w(80,15,"Дәмдер",{s:8.5,d:.2})+w(80,38,"sweet — тәтті",{s:6.5,c:'#fff',d:0.8})+w(80,52,"salty — тұзды",{s:6.5,c:'#fff',d:1.8})+w(80,66,"sour — қышқыл",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Енді — жаттығу!",
      svg:h.svg(w(80,16,"Қорытынды",{s:8,c:Y,d:.1})+w(80,34,"Енді — жаттығу!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
