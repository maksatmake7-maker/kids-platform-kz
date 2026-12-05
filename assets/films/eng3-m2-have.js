(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m2-have', { lang:'ru-RU', v:3, scenes:[
    { say:"Чтобы сказать «у меня есть», говорим I've got. Например: I've got a pencil.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Есть",{s:8.5,d:.2})+w(80,38,"I've got a pencil.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Чтобы сказать «у меня нет», говорим I haven't got. Например: I haven't got a pen.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Нет",{s:8.5,d:.2})+w(80,38,"I haven't got a pen.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"С you тоже have: You've got a bag. You haven't got a rubber.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Про тебя",{s:8.5,d:.2})+w(80,38,"You've got a bag. · You haven't got a rubber.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Про мальчика: He's got a book. Про девочку: She's got a book. Нет: He hasn't got, She hasn't got.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Про него и про неё",{s:8.5,d:.2})+w(80,38,"He's got a book. · She hasn't got a pen.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Чьё это? my — мой, your — твой, his — его, her — её. Это my bag. Это her pencil.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Чьё это?",{s:8.5,d:.2})+w(80,38,"my · your · his · her",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
