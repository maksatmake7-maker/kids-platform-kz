(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m7-room', { lang:'ru-RU', v:3, scenes:[
    { say:"Жиһаз: bed — төсек, desk — үстел, chair — орындық, wardrobe — шкаф, shelf — сөре, armchair — кресло.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Жиһаз",{s:8.5,d:.2})+w(80,38,"bed · desk · chair · wardrobe · shelf · armchair",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Тағы: rug — кілемше, lamp — шам, pillow — жастық, cushion — диван жастығы, mirror — айна.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Үй заттары",{s:8.5,d:.2})+w(80,38,"rug · lamp · pillow · cushion · mirror",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Техника және хобби: TV — теледидар, computer — компьютер, guitar — гитара, skateboard — скейтборд.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Хоббиге арналған",{s:8.5,d:.2})+w(80,38,"TV · computer · guitar · skateboard",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Айтамыз: There's a bed, a wardrobe and a desk. There's a rug on the floor. There are two lamps.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Менің бөлмем",{s:8.5,d:.2})+w(80,38,"There's a bed. · There are two lamps.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Өзім туралы тағы: I've got a computer and a guitar too. I've got shelves for my books.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Менде бар",{s:8.5,d:.2})+w(80,38,"I've got a computer.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
