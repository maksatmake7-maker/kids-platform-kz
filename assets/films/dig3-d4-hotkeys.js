(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('dig3-d4-hotkeys', { lang:'ru-RU', v:3, scenes:[
    { say:"«Горячие» клавиши — это комбинация клавиш, которая сразу выполняет команду. Так работать быстрее, чем искать кнопку в меню.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Что такое «горячие» клавиши",{s:8.5,d:.2})+w(80,38,"CTRL + буква",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"CTRL+N создаёт новую презентацию. CTRL+C копирует выделенное, CTRL+V вставляет скопированное.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Создать, копировать, вставить",{s:8.5,d:.2})+w(80,38,"CTRL+N · CTRL+C · CTRL+V",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"CTRL+P отправляет презентацию на печать. CTRL+B делает выделенный текст полужирным.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Печать и полужирный",{s:8.5,d:.2})+w(80,38,"CTRL+P · CTRL+B",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"F5 запускает показ с самого начала. SHIFT+F5 запускает показ с того слайда, на котором ты сейчас.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Показ слайдов",{s:8.5,d:.2})+w(80,38,"F5 · SHIFT+F5",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Те же комбинации CTRL+C и CTRL+V работают в Word и других программах. Запомни их.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Работают везде",{s:8.5,d:.2})+w(80,38,"CTRL+C · CTRL+V",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
