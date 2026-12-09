(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('tru3r1-t4-check2', { lang:'ru-RU', v:3, scenes:[
    { say:"Вспомни, что такое проект и для чего он нужен.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Проект",{s:8.5,d:.2})+w(80,38,"замысел",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Вспомни виды и типы проектов.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Виды и типы",{s:8.5,d:.2})+w(80,38,"3 вида · 2 типа",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Вспомни этапы: тема, цель, задачи, информация.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Этапы",{s:8.5,d:.2})+w(80,38,"тема · цель · задачи",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Вспомни лэпбук и его элементы.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Лэпбук",{s:8.5,d:.2})+w(80,38,"папка",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Вспомни план презентации проекта.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Презентация",{s:8.5,d:.2})+w(80,38,"от приветствия к выводам",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
