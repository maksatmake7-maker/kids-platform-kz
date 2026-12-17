(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m6-food2', { lang:'ru-RU', v:3, scenes:[
    { say:"Көкөністер: carrots — сәбіз, potatoes — картоп, onions — пияз, beans — үрмебұршақ.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Көкөністер",{s:8.5,d:.2})+w(80,38,"carrots · potatoes · onions · beans",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Дайын тағамдар: pizza — пицца, burger — бургер, pasta — паста, noodles — кеспе, sauce — тұздық.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Тағамдар",{s:8.5,d:.2})+w(80,38,"pizza · burger · pasta · noodles · sauce",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Басқа тағам: cheese — сыр, bread — нан, milk — сүт, fruit — жеміс, sweets — тәттілер.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Тағы тағам",{s:8.5,d:.2})+w(80,38,"cheese · bread · milk · fruit · sweets",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Тағам сақтайтын орын: fridge — тоңазытқыш. There is milk in the fridge.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Тоңазытқыш",{s:8.5,d:.2})+w(80,38,"fridge · milk in the fridge",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Пайдалы тәрелке: fruit, vegetables, bread, meat or fish, milk. Ал sweets, burgers және pizza — кейде, аздап.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Пайдалы тәрелке",{s:8.5,d:.2})+w(80,38,"fruit · vegetables · bread · milk",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
