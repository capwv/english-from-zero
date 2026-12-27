/* A1 stage test — the writing task and its four-criterion shape check.
   A1 asks for four or five short sentences about yourself, so the criteria count what an A1 page
   can count: the four pieces of information, a simple structure, two basic structures, and English
   with clear sentence endings. Shape only, never a language assessment. */
(function () {
  if (window.A1_WRITE) return;
  var PROMPT = {
    title: 'Writing task — about yourself',
    brief: 'اكتب ٤ لـ ٦ جُمل عن نفسك بالإنجليزي: اسمك، شغلك أو دراستك، المكان اللي بتسكن فيه، وحاجة بتحبها. من ٣٠ لـ ٧٠ كلمة.',
    checklist: [
      'الاسم + الشغل أو الدراسة + مكان السكن + حاجة بتحبها',
      'بداية بسيطة (Hello / My name is) وختام بسيط (Thanks / Bye)',
      'استخدم على الأقل اتنين من: am/is/are، المضارع البسيط، have got، can',
      'الإجابة كلها إنجليزي، وبكل جملة نهاية واضحة'
    ],
    placeholder: 'Hello, my name is ...'
  };
  function words(t) { return (t.match(/[A-Za-z][A-Za-z\'-]*/g) || []).length; }
  function hasArabic(t) { return /[\u0600-\u06FF]/.test(t); }
  function score(text) {
    var t = String(text || '').trim(), w = words(t), ar = hasArabic(t), c = [];
    var name = /(my name is|i am|i'm)\s+[A-Za-z]/i.test(t);
    var job = /(i am a|i'm a|i work|i study|i am studying|student|teacher|engineer|accountant|nurse|driver)/i.test(t);
    var place = /(i live in|i am from|i'm from|live in)/i.test(t);
    var like = /(i like|i love|i enjoy|my favourite|my favorite)/i.test(t);
    c.push({ name: 'المعلومات الأربعة (اسم + شغل/دراسة + سكن + حاجة بتحبها)', ok: w >= 30 && w <= 70 && name && job && place && like,
      note: w + ' كلمة' + (name ? '' : ' · مفيش اسم') + (job ? '' : ' · مفيش شغل أو دراسة') + (place ? '' : ' · مفيش مكان سكن') + (like ? '' : ' · مفيش حاجة بتحبها') });
    var greet = /^(hello|hi|good\s+(morning|evening))/i.test(t);
    var close = /(thanks|thank you|bye|goodbye|see you)/i.test(t);
    var sentences = t.split(/[.!?]+/).filter(function (s) { return s.trim().length > 2; }).length;
    c.push({ name: 'بداية وختام بسيطين، وفقرتين على الأقل', ok: greet && close && sentences >= 4,
      note: (greet ? '' : 'مفيش بداية · ') + (close ? '' : 'مفيش ختام · ') + sentences + ' جملة' });
    var hits = 0;
    if (/\b(am|is|are)\b/i.test(t)) hits++;
    if (/\b(have|has)\s+got\b/i.test(t) || /\bhave\b/i.test(t)) hits++;
    if (/\b(i|we|they|he|she)\s+\w+(s)?\b/i.test(t)) hits++;
    if (/\bcan\b/i.test(t)) hits++;
    c.push({ name: 'تراكيب أساسية (اتنين على الأقل)', ok: hits >= 2, note: hits + ' تراكيب' });
    var stops = (t.match(/[.!?]/g) || []).length;
    c.push({ name: 'إنجليزي ونهايات جمل واضحة', ok: !ar && stops >= 3, note: (ar ? 'فيه حروف عربية · ' : '') + (stops >= 3 ? '' : 'أقل من ٣ جمل منقوطة · ') + stops + ' نهاية' });
    var met = c.filter(function (x) { return x.ok; }).length;
    return { pct: Math.round(met / c.length * 100), met: met, total: c.length, words: w, criteria: c };
  }
  window.A1_WRITE = { prompt: PROMPT, score: score, words: words };
})();
