(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4k-u71', { lang:'ru-RU', v:3, scenes:[
    { say:"Places around us — айналамыздағы орындар. Біздің мақсатымыз — қаладағы орындар, there is / there are, қандай зат қайда орналасқан.",
      svg:h.svg(w(80,16,"Places around us — айналамыздағы…",{s:8,c:Y,d:.1})+w(80,34,"Сабақтың мақсаты",{s:7,c:'#FFD21F',d:0.8})+w(80,48,"қаладағы орындар, there is /",{s:6,c:'#fff',d:1.8})+w(80,62,"there are, қандай зат қайда орналасқан",{s:6,c:'#fff',d:2.8}),'board'), dur:11 },
    { say:"Қаладағы орындар. fire station — өрт сөндіру бөлімі. police station — полиция бөлімі. hospital — аурухана.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Қаладағы орындар",{s:8.5,d:.2})+w(80,38,"fire station — өрт сөндіру бөлімі",{s:6.5,c:'#fff',d:0.8})+w(80,52,"police station — полиция бөлімі",{s:6.5,c:'#fff',d:1.8})+w(80,66,"hospital — аурухана",{s:6.5,c:'#fff',d:2.8}),'board'), dur:11 },
    { say:"Дүкендер. supermarket — супермаркет. greengrocer's — көкөніс дүкені. bakery — наубайхана.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Дүкендер",{s:8.5,d:.2})+w(80,38,"supermarket — супермаркет",{s:6.5,c:'#fff',d:0.8})+w(80,52,"greengrocer's — көкөніс дүкені",{s:6.5,c:'#fff',d:1.8})+w(80,66,"bakery — наубайхана",{s:6.5,c:'#fff',d:2.8}),'board'), dur:9 },
    { say:"Демалыс және көлік. park — саябақ. cinema — кинотеатр. museum — мұражай.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Демалыс және көлік",{s:8.5,d:.2})+w(80,38,"park — саябақ",{s:6.5,c:'#fff',d:0.8})+w(80,52,"cinema — кинотеатр",{s:6.5,c:'#fff',d:1.8})+w(80,66,"museum — мұражай",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Қайда орналасқан. between — арасында. next to — қасында. opposite — қарсы алдында.",
      svg:h.svg('<rect width="160" height="22" fill="#8E5BD9"/>'+w(80,15,"Қайда орналасқан",{s:8.5,d:.2})+w(80,38,"between — арасында",{s:6.5,c:'#fff',d:0.8})+w(80,52,"next to — қасында",{s:6.5,c:'#fff',d:1.8})+w(80,66,"opposite — қарсы алдында",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Енді — жаттығу!",
      svg:h.svg(w(80,16,"Қорытынды",{s:8,c:Y,d:.1})+w(80,34,"Енді — жаттығу!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
