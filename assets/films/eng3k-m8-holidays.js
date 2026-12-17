(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m8-holidays', { lang:'ru-RU', v:3, scenes:[
    { say:"Орындар: island — арал, village — ауыл, mountains — тау, beach — жағажай, sea — теңіз.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Орындар",{s:8.5,d:.2})+w(80,38,"island · village · mountains · beach · sea",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Не істейміз: go hiking — жорыққа шығамыз, go fishing — балық аулаймыз, go swimming — жүземіз, go mountain climbing — тауға өрмелейміз.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Не істейміз",{s:8.5,d:.2})+w(80,38,"go hiking · go fishing · go swimming",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Орын туралы сұрақ: Where do you go on holidays? Жауап: I go to the mountains. I go to a village.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Қайда?",{s:8.5,d:.2})+w(80,38,"Where do you go on holidays?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Адамдар туралы сұрақ: Who do you go with? Жауап: With my family. With my friends.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Кіммен?",{s:8.5,d:.2})+w(80,38,"Who do you go with? · With my family.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Уақыт және істер туралы сұрақ: When do you go? In summer. What do you do? I go swimming.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Қашан және не істейміз?",{s:8.5,d:.2})+w(80,38,"When do you go? · What do you do?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
