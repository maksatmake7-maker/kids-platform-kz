(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m6-body', { lang:'ru-RU', v:3, scenes:[
    { say:"Голова: head — голова, eye — глаз, ear — ухо, nose — нос, mouth — рот, hair — волосы.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Голова",{s:8.5,d:.2})+w(80,38,"head · eye · ear · nose · mouth · hair",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Руки: arm — рука, hand — кисть, fingers — пальцы на руке.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Руки",{s:8.5,d:.2})+w(80,38,"arm · hand · fingers",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Ноги: leg — нога, knee — колено, foot — стопа, toes — пальцы на ноге.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Ноги",{s:8.5,d:.2})+w(80,38,"leg · knee · foot · toes",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Некоторые слова меняются особенно: one foot — two feet, one tooth — two teeth. Здесь не добавляем s.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Особые слова",{s:8.5,d:.2})+w(80,38,"one foot → two feet · one tooth → two teeth",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Спрашиваем: Have you got two eyes? Yes, I have. Has he got three feet? No, he hasn't.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Вопрос",{s:8.5,d:.2})+w(80,38,"Have you got two eyes? · Yes, I have.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
