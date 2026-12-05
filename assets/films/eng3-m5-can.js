(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m5-can', { lang:'ru-RU', v:3, scenes:[
    { say:"Чтобы сказать «я умею», говорим I can. Например: I can dance. I can swim.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"I can",{s:8.5,d:.2})+w(80,38,"I can dance. · I can swim.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Чтобы сказать «я не умею», говорим I can't. Например: I can't fly. Can't — это cannot.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"I can't",{s:8.5,d:.2})+w(80,38,"I can't fly. · can't = cannot",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Слова: dance — танцевать, swim — плавать, fly — летать, talk — говорить, sing — петь.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Что умеем",{s:8.5,d:.2})+w(80,38,"dance · swim · fly · talk · sing",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Про животных: An elephant can swim. A bird can fly, but it can't swim. A dog can't talk.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Животные",{s:8.5,d:.2})+w(80,38,"A bird can fly. · A dog can't talk.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Can не меняется: He can swim. She can dance. They can sing. После can глагол без s: He can swim (не swims).",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Can для всех",{s:8.5,d:.2})+w(80,38,"he can swim · she can dance",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
