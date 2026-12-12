(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4k-sound', { lang:'ru-RU', v:3, scenes:[
    { say:"Sounds — дыбыстар және әріптер. Біздің мақсатымыз — сөздердің бастапқы, ортаңғы және соңғы дыбыстарын есту және тіркестер: sh, ch, th, st.",
      svg:h.svg(w(80,16,"Sounds — дыбыстар және әріптер",{s:8,c:Y,d:.1})+w(80,34,"Сабақтың мақсаты",{s:7,c:'#FFD21F',d:0.8})+w(80,46,"сөздердің бастапқы, ортаңғы",{s:6,c:'#fff',d:1.8})+w(80,58,"және соңғы дыбыстарын есту және",{s:6,c:'#fff',d:2.8})+w(80,70,"тіркестер: sh, ch, th, st",{s:6,c:'#fff',d:3.8}),'board'), dur:12 },
    { say:"Басталуы: sh. ship — кеме. shop — дүкен. sheep — қой.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Басталуы: sh",{s:8.5,d:.2})+w(80,38,"ship — кеме",{s:6.5,c:'#fff',d:0.8})+w(80,52,"shop — дүкен",{s:6.5,c:'#fff',d:1.8})+w(80,66,"sheep — қой",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Басталуы: ch. chair — орындық. cheese — ірімшік. chicken — тауық.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Басталуы: ch",{s:8.5,d:.2})+w(80,38,"chair — орындық",{s:6.5,c:'#fff',d:0.8})+w(80,52,"cheese — ірімшік",{s:6.5,c:'#fff',d:1.8})+w(80,66,"chicken — тауық",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Басталуы: th. three — үш. thank — рақмет. think — ойлау.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Басталуы: th",{s:8.5,d:.2})+w(80,38,"three — үш",{s:6.5,c:'#fff',d:0.8})+w(80,52,"thank — рақмет",{s:6.5,c:'#fff',d:1.8})+w(80,66,"think — ойлау",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Енді — жаттығу!",
      svg:h.svg(w(80,16,"Қорытынды",{s:8,c:Y,d:.1})+w(80,34,"Енді — жаттығу!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
