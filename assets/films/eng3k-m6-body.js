(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m6-body', { lang:'ru-RU', v:3, scenes:[
    { say:"Бас: head — бас, eye — көз, ear — құлақ, nose — мұрын, mouth — ауыз, hair — шаш.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Бас",{s:8.5,d:.2})+w(80,38,"head · eye · ear · nose · mouth · hair",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Қол: arm — қол, hand — қол басы, fingers — қол саусақтары.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Қол",{s:8.5,d:.2})+w(80,38,"arm · hand · fingers",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Аяқ: leg — аяқ, knee — тізе, foot — табан, toes — аяқ саусақтары.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Аяқ",{s:8.5,d:.2})+w(80,38,"leg · knee · foot · toes",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Кейбір сөздер ерекше өзгереді: one foot — two feet, one tooth — two teeth. Мұнда s қоспаймыз.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Ерекше сөздер",{s:8.5,d:.2})+w(80,38,"one foot → two feet · one tooth → two teeth",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Сұраймыз: Have you got two eyes? Yes, I have. Has he got three feet? No, he hasn't.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Сұрақ",{s:8.5,d:.2})+w(80,38,"Have you got two eyes? · Yes, I have.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
