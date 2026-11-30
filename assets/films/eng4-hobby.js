(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4-hobby', { lang:'ru-RU', v:3, scenes:[
    { say:"Hobbies — увлечения. Наша цель — рассказываем об увлечениях: I like reading, I go swimming, I use a book to learn.",
      svg:h.svg(w(80,16,"Hobbies — увлечения",{s:8,c:Y,d:.1})+w(80,34,"Цель урока",{s:7,c:'#FFD21F',d:0.8})+w(80,46,"рассказываем об увлечениях:",{s:6,c:'#fff',d:1.8})+w(80,58,"I like reading, I go",{s:6,c:'#fff',d:2.8})+w(80,70,"swimming, I use a book to",{s:6,c:'#fff',d:3.8}),'board'), dur:12 },
    { say:"Занятия. reading — чтение. drawing — рисование. swimming — плавание.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Занятия",{s:8.5,d:.2})+w(80,38,"reading — чтение",{s:6.5,c:'#fff',d:0.8})+w(80,52,"drawing — рисование",{s:6.5,c:'#fff',d:1.8})+w(80,66,"swimming — плавание",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Спорт. football — футбол. tennis — теннис. chess — шахматы.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Спорт",{s:8.5,d:.2})+w(80,38,"football — футбол",{s:6.5,c:'#fff',d:0.8})+w(80,52,"tennis — теннис",{s:6.5,c:'#fff',d:1.8})+w(80,66,"chess — шахматы",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Нравится. like — нравится. love — обожаю. enjoy — получаю удовольствие.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Нравится",{s:8.5,d:.2})+w(80,38,"like — нравится",{s:6.5,c:'#fff',d:0.8})+w(80,52,"love — обожаю",{s:6.5,c:'#fff',d:1.8})+w(80,66,"enjoy — получаю удовольствие",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Теперь — практика!",
      svg:h.svg(w(80,16,"Итог",{s:8,c:Y,d:.1})+w(80,34,"Теперь — практика!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
