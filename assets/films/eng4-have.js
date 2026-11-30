(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4-have', { lang:'ru-RU', v:3, scenes:[
    { say:"I have got, there is. Наша цель — говорим, что у нас есть и что есть в комнате, в школе, в городе.",
      svg:h.svg(w(80,16,"I have got, there is",{s:8,c:Y,d:.1})+w(80,34,"Цель урока",{s:7,c:'#FFD21F',d:0.8})+w(80,46,"говорим, что у нас есть и",{s:6,c:'#fff',d:1.8})+w(80,58,"что есть в комнате, в школе,",{s:6,c:'#fff',d:2.8})+w(80,70,"в городе",{s:6,c:'#fff',d:3.8}),'board'), dur:10 },
    { say:"Домашние животные. dog — собака. cat — кошка. rabbit — кролик.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Домашние животные",{s:8.5,d:.2})+w(80,38,"dog — собака",{s:6.5,c:'#fff',d:0.8})+w(80,52,"cat — кошка",{s:6.5,c:'#fff',d:1.8})+w(80,66,"rabbit — кролик",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"В комнате. bed — кровать. table — стол. lamp — лампа.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"В комнате",{s:8.5,d:.2})+w(80,38,"bed — кровать",{s:6.5,c:'#fff',d:0.8})+w(80,52,"table — стол",{s:6.5,c:'#fff',d:1.8})+w(80,66,"lamp — лампа",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"В школе. library — библиотека. gym — спортзал. canteen — столовая.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"В школе",{s:8.5,d:.2})+w(80,38,"library — библиотека",{s:6.5,c:'#fff',d:0.8})+w(80,52,"gym — спортзал",{s:6.5,c:'#fff',d:1.8})+w(80,66,"canteen — столовая",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Теперь — практика!",
      svg:h.svg(w(80,16,"Итог",{s:8,c:Y,d:.1})+w(80,34,"Теперь — практика!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
