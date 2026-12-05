(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m3-happy', { lang:'ru-RU', v:3, scenes:[
    { say:"Слова: happy — весёлый, sad — грустный, tall — высокий, short — низкий.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Какой человек?",{s:8.5,d:.2})+w(80,38,"happy · sad · tall · short",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Вопрос про тебя: Are you happy? Ответ: Yes, I am. Или: No, I'm not.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Про себя",{s:8.5,d:.2})+w(80,38,"Are you happy? · Yes, I am. · No, I'm not.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Вопрос про него или неё: Is he tall? Ответ: Yes, he is. Или: No, he isn't. Про неё: Is she happy? Yes, she is.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Про него и неё",{s:8.5,d:.2})+w(80,38,"Is he tall? · Yes, he is. · No, he isn't.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Вопрос про многих: Are they sad? Ответ: Yes, they are. Или: No, they aren't.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Про многих",{s:8.5,d:.2})+w(80,38,"Are they sad? · Yes, they are.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Запомни: в вопросе am, is, are идут вперёд: He is tall → Is he tall? You are happy → Are you happy?",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Порядок слов",{s:8.5,d:.2})+w(80,38,"Is he tall? · Are you happy?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
