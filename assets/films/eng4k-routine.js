(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4k-routine', { lang:'ru-RU', v:3, scenes:[
    { say:"My day — менің күнім. Біздің мақсатымыз — күн сайын не істейтінімізді және қаншалықты жиі істейтінімізді айтамыз: always, usually, never.",
      svg:h.svg(w(80,16,"My day — менің күнім",{s:8,c:Y,d:.1})+w(80,34,"Сабақтың мақсаты",{s:7,c:'#FFD21F',d:0.8})+w(80,46,"күн сайын не істейтінімізді және",{s:6,c:'#fff',d:1.8})+w(80,58,"қаншалықты жиі істейтінімізді айтамыз:",{s:6,c:'#fff',d:2.8})+w(80,70,"always, usually, never",{s:6,c:'#fff',d:3.8}),'board'), dur:11 },
    { say:"Күн ішіндегі әрекеттер. get up — тұру. wash — жуыну. have breakfast — таңғы ас ішу.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Күн ішіндегі әрекеттер",{s:8.5,d:.2})+w(80,38,"get up — тұру",{s:6.5,c:'#fff',d:0.8})+w(80,52,"wash — жуыну",{s:6.5,c:'#fff',d:1.8})+w(80,66,"have breakfast — таңғы ас ішу",{s:6.5,c:'#fff',d:2.8}),'board'), dur:9 },
    { say:"Қаншалықты жиі. always — әрқашан. usually — әдетте. often — жиі.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Қаншалықты жиі",{s:8.5,d:.2})+w(80,38,"always — әрқашан",{s:6.5,c:'#fff',d:0.8})+w(80,52,"usually — әдетте",{s:6.5,c:'#fff',d:1.8})+w(80,66,"often — жиі",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Уақыт. morning — таңертең. afternoon — түстен кейін. evening — кеш.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Уақыт",{s:8.5,d:.2})+w(80,38,"morning — таңертең",{s:6.5,c:'#fff',d:0.8})+w(80,52,"afternoon — түстен кейін",{s:6.5,c:'#fff',d:1.8})+w(80,66,"evening — кеш",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Енді — жаттығу!",
      svg:h.svg(w(80,16,"Қорытынды",{s:8,c:Y,d:.1})+w(80,34,"Енді — жаттығу!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
