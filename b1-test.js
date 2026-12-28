/* B1 stage test — engine + item bank.
   Draws 40 items per attempt (15 grammar, 10 vocabulary, 10 reading, 5 listening),
   scores them, and stores a pass record that the certificate reads.
   Pass mark: 70% overall on 40 multiple-choice items (15 grammar, 10 vocabulary, 10 reading, 5 listening).
   No writing task and no rubric are built yet: this gate tests recognition only. */
(function () {
  if (window.__b1Test) return; window.__b1Test = 1;
  var slug = 'english-from-zero';
  var PASS_KEY = 'iua-stage-pass-' + slug + '-b1';

  var BANK = {
    grammar: [
      { q: 'If I ___ more time, I would take the course.', o: ['have', 'had', 'would have', 'will have'], a: 1, e: 'الشرط التاني: ماضي بعد if، وwould في الجزء التاني.' },
      { q: 'If she ___ German, she would apply for the job.', o: ['speaks', 'spoke', 'would speak', 'has spoken'], a: 1, e: 'الماضي البسيط بعد if في الشرط التاني.' },
      { q: 'If I ___ you, I would ask for a written offer.', o: ['am', 'was', 'were', 'would be'], a: 2, e: 'If I were you — الصيغة الرسمية.' },
      { q: 'I should ___ you last week when I first saw the risk.', o: ['tell', 'have told', 'told', 'be telling'], a: 1, e: 'should have + التصريف التالت = كان المفروض.' },
      { q: 'We ___ the deadline if the data had arrived on time.', o: ['meet', 'met', 'would have met', 'will meet'], a: 2, e: 'الشرط التالت: would have + التصريف التالت.' },
      { q: 'She has been working here ___ 2023.', o: ['for', 'since', 'from', 'during'], a: 1, e: 'since مع نقطة زمنية، for مع مدة.' },
      { q: 'I have ___ finished the report — it is ready to send.', o: ['yet', 'already', 'still', 'ever'], a: 1, e: 'already في الإثبات، yet في النفي والسؤال.' },
      { q: 'The report ___ by the finance team every Monday.', o: ['checks', 'is checked', 'is checking', 'has checked'], a: 1, e: 'المبني للمجهول: is + التصريف التالت.' },
      { q: 'He said he ___ the numbers before the meeting.', o: ['checks', 'has checked', 'would check', 'will check'], a: 2, e: 'الكلام المنقول: would بدل will.' },
      { q: 'I am looking forward to ___ from you.', o: ['hear', 'hearing', 'heard', 'be heard'], a: 1, e: 'look forward to + ing.' },
      { q: 'She suggested ___ the meeting to Thursday.', o: ['move', 'moving', 'to move', 'moved'], a: 1, e: 'suggest + ing.' },
      { q: 'We need to ___ a decision by Friday.', o: ['do', 'make', 'take', 'get'], a: 1, e: 'make a decision هي التركيبة الصح.' },
      { q: 'The project is ___ track — we will finish on time.', o: ['in', 'on', 'at', 'by'], a: 1, e: 'on track = ماشي في الخطة.' },
      { q: 'Although the data was late, ___.', o: ['but we sent the report', 'we sent the report', 'however we sent it', 'so we sent it'], a: 1, e: 'Although مبنحتاجش but بعدها.' },
      { q: 'This is the client ___ complained about the delay.', o: ['which', 'who', 'whose', 'whom'], a: 1, e: 'who للفاعل العاقل.' },
      { q: 'If it ___ for the traffic, I would arrive by nine.', o: ['is not', 'was not', 'were not', 'would not be'], a: 2, e: 'If it were not for = لولا.' },
      { q: 'By the time we arrived, the meeting ___.', o: ['starts', 'has started', 'had started', 'would start'], a: 2, e: 'حدث قبل حدث ماضي: had + التصريف التالت.' },
      { q: 'You ___ not smoke in the meeting room.', o: ['must', 'should', 'would', 'could'], a: 0, e: 'must not = ممنوع، should not = مش منصوح.' },
      { q: 'I ___ smoke, but I quit two years ago.', o: ['use to', 'am used to', 'used to', 'was used'], a: 2, e: 'عادة قديمة انتهت: used to + المصدر. و«am used to» معناها متعوّد دلوقتي.' },
      { q: 'After a month in Cairo, I am used to ___ up at six.', o: ['get', 'getting', 'to get', 'got'], a: 1, e: 'be used to + ing = متعوّد على حاجة، مش عادة قديمة.' },
      { q: 'It was ___ a long meeting that we missed lunch.', o: ['so', 'too', 'such', 'very'], a: 2, e: 'such + اسم (a long meeting)، وso + صفة من غير اسم.' },
      { q: 'She sent the file early ___ the team could check it before the call.', o: ['because', 'so that', 'although', 'unless'], a: 1, e: 'so that + جملة = عشان/لكي يحصل حاجة.' },
      { q: 'The new system is ___ than the old one.', o: ['more fast', 'the fastest', 'as fast', 'much faster'], a: 3, e: 'much + comparative للتأكيد: much faster. وmore fast مش صح.' },
      { q: 'We decided ___ the meeting until Monday.', o: ['postponing', 'to postpone', 'postpone', 'postponed'], a: 1, e: 'decide + to + المصدر.' },
      { q: 'I ___ on this report since nine this morning.', o: ['work', 'am working', 'have been working', 'worked'], a: 2, e: 'since + نقطة زمنية مع المضارع التام المستمر: have been working.' },
      { q: '___ the delay, we met the deadline.', o: ['Although', 'However', 'Despite', 'Because of'], a: 2, e: 'Despite + اسم (the delay). Although بتحتاج جملة كاملة بعدها.' },
    ],
    vocab: [
      { q: 'I want to ___ this job.', o: ['apply for', 'apply to', 'apply on', 'apply with'], a: 0, e: 'apply for a job.' },
      { q: 'I applied ___ Cairo University last year.', o: ['for', 'to', 'on', 'at'], a: 1, e: 'apply to + مؤسسة.' },
      { q: 'She is responsible ___ the monthly report.', o: ['of', 'for', 'on', 'about'], a: 1, e: 'responsible for.' },
      { q: 'He deals ___ customer complaints.', o: ['with', 'on', 'for', 'at'], a: 0, e: 'deal with.' },
      { q: 'We ___ the deadline on Thursday.', o: ['made', 'met', 'did', 'took'], a: 1, e: 'meet a deadline.' },
      { q: 'Please send me the ___.', o: ['informations', 'an information', 'information', 'information’s'], a: 2, e: 'information غير معدودة.' },
      { q: 'I have five years of ___.', o: ['experiences', 'experience', 'an experience', 'the experiences'], a: 1, e: 'experience بمعنى الخبرة غير معدودة.' },
      { q: '«هرد عليك يوم الحد» في إيميل:', o: ['I will answer you Sunday.', 'I will get back to you by Sunday.', 'I will return to you Sunday.', 'I will reply back you Sunday.'], a: 1, e: 'get back to someone.' },
      { q: 'Please keep me in the ___.', o: ['loop', 'circle', 'round', 'line'], a: 0, e: 'keep someone in the loop.' },
      { q: 'The delay came ___ the printing supplier.', o: ['of', 'from', 'by', 'in'], a: 1, e: 'come from = مصدره.' },
      { q: 'We need a ___ cost before the meeting.', o: ['revise', 'revised', 'revising', 'revision'], a: 1, e: 'revised cost = التكلفة المعدلة.' },
      { q: '«بشرط إن» بالإنجليزي:', o: ['provided that', 'in case that', 'as long', 'unless that'], a: 0, e: 'provided that = بشرط إن.' },
      { q: 'We send the ___ before payment, and the receipt after it.', o: ['receipt', 'salary', 'invoice', 'contract'], a: 2, e: 'invoice = فاتورة بتتبعت قبل الدفع، والreceipt بعد الدفع.' },
      { q: 'She is ___ the Cairo office.', o: ['in charge for', 'in charge of', 'charged with', 'responsible to'], a: 1, e: 'in charge of = مسؤول عن.' },
      { q: 'I will ___ the complaint and call you back today.', o: ['look after', 'look for', 'look into', 'look up'], a: 2, e: 'look into = يفحص أو يحقق في موضوع.' },
      { q: 'We need to ___ the printing problem before Friday.', o: ['sort in', 'sort out', 'set out', 'work out of'], a: 1, e: 'sort out = يحل المشكلة ويرتبها.' },
      { q: 'We ___ paper on Friday, so the printing stopped.', o: ['ran into', 'ran over', 'ran out of', 'ran after'], a: 2, e: 'run out of = الورق خلص.' },
      { q: 'Who will ___ the account when Sara leaves?', o: ['take off', 'take up', 'take over', 'take after'], a: 2, e: 'take over = يتولى المسؤولية من حد تاني.' },
      { q: 'I am writing ___ the finance team to confirm the figures.', o: ['in behalf of', 'on behalf from', 'for behalf of', 'on behalf of'], a: 3, e: 'on behalf of = بالنيابة عن.' },
      { q: 'Please ___ the meeting on Thursday at ten.', o: ['assist', 'attend', 'attend to', 'present'], a: 1, e: 'attend a meeting = يحضر اجتماع. assist = يساعد، وattend to = يهتم بحاجة.' },
    ],
  };

  var PLAN = { grammar: 15, vocab: 10, reading: 10, listening: 5 };
  var READ = (window.B1_READ || { passages: {}, items: [] });
  var LISTEN = ((window.B1_LISTEN || { items: [] }).items || []);
  var LAST = 'iua-stage-lastpaper-' + slug + '-b1';

  function shuffle(a) { var c = a.slice(), i, j, t; for (i = c.length - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = c[i]; c[i] = c[j]; c[j] = t; } return c; }
  function lastPaper() { try { return JSON.parse(localStorage.getItem(LAST) || 'null') || { stems: [], passages: [] }; } catch (e) { return { stems: [], passages: [] }; } }
  function savePaper(stems, passages) { try { localStorage.setItem(LAST, JSON.stringify({ stems: stems, passages: passages })); } catch (e) {} }
  function pickFresh(arr, n, usedStems) {
    var fresh = arr.filter(function (q) { return usedStems.indexOf(q.q) < 0; });
    var old = arr.filter(function (q) { return usedStems.indexOf(q.q) >= 0; });
    return shuffle(fresh).concat(shuffle(old)).slice(0, n);
  }
  function pickPassages(n, usedP) {
    var keys = Object.keys(READ.passages || {});
    var fresh = keys.filter(function (k) { return usedP.indexOf(k) < 0; });
    var old = keys.filter(function (k) { return usedP.indexOf(k) >= 0; });
    return shuffle(fresh).concat(shuffle(old)).slice(0, n);
  }

  function buildTest() {
    var lp = lastPaper(), used = lp.stems || [], usedP = lp.passages || [];
    var items = [], stems = [];
    function shuffled(q) { var idx = q.o.map(function (_, k) { return k; }); idx = shuffle(idx); return { q: q.q, o: idx.map(function (k) { return q.o[k]; }), a: idx.indexOf(q.a), e: q.e, clip: q.clip, script: q.script }; }
    function add(sec, q, extra) { var it = { sec: sec, q: shuffled(q) }; if (extra) { for (var k in extra) it[k] = extra[k]; } items.push(it); stems.push(q.q); }
    pickFresh(BANK.grammar, Math.min(PLAN.grammar, BANK.grammar.length), used).forEach(function (q) { add('grammar', q); });
    pickFresh(BANK.vocab, Math.min(PLAN.vocab, BANK.vocab.length), used).forEach(function (q) { add('vocab', q); });
    pickPassages(2, usedP).forEach(function (pk) {
      var pool = READ.items.filter(function (it) { return it.p === pk; });
      shuffle(pool).slice(0, 5).forEach(function (q) { add('reading', q, { p: pk }); });
    });
    pickFresh(LISTEN, Math.min(PLAN.listening, LISTEN.length), used).forEach(function (q) { add('listening', q); });
    savePaper(stems, Object.keys(READ.passages || {}).filter(function (k) { return items.some(function (i) { return i.p === k; }); }));
    return items;
  }

  var css = document.createElement('style');
  css.textContent = '#b1t-ov{position:fixed;inset:0;z-index:9999;background:rgba(6,10,18,.86);display:none;align-items:flex-start;justify-content:center;padding:24px 14px;overflow:auto;direction:rtl;font-family:Cairo,sans-serif}' +
    '#b1t-box{width:min(760px,100%);background:#0d1524;border:1px solid #24334d;border-radius:18px;padding:20px;color:#e8eefb}' +
    '#b1t-box h3{margin:0 0 6px;font-size:1.2rem}#b1t-box .b1t-sub{color:#9aa7c2;font-size:.9rem;margin-bottom:14px}' +
    '.b1t-q{border-top:1px solid #1d2a41;padding:12px 0}.b1t-q b{display:block;margin-bottom:8px;line-height:1.8;direction:ltr;text-align:left;unicode-bidi:plaintext}' +
    '#b1t-box .b1t-o{display:block;margin:4px 0;padding:8px 10px;border:1px solid #24334d;border-radius:10px;cursor:pointer;font-size:.95rem;direction:ltr;text-align:left}' +
    '.b1t-o input{margin-inline-end:8px}.b1t-o.sel{border-color:#3b82f6;background:rgba(59,130,246,.10)}' +
    '.b1t-pass{background:#0a1120;border:1px solid #2b3d5c;border-radius:12px;padding:14px;margin:14px 0 6px}' +
    '.b1t-pass h4{margin:0 0 8px;font-size:1rem;color:#93c5fd}.b1t-pass p{margin:0;direction:ltr;text-align:left;line-height:1.85;font-size:.95rem;color:#dbe4f3}' +
    '.b1t-play{margin:6px 0 2px;padding:9px 14px;border:1px solid #3b82f6;border-radius:10px;background:#132444;color:#dbeafe;font:700 14px Cairo,sans-serif;cursor:pointer}' +
    '.b1t-write{margin-top:18px;padding:14px;border:1px solid #2b3d5c;border-radius:12px;background:#0a1120}' +
    '.b1t-write h4{margin:0 0 8px;color:#93c5fd;font-size:1rem}.b1t-brief{color:#dbe4f3;font-size:.95rem;line-height:1.8;margin:0 0 8px}' +
    '.b1t-crit{color:#9fb0c9;font-size:.85rem;line-height:1.9;margin:0 0 10px;padding-inline-start:18px}' +
    '#b1t-wtext{width:100%;min-height:190px;padding:12px;border-radius:10px;border:1px solid #2b3d5c;background:#0d1524;color:#e8eefb;font:400 15px Cairo,sans-serif;direction:ltr;text-align:left;line-height:1.7}' +
    '#b1t-wcount{color:#9aa7c2;font-size:.85rem;margin:6px 0}#b1t-wres{font-size:.9rem;line-height:1.9}' +
    '.b1t-script{margin-top:16px;padding:12px;border:1px dashed #2b3d5c;border-radius:12px;color:#c7d2e5;font-size:.9rem}' +
    '.b1t-script div{margin:6px 0;direction:ltr;text-align:left}' +
    '#b1t-send{margin-top:14px;padding:12px 20px;border:0;border-radius:12px;background:linear-gradient(135deg,#2563eb,#7c5cff);color:#fff;font:700 15px Cairo,sans-serif;cursor:pointer}' +
    '#b1t-res{margin-top:12px;font-weight:700}#b1t-x{float:left;background:none;border:0;color:#9aa7c2;font-size:1.3rem;cursor:pointer}' +
    '#b1t-fab{position:static;display:none;margin-top:6px;padding:9px 14px;border:1px solid #60a5fa;border-radius:10px;background:linear-gradient(135deg,#1d4ed8,#3b82f6);color:#fff;font:700 13px/1.5 Cairo,sans-serif;cursor:pointer;white-space:normal;text-align:center}';
  css.textContent += '#b1t-box .b1t-q{direction:ltr;text-align:left}';
  document.head.appendChild(css);

  var ov = document.createElement('div');
  ov.id = 'b1t-ov';
  ov.innerHTML = '<div id="b1t-box"><button id="b1t-x" type="button" aria-label="إغلاق">✕</button>' +
    '<h3>امتحان المرحلة الثالثة (B1)</h3>' +
    '<div class="b1t-sub">٤٠ سؤال · نصّين للقراءة ومقاطع استماع · مهمة كتابة · للنجاح لازم ٧٠٪ في الاختيار و٦٠٪ في الكتابة · كل محاولة بنصوص وأسئلة مختلفة</div>' +
    '<div class="b1t-sub" style="margin-top:6px">النجاح في المرحلة = تخلّص كل دروسها + تنجح في الامتحان (٧٠٪ في الاختيار و٦٠٪ في الكتابة). الشهادة بتطلع بعد الاتنين.</div>' +
    '<div id="b1t-qs"></div><button id="b1t-send" type="button">سلّم الامتحان</button><div id="b1t-res"></div></div>';
  document.body.appendChild(ov);

  var fab = document.createElement('button');
  fab.id = 'b1t-fab'; fab.type = 'button'; fab.textContent = '📝 امتحان المرحلة الثالثة';
  /* Same rule as A1 and A2: the B1 exam is a button inside the B1 stage card, never a floating
     one. Floating, it sat exactly on top of the A1 exam button and the certificate button. */
  function stageCard() {
    var card = document.getElementById('lvlcard-B1');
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
        u.lang = 'en-US'; u.rate = .95;
        u.onend = done; u.onerror = done;
        speechSynthesis.speak(u);
      } catch (e) { done(); }
    };
    try {
      var a = new Audio(clip);
      a.onerror = say;
      a.onended = done;
      var p = a.play();
      if (p && p.catch) p.catch(say);
    } catch (e) { say(); }
  }

  function openTest() {
    current = buildTest(); answers = {}; submitted = false;
    var host = document.getElementById('b1t-qs'), html = '', lastP = null, listenCard = false;
    current.forEach(function (item, i) {
      var q = item.q;
      if (item.sec === 'reading' && item.p !== lastP) {
        lastP = item.p;
        var ps = READ.passages[item.p] || {};
        html += '<div class="b1t-pass"><h4>' + esc(ps.title || 'Reading') + '</h4><p>' + esc(ps.text || '') + '</p></div>';
      }
      if (item.sec === 'listening' && !listenCard) {
        listenCard = true;
        html += '<div class="b1t-pass"><h4>Listening — اسمع كل مقطع مرة أو مرتين</h4><p>كل سؤال ليه مقطع قصير خاص بيه. اسمعه الأول من غير ما تقرا، وبعدين اختار. نص المقاطع بيظهر بعد ما تسلّم الامتحان بس.</p></div>';
      }
      html += '<div class="b1t-q"><b dir="ltr">' + (i + 1) + '. ' + esc(q.q) + '</b>';
      if (item.sec === 'listening') {
        html += '<button type="button" class="b1t-play" data-clip="' + esc(q.clip || '') + '" data-script="' + esc(q.script || '') + '">🔊 اسمع المقطع</button>';
      }
      html += q.o.map(function (opt, k) {
        return '<label class="b1t-o" dir="ltr" data-i="' + i + '" data-k="' + k + '"><input type="radio" name="q' + i + '" value="' + k + '">' + esc(opt) + '</label>';
      }).join('') + '</div>';
    });
    var WR = window.B1_WRITE || null;
    if (WR) {
      html += '<div class="b1t-write"><h4>Writing task — لازم ٦٠٪ على الأقل</h4>' +
        '<p class="b1t-brief">' + esc(WR.prompt.brief) + '</p>' +
        '<ol class="b1t-crit">' + WR.prompt.checklist.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' +
        '<textarea id="b1t-wtext" dir="ltr" placeholder="Dear Mr. Hassan, ..."></textarea>' +
        '<div id="b1t-wcount">٠ كلمة · الحد المطلوب ٨٠ لـ ١٤٠</div>' +
        '<div id="b1t-wres"></div></div>';
    }
    host.innerHTML = html;
    if (WR) {
      var ta = document.getElementById('b1t-wtext');
      ta.addEventListener('input', function () {
        document.getElementById('b1t-wcount').textContent = WR.words(ta.value) + ' كلمة · الحد المطلوب ٨٠ لـ ١٤٠';
      });
    }
    host.querySelectorAll('.b1t-o').forEach(function (el) {
      el.addEventListener('click', function () {
        if (submitted) return;
        var i = el.getAttribute('data-i');
        host.querySelectorAll('.b1t-o[data-i="' + i + '"]').forEach(function (x) { x.classList.remove('sel'); });
        el.classList.add('sel');
        answers[i] = +el.getAttribute('data-k');
      });
    });
    host.querySelectorAll('.b1t-play').forEach(function (b) { b.addEventListener('click', function () { playClip(b); }); });
    document.getElementById('b1t-res').textContent = '';
    ov.style.display = 'flex';
    document.documentElement.style.overflow = 'hidden';
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function submit() {
    var correct = 0;
    current.forEach(function (item, i) { if (answers[i] === item.q.a) correct++; });
    var pct = Math.round(correct / current.length * 100);
    var WR = window.B1_WRITE || null, wr = null;
    if (WR) {
      var ta = document.getElementById('b1t-wtext');
      wr = WR.score(ta ? ta.value : '');
      var box = document.getElementById('b1t-wres');
      if (box) {
        box.innerHTML = '<b>تقييم الكتابة: ' + wr.pct + '٪ (' + wr.met + ' من ' + wr.total + ' معايير) — تقييم شكلي آلي، مش تصحيح لغوي</b>' +
          '<ul class="b1t-crit">' + wr.criteria.map(function (c) { return '<li>' + (c.ok ? '✅ ' : '❌ ') + esc(c.name) + (c.note ? ' — ' + esc(c.note) : '') + '</li>'; }).join('') + '</ul>';
      }
    }
    var writingOk = wr ? wr.pct >= 60 : true;
    var passed = pct >= 70 && writingOk;
    submitted = true;
    var res = document.getElementById('b1t-res');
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
      var box = document.createElement('div');
      box.className = 'b1t-script';
      box.innerHTML = '<b>نص مقاطع الاستماع (بيظهر بعد التسليم بس)</b>' + lis.map(function (it) {
        return '<div>' + esc(it.q.script || '') + '</div>';
      }).join('');
      document.getElementById('b1t-box').appendChild(box);
    }
    if (submitted) { try { speechSynthesis.cancel(); } catch (e) {} }
  }

  document.getElementById('b1t-send').addEventListener('click', submit);
  document.getElementById('b1t-x').addEventListener('click', function () { ov.style.display = 'none'; document.documentElement.style.overflow = ''; });
  fab.addEventListener('click', openTest);

  function refresh() {
    try {
      var pr = JSON.parse(localStorage.getItem('english-zero-progress-v1') || '{}');
      var done = pr.done || {};
      var b1 = (window.CURRICULUM || []).filter(function (l) { return (l.level || 'A1') === 'B1'; });
      var all = b1.length && b1.every(function (l) { return done[l.id]; });
      var pass = null; try { pass = JSON.parse(localStorage.getItem(PASS_KEY) || 'null'); } catch (e) {}
      stageCard();
      var doneN = b1.filter(function (l) { return done[l.id]; }).length;
      var reset = function () { fab.style.background = ''; fab.style.borderColor = ''; fab.style.color = ''; fab.style.cursor = ''; fab.disabled = false; };
      var note = document.getElementById('b1t-lock');
      var card = document.getElementById('lvlcard-B1');
      var holder = card ? card.querySelector('.lvl-card-actions') : null;
      var dropNote = function () { if (note && note.parentNode) note.parentNode.removeChild(note); };
      if (pass) { fab.style.display = 'none'; reset(); dropNote(); return; }
      if (all) {
        reset();
        dropNote();
        fab.textContent = '📝 امتحان المرحلة الثالثة';
        fab.style.display = holder ? 'inline-block' : 'none';
      } else if (holder) {
        fab.style.display = 'none'; reset();
        if (!note) {
          note = document.createElement('div');
          note.id = 'b1t-lock';
          note.style.cssText = 'margin-top:10px;padding:9px 12px;border:1px dashed #3a4a63;border-radius:10px;color:#9aa7c2;background:#131b2b;font:600 12px/1.6 Cairo,sans-serif;text-align:start';
          holder.parentNode.insertBefore(note, holder.nextSibling);
        }
        note.textContent = '🔒 امتحان المرحلة الثالثة يفتح لما تخلّص دروس المرحلة (' + doneN + ' من ' + b1.length + ')';
      } else {
        fab.textContent = '🔒 امتحان المرحلة الثالثة يفتح لما تخلّص دروس المرحلة (' + doneN + ' من ' + b1.length + ')';
        fab.disabled = true;
        fab.style.background = '#1a2334'; fab.style.borderColor = '#3a4a63'; fab.style.color = '#9aa7c2'; fab.style.cursor = 'default';
        fab.style.display = 'none';
      }
    } catch (e) { fab.style.display = 'none'; }
  }
  setInterval(refresh, 2000); refresh();

  (function () {
    function dock() {
      if (window.innerWidth > 760) return;
      var ab = document.getElementById('iua-ab');
      if (ab && ab.parentElement === document.body) {
        var h = document.querySelector('header.iua-top') || document.querySelector('header');
        if (h && h.parentNode) {
          ab.style.setProperty('position', 'static', 'important');
          ab.style.setProperty('inset', 'auto', 'important');
          ab.style.setProperty('margin', '8px', 'important');
          ab.style.setProperty('width', 'auto', 'important');
          h.parentNode.insertBefore(ab, h.nextSibling);
        }
      }
      var t = document.getElementById('iua-tst');
      if (t && t.parentElement === document.body) {
        var m = document.querySelector('main#content') || document.querySelector('main');
        if (m) {
          t.style.setProperty('position', 'static', 'important');
          t.style.setProperty('inset', 'auto', 'important');
          t.style.setProperty('left', 'auto', 'important');
          t.style.setProperty('right', 'auto', 'important');
          t.style.setProperty('top', 'auto', 'important');
          t.style.setProperty('bottom', 'auto', 'important');
          t.style.setProperty('max-width', 'none', 'important');
          t.style.setProperty('margin', '8px', 'important');
          t.style.setProperty('box-shadow', 'none', 'important');
          var ft = m.querySelector('footer');
          if (ft && ft.parentNode) { ft.parentNode.insertBefore(t, ft); } else { m.appendChild(t); }
        }
      }
    }
    setInterval(dock, 1200);
    dock();
  })();

  window.B1_TEST = { open: openTest, build: buildTest, bank: BANK, read: READ, listen: LISTEN, passKey: PASS_KEY };
})();
