(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m4-like', { lang:'ru-RU', v:3, scenes:[
    { say:"«Маған ұнайды» деп айту үшін I like деп айтамыз. Мысалы: I like autumn.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Ұнайды",{s:8.5,d:.2})+w(80,38,"I like autumn.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"«Маған ұнамайды» деп айту үшін I don't like деп айтамыз. Мысалы: I don't like cold weather.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Ұнамайды",{s:8.5,d:.2})+w(80,38,"I don't like cold weather.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Сұрау үшін Do you like…? деп айтамыз. Мысалы: Do you like rain? Жауабы: Yes, I do. Немесе: No, I don't.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Сұрақ",{s:8.5,d:.2})+w(80,38,"Do you like rain? · Yes, I do. · No, I don't.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"too сөзі «да, де» дегенді білдіреді: I like summer. — I like summer too.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Да, де",{s:8.5,d:.2})+w(80,38,"I like summer too.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Көбірек айтуға болады: I like sunny days. I don't like windy days. I like snowy days.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Күндер",{s:8.5,d:.2})+w(80,38,"sunny days · windy days",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
