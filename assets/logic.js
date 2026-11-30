/* «Задачи на логику»: движок. Задачи лежат в assets/logic-data/g<класс>.js и добавляются так:
   Logic.add(4, [{id:'g4-seq-001', t:'Закономерности', lv:1, q:'Текст', a:'8', o:['6','7','8'], h:'Подсказка', e:'Разбор'}]);
   lv: 1 лёгкая, 2 средняя, 3 сложная. o — варианты ответа (если нет — ребёнок вводит ответ сам). a — верный ответ (строкой).
   Прогресс — только в этом браузере (ключ bilim_logic_v1); звёзды — через recordGameResult из progress.js. */
(function(){
  'use strict';
  var D = {}, KEY = 'bilim_logic_v1', SET = 10;
  var LV = {1:'Лёгкие',2:'Средние',3:'Сложные'}, LVC = {1:'#3FB088',2:'#FFC93C',3:'#E8584A'};
  var GRADES = [1,2,3,4,5,6,7,8,9,10,11], COL = ['#FF6B5B','#FFC93C','#3FB088','#5EC3E8','#C77DD9'];
  window.Logic = { add: function(g, arr){ D[g] = (D[g] || []).concat(arr); }, _d: D };
  var $ = function(s){ return document.querySelector(s); };
  function st(){ try { return JSON.parse(localStorage.getItem(KEY)) || {solved:{}}; } catch(e){ return {solved:{}}; } }
  function save(s){ try { localStorage.setItem(KEY, JSON.stringify(s)); } catch(e){} }
  function norm(x){ return String(x).trim().toLowerCase().replace(/ё/g,'е').replace(/[−–—]/g,'-').replace(/,/g,'.').replace(/\s+/g,' '); }
  function esc(x){ return String(x).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  var root;
  function plural(n){ var a=n%10,b=n%100; return b>10&&b<20?'задач':a===1?'задача':a>1&&a<5?'задачи':'задач'; }

  function home(){
    var s = st(); location.hash = '';
    var h = '<a class="back" href="../grade-picker.html">← Выбор класса</a><h2>🧩 Задачи на логику</h2><p class="lead">Выбери класс. Задачи идут от лёгких к сложным — думай, пробуй, подсказка всегда рядом.</p><div class="lg-grid">';
    GRADES.forEach(function(g, i){
      var arr = D[g] || [], done = arr.filter(function(t){ return s.solved[t.id]; }).length;
      h += '<button class="lg-tile' + (arr.length ? '' : ' soon') + '" style="--c:' + COL[i % 5] + '" data-g="' + g + '"><b>' + g + '</b><span>' + (arr.length ? 'класс · решено ' + done + ' из ' + arr.length : 'класс · скоро') + '</span></button>';
    });
    root.innerHTML = h + '</div>';
    root.querySelectorAll('.lg-tile:not(.soon)').forEach(function(b){ b.onclick = function(){ grade(+b.getAttribute('data-g')); }; });
  }

  function grade(g){
    var s = st(), arr = D[g] || []; location.hash = 'g' + g;
    var h = '<button class="back" id="lg-back">← Все классы</button><h2>Логика · ' + g + ' класс</h2><p class="lead">Выбери уровень. В каждом заходе — по ' + SET + ' задач.</p><div class="lg-lv">';
    [1,2,3].forEach(function(lv){
      var l = arr.filter(function(t){ return t.lv === lv; }), done = l.filter(function(t){ return s.solved[t.id]; }).length;
      h += '<div class="lg-card" style="border-top:6px solid ' + LVC[lv] + '"><b style="font-size:1.2rem">' + LV[lv] + '</b><div class="lg-meta"><span>решено ' + done + ' из ' + l.length + '</span></div><div class="lg-bar"><i style="width:' + (l.length ? Math.round(100 * done / l.length) : 0) + '%"></i></div>' +
        (l.length ? (done < l.length ? '<button class="lg-btn" data-lv="' + lv + '">' + (done ? 'Продолжить' : 'Начать') + '</button>' : '<b style="color:#3FB088">🏆 Всё решено!</b> <button class="lg-btn alt" data-lv="' + lv + '" data-again="1">Ещё раз</button>') : '<span style="color:#5C7690;font-weight:700">Скоро</span>') + '</div>';
    });
    root.innerHTML = h + '</div>';
    $('#lg-back').onclick = home;
    root.querySelectorAll('[data-lv]').forEach(function(b){ b.onclick = function(){ play(g, +b.getAttribute('data-lv'), !!b.getAttribute('data-again')); }; });
  }

  function play(g, lv, again){
    var s = st(), all = (D[g] || []).filter(function(t){ return t.lv === lv; });
    var pool = again ? all : all.filter(function(t){ return !s.solved[t.id]; });
    var set = pool.slice(0, SET), i = 0, ok = 0, tries = 0, hinted = false;
    function show(){
      if (i >= set.length) return end();
      var t = set[i]; tries = 0; hinted = false;
      var h = '<button class="back" id="lg-x">← К уровням</button><div class="lg-card"><div class="lg-meta"><span>' + esc(t.t || 'Задача') + '</span><span>' + (i + 1) + ' из ' + set.length + '</span></div><div class="lg-bar"><i style="width:' + Math.round(100 * i / set.length) + '%"></i></div><div class="lg-q">' + esc(t.q) + '</div>';
      if (t.o) { h += '<div class="lg-opts">' + t.o.map(function(o, k){ return '<button class="lg-opt" data-k="' + k + '">' + esc(o) + '</button>'; }).join('') + '</div>'; }
      else { h += '<div style="margin-bottom:12px"><input class="lg-in" id="lg-in" autocomplete="off" inputmode="text" placeholder="Твой ответ"></div>'; }
      h += '<div class="lg-row"><button class="lg-btn" id="lg-ck">Проверить</button>' + (t.h ? '<button class="lg-btn alt" id="lg-h">💡 Подсказка</button>' : '') + '</div><div class="lg-fb" id="lg-fb"></div></div>';
      root.innerHTML = h;
      var sel = -1, fb = $('#lg-fb'); $('#lg-x').onclick = function(){ grade(g); };
      root.querySelectorAll('.lg-opt').forEach(function(b){ b.onclick = function(){ if (b.disabled) return; root.querySelectorAll('.lg-opt').forEach(function(x){ x.classList.remove('sel'); }); b.classList.add('sel'); sel = +b.getAttribute('data-k'); }; });
      if (t.h) $('#lg-h').onclick = function(){ hinted = true; fb.className = 'lg-fb hint'; fb.textContent = '💡 ' + t.h; };
      var inp = $('#lg-in'); if (inp) { inp.focus(); inp.onkeydown = function(e){ if (e.key === 'Enter') $('#lg-ck').click(); }; }
      $('#lg-ck').onclick = function(){
        var val = t.o ? (sel < 0 ? '' : t.o[sel]) : (inp.value || '');
        if (!String(val).trim()) { fb.className = 'lg-fb hint'; fb.textContent = t.o ? 'Выбери ответ.' : 'Впиши ответ.'; return; }
        var right = norm(val) === norm(t.a);
        if (right) {
          if (tries === 0 && !hinted) ok++;
          var s2 = st(); s2.solved[t.id] = 1; save(s2);
          fb.className = 'lg-fb ok'; fb.innerHTML = '✅ Верно! ' + (t.e ? esc(t.e) : '');
          root.querySelectorAll('.lg-opt').forEach(function(b){ b.disabled = true; if (b.classList.contains('sel')) b.classList.add('ok'); });
          $('#lg-ck').textContent = i + 1 < set.length ? 'Дальше →' : 'Готово'; $('#lg-ck').onclick = function(){ i++; show(); };
        } else {
          tries++;
          root.querySelectorAll('.lg-opt.sel').forEach(function(b){ b.classList.add('bad'); });
          if (tries >= 2) { fb.className = 'lg-fb bad'; fb.innerHTML = 'Правильный ответ: <b>' + esc(t.a) + '</b>. ' + (t.e ? esc(t.e) : ''); $('#lg-ck').textContent = i + 1 < set.length ? 'Дальше →' : 'Готово'; $('#lg-ck').onclick = function(){ i++; show(); }; }
          else { fb.className = 'lg-fb bad'; fb.textContent = 'Пока не то. Подумай ещё' + (t.h ? ' или возьми подсказку.' : '.'); }
        }
      };
    }
    function end(){
      try { if (typeof recordGameResult === 'function') recordGameResult('logic-g' + g + '-l' + lv, ok, set.length); } catch(e){}
      root.innerHTML = '<div class="lg-card" style="text-align:center"><h2 style="color:var(--ink);text-shadow:none">' + (ok === set.length ? '🌟 Отлично!' : '👍 Хорошо!') + '</h2><p style="font-size:1.2rem;font-weight:700">С первой попытки без подсказки: ' + ok + ' из ' + set.length + '</p><div class="lg-row" style="justify-content:center"><button class="lg-btn" id="lg-n">Дальше</button><button class="lg-btn alt" id="lg-l">К уровням</button></div></div>';
      $('#lg-l').onclick = function(){ grade(g); }; $('#lg-n').onclick = function(){ grade(g); };
    }
    if (!set.length) return grade(g);
    show();
  }

  document.addEventListener('DOMContentLoaded', function(){
    root = $('#lg-root'); if (!root) return;
    var m = /^#g(\d+)$/.exec(location.hash);
    if (m && D[+m[1]] && D[+m[1]].length) grade(+m[1]); else home();
  });
})();
