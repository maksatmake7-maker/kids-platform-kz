(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4k-wh', { lang:'ru-RU', v:3, scenes:[
    { say:"Questions — сұрақтар. Біздің мақсатымыз — сұрақ қоямыз: кім, не, қайда, қандай, кімдікі, қанша.",
      svg:h.svg(w(80,16,"Questions — сұрақтар",{s:8,c:Y,d:.1})+w(80,34,"Сабақтың мақсаты",{s:7,c:'#FFD21F',d:0.8})+w(80,48,"сұрақ қоямыз: кім, не,",{s:6,c:'#fff',d:1.8})+w(80,62,"қайда, қандай, кімдікі, қанша",{s:6,c:'#fff',d:2.8}),'board'), dur:9 },
    { say:"Кім, не, қайда. who — кім. what — не. where — қайда.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Кім, не, қайда",{s:8.5,d:.2})+w(80,38,"who — кім",{s:6.5,c:'#fff',d:0.8})+w(80,52,"what — не",{s:6.5,c:'#fff',d:1.8})+w(80,66,"where — қайда",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Қандай, кімдікі, қанша. which — қандай, қайсы. whose — кімдікі. how many — қанша (көп).",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Қандай, кімдікі, қанша",{s:8.5,d:.2})+w(80,38,"which — қандай, қайсы",{s:6.5,c:'#fff',d:0.8})+w(80,52,"whose — кімдікі",{s:6.5,c:'#fff',d:1.8})+w(80,66,"how many — қанша (көп)",{s:6.5,c:'#fff',d:2.8}),'board'), dur:9 },
    { say:"Жауаптар. yes, I do — иә. no, I don’t — жоқ. at school — мектепте.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Жауаптар",{s:8.5,d:.2})+w(80,38,"yes, I do — иә",{s:6.5,c:'#fff',d:0.8})+w(80,52,"no, I don’t — жоқ",{s:6.5,c:'#fff',d:1.8})+w(80,66,"at school — мектепте",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Енді — жаттығу!",
      svg:h.svg(w(80,16,"Қорытынды",{s:8,c:Y,d:.1})+w(80,34,"Енді — жаттығу!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
