(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m8-shop', { lang:'ru-RU', v:3, scenes:[
    { say:"Товары: postcard — открытка, mug — кружка, map — карта, sunglasses — солнечные очки, hat — шляпа.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Товары",{s:8.5,d:.2})+w(80,38,"postcard · mug · map · sunglasses · hat",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Деньги: pound — фунт (£), dollar — доллар ($), tenge — тенге (₸). В Казахстане платим тенге.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Деньги",{s:8.5,d:.2})+w(80,38,"pound £ · dollar $ · tenge ₸",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Цена одной вещи: How much is the mug? It's five pounds. Is — для одной вещи.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Одна вещь",{s:8.5,d:.2})+w(80,38,"How much is the mug? · It's £5.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Цена нескольких вещей: How much are the postcards? They're two pounds. Are — для нескольких вещей.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Несколько вещей",{s:8.5,d:.2})+w(80,38,"How much are the postcards? · They're £2.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"В магазине: Hello. How much is the hat? It's twenty pounds. OK, the hat, please.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"В магазине",{s:8.5,d:.2})+w(80,38,"How much is the hat?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
