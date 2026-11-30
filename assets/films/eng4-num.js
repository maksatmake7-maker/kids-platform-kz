(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4-num', { lang:'ru-RU', v:3, scenes:[
    { say:"Numbers — числа до 1000. Наша цель — считаем до тысячи и называем порядок: first, second, third.",
      svg:h.svg(w(80,16,"Numbers — числа до 1000",{s:8,c:Y,d:.1})+w(80,34,"Цель урока",{s:7,c:'#FFD21F',d:0.8})+w(80,46,"считаем до тысячи и называем",{s:6,c:'#fff',d:1.8})+w(80,58,"порядок: first, second,",{s:6,c:'#fff',d:2.8})+w(80,70,"third",{s:6,c:'#fff',d:3.8}),'board'), dur:10 },
    { say:"Числа 1–20. one — один. five — пять. eight — восемь.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Числа 1–20",{s:8.5,d:.2})+w(80,38,"one — один",{s:6.5,c:'#fff',d:0.8})+w(80,52,"five — пять",{s:6.5,c:'#fff',d:1.8})+w(80,66,"eight — восемь",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Десятки и сотни. twenty — двадцать. thirty — тридцать. fifty — пятьдесят.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Десятки и сотни",{s:8.5,d:.2})+w(80,38,"twenty — двадцать",{s:6.5,c:'#fff',d:0.8})+w(80,52,"thirty — тридцать",{s:6.5,c:'#fff',d:1.8})+w(80,66,"fifty — пятьдесят",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Порядковые числа. first — первый. second — второй. third — третий.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Порядковые числа",{s:8.5,d:.2})+w(80,38,"first — первый",{s:6.5,c:'#fff',d:0.8})+w(80,52,"second — второй",{s:6.5,c:'#fff',d:1.8})+w(80,66,"third — третий",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Теперь — практика!",
      svg:h.svg(w(80,16,"Итог",{s:8,c:Y,d:.1})+w(80,34,"Теперь — практика!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
