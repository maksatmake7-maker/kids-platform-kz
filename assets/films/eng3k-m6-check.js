(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m6-check', { lang:'ru-RU', v:3, scenes:[
    { say:"Денені қайталаймыз: head, eyes, ears, nose, mouth, arm, hand, leg, knee, foot — feet, toes.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Дене",{s:8.5,d:.2})+w(80,38,"head · eyes · ears · nose · hand · leg · feet",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Қозғалыстарды қайталаймыз: touch, take, put, help. Touch your nose! I can touch my toes.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Қозғалыстар",{s:8.5,d:.2})+w(80,38,"touch · take · put · help",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Тағамды қайталаймыз: chicken, fish, rice, soup, cheese, carrots, pizza, milk, bread. Do you eat fish every day?",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Тағам",{s:8.5,d:.2})+w(80,38,"chicken · fish · soup · cheese · pizza",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"There is және There are қайталаймыз: There is cheese. There are onions. Is there rice? No, there isn't.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"There is / are",{s:8.5,d:.2})+w(80,38,"There is cheese. · There are onions.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Тамақ ұсынуды қайталаймыз: Would you like some? That would be great, thanks. Bon appetit! My favourite meal is…",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Тамақ ұсыну",{s:8.5,d:.2})+w(80,38,"Would you like some? · Bon appetit!",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
