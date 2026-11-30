(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4-u62', { lang:'ru-RU', v:3, scenes:[
    { say:"Wild animals — дикие животные и где они живут. Наша цель — дикие животные, места обитания и прошедшее время was/were.",
      svg:h.svg(w(80,16,"Wild animals — дикие животные…",{s:8,c:Y,d:.1})+w(80,34,"Цель урока",{s:7,c:'#FFD21F',d:0.8})+w(80,46,"дикие животные, места",{s:6,c:'#fff',d:1.8})+w(80,58,"обитания и прошедшее время",{s:6,c:'#fff',d:2.8})+w(80,70,"was/were",{s:6,c:'#fff',d:3.8}),'board'), dur:13 },
    { say:"Дикие животные. snow leopard — снежный барс. wolf — волк. bear — медведь.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Дикие животные",{s:8.5,d:.2})+w(80,38,"snow leopard — снежный барс",{s:6.5,c:'#fff',d:0.8})+w(80,52,"wolf — волк",{s:6.5,c:'#fff',d:1.8})+w(80,66,"bear — медведь",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Где они живут. jungle — джунгли. mountain — гора. forest — лес.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Где они живут",{s:8.5,d:.2})+w(80,38,"jungle — джунгли",{s:6.5,c:'#fff',d:0.8})+w(80,52,"mountain — гора",{s:6.5,c:'#fff',d:1.8})+w(80,66,"forest — лес",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Части тела. tail — хвост. beak — клюв. wings — крылья.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Части тела",{s:8.5,d:.2})+w(80,38,"tail — хвост",{s:6.5,c:'#fff',d:0.8})+w(80,52,"beak — клюв",{s:6.5,c:'#fff',d:1.8})+w(80,66,"wings — крылья",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Вчера и раньше. was — был, была. were — были. wasn't — не был, не была.",
      svg:h.svg('<rect width="160" height="22" fill="#8E5BD9"/>'+w(80,15,"Вчера и раньше",{s:8.5,d:.2})+w(80,38,"was — был, была",{s:6.5,c:'#fff',d:0.8})+w(80,52,"were — были",{s:6.5,c:'#fff',d:1.8})+w(80,66,"wasn't — не был, не была",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Теперь — практика!",
      svg:h.svg(w(80,16,"Итог",{s:8,c:Y,d:.1})+w(80,34,"Теперь — практика!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
