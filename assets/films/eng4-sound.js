(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4-sound', { lang:'ru-RU', v:3, scenes:[
    { say:"Sounds — звуки и буквы. Наша цель — слышим первые, средние и последние звуки слов и сочетания sh, ch, th, st.",
      svg:h.svg(w(80,16,"Sounds — звуки и буквы",{s:8,c:Y,d:.1})+w(80,34,"Цель урока",{s:7,c:'#FFD21F',d:0.8})+w(80,46,"слышим первые, средние и",{s:6,c:'#fff',d:1.8})+w(80,58,"последние звуки слов и",{s:6,c:'#fff',d:2.8})+w(80,70,"сочетания sh, ch, th, st",{s:6,c:'#fff',d:3.8}),'board'), dur:12 },
    { say:"Начинается с sh. ship — корабль. shop — магазин. sheep — овца.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Начинается с sh",{s:8.5,d:.2})+w(80,38,"ship — корабль",{s:6.5,c:'#fff',d:0.8})+w(80,52,"shop — магазин",{s:6.5,c:'#fff',d:1.8})+w(80,66,"sheep — овца",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Начинается с ch. chair — стул. cheese — сыр. chicken — курица.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Начинается с ch",{s:8.5,d:.2})+w(80,38,"chair — стул",{s:6.5,c:'#fff',d:0.8})+w(80,52,"cheese — сыр",{s:6.5,c:'#fff',d:1.8})+w(80,66,"chicken — курица",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Начинается с th. three — три. thank — спасибо. think — думать.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Начинается с th",{s:8.5,d:.2})+w(80,38,"three — три",{s:6.5,c:'#fff',d:0.8})+w(80,52,"thank — спасибо",{s:6.5,c:'#fff',d:1.8})+w(80,66,"think — думать",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Теперь — практика!",
      svg:h.svg(w(80,16,"Итог",{s:8,c:Y,d:.1})+w(80,34,"Теперь — практика!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
