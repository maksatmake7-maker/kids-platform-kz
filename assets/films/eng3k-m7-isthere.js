(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m7-isthere', { lang:'ru-RU', v:3, scenes:[
    { say:"Бір зат туралы сұрақ: Is there a park? Жауап: Yes, there is. Немесе: No, there isn't.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Is there?",{s:8.5,d:.2})+w(80,38,"Is there a park? · Yes, there is.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Көп зат туралы сұрақ: Are there any dogs? Жауап: Yes, there are. Немесе: No, there aren't.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Are there?",{s:8.5,d:.2})+w(80,38,"Are there any dogs? · Yes, there are.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Санын білу үшін How many? деп сұра. How many ducks are there? There are five ducks.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"How many?",{s:8.5,d:.2})+w(80,38,"How many ducks are there?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Ерекше көптік: shelf — shelves, box — boxes. some және any-ден кейін көптік жазамыз: some shelves, any boxes.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Көп",{s:8.5,d:.2})+w(80,38,"shelf → shelves · box → boxes",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Бірге: Is there a computer in your room? No, there isn't. Are there any shelves? Yes, there are some.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Шағын диалог",{s:8.5,d:.2})+w(80,38,"Is there a computer? · Are there any shelves?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
