(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m5-week', { lang:'ru-RU', v:3, scenes:[
    { say:"Әрекеттер: paint — сурет салу, sing — ән салу, run — жүгіру, jump — секіру, ride a bike — велосипед тебу.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Не істейміз",{s:8.5,d:.2})+w(80,38,"paint · sing · run · jump · ride a bike",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Апта күнінің алдына on қоямыз: on Monday, on Friday. Егер «дүйсенбі сайын» болса — on Mondays.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"on + күн",{s:8.5,d:.2})+w(80,38,"on Monday · on Mondays",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Аптаң туралы айт: On Mondays, I play football. On Fridays, I go swimming. On Sundays, I ride my bike.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Менің аптам",{s:8.5,d:.2})+w(80,38,"On Mondays, I play football.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Күнін білу үшін What day is it today? деп сұра. Жауабы: Today is Friday.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Бүгін қай күн?",{s:8.5,d:.2})+w(80,38,"What day is it today? · Today is Friday.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Басқа адам туралы s қосамыз: On Saturdays, she sings. On Sundays, he rides his bike.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"He және she",{s:8.5,d:.2})+w(80,38,"she sings · he rides",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
