(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m2-teens', { lang:'ru-RU', v:3, scenes:[
    { say:"Санаймыз: eleven, twelve, thirteen, fourteen, fifteen.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"11–15 сандары",{s:8.5,d:.2})+w(80,38,"11 eleven · 12 twelve · 13 thirteen · 14 fourteen · 15 fifteen",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Жалғастырамыз: sixteen, seventeen, eighteen, nineteen, twenty.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"16–20 сандары",{s:8.5,d:.2})+w(80,38,"16 sixteen · 17 seventeen · 18 eighteen · 19 nineteen · 20 twenty",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Зат біреу болса, There is дейміз: There is a book in the bag.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"There is",{s:8.5,d:.2})+w(80,38,"There is a book in the bag.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Зат көп болса, There are дейміз: There are eleven pens on the desk.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"There are",{s:8.5,d:.2})+w(80,38,"There are eleven pens on the desk.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Сынып заттарын санаймыз: There is a board. There are ten desks. There are twenty chairs.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Менің сыныбым",{s:8.5,d:.2})+w(80,38,"There is a board. · There are ten desks.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
