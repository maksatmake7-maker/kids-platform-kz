(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m1-abc', { lang:'ru-RU', v:3, scenes:[
    { say:"Ағылшын әліпбиінде жиырма алты әріп бар. Бірінші әріп — A, соңғысы — Z.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"26 әріп",{s:8.5,d:.2})+w(80,38,"A B C D E F G H I J K L M",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Міне, әріптердің атаулары: A эй, B би, C си, D ди, E и, F эф, G джи, H эйч, I ай, J джей, K кей, L эл, M эм.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Әріптердің атаулары (1)",{s:8.5,d:.2})+w(80,38,"A эй · B би · C си · D ди · E и · F эф · G джи",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Жалғастырамыз: N эн, O оу, P пи, Q кью, R ар, S эс, T ти.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Әріптердің атаулары (2)",{s:8.5,d:.2})+w(80,38,"N эн · O оу · P пи · Q кью · R ар · S эс · T ти",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Соңғылары: U ю, V ви, W дабл-ю, X экс, Y уай, Z зед.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Әріптердің атаулары (3)",{s:8.5,d:.2})+w(80,38,"U ю · V ви · W дабл-ю · X экс · Y уай · Z зед",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Дауысты әріптер: A, E, I, O, U. Қалған барлық әріптер — дауыссыз.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Дауысты әріптер",{s:8.5,d:.2})+w(80,38,"A · E · I · O · U",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
