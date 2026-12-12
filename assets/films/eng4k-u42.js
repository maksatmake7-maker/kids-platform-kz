(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4k-u42', { lang:'ru-RU', v:3, scenes:[
    { say:"What do you do? — сен немен айналысасың?. Біздің мақсатымыз — әртүрлі мамандық иелерінің немен айналысатыны, сұрау сөздері, көшедегі қауіпсіздік.",
      svg:h.svg(w(80,16,"What do you do? — сен немен…",{s:8,c:Y,d:.1})+w(80,34,"Сабақтың мақсаты",{s:7,c:'#FFD21F',d:0.8})+w(80,46,"әртүрлі мамандық иелерінің немен",{s:6,c:'#fff',d:1.8})+w(80,58,"айналысатыны, сұрау",{s:6,c:'#fff',d:2.8})+w(80,70,"сөздері, көшедегі қауіпсіздік",{s:6,c:'#fff',d:3.8}),'board'), dur:14 },
    { say:"Не істейді. help sick people — науқастарға көмектесу. make bread — нан пісіру. fight fires — өрт сөндіру.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Не істейді",{s:8.5,d:.2})+w(80,38,"help sick people — науқастарға көмектесу",{s:6.5,c:'#fff',d:0.8})+w(80,52,"make bread — нан пісіру",{s:6.5,c:'#fff',d:1.8})+w(80,66,"fight fires — өрт сөндіру",{s:6.5,c:'#fff',d:2.8}),'board'), dur:11 },
    { say:"Мамандықтар. doctor — дәрігер. baker — наубайшы. firefighter — өрт сөндіруші.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Мамандықтар",{s:8.5,d:.2})+w(80,38,"doctor — дәрігер",{s:6.5,c:'#fff',d:0.8})+w(80,52,"baker — наубайшы",{s:6.5,c:'#fff',d:1.8})+w(80,66,"firefighter — өрт сөндіруші",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Сұрақтар. Who — кім. What — не. Where — қайда.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Сұрақтар",{s:8.5,d:.2})+w(80,38,"Who — кім",{s:6.5,c:'#fff',d:0.8})+w(80,52,"What — не",{s:6.5,c:'#fff',d:1.8})+w(80,66,"Where — қайда",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Менің күнім. get up early — ерте тұру. have breakfast — таңғы ас ішу. work all day — күні бойы жұмыс істеу.",
      svg:h.svg('<rect width="160" height="22" fill="#8E5BD9"/>'+w(80,15,"Менің күнім",{s:8.5,d:.2})+w(80,38,"get up early — ерте тұру",{s:6.5,c:'#fff',d:0.8})+w(80,52,"have breakfast — таңғы ас ішу",{s:6.5,c:'#fff',d:1.8})+w(80,66,"work all day — күні бойы жұмыс істеу",{s:6.5,c:'#fff',d:2.8}),'board'), dur:11 },
    { say:"Енді — жаттығу!",
      svg:h.svg(w(80,16,"Қорытынды",{s:8,c:Y,d:.1})+w(80,34,"Енді — жаттығу!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
