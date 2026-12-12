(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4k-past', { lang:'ru-RU', v:3, scenes:[
    { say:"Was / were — болды. Біздің мақсатымыз — кеше қайда болғанымызды және бәрі қандай болғанын айтамыз.",
      svg:h.svg(w(80,16,"Was / were — болды",{s:8,c:Y,d:.1})+w(80,34,"Сабақтың мақсаты",{s:7,c:'#FFD21F',d:0.8})+w(80,48,"кеше қайда болғанымызды",{s:6,c:'#fff',d:1.8})+w(80,62,"және бәрі қандай болғанын айтамыз",{s:6,c:'#fff',d:2.8}),'board'), dur:9 },
    { say:"Бұл қашан болды. yesterday — кеше. last week — өткен аптада. last year — өткен жылы.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Бұл қашан болды",{s:8.5,d:.2})+w(80,38,"yesterday — кеше",{s:6.5,c:'#fff',d:0.8})+w(80,52,"last week — өткен аптада",{s:6.5,c:'#fff',d:1.8})+w(80,66,"last year — өткен жылы",{s:6.5,c:'#fff',d:2.8}),'board'), dur:10 },
    { say:"Біз қайда болдық. at home — үйде. at school — мектепте. at the zoo — хайуанаттар бағында.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Біз қайда болдық",{s:8.5,d:.2})+w(80,38,"at home — үйде",{s:6.5,c:'#fff',d:0.8})+w(80,52,"at school — мектепте",{s:6.5,c:'#fff',d:1.8})+w(80,66,"at the zoo — хайуанаттар бағында",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Қандай болды. good — жақсы. bad — жаман. great — тамаша.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Қандай болды",{s:8.5,d:.2})+w(80,38,"good — жақсы",{s:6.5,c:'#fff',d:0.8})+w(80,52,"bad — жаман",{s:6.5,c:'#fff',d:1.8})+w(80,66,"great — тамаша",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Енді — жаттығу!",
      svg:h.svg(w(80,16,"Қорытынды",{s:8,c:Y,d:.1})+w(80,34,"Енді — жаттығу!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
