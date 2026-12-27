var CURRICULUM = window.CURRICULUM || [];
window.CURRICULUM = CURRICULUM;
/* B1 rebuild — unit 2: meetings, deadlines and old habits.
   Same schema as unit 1. ids prefixed b1u2- so they never collide with b1-* lessons. */
CURRICULUM.push(
{
 "id": "b1u2-grammar",
 "level": "B1",
 "skill": "core",
 "nav": "used to والماضي التام",
 "title": "📚 used to و would: الكلام عن زمان",
 "subtitle": "I used to work nights — والفرق بينه وبين I had worked",
 "blocks": [
  { "type": "p", "text": "لما تحكي عن حاجة كنت بتعملها زمان وبطّلت، الإنجليزي عنده كلمة مخصوصة: `used to`. ومش هي نفسها `I worked` — لأن `I worked` بتقول إنك اشتغلت، لكن `I used to work` بتقول إنها كانت عادة وبقت خلاص مش موجودة." },
  { "type": "h", "text": "التركيبة" },
  { "type": "table", "head": ["الجملة", "المعنى", "ملاحظة"], "rows": [
    ["I used to work nights.", "كنت بشتغل بالليل (وبطّلت)", "used to + المصدر"],
    ["I didn't use to drink coffee.", "مكانش عندي عادة القهوة", "في النفي: didn't use to (من غير d)"],
    ["Did you use to live in Cairo?", "كنت ساكن في القاهرة؟", "في السؤال: Did you use to"],
    ["There used to be a shop here.", "كان فيه محل هنا زمان", "مع there: there used to be"]
  ] },
  { "type": "note", "text": "خد بالك من الفرق ده، هو أكتر حاجة بتتلخبط: `I used to work late` = كنت بشتغل متأخر زمان. لكن `I'm used to working late` = أنا متعوّد على الشغل المتأخر (دلوقتي). التانية فيها am/be + used to + ing، ومعناها التعوّد مش الماضي." },
  { "type": "h", "text": "would للعادات في الحكايات" },
  { "type": "p", "text": "في الحكاية، لما تكرر عادة قديمة، تقدر تستخدم `would` بدل `used to`: `Every Friday he would bring cake to the office`. ده أسلوب حكاية أكتر منه كلام عادي. لكن فيه شرط: `would` بتشتغل مع الأفعال اللي فيها حركة أو تكرار، مش مع الأفعال اللي بتوصف حالة زي live و know و have." },
  { "type": "list", "items": [
    "When we were kids, we would play football after school. = كنا بنلعب كورة بعد المدرسة (حركة، صح)",
    "When we were kids, we would live near the sea. ❌ (الحالة بتاخد used to: we used to live near the sea)",
    "She would always call her mother on Sundays. = كانت دايمًا بتكلم مامتها يوم الحد (تكرار، صح)"
  ] },
  { "type": "h", "text": "الماضي التام: had + التصريف التالت" },
  { "type": "p", "text": "لما تحكي عن حدثين في الماضي، اللي حصل الأول بياخد `had + التصريف التالت`، واللي حصل بعده بياخد الماضي البسيط. الترتيب في الجملة مش مهم، اللي مهم مين حصل الأول." },
  { "type": "table", "rows": [
    ["By the time I arrived, the meeting had started.", "لما وصلت، كان الاجتماع بدأ خلاص"],
    ["She had sent the report before she left the office.", "كانت بعتت التقرير قبل ما تسيب المكتب"],
    ["I didn't laugh because I had heard the story before.", "مضحكتش لأني كنت سمعت الحكاية قبل كده"],
    ["Had you finished the numbers when the manager called?", "كنت خلصت الأرقام لما المدير كلمك؟"]
  ] },
  { "type": "note", "warn": true, "text": "أشهر غلطة: استخدام الماضي البسيط للحدثين. `When I arrived, the meeting started` معناها إنهم حصلوا في نفس اللحظة تقريبًا. لو عايز تقول إن الاجتماع كان بدأ قبلك، لازم `had started`." },
  { "type": "h", "text": "أخطاء بتتكرر" },
  { "type": "table", "rows": [
    ["I didn't used to like coffee.", "❌ غلط", "بعد didn't بنكتب use من غير d"],
    ["I didn't use to like coffee.", "✅ صح", "didn't use to"],
    ["I am used to work late.", "❌ غلط", "المعنى «متعوّد»: I am used to working late"],
    ["He would know the answer.", "❌ غلط", "know حالة، بتاخد used to: He used to know the answer"]
  ] }
 ],
 "quiz": [
  { "q": "اختار الصح: I ___ smoke, but I quit two years ago.",
   "options": [ {"text": "used to"}, {"text": "use to"}, {"text": "am used to"}, {"text": "was used"} ],
   "answer": 0,
   "explain": "عادة قديمة انتهت: used to + المصدر. و«am used to» معناها متعوّد دلوقتي، مش زمان." },
  { "q": "«I'm used to working late» معناها إيه؟",
   "options": [ {"text": "كنت بشتغل متأخر زمان وبطّلت"}, {"text": "أنا متعوّد على الشغل لحد متأخر"}, {"text": "هشتغل متأخر بكرة"}, {"text": "مش بحب الشغل المتأخر"} ],
   "answer": 1,
   "explain": "be used to + ing = متعوّد على حاجة في الوقت الحالي. الماضي بيكون used to + مصدر من غير be." },
  { "q": "When I was a child, we ___ near the sea.",
   "options": [ {"text": "would live"}, {"text": "used to live"}, {"text": "were used to live"}, {"text": "use to live"} ],
   "answer": 1,
   "explain": "live فعل حالة مش حركة متكررة، فمش بنستخدم معاه would في الحكاية. الصح used to live." },
  { "q": "كمّل: By the time I arrived, the meeting ___.",
   "options": [ {"text": "starts"}, {"text": "started"}, {"text": "had started"}, {"text": "has started"} ],
   "answer": 2,
   "explain": "الاجتماع بدأ قبل وصولك، فبياخد had + التصريف التالت. لو قلت started يبقى معناه إنهم بدأوا في نفس لحظة وصولك." },
  { "q": "أنهي جملة مكتوبة صح؟",
   "options": [ {"text": "She didn't used to like coffee."}, {"text": "She didn't use to like coffee."}, {"text": "She didn't used like coffee."}, {"text": "She not used to like coffee."} ],
   "answer": 1,
   "explain": "بعد didn't الفعل بيرجع للمصدر: use to. حرف الـ d بيفضل بس في الإثبات (used to)." },
  { "q": "«He would always bring cake on Fridays» معناها إيه؟",
   "options": [ {"text": "كان دايمًا بيجيب تورتة أيام الجمعة (عادة قديمة)"}, {"text": "هيجيب تورتة الجمعة الجاية"}, {"text": "ممكن يجيب تورتة الجمعة"}, {"text": "كان لازم يجيب تورتة كل جمعة"} ],
   "answer": 0,
   "explain": "would + مصدر في الحكاية = عادة قديمة متكررة، زي used to بالظبط في المعنى ده." }
 ],
 "exercises": [
  { "task": "حوّل الجمل دي لـ used to أو الماضي التام حسب المعنى: (1) كنت بلعب تنس زمان وبطّلت. (2) لما وصلت المحطة، القطر كان مشي.",
   "hint": "الجملة الأولى عادة قديمة، والتانية حدث سبق حدث تاني.",
   "code": "1) I used to play tennis.  /  I didn't use to play tennis.\n2) When I arrived at the station, the train had left.",
   "why": "الأولى عادة انتهت، فـ used to + مصدر. التانية فيها حدثين ماضيين، اللي حصل الأول بياخد had + التصريف التالت." }
 ]
},
{
 "id": "b1u2-vocab",
 "level": "B1",
 "skill": "core",
 "nav": "مصطلحات الاجتماعات والمواعيد",
 "title": "📚 الاجتماعات والمواعيد: أفعال بتغيّر المعنى",
 "subtitle": "put off / bring forward / call off / push back — والفرق بين on time و in time",
 "blocks": [
  { "type": "p", "text": "في الشغل، مش كل تأجيل زي التاني. الإنجليزي بيفرّق بين إنك تأجّل حاجة، أو تقدّمها، أو تلغيها خالص. الأربعة دول هتلاقيهم في كل إيميل شغل تقريبًا." },
  { "type": "h", "text": "أفعال المواعيد" },
  { "type": "table", "head": ["التعبير", "المعنى", "مثال"], "rows": [
    ["put off", "يأجّل", "We put off the meeting until Thursday."],
    ["bring forward", "يقدّم (يخليها أبكر)", "Can we bring the meeting forward to nine?"],
    ["push back", "يأجّل لوقت متأخر", "They pushed the deadline back by a week."],
    ["call off", "يلغي خالص", "The client called off the workshop."],
    ["run late", "يتأخر عن ميعاده", "The call is running late by ten minutes."],
    ["catch up", "يتابع اللي فاته", "Let's catch up on the numbers tomorrow."]
  ] },
  { "type": "note", "text": "لاحظ الفرق: `bring forward` = أبكر، `push back` و `put off` = أبعد. `call off` = مفيش اجتماع خلاص. لو قلت للعميل bring forward وهو فاهمها تأجيل، هتضيّع يوم شغل." },
  { "type": "h", "text": "on time ولا in time؟" },
  { "type": "list", "items": [
    "on time = في الميعاد بالظبط، مش متأخر: The meeting started on time at nine.",
    "in time = قبل ما يحصل حاجة، في الوقت المناسب: The report arrived just in time for the meeting. (قبل بداية الاجتماع بلحظات)",
    "just in time = في آخر لحظة وقبل ما يفوت الوقت"
  ] },
  { "type": "h", "text": "تركيبات ثابتة مع deadline" },
  { "type": "table", "rows": [
    ["meet a deadline", "تسلّم في الميعاد", "We met the deadline with two days to spare."],
    ["miss a deadline", "تفوّت الميعاد", "We missed the deadline because of the printing delay."],
    ["set a deadline", "تحدد ميعاد نهائي", "The client set a deadline of 30 June."],
    ["extend a deadline", "تمدّد الميعاد", "They extended the deadline by one week."],
    ["a tight deadline", "ميعاد ضيّق", "It's a tight deadline, so start today."]
  ] },
  { "type": "note", "warn": true, "text": "`meet a deadline` مش معناها تقابل حد. معناها تسلّم في الميعاد. وفي المقابل `meet a client` معناها تقابل عميل. الفعل واحد، اللي بيغيّر المعنى هو الكلمة اللي بعده." },
  { "type": "h", "text": "جُمل جاهزة للإيميل" },
  { "type": "ex", "items": [
    ["Could we push the meeting back to Thursday morning?", "ينفع نأجّل الاجتماع لصبح الخميس؟"],
    ["I'm afraid we have to call off Friday's session.", "للأسف لازم نلغي جلسة الجمعة."],
    ["I'll get back to you with the numbers by Sunday.", "هرد عليك بالأرقام يوم الحد."],
    ["Just to confirm, the deadline is still 30 June.", "للتأكيد بس، الميعاد النهائي لسه ٣٠ يونيو."]
  ] }
 ],
 "quiz": [
  { "q": "The client was ill, so we ___ the meeting until Thursday.",
   "options": [ {"text": "put off"}, {"text": "put on"}, {"text": "put up"}, {"text": "put in"} ],
   "answer": 0,
   "explain": "put off = أجّل. put on معناها يلبس أو يشغّل، وملهاش علاقة بالمواعيد." },
  { "q": "«Can we bring the meeting forward to nine?» معناها إيه؟",
   "options": [ {"text": "ينفع نأجّل الاجتماع لتسعة بعد ما كان أبكر"}, {"text": "ينفع نقدّم الاجتماع لتسعة، يعني يبدأ أبكر"}, {"text": "ينفع نلغي الاجتماع الساعة تسعة"}, {"text": "ينفع ننقل الاجتماع لمكان تاني"} ],
   "answer": 1,
   "explain": "bring forward = يقدّم لوقت أبكر. عكسها push back." },
  { "q": "We need more data, so let's ___ the deadline by a week.",
   "options": [ {"text": "push back"}, {"text": "bring forward"}, {"text": "call off"}, {"text": "catch up"} ],
   "answer": 0,
   "explain": "محتاجين وقت أكتر، فبنأجّل الميعاد: push back by a week. bring forward كانت هتخليه أبكر، وده عكس اللي محتاجينه." },
  { "q": "The workshop is cancelled completely. الأفضل تقول:",
   "options": [ {"text": "We put off the workshop."}, {"text": "We called off the workshop."}, {"text": "We pushed back the workshop."}, {"text": "We ran late for the workshop."} ],
   "answer": 1,
   "explain": "call off = إلغاء نهائي. put off و push back معناهم تأجيل، يعني هتحصل بعدين." },
  { "q": "The report arrived just ___ for the meeting: it reached us two minutes before it started.",
   "options": [ {"text": "on time"}, {"text": "in time"}, {"text": "at time"}, {"text": "by time"} ],
   "answer": 1,
   "explain": "in time = قبل ما يحصل حاجة في الوقت المناسب. on time معناها في الميعاد المحدد بالظبط، من غير تأخير." },
  { "q": "«We met the deadline» معناها إيه؟",
   "options": [ {"text": "قابلنا العميل في الميعاد"}, {"text": "سلّمنا في الميعاد المحدد"}, {"text": "فوّتنا الميعاد"}, {"text": "مدّدنا الميعاد"} ],
   "answer": 1,
   "explain": "meet a deadline = تسلّم في الميعاد. لو عايز تقول قابلت حد، الفعل meet + شخص: I met the client." }
 ],
 "exercises": [
  { "task": "اكتب إيميل قصير (٣ جُمل) للعميل: الاجتماع اتأجل للخميس، والتقرير هيتسلّم قبل الميعاد، وهتأكد الأرقام وترد عليه.",
   "hint": "استخدم put off أو push back، وmeet the deadline، وget back to you.",
   "code": "Dear Sara,\nI'm afraid we have to push Thursday's meeting back to Monday because the data is not final yet. We will still meet the deadline for the report, and I will get back to you with the final numbers by Sunday.\nBest regards,\nKarim",
   "why": "push back للتأجيل، meet the deadline للتسليم في الميعاد، get back to you للرد بعدين. الجُمل قصيرة ورسمية من غير عامية." }
 ]
},
{
 "id": "b1u2-listen",
 "level": "B1",
 "skill": "listening",
 "nav": "استماع: تأجيل اجتماع",
 "title": "🎧 استماع: مكالمة تأجيل اجتماع",
 "subtitle": "نادية وكريم بيتفقوا على ميعاد جديد — ومعاها ٤ أسئلة فهم",
 "blocks": [
  { "type": "p", "text": "اسمع المحادثة الأول من غير ما تقرا، وحاول تمسك ٣ حاجات: مين اتأخر، إمتى الميعاد الجديد، وإيه اللي محتاج يخلص قبل الاجتماع. بعد كده اسمعها تاني وإنت بتقرا." },
  { "type": "dialogue", "lines": [
    { "who": "Nadia", "en": "Karim, we have a problem with Thursday's meeting. The finance team can't make it.", "ar": "كريم، عندنا مشكلة في اجتماع الخميس. فريق المالية مش هيعرف يجي." },
    { "who": "Karim", "en": "Can we bring it forward to Wednesday morning?", "ar": "ينفع نقدّمه لصبح الأربع؟" },
    { "who": "Nadia", "en": "Wednesday is too tight. I still don't have the revised cost.", "ar": "الأربع ضيّق أوي. لسه معايا التكلفة المعدّلة." },
    { "who": "Karim", "en": "Then let's push it back to Monday. That gives us the weekend to finish the numbers.", "ar": "يبقى نأجّله للتنين. كده عندنا الويك إند نخلّص الأرقام." },
    { "who": "Nadia", "en": "Monday works. But the client asked for the report by Sunday, so we can't miss that deadline.", "ar": "التنين مناسب. بس العميل طلب التقرير يوم الحد، فمينفعش نفوّت الميعاد ده." },
    { "who": "Karim", "en": "I'll send the revised cost tonight, and I'll get back to you tomorrow with the final version.", "ar": "هبعت التكلفة المعدّلة النهاردة بالليل، وهرد عليك بكرة بالنسخة النهائية." },
    { "who": "Nadia", "en": "Perfect. And please call off the room booking for Thursday.", "ar": "تمام. ولو سمحت الغي حجز القاعة بتاع الخميس." },
    { "who": "Karim", "en": "Already done. I'll confirm everything in an email so we both have it in writing.", "ar": "عملتها خلاص. هأكد كل حاجة في إيميل عشان تبقى مكتوبة عندنا إحنا الاتنين." }
  ] },
  { "type": "ex", "items": [
    ["can't make it", "مش هيعرف يجي"],
    ["bring it forward", "يقدّمه لوقت أبكر"],
    ["too tight", "ضيّق أوي (مفيش وقت كافي)"],
    ["push it back", "يأجّله لوقت متأخر"],
    ["miss the deadline", "يفوّت الميعاد"],
    ["call off", "يلغي"],
    ["in writing", "مكتوب"]
  ] },
  { "type": "note", "text": "لاحظ إن كريم بيقترح، ونادية بترفض بهدوء («Wednesday is too tight») وبعدين بتوافق على بديل («Monday works»). ده أسلوب شغل محترم: ارفض الفكرة، مش الشخص، واقترح بديل في نفس الجملة." }
 ],
 "quiz": [
  { "q": "ليه اجتماع الخميس اتغيّر؟",
   "options": [ {"text": "لأن فريق المالية مش هيعرف يجي"}, {"text": "لأن القاعة كانت محجوزة"}, {"text": "لأن العميل ألغى الاجتماع"}, {"text": "لأن كريم كان في أجازة"} ],
   "answer": 0,
   "explain": "نادية قالت في أول سطر: the finance team can't make it." },
  { "q": "إمتى الميعاد الجديد اللي اتفقوا عليه؟",
   "options": [ {"text": "الأربع الصبح"}, {"text": "الخميس زي ما هو"}, {"text": "التنين"}, {"text": "الحد"} ],
   "answer": 2,
   "explain": "كريم اقترح التنين (let's push it back to Monday) ونادية وافقت: Monday works." },
  { "q": "إيه الحاجة اللي مينفعش تفوت؟",
   "options": [ {"text": "حجز القاعة"}, {"text": "تقرير العميل يوم الحد"}, {"text": "اجتماع فريق المالية"}, {"text": "إيميل التأكيد"} ],
   "answer": 1,
   "explain": "نادية: the client asked for the report by Sunday, so we can't miss that deadline." },
  { "q": "كريم هيبعت إيه النهاردة بالليل؟",
   "options": [ {"text": "التكلفة المعدّلة"}, {"text": "حجز القاعة"}, {"text": "تقرير العميل"}, {"text": "إيميل الإلغاء"} ],
   "answer": 0,
   "explain": "قال: I'll send the revised cost tonight. النسخة النهائية هتتبعت بكرة." }
 ],
 "exercises": [
  { "task": "اكتب ٤ جُمل تحكي فيها اللي حصل في المكالمة، كأنك بتبلّغ مديرك. استخدم bring forward أو push back، وmiss the deadline، وcall off.",
   "hint": "ابدأ بالنتيجة: الميعاد اتغيّر، وبعدين السبب، وبعدين اللي هيحصل بعد كده.",
   "code": "We pushed Thursday's meeting back to Monday because the finance team could not attend. Nadia will finish the revised cost over the weekend, and we will still meet the client's Sunday deadline for the report. I called off the room booking for Thursday and confirmed everything by email.",
   "why": "الترتيب: القرار، السبب، اللي جاي، وبعدين التفاصيل الإدارية. كل جملة فيها فعل واضح وميعاد، وده اللي المدير محتاجه." }
 ]
}
);
