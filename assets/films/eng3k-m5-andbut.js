(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m5-andbut', { lang:'ru-RU', v:3, scenes:[
    { say:"and сөзі «және» дегенді білдіреді. Ол ұқсас ойларды жалғайды: I like swimming and skiing.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"And — және",{s:8.5,d:.2})+w(80,38,"I like swimming and skiing.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"but сөзі «бірақ» дегенді білдіреді. Ол әртүрлі ойларды жалғайды: I like tennis, but I don't like volleyball.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"But — бірақ",{s:8.5,d:.2})+w(80,38,"I like tennis, but I don't like volleyball.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Дос айтты: I like swimming. Саған да ұнаса, айт: So do I. — Мен де.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"So do I",{s:8.5,d:.2})+w(80,38,"I like swimming. — So do I.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Саған ұнамаса, айт: I don't. Мысалы: I like running. — I don't.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"I don't",{s:8.5,d:.2})+w(80,38,"I like running. — I don't.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Бірге: I like skiing and snowboarding, but I don't like windsurfing. My friend likes windsurfing too.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Мысал",{s:8.5,d:.2})+w(80,38,"I like skiing, but I don't like windsurfing.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
