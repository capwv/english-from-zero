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
      { q: 'You ___ not smoke in the meeting room.', o: ['must', 'should', 'would', 'could'], a: 0, e: 'must not = ممنوع، should not = مش منصوح.' }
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
      { q: '«بشرط إن» بالإنجليزي:', o: ['provided that', 'in case that', 'as long', 'unless that'], a: 0, e: 'provided that = بشرط إن.' }
    ],
    reading: [
      { q: 'The writer says he would not recommend the shop but would recommend ___.', o: ['the salary', 'the experience of being responsible', 'the owner', 'the machines'], a: 1, e: 'الكاتب بيفصل بين المكان والتجربة.' },
      { q: 'What did the writer start to see after six weeks?', o: ['A set of orders', 'A system with four connected parts', 'A better salary', 'A new manager'], a: 1, e: 'the shop as a system.' },
      { q: 'Why is the writer suspicious of internships where you only watch?', o: ['They are unpaid', 'They teach what good work looks like, not your own work under pressure', 'They are in big companies', 'They take too long'], a: 1, e: 'النص بيقولها صريحة.' },
      { q: 'What condition does he set for the small-company internship?', o: ['It must be paid', 'Someone must be willing to correct you', 'It must be short', 'It must be famous'], a: 1, e: 'provided that someone is willing to correct you.' },
      { q: 'According to the text, what should you do first with an angry customer?', o: ['Explain the reasons', 'Say what you know and what you do not know, then give a time', 'Apologise and hang up', 'Transfer the call'], a: 1, e: 'The other thing that shop taught me…' },
      { q: '«Most people calm down when they hear a time.» This suggests that ___.', o: ['people like numbers', 'a clear time reduces anger', 'customers are always right', 'explanations do not matter'], a: 1, e: 'استنتاج من الجملة، مش معنى كلمة.' },
      { q: 'The structure of the text is best described as ___.', o: ['a list of tips', 'a balanced argument about an experience', 'a news report', 'a complaint letter'], a: 1, e: 'بيعترف بالسلبيات وبعدين الفايدة.' },
      { q: '«A task without feedback is just stress» means ___.', o: ['tasks are stressful', 'work without correction teaches nothing', 'feedback is optional', 'stress is useful'], a: 1, e: 'استنتاج من السياق.' },
      { q: 'What did the writer learn because he had to call customers?', o: ['How to print posters', 'How the four parts of a job connect', 'How to sell', 'How to manage a shop'], a: 1, e: 'I learned it because I was the one who had to call the customer.' },
      { q: 'The writer describes the owner as someone who ___.', o: ['paid well', 'promised things the machines could not do', 'taught him printing', 'worked short hours'], a: 1, e: 'النص قالها صريحة.' },
      { q: 'The tone of the text is ___.', o: ['angry', 'reflective and balanced', 'official', 'humorous'], a: 1, e: 'نبرة تأملية متوازنة.' },
      { q: 'Which sentence best states the main idea?', o: ['Small jobs are always better.', 'Being responsible for something real teaches what watching cannot.', 'Internships are useless.', 'Famous companies are bad places to learn.'], a: 1, e: 'الفكرة الأساسية.' }
    ],
    listening: [
      { q: 'In the client call, the delivery moved from the 10th to ___.', o: ['the 14th', 'the 18th', 'the 9th', 'the 20th'], a: 1, e: 'الجدول الجديد قال ١٨.' },
      { q: 'The delay was caused by ___.', o: ['the printing supplier', 'the finance team', 'the client', 'a payment problem'], a: 0, e: 'Karim قال إن المورد حرّك السلوت.' },
      { q: 'Karim suggested printing ___ units locally.', o: ['100', '200', '500', 'all'], a: 1, e: 'first two hundred units.' },
      { q: 'The local printing costs about ___ more.', o: ['5%', '8%', '10%', '15%'], a: 1, e: 'eight per cent more.' },
      { q: 'Nadia needs the revised cost by ___.', o: ['tomorrow morning', 'five today', 'Thursday', 'the 14th'], a: 1, e: 'before five today.' },
      { q: 'What did Nadia ask Karim to change about how he reports?', o: ['Call every day', 'Tell her the day he knows, not the day he has a solution', 'Email her manager', 'Change the supplier'], a: 1, e: 'الجملة الأخيرة في المكالمة.' },
      { q: 'When will Karim call to confirm?', o: ['Monday', 'Wednesday', 'Thursday', 'Friday'], a: 2, e: 'I will call you on Thursday.' },
      { q: '«I should have told you» means ___.', o: ['I must tell you now', 'I was supposed to tell you earlier', 'I will tell you later', 'I will not tell you'], a: 1, e: 'ندم على حاجة ما اتعملتش.' }
    ]
  };

  var PLAN = { grammar: 15, vocab: 10, reading: 10, listening: 5 };

  function pick(arr, n) {
    var copy = arr.slice(), out = [];
    while (out.length < n && copy.length) out.push(copy.splice(Math.floor(Math.random() * copy.length), 1)[0]);
    return out;
  }
  function buildTest() {
    var items = [];
    Object.keys(PLAN).forEach(function (sec) {
      pick(BANK[sec], Math.min(PLAN[sec], BANK[sec].length)).forEach(function (q) { items.push({ sec: sec, q: q }); });
    });
    return items;
  }

  var css = document.createElement('style');
  css.textContent = '#b1t-ov{position:fixed;inset:0;z-index:9999;background:rgba(6,10,18,.86);display:none;align-items:flex-start;justify-content:center;padding:24px 14px;overflow:auto;direction:rtl;font-family:Cairo,sans-serif}' +
    '#b1t-box{width:min(760px,100%);background:#0d1524;border:1px solid #24334d;border-radius:18px;padding:20px;color:#e8eefb}' +
    '#b1t-box h3{margin:0 0 6px;font-size:1.2rem}#b1t-box .b1t-sub{color:#9aa7c2;font-size:.9rem;margin-bottom:14px}' +
    '.b1t-q{border-top:1px solid #1d2a41;padding:12px 0}.b1t-q b{display:block;margin-bottom:8px;line-height:1.8;direction:ltr;text-align:left;unicode-bidi:plaintext}' +
    '#b1t-box .b1t-o{display:block;margin:4px 0;padding:8px 10px;border:1px solid #24334d;border-radius:10px;cursor:pointer;font-size:.95rem;direction:ltr;text-align:left}' +
    '.b1t-o input{margin-inline-end:8px}.b1t-o.sel{border-color:#3b82f6;background:rgba(59,130,246,.10)}' +
    '#b1t-send{margin-top:14px;padding:12px 20px;border:0;border-radius:12px;background:linear-gradient(135deg,#2563eb,#7c5cff);color:#fff;font:700 15px Cairo,sans-serif;cursor:pointer}' +
    '#b1t-res{margin-top:12px;font-weight:700}#b1t-x{float:left;background:none;border:0;color:#9aa7c2;font-size:1.3rem;cursor:pointer}' +
    '#b1t-fab{position:fixed;inset-inline-start:18px;bottom:130px;z-index:9997;padding:12px 18px;border:1px solid #60a5fa;border-radius:14px;background:linear-gradient(135deg,#1d4ed8,#3b82f6);color:#fff;font:700 15px Cairo,sans-serif;cursor:pointer;display:none}';
  css.textContent += '#b1t-box .b1t-q{direction:ltr;text-align:left}';
  document.head.appendChild(css);

  var ov = document.createElement('div');
  ov.id = 'b1t-ov';
  ov.innerHTML = '<div id="b1t-box"><button id="b1t-x" type="button" aria-label="إغلاق">✕</button>' +
    '<h3>امتحان المرحلة الثالثة (B1)</h3>' +
    '<div class="b1t-sub">٤٠ سؤال من بنك الأسئلة · النجاح ٧٠٪ · المحاولة بتاخد أسئلة مختلفة في كل مرة</div>' +
    '<div id="b1t-qs"></div><button id="b1t-send" type="button">سلّم الامتحان</button><div id="b1t-res"></div></div>';
  document.body.appendChild(ov);

  var fab = document.createElement('button');
  fab.id = 'b1t-fab'; fab.type = 'button'; fab.textContent = '📝 امتحان المرحلة الثالثة';
  document.body.appendChild(fab);

  var current = null, answers = {};
  function openTest() {
    current = buildTest(); answers = {};
    var host = document.getElementById('b1t-qs');
    host.innerHTML = current.map(function (item, i) {
      var q = item.q;
      return '<div class="b1t-q"><b dir="ltr">' + (i + 1) + '. ' + esc(q.q) + '</b>' +
        q.o.map(function (opt, k) {
          return '<label class="b1t-o" dir="ltr" data-i="' + i + '" data-k="' + k + '"><input type="radio" name="q' + i + '" value="' + k + '">' + esc(opt) + '</label>';
        }).join('') + '</div>';
    }).join('');
    host.querySelectorAll('.b1t-o').forEach(function (el) {
      el.addEventListener('click', function () {
        var i = el.getAttribute('data-i');
        host.querySelectorAll('.b1t-o[data-i="' + i + '"]').forEach(function (x) { x.classList.remove('sel'); });
        el.classList.add('sel');
        answers[i] = +el.getAttribute('data-k');
      });
    });
    document.getElementById('b1t-res').textContent = '';
    ov.style.display = 'flex';
    document.documentElement.style.overflow = 'hidden';
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function submit() {
    var correct = 0;
    current.forEach(function (item, i) { if (answers[i] === item.q.a) correct++; });
    var pct = Math.round(correct / current.length * 100);
    var passed = pct >= 70;
    var res = document.getElementById('b1t-res');
    if (passed) {
      var rec = { score: pct, correct: correct, total: current.length, date: new Date().toISOString().slice(0, 10) };
      try { localStorage.setItem(PASS_KEY, JSON.stringify(rec)); } catch (e) {}
      res.style.color = '#34d399';
      res.textContent = 'نجحت: ' + pct + '٪ (' + correct + ' من ' + current.length + '). الشهادة اتفتحت، والنتيجة هتظهر عليها.';
    } else {
      res.style.color = '#f87171';
      res.textContent = 'النتيجة ' + pct + '٪ (' + correct + ' من ' + current.length + '). النجاح ٧٠٪ — راجع الدروس وحاول تاني؛ الأسئلة هتتغير.';
    }
  }

  document.getElementById('b1t-send').addEventListener('click', submit);
  document.getElementById('b1t-x').addEventListener('click', function () { ov.style.display = 'none'; document.documentElement.style.overflow = ''; });
  fab.addEventListener('click', openTest);

  // show the button when the B1 stage is fully done
  function refresh() {
    try {
      var pr = JSON.parse(localStorage.getItem('english-zero-progress-v1') || '{}');
      var done = pr.done || {};
      var b1 = (window.CURRICULUM || []).filter(function (l) { return (l.level || 'A1') === 'B1'; });
      var all = b1.length && b1.every(function (l) { return done[l.id]; });
      fab.style.display = all ? 'block' : 'none';
    } catch (e) { fab.style.display = 'none'; }
  }
  setInterval(refresh, 2000); refresh();
  window.B1_TEST = { open: openTest, bank: BANK, passKey: PASS_KEY };
})();
