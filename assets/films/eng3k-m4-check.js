(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m4-check', { lang:'ru-RU', v:3, scenes:[
    { say:"Жыл мезгілдерін қайталаймыз: spring, summer, autumn, winter. In summer, I swim. In winter, I play in the snow.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Жыл мезгілдері",{s:8.5,d:.2})+w(80,38,"spring · summer · autumn · winter",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Ауа райын қайталаймыз: hot, cold, warm, sunny, rainy, windy, snowy, cloudy. What's the weather like?",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Ауа райы",{s:8.5,d:.2})+w(80,38,"sunny · rainy · windy · snowy",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Ұнайтынды қайталаймыз: I like summer. I don't like cold weather. Do you like rain? Yes, I do.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Ұнайды",{s:8.5,d:.2})+w(80,38,"I like · I don't like",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Do және Does қайталаймыз: Do you swim? Does he play? Yes, he does. No, he doesn't.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Do және Does",{s:8.5,d:.2})+w(80,38,"Do you…? · Does he…?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Киімді қайталаймыз: coat, boots, T-shirt, shorts, scarf. I'm wearing a hat. He doesn't wear shorts in winter.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Киім",{s:8.5,d:.2})+w(80,38,"coat · boots · T-shirt · shorts",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
