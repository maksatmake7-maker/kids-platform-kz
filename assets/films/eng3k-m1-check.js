(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m1-check', { lang:'ru-RU', v:3, scenes:[
    { say:"Әліпбиді қайталаймыз: A-дан Z-ке дейін жиырма алты әріп. Дауыстылар — A, E, I, O, U.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Әліпби",{s:8.5,d:.2})+w(80,38,"A–Z · дауыстылар A E I O U",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Сәлемдесуді қайталаймыз: Hello, Hi, Good morning, Goodbye, Bye, See you later, Good night.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Сәлемдесу",{s:8.5,d:.2})+w(80,38,"Hello · Hi · Goodbye · Bye",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Танысуды қайталаймыз: What's your name? My name is… How are you? Fine, thanks. This is Tom. He's my friend.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Танысу",{s:8.5,d:.2})+w(80,38,"What's your name? · How are you?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Сандарды қайталаймыз: one, two, three, four, five, six, seven, eight, nine, ten. How old are you? I'm nine.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Сандар және жас",{s:8.5,d:.2})+w(80,38,"one … ten · I'm nine.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Қайталаймыз: Where are you from? I'm from Kazakhstan. Nice to meet you! I am, he is, we are, they are.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Қайдан",{s:8.5,d:.2})+w(80,38,"Where are you from? · I am · we are",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
