(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m7-town', { lang:'ru-RU', v:3, scenes:[
    { say:"Здания: museum — музей, cinema — кинотеатр, restaurant — ресторан, shop — магазин, school — школа.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Здания (1)",{s:8.5,d:.2})+w(80,38,"museum · cinema · restaurant · shop · school",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Места: park — парк, playground — детская площадка, zoo — зоопарк, stadium — стадион.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Места",{s:8.5,d:.2})+w(80,38,"park · playground · zoo · stadium",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Большие здания: amusement park — парк аттракционов, opera house — оперный театр. City — большой город, town — город поменьше.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Большой город",{s:8.5,d:.2})+w(80,38,"amusement park · opera house · city",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Рассказываем: This is my town. There's a big park and a zoo. There are two schools and two restaurants.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Мой город",{s:8.5,d:.2})+w(80,38,"There's a big park. · There are two schools.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Прилагательное стоит перед словом: a big park, a small playground. Next to: The museum is next to my school.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Какой он",{s:8.5,d:.2})+w(80,38,"a big park · a small playground",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
