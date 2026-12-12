(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4k-u12', { lang:'ru-RU', v:3, scenes:[
    { say:"My daily routine — менің күн тәртібім. Біздің мақсатымыз — күн сайын не істейтінімізді және қашан істейтінімізді айтамыз.",
      svg:h.svg(w(80,16,"My daily routine — менің…",{s:8,c:Y,d:.1})+w(80,34,"Сабақтың мақсаты",{s:7,c:'#FFD21F',d:0.8})+w(80,48,"күн сайын не істейтінімізді және",{s:6,c:'#fff',d:1.8})+w(80,62,"қашан істейтінімізді айтамыз",{s:6,c:'#fff',d:2.8}),'board'), dur:10 },
    { say:"Күн тәртібі. get up — тұру. have breakfast — таңғы ас ішу. go to school — мектепке бару.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Күн тәртібі",{s:8.5,d:.2})+w(80,38,"get up — тұру",{s:6.5,c:'#fff',d:0.8})+w(80,52,"have breakfast — таңғы ас ішу",{s:6.5,c:'#fff',d:1.8})+w(80,66,"go to school — мектепке бару",{s:6.5,c:'#fff',d:2.8}),'board'), dur:10 },
    { say:"Тәулік бөліктері. in the morning — таңертең. in the afternoon — күндіз. in the evening — кешке.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Тәулік бөліктері",{s:8.5,d:.2})+w(80,38,"in the morning — таңертең",{s:6.5,c:'#fff',d:0.8})+w(80,52,"in the afternoon — күндіз",{s:6.5,c:'#fff',d:1.8})+w(80,66,"in the evening — кешке",{s:6.5,c:'#fff',d:2.8}),'board'), dur:9 },
    { say:"Қаншалықты жиі. always — әрдайым. usually — әдетте. often — жиі.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Қаншалықты жиі",{s:8.5,d:.2})+w(80,38,"always — әрдайым",{s:6.5,c:'#fff',d:0.8})+w(80,52,"usually — әдетте",{s:6.5,c:'#fff',d:1.8})+w(80,66,"often — жиі",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Уақыт. o'clock — дәл (уақыт туралы). clock — сағат. every day — күн сайын.",
      svg:h.svg('<rect width="160" height="22" fill="#8E5BD9"/>'+w(80,15,"Уақыт",{s:8.5,d:.2})+w(80,38,"o'clock — дәл (уақыт туралы)",{s:6.5,c:'#fff',d:0.8})+w(80,52,"clock — сағат",{s:6.5,c:'#fff',d:1.8})+w(80,66,"every day — күн сайын",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Енді — жаттығу!",
      svg:h.svg(w(80,16,"Қорытынды",{s:8,c:Y,d:.1})+w(80,34,"Енді — жаттығу!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
