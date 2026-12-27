/* A1 stage test configuration. Loads after the A1 data files and before stage-test.js.
   A1 is a gated stage from now on: the certificate opens only after 70 percent on the paper and
   60 percent on the writing task, exactly like B1. */
window.IUA_GATED = (window.IUA_GATED || ['B1']);
if (window.IUA_GATED.indexOf('A1') < 0) window.IUA_GATED.push('A1');

var A1_CFG = {
  level: 'A1',
  slug: 'english-from-zero',
  passKey: 'iua-stage-pass-english-from-zero-a1',
  lastKey: 'iua-stage-lastpaper-english-from-zero-a1',
  title: 'امتحان المرحلة الأولى (A1)',
  subtitle: '٤٠ سؤال · نصّين للقراءة ومقاطع استماع · مهمة كتابة · للنجاح لازم ٧٠٪ في الاختيار و٦٠٪ في الكتابة · كل محاولة بنصوص وأسئلة مختلفة',
  fabText: '📝 امتحان المرحلة الأولى',
  plan: { grammar: 15, vocab: 10, reading: 10, listening: 5 },
  bank: window.A1_BANK || { grammar: [], vocab: [] },
  read: window.A1_READ || { passages: {}, items: [] },
  listen: window.A1_LISTEN || [],
  write: window.A1_WRITE || null
};
window.IUA_STAGE_CFG = A1_CFG;
window.IUA_STAGES = window.IUA_STAGES || [];
if (!window.IUA_STAGES.some(function (c) { return c.level === A1_CFG.level; })) window.IUA_STAGES.push(A1_CFG);
