(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('alp1-voiced1', { lang:'ru-RU', v:3, scenes:[
    { say:"Дауыстап айтылатын дыбыстар — ұяң: б, г, д, ж, з.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Ұяң",{s:8.5,d:.2})+w(80,38,"б · г · д · ж · з",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Сыбдырлап айтылатын дыбыстар — қатаң: п, к, т, ш, с.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Қатаң",{s:8.5,d:.2})+w(80,38,"п · к · т · ш · с",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Олар жұп болады: б–п, г–к, д–т, ж–ш, з–с. Сөзді дұрыс жазу үшін оларды ажыратамыз.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Жұптар",{s:8.5,d:.2})+w(80,38,"б–п · г–к · д–т · ж–ш · з–с",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Енді жаттығайық!",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Қорытынды",{s:8.5,d:.2})+w(80,38,"ұяң — қатаң",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
