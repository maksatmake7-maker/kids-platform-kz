(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m2-whats', { lang:'ru-RU', v:3, scenes:[
    { say:"Чтобы спросить, что это, скажи What's this? Отвечаем: It's a ruler. It's — это it is.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Что это?",{s:8.5,d:.2})+w(80,38,"What's this? · It's a ruler.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Можно угадывать: Is it a pencil? Если угадал: Yes, it is. Если нет: No, it isn't. It's a pen.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Угадай предмет",{s:8.5,d:.2})+w(80,38,"Is it a pencil? · Yes, it is. · No, it isn't.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"This — этот, он рядом: This is a board. That — тот, он далеко: That is a boat.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"This и that",{s:8.5,d:.2})+w(80,38,"This is a board. · That is a boat.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Много предметов рядом — these: These are books. Много предметов далеко — those: Those are chairs.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"These и those",{s:8.5,d:.2})+w(80,38,"These are books. · Those are chairs.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Запомни: один предмет — is, много предметов — are. This is, that is, these are, those are.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"is и are",{s:8.5,d:.2})+w(80,38,"this is · that is · these are · those are",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
