(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m5-toys', { lang:'ru-RU', v:3, scenes:[
    { say:"Игрушки: ball — мяч, doll — кукла, car — машинка. Цвета: pink — розовый, orange — оранжевый.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Игрушки и цвета",{s:8.5,d:.2})+w(80,38,"ball · doll · car · pink · orange",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Игры: football — футбол, basketball — баскетбол, volleyball — волейбол, tennis — теннис.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Игры",{s:8.5,d:.2})+w(80,38,"football · basketball · volleyball · tennis",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"С играми говорим play: I play football. We play volleyball. Артикль не нужен: не a football, а просто football.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"play + игра",{s:8.5,d:.2})+w(80,38,"I play football. · We play volleyball.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Говорим «не играю»: I don't play basketball. Про него: He doesn't play tennis.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Не играю",{s:8.5,d:.2})+w(80,38,"I don't play basketball. · He doesn't play tennis.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Вопрос: Do you play tennis? Yes, I do. Или No, I don't. Про него: Does he play football? Yes, he does.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Вопросы",{s:8.5,d:.2})+w(80,38,"Do you play tennis? · Yes, I do.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
