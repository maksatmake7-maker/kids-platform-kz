(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4-this', { lang:'ru-RU', v:3, scenes:[
    { say:"This, that, these, those. Наша цель — показываем на предметы и заменяем имена словами I, you, he, she, it, we, they.",
      svg:h.svg(w(80,16,"This, that, these, those",{s:8,c:Y,d:.1})+w(80,34,"Цель урока",{s:7,c:'#FFD21F',d:0.8})+w(80,46,"показываем на предметы и",{s:6,c:'#fff',d:1.8})+w(80,58,"заменяем имена словами I,",{s:6,c:'#fff',d:2.8})+w(80,70,"you, he, she, it, we, they",{s:6,c:'#fff',d:3.8}),'board'), dur:12 },
    { say:"Кто (подлежащее). I — я. you — ты, вы. he — он.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Кто (подлежащее)",{s:8.5,d:.2})+w(80,38,"I — я",{s:6.5,c:'#fff',d:0.8})+w(80,52,"you — ты, вы",{s:6.5,c:'#fff',d:1.8})+w(80,66,"he — он",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Кого, кому. me — меня, мне. you — тебя, тебе. him — его, ему.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Кого, кому",{s:8.5,d:.2})+w(80,38,"me — меня, мне",{s:6.5,c:'#fff',d:0.8})+w(80,52,"you — тебя, тебе",{s:6.5,c:'#fff',d:1.8})+w(80,66,"him — его, ему",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Чей: мой, твой. my — мой. your — твой. his — его.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Чей: мой, твой",{s:8.5,d:.2})+w(80,38,"my — мой",{s:6.5,c:'#fff',d:0.8})+w(80,52,"your — твой",{s:6.5,c:'#fff',d:1.8})+w(80,66,"his — его",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Теперь — практика!",
      svg:h.svg(w(80,16,"Итог",{s:8,c:Y,d:.1})+w(80,34,"Теперь — практика!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
