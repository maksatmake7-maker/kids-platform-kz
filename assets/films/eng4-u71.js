(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4-u71', { lang:'ru-RU', v:3, scenes:[
    { say:"Places around us — места вокруг нас. Наша цель — места в городе, there is / there are, где что находится.",
      svg:h.svg(w(80,16,"Places around us — места…",{s:8,c:Y,d:.1})+w(80,34,"Цель урока",{s:7,c:'#FFD21F',d:0.8})+w(80,48,"места в городе, there is /",{s:6,c:'#fff',d:1.8})+w(80,62,"there are, где что находится",{s:6,c:'#fff',d:2.8}),'board'), dur:11 },
    { say:"Места в городе. fire station — пожарная часть. police station — полицейский участок. hospital — больница.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Места в городе",{s:8.5,d:.2})+w(80,38,"fire station — пожарная часть",{s:6.5,c:'#fff',d:0.8})+w(80,52,"police station — полицейский участок",{s:6.5,c:'#fff',d:1.8})+w(80,66,"hospital — больница",{s:6.5,c:'#fff',d:2.8}),'board'), dur:11 },
    { say:"Магазины. supermarket — супермаркет. greengrocer's — овощной магазин. bakery — пекарня.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Магазины",{s:8.5,d:.2})+w(80,38,"supermarket — супермаркет",{s:6.5,c:'#fff',d:0.8})+w(80,52,"greengrocer's — овощной магазин",{s:6.5,c:'#fff',d:1.8})+w(80,66,"bakery — пекарня",{s:6.5,c:'#fff',d:2.8}),'board'), dur:9 },
    { say:"Отдых и транспорт. park — парк. cinema — кинотеатр. museum — музей.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Отдых и транспорт",{s:8.5,d:.2})+w(80,38,"park — парк",{s:6.5,c:'#fff',d:0.8})+w(80,52,"cinema — кинотеатр",{s:6.5,c:'#fff',d:1.8})+w(80,66,"museum — музей",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Где находится. between — между. next to — рядом с. opposite — напротив.",
      svg:h.svg('<rect width="160" height="22" fill="#8E5BD9"/>'+w(80,15,"Где находится",{s:8.5,d:.2})+w(80,38,"between — между",{s:6.5,c:'#fff',d:0.8})+w(80,52,"next to — рядом с",{s:6.5,c:'#fff',d:1.8})+w(80,66,"opposite — напротив",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Теперь — практика!",
      svg:h.svg(w(80,16,"Итог",{s:8,c:Y,d:.1})+w(80,34,"Теперь — практика!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
