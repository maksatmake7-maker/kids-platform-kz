(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m2-bag', { lang:'ru-RU', v:3, scenes:[
    { say:"В школьной сумке: pen — ручка, pencil — карандаш, ruler — линейка, rubber — ластик.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Что в сумке (1)",{s:8.5,d:.2})+w(80,38,"pen · pencil · ruler · rubber",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Ещё: book — книга, notebook — тетрадь, pencil case — пенал, paper — бумага.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Что в сумке (2)",{s:8.5,d:.2})+w(80,38,"book · notebook · pencil case · paper",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Школьный предмет мебели: desk — парта, chair — стул. Сама сумка — bag.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Мебель и сумка",{s:8.5,d:.2})+w(80,38,"desk · chair · bag",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Перед словом ставим a или an. A — перед согласным звуком: a pen, a book, a bag.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Артикль a",{s:8.5,d:.2})+w(80,38,"a pen · a book · a bag",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"An — перед гласным звуком: an apple, an orange, an umbrella.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Артикль an",{s:8.5,d:.2})+w(80,38,"an apple · an orange · an umbrella",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
