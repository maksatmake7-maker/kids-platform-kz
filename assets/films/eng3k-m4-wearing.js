(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m4-wearing', { lang:'ru-RU', v:3, scenes:[
    { say:"Дәл қазір не киіп тұрғаныңды сұрау үшін What are you wearing? дейміз.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Не киіп тұр?",{s:8.5,d:.2})+w(80,38,"What are you wearing?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Жауап береміз: I'm wearing a red hat and a blue scarf. I'm wearing = I am wearing.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Мен не киіп тұрмын",{s:8.5,d:.2})+w(80,38,"I'm wearing a red hat.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Басқа адам туралы: Is he wearing a hat? Yes, he is. Is she wearing a yellow T-shirt? No, she isn't.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Ұл бала және қыз бала туралы",{s:8.5,d:.2})+w(80,38,"Is he wearing a hat? · Yes, he is.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Жалпы (қазір емес) айтсақ, wear қолданамыз: I don't wear trousers in summer. He doesn't wear a T-shirt in winter.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Кимеймін",{s:8.5,d:.2})+w(80,38,"I don't wear · he doesn't wear",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Есіңде сақта: doesn't-тен кейін етістік s-сіз: He doesn't wear shorts. Ол киеді: He wears shorts.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"doesn't-тен кейін s жоқ",{s:8.5,d:.2})+w(80,38,"He wears · he doesn't wear",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
