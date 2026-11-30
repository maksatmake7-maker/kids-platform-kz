(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4-adj', { lang:'ru-RU', v:3, scenes:[
    { say:"Describing — какой он?. Наша цель — описываем людей, предметы и животных: tall, kind, my, his, her.",
      svg:h.svg(w(80,16,"Describing — какой он?",{s:8,c:Y,d:.1})+w(80,34,"Цель урока",{s:7,c:'#FFD21F',d:0.8})+w(80,46,"описываем людей, предметы и",{s:6,c:'#fff',d:1.8})+w(80,58,"животных: tall, kind, my,",{s:6,c:'#fff',d:2.8})+w(80,70,"his, her",{s:6,c:'#fff',d:3.8}),'board'), dur:11 },
    { say:"Как выглядит. tall — высокий. short — низкий. fat — толстый.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Как выглядит",{s:8.5,d:.2})+w(80,38,"tall — высокий",{s:6.5,c:'#fff',d:0.8})+w(80,52,"short — низкий",{s:6.5,c:'#fff',d:1.8})+w(80,66,"fat — толстый",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Какой характер. kind — добрый. funny — смешной. clever — умный.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Какой характер",{s:8.5,d:.2})+w(80,38,"kind — добрый",{s:6.5,c:'#fff',d:0.8})+w(80,52,"funny — смешной",{s:6.5,c:'#fff',d:1.8})+w(80,66,"clever — умный",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Какой предмет. big — большой. small — маленький. new — новый.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Какой предмет",{s:8.5,d:.2})+w(80,38,"big — большой",{s:6.5,c:'#fff',d:0.8})+w(80,52,"small — маленький",{s:6.5,c:'#fff',d:1.8})+w(80,66,"new — новый",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Теперь — практика!",
      svg:h.svg(w(80,16,"Итог",{s:8,c:Y,d:.1})+w(80,34,"Теперь — практика!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
