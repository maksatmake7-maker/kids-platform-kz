(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m3-plural', { lang:'ru-RU', v:3, scenes:[
    { say:"Brother — бір аға/іні. «Аға-інілер» деп айту үшін s қосамыз: brothers. Sister — sisters.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Brother — brothers",{s:8.5,d:.2})+w(80,38,"brother → brothers · sister → sisters",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Заттармен де солай: cat → cats, pencil → pencils, sock → socks, book → books.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Тағы мысалдар",{s:8.5,d:.2})+w(80,38,"cat → cats · pencil → pencils · book → books",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Бір болса, a немесе an дейміз: a book. Көп болса, a керек емес: two books.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"a және көптік",{s:8.5,d:.2})+w(80,38,"a book → two books",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Санын сұрау үшін How many? дейміз. How many sisters have you got? — Сенің неше әпкең бар?",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"How many?",{s:8.5,d:.2})+w(80,38,"How many sisters have you got?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Жауап: I've got two sisters and one brother. two-дан және одан көп болса sisters, ал one-нан кейін — brother.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Жауап",{s:8.5,d:.2})+w(80,38,"two sisters · one brother",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
