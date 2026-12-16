(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m3-days', { lang:'ru-RU', v:3, scenes:[
    { say:"Апта күндері: Monday, Tuesday, Wednesday, Thursday, Friday — жұмыс күндері. Saturday және Sunday — демалыс күндері.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Апта күндері",{s:8.5,d:.2})+w(80,38,"Monday · Tuesday · Wednesday · Thursday · Friday · Saturday · Sunday",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Уақытты сұрау үшін What's the time? де. Жауап: It's three o'clock. O'clock «дәл сағат» дегенді білдіреді.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Сағат неше?",{s:8.5,d:.2})+w(80,38,"What's the time? · It's three o'clock.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Күн етістіктері: get up — тұру, go to school — мектепке бару, go to bed — ұйықтауға жату.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Менің күнім",{s:8.5,d:.2})+w(80,38,"get up · go to school · go to bed",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Сен қашан тұрасың? What time do you get up? I get up at seven o'clock.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Сағат нешеде?",{s:8.5,d:.2})+w(80,38,"What time do you get up? · I get up at seven o'clock.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Күн туралы айтуға болады: On Monday, I get up at seven o'clock. On Sunday, I go to bed at ten o'clock.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Күн және уақыт",{s:8.5,d:.2})+w(80,38,"On Monday, I get up at seven o'clock.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
