/* ===== Білім Аралы — «Учиться без интернета» (пилот: математика 4 класса) =====
   Подключается на странице предмета: <script src="…/assets/offline.js" data-pack="math-4-ru"></script>
   Что делает: показывает панель «Без интернета», по согласию ребёнка/родителя сохраняет уроки четверти
   (страницы, скрипты, озвучку) в память браузера. Сохранённое открывается без сети и работает только через сайт.
   • список файлов берётся из offline/<pack>.json (его собирает tools/build-offline-manifest.py);
   • страницы и скрипты кладутся в кэш «pack-<pack>», озвучка — в «pack-media» (ключ: <сайт>/__media/<audio/…mp3>);
   • service worker (sw.js) отдаёт их, когда сети нет; озвучку отдаёт и кусками (Range), как нужно плееру;
   • ничего не сохраняется, пока включатель не нажат. «Удалить сохранённое» очищает всё. */
(function(){
  'use strict';
  var me = document.currentScript;
  if (!me || !window.caches || !window.fetch) return;
  var PACK = me.getAttribute('data-pack');
  var ROOT = me.src.replace(/assets\/offline\.js.*$/, '');
  var KEY_ON = 'bilim_offline_' + PACK, KEY_DONE = 'bilim_offline_done_' + PACK;
  var CACHE_PAGES = 'pack-' + PACK, CACHE_MEDIA = 'pack-media';
  var $ = function(id){ return document.getElementById(id); };
  var man = null, running = false, stop = false;

  function lsGet(k, d){ try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch(e){ return d; } }
  function lsSet(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
  function mb(b){ return (b / 1048576 < 10 ? (b / 1048576).toFixed(1) : Math.round(b / 1048576)).toString().replace('.', ',') + ' МБ'; }
  function mediaBase(){ return (window.BilimMedia && window.BilimMedia.base) || ''; }
  function mediaUrl(path){ var b = mediaBase(); return (b ? b + '/' : ROOT + 'assets/') + path.replace(/^assets\//, ''); }
  function mediaKey(path){ return location.origin + '/__media/' + path.replace(/^assets\//, ''); }
  function pageKey(path){ return new Request(new URL(ROOT + path, location.href).href); }

  function tell(msg){ try { var c = navigator.serviceWorker && navigator.serviceWorker.controller; if (c) c.postMessage(msg); } catch(e){} }

  /* ----- панель ----- */
  var box = document.createElement('section');
  box.id = 'offline-box';
  box.setAttribute('style', 'max-width:760px;margin:14px auto;padding:14px 16px;border-radius:16px;background:#EAF2FF;border:2px solid #3B6CF6;font-family:Nunito,system-ui,sans-serif;color:#12235E');
  box.innerHTML =
    '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">' +
    '<div style="font:800 17px Baloo 2,Nunito,sans-serif">📶 Учиться без интернета</div>' +
    '<label style="margin-left:auto;display:flex;align-items:center;gap:8px;font-weight:800;cursor:pointer"><input type="checkbox" id="off-on" style="width:22px;height:22px"> <span id="off-onl">Включить</span></label></div>' +
    '<div id="off-note" style="margin:6px 0;font-size:14px;line-height:1.35">Сохраним уроки на этом устройстве, и они откроются без интернета. Лучше включать при Wi-Fi.</div>' +
    '<div id="off-list"></div>' +
    '<div id="off-foot" style="margin-top:6px;font-size:13px"></div>';
  var anchor = document.querySelector('[data-offline-slot]') || document.querySelector('.lead') || document.querySelector('h1') || document.body.firstChild;
  if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(box, anchor.nextSibling); else document.body.appendChild(box);

  function row(q){
    var el = $('off-q' + q.q);
    if (!el){
      el = document.createElement('div'); el.id = 'off-q' + q.q;
      el.setAttribute('style', 'display:flex;align-items:center;gap:8px;padding:5px 0;font-size:15px');
      $('off-list').appendChild(el);
    }
    return el;
  }
  function setRow(q, state, pct){
    var el = row(q), t;
    if (state === 'done') t = '✅ сохранено';
    else if (state === 'work') t = '⏳ ' + pct + '%';
    else if (state === 'part') t = '◐ сохранено частично';
    else t = 'не сохранено';
    el.innerHTML = '<b style="min-width:110px">' + (q.label || (q.q + ' четверть')) + '</b><span style="color:#445">' + q.lessons + ' ' + (q.unit || 'ур.') + ' · ' + mb(q.bytes) + '</span><span style="margin-left:auto;font-weight:800">' + t + '</span>';
  }
  function foot(html){ $('off-foot').innerHTML = html; }

  /* ----- проверка сохранённого ----- */
  async function countQuarter(q){
    var cp = await caches.open(CACHE_PAGES), cm = await caches.open(CACHE_MEDIA), have = 0, all = q.files.length + q.audio.length;
    for (var i = 0; i < q.files.length; i++) if (await cp.match(pageKey(q.files[i].u))) have++;
    for (var j = 0; j < q.audio.length; j++) if (await cm.match(mediaKey(q.audio[j].u))) have++;
    return { have: have, all: all };
  }
  async function refresh(){
    if (!man) return;
    var done = lsGet(KEY_DONE, {}), used = 0;
    for (var i = 0; i < man.quarters.length; i++){
      var q = man.quarters[i], c = await countQuarter(q);
      if (c.have === c.all && c.all) { setRow(q, 'done'); used += q.bytes; }
      else if (c.have > 0) { setRow(q, 'part'); }
      else setRow(q, 'none');
    }
    foot(used ? 'Занято на устройстве: около ' + mb(used) + '. <a href="#" id="off-del" style="color:#B3261E;font-weight:800">Удалить сохранённое</a>' : '');
    var d = $('off-del'); if (d) d.onclick = function(e){ e.preventDefault(); wipe(); };
  }

  /* ----- загрузка ----- */
  async function putPage(cp, f){
    var r = await fetch(new Request(new URL(ROOT + f.u, location.href).href, { cache: 'reload' }));
    if (!r.ok) throw new Error(f.u + ' ' + r.status);
    await cp.put(pageKey(f.u), r);
  }
  async function putAudio(cm, a){
    var r = await fetch(mediaUrl(a.u), { mode: 'cors' });
    if (!r.ok) throw new Error(a.u + ' ' + r.status);
    await cm.put(mediaKey(a.u), r);
  }
  async function downloadQuarter(q){
    var cp = await caches.open(CACHE_PAGES), cm = await caches.open(CACHE_MEDIA);
    var done = lsGet(KEY_DONE, {});
    var stale = done['q' + q.q] && done['q' + q.q] !== q.version;   /* урок обновили — качаем заново */
    var todo = [];
    for (var i = 0; i < q.files.length; i++) if (stale || !(await cp.match(pageKey(q.files[i].u)))) todo.push({ k: 'p', x: q.files[i] });
    for (var j = 0; j < q.audio.length; j++) if (stale || !(await cm.match(mediaKey(q.audio[j].u)))) todo.push({ k: 'a', x: q.audio[j] });
    var total = todo.length, n = 0, failed = 0, pos = 0;
    setRow(q, 'work', 0);
    async function worker(){
      while (pos < todo.length && !stop){
        var t = todo[pos++];
        try { if (t.k === 'p') await putPage(cp, t.x); else await putAudio(cm, t.x); }
        catch(e){ failed++; if (!navigator.onLine) { stop = true; } }
        n++; setRow(q, 'work', Math.round(n * 100 / Math.max(total, 1)));
      }
    }
    await Promise.all([worker(), worker(), worker()]);
    if (!failed && !stop){ done['q' + q.q] = q.version; lsSet(KEY_DONE, done); }
    return { failed: failed, stopped: stop };
  }
  async function runAll(){
    if (running || !man) return;
    if (!navigator.onLine){ foot('Нет интернета — сохранить сейчас нельзя. Попробуйте, когда появится сеть.'); return; }
    running = true; stop = false;
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch(e){}
    tell('pack-on');
    var bad = 0;
    for (var i = 0; i < man.quarters.length && !stop; i++){
      var r = await downloadQuarter(man.quarters[i]);
      if (r.failed) bad += r.failed;
    }
    running = false;
    await refresh();
    if (stop) foot('Загрузка остановлена (пропал интернет). Продолжится, когда вы снова откроете эту страницу.');
    else if (bad) foot('Не все файлы удалось сохранить (' + bad + '). Откройте страницу ещё раз при хорошем интернете.');
  }
  async function wipe(){
    stop = true;
    try {
      await caches.delete(CACHE_PAGES);
      /* озвучка лежит в общем кэше «pack-media»: убираем только файлы этого пакета, чужие остаются */
      var cm = await caches.open(CACHE_MEDIA);
      if (man) for (var qi = 0; qi < man.quarters.length; qi++) for (var ai = 0; ai < man.quarters[qi].audio.length; ai++) await cm.delete(mediaKey(man.quarters[qi].audio[ai].u));
      if (!(await cm.keys()).length) { await caches.delete(CACHE_MEDIA); tell('pack-off'); }
    } catch(e){}
    lsSet(KEY_DONE, {}); lsSet(KEY_ON, false);
    $('off-on').checked = false; $('off-onl').textContent = 'Включить';
    await refresh();
  }

  /* ----- запуск ----- */
  fetch(ROOT + 'offline/' + PACK + '.json', { cache: 'no-cache' }).then(function(r){ return r.json(); }).then(function(m){
    man = m;
    var on = lsGet(KEY_ON, false), cb = $('off-on');
    cb.checked = !!on; $('off-onl').textContent = on ? 'Включено' : 'Включить';
    var total = 0; m.quarters.forEach(function(q){ total += q.bytes; });
    $('off-note').textContent = 'Сохраним ' + (PACK === 'logic' ? 'задачи' : 'уроки этого предмета') + ' (' + mb(total) + ') на этом устройстве, и они откроются без интернета, но только в «Білім Аралы». Лучше включать при Wi-Fi.';
    cb.onchange = function(){
      lsSet(KEY_ON, cb.checked); $('off-onl').textContent = cb.checked ? 'Включено' : 'Включить';
      if (cb.checked) runAll(); else { stop = true; foot('Новые уроки сохраняться не будут. Уже сохранённое остаётся.'); setTimeout(refresh, 400); }
    };
    refresh().then(function(){ if (on && navigator.onLine) runAll(); });
  }).catch(function(){
    /* списка нет (например, нет сети и он не сохранён) — панель показывает только состояние */
    $('off-note').textContent = 'Список для сохранения сейчас недоступен. Откройте страницу при интернете.';
    $('off-on').disabled = true;
  });
})();
