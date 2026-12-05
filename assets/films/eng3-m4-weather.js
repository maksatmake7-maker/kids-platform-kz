(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m4-weather', { lang:'ru-RU', v:3, scenes:[
    { say:"Чтобы спросить про погоду, скажи What's the weather like? Это значит: какая погода?",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Какая погода?",{s:8.5,d:.2})+w(80,38,"What's the weather like?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Температура: hot — жарко, warm — тепло, cold — холодно. It's hot. It's cold.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Тепло и холодно",{s:8.5,d:.2})+w(80,38,"hot · warm · cold",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Явления: sun — солнце, rain — дождь, snow — снег, wind — ветер, cloud — облако.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Явления",{s:8.5,d:.2})+w(80,38,"sun · rain · snow · wind · cloud",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Добавляем -y и получаем описание: sun → sunny, rain → rainy, wind → windy, snow → snowy, cloud → cloudy.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Добавляем y",{s:8.5,d:.2})+w(80,38,"sunny · rainy · windy · snowy · cloudy",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Отвечаем: It's sunny. It's cloudy but warm. It's cold and snowy. It's raining today.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Ответ",{s:8.5,d:.2})+w(80,38,"It's sunny. · It's cold and snowy.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
