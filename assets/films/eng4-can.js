(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4-can', { lang:'ru-RU', v:3, scenes:[
    { say:"Can, must, let’s. Наша цель — просим, разрешаем, запрещаем и предлагаем: Can I…? You must….",
      svg:h.svg(w(80,16,"Can, must, let’s",{s:8,c:Y,d:.1})+w(80,34,"Цель урока",{s:7,c:'#FFD21F',d:0.8})+w(80,46,"просим, разрешаем, запрещаем",{s:6,c:'#fff',d:1.8})+w(80,58,"и предлагаем: Can I…? You",{s:6,c:'#fff',d:2.8})+w(80,70,"must…",{s:6,c:'#fff',d:3.8}),'board'), dur:10 },
    { say:"Могу / умею. can — могу, умею. can’t — не могу. Can I — можно мне.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Могу / умею",{s:8.5,d:.2})+w(80,38,"can — могу, умею",{s:6.5,c:'#fff',d:0.8})+w(80,52,"can’t — не могу",{s:6.5,c:'#fff',d:1.8})+w(80,66,"Can I — можно мне",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Правила. must — должен. mustn’t — нельзя. listen — слушай.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Правила",{s:8.5,d:.2})+w(80,38,"must — должен",{s:6.5,c:'#fff',d:0.8})+w(80,52,"mustn’t — нельзя",{s:6.5,c:'#fff',d:1.8})+w(80,66,"listen — слушай",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Предложения. let’s — давай. play — играть. go — идти.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Предложения",{s:8.5,d:.2})+w(80,38,"let’s — давай",{s:6.5,c:'#fff',d:0.8})+w(80,52,"play — играть",{s:6.5,c:'#fff',d:1.8})+w(80,66,"go — идти",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Теперь — практика!",
      svg:h.svg(w(80,16,"Итог",{s:8,c:Y,d:.1})+w(80,34,"Теперь — практика!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
