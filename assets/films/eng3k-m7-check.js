(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m7-check', { lang:'ru-RU', v:3, scenes:[
    { say:"Бөлмелерді қайталаймыз: bedroom, bathroom, kitchen, living room, dining room, hall, garden.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Бөлмелер",{s:8.5,d:.2})+w(80,38,"bedroom · kitchen · living room",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Заттарды қайталаймыз: bed, desk, chair, shelf — shelves, lamp, rug, computer, guitar.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Заттар",{s:8.5,d:.2})+w(80,38,"bed · desk · shelf · lamp · rug",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Орынды қайталаймыз: in, on, under, next to, between, behind. Where's the lamp? It's next to the bed.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Қайда?",{s:8.5,d:.2})+w(80,38,"next to · between · behind",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Сұрақтарды қайталаймыз: Is there a park? Are there any dogs? How many? Yes, there is. No, there aren't.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Сұрақтар",{s:8.5,d:.2})+w(80,38,"Is there…? · Are there any…?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Қаланы қайталаймыз: museum, cinema, zoo, stadium. Сандар: twenty-four, fifty, a hundred.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Қала және сандар",{s:8.5,d:.2})+w(80,38,"museum · cinema · twenty-four",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
