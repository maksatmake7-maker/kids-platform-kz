(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m8-lost', { lang:'ru-RU', v:3, scenes:[
    { say:"Бір зат үшін: Where's my hat? Қайда — Where's. Жауап: It's on my head. It's in my bag.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Бір зат",{s:8.5,d:.2})+w(80,38,"Where's my hat? · It's on my head.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Бірнеше зат үшін: Where are my sunglasses? Жауап: They're on my head. They're in the box.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Бірнеше зат",{s:8.5,d:.2})+w(80,38,"Where are my sunglasses? · They're on my head.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"«Жоқ» деп айту: It isn't in the box. They aren't in my bag. Isn't және aren't — бұл not.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Жоқ",{s:8.5,d:.2})+w(80,38,"It isn't in the box. · They aren't in my bag.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Іздейтін жерлер: in my bag, in the box, on the rocks, on my head, next to the bed.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Қайдан іздейміз",{s:8.5,d:.2})+w(80,38,"in my bag · on my head · next to the bed",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Бірге: Where's my map? It isn't in my bag. It's on the desk! Where are my sunglasses? They're on my head!",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Табамыз",{s:8.5,d:.2})+w(80,38,"Where's my map? · It's on the desk!",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
