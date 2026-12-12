(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4k-plural', { lang:'ru-RU', v:3, scenes:[
    { say:"One or many? Жекеше және көпше. Біздің мақсатымыз — бір зат және көп зат: books, boxes, children; a, an, the; Aidar’s book.",
      svg:h.svg(w(80,16,"One or many? Жекеше және…",{s:8,c:Y,d:.1})+w(80,34,"Сабақтың мақсаты",{s:7,c:'#FFD21F',d:0.8})+w(80,46,"бір зат және көп зат:",{s:6,c:'#fff',d:1.8})+w(80,58,"books, boxes, children; a,",{s:6,c:'#fff',d:2.8})+w(80,70,"an, the; Aidar’s book",{s:6,c:'#fff',d:3.8}),'board'), dur:14 },
    { say:"Жалғауы: -s. book — кітап. pen — қалам. cat — мысық.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Жалғауы: -s",{s:8.5,d:.2})+w(80,38,"book — кітап",{s:6.5,c:'#fff',d:0.8})+w(80,52,"pen — қалам",{s:6.5,c:'#fff',d:1.8})+w(80,66,"cat — мысық",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Жалғауы: -es. box — қорап. bus — автобус. watch — сағат.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Жалғауы: -es",{s:8.5,d:.2})+w(80,38,"box — қорап",{s:6.5,c:'#fff',d:0.8})+w(80,52,"bus — автобус",{s:6.5,c:'#fff',d:1.8})+w(80,66,"watch — сағат",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Ерекше формалар. child — бала (children). man — ер адам (men). woman — әйел (women).",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Ерекше формалар",{s:8.5,d:.2})+w(80,38,"child — бала (children)",{s:6.5,c:'#fff',d:0.8})+w(80,52,"man — ер адам (men)",{s:6.5,c:'#fff',d:1.8})+w(80,66,"woman — әйел (women)",{s:6.5,c:'#fff',d:2.8}),'board'), dur:9 },
    { say:"Енді — жаттығу!",
      svg:h.svg(w(80,16,"Қорытынды",{s:8,c:Y,d:.1})+w(80,34,"Енді — жаттығу!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
