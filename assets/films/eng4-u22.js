(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4-u22', { lang:'ru-RU', v:3, scenes:[
    { say:"Good and bad — что такое хорошо и что такое плохо. Наша цель — правила: must и mustn't, просим разрешения, артикли.",
      svg:h.svg(w(80,16,"Good and bad — что такое…",{s:8,c:Y,d:.1})+w(80,34,"Цель урока",{s:7,c:'#FFD21F',d:0.8})+w(80,48,"правила: must и mustn't,",{s:6,c:'#fff',d:1.8})+w(80,62,"просим разрешения, артикли",{s:6,c:'#fff',d:2.8}),'board'), dur:12 },
    { say:"Так нужно. be quiet — быть тихим. stay in your seat — сидеть на месте. be on time — приходить вовремя.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Так нужно",{s:8.5,d:.2})+w(80,38,"be quiet — быть тихим",{s:6.5,c:'#fff',d:0.8})+w(80,52,"stay in your seat — сидеть на месте",{s:6.5,c:'#fff',d:1.8})+w(80,66,"be on time — приходить вовремя",{s:6.5,c:'#fff',d:2.8}),'board'), dur:11 },
    { say:"Так нельзя. shout — кричать. make noise — шуметь. drop litter — бросать мусор.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Так нельзя",{s:8.5,d:.2})+w(80,38,"shout — кричать",{s:6.5,c:'#fff',d:0.8})+w(80,52,"make noise — шуметь",{s:6.5,c:'#fff',d:1.8})+w(80,66,"drop litter — бросать мусор",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Малыш. smile — улыбаться. cry — плакать. crawl — ползать.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Малыш",{s:8.5,d:.2})+w(80,38,"smile — улыбаться",{s:6.5,c:'#fff',d:0.8})+w(80,52,"cry — плакать",{s:6.5,c:'#fff',d:1.8})+w(80,66,"crawl — ползать",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Можно и нужно. must — должен. mustn't — нельзя. can — могу, можно.",
      svg:h.svg('<rect width="160" height="22" fill="#8E5BD9"/>'+w(80,15,"Можно и нужно",{s:8.5,d:.2})+w(80,38,"must — должен",{s:6.5,c:'#fff',d:0.8})+w(80,52,"mustn't — нельзя",{s:6.5,c:'#fff',d:1.8})+w(80,66,"can — могу, можно",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Теперь — практика!",
      svg:h.svg(w(80,16,"Итог",{s:8,c:Y,d:.1})+w(80,34,"Теперь — практика!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
