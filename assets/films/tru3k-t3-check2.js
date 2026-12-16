(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('tru3k-t3-check2', { lang:'ru-RU', v:3, scenes:[
    { say:"Мүсін мен мүсіншіні еске түсір.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Мүсін",{s:8.5,d:.2})+w(80,38,"көлем",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Мүсін түрлері мен материалдарын еске түсір.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Түрлері",{s:8.5,d:.2})+w(80,38,"үш түрі",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Қазақстандық ғарышкерлерді еске түсір.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Ғарышкерлер",{s:8.5,d:.2})+w(80,38,"үш есім",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Портрет пен портретшіні еске түсір.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Портрет",{s:8.5,d:.2})+w(80,38,"адам",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Рельеф пен пластилинографияны еске түсір.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Рельеф",{s:8.5,d:.2})+w(80,38,"дөңес",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
