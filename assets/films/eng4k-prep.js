(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4k-prep', { lang:'ru-RU', v:3, scenes:[
    { say:"Where is it? Бұл қайда?. Біздің мақсатымыз — заттың қайда тұрғанын және қайда баруды айтамыз: in, on, under, next to, turn left.",
      svg:h.svg(w(80,16,"Where is it? Бұл қайда?",{s:8,c:Y,d:.1})+w(80,34,"Сабақтың мақсаты",{s:7,c:'#FFD21F',d:0.8})+w(80,46,"заттың қайда тұрғанын және",{s:6,c:'#fff',d:1.8})+w(80,58,"қайда баруды айтамыз: in, on, under,",{s:6,c:'#fff',d:2.8})+w(80,70,"next to, turn left",{s:6,c:'#fff',d:3.8}),'board'), dur:12 },
    { say:"Қайда орналасқан. in — ішінде. on — үстінде. under — астында.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Қайда орналасқан",{s:8.5,d:.2})+w(80,38,"in — ішінде",{s:6.5,c:'#fff',d:0.8})+w(80,52,"on — үстінде",{s:6.5,c:'#fff',d:1.8})+w(80,66,"under — астында",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Бағыттар. turn left — солға бұрыл. turn right — оңға бұрыл. go straight — тура жүр.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Бағыттар",{s:8.5,d:.2})+w(80,38,"turn left — солға бұрыл",{s:6.5,c:'#fff',d:0.8})+w(80,52,"turn right — оңға бұрыл",{s:6.5,c:'#fff',d:1.8})+w(80,66,"go straight — тура жүр",{s:6.5,c:'#fff',d:2.8}),'board'), dur:10 },
    { say:"Қаладағы орындар. park — саябақ. shop — дүкен. bank — банк.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Қаладағы орындар",{s:8.5,d:.2})+w(80,38,"park — саябақ",{s:6.5,c:'#fff',d:0.8})+w(80,52,"shop — дүкен",{s:6.5,c:'#fff',d:1.8})+w(80,66,"bank — банк",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Енді — жаттығу!",
      svg:h.svg(w(80,16,"Қорытынды",{s:8,c:Y,d:.1})+w(80,34,"Енді — жаттығу!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
