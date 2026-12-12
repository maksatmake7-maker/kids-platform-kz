(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4k-cont', { lang:'ru-RU', v:3, scenes:[
    { say:"Right now — қазір не істеп жатырмын. Біздің мақсатымыз — дәл қазір не болып жатқанын айтамыз: I am reading, she is running.",
      svg:h.svg(w(80,16,"Right now — қазір не істеп жатырмын",{s:8,c:Y,d:.1})+w(80,34,"Сабақтың мақсаты",{s:7,c:'#FFD21F',d:0.8})+w(80,46,"дәл қазір не болып",{s:6,c:'#fff',d:1.8})+w(80,58,"жатқанын айтамыз: I am reading,",{s:6,c:'#fff',d:2.8})+w(80,70,"she is running",{s:6,c:'#fff',d:3.8}),'board'), dur:12 },
    { say:"Не істеп жатырмын. reading — оқып жатырмын. writing — жазып жатырмын. running — жүгіріп жатырмын.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Не істеп жатырмын",{s:8.5,d:.2})+w(80,38,"reading — оқып жатырмын",{s:6.5,c:'#fff',d:0.8})+w(80,52,"writing — жазып жатырмын",{s:6.5,c:'#fff',d:1.8})+w(80,66,"running — жүгіріп жатырмын",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Қазір. now — қазір. right now — дәл қазір. at the moment — дәл осы сәтте.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Қазір",{s:8.5,d:.2})+w(80,38,"now — қазір",{s:6.5,c:'#fff',d:0.8})+w(80,52,"right now — дәл қазір",{s:6.5,c:'#fff',d:1.8})+w(80,66,"at the moment — дәл осы сәтте",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Қайда. in the garden — бақта. in the kitchen — асүйде. in the street — көшеде.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Қайда",{s:8.5,d:.2})+w(80,38,"in the garden — бақта",{s:6.5,c:'#fff',d:0.8})+w(80,52,"in the kitchen — асүйде",{s:6.5,c:'#fff',d:1.8})+w(80,66,"in the street — көшеде",{s:6.5,c:'#fff',d:2.8}),'board'), dur:9 },
    { say:"Енді — жаттығу!",
      svg:h.svg(w(80,16,"Қорытынды",{s:8,c:Y,d:.1})+w(80,34,"Енді — жаттығу!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
