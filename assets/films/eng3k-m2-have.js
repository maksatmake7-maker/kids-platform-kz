(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m2-have', { lang:'ru-RU', v:3, scenes:[
    { say:"«Менде бар» деп айту үшін I've got дейміз. Мысалы: I've got a pencil.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Бар",{s:8.5,d:.2})+w(80,38,"I've got a pencil.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"«Менде жоқ» деп айту үшін I haven't got дейміз. Мысалы: I haven't got a pen.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Жоқ",{s:8.5,d:.2})+w(80,38,"I haven't got a pen.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"You-мен де have: You've got a bag. You haven't got a rubber.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Сен туралы",{s:8.5,d:.2})+w(80,38,"You've got a bag. · You haven't got a rubber.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Ұл бала туралы: He's got a book. Қыз бала туралы: She's got a book. Жоқ: He hasn't got, She hasn't got.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Ұл бала және қыз бала туралы",{s:8.5,d:.2})+w(80,38,"He's got a book. · She hasn't got a pen.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Кімдікі? my — менің, your — сенің, his — оның (ұл баланікі), her — оның (қыз баланікі). Бұл my bag. Бұл her pencil.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Кімдікі?",{s:8.5,d:.2})+w(80,38,"my · your · his · her",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
