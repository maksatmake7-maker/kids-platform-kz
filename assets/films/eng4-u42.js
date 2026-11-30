(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4-u42', { lang:'ru-RU', v:3, scenes:[
    { say:"What do you do? — чем ты занимаешься?. Наша цель — чем занимаются люди разных профессий, вопросительные слова, безопасность на улице.",
      svg:h.svg(w(80,16,"What do you do? — чем ты…",{s:8,c:Y,d:.1})+w(80,34,"Цель урока",{s:7,c:'#FFD21F',d:0.8})+w(80,46,"чем занимаются люди разных",{s:6,c:'#fff',d:1.8})+w(80,58,"профессий, вопросительные",{s:6,c:'#fff',d:2.8})+w(80,70,"слова, безопасность на улице",{s:6,c:'#fff',d:3.8}),'board'), dur:14 },
    { say:"Что делают. help sick people — помогать больным. make bread — печь хлеб. fight fires — тушить пожары.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Что делают",{s:8.5,d:.2})+w(80,38,"help sick people — помогать больным",{s:6.5,c:'#fff',d:0.8})+w(80,52,"make bread — печь хлеб",{s:6.5,c:'#fff',d:1.8})+w(80,66,"fight fires — тушить пожары",{s:6.5,c:'#fff',d:2.8}),'board'), dur:11 },
    { say:"Профессии. doctor — врач. baker — пекарь. firefighter — пожарный.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Профессии",{s:8.5,d:.2})+w(80,38,"doctor — врач",{s:6.5,c:'#fff',d:0.8})+w(80,52,"baker — пекарь",{s:6.5,c:'#fff',d:1.8})+w(80,66,"firefighter — пожарный",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Вопросы. Who — кто. What — что. Where — где.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Вопросы",{s:8.5,d:.2})+w(80,38,"Who — кто",{s:6.5,c:'#fff',d:0.8})+w(80,52,"What — что",{s:6.5,c:'#fff',d:1.8})+w(80,66,"Where — где",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Мой день. get up early — вставать рано. have breakfast — завтракать. work all day — работать весь день.",
      svg:h.svg('<rect width="160" height="22" fill="#8E5BD9"/>'+w(80,15,"Мой день",{s:8.5,d:.2})+w(80,38,"get up early — вставать рано",{s:6.5,c:'#fff',d:0.8})+w(80,52,"have breakfast — завтракать",{s:6.5,c:'#fff',d:1.8})+w(80,66,"work all day — работать весь день",{s:6.5,c:'#fff',d:2.8}),'board'), dur:11 },
    { say:"Теперь — практика!",
      svg:h.svg(w(80,16,"Итог",{s:8,c:Y,d:.1})+w(80,34,"Теперь — практика!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
