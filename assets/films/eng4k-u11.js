(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4k-u11', { lang:'ru-RU', v:3, scenes:[
    { say:"Back to school — мектепке қайта оралу. Біздің мақсатымыз — мектеп пәндері, апта күндері, даталар және 1000-ға дейінгі сандар.",
      svg:h.svg(w(80,16,"Back to school — мектепке қайта оралу",{s:8,c:Y,d:.1})+w(80,34,"Сабақтың мақсаты",{s:7,c:'#FFD21F',d:0.8})+w(80,48,"мектеп пәндері, апта",{s:6,c:'#fff',d:1.8})+w(80,62,"күндері, даталар және 1000-ға дейінгі сандар",{s:6,c:'#fff',d:2.8}),'board'), dur:10 },
    { say:"Мектеп пәндері. Art — бейнелеу өнері. English — ағылшын тілі. Geography — география.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Мектеп пәндері",{s:8.5,d:.2})+w(80,38,"Art — бейнелеу өнері",{s:6.5,c:'#fff',d:0.8})+w(80,52,"English — ағылшын тілі",{s:6.5,c:'#fff',d:1.8})+w(80,66,"Geography — география",{s:6.5,c:'#fff',d:2.8}),'board'), dur:10 },
    { say:"Апта күндері. Monday — дүйсенбі. Tuesday — сейсенбі. Wednesday — сәрсенбі.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Апта күндері",{s:8.5,d:.2})+w(80,38,"Monday — дүйсенбі",{s:6.5,c:'#fff',d:0.8})+w(80,52,"Tuesday — сейсенбі",{s:6.5,c:'#fff',d:1.8})+w(80,66,"Wednesday — сәрсенбі",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Реттік сандар. first — бірінші. second — екінші. third — үшінші.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Реттік сандар",{s:8.5,d:.2})+w(80,38,"first — бірінші",{s:6.5,c:'#fff',d:0.8})+w(80,52,"second — екінші",{s:6.5,c:'#fff',d:1.8})+w(80,66,"third — үшінші",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Сандар. fifteen — он бес. forty — қырық. sixty — алпыс.",
      svg:h.svg('<rect width="160" height="22" fill="#8E5BD9"/>'+w(80,15,"Сандар",{s:8.5,d:.2})+w(80,38,"fifteen — он бес",{s:6.5,c:'#fff',d:0.8})+w(80,52,"forty — қырық",{s:6.5,c:'#fff',d:1.8})+w(80,66,"sixty — алпыс",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Енді — жаттығу!",
      svg:h.svg(w(80,16,"Қорытынды",{s:8,c:Y,d:.1})+w(80,34,"Енді — жаттығу!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
