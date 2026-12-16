(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng3k-m2-class', { lang:'ru-RU', v:3, scenes:[
    { say:"Мұғалім айтады: Stand up! — тұр. Sit down! — отыр.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Тұру және отыру",{s:8.5,d:.2})+w(80,38,"Stand up! · Sit down!",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Open your book! — кітабыңды аш. Close your book! — кітабыңды жап. Your сөзі «сенің» дегенді білдіреді.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Кітап",{s:8.5,d:.2})+w(80,38,"Open your book! · Close your book!",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Тағы командалар: Come here! — мұнда кел. Look! — қара. Listen! — тыңда.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Қараймыз және тыңдаймыз",{s:8.5,d:.2})+w(80,38,"Come here! · Look! · Listen!",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Сыпайы өтінішті былай айтады: Pass me the book, please. Please — «өтінемін». Please сөзін соңына немесе басына қояды.",
      svg:h.svg('<rect width="160" height="22" fill="#8A4FD6"/>'+w(80,15,"Сыпайы өтінеміз",{s:8.5,d:.2})+w(80,38,"Pass me the book, please.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 },
    { say:"Бірге: Sit at your desk, please. Open your book, please. Write one to ten.",
      svg:h.svg('<rect width="160" height="22" fill="#E88A1F"/>'+w(80,15,"Сыныптағы сабақ",{s:8.5,d:.2})+w(80,38,"Sit at your desk, please.",{s:7.5,c:'#FFD21F',d:0.8}),'board'), dur:9 }
  ] });
})();
