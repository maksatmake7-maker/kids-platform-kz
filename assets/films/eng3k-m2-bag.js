(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m2-bag', { lang:'ru-RU', v:3, scenes:[
    { say:"Мектеп сөмкесінде: pen — қалам, pencil — қарындаш, ruler — сызғыш, rubber — өшіргіш.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Сөмкеде не бар (1)",{s:8.5,d:.2})+w(80,38,"pen · pencil · ruler · rubber",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Тағы: book — кітап, notebook — дәптер, pencil case — қаламсап, paper — қағаз.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Сөмкеде не бар (2)",{s:8.5,d:.2})+w(80,38,"book · notebook · pencil case · paper",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Мектеп жиһазы: desk — парта, chair — орындық. Сөмкенің өзі — bag.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Жиһаз және сөмке",{s:8.5,d:.2})+w(80,38,"desk · chair · bag",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Сөздің алдына a немесе an қоямыз. A — дауыссыз дыбыстың алдында: a pen, a book, a bag.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"a артиклі",{s:8.5,d:.2})+w(80,38,"a pen · a book · a bag",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"An — дауысты дыбыстың алдында: an apple, an orange, an umbrella.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"an артиклі",{s:8.5,d:.2})+w(80,38,"an apple · an orange · an umbrella",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
