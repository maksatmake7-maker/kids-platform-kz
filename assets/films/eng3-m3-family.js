(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m3-family', { lang:'ru-RU', v:3, scenes:[
    { say:"Вот семья: mum — мама, dad — папа. Ещё говорят mother и father.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Мама и папа",{s:8.5,d:.2})+w(80,38,"mum (mother) · dad (father)",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Brother — брат. Sister — сестра. Me — я сам или сама.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Брат и сестра",{s:8.5,d:.2})+w(80,38,"brother · sister · me",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Grandma — бабушка. Grandpa — дедушка. Вместе: grandparents.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Бабушка и дедушка",{s:8.5,d:.2})+w(80,38,"grandma · grandpa",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Чтобы спросить «Кто это?», скажи Who's that? Отвечаем: It's my mum.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Кто это?",{s:8.5,d:.2})+w(80,38,"Who's that? · It's my mum.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Покажи свою семью: This is my family. This is my mum. This is my dad. This is my brother.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Моя семья",{s:8.5,d:.2})+w(80,38,"This is my family.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
