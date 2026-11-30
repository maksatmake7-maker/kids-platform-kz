(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4-u82', { lang:'ru-RU', v:3, scenes:[
    { say:"Famous people — известные личности. Наша цель — известные люди, вопросы Who / What / Where и was / were.",
      svg:h.svg(w(80,16,"Famous people — известные…",{s:8,c:Y,d:.1})+w(80,34,"Цель урока",{s:7,c:'#FFD21F',d:0.8})+w(80,48,"известные люди, вопросы Who",{s:6,c:'#fff',d:1.8})+w(80,62,"/ What / Where и was / were",{s:6,c:'#fff',d:2.8}),'board'), dur:11 },
    { say:"Профессии. singer — певец. astronaut — космонавт. inventor — изобретатель.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Профессии",{s:8.5,d:.2})+w(80,38,"singer — певец",{s:6.5,c:'#fff',d:0.8})+w(80,52,"astronaut — космонавт",{s:6.5,c:'#fff',d:1.8})+w(80,66,"inventor — изобретатель",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Творчество. poet — поэт. composer — композитор. dombyra — домбра.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Творчество",{s:8.5,d:.2})+w(80,38,"poet — поэт",{s:6.5,c:'#fff',d:0.8})+w(80,52,"composer — композитор",{s:6.5,c:'#fff',d:1.8})+w(80,66,"dombyra — домбра",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Вопросы. Who — кто. What — что. Where — где.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Вопросы",{s:8.5,d:.2})+w(80,38,"Who — кто",{s:6.5,c:'#fff',d:0.8})+w(80,52,"What — что",{s:6.5,c:'#fff',d:1.8})+w(80,66,"Where — где",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Местоимения. he — он. she — она. him — его (кого?).",
      svg:h.svg('<rect width="160" height="22" fill="#8E5BD9"/>'+w(80,15,"Местоимения",{s:8.5,d:.2})+w(80,38,"he — он",{s:6.5,c:'#fff',d:0.8})+w(80,52,"she — она",{s:6.5,c:'#fff',d:1.8})+w(80,66,"him — его (кого?)",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Теперь — практика!",
      svg:h.svg(w(80,16,"Итог",{s:8,c:Y,d:.1})+w(80,34,"Теперь — практика!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
