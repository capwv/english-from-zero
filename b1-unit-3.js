var CURRICULUM = window.CURRICULUM || [];
window.CURRICULUM = CURRICULUM;
/* B1 rebuild — unit 3, first half: numbers, comparisons and reports.
   Same schema as units 1 and 2. ids prefixed b1u3-. */
CURRICULUM.push(
{
 "id": "b1u3-grammar",
 "level": "B1",
 "skill": "core",
 "nav": "المقارنة والكميات",
 "title": "📚 المقارنة: much better، وa few وa little",
 "subtitle": "أرقام في الشغل: أكتر بقد إيه، وكام بالظبط",
 "blocks": [
  { "type": "p", "text": "لما تقارن رقمين في الشغل، «أحسن» مش كفاية. لازم تقول أحسن بقد إيه: `much better` و`a bit better` فرقهم كبير في اجتماع. والكميات كمان: `a few` و`a little` مش زي `few` و`little` من غير a." },
  { "type": "h", "text": "المقارنة: قد إيه الفرق؟" },
  { "type": "table", "head": ["الصيغة", "المعنى", "مثال"], "rows": [
    ["much / far + comparative", "فرق كبير", "This month is much better than last month."],
    ["a bit / slightly + comparative", "فرق صغير", "The new process is slightly faster."],
    ["twice as many / as much as", "ضعف العدد", "We sold twice as many units as last quarter."],
    ["as ... as", "زي بعض", "This report is as clear as the last one."],
    ["not as ... as", "أقل من", "The old system is not as fast as the new one."],
    ["the + superlative", "الأعلى في مجموعة", "This is the busiest week of the quarter."]
  ] },
  { "type": "note", "text": "مهم: `twice as many` مع الأسماء المعدودة (units, orders, clients)، و`twice as much` مع غير المعدود (money, time, paper). نفس القاعدة بتنطبق على `a few` (معدود) و`a little` (غير معدود)." },
  { "type": "h", "text": "الكميات: a few ولا few؟" },
  { "type": "table", "rows": [
    ["a few clients", "شوية عملاء (موجودين، كفاية)", "a few = فيه"],
    ["few clients", "عملاء قليلين أوي (مش كفاية)", "few = مش كفاية"],
    ["a little time", "شوية وقت", "غير معدود"],
    ["little time", "وقت قليل جدًا (مش كفاية)", "little = مش كفاية"],
    ["plenty of", "كتير، أكتر من كفاية", "plenty of orders"],
    ["hardly any", "تقريبًا مفيش", "hardly any complaints"]
  ] },
  { "type": "list", "items": [
    "We have a few days before the deadline. = عندنا شوية أيام قبل الميعاد (كفاية)",
    "We have few days before the deadline. = عندنا أيام قليلة أوي (مش كفاية)",
    "There is a little money left in the budget. = فاضل شوية فلوس",
    "There is little money left. = الفلوس اللي فاضلة قليلة جدًا",
    "Hardly any customers called this week. = تقريبًا مفيش عملاء كلموا"
  ] },
  { "type": "h", "text": "أخطاء بتتكرر" },
  { "type": "table", "rows": [
    ["This is more better than last year.", "❌ غلط", "better خلاص مقارنة، مش محتاجة more"],
    ["This is much better than last year.", "✅ صح", "much + better"],
    ["twice as much units", "❌ غلط", "units معدود، فـ twice as many units"],
    ["a few money", "❌ غلط", "money غير معدود، فـ a little money"],
    ["The report is not as clear than the old one.", "❌ غلط", "not as clear as"]
  ] }
 ],
 "quiz": [
  { "q": "The new system is ___ than the old one: it saves us two hours a day.",
   "options": [ {"text": "much faster"}, {"text": "more fast"}, {"text": "the fastest"}, {"text": "as fast"} ],
   "answer": 0, "explain": "فرق كبير + مقارنة: much faster. وmore fast مش صح أصلًا." },
  { "q": "We sold ___ units as last quarter.",
   "options": [ {"text": "twice as much"}, {"text": "twice as many"}, {"text": "twice more"}, {"text": "two times much"} ],
   "answer": 1, "explain": "units معدود، فـ twice as many units." },
  { "q": "There is ___ money left, so we cannot print the extra copies.",
   "options": [ {"text": "a little"}, {"text": "few"}, {"text": "little"}, {"text": "many"} ],
   "answer": 2, "explain": "المعنى إن الفلوس مش كفاية، فـ little (من غير a) مع غير المعدود." },
  { "q": "We have ___ days before the deadline, so we can still fix the report.",
   "options": [ {"text": "few"}, {"text": "a few"}, {"text": "a little"}, {"text": "much"} ],
   "answer": 1, "explain": "المعنى إن فيه وقت كفاية: a few days. وfew لوحدها معناها مش كفاية." },
  { "q": "The old system is ___ the new one.",
   "options": [ {"text": "not as fast as"}, {"text": "not as fast than"}, {"text": "not faster as"}, {"text": "not so fast than"} ],
   "answer": 0, "explain": "الصيغة الصح: not as + صفة + as." },
  { "q": "This is ___ week of the quarter for the printing team.",
   "options": [ {"text": "the busiest"}, {"text": "the most busy"}, {"text": "busier"}, {"text": "most busiest"} ],
   "answer": 0, "explain": "صفة قصيرة + the + est: the busiest. وmost busy مش شائعة، وmost busiest غلط." }
 ],
 "exercises": [
  { "task": "اكتب ٣ جُمل تقارن بيها الشهر ده بالشهر اللي فات: واحدة بفرق كبير، واحدة بفرق صغير، وواحدة بالعدد.",
   "hint": "استخدم much، وa bit، وtwice as many.",
   "code": "Orders are much higher than last month: 240 against 180.\nThe average order value is a bit lower this month.\nWe shipped twice as many units as last month, but with the same team.",
   "why": "much للفرق الكبير، a bit للفرق الصغير، twice as many للعدد المعدود. وذكر الأرقام جنب الصفة بيخلي المقارنة واضحة." }
 ]
},
{
 "id": "b1u3-vocab",
 "level": "B1",
 "skill": "core",
 "nav": "أرقام الشغل والتقارير",
 "title": "📚 أرقام التقارير: revenue وmargin وforecast",
 "subtitle": "الكلمات اللي بتخليك تقرا تقرير مالي من غير مترجم",
 "blocks": [
  { "type": "p", "text": "التقرير المالي مش أرقام بس، ده كلمات بتوصف الأرقام. لو مش عارف الفرق بين `revenue` و`profit`، هتقرا التقرير غلط ولو الأرقام كلها قدامك." },
  { "type": "h", "text": "الكلمات الأساسية" },
  { "type": "table", "head": ["الكلمة", "المعنى", "مثال"], "rows": [
    ["revenue", "الإيراد قبل أي مصاريف", "Revenue grew by twelve per cent."],
    ["profit / margin", "الربح / هامش الربح", "The margin fell to eight per cent."],
    ["cost", "التكلفة", "Printing costs went up."],
    ["forecast", "توقع للأرقام الجاية", "The forecast for next quarter is flat."],
    ["target", "الرقم المطلوب الوصول له", "We are below target by four per cent."],
    ["quarter", "تلات شهور", "The fourth quarter starts in October."],
    ["budget", "الميزانية المخططة", "The training budget was cut."]
  ] },
  { "type": "note", "warn": true, "text": "أشهر غلطة: استخدام `profit` بمعنى `revenue`. لو قلت «الإيراد ٥٠٠ ألف» فده revenue، والـprofit هو اللي بيفضل بعد المصاريف. في تقرير الشغل، الخلط بينهم بيفسّر الأرقام غلط تمامًا." },
  { "type": "h", "text": "أفعال بتتحرك مع الأرقام" },
  { "type": "ex", "items": [
    ["Revenue grew by twelve per cent.", "الإيراد زاد ١٢٪"],
    ["Costs went up sharply in March.", "التكاليف زادت بحدة في مارس"],
    ["The margin fell to eight per cent.", "الهامش نزل لـ ٨٪"],
    ["We are below target by four per cent.", "إحنا أقل من الهدف بـ ٤٪"],
    ["The forecast is flat for next quarter.", "التوقع ثابت للربع الجاي"],
    ["Sales stayed the same as last year.", "المبيعات فضلت زي السنة اللي فاتت"]
  ] },
  { "type": "h", "text": "كلام دقيق عن التغيير" },
  { "type": "list", "items": [
    "grew by 12% = زاد بنسبة ١٢٪ (by = مقدار التغيير)",
    "grew to 12% = وصل لـ ١٢٪ (to = الرقم النهائي)",
    "fell from 20% to 8% = نزل من ٢٠٪ لـ ٨٪",
    "flat = ثابت من غير تغيير",
    "sharply / slightly = بحدة / بشكل بسيط"
  ] },
  { "type": "note", "text": "الفرق بين `by` و`to` هو الفرق اللي بيخلي رقمك صح أو غلط في التقرير: «زاد بـ ١٠٠٠» مش زي «زاد لـ ١٠٠٠». الأول بيقول مقدار الزيادة، والتاني بيقول الرقم النهائي." }
 ],
 "quiz": [
  { "q": "إيه الفرق بين revenue وprofit؟",
   "options": [ {"text": "مفيش فرق"}, {"text": "revenue الإيراد قبل المصاريف، وprofit اللي بيفضل بعدها"}, {"text": "revenue الربح، وprofit الإيراد"}, {"text": "الاتنين بمعنى التكلفة"} ],
   "answer": 1, "explain": "الإيراد قبل المصاريف، والربح بعدها." },
  { "q": "«Revenue grew by twelve per cent» معناها:",
   "options": [ {"text": "الإيراد زاد ١٢٪"}, {"text": "الإيراد وصل لـ ١٢٪"}, {"text": "الإيراد نزل ١٢٪"}, {"text": "الإيراد ثابت"} ],
   "answer": 0, "explain": "by = مقدار التغيير. لو قال to يبقى الرقم النهائي." },
  { "q": "«We are below target by four per cent» معناها:",
   "options": [ {"text": "إحنا أعلى من الهدف"}, {"text": "إحنا أقل من الهدف بـ ٤٪"}, {"text": "الهدف ٤٪"}, {"text": "الهدف اتلغى"} ],
   "answer": 1, "explain": "below target = أقل من الهدف، وby 4% = بمقدار ٤٪." },
  { "q": "أنهي كلمة معناها «توقع الأرقام الجاية»؟",
   "options": [ {"text": "budget"}, {"text": "forecast"}, {"text": "margin"}, {"text": "quarter"} ],
   "answer": 1, "explain": "forecast = توقع. والـbudget هو الميزانية المخططة." },
  { "q": "«The forecast is flat» معناها:",
   "options": [ {"text": "التوقع بيرتفع"}, {"text": "التوقع ثابت"}, {"text": "التوقع نزل"}, {"text": "مفيش توقع"} ],
   "answer": 1, "explain": "flat = ثابت من غير تغيير." },
  { "q": "«The margin fell to eight per cent» معناها:",
   "options": [ {"text": "الهامش نزل بمقدار ٨٪"}, {"text": "الهامش وصل لـ ٨٪"}, {"text": "الهامش زاد لـ ٨٪"}, {"text": "الهامش اتشال"} ],
   "answer": 1, "explain": "to + الرقم النهائي: وصل لـ ٨٪. ولو قال by 8% يبقى نزل بمقدار ٨ نقاط." }
 ],
 "exercises": [
  { "task": "حوّل الأرقام دي لجُمل تقرير: (1) الإيراد ٥٠٠ ألف الشهر ده، و٤٠٠ ألف الشهر اللي فات. (2) التكلفة ٦٠ ألف، والهدف ٥٠ ألف.",
   "hint": "استخدم grew by، وabove target by، واذكر الرقمين.",
   "code": "Revenue grew by 100,000 this month, from 400,000 to 500,000.\nCosts are above target by 10,000, at 60,000 against a target of 50,000.",
   "why": "grew by للمقدار، وfrom ... to للرقمين. وabove target by للمقارنة بالهدف. الأرقام لازم تبان في الجملة، مش الصفة بس." }
 ]
},
{
 "id": "b1u3-listen",
 "level": "B1",
 "skill": "listening",
 "nav": "استماع: أرقام في مكالمة",
 "title": "🎧 استماع: أرقام في مكالمة شغل",
 "subtitle": "نادية بتراجع أرقام الشهر مع كريم — وكل رقم له معنى",
 "blocks": [
  { "type": "p", "text": "في المكالمة دي هتسمع أرقام كتير. اسمعها الأول وإنت بتدوّر على ٣ أرقام بس: الإيراد، والهامش، والفرق عن الهدف. بعد كده اسمعها تاني وإنت بتقرا." },
  { "type": "dialogue", "lines": [
    { "who": "Nadia", "en": "Karim, give me the month in three numbers.", "ar": "كريم، اديني الشهر في ٣ أرقام." },
    { "who": "Karim", "en": "Revenue is 480,000. That is up twelve per cent on last month.", "ar": "الإيراد ٤٨٠ ألف. ده زيادة ١٢٪ عن الشهر اللي فات." },
    { "who": "Nadia", "en": "And the margin?", "ar": "والهامش؟" },
    { "who": "Karim", "en": "Eight per cent, down from eleven. Printing costs went up sharply in March.", "ar": "٨٪، نزل من ١١. تكاليف الطباعة زادت بحدة في مارس." },
    { "who": "Nadia", "en": "So we are below target on profit even though revenue is up.", "ar": "يعني إحنا أقل من الهدف في الربح مع إن الإيراد زايد." },
    { "who": "Karim", "en": "Exactly. We are four per cent below the profit target.", "ar": "بالظبط. إحنا أقل من هدف الربح بـ ٤٪." },
    { "who": "Nadia", "en": "What is the forecast for next quarter?", "ar": "إيه التوقع للربع الجاي؟" },
    { "who": "Karim", "en": "Flat on revenue, and the margin stays at eight unless we change the supplier.", "ar": "ثابت في الإيراد، والهامش هيفضل ٨ إلا لو غيّرنا المورد." },
    { "who": "Nadia", "en": "Send me two options by Thursday: one cheaper supplier, and one smaller order.", "ar": "ابعتلي اختيارين يوم الخميس: مورد أرخص، وطلب أصغر." }
  ] },
  { "type": "ex", "items": [
    ["Revenue is up twelve per cent", "الإيراد زايد ١٢٪"],
    ["down from eleven", "نزل من ١١"],
    ["below target on profit", "أقل من الهدف في الربح"],
    ["flat on revenue", "ثابت في الإيراد"],
    ["unless we change the supplier", "إلا لو غيّرنا المورد"]
  ] },
  { "type": "note", "text": "لاحظ إن نادية سألت «الشهر في ٣ أرقام». ده أسلوب مدير بيفضّل الأرقام على الكلام: إيراد، هامش، فرق عن الهدف. لو عرفت تختصر شهرك في ٣ أرقام، هتبقى أسرع من أي حد في الاجتماع." }
 ],
 "quiz": [
  { "q": "إيه الإيراد الشهر ده؟",
   "options": [ {"text": "٤٨٠ ألف"}, {"text": "١٢ ألف"}, {"text": "٨٠ ألف"}, {"text": "٤٨٠٠"} ],
   "answer": 0, "explain": "Revenue is 480,000." },
  { "q": "إيه الهامش الشهر ده، وجاي من كام؟",
   "options": [ {"text": "١١٪ نازل من ٨٪"}, {"text": "٨٪ نازل من ١١٪"}, {"text": "٨٪ طالع من ١١٪"}, {"text": "١٢٪ ثابت"} ],
   "answer": 1, "explain": "Eight per cent, down from eleven." },
  { "q": "إحنا فين بالنسبة لهدف الربح؟",
   "options": [ {"text": "أعلى من الهدف"}, {"text": "أقل من الهدف بـ ٤٪"}, {"text": "بالظبط على الهدف"}, {"text": "مفيش هدف"} ],
   "answer": 1, "explain": "We are four per cent below the profit target." },
  { "q": "إيه التوقع للربع الجاي؟",
   "options": [ {"text": "الإيراد هيزيد ١٢٪"}, {"text": "الإيراد ثابت والهامش ٨٪ إلا لو اتغير المورد"}, {"text": "الهامش هيرجع ١١٪"}, {"text": "هنسيب السوق"} ],
   "answer": 1, "explain": "Flat on revenue, and the margin stays at eight unless we change the supplier." }
 ],
 "exercises": [
  { "task": "اكتب ٣ جُمل تلخّص بيها المكالمة كأنك بتبعت رسالة لنادية: الإيراد، والهامش، واللي محتاج قرار.",
   "hint": "استخدم up by، down from، وbelow target by.",
   "code": "Revenue is 480,000, up twelve per cent on last month. The margin is eight per cent, down from eleven, because printing costs went up sharply. We are four per cent below the profit target, and I will send two supplier options by Thursday.",
   "why": "كل جملة فيها رقم واتجاه (up by / down from / below target by)، والجملة الأخيرة بتقول اللي جاي. ده شكل الملخص اللي المدير بيقراه." }
 ]
}
);
