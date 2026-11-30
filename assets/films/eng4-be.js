(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4-be', { lang:'ru-RU', v:3, scenes:[
    { say:"I am, you are, he is. Наша цель — рассказываем о себе и других: имя, возраст, страна и профессия.",
      svg:h.svg(w(80,16,"I am, you are, he is",{s:8,c:Y,d:.1})+w(80,34,"Цель урока",{s:7,c:'#FFD21F',d:0.8})+w(80,46,"рассказываем о себе и",{s:6,c:'#fff',d:1.8})+w(80,58,"других: имя, возраст, страна",{s:6,c:'#fff',d:2.8})+w(80,70,"и профессия",{s:6,c:'#fff',d:3.8}),'board'), dur:10 },
    { say:"Профессии. teacher — учитель. doctor — врач. driver — водитель.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Профессии",{s:8.5,d:.2})+w(80,38,"teacher — учитель",{s:6.5,c:'#fff',d:0.8})+w(80,52,"doctor — врач",{s:6.5,c:'#fff',d:1.8})+w(80,66,"driver — водитель",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Страны. Kazakhstan — Казахстан. Russia — Россия. China — Китай.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Страны",{s:8.5,d:.2})+w(80,38,"Kazakhstan — Казахстан",{s:6.5,c:'#fff',d:0.8})+w(80,52,"Russia — Россия",{s:6.5,c:'#fff',d:1.8})+w(80,66,"China — Китай",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Как ты себя чувствуешь. happy — счастливый. sad — грустный. tired — усталый.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Как ты себя чувствуешь",{s:8.5,d:.2})+w(80,38,"happy — счастливый",{s:6.5,c:'#fff',d:0.8})+w(80,52,"sad — грустный",{s:6.5,c:'#fff',d:1.8})+w(80,66,"tired — усталый",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Теперь — практика!",
      svg:h.svg(w(80,16,"Итог",{s:8,c:Y,d:.1})+w(80,34,"Теперь — практика!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
