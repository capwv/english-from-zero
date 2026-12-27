var CURRICULUM = window.CURRICULUM || [];
window.CURRICULUM = CURRICULUM;
/* B1 rebuild — unit 2, second half: reading, writing, speaking.
   Same schema as unit 1. ids prefixed b1u2- so they never collide with b1-* lessons. */
CURRICULUM.push(
{
 "id": "b1u2-read",
 "level": "B1",
 "skill": "reading",
 "nav": "قراءة: إيميل بقى مشكلة",
 "title": "📖 قراءة: إيميل واحد حوّل شغل أسبوع",
 "subtitle": "نص عن إيميل خرج عن السيطرة — وإيه اللي كان لازم يحصل بدل كده",
 "blocks": [
  { "type": "p", "text": "النص ده عن حاجة بتحصل في كل مكتب: إيميل واحد بيتبعت لخمسة أشخاص، وكل واحد بيرد على الكل، وبعد أسبوع مبقاش حد عارف مين المسؤول عن إيه. اقرأه مرة بسرعة، وبعدين اقرأه تاني وإنت بتدوّر على السبب الحقيقي." },
  { "type": "p", "ltr": true, "text": "On Monday, Rania sent one email to five colleagues asking for the revised printing cost. By Wednesday, the thread had forty-one messages. Nobody had sent the cost. Two people had sent their opinion about the supplier, one had asked who owned the file, and one had replied to everybody with a single word: noted.\n\nThe problem was not that people were lazy. The problem was that the email asked five people at once, so each of them assumed somebody else would answer. Nobody was named as the owner, and there was no time in the message. When Rania finally wrote a second email on Thursday, she named one person, asked for one number, and gave one deadline: Thursday at four. She had the cost by half past three.\n\nWhat she changed is now the rule in that office. One email, one question, one named person, one time. If the answer needs three people, the email says who is doing what and who is only reading. And nobody replies to everybody to say noted." },
  { "type": "h", "text": "كلمات وجُمل من النص" },
  { "type": "ex", "items": [
    ["the thread had forty-one messages", "الإيميل بقى ٤١ رسالة"],
    ["assumed somebody else would answer", "افتكر إن حد تاني هيرد"],
    ["nobody was named as the owner", "محدش كان محدد إنه المسؤول"],
    ["one deadline: Thursday at four", "ميعاد واحد: الخميس الساعة ٤"],
    ["who is only reading", "مين بس بيقرا ومش مسؤول"]
  ] },
  { "type": "note", "text": "لاحظ إن الكاتب مبيقولش إن الناس كسالى. بيقول السبب بدقة: الإيميل طلب من خمسة في نفس الوقت، فكل واحد افترض إن حد تاني هيرد. ده أسلوب كتابة تحليلية: تنفي التفسير السهل وتشرح السبب الحقيقي." },
  { "type": "h", "text": "إشارات تربط الأفكار" },
  { "type": "list", "items": [
    "The problem was not that ... The problem was that ... = المشكلة مش إن... المشكلة إن",
    "What she changed is now the rule = اللي غيّرته بقى هو القاعدة",
    "If the answer needs three people, ... = لو الإجابة محتاجة تلاتة، ...",
    "by half past three = قبل الساعة ٣:٣٠"
  ] }
 ],
 "quiz": [
  { "q": "Why did nobody send the cost by Wednesday?", "options": [ {"text": "Because the supplier was late"}, {"text": "Because the email asked five people at once, so each assumed someone else would answer"}, {"text": "Because Rania was on holiday"}, {"text": "Because the file was lost"} ], "answer": 1, "explain": "النص بينفي الكسل ويقول السبب: طلب من خمسة في نفس الوقت، ومحدش كان محدد كمسؤول." },
  { "q": "What did Rania change in her second email?", "options": [ {"text": "She sent it to more people"}, {"text": "She named one person, asked one number and gave one deadline"}, {"text": "She called the supplier herself"}, {"text": "She cancelled the order"} ], "answer": 1, "explain": "one email, one question, one named person, one time." },
  { "q": "When did she get the cost?", "options": [ {"text": "Thursday at four"}, {"text": "Wednesday evening"}, {"text": "Thursday at half past three"}, {"text": "Monday morning"} ], "answer": 2, "explain": "She had the cost by half past three — يعني قبل الميعاد بنص ساعة." },
  { "q": "What does the text say about the reply «noted»?", "options": [ {"text": "It is the best way to confirm"}, {"text": "Nobody should reply to everybody to say noted"}, {"text": "It solves the problem quickly"}, {"text": "It is required in formal email"} ], "answer": 1, "explain": "And nobody replies to everybody to say noted — النص بيرفض الأسلوب ده." },
  { "q": "The tone of the text is ___.", "options": [ {"text": "angry at the colleagues"}, {"text": "analytical and practical"}, {"text": "funny and personal"}, {"text": "official and cold"} ], "answer": 1, "explain": "بيعرض المشكلة والسبب والحل بدون لوم شخصي." },
  { "q": "What is the main idea?", "options": [ {"text": "Emails are a waste of time"}, {"text": "A clear owner, one question and one time get answers"}, {"text": "Managers should answer every email"}, {"text": "Printing costs are hard to calculate"} ], "answer": 1, "explain": "الفكرة الأساسية هي القاعدة اللي طلعت من الموقف: مالك واضح، سؤال واحد، وميعاد واحد." }
 ],
 "exercises": [
  { "task": "اكتب في ٣ جُمل إيميل بديل لرانية: سؤال واحد، شخص واحد بالاسم، وميعاد واحد.",
   "hint": "ابدأ بـ Could you، واذكر الرقم المطلوب، وبعده الميعاد.",
   "code": "Subject: Revised printing cost — needed today at 4\n\nDear Karim,\nCould you send me the revised printing cost for the 200 local units? I need the final number by four today, and I will confirm it with the client tonight.\nBest regards,\nRania",
   "why": "سؤال واحد، شخص واحد، ميعاد واحد. والموضوع في العنوان بيقول إيه المطلوب وإمتى." }
 ]
},
{
 "id": "b1u2-write",
 "level": "B1",
 "skill": "writing",
 "nav": "كتابة: إيميل اعتذار رسمي",
 "title": "✍️ كتابة: إيميل اعتذار عن تأخير",
 "subtitle": "اعتذار + ميعاد جديد + إجراء واحد — من غير مبالغة ومن غير أعذار",
 "blocks": [
  { "type": "p", "text": "إيميل الاعتذار في الشغل مش رسالة اعتذار شخصية. العميل مش عايز يعرف إنك زعلان، عايز يعرف ٣ حاجات: إنك فاهم المشكلة، إمتى هتتحل، وإيه اللي هيمنع تكرارها. أي كلام زيادة بيضعّف الرسالة." },
  { "type": "h", "text": "الهيكل: ٤ أجزاء" },
  { "type": "table", "head": ["الجزء", "اللي بتقوله", "مثال"], "rows": [
    ["١. الافتتاحية", "شكر أو تعارف قصير", "Dear Mr. Hassan,"],
    ["٢. الاعتذار + المشكلة", "قول المشكلة بصراحة من غير تبرير", "I am writing to apologise for the delay with your order."],
    ["٣. الميعاد الجديد + الإجراء", "تاريخ محدد + خطوة واحدة", "The new delivery date is Thursday the 14th, and I have asked the supplier to confirm the slot in writing."],
    ["٤. الختام", "إشارة للمتابعة + اسمك", "I will call you on Wednesday to confirm. Best regards, Karim"]
  ] },
  { "type": "note", "warn": true, "text": "متكتبش «I am sorry for any inconvenience» لوحدها. دي جملة بتتقال في كل إيميل ومبقاش ليها معنى. العميل بيسأل: إمتى؟ مين؟ إيه اللي هيتغير؟ لو مش قادر تجاوب على التلاتة، متبعتش الإيميل لسه." },
  { "type": "h", "text": "جُمل بتنفع فعلًا" },
  { "type": "ex", "items": [
    ["I am writing to apologise for the delay with your order.", "بكتب أعتذر عن تأخير الطلب"],
    ["I understand that this caused a problem for your team.", "فاهم إن ده عمل مشكلة لفريقك"],
    ["The new delivery date is Thursday the 14th.", "ميعاد التسليم الجديد هو الخميس ١٤"],
    ["I have asked the supplier to confirm the slot in writing.", "طلبت من المورد يأكد الموعد كتابة"],
    ["I will call you on Wednesday to confirm that everything has moved.", "هكلمك الأربع أتأكد إن كل حاجة اتحركت"]
  ] },
  { "type": "h", "text": "الشرط التاني في الاعتذار" },
  { "type": "p", "text": "لو عايز تقول «لو كنا راجعنا الجدول بدري، كنا بلّغناك قبل الويك إند»، ده مكان الشرط التاني بالظبط: `If we had checked the printing schedule earlier, we would have told you before the weekend`. لاحظ إن الحدث اللي فات بياخد had + التصريف التالت، لأن الاعتذار دايمًا عن حاجة حصلت خلاص." },
  { "type": "list", "items": [
    "If we had checked the schedule earlier, we would have told you. = لو كنا راجعنا الجدول بدري، كنا بلّغناك",
    "Although the delay was not planned, it was our responsibility. = مع إن التأخير مكانش مخطط، كان مسؤوليتنا",
    "We have changed the process so that it does not happen again. = غيّرنا الإجراء عشان متتكررش"
  ] }
 ],
 "quiz": [
  { "q": "إيه أهم ٣ حاجات في إيميل الاعتذار الرسمي؟", "options": [ {"text": "اعتذار طويل + شرح الأسباب بالتفصيل + وعد عام"}, {"text": "إنك فاهم المشكلة + الميعاد الجديد + إجراء واحد"}, {"text": "اعتذار + خصم في السعر + رقم موبايل"}, {"text": "شرح الأسباب + لوم المورد + طلب مهلة"} ], "answer": 1, "explain": "العميل محتاج: فاهمني، إمتى، وإيه اللي هيتغير." },
  { "q": "أنهي جملة أضعف في إيميل اعتذار؟", "options": [ {"text": "I am writing to apologise for the delay with your order."}, {"text": "I am sorry for any inconvenience."}, {"text": "The new delivery date is Thursday the 14th."}, {"text": "I have asked the supplier to confirm the slot in writing."} ], "answer": 1, "explain": "جملة عامة من غير ميعاد ولا إجراء، ومش بتضيف معلومة." },
  { "q": "«لو كنا راجعنا الجدول بدري، كنا بلّغناك» بالإنجليزي:", "options": [ {"text": "If we checked the schedule earlier, we would tell you."}, {"text": "If we had checked the schedule earlier, we would have told you."}, {"text": "If we would check the schedule earlier, we told you."}, {"text": "If we have checked the schedule earlier, we tell you."} ], "answer": 1, "explain": "حدث ماضي مش حصل + نتيجة ماضية: if + had + التصريف التالت، وwould have + التصريف التالت." },
  { "q": "«رُوجعت بمعايير شكلية» بتعني إن الكتابة:", "options": [ {"text": "اتصححت لغويًا بالكامل"}, {"text": "اتفحصت معايير واضحة زي الطول والتنظيم والتراكيب، مش تصحيح لغوي"}, {"text": "اترفضت"}, {"text": "اتكتبت بالعربي"} ], "answer": 1, "explain": "التقييم الشكلي بيفحص حاجات قابلة للقياس، ومش بديل عن تصحيح مدرّس." },
  { "q": "إمتى تستخدم I have asked بدل I asked؟", "options": [ {"text": "لما الإجراء حصل ومازال له أثر دلوقتي"}, {"text": "لما الإجراء حصل من سنين"}, {"text": "لما هتعمله بكرة"}, {"text": "مفيش فرق خالص"} ], "answer": 0, "explain": "المضارع التام بيربط حدث ماضي بنتيجة موجودة دلوقتي: طلبت منه، والطلب لسه قايم." },
  { "q": "أنهي ترتيب أضعف؟", "options": [ {"text": "اعتذار → ميعاد → إجراء → ختام"}, {"text": "شرح الأسباب الطويلة → اعتذار → وعد عام"}, {"text": "شكر → اعتذار → ميعاد → ختام"}, {"text": "اعتذار → إجراء → ميعاد → ختام"} ], "answer": 1, "explain": "الشرح الطويل قبل الاعتذار والوعد العام بيخلّي الرسالة ضعيفة ومبهمة." }
 ],
 "exercises": [
  { "task": "اكتب إيميل اعتذار رسمي (٨٠ لـ ١٤٠ كلمة) لعميل عن تأخير أسبوع: اعتذار واضح، الميعاد الجديد، إجراء واحد، وختام رسمي.",
   "hint": "٤ فقرات قصيرة: افتتاحية، اعتذار ومشكلة، ميعاد وإجراء، ختام. وحط تاريخ محدد بالظبط.",
   "code": "Dear Mr. Hassan,\n\nI am writing to apologise for the delay with your order. I am sorry that we missed the date we agreed, and I understand that this caused a problem for your team.\n\nIf we had checked the printing schedule earlier, we would have told you before the weekend. The new delivery date is Thursday the 14th, and I have asked the supplier to confirm the slot in writing.\n\nAlthough the delay was not planned, it was our responsibility. I will call you on Wednesday to confirm that everything has moved, so that we do not repeat the problem.\n\nBest regards,\nKarim",
   "why": "٤ فقرات، اعتذار صريح، ميعاد محدد، إجراء واحد (تأكيد المورد كتابة)، وختام رسمي بالاسم. والشرط التاني مستخدم صح: had checked + would have told." }
 ]
},
{
 "id": "b1u2-speak",
 "level": "B1",
 "skill": "speaking",
 "nav": "كلام: اشرح مشكلة في دقيقة",
 "title": "🗣️ كلام: اشرح مشكلة في ٦٠ ثانية",
 "subtitle": "مشكلة، سبب، حل، وميعاد — بالترتيب ده",
 "blocks": [
  { "type": "p", "text": "لما مديرك يسألك «إيه اللي حصل؟» في الممر، عندك ٦٠ ثانية. اللي بيسمع محتاج يعرف ٤ حاجات بالترتيب: المشكلة إيه، السبب إيه، الحل إيه، وإمتى. اللي بيبدأ بالتفاصيل بيخسر اللي بيسمعه في أول ١٠ ثواني." },
  { "type": "h", "text": "الترتيب: ٤ خطوات" },
  { "type": "table", "head": ["الخطوة", "بتقول إيه", "الجملة"], "rows": [
    ["١. المشكلة", "في جملة واحدة", "The delivery has moved from the 10th to the 18th."],
    ["٢. السبب", "بدون لوم، بالوقائع", "The printing supplier moved our slot."],
    ["٣. الحل", "خطوة عملية واحدة أو اتنين", "We can print the first 200 units locally."],
    ["٤. الميعاد", "وقت محدد", "I will have the revised cost before five today."]
  ] },
  { "type": "note", "text": "لاحظ إن كل جملة قصيرة وبتبدأ بالفاعل. في الكلام مش محتاج جُمل طويلة: `The delivery has moved to the 18th` أقوى من `I would like to inform you that unfortunately the delivery date has been changed`. الأولى بتوصّل، والتانية بتشتت." },
  { "type": "h", "text": "جُمل تبدأ بيها في أي مشكلة" },
  { "type": "list", "items": [
    "There is a problem with the printing slot, and here is what I know.",
    "The short version: the delivery moved to the 18th.",
    "Two things changed: the supplier's slot, and the local printing cost.",
    "What I need from you: one decision about the extra cost."
  ] },
  { "type": "h", "text": "تمرين النطق" },
  { "type": "speak", "items": [
    { "en": "The delivery has moved from the 10th to the 18th.", "ar": "التسليم اتحرك من ١٠ لـ ١٨" },
    { "en": "The printing supplier moved our slot, and I found out this morning.", "ar": "المورد حرّك الموعد، وعرفت النهاردة الصبح" },
    { "en": "We can print the first two hundred units locally.", "ar": "ينفع نطبع أول ٢٠٠ نسخة محليًا" },
    { "en": "It costs about eight per cent more on those units.", "ar": "بيكلف حوالي ٨٪ زيادة على النسخ دي" },
    { "en": "I will have the revised cost before five today.", "ar": "هيكون معايا التكلفة المعدّلة قبل ٥ النهاردة" },
    { "en": "What I need from you is one decision about the extra cost.", "ar": "اللي محتاجه منك قرار واحد بخصوص التكلفة الزيادة" }
  ] }
 ],
 "quiz": [
  { "q": "إيه أول حاجة تقولها لما تشرح مشكلة في ٦٠ ثانية؟", "options": [ {"text": "التفاصيل الكاملة من الأول"}, {"text": "المشكلة في جملة واحدة"}, {"text": "اعتذار طويل"}, {"text": "شرح الأسباب بالترتيب"} ], "answer": 1, "explain": "ابدأ بالمشكلة في جملة واحدة، وبعدين السبب والحل والميعاد." },
  { "q": "«The short version: the delivery moved to the 18th» بتستخدمها عشان:", "options": [ {"text": "تطول الكلام"}, {"text": "تلخّص المشكلة بسرعة قبل التفاصيل"}, {"text": "تعتذر"}, {"text": "تسأل سؤال"} ], "answer": 1, "explain": "The short version = الخلاصة في سطر قبل التفاصيل." },
  { "q": "أنهي جملة أوضح في الكلام؟", "options": [ {"text": "I would like to inform you that unfortunately the delivery date has been changed."}, {"text": "The delivery has moved to the 18th."}, {"text": "As you may already know, there are certain issues."}, {"text": "It is what it is."} ], "answer": 1, "explain": "جملة قصيرة بفاعل واضح وفعل واضح. الطويلة بتشتت اللي بيسمع." },
  { "q": "إيه آخر حاجة لازم تقولها في الـ٦٠ ثانية؟", "options": [ {"text": "شكر وختام"}, {"text": "الميعاد المحدد أو القرار المطلوب"}, {"text": "قصة المشكلة من أولها"}, {"text": "لوم المورد"} ], "answer": 1, "explain": "اللي بيسمع محتاج يعرف: إمتى، أو إيه القرار المطلوب منه." },
  { "q": "«What I need from you: one decision about the extra cost» بتعمل إيه؟", "options": [ {"text": "بتخلي الطلب واضح ومحدد"}, {"text": "بتعتذر عن المشكلة"}, {"text": "بتشرح السبب"}, {"text": "بتلغي المشكلة"} ], "answer": 0, "explain": "بتحدد المطلوب بالظبط، فاللي بيسمع يعرف يرد على إيه." }
 ],
 "exercises": [
  { "task": "سجّل نفسك بصوت عالي وإنت بتشرح مشكلة حصلت لك فعلًا (تأخير، ملف ضاع، ميعاد اتغيّر) في ٤ جُمل: المشكلة، السبب، الحل، الميعاد. اسمع التسجيل، وامسح الجُمل الطويلة.",
   "hint": "خد ٤ سطور بس. كل سطر جملة واحدة. لو السطر بقى أطول من ١٢ كلمة، قصّره.",
   "code": "1) The report will be two days late.\n2) The finance team sent the numbers on Monday evening, not Friday.\n3) I can send a draft with last month's numbers today.\n4) You will have the final version by Thursday at noon.",
   "why": "٤ جُمل، كل واحدة وظيفة واحدة: المشكلة، السبب، الحل، الميعاد. ده اللي بيتقال في ٦٠ ثانية." }
 ]
}
);
