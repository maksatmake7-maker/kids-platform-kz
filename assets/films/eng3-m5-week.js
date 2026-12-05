(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m5-week', { lang:'ru-RU', v:3, scenes:[
    { say:"Действия: paint — рисовать, sing — петь, run — бегать, jump — прыгать, ride a bike — ездить на велосипеде.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Что делаем",{s:8.5,d:.2})+w(80,38,"paint · sing · run · jump · ride a bike",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Перед днём недели ставим on: on Monday, on Friday. Если по понедельникам — on Mondays.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"on + день",{s:8.5,d:.2})+w(80,38,"on Monday · on Mondays",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Расскажи о неделе: On Mondays, I play football. On Fridays, I go swimming. On Sundays, I ride my bike.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Моя неделя",{s:8.5,d:.2})+w(80,38,"On Mondays, I play football.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Чтобы узнать день, спроси What day is it today? Ответ: Today is Friday.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Какой сегодня день?",{s:8.5,d:.2})+w(80,38,"What day is it today? · Today is Friday.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Про другого человека добавляем s: On Saturdays, she sings. On Sundays, he rides his bike.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"He и she",{s:8.5,d:.2})+w(80,38,"she sings · he rides",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
