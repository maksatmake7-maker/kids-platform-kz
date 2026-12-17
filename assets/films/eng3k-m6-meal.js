(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m6-meal', { lang:'ru-RU', v:3, scenes:[
    { say:"Сүйікті тағам: favourite — «сүйікті». My favourite meal is beshbarmak.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Сүйікті",{s:8.5,d:.2})+w(80,38,"My favourite meal is …",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Қазақ тағамдары: beshbarmak — бешбармақ, baursak — бауырсақ, kymyz — қымыз, kurt — құрт, irimshik — ірімшік.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Қазақстан тағамдары",{s:8.5,d:.2})+w(80,38,"beshbarmak · baursak · kymyz · kurt · irimshik",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Дәмді: yummy — дәмді (сөйлеу тілінде), delicious — өте дәмді. It's yummy! I love it!",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Дәмді",{s:8.5,d:.2})+w(80,38,"yummy · delicious · I love it!",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Тамақ ұсынамыз: Would you like some? Жауап береміз: That would be great, thanks. Немесе: No, thanks.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Тамақ ұсыну",{s:8.5,d:.2})+w(80,38,"Would you like some? · That would be great, thanks.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Дастархан басында: Bon appetit! — «Ас болсын!». What's your favourite meal?",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Дастархан басында",{s:8.5,d:.2})+w(80,38,"Bon appetit! · What's your favourite meal?",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
