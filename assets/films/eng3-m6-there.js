(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m6-there', { lang:'ru-RU', v:3, scenes:[
    { say:"Когда что-то одно или еда без счёта, говорим There is: There is cheese. There is milk.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"There is",{s:8.5,d:.2})+w(80,38,"There is cheese. · There is milk.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Когда много, говорим There are: There are onions. There are eggs.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"There are",{s:8.5,d:.2})+w(80,38,"There are onions. · There are eggs.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Чтобы сказать «нет», добавляем not: There isn't any meat. There aren't any noodles. Any — «никакой».",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Нет",{s:8.5,d:.2})+w(80,38,"There isn't any meat. · There aren't any noodles.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Вопрос: Is there rice in the soup? Yes, there is. No, there isn't. Are there noodles? Yes, there are. No, there aren't.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Вопросы",{s:8.5,d:.2})+w(80,38,"Is there rice? · Are there noodles?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Про запас: Have we got any fish? Yes, we have some. No, we haven't any. Some — «немного».",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Some и any",{s:8.5,d:.2})+w(80,38,"Have we got any fish? · some · any",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
