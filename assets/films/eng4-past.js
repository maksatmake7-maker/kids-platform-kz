(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4-past', { lang:'ru-RU', v:3, scenes:[
    { say:"Was / were — было, были. Наша цель — рассказываем, где мы были вчера и каким всё было.",
      svg:h.svg(w(80,16,"Was / were — было, были",{s:8,c:Y,d:.1})+w(80,34,"Цель урока",{s:7,c:'#FFD21F',d:0.8})+w(80,48,"рассказываем, где мы были",{s:6,c:'#fff',d:1.8})+w(80,62,"вчера и каким всё было",{s:6,c:'#fff',d:2.8}),'board'), dur:9 },
    { say:"Когда это было. yesterday — вчера. last week — на прошлой неделе. last year — в прошлом году.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Когда это было",{s:8.5,d:.2})+w(80,38,"yesterday — вчера",{s:6.5,c:'#fff',d:0.8})+w(80,52,"last week — на прошлой неделе",{s:6.5,c:'#fff',d:1.8})+w(80,66,"last year — в прошлом году",{s:6.5,c:'#fff',d:2.8}),'board'), dur:10 },
    { say:"Где мы были. at home — дома. at school — в школе. at the zoo — в зоопарке.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Где мы были",{s:8.5,d:.2})+w(80,38,"at home — дома",{s:6.5,c:'#fff',d:0.8})+w(80,52,"at school — в школе",{s:6.5,c:'#fff',d:1.8})+w(80,66,"at the zoo — в зоопарке",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Каким это было. good — хороший. bad — плохой. great — отличный.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Каким это было",{s:8.5,d:.2})+w(80,38,"good — хороший",{s:6.5,c:'#fff',d:0.8})+w(80,52,"bad — плохой",{s:6.5,c:'#fff',d:1.8})+w(80,66,"great — отличный",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Теперь — практика!",
      svg:h.svg(w(80,16,"Итог",{s:8,c:Y,d:.1})+w(80,34,"Теперь — практика!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
