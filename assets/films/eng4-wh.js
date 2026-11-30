(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4-wh', { lang:'ru-RU', v:3, scenes:[
    { say:"Questions — вопросы. Наша цель — задаём вопросы: кто, что, где, какой, чей, сколько.",
      svg:h.svg(w(80,16,"Questions — вопросы",{s:8,c:Y,d:.1})+w(80,34,"Цель урока",{s:7,c:'#FFD21F',d:0.8})+w(80,48,"задаём вопросы: кто, что,",{s:6,c:'#fff',d:1.8})+w(80,62,"где, какой, чей, сколько",{s:6,c:'#fff',d:2.8}),'board'), dur:9 },
    { say:"Кто, что, где. who — кто. what — что. where — где.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Кто, что, где",{s:8.5,d:.2})+w(80,38,"who — кто",{s:6.5,c:'#fff',d:0.8})+w(80,52,"what — что",{s:6.5,c:'#fff',d:1.8})+w(80,66,"where — где",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Какой, чей, сколько. which — какой, который. whose — чей. how many — сколько (много).",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Какой, чей, сколько",{s:8.5,d:.2})+w(80,38,"which — какой, который",{s:6.5,c:'#fff',d:0.8})+w(80,52,"whose — чей",{s:6.5,c:'#fff',d:1.8})+w(80,66,"how many — сколько (много)",{s:6.5,c:'#fff',d:2.8}),'board'), dur:9 },
    { say:"Ответы. yes, I do — да. no, I don’t — нет. at school — в школе.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Ответы",{s:8.5,d:.2})+w(80,38,"yes, I do — да",{s:6.5,c:'#fff',d:0.8})+w(80,52,"no, I don’t — нет",{s:6.5,c:'#fff',d:1.8})+w(80,66,"at school — в школе",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Теперь — практика!",
      svg:h.svg(w(80,16,"Итог",{s:8,c:Y,d:.1})+w(80,34,"Теперь — практика!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
