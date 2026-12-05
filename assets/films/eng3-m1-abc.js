(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m1-abc', { lang:'ru-RU', v:3, scenes:[
    { say:"В английском алфавите двадцать шесть букв. Первая буква A, последняя Z.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"26 букв",{s:8.5,d:.2})+w(80,38,"A B C D E F G H I J K L M",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Вот названия букв: A эй, B би, C си, D ди, E и, F эф, G джи, H эйч, I ай, J джей, K кей, L эл, M эм.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Названия букв (1)",{s:8.5,d:.2})+w(80,38,"A эй · B би · C си · D ди · E и · F эф · G джи",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Продолжаем: N эн, O оу, P пи, Q кью, R ар, S эс, T ти.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Названия букв (2)",{s:8.5,d:.2})+w(80,38,"N эн · O оу · P пи · Q кью · R ар · S эс · T ти",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"И последние: U ю, V ви, W дабл-ю, X экс, Y уай, Z зед.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Названия букв (3)",{s:8.5,d:.2})+w(80,38,"U ю · V ви · W дабл-ю · X экс · Y уай · Z зед",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Гласные буквы: A, E, I, O, U. Все остальные буквы — согласные.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Гласные буквы",{s:8.5,d:.2})+w(80,38,"A · E · I · O · U",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
