(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4-u81', { lang:'ru-RU', v:3, scenes:[
    { say:"Inventions and bright ideas — изобретения и яркие идеи. Наша цель — устройства и изобретения, сравнительная и превосходная степень.",
      svg:h.svg(w(80,16,"Inventions and bright ideas —…",{s:8,c:Y,d:.1})+w(80,34,"Цель урока",{s:7,c:'#FFD21F',d:0.8})+w(80,46,"устройства и изобретения,",{s:6,c:'#fff',d:1.8})+w(80,58,"сравнительная и превосходная",{s:6,c:'#fff',d:2.8})+w(80,70,"степень",{s:6,c:'#fff',d:3.8}),'board'), dur:14 },
    { say:"Устройства. headphones — наушники. smartphone — смартфон. games console — игровая приставка.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Устройства",{s:8.5,d:.2})+w(80,38,"headphones — наушники",{s:6.5,c:'#fff',d:0.8})+w(80,52,"smartphone — смартфон",{s:6.5,c:'#fff',d:1.8})+w(80,66,"games console — игровая приставка",{s:6.5,c:'#fff',d:2.8}),'board'), dur:10 },
    { say:"Части и детали. keyboard — клавиатура. mouse — мышь. screen — экран.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Части и детали",{s:8.5,d:.2})+w(80,38,"keyboard — клавиатура",{s:6.5,c:'#fff',d:0.8})+w(80,52,"mouse — мышь",{s:6.5,c:'#fff',d:1.8})+w(80,66,"screen — экран",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Клавиши. delete — удалить. capital letter — заглавная буква. space — пробел.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Клавиши",{s:8.5,d:.2})+w(80,38,"delete — удалить",{s:6.5,c:'#fff',d:0.8})+w(80,52,"capital letter — заглавная буква",{s:6.5,c:'#fff',d:1.8})+w(80,66,"space — пробел",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Энергия. batteries — батарейки. electricity — электричество. plug — вилка.",
      svg:h.svg('<rect width="160" height="22" fill="#8E5BD9"/>'+w(80,15,"Энергия",{s:8.5,d:.2})+w(80,38,"batteries — батарейки",{s:6.5,c:'#fff',d:0.8})+w(80,52,"electricity — электричество",{s:6.5,c:'#fff',d:1.8})+w(80,66,"plug — вилка",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Теперь — практика!",
      svg:h.svg(w(80,16,"Итог",{s:8,c:Y,d:.1})+w(80,34,"Теперь — практика!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
