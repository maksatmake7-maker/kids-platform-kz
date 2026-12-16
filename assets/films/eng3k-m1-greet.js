(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m1-greet', { lang:'ru-RU', v:3, scenes:[
    { say:"Сәлемдесу үшін Hello немесе Hi де. Таңертең Good morning, күндіз Good afternoon, кешке Good evening деп айтамыз.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Сәлемдесеміз",{s:8.5,d:.2})+w(80,38,"Hello · Hi · Good morning · Good afternoon · Good evening",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Қоштасу үшін Goodbye немесе Bye де. Тағы See you later деуге болады — кездескенше. Түнде Good night деп айтамыз.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Қоштасамыз",{s:8.5,d:.2})+w(80,38,"Goodbye · Bye · See you later · Good night",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Атын білу үшін What's your name? деп сұра — Атың кім?",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Атын сұраймыз",{s:8.5,d:.2})+w(80,38,"What's your name?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Жауап береміз: My name is Aru. Немесе қысқаша: I'm Aru. Екі сөйлем де «Менің атым Ару» дегенді білдіреді.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Атымызды айтамыз",{s:8.5,d:.2})+w(80,38,"My name is Aru. · I'm Aru.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Міне, шағын диалог: Hello! — Hi! — What's your name? — I'm Aru. — Nice to meet you!",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Шағын диалог",{s:8.5,d:.2})+w(80,38,"Hello! · What's your name? · I'm Aru.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
