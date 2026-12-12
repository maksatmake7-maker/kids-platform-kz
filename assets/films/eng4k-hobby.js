(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4k-hobby', { lang:'ru-RU', v:3, scenes:[
    { say:"Hobbies — хобби. Біздің мақсатымыз — хобби туралы айтамыз: I like reading, I go swimming, I use a book to learn.",
      svg:h.svg(w(80,16,"Hobbies — хобби",{s:8,c:Y,d:.1})+w(80,34,"Сабақтың мақсаты",{s:7,c:'#FFD21F',d:0.8})+w(80,46,"хобби туралы айтамыз:",{s:6,c:'#fff',d:1.8})+w(80,58,"I like reading, I go",{s:6,c:'#fff',d:2.8})+w(80,70,"swimming, I use a book to",{s:6,c:'#fff',d:3.8}),'board'), dur:12 },
    { say:"Айналысу. reading — оқу. drawing — сурет салу. swimming — жүзу.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Айналысу",{s:8.5,d:.2})+w(80,38,"reading — оқу",{s:6.5,c:'#fff',d:0.8})+w(80,52,"drawing — сурет салу",{s:6.5,c:'#fff',d:1.8})+w(80,66,"swimming — жүзу",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Спорт. football — футбол. tennis — теннис. chess — шахмат.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Спорт",{s:8.5,d:.2})+w(80,38,"football — футбол",{s:6.5,c:'#fff',d:0.8})+w(80,52,"tennis — теннис",{s:6.5,c:'#fff',d:1.8})+w(80,66,"chess — шахмат",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Ұнайды. like — ұнайды. love — қатты жақсы көремін. enjoy — ләззат аламын.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Ұнайды",{s:8.5,d:.2})+w(80,38,"like — ұнайды",{s:6.5,c:'#fff',d:0.8})+w(80,52,"love — қатты жақсы көремін",{s:6.5,c:'#fff',d:1.8})+w(80,66,"enjoy — ләззат аламын",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Енді — жаттығу!",
      svg:h.svg(w(80,16,"Қорытынды",{s:8,c:Y,d:.1})+w(80,34,"Енді — жаттығу!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
