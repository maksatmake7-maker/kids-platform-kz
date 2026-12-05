(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m3-look', { lang:'ru-RU', v:3, scenes:[
    { say:"Части лица: face — лицо, eyes — глаза, ears — уши, nose — нос, mouth — рот, hair — волосы.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Лицо",{s:8.5,d:.2})+w(80,38,"face · eyes · ears · nose · mouth · hair",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Волосы: long hair — длинные, short hair — короткие. Цвет: brown hair — коричневые волосы, black hair — чёрные.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Волосы",{s:8.5,d:.2})+w(80,38,"long hair · short hair · black hair",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Цвета: blue — голубой, green — зелёный, brown — коричневый, grey — серый.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Цвета",{s:8.5,d:.2})+w(80,38,"blue · green · brown · grey",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Описываем: She has got long hair and brown eyes. He has got short hair and green eyes.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Какой он?",{s:8.5,d:.2})+w(80,38,"She has got long hair. · He has got green eyes.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Говорим «нет»: He hasn't got blue eyes. She hasn't got short hair.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Чего нет",{s:8.5,d:.2})+w(80,38,"He hasn't got blue eyes.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
