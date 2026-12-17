(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m7-numbers', { lang:'ru-RU', v:3, scenes:[
    { say:"Ондықтар: twenty — 20, thirty — 30, forty — 40, fifty — 50.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Ондықтар (1)",{s:8.5,d:.2})+w(80,38,"20 twenty · 30 thirty · 40 forty · 50 fifty",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Тағы ондықтар: sixty — 60, seventy — 70, eighty — 80, ninety — 90, a hundred — 100.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Ондықтар (2)",{s:8.5,d:.2})+w(80,38,"60 sixty · 70 seventy · 80 eighty · 90 ninety · 100 a hundred",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Ондықтар арасындағы сандар: ондыққа сан қосып, сызықша қоямыз. 21 — twenty-one, 35 — thirty-five, 68 — sixty-eight.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Құрама сандар",{s:8.5,d:.2})+w(80,38,"21 twenty-one · 35 thirty-five · 68 sixty-eight",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Ғимараттарды санаймыз: There are twenty-four museums. There are thirty-five shops. There are fifty-one cars.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Санаймыз",{s:8.5,d:.2})+w(80,38,"twenty-four museums · thirty-five shops",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Сұрақ: How many shops are there? — There are sixty shops.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Қанша?",{s:8.5,d:.2})+w(80,38,"How many shops are there?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
