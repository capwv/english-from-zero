var CURRICULUM = window.CURRICULUM || [];
window.CURRICULUM = CURRICULUM;
/* B1 rebuild — unit 4, first half: decisions, obligation and proposals. */
CURRICULUM.push(
{
 "id": "b1u4-grammar",
 "level": "B1",
 "skill": "core",
 "nav": "الالتزام والاقتراح",
 "title": "📚 must وhave to وshould: مين لازم يعمل إيه",
 "subtitle": "فرق كبير بين «لازم» و«من الأفضل» — وده اللي بيمنع سوء الفهم في الشغل",
 "blocks": [
  { "type": "p", "text": "في الشغل، «لازم» مش كلمة واحدة. `must` و`have to` معناهم إلزام، و`should` معناها نصيحة. لو قلت لزميل `you must send it today`، ده أمر. ولو قلت `you should send it today`، ده رأي. الفرق صغير في الكلمات وكبير في الزعل." },
  { "type": "h", "text": "جدول الالتزام" },
  { "type": "table", "head": ["الصيغة", "المعنى", "مثال"], "rows": [
    ["must", "إلزام من المتكلم أو من قاعدة", "You must wear a badge in the warehouse."],
    ["have to", "إلزام من برّه (قانون، عميل، مدير)", "I have to send the report to the client by Friday."],
    ["don't have to", "مش لازم (مسموح تسيبها)", "You don't have to come on Saturday."],
    ["mustn't", "ممنوع (إلزام بالنفي)", "You mustn't share the client's prices."],
    ["should / shouldn't", "نصيحة", "You should call him before the meeting."],
    ["had better", "تحذير: أحسن تعملها وإلا فيه مشكلة", "You had better tell her today."]
  ] },
  { "type": "note", "warn": true, "text": "أخطر غلطة في الشغل: `don't have to` مش معناها `mustn't`. `You don't have to come` = مش لازم تيجي (لو حبيت تعالى). `You mustn't come` = ممنوع تيجي. لو بعتت التانية لعميل بالغلط، الرسالة بتبقى وقحة." },
  { "type": "h", "text": "المستقبل: will ولا going to ولا المضارع المستمر؟" },
  { "type": "table", "rows": [
    ["I will send it tomorrow.", "قرار اتاخد دلوقتي، أو وعد", "will + مصدر"],
    ["I am going to send it tomorrow.", "نية اتقررت قبل الكلام", "going to + مصدر"],
    ["I am sending it tomorrow at ten.", "ترتيب ثابت مع حد تاني", "مضارع مستمر + وقت"],
    ["The meeting starts at nine.", "جدول ثابت", "مضارع بسيط"]
  ] },
  { "type": "list", "items": [
    "I'll check the numbers and call you back. = هشوف الأرقام وأرد عليك (قرار دلوقتي)",
    "We're going to move the printing to the second supplier. = هننقل الطباعة (نية متقررة)",
    "I'm meeting the client at four tomorrow. = مقابل العميل بكرة الساعة ٤ (ترتيب ثابت)",
    "The quarter ends on 31 December. = الربع بيخلص ٣١ ديسمبر (جدول)"
  ] },
  { "type": "h", "text": "أخطاء بتتكرر" },
  { "type": "table", "rows": [
    ["You must to send it today.", "❌ غلط", "must + مصدر من غير to"],
    ["You mustn't come if you're busy.", "❌ غلط في المعنى", "المقصود: don't have to come"],
    ["I will meeting him tomorrow.", "❌ غلط", "I am meeting him / I will meet him"],
    ["He should to call her.", "❌ غلط", "should + مصدر من غير to"]
  ] }
 ],
 "quiz": [
  { "q": "The client asked for the report on Friday. ___ send it by then.",
   "options": [ {"text": "I must"}, {"text": "I have to"}, {"text": "I should"}, {"text": "I had better not"} ],
   "answer": 1, "explain": "الإلزام جاي من برّه (طلب العميل)، فـ have to أنسب من must اللي بتيجي من المتكلم." },
  { "q": "«You don't have to come on Saturday» معناها:",
   "options": [ {"text": "ممنوع تيجي السبت"}, {"text": "مش لازم تيجي السبت، ومسموح لو حبيت"}, {"text": "لازم تيجي السبت"}, {"text": "تيجي السبت بدري"} ],
   "answer": 1, "explain": "don't have to = مش إلزام. أما mustn't فمعناها ممنوع." },
  { "q": "أنهي جملة معناها «ممنوع»؟",
   "options": [ {"text": "You don't have to share the prices."}, {"text": "You mustn't share the prices."}, {"text": "You shouldn't share the prices."}, {"text": "You don't need to share the prices."} ],
   "answer": 1, "explain": "mustn't = ممنوع. وshouldn't نصيحة، وdon't have to مش إلزام." },
  { "q": "«I'm meeting the client at four tomorrow» بتعني:",
   "options": [ {"text": "ترتيب ثابت ومؤكد"}, {"text": "نية مش مؤكدة"}, {"text": "اقتراح"}, {"text": "شرط"} ], "answer": 0, "explain": "المضارع المستمر + وقت = ترتيب ثابت مع حد تاني." },
  { "q": "أنهي جملة نصيحة مش أمر؟",
   "options": [ {"text": "You must call him."}, {"text": "You have to call him."}, {"text": "You should call him."}, {"text": "Call him."} ],
   "answer": 2, "explain": "should = نصيحة. الباقي أوامر أو إلزام." },
  { "q": "«We're going to move the printing to the second supplier» معناها:",
   "options": [ {"text": "قرار اتاخد دلوقتي في اللحظة"}, {"text": "نية اتقررت قبل الكلام"}, {"text": "اقتراح للتفكير"}, {"text": "شرط مش حقيقي"} ], "answer": 1, "explain": "going to = نية أو خطة اتقررت قبل الكلام." }
 ],
 "exercises": [
  { "task": "اكتب ٤ جُمل لوضع شغلك: إلزام من عميل، شيء ممنوع، نصيحة لزميل، وترتيب ثابت في الأجندة.",
   "hint": "استخدم have to، mustn't، should، والمضارع المستمر.",
   "code": "I have to send the revised cost to the client by Friday.\nWe mustn't share the client's prices with the supplier.\nYou should call Karim before the meeting so he has the numbers.\nI'm meeting the supplier at ten on Monday.",
   "why": "كل جملة وظيفة مختلفة: إلزام خارجي، منع، نصيحة، وترتيب ثابت. ده الفرق اللي بيمنع سوء الفهم في الشغل." }
 ]
},
{
 "id": "b1u4-vocab",
 "level": "B1",
 "skill": "core",
 "nav": "لغة القرارات والمقترحات",
 "title": "📚 مقترح وقرار: الكلمات اللي بتحسم الاجتماع",
 "subtitle": "propose, suggest, agree, turn down, compromise — وإزاي تقول رأيك من غير ما تخاصم",
 "blocks": [
  { "type": "p", "text": "الاجتماعات بتحسم بكلمات قليلة: حد بيقترح، حد بيسأل، حد بيوافق، وحد بيرفض بلطف. لو عرفت الكلمات دي، هتقدر تشارك في أي اجتماع شغل من غير ما تقول جملة واحدة طويلة." },
  { "type": "h", "text": "أفعال القرار" },
  { "type": "table", "head": ["الفعل", "المعنى", "مثال"], "rows": [
    ["propose", "يقترح (رسمي)", "I propose that we move the deadline to the 20th."],
    ["suggest", "يقترح (أقل رسمية)", "I suggest we try the second supplier first."],
    ["agree / accept", "يوافق", "We agreed on a four-month price."],
    ["turn down / reject", "يرفض", "The client turned down the first offer."],
    ["compromise", "يوصل لحل وسط", "We compromised on eight per cent."],
    ["postpone", "يأجّل", "We postponed the decision to next week."],
    ["approve", "يوافق رسميًا", "The manager approved the extra cost."]
  ] },
  { "type": "note", "text": "`suggest` و`propose` ليهم قاعدة مهمة: بعدهم مبنستخدمش to مع الفعل. الصح: `I suggest we start` أو `I suggest starting`. الغلط الشائع: `I suggest to start`." },
  { "type": "h", "text": "جُمل بتخلي الرفض مؤدب" },
  { "type": "ex", "items": [
    ["I see your point, but I'm not sure it works for us.", "فاهم وجهة نظرك، بس مش متأكد إنها تناسبنا"],
    ["That could work, if we split the cost.", "ده ممكن يشتغل، لو قسمنا التكلفة"],
    ["I'd rather not commit to that today.", "أفضّل مألتزمش بكده النهاردة"],
    ["Can we park that and come back to it?", "ينفع نأجّل النقطة دي ونرجع لها؟"],
    ["Let's take it to the manager and decide on Monday.", "نرفعها للمدير ونقرر التنين"],
    ["We agreed on the price, but not on the delivery date.", "اتفقنا على السعر، مش على ميعاد التسليم"]
  ] },
  { "type": "h", "text": "كلمات بتظهر في كل مقترح" },
  { "type": "list", "items": [
    "option = اختيار من كذا",
    "trade-off = مقابل: حاجة تكسبها وحاجة تخسرها",
    "risk = خطر محتمل",
    "deadline = ميعاد نهائي",
    "owner = الشخص المسؤول عن التنفيذ",
    "on the table = مطروح للنقاش"
  ] },
  { "type": "note", "warn": true, "text": "في المقترح المكتوب، لازم تحدد `owner` و`deadline` لكل خطوة. المقترح من غير مالك وميعاد بيتحوّل لكلام نوايا، وبيتأجل تلقائيًا في أول اجتماع." }
 ],
 "quiz": [
  { "q": "أنهي جملة مكتوبة صح؟",
   "options": [ {"text": "I suggest to start with the second supplier."}, {"text": "I suggest we start with the second supplier."}, {"text": "I suggest starting to the second supplier."}, {"text": "I suggest we to start with the second supplier."} ],
   "answer": 1, "explain": "بعد suggest بنستخدم جملة كاملة (we start) أو ing، مش to + مصدر." },
  { "q": "«The client turned down the first offer» معناها:",
   "options": [ {"text": "العميل وافق على العرض"}, {"text": "العميل رفض العرض"}, {"text": "العميل أجّل العرض"}, {"text": "العميل طلب عرض تاني"} ],
   "answer": 1, "explain": "turn down = يرفض." },
  { "q": "«We compromised on eight per cent» معناها:",
   "options": [ {"text": "وصلنا لحل وسط عند ٨٪"}, {"text": "رفضنا ٨٪"}, {"text": "أجّلنا القرار"}, {"text": "وافقنا على ٨٪ من غير نقاش"} ],
   "answer": 0, "explain": "compromise = تنازل متبادل، يعني حل وسط." },
  { "q": "إيه أحسن طريقة ترفض بيها فكرة في اجتماع؟",
   "options": [ {"text": "That's a bad idea."}, {"text": "I see your point, but I'm not sure it works for us."}, {"text": "No."}, {"text": "We tried that and it failed, obviously."} ],
   "answer": 1, "explain": "بتعترف بوجهة النظر وتقول اعتراضك بهدوء، من غير لوم." },
  { "q": "«Can we park that and come back to it?» معناها:",
   "options": [ {"text": "خلاص نسيناها"}, {"text": "نأجّل النقطة دي ونرجع لها بعدين"}, {"text": "اتفقنا عليها"}, {"text": "ارفضها"} ],
   "answer": 1, "explain": "park = تسيبها مؤقتًا وترجع لها، مش ترفضها." },
  { "q": "إيه الحاجة اللي لازم تكون في أي مقترح مكتوب؟",
   "options": [ {"text": "كلام تحفيزي"}, {"text": "مالك لكل خطوة وميعاد"}, {"text": "رسم بياني"}, {"text": "توقيع المدير"} ],
   "answer": 1, "explain": "owner + deadline، وإلا المقترح بيتحوّل لكلام نوايا." }
 ],
 "exercises": [
  { "task": "اكتب مقترح قصير (٤ جُمل) لتغيير مورد: الاقتراح، الفايدة، الخسارة (trade-off)، والمالك والميعاد.",
   "hint": "استخدم I propose، وThe trade-off is، وThe owner is … and the deadline is …",
   "code": "I propose that we move half of our printing to the second supplier. The benefit is seven per cent lower cost on that half. The trade-off is a delivery time three days longer, so we keep the first supplier for urgent orders. The owner is Karim, and the deadline for the first test order is 15 January.",
   "why": "مقترح واضح: إيه، فايدة، مقابل، ومين مسؤول وإمتى. الأربعة دول بيمنعوا التأجيل التلقائي." }
 ]
},
{
 "id": "b1u4-listen",
 "level": "B1",
 "skill": "listening",
 "nav": "استماع: اجتماع قرار",
 "title": "🎧 استماع: اجتماع بياخد قرار",
 "subtitle": "اقتراح، اعتراض، حل وسط، وقرار نهائي — في ٩ سطور",
 "blocks": [
  { "type": "p", "text": "اسمع الاجتماع الأول من غير ما تقرا، وحاول تعرف: إيه المقترح، ومين اعترض، وإيه القرار النهائي، ومين المسؤول. بعد كده اسمعه تاني وإنت بتقرا." },
  { "type": "dialogue", "lines": [
    { "who": "Hala", "en": "We need a decision on the printing. I propose we move half the volume to the second supplier.", "ar": "محتاجين قرار في الطباعة. أنا أقترح ننقل نص الكمية للمورد التاني." },
    { "who": "Omar", "en": "I see the cost benefit, but the delivery time is three days longer. That is a risk for the urgent orders.", "ar": "شايف فايدة التكلفة، بس وقت التسليم أطول ٣ أيام. ده خطر على الطلبات المستعجلة." },
    { "who": "Hala", "en": "Agreed. So we keep the first supplier for urgent orders only.", "ar": "متفقين. يبقى نسيب المورد الأول للطلبات المستعجلة بس." },
    { "who": "Omar", "en": "That works. Who owns the test order?", "ar": "ده ينفع. مين المسؤول عن طلب التجربة؟" },
    { "who": "Hala", "en": "Karim. And the deadline for the test is the fifteenth of January.", "ar": "كريم. والميعاد النهائي للتجربة ١٥ يناير." },
    { "who": "Omar", "en": "One condition: if the test order arrives late, we go back to the first supplier.", "ar": "شرط واحد: لو طلب التجربة وصل متأخر، نرجع للمورد الأول." },
    { "who": "Hala", "en": "That's fair. I'll write it in the minutes.", "ar": "ده عدل. هكتبه في المحضر." },
    { "who": "Omar", "en": "And we should tell the client before we change anything.", "ar": "ولازم نبلغ العميل قبل ما نغيّر أي حاجة." },
    { "who": "Hala", "en": "I'll call him tomorrow morning.", "ar": "هكلمه بكرة الصبح." }
  ] },
  { "type": "ex", "items": [
    ["I see the cost benefit", "شايف فايدة التكلفة"],
    ["that is a risk for the urgent orders", "ده خطر على الطلبات المستعجلة"],
    ["who owns the test order", "مين المسؤول عن طلب التجربة"],
    ["one condition", "شرط واحد"],
    ["I'll write it in the minutes", "هكتبه في المحضر"]
  ] },
  { "type": "note", "text": "لاحظ إن عمر مرفضش المقترح، قال «شايف الفايدة، بس فيه خطر»، وبعدين اقترح شرط. ده الرفض البنّاء: مش «لأ»، لكن «أيوه بشرط». وفي الآخر خرجوا بقرار مكتوب ومالك وميعاد." }
 ],
 "quiz": [
  { "q": "إيه المقترح اللي هالة طرحته؟",
   "options": [ {"text": "نغيّر المورد بالكامل"}, {"text": "ننقل نص الكمية للمورد التاني"}, {"text": "نأجّل القرار"}, {"text": "نزوّد السعر"} ],
   "answer": 1, "explain": "move half the volume to the second supplier." },
  { "q": "إيه اعتراض عمر؟",
   "options": [ {"text": "التكلفة أعلى"}, {"text": "وقت التسليم أطول ٣ أيام، وخطر على الطلبات المستعجلة"}, {"text": "المورد مش موثوق"}, {"text": "الميزانية مش كفاية"} ],
   "answer": 1, "explain": "the delivery time is three days longer. That is a risk for the urgent orders." },
  { "q": "إيه الحل الوسط اللي اتفقوا عليه؟",
   "options": [ {"text": "يلغوا الفكرة"}, {"text": "يسيبوا المورد الأول للطلبات المستعجلة بس"}, {"text": "يستخدموا مورد تالت"}, {"text": "يزوّدوا الكمية"} ],
   "answer": 1, "explain": "we keep the first supplier for urgent orders only." },
  { "q": "مين المسؤول عن طلب التجربة، وإمتى الميعاد؟",
   "options": [ {"text": "عمر، آخر الشهر"}, {"text": "كريم، ١٥ يناير"}, {"text": "هالة، بكرة"}, {"text": "محدش، لسه مفيش قرار"} ],
   "answer": 1, "explain": "Karim. And the deadline for the test is the fifteenth of January." }
 ],
 "exercises": [
  { "task": "اكتب ٣ جُمل تلخّص بيها الاجتماع: المقترح، الشرط، والقرار.",
   "hint": "استخدم I propose، on condition that، وwe agreed to.",
   "code": "Hala proposed moving half the printing volume to the second supplier. Omar accepted on condition that the first supplier keeps the urgent orders and that we return to him if the test order arrives late. Karim owns the test order by 15 January, and Hala will tell the client before anything changes.",
   "why": "التلخيص بيمسك التلاتة: المقترح، الشرط، والمالك والميعاد. ده اللي بيتكتب في المحضر." }
 ]
}
);
