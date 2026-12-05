(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m8-check', { lang:'ru-RU', v:3, scenes:[
    { say:"Повторяем каникулы: island, village, mountains, beach; go hiking, go fishing. Where do you go on holidays?",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Каникулы",{s:8.5,d:.2})+w(80,38,"island · mountains · go hiking",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Повторяем Let's: Let's eat ice cream! Good idea! Sorry, I don't want to.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Let's",{s:8.5,d:.2})+w(80,38,"Let's… · Good idea!",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Повторяем транспорт: by bus, by train, by plane, by taxi. How do you get there?",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Транспорт",{s:8.5,d:.2})+w(80,38,"by bus · by plane · by taxi",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Повторяем поиск и цены: Where's my hat? Where are my sunglasses? How much is the mug? It's £5.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Вещи и цены",{s:8.5,d:.2})+w(80,38,"Where's…? · How much…?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Повторяем часы: Opens at 9 a.m. Closes at 5 p.m. It's very nice here!",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Часы и открытка",{s:8.5,d:.2})+w(80,38,"Opens at 9 a.m. · very nice",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
