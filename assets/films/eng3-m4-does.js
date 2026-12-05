(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m4-does', { lang:'ru-RU', v:3, scenes:[
    { say:"Вопрос про тебя, нас или их начинаем с Do: Do you play in the park? Do they swim in summer?",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Вопрос с Do",{s:8.5,d:.2})+w(80,38,"Do you play in the park? · Do they swim?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Короткий ответ с Do: Yes, I do. Или: No, I don't. Yes, we do. No, they don't.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Ответы с Do",{s:8.5,d:.2})+w(80,38,"Yes, I do. · No, I don't.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Вопрос про него, неё или кота начинаем с Does: Does he swim in summer? Does she play in the park?",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Вопрос с Does",{s:8.5,d:.2})+w(80,38,"Does he swim? · Does she play?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Короткий ответ с Does: Yes, he does. Или: No, he doesn't. Yes, she does. No, it doesn't.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Ответы с Does",{s:8.5,d:.2})+w(80,38,"Yes, he does. · No, he doesn't.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"После does глагол остаётся без s: He swims in summer, но Does he swim? Окончание s ставим один раз: в слове does.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Без лишнего s",{s:8.5,d:.2})+w(80,38,"He swims. → Does he swim?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
