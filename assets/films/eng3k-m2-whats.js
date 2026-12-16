(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m2-whats', { lang:'ru-RU', v:3, scenes:[
    { say:"Бұл не екенін сұрау үшін What's this? де. Жауап береміз: It's a ruler. It's — бұл it is.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Бұл не?",{s:8.5,d:.2})+w(80,38,"What's this? · It's a ruler.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Болжауға болады: Is it a pencil? Дұрыс тапсаң: Yes, it is. Таппасаң: No, it isn't. It's a pen.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Затты тап",{s:8.5,d:.2})+w(80,38,"Is it a pencil? · Yes, it is. · No, it isn't.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"This — мынау, ол жақын: This is a board. That — анау, ол алыс: That is a boat.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"This және that",{s:8.5,d:.2})+w(80,38,"This is a board. · That is a boat.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Жақын жерде көп зат — these: These are books. Алыста көп зат — those: Those are chairs.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"These және those",{s:8.5,d:.2})+w(80,38,"These are books. · Those are chairs.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Есіңде сақта: бір зат — is, көп зат — are. This is, that is, these are, those are.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"is және are",{s:8.5,d:.2})+w(80,38,"this is · that is · these are · those are",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
