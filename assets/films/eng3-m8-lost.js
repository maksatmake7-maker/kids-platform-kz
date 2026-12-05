(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m8-lost', { lang:'ru-RU', v:3, scenes:[
    { say:"Для одной вещи: Where's my hat? Где — Where's. Ответ: It's on my head. It's in my bag.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Одна вещь",{s:8.5,d:.2})+w(80,38,"Where's my hat? · It's on my head.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Для нескольких вещей: Where are my sunglasses? Ответ: They're on my head. They're in the box.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Несколько вещей",{s:8.5,d:.2})+w(80,38,"Where are my sunglasses? · They're on my head.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Говорим «нет»: It isn't in the box. They aren't in my bag. Isn't и aren't — это not.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Нет",{s:8.5,d:.2})+w(80,38,"It isn't in the box. · They aren't in my bag.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Места поиска: in my bag, in the box, on the rocks, on my head, next to the bed.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Где искать",{s:8.5,d:.2})+w(80,38,"in my bag · on my head · next to the bed",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Вместе: Where's my map? It isn't in my bag. It's on the desk! Where are my sunglasses? They're on my head!",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Находим",{s:8.5,d:.2})+w(80,38,"Where's my map? · It's on the desk!",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
