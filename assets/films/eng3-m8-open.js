(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m8-open', { lang:'ru-RU', v:3, scenes:[
    { say:"На объявлении: Opens at 9 a.m. Closes at 5 p.m. Это значит: открывается в 9 утра, закрывается в 5 вечера.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Часы работы",{s:8.5,d:.2})+w(80,38,"Opens at 9 a.m. · Closes at 5 p.m.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"a.m. — время до полудня, p.m. — время после полудня. 10 a.m. — десять утра, 6 p.m. — шесть вечера.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"a.m. и p.m.",{s:8.5,d:.2})+w(80,38,"10 a.m. · 6 p.m.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Как добраться: How to get here: by bus, by train. You can go there by bus.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Как добраться",{s:8.5,d:.2})+w(80,38,"by bus · by train",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Слово very значит «очень»: It's very nice here! It's very hot! Оно усиливает слово после себя.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Very",{s:8.5,d:.2})+w(80,38,"It's very nice here!",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Открытка другу: Dear Andy, I'm in Devon. We swim and play on the beach. It's very nice here! Tim",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Открытка",{s:8.5,d:.2})+w(80,38,"Dear Andy, I'm in Devon…",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
