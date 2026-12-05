(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m7-rooms', { lang:'ru-RU', v:3, scenes:[
    { say:"Комнаты: bedroom — спальня, bathroom — ванная, kitchen — кухня, living room — гостиная.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Комнаты (1)",{s:8.5,d:.2})+w(80,38,"bedroom · bathroom · kitchen · living room",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Ещё: dining room — столовая, hall — прихожая, stairs — лестница, garden — сад.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Комнаты (2)",{s:8.5,d:.2})+w(80,38,"dining room · hall · stairs · garden",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Где мы живём? house — дом, flat — квартира. We live in a flat. I live in a house.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Дом и квартира",{s:8.5,d:.2})+w(80,38,"house · flat",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Здесь и там: here — здесь, рядом с тобой. There — там, далеко. It's here! It's there!",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Here и there",{s:8.5,d:.2})+w(80,38,"here · there",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Спрашиваем: Where's the cat? Отвечаем: It's in the kitchen. Where's Mum? She's in the living room.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Где?",{s:8.5,d:.2})+w(80,38,"Where's the cat? · It's in the kitchen.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
