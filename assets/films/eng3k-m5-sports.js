(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m5-sports', { lang:'ru-RU', v:3, scenes:[
    { say:"Спорт түрлері: go skiing — шаңғы, go snowboarding — сноуборд, go sailing — желкенді спорт, go windsurfing — виндсерфинг, go swimming — жүзу.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Спорт",{s:8.5,d:.2})+w(80,38,"go skiing · go snowboarding · go sailing · go windsurfing",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"like-тан кейін -ing қосамыз: swim → swimming, ski → skiing, sail → sailing. I like swimming. I like skiing.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"like + -ing",{s:8.5,d:.2})+w(80,38,"I like swimming. · I like skiing.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Шақыру үшін Let's деп айтамыз: Let's swim! Let's go skiing! Let's «...айық, ...ейік» дегенді білдіреді.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Кәне, барайық!",{s:8.5,d:.2})+w(80,38,"Let's swim! · Let's go skiing!",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Келіскенде: Great! Good idea! Yes! Келіспегенде: No, thanks.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Жауап",{s:8.5,d:.2})+w(80,38,"Great! · Good idea!",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Бірге: I like snowboarding. Let's go snowboarding! — Great idea!",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Шағын диалог",{s:8.5,d:.2})+w(80,38,"Let's go snowboarding! · Great idea!",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
