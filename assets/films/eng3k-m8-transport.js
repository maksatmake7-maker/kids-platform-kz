(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m8-transport', { lang:'ru-RU', v:3, scenes:[
    { say:"Көлік: plane — ұшақ, train — пойыз, bus — автобус, taxi — такси, ship — кеме.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Көлік (1)",{s:8.5,d:.2})+w(80,38,"plane · train · bus · taxi · ship",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Тағы: boat — қайық, bike — велосипед, scooter — самокат, motorbike — мотоцикл, lorry — жүк көлігі, helicopter — тікұшақ.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Көлік (2)",{s:8.5,d:.2})+w(80,38,"boat · bike · scooter · motorbike · lorry · helicopter",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Қалай баруды сұрау үшін How do you get there? деп айт. Жауап: By bus. By train. By plane.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Қалай бару керек?",{s:8.5,d:.2})+w(80,38,"How do you get there? · By bus.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"by сөзі «-мен» дегенді білдіреді: by bus — автобуспен, by plane — ұшақпен. Артикль керек емес.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"By",{s:8.5,d:.2})+w(80,38,"by bus · by plane · by train",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Айтамыз: On Tuesdays, I ride my bike to school. On Saturdays, we go to the park by bus.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Менің жолым",{s:8.5,d:.2})+w(80,38,"I ride my bike. · We go by bus.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
