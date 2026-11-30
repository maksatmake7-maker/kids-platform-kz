(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4-u11', { lang:'ru-RU', v:3, scenes:[
    { say:"Back to school — назад в школу. Наша цель — школьные предметы, дни недели, даты и числа до 1000.",
      svg:h.svg(w(80,16,"Back to school — назад в школу",{s:8,c:Y,d:.1})+w(80,34,"Цель урока",{s:7,c:'#FFD21F',d:0.8})+w(80,48,"школьные предметы, дни",{s:6,c:'#fff',d:1.8})+w(80,62,"недели, даты и числа до 1000",{s:6,c:'#fff',d:2.8}),'board'), dur:10 },
    { say:"Школьные предметы. Art — рисование (ИЗО). English — английский язык. Geography — география.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Школьные предметы",{s:8.5,d:.2})+w(80,38,"Art — рисование (ИЗО)",{s:6.5,c:'#fff',d:0.8})+w(80,52,"English — английский язык",{s:6.5,c:'#fff',d:1.8})+w(80,66,"Geography — география",{s:6.5,c:'#fff',d:2.8}),'board'), dur:10 },
    { say:"Дни недели. Monday — понедельник. Tuesday — вторник. Wednesday — среда.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Дни недели",{s:8.5,d:.2})+w(80,38,"Monday — понедельник",{s:6.5,c:'#fff',d:0.8})+w(80,52,"Tuesday — вторник",{s:6.5,c:'#fff',d:1.8})+w(80,66,"Wednesday — среда",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Порядковые числа. first — первый. second — второй. third — третий.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Порядковые числа",{s:8.5,d:.2})+w(80,38,"first — первый",{s:6.5,c:'#fff',d:0.8})+w(80,52,"second — второй",{s:6.5,c:'#fff',d:1.8})+w(80,66,"third — третий",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Числа. fifteen — пятнадцать. forty — сорок. sixty — шестьдесят.",
      svg:h.svg('<rect width="160" height="22" fill="#8E5BD9"/>'+w(80,15,"Числа",{s:8.5,d:.2})+w(80,38,"fifteen — пятнадцать",{s:6.5,c:'#fff',d:0.8})+w(80,52,"forty — сорок",{s:6.5,c:'#fff',d:1.8})+w(80,66,"sixty — шестьдесят",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Теперь — практика!",
      svg:h.svg(w(80,16,"Итог",{s:8,c:Y,d:.1})+w(80,34,"Теперь — практика!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
