(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m2-class', { lang:'ru-RU', v:3, scenes:[
    { say:"Учитель говорит: Stand up! — встань. Sit down! — сядь.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Встать и сесть",{s:8.5,d:.2})+w(80,38,"Stand up! · Sit down!",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Open your book! — открой свою книгу. Close your book! — закрой свою книгу. Слово your значит «твой».",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Книга",{s:8.5,d:.2})+w(80,38,"Open your book! · Close your book!",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Ещё команды: Come here! — иди сюда. Look! — смотри. Listen! — слушай.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Смотрим и слушаем",{s:8.5,d:.2})+w(80,38,"Come here! · Look! · Listen!",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Вежливо просим так: Pass me the book, please. Please — «пожалуйста». Please ставим в конце или в начале.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Просим вежливо",{s:8.5,d:.2})+w(80,38,"Pass me the book, please.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Вместе: Sit at your desk, please. Open your book, please. Write one to ten.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Урок в классе",{s:8.5,d:.2})+w(80,38,"Sit at your desk, please.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
