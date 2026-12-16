(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m4-does', { lang:'ru-RU', v:3, scenes:[
    { say:"Өзің, біз немесе олар туралы сұрақты Do-дан бастаймыз: Do you play in the park? Do they swim in summer?",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Do-мен сұрақ",{s:8.5,d:.2})+w(80,38,"Do you play in the park? · Do they swim?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Do-мен қысқа жауап: Yes, I do. Немесе: No, I don't. Yes, we do. No, they don't.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Do-мен жауаптар",{s:8.5,d:.2})+w(80,38,"Yes, I do. · No, I don't.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Ол (ұл бала), ол (қыз бала) немесе мысық туралы сұрақты Does-тан бастаймыз: Does he swim in summer? Does she play in the park?",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Does-пен сұрақ",{s:8.5,d:.2})+w(80,38,"Does he swim? · Does she play?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Does-пен қысқа жауап: Yes, he does. Немесе: No, he doesn't. Yes, she does. No, it doesn't.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Does-пен жауаптар",{s:8.5,d:.2})+w(80,38,"Yes, he does. · No, he doesn't.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"does-тан кейін етістік s-сіз қалады: He swims in summer, бірақ Does he swim? s жалғауын бір-ақ рет қоямыз: does сөзінде.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Артық s жоқ",{s:8.5,d:.2})+w(80,38,"He swims. → Does he swim?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
