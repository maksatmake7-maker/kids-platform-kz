(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m8-open', { lang:'ru-RU', v:3, scenes:[
    { say:"Хабарландыруда: Opens at 9 a.m. Closes at 5 p.m. Бұл: таңғы 9-да ашылады, кешкі 5-те жабылады дегенді білдіреді.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Жұмыс уақыты",{s:8.5,d:.2})+w(80,38,"Opens at 9 a.m. · Closes at 5 p.m.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"a.m. — түске дейінгі уақыт, p.m. — түстен кейінгі уақыт. 10 a.m. — таңғы он, 6 p.m. — кешкі алты.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"a.m. және p.m.",{s:8.5,d:.2})+w(80,38,"10 a.m. · 6 p.m.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Қалай бару керек: How to get here: by bus, by train. You can go there by bus.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Қалай бару керек",{s:8.5,d:.2})+w(80,38,"by bus · by train",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"very сөзі «өте» дегенді білдіреді: It's very nice here! It's very hot! Ол өзінен кейінгі сөзді күшейтеді.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Very",{s:8.5,d:.2})+w(80,38,"It's very nice here!",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Досыңа ашықхат: Dear Andy, I'm in Devon. We swim and play on the beach. It's very nice here! Tim",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Ашықхат",{s:8.5,d:.2})+w(80,38,"Dear Andy, I'm in Devon…",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
