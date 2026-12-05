(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m8-holidays', { lang:'ru-RU', v:3, scenes:[
    { say:"Места: island — остров, village — деревня, mountains — горы, beach — пляж, sea — море.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Места",{s:8.5,d:.2})+w(80,38,"island · village · mountains · beach · sea",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Что делаем: go hiking — ходим в поход, go fishing — ловим рыбу, go swimming — плаваем, go mountain climbing — лазим по горам.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Что делаем",{s:8.5,d:.2})+w(80,38,"go hiking · go fishing · go swimming",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Вопрос о месте: Where do you go on holidays? Ответ: I go to the mountains. I go to a village.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Куда?",{s:8.5,d:.2})+w(80,38,"Where do you go on holidays?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Вопрос о людях: Who do you go with? Ответ: With my family. With my friends.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"С кем?",{s:8.5,d:.2})+w(80,38,"Who do you go with? · With my family.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Вопрос о времени и делах: When do you go? In summer. What do you do? I go swimming.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Когда и что?",{s:8.5,d:.2})+w(80,38,"When do you go? · What do you do?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
