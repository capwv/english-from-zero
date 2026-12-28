/* Stage test engine, shared by any stage that has a gate.
   One config per stage, set up before this file loads:

   window.IUA_STAGE_CFG = {
     level: 'A1',                 // the level code used by the site and by the certificate
     passKey: 'iua-stage-pass-english-from-zero-a1',
     lastKey: 'iua-stage-lastpaper-english-from-zero-a1',
     title: 'امتحان المرحلة الأولى (A1)',
     plan: { grammar: 15, vocab: 10, reading: 10, listening: 5 },
     bank: { grammar: [...], vocab: [...] },
     read: { passages: {A: {title, text}}, items: [{p, q, o, a, e}] },
     listen: [{ id, clip, script, q, o, a, e }],
     write: { prompt: {title, brief, checklist}, score: function (text) { return {pct, met, total, criteria} } },
     slug: 'english-from-zero'
   };

   The engine renders the paper, plays each listening clip (falling back to the browser voice when
   the mp3 is not there yet), keeps the transcript hidden until the paper is submitted, scores the
   writing task with the stage's own checker, and writes a pass record only when both conditions
   hold: the paper at 70 percent or more, and the writing at 60 percent or more. */
(function () {
  if (window.__stageTestLoaded) return;
  window.__stageTestLoaded = 1;
  var CFGS = (window.IUA_STAGES || []).slice();
  if (!CFGS.length && window.IUA_STAGE_CFG) CFGS = [window.IUA_STAGE_CFG];
  if (!CFGS.length) return;
  window.IUA_STAGE_TESTS = window.IUA_STAGE_TESTS || {};
  var cssDone = false;
  CFGS.forEach(function (cfg, idx) { mount(cfg, idx); });

  function mount(CFG, idx) {
  var SFX = '-' + String(CFG.level || idx).toLowerCase();
  function byId(n) { return document.getElementById('st-' + n + SFX); }

  var L = CFG.level, PLAN = CFG.plan, BANK = CFG.bank || {}, READ = CFG.read || { passages: {}, items: [] },
      LISTEN = CFG.listen || [], WRITE = CFG.write || null, PASS_KEY = CFG.passKey, LAST = CFG.lastKey;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function shuffle(a) { var c = a.slice(), i, j, t; for (i = c.length - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = c[i]; c[i] = c[j]; c[j] = t; } return c; }
  function lastPaper() { try { return JSON.parse(localStorage.getItem(LAST) || 'null') || { stems: [], passages: [] }; } catch (e) { return { stems: [], passages: [] }; } }
  function savePaper(stems, passages) { try { localStorage.setItem(LAST, JSON.stringify({ stems: stems, passages: passages })); } catch (e) {} }
  function pickFresh(arr, n, used) {
    var fresh = arr.filter(function (q) { return used.indexOf(q.q) < 0; });
    var old = arr.filter(function (q) { return used.indexOf(q.q) >= 0; });
    return shuffle(fresh).concat(shuffle(old)).slice(0, n);
  }
  function pickPassages(n, used) {
    var keys = Object.keys(READ.passages || {});
    var fresh = keys.filter(function (k) { return used.indexOf(k) < 0; });
    var old = keys.filter(function (k) { return used.indexOf(k) >= 0; });
    return shuffle(fresh).concat(shuffle(old)).slice(0, n);
  }
  function shuffled(q) { var idx = q.o.map(function (_, k) { return k; }); idx = shuffle(idx); return { q: q.q, o: idx.map(function (k) { return q.o[k]; }), a: idx.indexOf(q.a), e: q.e, clip: q.clip, script: q.script }; }

  function buildTest() {
    var lp = lastPaper(), used = lp.stems || [], usedP = lp.passages || [];
    var items = [], stems = [];
    function add(sec, q, extra) { var it = { sec: sec, q: shuffled(q) }; if (extra) { for (var k in extra) { it[k] = extra[k]; } } items.push(it); stems.push(q.q); }
    pickFresh(BANK.grammar || [], Math.min(PLAN.grammar, (BANK.grammar || []).length), used).forEach(function (q) { add('grammar', q); });
    pickFresh(BANK.vocab || [], Math.min(PLAN.vocab, (BANK.vocab || []).length), used).forEach(function (q) { add('vocab', q); });
    pickPassages(2, usedP).forEach(function (pk) {
      var pool = (READ.items || []).filter(function (it) { return it.p === pk; });
      shuffle(pool).slice(0, Math.round(PLAN.reading / 2)).forEach(function (q) { add('reading', q, { p: pk }); });
    });
    pickFresh(LISTEN, Math.min(PLAN.listening, LISTEN.length), used).forEach(function (q) { add('listening', q); });
    savePaper(stems, Object.keys(READ.passages || {}).filter(function (k) { return items.some(function (i) { return i.p === k; }); }));
    return items;
  }

  if (!cssDone) { cssDone = true; var css = document.createElement('style');
  css.textContent = '.st-ov{position:fixed;inset:0;z-index:9999;background:rgba(6,10,18,.86);display:none;align-items:flex-start;justify-content:center;padding:24px 14px;overflow:auto;direction:rtl;font-family:Cairo,sans-serif}' +
    '.st-box{width:min(760px,100%);background:#0d1524;border:1px solid #24334d;border-radius:18px;padding:20px;color:#e8eefb}' +
    '.st-box h3{margin:0 0 6px;font-size:1.2rem}.st-box .st-sub{color:#9aa7c2;font-size:.9rem;margin-bottom:14px}' +
    '.st-q{border-top:1px solid #1d2a41;padding:12px 0;direction:ltr;text-align:left}.st-q b{display:block;margin-bottom:8px;line-height:1.8;direction:ltr;text-align:left;unicode-bidi:plaintext}' +
    '.st-o{display:block;margin:4px 0;padding:8px 10px;border:1px solid #24334d;border-radius:10px;cursor:pointer;font-size:.95rem;direction:ltr;text-align:left}' +
    '.st-o.sel{border-color:#3b82f6;background:rgba(59,130,246,.10)}' +
    '.st-pass{background:#0a1120;border:1px solid #2b3d5c;border-radius:12px;padding:14px;margin:14px 0 6px}' +
    '.st-pass h4{margin:0 0 8px;font-size:1rem;color:#93c5fd}.st-pass p{margin:0;direction:ltr;text-align:left;line-height:1.85;font-size:.95rem;color:#dbe4f3}' +
    '.st-play{margin:6px 0 2px;padding:9px 14px;border:1px solid #3b82f6;border-radius:10px;background:#132444;color:#dbeafe;font:700 14px Cairo,sans-serif;cursor:pointer}' +
    '.st-script{margin-top:16px;padding:12px;border:1px dashed #2b3d5c;border-radius:12px;color:#c7d2e5;font-size:.9rem}' +
    '.st-script div{margin:6px 0;direction:ltr;text-align:left}' +
    '.st-write{margin-top:18px;padding:14px;border:1px solid #2b3d5c;border-radius:12px;background:#0a1120}' +
    '.st-write h4{margin:0 0 8px;color:#93c5fd;font-size:1rem}.st-brief{color:#dbe4f3;font-size:.95rem;line-height:1.8;margin:0 0 8px}' +
    '.st-crit{color:#9fb0c9;font-size:.85rem;line-height:1.9;margin:0 0 10px;padding-inline-start:18px}' +
    '.st-wtext{width:100%;min-height:190px;padding:12px;border-radius:10px;border:1px solid #2b3d5c;background:#0d1524;color:#e8eefb;font:400 15px Cairo,sans-serif;direction:ltr;text-align:left;line-height:1.7}' +
    '.st-wcount{color:#9aa7c2;font-size:.85rem;margin:6px 0}.st-wres{font-size:.9rem;line-height:1.9}' +
    '.st-send{margin-top:14px;padding:12px 20px;border:0;border-radius:12px;background:linear-gradient(135deg,#2563eb,#7c5cff);color:#fff;font:700 15px Cairo,sans-serif;cursor:pointer}' +
    '.st-res{margin-top:12px;font-weight:700}.st-x{float:left;background:none;border:0;color:#9aa7c2;font-size:1.3rem;cursor:pointer}' +
    '.st-fab{position:static;display:none;margin-top:6px;padding:9px 14px;border:1px solid #60a5fa;border-radius:10px;background:linear-gradient(135deg,#1d4ed8,#3b82f6);color:#fff;font:700 13px/1.5 Cairo,sans-serif;cursor:pointer;white-space:normal;text-align:center}';
  document.head.appendChild(css); }

  var ov = document.createElement('div');
  ov.id = 'st-ov' + SFX; ov.className = 'st-ov';
  ov.innerHTML = '<div id="st-box' + SFX + '" class="st-box"><button id="st-x' + SFX + '" class="st-x" type="button" aria-label="إغلاق">✕</button>' +
    '<h3>' + esc(CFG.title) + '</h3>' +
    '<div class="st-sub">' + esc(CFG.subtitle || '') + '</div>' +
    '<div id="st-qs' + SFX + '"></div><button id="st-send' + SFX + '" class="st-send" type="button">سلّم الامتحان</button><div id="st-res' + SFX + '" class="st-res"></div></div>';
  document.body.appendChild(ov);

  var fab = document.createElement('button');
  fab.id = 'st-fab' + SFX; fab.className = 'st-fab'; fab.type = 'button'; fab.textContent = CFG.fabText || ('📝 ' + CFG.title);
  /* The exam lives inside its stage card, never as a floating button: on a phone the floating
     buttons sat on top of each other and the A1 exam could not be tapped at all. */
  function stageCard() {
    var card = document.getElementById('lvlcard-' + L);
    var actions = card ? card.querySelector('.lvl-card-actions') : null;
    if (actions && fab.parentNode !== actions) actions.appendChild(fab);
    return actions;
  }

  var current = null, answers = {}, submitted = false;

  function playClip(btn) {
    var clip = btn.getAttribute('data-clip'), script = btn.getAttribute('data-script');
    btn.textContent = '🔊 بيشتغل…';
    var done = function () { btn.textContent = '🔊 اسمع المقطع'; };
    var say = function () {
      try {
        if (!('speechSynthesis' in window)) { done(); return; }
        speechSynthesis.cancel();
        var u = new SpeechSynthesisUtterance(script);
        u.lang = 'en-US'; u.rate = .9; u.onend = done; u.onerror = done;
        speechSynthesis.speak(u);
      } catch (e) { done(); }
    };
    try {
      var a = new Audio(clip);
      a.onerror = say; a.onended = done;
      var p = a.play();
      if (p && p.catch) p.catch(say);
    } catch (e) { say(); }
  }

  function openTest() {
    current = buildTest(); answers = {}; submitted = false;
    var host = byId('qs'), html = '', lastP = null, listenCard = false;
    current.forEach(function (item, i) {
      var q = item.q;
      if (item.sec === 'reading' && item.p !== lastP) {
        lastP = item.p;
        var ps = READ.passages[item.p] || {};
        html += '<div class="st-pass"><h4>' + esc(ps.title || 'Reading') + '</h4><p>' + esc(ps.text || '') + '</p></div>';
      }
      if (item.sec === 'listening' && !listenCard) {
        listenCard = true;
        html += '<div class="st-pass"><h4>Listening</h4><p>كل سؤال ليه مقطع قصير. اسمعه الأول من غير ما تقرا. نص المقاطع بيظهر بعد التسليم بس.</p></div>';
      }
      html += '<div class="st-q"><b dir="ltr">' + (i + 1) + '. ' + esc(q.q) + '</b>';
      if (item.sec === 'listening') {
        html += '<button type="button" class="st-play" data-clip="' + esc(q.clip || '') + '" data-script="' + esc(q.script || '') + '">🔊 اسمع المقطع</button>';
      }
      html += q.o.map(function (opt, k) {
        return '<label class="st-o" dir="ltr" data-i="' + i + '" data-k="' + k + '"><input type="radio" name="q' + i + '" value="' + k + '">' + esc(opt) + '</label>';
      }).join('') + '</div>';
    });
    if (WRITE && WRITE.prompt) {
      html += '<div class="st-write"><h4>Writing task — لازم ٦٠٪ على الأقل</h4>' +
        '<p class="st-brief">' + esc(WRITE.prompt.brief) + '</p>' +
        '<ol class="st-crit">' + WRITE.prompt.checklist.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' +
        '<textarea id="st-wtext' + SFX + '" class="st-wtext" dir="ltr" placeholder="' + esc(WRITE.prompt.placeholder || 'Write here...') + '"></textarea>' +
        '<div id="st-wcount' + SFX + '" class="st-wcount">٠ كلمة</div><div id="st-wres' + SFX + '" class="st-wres"></div></div>';
    }
    host.innerHTML = html;
    host.querySelectorAll('.st-o').forEach(function (el) {
      el.addEventListener('click', function () {
        if (submitted) return;
        var i = el.getAttribute('data-i');
        host.querySelectorAll('.st-o[data-i="' + i + '"]').forEach(function (x) { x.classList.remove('sel'); });
        el.classList.add('sel');
        answers[i] = +el.getAttribute('data-k');
      });
    });
    host.querySelectorAll('.st-play').forEach(function (b) { b.addEventListener('click', function () { playClip(b); }); });
    if (WRITE) {
      var ta = byId('wtext');
      ta.addEventListener('input', function () { byId('wcount').textContent = WRITE.words(ta.value) + ' كلمة'; });
    }
    byId('res').textContent = '';
    ov.style.display = 'flex';
    document.documentElement.style.overflow = 'hidden';
  }

  function submit() {
    var correct = 0;
    current.forEach(function (item, i) { if (answers[i] === item.q.a) correct++; });
    var pct = Math.round(correct / current.length * 100);
    var wr = null;
    if (WRITE) {
      var ta = byId('wtext');
      wr = WRITE.score(ta ? ta.value : '');
      var box = byId('wres');
      if (box) {
        box.innerHTML = '<b>تقييم الكتابة: ' + wr.pct + '٪ (' + wr.met + ' من ' + wr.total + ' معايير) — رُوجعت بمعايير شكلية، مش تصحيح لغوي</b>' +
          '<ul class="st-crit">' + wr.criteria.map(function (c) { return '<li>' + (c.ok ? '✅ ' : '❌ ') + esc(c.name) + (c.note ? ' — ' + esc(c.note) : '') + '</li>'; }).join('') + '</ul>';
      }
    }
    var writingOk = wr ? wr.pct >= 60 : true;
    var passed = pct >= 70 && writingOk;
    submitted = true;
    var res = byId('res');
    if (passed) {
      var rec = { score: pct, correct: correct, total: current.length, date: new Date().toISOString().slice(0, 10), at: Date.now() };
      if (wr) rec.writing = wr.pct;
      try { localStorage.setItem(PASS_KEY, JSON.stringify(rec)); } catch (e) {}
      try { document.dispatchEvent(new Event('iua:progress')); } catch (e) {}
      res.style.color = '#34d399';
      res.textContent = 'نجحت: ' + pct + '٪ (' + correct + ' من ' + current.length + ')' + (wr ? ' · الكتابة ' + wr.pct + '٪' : '') + '. الشهادة اتفتحت، والنتيجة هتظهر عليها.';
    } else {
      res.style.color = '#f87171';
      res.textContent = 'النتيجة ' + pct + '٪ (' + correct + ' من ' + current.length + ')' + (wr ? ' · الكتابة ' + wr.pct + '٪' : '') + '. ' +
        (pct < 70 ? 'النجاح ٧٠٪ في الاختيار. ' : '') + (!writingOk ? 'ولازم ٦٠٪ على الأقل في الكتابة. ' : '') + 'راجع وحاول تاني؛ الأسئلة والنصوص هتتغير.';
    }
    var lis = current.filter(function (it) { return it.sec === 'listening'; });
    if (lis.length) {
      var b2 = document.createElement('div');
      b2.className = 'st-script';
      b2.innerHTML = '<b>نص مقاطع الاستماع (بيظهر بعد التسليم بس)</b>' + lis.map(function (it) { return '<div>' + esc(it.q.script || '') + '</div>'; }).join('');
      byId('box').appendChild(b2);
    }
    try { speechSynthesis.cancel(); } catch (e) {}
  }

  byId('send').addEventListener('click', submit);
  byId('x').addEventListener('click', function () { ov.style.display = 'none'; document.documentElement.style.overflow = ''; });
  fab.addEventListener('click', openTest);

  function refresh() {
    try {
      stageCard();
      var pr = JSON.parse(localStorage.getItem('english-zero-progress-v1') || '{}');
      var done = pr.done || {};
      var ls = (window.CURRICULUM || []).filter(function (l) { return (l.level || 'A1') === L; });
      var all = ls.length && ls.every(function (l) { return done[l.id]; });
      var pass = null; try { pass = JSON.parse(localStorage.getItem(PASS_KEY) || 'null'); } catch (e) {}
      fab.style.display = (all && !pass) ? 'inline-block' : 'none';
    } catch (e) { fab.style.display = 'none'; }
  }
  setInterval(refresh, 2000); refresh();
  var api = { open: openTest, build: buildTest, level: L, passKey: PASS_KEY };
  window.IUA_STAGE_TESTS[L] = api;
  if (!window.IUA_STAGE_TEST) window.IUA_STAGE_TEST = api;
  }
})();
