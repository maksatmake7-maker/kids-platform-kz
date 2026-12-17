(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m8-shop', { lang:'ru-RU', v:3, scenes:[
    { say:"Тауарлар: postcard — ашықхат, mug — саптыаяқ, map — карта, sunglasses — күн көзілдірігі, hat — қалпақ.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Тауарлар",{s:8.5,d:.2})+w(80,38,"postcard · mug · map · sunglasses · hat",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Ақша: pound — фунт (£), dollar — доллар ($), tenge — теңге (₸). Қазақстанда теңгемен төлейміз.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Ақша",{s:8.5,d:.2})+w(80,38,"pound £ · dollar $ · tenge ₸",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Бір заттың бағасы: How much is the mug? It's five pounds. Is — бір зат үшін.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Бір зат",{s:8.5,d:.2})+w(80,38,"How much is the mug? · It's £5.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Бірнеше заттың бағасы: How much are the postcards? They're two pounds. Are — бірнеше зат үшін.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Бірнеше зат",{s:8.5,d:.2})+w(80,38,"How much are the postcards? · They're £2.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Дүкенде: Hello. How much is the hat? It's twenty pounds. OK, the hat, please.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Дүкенде",{s:8.5,d:.2})+w(80,38,"How much is the hat?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
