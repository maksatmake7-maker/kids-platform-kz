(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m5-toys', { lang:'ru-RU', v:3, scenes:[
    { say:"Ойыншықтар: ball — доп, doll — қуыршақ, car — машина. Түстер: pink — қызғылт, orange — қызғылт сары.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Ойыншықтар мен түстер",{s:8.5,d:.2})+w(80,38,"ball · doll · car · pink · orange",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Ойындар: football — футбол, basketball — баскетбол, volleyball — волейбол, tennis — теннис.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Ойындар",{s:8.5,d:.2})+w(80,38,"football · basketball · volleyball · tennis",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Ойындармен play деп айтамыз: I play football. We play volleyball. Артикль керек емес: a football емес, жай football.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"play + ойын",{s:8.5,d:.2})+w(80,38,"I play football. · We play volleyball.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"«Ойнамаймын» деп айту: I don't play basketball. Ол туралы: He doesn't play tennis.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Ойнамаймын",{s:8.5,d:.2})+w(80,38,"I don't play basketball. · He doesn't play tennis.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Сұрақ: Do you play tennis? Yes, I do. Немесе No, I don't. Ол туралы: Does he play football? Yes, he does.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Сұрақтар",{s:8.5,d:.2})+w(80,38,"Do you play tennis? · Yes, I do.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
