(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m6-food', { lang:'ru-RU', v:3, scenes:[
    { say:"Тағам: chicken — тауық еті, egg — жұмыртқа, salad — салат, fish — балық.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Тағам (1)",{s:8.5,d:.2})+w(80,38,"chicken · egg · salad · fish",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Тағы тағам: rice — күріш, meat — ет, soup — сорпа.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Тағам (2)",{s:8.5,d:.2})+w(80,38,"rice · meat · soup",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Етістік eat — «жеу». I eat rice. We eat soup. She eats fish. he, she-мен s қосамыз: eats. (Қазақша сорпаны «ішеді», ал ағылшынша eat дейді.)",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"eat",{s:8.5,d:.2})+w(80,38,"I eat rice. · She eats fish.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Қаншалықты жиі? every day — күн сайын. on Sundays — жексенбі сайын. I eat fish on Saturdays.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Қаншалықты жиі",{s:8.5,d:.2})+w(80,38,"every day · on Sundays",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Сұрақ: Do you eat eggs every day? Yes, I do. No, I don't. Басқалар туралы: Do they eat salad? Yes, they do.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Сұрақ",{s:8.5,d:.2})+w(80,38,"Do you eat eggs every day?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
