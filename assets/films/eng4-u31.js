(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4-u31', { lang:'ru-RU', v:3, scenes:[
    { say:"Sports and exercises — спорт и упражнения. Наша цель — виды спорта и игры, что происходит прямо сейчас.",
      svg:h.svg(w(80,16,"Sports and exercises — спорт…",{s:8,c:Y,d:.1})+w(80,34,"Цель урока",{s:7,c:'#FFD21F',d:0.8})+w(80,48,"виды спорта и игры, что",{s:6,c:'#fff',d:1.8})+w(80,62,"происходит прямо сейчас",{s:6,c:'#fff',d:2.8}),'board'), dur:11 },
    { say:"Виды спорта. badminton — бадминтон. table tennis — настольный теннис. basketball — баскетбол.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Виды спорта",{s:8.5,d:.2})+w(80,38,"badminton — бадминтон",{s:6.5,c:'#fff',d:0.8})+w(80,52,"table tennis — настольный теннис",{s:6.5,c:'#fff',d:1.8})+w(80,66,"basketball — баскетбол",{s:6.5,c:'#fff',d:2.8}),'board'), dur:10 },
    { say:"Что нужно для игры. racket — ракетка. net — сетка. bat — бита.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Что нужно для игры",{s:8.5,d:.2})+w(80,38,"racket — ракетка",{s:6.5,c:'#fff',d:0.8})+w(80,52,"net — сетка",{s:6.5,c:'#fff',d:1.8})+w(80,66,"bat — бита",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Игры и упражнения. play hopscotch — играть в классики. play chess — играть в шахматы. have a sack race — бежать в мешках.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Игры и упражнения",{s:8.5,d:.2})+w(80,38,"play hopscotch — играть в классики",{s:6.5,c:'#fff',d:0.8})+w(80,52,"play chess — играть в шахматы",{s:6.5,c:'#fff',d:1.8})+w(80,66,"have a sack race — бежать в мешках",{s:6.5,c:'#fff',d:2.8}),'board'), dur:13 },
    { say:"Что делают сейчас. running — бежит. jumping — прыгает. dancing — танцует.",
      svg:h.svg('<rect width="160" height="22" fill="#8E5BD9"/>'+w(80,15,"Что делают сейчас",{s:8.5,d:.2})+w(80,38,"running — бежит",{s:6.5,c:'#fff',d:0.8})+w(80,52,"jumping — прыгает",{s:6.5,c:'#fff',d:1.8})+w(80,66,"dancing — танцует",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Теперь — практика!",
      svg:h.svg(w(80,16,"Итог",{s:8,c:Y,d:.1})+w(80,34,"Теперь — практика!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
