(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m5-sports', { lang:'ru-RU', v:3, scenes:[
    { say:"Виды спорта: go skiing — лыжи, go snowboarding — сноуборд, go sailing — парусный спорт, go windsurfing — виндсёрфинг, go swimming — плавание.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Спорт",{s:8.5,d:.2})+w(80,38,"go skiing · go snowboarding · go sailing · go windsurfing",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"После like добавляем -ing: swim → swimming, ski → skiing, sail → sailing. I like swimming. I like skiing.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"like + -ing",{s:8.5,d:.2})+w(80,38,"I like swimming. · I like skiing.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Чтобы позвать, говорим Let's: Let's swim! Let's go skiing! Let's значит «давай».",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Давай!",{s:8.5,d:.2})+w(80,38,"Let's swim! · Let's go skiing!",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Когда соглашаемся: Great! Good idea! Yes! Когда нет: No, thanks.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Ответ",{s:8.5,d:.2})+w(80,38,"Great! · Good idea!",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Вместе: I like snowboarding. Let's go snowboarding! — Great idea!",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Мини-диалог",{s:8.5,d:.2})+w(80,38,"Let's go snowboarding! · Great idea!",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
