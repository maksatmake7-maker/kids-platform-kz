(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4k-have', { lang:'ru-RU', v:3, scenes:[
    { say:"I have got, there is. Біздің мақсатымыз — бізде не бар екенін және бөлмеде, мектепте, қалада не бар екенін айтамыз.",
      svg:h.svg(w(80,16,"I have got, there is",{s:8,c:Y,d:.1})+w(80,34,"Сабақтың мақсаты",{s:7,c:'#FFD21F',d:0.8})+w(80,46,"бізде не бар екенін және бөлмеде,",{s:6,c:'#fff',d:1.8})+w(80,58,"мектепте, қалада не бар",{s:6,c:'#fff',d:2.8})+w(80,70,"екенін айтамыз",{s:6,c:'#fff',d:3.8}),'board'), dur:10 },
    { say:"Үй жануарлары. dog — ит. cat — мысық. rabbit — қоян.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Үй жануарлары",{s:8.5,d:.2})+w(80,38,"dog — ит",{s:6.5,c:'#fff',d:0.8})+w(80,52,"cat — мысық",{s:6.5,c:'#fff',d:1.8})+w(80,66,"rabbit — қоян",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Бөлмеде. bed — төсек. table — үстел. lamp — шам.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Бөлмеде",{s:8.5,d:.2})+w(80,38,"bed — төсек",{s:6.5,c:'#fff',d:0.8})+w(80,52,"table — үстел",{s:6.5,c:'#fff',d:1.8})+w(80,66,"lamp — шам",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Мектепте. library — кітапхана. gym — спорт залы. canteen — асхана.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Мектепте",{s:8.5,d:.2})+w(80,38,"library — кітапхана",{s:6.5,c:'#fff',d:0.8})+w(80,52,"gym — спорт залы",{s:6.5,c:'#fff',d:1.8})+w(80,66,"canteen — асхана",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Енді — жаттығу!",
      svg:h.svg(w(80,16,"Қорытынды",{s:8,c:Y,d:.1})+w(80,34,"Енді — жаттығу!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
