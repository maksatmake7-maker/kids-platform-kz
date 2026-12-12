(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4k-num', { lang:'ru-RU', v:3, scenes:[
    { say:"Numbers — мыңға дейінгі сандар. Біздің мақсатымыз — мыңға дейін санаймыз және ретін атаймыз: first, second, third.",
      svg:h.svg(w(80,16,"Numbers — мыңға дейінгі сандар",{s:8,c:Y,d:.1})+w(80,34,"Сабақтың мақсаты",{s:7,c:'#FFD21F',d:0.8})+w(80,46,"мыңға дейін санаймыз және",{s:6,c:'#fff',d:1.8})+w(80,58,"ретін атаймыз: first, second,",{s:6,c:'#fff',d:2.8})+w(80,70,"third",{s:6,c:'#fff',d:3.8}),'board'), dur:10 },
    { say:"1–20 сандары. one — бір. five — бес. eight — сегіз.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"1–20 сандары",{s:8.5,d:.2})+w(80,38,"one — бір",{s:6.5,c:'#fff',d:0.8})+w(80,52,"five — бес",{s:6.5,c:'#fff',d:1.8})+w(80,66,"eight — сегіз",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Ондықтар мен жүздіктер. twenty — жиырма. thirty — отыз. fifty — елу.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Ондықтар мен жүздіктер",{s:8.5,d:.2})+w(80,38,"twenty — жиырма",{s:6.5,c:'#fff',d:0.8})+w(80,52,"thirty — отыз",{s:6.5,c:'#fff',d:1.8})+w(80,66,"fifty — елу",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Реттік сандар. first — бірінші. second — екінші. third — үшінші.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Реттік сандар",{s:8.5,d:.2})+w(80,38,"first — бірінші",{s:6.5,c:'#fff',d:0.8})+w(80,52,"second — екінші",{s:6.5,c:'#fff',d:1.8})+w(80,66,"third — үшінші",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Енді — жаттығу!",
      svg:h.svg(w(80,16,"Қорытынды",{s:8,c:Y,d:.1})+w(80,34,"Енді — жаттығу!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
