(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m7-isthere', { lang:'ru-RU', v:3, scenes:[
    { say:"Вопрос про один предмет: Is there a park? Ответ: Yes, there is. Или: No, there isn't.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Is there?",{s:8.5,d:.2})+w(80,38,"Is there a park? · Yes, there is.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Вопрос про многие предметы: Are there any dogs? Ответ: Yes, there are. Или: No, there aren't.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Are there?",{s:8.5,d:.2})+w(80,38,"Are there any dogs? · Yes, there are.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Чтобы узнать количество, спроси How many? How many ducks are there? There are five ducks.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"How many?",{s:8.5,d:.2})+w(80,38,"How many ducks are there?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Особое множественное число: shelf — shelves, box — boxes. После some и any пишем множественное: some shelves, any boxes.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Много",{s:8.5,d:.2})+w(80,38,"shelf → shelves · box → boxes",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Вместе: Is there a computer in your room? No, there isn't. Are there any shelves? Yes, there are some.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Мини-диалог",{s:8.5,d:.2})+w(80,38,"Is there a computer? · Are there any shelves?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
