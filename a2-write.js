/* A2 stage test — the writing task and its four-criterion shape check.
   A2 asks for a short account of a trip or a day out, so the criteria count what an A2 page can
   count: past-tense verbs, linking words, time expressions, and English with clear sentence
   endings. Shape only, never a language assessment. */
(function () {
  if (window.A2_WRITE) return;
  var PROMPT = {
    title: 'Writing task — a trip or a day out',
    brief: 'اكتب ٤ لـ ٧ جُمل عن يوم خرجت فيه أو رحلة عملتها: فين رحت، عملت إيه، ومع مين. استخدم الماضي البسيط. من ٤٠ لـ ٩٠ كلمة.',
    checklist: [
      'فين رحت + عملت إيه + مع مين',
      'أفعال في الماضي البسيط (went, visited, ate, saw, had)',
      'على الأقل اتنين من روابط الكلام: and, but, because, so, then',
      'تعبيرات زمن (yesterday, last week, in the morning, then)',
      'الإجابة كلها إنجليزي، وبكل جملة نهاية واضحة'
    ],
    placeholder: 'Last Friday I went to ...'
  };
  function words(t) { return (t.match(/[A-Za-z][A-Za-z\'-]*/g) || []).length; }
  function hasArabic(t) { return /[\u0600-\u06FF]/.test(t); }
  function score(text) {
    var t = String(text || '').trim(), w = words(t), ar = hasArabic(t), c = [];
    var past = (t.match(/\b(went|was|were|visited|ate|saw|had|took|played|bought|met|stayed|walked|liked|enjoyed|arrived|travelled|traveled|cooked|watched|drank|made|got)\b/gi) || []);
    var place = /(i went|we went|i visited|we visited|i was in|we were in|to the|at the|in the)/i.test(t);
    var who = /(with my|with him|with her|with them|alone|my family|my friends|my brother|my sister)/i.test(t);
    c.push({ name: 'رحلة بمكان ومع مين (went / visited + with)', ok: w >= 40 && w <= 90 && place && who,
      note: w + ' كلمة' + (place ? '' : ' · مفيش مكان') + (who ? '' : ' · مفيش مع مين') });
    c.push({ name: 'أفعال الماضي البسيط (اتنين على الأقل)', ok: past.length >= 2,
      note: past.length + ' فعل في الماضي' + (past.length ? ' (' + past.slice(0, 3).join(', ') + ')' : '') });
    var links = (t.match(/\b(and|but|because|so|then|after that|also)\b/gi) || []);
    c.push({ name: 'روابط كلام (اتنين على الأقل)', ok: links.length >= 2, note: links.length + ' رابط' });
    var time = (t.match(/\b(yesterday|last week|last month|last year|last friday|last saturday|in the morning|in the evening|at night|at the weekend|then|after that|before|early|later)\b/gi) || []);
    c.push({ name: 'تعبيرات زمن (واحد على الأقل) وإنجليزي بنهايات واضحة', ok: time.length >= 1 && !ar && (t.match(/[.!?]/g) || []).length >= 3,
      note: (ar ? 'فيه حروف عربية · ' : '') + time.length + ' تعبير زمن · ' + (t.match(/[.!?]/g) || []).length + ' نهاية' });
    var met = c.filter(function (x) { return x.ok; }).length;
    return { pct: Math.round(met / c.length * 100), met: met, total: c.length, words: w, criteria: c };
  }
  window.A2_WRITE = { prompt: PROMPT, score: score, words: words };
})();
