(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m4-seasons', { lang:'ru-RU', v:3, scenes:[
    { say:"Четыре времени года: spring — весна, summer — лето, autumn — осень, winter — зима.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Времена года",{s:8.5,d:.2})+w(80,38,"spring · summer · autumn · winter",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Что мы делаем: swim — плавать, play — играть, plant trees — сажать деревья. Park — парк, snow — снег.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Что делаем",{s:8.5,d:.2})+w(80,38,"swim · play · plant trees · park · snow",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Говорим: In spring, I plant trees. In summer, I swim. In autumn, I play in the park. In winter, I play in the snow.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Мой год",{s:8.5,d:.2})+w(80,38,"In summer, I swim.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"С I, you, we, they глагол остаётся прежним: We swim in summer. They play in the park.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"I, you, we, they",{s:8.5,d:.2})+w(80,38,"I swim · we swim · they play",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"С he, she, it добавляем s: He swims in summer. She plays in the park. It snows in winter.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"he, she, it",{s:8.5,d:.2})+w(80,38,"he swims · she plays · it snows",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
