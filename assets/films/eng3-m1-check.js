(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m1-check', { lang:'ru-RU', v:3, scenes:[
    { say:"Повторяем алфавит: двадцать шесть букв от A до Z. Гласные — A, E, I, O, U.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Алфавит",{s:8.5,d:.2})+w(80,38,"A–Z · гласные A E I O U",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Повторяем приветствия: Hello, Hi, Good morning, Goodbye, Bye, See you later, Good night.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Приветствия",{s:8.5,d:.2})+w(80,38,"Hello · Hi · Goodbye · Bye",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Повторяем знакомство: What's your name? My name is… How are you? Fine, thanks. This is Tom. He's my friend.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Знакомство",{s:8.5,d:.2})+w(80,38,"What's your name? · How are you?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Повторяем числа: one, two, three, four, five, six, seven, eight, nine, ten. How old are you? I'm nine.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Числа и возраст",{s:8.5,d:.2})+w(80,38,"one … ten · I'm nine.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Повторяем: Where are you from? I'm from Kazakhstan. Nice to meet you! I am, he is, we are, they are.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Откуда ты",{s:8.5,d:.2})+w(80,38,"Where are you from? · I am · we are",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
