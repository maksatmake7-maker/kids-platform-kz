(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4k-u32', { lang:'ru-RU', v:3, scenes:[
    { say:"Arts and music — өнер және музыка. Біздің мақсатымыз — музыкалық аспаптар және қазір не болып жатқаны туралы сұрақтар.",
      svg:h.svg(w(80,16,"Arts and music — өнер және…",{s:8,c:Y,d:.1})+w(80,34,"Сабақтың мақсаты",{s:7,c:'#FFD21F',d:0.8})+w(80,46,"музыкалық аспаптар және",{s:6,c:'#fff',d:1.8})+w(80,58,"қазір не болып жатқаны",{s:6,c:'#fff',d:2.8})+w(80,70,"туралы сұрақтар",{s:6,c:'#fff',d:3.8}),'board'), dur:12 },
    { say:"Ұрмалы. drum — барабан. tambourine — тамбурин. triangle — үшбұрыш.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Ұрмалы",{s:8.5,d:.2})+w(80,38,"drum — барабан",{s:6.5,c:'#fff',d:0.8})+w(80,52,"tambourine — тамбурин",{s:6.5,c:'#fff',d:1.8})+w(80,66,"triangle — үшбұрыш",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Үрмелі. flute — флейта. recorder — блокфлейта. clarinet — кларнет.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Үрмелі",{s:8.5,d:.2})+w(80,38,"flute — флейта",{s:6.5,c:'#fff',d:0.8})+w(80,52,"recorder — блокфлейта",{s:6.5,c:'#fff',d:1.8})+w(80,66,"clarinet — кларнет",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Ішекті. violin — скрипка. guitar — гитара. dombyra — домбыра.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Ішекті",{s:8.5,d:.2})+w(80,38,"violin — скрипка",{s:6.5,c:'#fff',d:0.8})+w(80,52,"guitar — гитара",{s:6.5,c:'#fff',d:1.8})+w(80,66,"dombyra — домбыра",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Пернелі. piano — пианино. keyboard — электронды пианино. accordion — аккордеон.",
      svg:h.svg('<rect width="160" height="22" fill="#8E5BD9"/>'+w(80,15,"Пернелі",{s:8.5,d:.2})+w(80,38,"piano — пианино",{s:6.5,c:'#fff',d:0.8})+w(80,52,"keyboard — электронды пианино",{s:6.5,c:'#fff',d:1.8})+w(80,66,"accordion — аккордеон",{s:6.5,c:'#fff',d:2.8}),'board'), dur:9 },
    { say:"Енді — жаттығу!",
      svg:h.svg(w(80,16,"Қорытынды",{s:8,c:Y,d:.1})+w(80,34,"Енді — жаттығу!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
