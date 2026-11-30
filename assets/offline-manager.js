/* ===== Білім Аралы — общий экран «Без интернета» (offline-manager.html) =====
   Показывает все пакеты из offline/index.json, даёт сохранить или удалить каждый (или все сразу).
   Ключи памяти те же, что у панели на странице предмета (assets/offline.js): кэш «pack-<id>», озвучка в «pack-media»,
   localStorage bilim_offline_<id> / bilim_offline_done_<id> — поэтому состояние везде совпадает. */
(function(){
  'use strict';
  var ROOT = document.currentScript.src.replace(/assets\/offline-manager\.js.*$/, '');
  var $ = function(id){ return document.getElementById(id); };
  var lang = (document.documentElement.getAttribute('lang') || 'ru');
  var packs = [], man = {}, busy = false, stop = false;
  function lsGet(k, d){ try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch(e){ return d; } }
  function lsSet(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
  function mb(b){ return (b / 1048576 < 10 ? (b / 1048576).toFixed(1) : Math.round(b / 1048576)).toString().replace('.', ',') + ' МБ'; }
  function esc(s){ return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function mediaBase(){ return (window.BilimMedia && window.BilimMedia.base) || ''; }
  function mediaUrl(path){ var b = mediaBase(); return (b ? b + '/' : ROOT + 'assets/') + path.replace(/^assets\//, ''); }
  function mediaKey(path){ return location.origin + '/__media/' + path.replace(/^assets\//, ''); }
  function pageKey(path){ return new Request(new URL(ROOT + path, location.href).href); }
  function tell(msg){ try { var c = navigator.serviceWorker && navigator.serviceWorker.controller; if (c) c.postMessage(msg); } catch(e){} }

  async function status(id){
    var m = man[id], cp = await caches.open('pack-' + id), cm = await caches.open('pack-media'), have = 0, all = 0;
    for (var i = 0; i < m.quarters.length; i++){
      var q = m.quarters[i];
      all += q.files.length + q.audio.length;
      for (var a = 0; a < q.files.length; a++) if (await cp.match(pageKey(q.files[a].u))) have++;
      for (var b = 0; b < q.audio.length; b++) if (await cm.match(mediaKey(q.audio[b].u))) have++;
    }
    return { have: have, all: all };
  }
  function size(m){ var t = 0; m.quarters.forEach(function(q){ t += q.bytes; }); return t; }

  async function render(){
    var h = '', saved = 0, savedN = 0, total = 0;
    for (var i = 0; i < packs.length; i++){
      var id = packs[i].id, m = man[id]; if (!m) continue;
      var st = await status(id), full = st.all && st.have === st.all, part = !full && st.have > 0;
      var sz = size(m); total += sz; if (full){ saved += sz; savedN++; }
      var lessons = 0, unit = 'ур.'; m.quarters.forEach(function(q){ lessons += q.lessons; unit = q.unit || unit; });
      h += '<div class="pk"><div class="pk-t"><b>' + esc(m.title) + '</b><span>' + lessons + ' ' + unit + ' · ' + mb(sz) + '</span></div>' +
        '<div class="pk-s" id="st-' + id + '">' + (full ? '✅ сохранено' : part ? '◐ сохранено частично' : 'не сохранено') + '</div>' +
        '<button class="' + (full ? 'bad' : 'go') + '" data-id="' + id + '" data-act="' + (full ? 'del' : 'add') + '"' + (busy ? ' disabled' : '') + '>' + (full ? 'Удалить' : part ? 'Докачать' : 'Сохранить') + '</button></div>';
    }
    $('list').innerHTML = h;
    $('sum').textContent = savedN ? 'Сохранено на этом устройстве: ' + savedN + ' из ' + packs.length + ' пакетов, около ' + mb(saved) + '.' : 'Пока ничего не сохранено.';
    $('all-add').textContent = 'Сохранить всё (' + mb(total) + ')';
    $('all-add').disabled = busy; $('all-del').disabled = busy;
    Array.prototype.forEach.call(document.querySelectorAll('#list button'), function(b){
      b.onclick = function(){ var id = b.getAttribute('data-id'); (b.getAttribute('data-act') === 'del' ? wipe([id]) : download([id])); };
    });
    try {
      if (navigator.storage && navigator.storage.estimate){
        var e = await navigator.storage.estimate();
        if (e.quota) $('quota').textContent = 'Память браузера: занято ' + mb(e.usage || 0) + ' из ' + mb(e.quota) + '.';
      }
    } catch(x){}
  }

  async function download(ids){
    if (busy) return;
    if (!navigator.onLine){ $('msg').textContent = 'Нет интернета — сохранить сейчас нельзя.'; return; }
    busy = true; stop = false; $('msg').textContent = ''; $('stop').hidden = false;
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch(e){}
    tell('pack-on');
    var failed = 0;
    for (var k = 0; k < ids.length && !stop; k++){
      var id = ids[k], m = man[id], cp = await caches.open('pack-' + id), cm = await caches.open('pack-media'), done = lsGet('bilim_offline_done_' + id, {}), todo = [];
      for (var i = 0; i < m.quarters.length; i++){
        var q = m.quarters[i], stale = done['q' + q.q] && done['q' + q.q] !== q.version;
        q.files.forEach(function(f){ todo.push({ q: q, k: 'p', x: f, stale: stale }); });
        q.audio.forEach(function(a){ todo.push({ q: q, k: 'a', x: a, stale: stale }); });
      }
      var need = [];
      for (var t = 0; t < todo.length; t++){
        var it = todo[t];
        if (it.stale || !(await (it.k === 'p' ? cp : cm).match(it.k === 'p' ? pageKey(it.x.u) : mediaKey(it.x.u)))) need.push(it);
      }
      lsSet('bilim_offline_' + id, true);
      var n = 0, pos = 0, bad = 0, el = $('st-' + id);
      async function worker(){
        while (pos < need.length && !stop){
          var j = need[pos++];
          try {
            if (j.k === 'p'){
              var r = await fetch(new Request(new URL(ROOT + j.x.u, location.href).href, { cache: 'reload' }));
              if (!r.ok) throw 0; await cp.put(pageKey(j.x.u), r);
            } else {
              var r2 = await fetch(mediaUrl(j.x.u), { mode: 'cors' });
              if (!r2.ok) throw 0; await cm.put(mediaKey(j.x.u), r2);
            }
          } catch(e){ bad++; if (!navigator.onLine) stop = true; }
          n++; if (el) el.textContent = '⏳ ' + Math.round(n * 100 / Math.max(need.length, 1)) + '%';
        }
      }
      await Promise.all([worker(), worker(), worker()]);
      if (!bad && !stop){ m.quarters.forEach(function(q){ done['q' + q.q] = q.version; }); lsSet('bilim_offline_done_' + id, done); }
      failed += bad;
    }
    busy = false; $('stop').hidden = true;
    $('msg').textContent = stop ? 'Загрузка остановлена. Нажмите «Сохранить» ещё раз, когда появится сеть.' : failed ? 'Не все файлы удалось сохранить (' + failed + '). Попробуйте ещё раз при хорошем интернете.' : 'Готово. Эти уроки откроются без интернета.';
    await render();
  }

  async function wipe(ids){
    if (busy) return;
    var cm = await caches.open('pack-media');
    for (var k = 0; k < ids.length; k++){
      var id = ids[k], m = man[id];
      await caches.delete('pack-' + id);
      for (var i = 0; i < m.quarters.length; i++) for (var a = 0; a < m.quarters[i].audio.length; a++) await cm.delete(mediaKey(m.quarters[i].audio[a].u));
      lsSet('bilim_offline_done_' + id, {}); lsSet('bilim_offline_' + id, false);
    }
    if (!(await cm.keys()).length){ await caches.delete('pack-media'); tell('pack-off'); }
    $('msg').textContent = 'Удалено.';
    await render();
  }

  if (!window.caches || !window.fetch){ $('sum').textContent = 'Этот браузер не умеет сохранять уроки для работы без интернета.'; return; }
  $('stop').onclick = function(){ stop = true; };
  $('all-add').onclick = function(){ download(packs.map(function(p){ return p.id; })); };
  $('all-del').onclick = function(){ if (confirm('Удалить все сохранённые уроки с этого устройства?')) wipe(packs.map(function(p){ return p.id; })); };
  fetch(ROOT + 'offline/index.json', { cache: 'no-cache' }).then(function(r){ return r.json(); }).then(async function(ix){
    packs = ix.packs;
    await Promise.all(packs.map(function(p){ return fetch(ROOT + 'offline/' + p.id + '.json', { cache: 'no-cache' }).then(function(r){ return r.json(); }).then(function(m){ man[p.id] = m; }); }));
    packs = packs.filter(function(p){ return man[p.id]; });
    await render();
  }).catch(function(){ $('sum').textContent = 'Список недоступен. Откройте страницу при интернете.'; });
})();
