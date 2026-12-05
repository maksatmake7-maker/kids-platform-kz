(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m7-numbers', { lang:'ru-RU', v:3, scenes:[
    { say:"Десятки: twenty — 20, thirty — 30, forty — 40, fifty — 50.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Десятки (1)",{s:8.5,d:.2})+w(80,38,"20 twenty · 30 thirty · 40 forty · 50 fifty",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Ещё десятки: sixty — 60, seventy — 70, eighty — 80, ninety — 90, a hundred — 100.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Десятки (2)",{s:8.5,d:.2})+w(80,38,"60 sixty · 70 seventy · 80 eighty · 90 ninety · 100 a hundred",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Числа между десятками: к десятку добавляем число и ставим дефис. 21 — twenty-one, 35 — thirty-five, 68 — sixty-eight.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Составные числа",{s:8.5,d:.2})+w(80,38,"21 twenty-one · 35 thirty-five · 68 sixty-eight",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Считаем здания: There are twenty-four museums. There are thirty-five shops. There are fifty-one cars.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Считаем",{s:8.5,d:.2})+w(80,38,"twenty-four museums · thirty-five shops",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Вопрос: How many shops are there? — There are sixty shops.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Сколько?",{s:8.5,d:.2})+w(80,38,"How many shops are there?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
