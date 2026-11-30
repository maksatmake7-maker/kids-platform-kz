(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4-u51', { lang:'ru-RU', v:3, scenes:[
    { say:"Traditional food — традиционная еда. Наша цель — блюда и вкусы, сравнение еды: sweet — sweeter.",
      svg:h.svg(w(80,16,"Traditional food —…",{s:8,c:Y,d:.1})+w(80,34,"Цель урока",{s:7,c:'#FFD21F',d:0.8})+w(80,48,"блюда и вкусы, сравнение",{s:6,c:'#fff',d:1.8})+w(80,62,"еды: sweet — sweeter",{s:6,c:'#fff',d:2.8}),'board'), dur:10 },
    { say:"Блюда и еда. paella — паэлья. beshbarmak — бешбармак. plov — плов.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Блюда и еда",{s:8.5,d:.2})+w(80,38,"paella — паэлья",{s:6.5,c:'#fff',d:0.8})+w(80,52,"beshbarmak — бешбармак",{s:6.5,c:'#fff',d:1.8})+w(80,66,"plov — плов",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Продукты. rice — рис. noodles — лапша. bread — хлеб.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Продукты",{s:8.5,d:.2})+w(80,38,"rice — рис",{s:6.5,c:'#fff',d:0.8})+w(80,52,"noodles — лапша",{s:6.5,c:'#fff',d:1.8})+w(80,66,"bread — хлеб",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Напитки. tea — чай. kymyz — кымыз. juice — сок.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Напитки",{s:8.5,d:.2})+w(80,38,"tea — чай",{s:6.5,c:'#fff',d:0.8})+w(80,52,"kymyz — кымыз",{s:6.5,c:'#fff',d:1.8})+w(80,66,"juice — сок",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Вкусы. sweet — сладкий. salty — солёный. sour — кислый.",
      svg:h.svg('<rect width="160" height="22" fill="#8E5BD9"/>'+w(80,15,"Вкусы",{s:8.5,d:.2})+w(80,38,"sweet — сладкий",{s:6.5,c:'#fff',d:0.8})+w(80,52,"salty — солёный",{s:6.5,c:'#fff',d:1.8})+w(80,66,"sour — кислый",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Теперь — практика!",
      svg:h.svg(w(80,16,"Итог",{s:8,c:Y,d:.1})+w(80,34,"Теперь — практика!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
