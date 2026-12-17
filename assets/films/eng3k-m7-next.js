(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m7-next', { lang:'ru-RU', v:3, scenes:[
    { say:"Қайталаймыз: in — ішінде, on — үстінде, under — астында. The bag is under the bed. The cat is on the sofa.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"In, on, under",{s:8.5,d:.2})+w(80,38,"in · on · under",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Next to «қасында» дегенді білдіреді. The lamp is next to the bed. The bag is next to the hat.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Next to",{s:8.5,d:.2})+w(80,38,"next to the bed · next to the hat",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Between «арасында» дегенді білдіреді. The cat is between the bed and the desk. Екі зат керек.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Between",{s:8.5,d:.2})+w(80,38,"between the bed and the desk",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Behind «артында» дегенді білдіреді. The lamp is behind the sofa. The cat is behind the door.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Behind",{s:8.5,d:.2})+w(80,38,"behind the sofa · behind the door",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Сұраймыз және жауап береміз: Where's Zippy? In the living room, next to the sofa.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Қайда?",{s:8.5,d:.2})+w(80,38,"Where's Zippy? · next to the sofa.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
