(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m6-move', { lang:'ru-RU', v:3, scenes:[
    { say:"Қозғалыс етістіктері: touch — тию, take — алу, put — қою, cross — айқастыру.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Етістіктер",{s:8.5,d:.2})+w(80,38,"touch · take · put · cross",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Нені істей алатынымызды айтамыз: I can touch my nose. I can cross my fingers. I can take my foot.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Мен істей аламын",{s:8.5,d:.2})+w(80,38,"I can touch my nose.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Біреуден істеуін сұраймыз: Touch your ear! Put your hand on your head! Cross your fingers! Бұл — бұйрықтар.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Бұйрықтар",{s:8.5,d:.2})+w(80,38,"Touch your ear! · Put your hand on your head!",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Сұраймыз: Can you touch your toes? Yes, I can. Немесе: No, I can't.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Сұрақ",{s:8.5,d:.2})+w(80,38,"Can you touch your toes?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Көмек: Help me, please! Can you help me? Help — «көмектесу».",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Көмектес",{s:8.5,d:.2})+w(80,38,"Help me, please! · Can you help me?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
