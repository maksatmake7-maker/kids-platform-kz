(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m7-rooms', { lang:'ru-RU', v:3, scenes:[
    { say:"Бөлмелер: bedroom — жатын бөлме, bathroom — ванна бөлмесі, kitchen — ас үй, living room — қонақ бөлме.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Бөлмелер (1)",{s:8.5,d:.2})+w(80,38,"bedroom · bathroom · kitchen · living room",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Тағы: dining room — асхана, hall — кіреберіс, stairs — баспалдақ, garden — бақ.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Бөлмелер (2)",{s:8.5,d:.2})+w(80,38,"dining room · hall · stairs · garden",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Біз қайда тұрамыз? house — үй, flat — пәтер. We live in a flat. I live in a house.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Үй және пәтер",{s:8.5,d:.2})+w(80,38,"house · flat",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Мұнда және анда: here — мұнда, қасыңда. There — анда, алыс. It's here! It's there!",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Here және there",{s:8.5,d:.2})+w(80,38,"here · there",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Сұраймыз: Where's the cat? Жауап береміз: It's in the kitchen. Where's Mum? She's in the living room.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Қайда?",{s:8.5,d:.2})+w(80,38,"Where's the cat? · It's in the kitchen.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
