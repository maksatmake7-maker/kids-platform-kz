(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4-u32', { lang:'ru-RU', v:3, scenes:[
    { say:"Arts and music — искусство и музыка. Наша цель — музыкальные инструменты и вопросы о том, что происходит сейчас.",
      svg:h.svg(w(80,16,"Arts and music — искусство и…",{s:8,c:Y,d:.1})+w(80,34,"Цель урока",{s:7,c:'#FFD21F',d:0.8})+w(80,46,"музыкальные инструменты и",{s:6,c:'#fff',d:1.8})+w(80,58,"вопросы о том, что",{s:6,c:'#fff',d:2.8})+w(80,70,"происходит сейчас",{s:6,c:'#fff',d:3.8}),'board'), dur:12 },
    { say:"Ударные. drum — барабан. tambourine — тамбурин. triangle — треугольник.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Ударные",{s:8.5,d:.2})+w(80,38,"drum — барабан",{s:6.5,c:'#fff',d:0.8})+w(80,52,"tambourine — тамбурин",{s:6.5,c:'#fff',d:1.8})+w(80,66,"triangle — треугольник",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Духовые. flute — флейта. recorder — блокфлейта. clarinet — кларнет.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Духовые",{s:8.5,d:.2})+w(80,38,"flute — флейта",{s:6.5,c:'#fff',d:0.8})+w(80,52,"recorder — блокфлейта",{s:6.5,c:'#fff',d:1.8})+w(80,66,"clarinet — кларнет",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Струнные. violin — скрипка. guitar — гитара. dombyra — домбра.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Струнные",{s:8.5,d:.2})+w(80,38,"violin — скрипка",{s:6.5,c:'#fff',d:0.8})+w(80,52,"guitar — гитара",{s:6.5,c:'#fff',d:1.8})+w(80,66,"dombyra — домбра",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Клавишные. piano — пианино. keyboard — электронное пианино. accordion — аккордеон.",
      svg:h.svg('<rect width="160" height="22" fill="#8E5BD9"/>'+w(80,15,"Клавишные",{s:8.5,d:.2})+w(80,38,"piano — пианино",{s:6.5,c:'#fff',d:0.8})+w(80,52,"keyboard — электронное пианино",{s:6.5,c:'#fff',d:1.8})+w(80,66,"accordion — аккордеон",{s:6.5,c:'#fff',d:2.8}),'board'), dur:9 },
    { say:"Теперь — практика!",
      svg:h.svg(w(80,16,"Итог",{s:8,c:Y,d:.1})+w(80,34,"Теперь — практика!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
