(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3-m6-meal', { lang:'ru-RU', v:3, scenes:[
    { say:"Любимое блюдо: favourite — «любимый». My favourite meal is beshbarmak.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Любимое",{s:8.5,d:.2})+w(80,38,"My favourite meal is …",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Казахские блюда: beshbarmak — бешбармак, baursak — баурсак, kymyz — кымыз, kurt — курт, irimshik — иримшик.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Блюда Казахстана",{s:8.5,d:.2})+w(80,38,"beshbarmak · baursak · kymyz · kurt · irimshik",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Вкусно: yummy — вкусный (разговорное), delicious — очень вкусный. It's yummy! I love it!",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Вкусно",{s:8.5,d:.2})+w(80,38,"yummy · delicious · I love it!",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Угощаем: Would you like some? Отвечаем: That would be great, thanks. Или: No, thanks.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Угощение",{s:8.5,d:.2})+w(80,38,"Would you like some? · That would be great, thanks.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"За столом: Bon appetit! — «Приятного аппетита!». What's your favourite meal?",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"За столом",{s:8.5,d:.2})+w(80,38,"Bon appetit! · What's your favourite meal?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
