(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m3-days', { lang:'ru-RU', v:3, scenes:[
    { say:"Дни недели: Monday, Tuesday, Wednesday, Thursday, Friday — это будни. Saturday и Sunday — выходные.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Дни недели",{s:8.5,d:.2})+w(80,38,"Monday · Tuesday · Wednesday · Thursday · Friday · Saturday · Sunday",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Чтобы спросить время, скажи What's the time? Ответ: It's three o'clock. O'clock значит «ровно час».",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Который час?",{s:8.5,d:.2})+w(80,38,"What's the time? · It's three o'clock.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Глаголы дня: get up — вставать, go to school — идти в школу, go to bed — ложиться спать.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Мой день",{s:8.5,d:.2})+w(80,38,"get up · go to school · go to bed",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Когда ты встаёшь? What time do you get up? I get up at seven o'clock.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Во сколько?",{s:8.5,d:.2})+w(80,38,"What time do you get up? · I get up at seven o'clock.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Можно сказать про день: On Monday, I get up at seven o'clock. On Sunday, I go to bed at ten o'clock.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"День и время",{s:8.5,d:.2})+w(80,38,"On Monday, I get up at seven o'clock.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
