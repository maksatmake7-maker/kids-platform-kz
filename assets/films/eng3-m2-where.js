(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m2-where', { lang:'ru-RU', v:3, scenes:[
    { say:"Чтобы спросить «где», говорим Where is it? Отвечаем: It's in the bag.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Где это?",{s:8.5,d:.2})+w(80,38,"Where is it? · It's in the bag.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"In значит «в, внутри». The pen is in the bag — ручка в сумке.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"In — в",{s:8.5,d:.2})+w(80,38,"in the bag · in the box",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"On значит «на». The book is on the desk — книга на парте.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"On — на",{s:8.5,d:.2})+w(80,38,"on the desk · on the sofa",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Under значит «под». The ball is under the chair — мяч под стулом.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Under — под",{s:8.5,d:.2})+w(80,38,"under the chair · under the bed",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Вместе: The pencil is in the pencil case. The pencil case is on the desk. The bag is under the desk.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Пример",{s:8.5,d:.2})+w(80,38,"in · on · under",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
