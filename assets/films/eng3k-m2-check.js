(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m2-check', { lang:'ru-RU', v:3, scenes:[
    { say:"Командаларды қайталаймыз: Stand up! Sit down! Open your book! Close your book! Please — өтінемін.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Командалар",{s:8.5,d:.2})+w(80,38,"Stand up! · Open your book!",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Заттарды қайталаймыз: pen, pencil, ruler, rubber, book, notebook, bag, desk. Олардың алдына a немесе an.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Заттар",{s:8.5,d:.2})+w(80,38,"a pen · an apple · a desk",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Сұрақтарды қайталаймыз: What's this? This is, that is, these are, those are.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Бұл не?",{s:8.5,d:.2})+w(80,38,"What's this? · These are books.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Қайталаймыз: I've got a pen. I haven't got a ruler. Қайда жатыр? in, on, under.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Бар және қайда",{s:8.5,d:.2})+w(80,38,"I've got · in · on · under",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"11–20 сандарын және There is, There are қайталаймыз: There are fifteen desks. There is a board.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Сандар және There are",{s:8.5,d:.2})+w(80,38,"11–20 · There is · There are",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
