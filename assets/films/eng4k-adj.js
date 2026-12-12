(function(){
  var h = MF.h, Y='#FFD21F';
  function w(x,y,t,o){ o=o||{}; o.c=o.c||'#fff'; return h.text(x,y,t,o); }
  MF.register('eng4k-adj', { lang:'ru-RU', v:3, scenes:[
    { say:"Describing — ол қандай?. Біздің мақсатымыз — адамдарды, заттарды және жануарларды сипаттаймыз: tall, kind, my, his, her.",
      svg:h.svg(w(80,16,"Describing — ол қандай?",{s:8,c:Y,d:.1})+w(80,34,"Сабақтың мақсаты",{s:7,c:'#FFD21F',d:0.8})+w(80,46,"адамдарды, заттарды және",{s:6,c:'#fff',d:1.8})+w(80,58,"жануарларды сипаттаймыз: tall, kind, my,",{s:6,c:'#fff',d:2.8})+w(80,70,"his, her",{s:6,c:'#fff',d:3.8}),'board'), dur:11 },
    { say:"Сыртқы келбеті. tall — ұзын бойлы. short — аласа бойлы. fat — толық.",
      svg:h.svg('<rect width="160" height="22" fill="#3B6CF6"/>'+w(80,15,"Сыртқы келбеті",{s:8.5,d:.2})+w(80,38,"tall — ұзын бойлы",{s:6.5,c:'#fff',d:0.8})+w(80,52,"short — аласа бойлы",{s:6.5,c:'#fff',d:1.8})+w(80,66,"fat — толық",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Мінезі қандай. kind — мейірімді. funny — күлкілі. clever — ақылды.",
      svg:h.svg('<rect width="160" height="22" fill="#E8554E"/>'+w(80,15,"Мінезі қандай",{s:8.5,d:.2})+w(80,38,"kind — мейірімді",{s:6.5,c:'#fff',d:0.8})+w(80,52,"funny — күлкілі",{s:6.5,c:'#fff',d:1.8})+w(80,66,"clever — ақылды",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Зат қандай. big — үлкен. small — кішкентай. new — жаңа.",
      svg:h.svg('<rect width="160" height="22" fill="#1F9D63"/>'+w(80,15,"Зат қандай",{s:8.5,d:.2})+w(80,38,"big — үлкен",{s:6.5,c:'#fff',d:0.8})+w(80,52,"small — кішкентай",{s:6.5,c:'#fff',d:1.8})+w(80,66,"new — жаңа",{s:6.5,c:'#fff',d:2.8}),'board'), dur:8 },
    { say:"Енді — жаттығу!",
      svg:h.svg(w(80,16,"Қорытынды",{s:8,c:Y,d:.1})+w(80,34,"Енді — жаттығу!",{s:8,c:'#FFD21F',d:0.8}),'board'), dur:5 }
  ] });
})();
