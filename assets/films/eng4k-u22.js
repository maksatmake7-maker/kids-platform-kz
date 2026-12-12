(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4k-u22', { lang:'ru-RU', v:3, scenes:[
    { say:"Good and bad — не жақсы, не жаман. Біздің мақсатымыз — ережелер: must және mustn't, рұқсат сұраймыз, артикльдер.",
      svg:h.svg(w(80,16,"Good and bad — не жақсы…",{s:8,c:Y,d:.1})+w(80,34,"Сабақтың мақсаты",{s:7,c:'#FFD21F',d:0.8})+w(80,48,"ережелер: must және mustn't,",{s:6,c:'#fff',d:1.8})+w(80,62,"рұқсат сұраймыз, артикльдер",{s:6,c:'#fff',d:2.8}),'board'), dur:12 },
    { say:"Солай істеу керек. be quiet — тыныш болу. stay in your seat — орнында отыру. be on time — уақытында келу.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Солай істеу керек",{s:8.5,d:.2})+w(80,38,"be quiet — тыныш болу",{s:6.5,c:'#fff',d:0.8})+w(80,52,"stay in your seat — орнында отыру",{s:6.5,c:'#fff',d:1.8})+w(80,66,"be on time — уақытында келу",{s:6.5,c:'#fff',d:2.8}),'board'), dur:11 },
    { say:"Олай істеуге болмайды. shout — айқайлау. make noise — шу шығару. drop litter — қоқыс тастау.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Олай істеуге болмайды",{s:8.5,d:.2})+w(80,38,"shout — айқайлау",{s:6.5,c:'#fff',d:0.8})+w(80,52,"make noise — шу шығару",{s:6.5,c:'#fff',d:1.8})+w(80,66,"drop litter — қоқыс тастау",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Сәби. smile — күлімдеу. cry — жылау. crawl — жорғалау.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Сәби",{s:8.5,d:.2})+w(80,38,"smile — күлімдеу",{s:6.5,c:'#fff',d:0.8})+w(80,52,"cry — жылау",{s:6.5,c:'#fff',d:1.8})+w(80,66,"crawl — жорғалау",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Мүмкін және міндетті. must — тиіс. mustn't — болмайды. can — істей аламын, болады.",
      svg:h.svg('<rect width="160" height="22" fill="#8E5BD9"/>'+w(80,15,"Мүмкін және міндетті",{s:8.5,d:.2})+w(80,38,"must — тиіс",{s:6.5,c:'#fff',d:0.8})+w(80,52,"mustn't — болмайды",{s:6.5,c:'#fff',d:1.8})+w(80,66,"can — істей аламын, болады",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Енді — жаттығу!",
      svg:h.svg(w(80,16,"Қорытынды",{s:8,c:Y,d:.1})+w(80,34,"Енді — жаттығу!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
