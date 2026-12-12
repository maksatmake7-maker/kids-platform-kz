(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4k-be', { lang:'ru-RU', v:3, scenes:[
    { say:"I am, you are, he is. Біздің мақсатымыз — өзіміз және басқалар туралы айтамыз: есім, жас, ел және мамандық.",
      svg:h.svg(w(80,16,"I am, you are, he is",{s:8,c:Y,d:.1})+w(80,34,"Сабақтың мақсаты",{s:7,c:'#FFD21F',d:0.8})+w(80,46,"өзіміз және басқалар",{s:6,c:'#fff',d:1.8})+w(80,58,"туралы айтамыз: есім, жас, ел",{s:6,c:'#fff',d:2.8})+w(80,70,"және мамандық",{s:6,c:'#fff',d:3.8}),'board'), dur:10 },
    { say:"Мамандықтар. teacher — мұғалім. doctor — дәрігер. driver — жүргізуші.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Мамандықтар",{s:8.5,d:.2})+w(80,38,"teacher — мұғалім",{s:6.5,c:'#fff',d:0.8})+w(80,52,"doctor — дәрігер",{s:6.5,c:'#fff',d:1.8})+w(80,66,"driver — жүргізуші",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Елдер. Kazakhstan — Қазақстан. Russia — Ресей. China — Қытай.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Елдер",{s:8.5,d:.2})+w(80,38,"Kazakhstan — Қазақстан",{s:6.5,c:'#fff',d:0.8})+w(80,52,"Russia — Ресей",{s:6.5,c:'#fff',d:1.8})+w(80,66,"China — Қытай",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Көңіл-күйің қандай. happy — бақытты. sad — мұңды. tired — шаршаған.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Көңіл-күйің қандай",{s:8.5,d:.2})+w(80,38,"happy — бақытты",{s:6.5,c:'#fff',d:0.8})+w(80,52,"sad — мұңды",{s:6.5,c:'#fff',d:1.8})+w(80,66,"tired — шаршаған",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Енді — жаттығу!",
      svg:h.svg(w(80,16,"Қорытынды",{s:8,c:Y,d:.1})+w(80,34,"Енді — жаттығу!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
