(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m6-food2', { lang:'ru-RU', v:3, scenes:[
    { say:"Овощи: carrots — морковь, potatoes — картофель, onions — лук, beans — фасоль.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Овощи",{s:8.5,d:.2})+w(80,38,"carrots · potatoes · onions · beans",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Готовые блюда: pizza — пицца, burger — бургер, pasta — паста, noodles — лапша, sauce — соус.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Блюда",{s:8.5,d:.2})+w(80,38,"pizza · burger · pasta · noodles · sauce",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Другая еда: cheese — сыр, bread — хлеб, milk — молоко, fruit — фрукты, sweets — сладости.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Ещё еда",{s:8.5,d:.2})+w(80,38,"cheese · bread · milk · fruit · sweets",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Место для еды: fridge — холодильник. There is milk in the fridge.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Холодильник",{s:8.5,d:.2})+w(80,38,"fridge · milk in the fridge",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Здоровая тарелка: fruit, vegetables, bread, meat or fish, milk. А sweets, burgers и pizza — иногда, понемногу.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Здоровая тарелка",{s:8.5,d:.2})+w(80,38,"fruit · vegetables · bread · milk",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
