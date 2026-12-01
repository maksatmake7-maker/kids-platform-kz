(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('math1-mrev1', { lang:'ru-RU', v:3, scenes:[
    { say:"Считаем по порядку: 1, 2, 3 … и обратно: 5, 4, 3, 2, 1.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Счёт",{s:8.5,d:.2})+w(80,38,"прямой и обратный",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Числа от 11 до 20 состоят из десятка и единиц. 15 — это 10 и 5.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Десяток",{s:8.5,d:.2})+w(80,38,"15 = 10 + 5",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Число 0 — это «ничего». Числа сравниваем: 12 больше, чем 9.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Ноль и сравнение",{s:8.5,d:.2})+w(80,38,"0 — ничего",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Теперь практика!",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Итог",{s:8.5,d:.2})+w(80,38,"считай и сравнивай",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
