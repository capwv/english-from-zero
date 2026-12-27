/* B1 stage test — the writing task and its four-criterion rubric.
   Honest scope: this is a shape check, not a language assessment. It counts what a page can
   count (length, structure, the stage's target structures, and whether the answer is in English
   at all). The certificate prints which kind of check it was, so nobody reads it as a teacher's
   correction. window.B1_WRITE = { prompt, rubric, score(text) } */
(function () {
  if (window.B1_WRITE) return;

  var PROMPT = {
    title: "Writing task — a formal email about a delay",
    brief: "اكتب إيميل رسمي بالإنجليزي لعميل اسمه Mr. Hassan. اعتذر إن الطلب اتأخر أسبوع، قول الميعاد الجديد بالظبط، واذكر حاجة واحدة هتعملها عشان المشكلة متتكررش. من ٨٠ لـ ١٤٠ كلمة.",
    checklist: [
      "اعتذار واضح + الميعاد الجديد + إجراء واحد على الأقل",
      "افتتاحية رسمية، فقرة أو أكتر في النص، وختام رسمي بالاسم",
      "استخدم على الأقل اتنين من تراكيب المرحلة: الشرط التاني، الماضي التام، used to، المبني للمجهول، or a linker like although / despite / so that",
      "الإجابة كلها إنجليزي، وبكل جملة نهاية واضحة (نقطة أو علامة استفهام)"
    ]
  };

  var STRUCTURES = [
    /\bif\s+(i|he|she|we|they|it)\s+(had|were|did|spoke|got|knew|wanted)\b/i,   /* second conditional */
    /\bwould\s+\w+/i,                                                              /* would + verb */
    /\bhad\s+(been|sent|told|finished|started|arrived|moved|checked|received|written|made|met)\b/i, /* past perfect */
    /\bused\s+to\b/i,
    /\b(didn't|did\s+not)\s+use\s+to\b/i,
    /\b(was|were|is|are|has\s+been|have\s+been)\s+\w+(ed|en)\b/i,                   /* passive-ish */
    /\b(although|though|despite|in\s+spite\s+of|so\s+that|in\s+order\s+to|whereas)\b/i
  ];

  function words(t) {
    return (t.match(/[A-Za-z][A-Za-z'-]*/g) || []).length;
  }
  function hasArabic(t) { return /[\u0600-\u06FF]/.test(t); }

  function score(text) {
    var t = String(text || '').trim();
    var w = words(t), ar = hasArabic(t), low = t.toLowerCase();
    var c = [];

    var apology = /(apolog|sorry|regret)/i.test(t);
    var newDate = /(monday|tuesday|wednesday|thursday|friday|saturday|sunday|next\s+week|by\s+the\s+\d|on\s+the\s+\d|\d{1,2}\s+(january|february|march|april|may|june|july|august|september|october|november|december))/i.test(t);
    var action = /(i\s+will|we\s+will|i\s+have\s+asked|we\s+have\s+asked|i\s+will\s+make\s+sure|to\s+avoid|so\s+that)/i.test(t);
    c.push({ name: 'إكمال المهمة (اعتذار + ميعاد جديد + إجراء)', ok: w >= 80 && w <= 140 && apology && newDate && action, note: w + ' كلمة' + (apology ? '' : ' · مفيش اعتذار') + (newDate ? '' : ' · مفيش ميعاد جديد') + (action ? '' : ' · مفيش إجراء') });

    var greet = /^(dear|hello|good\s+(morning|afternoon))\b/i.test(t);
    var close = /(best\s+regards|kind\s+regards|regards|sincerely|yours\s+(faithfully|sincerely))/i.test(low);
    var paras = t.split(/\n\s*\n/).filter(function (p) { return p.trim().length > 20; }).length;
    c.push({ name: 'التنظيم (افتتاحية + فقرات + ختام)', ok: greet && close && paras >= 2, note: (greet ? '' : 'مفيش افتتاحية رسمية · ') + (paras >= 2 ? '' : 'فقرة واحدة بس · ') + (close ? '' : 'مفيش ختام رسمي') });

    var hits = STRUCTURES.filter(function (re) { return re.test(t); }).length;
    c.push({ name: 'تراكيب المرحلة (اتنين على الأقل)', ok: hits >= 2, note: hits + ' تراكيب' });

    var sentences = t.split(/[.!?]+/).filter(function (s) { return s.trim().length > 3; }).length;
    var stops = (t.match(/[.!?]/g) || []).length;
    var endsOk = stops >= 3 && sentences >= 4;
    c.push({ name: 'إنجليزي ونهايات جمل واضحة', ok: !ar && endsOk, note: (ar ? 'فيه حروف عربية · ' : '') + (endsOk ? '' : 'أقل من ٤ جمل منقوطة · ') + sentences + ' جملة' });

    var met = c.filter(function (x) { return x.ok; }).length;
    return { pct: Math.round(met / c.length * 100), met: met, total: c.length, words: w, criteria: c };
  }

  window.B1_WRITE = { prompt: PROMPT, score: score, words: words };
})();
