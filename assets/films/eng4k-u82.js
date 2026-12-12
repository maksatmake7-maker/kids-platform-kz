(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4k-u82', { lang:'ru-RU', v:3, scenes:[
    { say:"Famous people — әйгілі тұлғалар. Біздің мақсатымыз — әйгілі адамдар, Who / What / Where сұрақтары және was / were.",
      svg:h.svg(w(80,16,"Famous people — әйгілі…",{s:8,c:Y,d:.1})+w(80,34,"Сабақтың мақсаты",{s:7,c:'#FFD21F',d:0.8})+w(80,48,"әйгілі адамдар, Who",{s:6,c:'#fff',d:1.8})+w(80,62,"/ What / Where сұрақтары және was / were",{s:6,c:'#fff',d:2.8}),'board'), dur:11 },
    { say:"Мамандықтар. singer — әнші. astronaut — ғарышкер. inventor — өнертапқыш.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Мамандықтар",{s:8.5,d:.2})+w(80,38,"singer — әнші",{s:6.5,c:'#fff',d:0.8})+w(80,52,"astronaut — ғарышкер",{s:6.5,c:'#fff',d:1.8})+w(80,66,"inventor — өнертапқыш",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Шығармашылық. poet — ақын. composer — композитор. dombyra — домбыра.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Шығармашылық",{s:8.5,d:.2})+w(80,38,"poet — ақын",{s:6.5,c:'#fff',d:0.8})+w(80,52,"composer — композитор",{s:6.5,c:'#fff',d:1.8})+w(80,66,"dombyra — домбыра",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Сұрақтар. Who — кім. What — не. Where — қайда.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Сұрақтар",{s:8.5,d:.2})+w(80,38,"Who — кім",{s:6.5,c:'#fff',d:0.8})+w(80,52,"What — не",{s:6.5,c:'#fff',d:1.8})+w(80,66,"Where — қайда",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Есімдіктер. he — ол (ұл). she — ол (қыз). him — оны (ұл).",
      svg:h.svg('<rect width="160" height="22" fill="#8E5BD9"/>'+w(80,15,"Есімдіктер",{s:8.5,d:.2})+w(80,38,"he — ол (ұл)",{s:6.5,c:'#fff',d:0.8})+w(80,52,"she — ол (қыз)",{s:6.5,c:'#fff',d:1.8})+w(80,66,"him — оны (ұл)",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Енді — жаттығу!",
      svg:h.svg(w(80,16,"Қорытынды",{s:8,c:Y,d:.1})+w(80,34,"Енді — жаттығу!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
