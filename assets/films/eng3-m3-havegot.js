(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m3-havegot', { lang:'ru-RU', v:3, scenes:[
    { say:"Вопрос: Have you got a sister? Он значит «У тебя есть сестра?»",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Вопрос",{s:8.5,d:.2})+w(80,38,"Have you got a sister?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Ответ «да»: Yes, I have. Ответ «нет»: No, I haven't.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Короткие ответы",{s:8.5,d:.2})+w(80,38,"Yes, I have. · No, I haven't.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"С I, you, we, they: have got. Например: They have got a big house. We have got two cats.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Have got",{s:8.5,d:.2})+w(80,38,"I · you · we · they → have got",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"С he, she, it: has got. Например: She has got a cat. He has got a car.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Has got",{s:8.5,d:.2})+w(80,38,"he · she · it → has got",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Вопрос про него: Has he got a car? Ответ: Yes, he has. Или: No, he hasn't.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Про него и неё",{s:8.5,d:.2})+w(80,38,"Has he got a car? · Yes, he has. · No, he hasn't.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
