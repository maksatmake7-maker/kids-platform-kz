(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4-cont', { lang:'ru-RU', v:3, scenes:[
    { say:"Right now — что делаю сейчас. Наша цель — говорим, что происходит прямо сейчас: I am reading, she is running.",
      svg:h.svg(w(80,16,"Right now — что делаю сейчас",{s:8,c:Y,d:.1})+w(80,34,"Цель урока",{s:7,c:'#FFD21F',d:0.8})+w(80,46,"говорим, что происходит",{s:6,c:'#fff',d:1.8})+w(80,58,"прямо сейчас: I am reading,",{s:6,c:'#fff',d:2.8})+w(80,70,"she is running",{s:6,c:'#fff',d:3.8}),'board'), dur:12 },
    { say:"Что делаю. reading — читаю. writing — пишу. running — бегу.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Что делаю",{s:8.5,d:.2})+w(80,38,"reading — читаю",{s:6.5,c:'#fff',d:0.8})+w(80,52,"writing — пишу",{s:6.5,c:'#fff',d:1.8})+w(80,66,"running — бегу",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Сейчас. now — сейчас. right now — прямо сейчас. at the moment — в данный момент.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Сейчас",{s:8.5,d:.2})+w(80,38,"now — сейчас",{s:6.5,c:'#fff',d:0.8})+w(80,52,"right now — прямо сейчас",{s:6.5,c:'#fff',d:1.8})+w(80,66,"at the moment — в данный момент",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Где это. in the garden — в саду. in the kitchen — на кухне. in the street — на улице.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Где это",{s:8.5,d:.2})+w(80,38,"in the garden — в саду",{s:6.5,c:'#fff',d:0.8})+w(80,52,"in the kitchen — на кухне",{s:6.5,c:'#fff',d:1.8})+w(80,66,"in the street — на улице",{s:6.5,c:'#fff',d:2.8}),'board'), dur:9 },
    { say:"Теперь — практика!",
      svg:h.svg(w(80,16,"Итог",{s:8,c:Y,d:.1})+w(80,34,"Теперь — практика!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
