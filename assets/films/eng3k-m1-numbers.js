(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m1-numbers', { lang:'ru-RU', v:3, scenes:[
    { say:"Бірден бес санына дейін санаймыз: one, two, three, four, five.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"1–5 сандары",{s:8.5,d:.2})+w(80,38,"1 one · 2 two · 3 three · 4 four · 5 five",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Жалғастырамыз: six, seven, eight, nine, ten.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"6–10 сандары",{s:8.5,d:.2})+w(80,38,"6 six · 7 seven · 8 eight · 9 nine · 10 ten",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Жасын білу үшін How old are you? деп сұра. Бұл «неше жастасың?» дегенді білдіреді.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Жасын сұраймыз",{s:8.5,d:.2})+w(80,38,"How old are you?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Жауап береміз: I'm nine — мен тоғыз жастамын. I'm ten — мен он жастамын. I'm сөзінен кейін санды қоямыз.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Жасымызды айтамыз",{s:8.5,d:.2})+w(80,38,"I'm nine. · I'm ten.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Бірге: How old are you? — I'm eight. And you? — I'm nine.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Шағын диалог",{s:8.5,d:.2})+w(80,38,"How old are you? · I'm eight.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
