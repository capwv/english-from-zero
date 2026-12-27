/* A2 stage test configuration. Loads after the A2 data files and before stage-test.js.
   A2 is a gated stage: the certificate opens only after 70 percent on the paper and 60 percent on
   the writing task, the same rule as A1 and B1. */
window.IUA_GATED = (window.IUA_GATED || ['B1']);
if (window.IUA_GATED.indexOf('A2') < 0) window.IUA_GATED.push('A2');

var A2_CFG = {
  level: 'A2',
  slug: 'english-from-zero',
  passKey: 'iua-stage-pass-english-from-zero-a2',
  lastKey: 'iua-stage-lastpaper-english-from-zero-a2',
  title: 'امتحان المرحلة الثانية (A2)',
  subtitle: '٤٠ سؤال · نصّين للقراءة ومقاطع استماع · مهمة كتابة · للنجاح لازم ٧٠٪ في الاختيار و٦٠٪ في الكتابة · كل محاولة بنصوص وأسئلة مختلفة',
  fabText: '📝 امتحان المرحلة الثانية',
  plan: { grammar: 15, vocab: 10, reading: 10, listening: 5 },
  bank: window.A2_BANK || { grammar: [], vocab: [] },
  read: window.A2_READ || { passages: {}, items: [] },
  listen: window.A2_LISTEN || [],
  write: window.A2_WRITE || null
};
window.IUA_STAGE_CFG = A2_CFG;
window.IUA_STAGES = window.IUA_STAGES || [];
if (!window.IUA_STAGES.some(function (c) { return c.level === A2_CFG.level; })) window.IUA_STAGES.push(A2_CFG);
