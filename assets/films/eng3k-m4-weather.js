(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m4-weather', { lang:'ru-RU', v:3, scenes:[
    { say:"Ауа райын сұрау үшін What's the weather like? де. Бұл «ауа райы қандай?» дегенді білдіреді.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Ауа райы қандай?",{s:8.5,d:.2})+w(80,38,"What's the weather like?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Температура: hot — ыстық, warm — жылы, cold — суық. It's hot. It's cold.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Жылы және суық",{s:8.5,d:.2})+w(80,38,"hot · warm · cold",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Құбылыстар: sun — күн, rain — жаңбыр, snow — қар, wind — жел, cloud — бұлт.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Құбылыстар",{s:8.5,d:.2})+w(80,38,"sun · rain · snow · wind · cloud",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"-y жалғап сипаттама аламыз: sun → sunny, rain → rainy, wind → windy, snow → snowy, cloud → cloudy.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"y жалғаймыз",{s:8.5,d:.2})+w(80,38,"sunny · rainy · windy · snowy · cloudy",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Жауап береміз: It's sunny. It's cloudy but warm. It's cold and snowy. It's raining today.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Жауап",{s:8.5,d:.2})+w(80,38,"It's sunny. · It's cold and snowy.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
