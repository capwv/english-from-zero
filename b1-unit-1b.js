var CURRICULUM = window.CURRICULUM || [];
window.CURRICULUM = CURRICULUM;
/* B1 rebuild — unit 1 part 2: the four skills.
   Written in the site's existing schema. ids prefixed b1u1-. */
CURRICULUM.push(
{
 "id": "b1u1-listen",
 "level": "B1",
 "skill": "listening",
 "nav": "استماع: مكالمة عن موعد تسليم",
 "title": "🎧 استماع: مكالمة شغل فيها مشكلة وموعد",
 "subtitle": "مكالمة دقيقتين بين عميل ومدير مشروع، وفيها طلب ومشكلة وحل",
 "blocks": [
  { "type": "p", "text": "المكالمة دي بين عميلة اسمها Nadia ومدير مشروع اسمه Karim. اسمع مرة كاملة من غير ما توقف، وبعدين اسمع تاني وإنت بتقرا الأسئلة. الهدف مش تفهم كل كلمة، الهدف تفهم مين طلب إيه، وإيه اللي اتغير في الآخر." },
  { "type": "note", "text": "طول المكالمة حوالي دقيقتين. لو سمعت رقم أو تاريخ، اكتبه على طول — الأرقام هي أول حاجة بتضيع في الاستماع." },
  { "type": "p", "text": "النص الكامل (اقراه بعد ما تسمع مرتين على الأقل):" },
  { "type": "list", "items": [
    "Karim: Good morning, Nadia. Thanks for calling back so quickly. I understand you have a concern about the delivery date.",
    "Nadia: Morning, Karim. Yes — we agreed on the tenth, and the schedule I received yesterday says the eighteenth. That is a week late for us, and our launch is on the fourteenth.",
    "Karim: I see the problem. The delay comes from the printing supplier; they moved our slot by six days. I should have told you as soon as I heard, and I apologise for that.",
    "Nadia: I appreciate you saying that. What I need to know is whether the first batch can still arrive before the fourteenth.",
    "Karim: Let me check what is possible. If we print the first two hundred units locally, they would be ready by the ninth. It would cost about eight per cent more, but the launch would not move.",
    "Nadia: That works for us. Could you send me the revised cost in writing today? I need it for the budget meeting tomorrow morning.",
    "Karim: I will send it before five today, and I will copy Sara from finance. If anything changes with the supplier, you will hear from me the same day — not a week later.",
    "Nadia: Good. And Karim — next time, tell me the day you know, not the day you have a solution.",
    "Karim: Understood. I will call you on Thursday to confirm the ninth."
  ] },
  { "type": "h", "text": "كلمات وعبارات من المكالمة" },
  { "type": "table", "rows": [
    ["moved our slot", "غيّروا ميعادنا", "The supplier moved our slot by six days."],
    ["I should have told you", "كان المفروض أقولك", "ندم على حاجة ما اتعملتش"],
    ["I appreciate you saying that", "شكرًا إنك قلت كده", "أسلوب مهني لتخفيف التوتر"],
    ["revised cost", "التكلفة المعدلة", "بعد أي تغيير في الخطة"],
    ["in writing", "مكتوب", "طلب رسمي في الشغل"],
    ["copy someone", "تحط حد في نسخة", "I will copy Sara from finance."]
  ] },
  { "type": "note", "text": "لاحظ جملة `I should have told you` — دي بنية مهمة للـ B1: should have + التصريف التالت، معناها «كان المفروض» وبتستخدمها للاعتذار عن حاجة فاتت. مش should tell." }
 ],
 "quiz": [
  { "q": "إيه المشكلة الأساسية في المكالمة؟", "options": [{"text":"العميلة عايزة تلغي الطلب"},{"text":"ميعاد التسليم اتأخر أسبوع عن المتفق"},{"text":"السعر أعلى من الميزانية"},{"text":"المدير مش لاقي المورد"}], "answer": 1, "explain": "المتفق عليه كان يوم ١٠، والجدول الجديد بيقول ١٨." },
  { "q": "إيه سبب التأخير؟", "options": [{"text":"المورد بتاع الطباعة غيّر الميعاد ٦ أيام"},{"text":"الفريق مش موجود"},{"text":"العميلة غيّرت الطلب"},{"text":"مشكلة في الدفع"}], "answer": 0, "explain": "Karim قال إن المورد حرّك السلوت ٦ أيام." },
  { "q": "إيه الحل اللي اقترحه Karim؟", "options": [{"text":"يأجل الإطلاق"},{"text":"يطبع أول ٢٠٠ وحدة محليًا بتكلفة أعلى ٨٪"},{"text":"يلغي الطلب"},{"text":"يستنى المورد"}], "answer": 1, "explain": "طباعة محلية لأول دفعة، بتكلفة أعلى ٨٪، مع الحفاظ على ميعاد الإطلاق." },
  { "q": "Nadia طلبت إيه بالظبط في الآخر؟", "options": [{"text":"مكالمة تانية بكرة"},{"text":"التكلفة المعدلة مكتوبة قبل الساعة ٥ النهاردة"},{"text":"خصم على السعر"},{"text":"تقرير عن المورد"}], "answer": 1, "explain": "عايزاها مكتوبة قبل ٥، عشان اجتماع الميزانية بكرة الصبح." },
  { "q": "إيه اللي طلبته Nadia عن طريقة التبليغ؟", "options": [{"text":"إنه يبعت إيميل كل يوم"},{"text":"إنه يقولها يوم ما يعرف، مش يوم ما يلاقي حل"},{"text":"إنه يكلم مديرها"},{"text":"إنه يغيّر المورد"}], "answer": 1, "explain": "الجملة الأخيرة: tell me the day you know, not the day you have a solution." },
  { "q": "معنى `I should have told you`: ", "options": [{"text":"لازم أقولك دلوقتي"},{"text":"كان المفروض أقولك"},{"text":"هقولك بعدين"},{"text":"مش هقولك"}], "answer": 1, "explain": "should have + التصريف التالت = كان المفروض في الماضي." }
 ],
 "exercises": [
  { "task": "اسمع المكالمة تاني واكتب 5 أرقام سمعتها، وجنب كل رقم إيه اللي بيرمز له.", "hint": "الأرقام: أيام، نسبة، عدد وحدات، ساعة.", "code": "10 = الميعاد المتفق عليه. 18 = الميعاد الجديد. 14 = ميعاد الإطلاق. 200 = عدد الوحدات. 8% = زيادة التكلفة. 5 = آخر ميعاد لإرسال التكلفة.", "why": "الأرقام في الاستماع هي أول حاجة بتضيع، والتدريب عليها بيرفع الفهم بسرعة." },
  { "task": "اكتب ملخص للمكالمة في 4 سطور: المشكلة، السبب، الحل، الخطوة الجاية.", "hint": "استخدم The problem is… / The delay came from… / The solution is… / Next step…", "code": "The problem is that the delivery moved from the 10th to the 18th. The delay came from the printing supplier. The solution is to print the first 200 units locally for 8% more. Next step: Karim sends the revised cost in writing before 5 pm.", "why": "الملخص هو المهارة اللي بتتطلب منك في الشغل بعد أي مكالمة." },
  { "task": "اكتب جملتين اعتذار مهني عن تأخير في التبليغ، واحدة رسمية وواحدة أقل رسمية.", "hint": "استخدم I should have… و I apologise for…", "code": "Formal: I apologise for not informing you sooner; I should have called you the day I heard from the supplier. Less formal: Sorry I didn't tell you earlier — I should have messaged you straight away.", "why": "الاعتذار المهني بيعترف بالخطأ من غير مبالغة، وبيقول إيه اللي هيتغير." }
 ]
},
{
 "id": "b1u1-read",
 "level": "B1",
 "skill": "reading",
 "nav": "قراءة: أول شغلانة",
 "title": "📖 قراءة: أول شغلانة — نص ٤٠٠ كلمة",
 "subtitle": "مقال شخصي فيه رأي وتجربة، وأسئلة استنتاج مش أسئلة كلمات",
 "blocks": [
  { "type": "p", "text": "النص ده ٤٠٠ كلمة تقريبًا عن أول شغلانة. اقراه مرة كاملة، وبعدين اقرا الأسئلة. الأسئلة مش بتسأل عن معنى كلمة، بتسأل عن رأي الكاتب وسبب كلامه — وده الفرق بين A2 وB1." },
  { "type": "h", "text": "My First Job Was a Bad Job, and That Was the Point" },
  { "type": "p", "text": "My first job was in a small printing shop, three streets from my house. I was seventeen, I earned very little, and I spent most of the first month being shouted at for things I did not understand. I hated it for about six weeks. Then something changed, and it was not the job." },
  { "type": "p", "text": "What changed was that I started to see the shop as a system rather than a set of orders. Every job that came in had a deadline, a paper type, a size, and a person waiting for it. When one of those four things was wrong, the whole week collapsed. Nobody taught me that. I learned it because I was the one who had to call the customer and explain why their posters were not ready." },
  { "type": "p", "text": "Looking back, I would not recommend that shop to anyone. The hours were long, the pay was poor, and the owner had a habit of promising things to customers that the machines could not do. But I would recommend the experience of being responsible for something small and real. There is a particular kind of learning that only happens when a person is waiting for your work and you cannot pretend it is finished." },
  { "type": "p", "text": "This is why I am suspicious of internships that consist of watching. Watching teaches you what good work looks like; it does not teach you what your own work looks like under pressure. If you are choosing between a famous company where you will observe and a small company where you will be given a task you are not ready for, I would take the second one — provided that someone there is willing to correct you. A task without feedback is just stress." },
  { "type": "p", "text": "The other thing that shop taught me was how to speak to someone who is angry. You do not start with the explanation. You start by saying what you know and what you do not know yet, and then you give a time when you will know more. Most people calm down when they hear a time." },
  { "type": "h", "text": "مفردات النص" },
  { "type": "table", "rows": [
    ["be shouted at", "حد يزعق لك", "I spent the first month being shouted at."],
    ["collapse", "ينهار / يبوظ", "the whole week collapsed"],
    ["looking back", "لما ببص للماضي", "Looking back, I would not recommend it."],
    ["be suspicious of", "شاكك في", "I am suspicious of internships that consist of watching."],
    ["provided that", "بشرط إن", "provided that someone corrects you"],
    ["calm down", "يهدى", "Most people calm down when they hear a time."]
  ] },
  { "type": "note", "text": "لاحظ أسلوب الكاتب: بيعترف بالسلبيات الأول (الأجر قليل، الساعات طويلة، صاحب الشغل بيعِد بحاجات مش ممكنة) وبعدين يقول الفايدة. الأسلوب ده اسمه balanced argument، وهو مطلوب في كتابة B1." }
 ],
 "quiz": [
  { "q": "إيه رأي الكاتب في الشغل نفسه؟", "options": [{"text":"بينصح بيه لأي حد"},{"text":"مش بينصح بالمكان، بس بينصح بالتجربة"},{"text":"بيقول إنه كان أحسن شغل في حياته"},{"text":"بيقول إنه كان سهل"}], "answer": 1, "explain": "قال إنه مش هينصح بالمحل، لكن بينصح بتجربة المسؤولية." },
  { "q": "إيه اللي اتغير بعد ٦ أسابيع؟", "options": [{"text":"الأجر زاد"},{"text":"بدأ يشوف الشغل كنظام، مش طلبات متفرقة"},{"text":"المدير بقى لطيف"},{"text":"ساب الشغل"}], "answer": 1, "explain": "النص بيقول: I started to see the shop as a system." },
  { "q": "ليه الكاتب شاكك في التدريبات اللي بتكون مجرد مشاهدة؟", "options": [{"text":"لأنها بتاخد وقت"},{"text":"لأنها بتعلمك شكل الشغل الحلو، مش شغلك إنت تحت ضغط"},{"text":"لأنها مدفوعة"},{"text":"لأنها في شركات كبيرة"}], "answer": 1, "explain": "Watching teaches you what good work looks like; it does not teach you what your own work looks like under pressure." },
  { "q": "إيه الشرط اللي حطه الكاتب للتدريب الصغير؟", "options": [{"text":"يكون مدفوع"},{"text":"يكون في شركة مشهورة"},{"text":"يكون فيه حد مستعد يصحح لك"},{"text":"يكون قصير"}], "answer": 2, "explain": "provided that someone there is willing to correct you." },
  { "q": "إيه أول حاجة تعملها مع عميل غضبان حسب الكاتب؟", "options": [{"text":"تشرح الأسباب"},{"text":"تقول اللي تعرفه واللي مش تعرفه، وتديه ميعاد"},{"text":"تعتذر وتنهي المكالمة"},{"text":"تحوّله لمديرك"}], "answer": 1, "explain": "You start by saying what you know and what you do not know yet, then give a time." },
  { "q": "كلمة `provided that` في النص معناها؟", "options": [{"text":"بسبب إن"},{"text":"رغم إن"},{"text":"بشرط إن"},{"text":"قبل ما"}], "answer": 2, "explain": "provided that = بشرط إن." }
 ],
 "exercises": [
  { "task": "اكتب رأيك في جملة الكاتب «تجربة إنك تكون مسؤول عن حاجة صغيرة وحقيقية أهم من التدريب اللي بتتفرج فيه» في 3 سطور، مع سبب من حياتك.", "hint": "استخدم I agree / I partly agree، وبعدها because + مثال.", "code": "I partly agree. Being responsible for a real task taught me more than watching professionals, because I had to fix my own mistakes. But watching is useful in the first week, when you do not know what good work looks like.", "why": "الرأي المدعوم بسبب ومثال هو المطلوب في B1، مش رأي مجرد." },
  { "task": "لخص النص في 5 جمل، واحدة لكل فكرة أساسية.", "hint": "الشغل الأول، اللي اتغير، تقييمه، رأيه في التدريب، درس التعامل مع العميل.", "code": "The writer's first job was in a printing shop. After six weeks he began to see the work as a system with four connected parts. He does not recommend the shop but recommends being responsible for something real. He prefers small internships with feedback to famous ones where you only watch. He also learned to give angry customers a time when he would know more.", "why": "التلخيص بيثبت إنك فهمت الفكرة، مش الكلمات." },
  { "task": "لاقي في النص كلمتين بتوصف حاجة سلبية وحاجة إيجابية، واكتب جملة بكل واحدة في سياق شغلك.", "hint": "collapse (سلبي) / calm down (إيجابي) أو غيرهم.", "code": "collapse: When two people are absent, the whole schedule collapses. calm down: If you give the client a clear time, they usually calm down.", "why": "نقل الكلمة لسياقك هو اللي بيثبتها في الذاكرة." }
 ]
},
{
 "id": "b1u1-write",
 "level": "B1",
 "skill": "writing",
 "nav": "كتابة: إيميل تأخير بموديل وتقييم",
 "title": "✍️ كتابة: إيميل تأخير — بموديل ومقياس تقييم",
 "subtitle": "تكتب إيميل 120 كلمة، وتقارنه بموديل، وتقيّم نفسك بأربع نقاط",
 "blocks": [
  { "type": "p", "text": "المهمة: إنت مسؤول عن تسليم تقرير لعميل، والتسليم هيتأخر 3 أيام بسبب معلومة ناقصة من قسم تاني. اكتب إيميل 100-130 كلمة: تقول التأخير، والسبب في سطر واحد من غير لوم، والميعاد الجديد، واللي محتاجه من العميل لو محتاج." },
  { "type": "h", "text": "قبل ما تكتب: هيكل الإيميل" },
  { "type": "list", "items": [
    "سطر الموضوع: واضح وفيه الكلمة المهمة (Delay in the Q3 report).",
    "التحية: Dear Mr Hassan أو Hi Ahmed حسب العلاقة.",
    "الغرض في أول سطر: I am writing to let you know that…",
    "السبب في سطر: This is because… من غير أسماء ولا لوم.",
    "الميعاد الجديد والتزام واضح: We will send it on Thursday, 12 June.",
    "اللي محتاجه من العميل: Could you confirm…؟",
    "الخاتمة: Thank you for your patience. + الاسم."
  ] },
  { "type": "h", "text": "الموديل (اقراه بعد ما تكتب نسختك)" },
  { "type": "p", "text": "Subject: Delay in the Q3 report — new date 12 June" },
  { "type": "p", "text": "Dear Mr Hassan," },
  { "type": "p", "text": "I am writing to let you know that the Q3 report will be three days later than we agreed. We planned to send it on Monday, and we will now send it on Thursday, 12 June." },
  { "type": "p", "text": "The delay is because one section of the data has not arrived from the operations team yet, and I would rather send you complete numbers than a report with gaps. I should have warned you last week when I first saw the risk, and I am sorry I did not." },
  { "type": "p", "text": "If the data arrives before Wednesday, I will send the report on Wednesday evening instead. Could you confirm that Thursday is still early enough for your board meeting?" },
  { "type": "p", "text": "Thank you for your patience." },
  { "type": "p", "text": "Best regards,\nAhmed Wael" },
  { "type": "h", "text": "مقياس التقييم (قيّم نفسك قبل ما تقرا الموديل)" },
  { "type": "table", "rows": [
    ["المهمة", "قولت التأخير، والسبب، والميعاد الجديد، واللي محتاجه؟", "٤ درجات"],
    ["الترابط", "كل جملة ليها علاقة باللي قبلها؟ فيه روابط (because, however, instead)?", "٣ درجات"],
    ["الجرامر", "استخدمت would/should have صح؟ مفيش أخطاء في الأزمنة؟", "٣ درجات"],
    ["المفردات", "كلمات مهنية (revised, confirm, complete numbers) مش كلام عام؟", "٢ درجتين"]
  ] },
  { "type": "note", "text": "النجاح في الكتابة هنا = ٨ من ١٢ على الأقل. لو أقل، شوف النقطة الضعيفة واكتب نسخة تانية — التصحيح الذاتي هو اللي بيرفع المستوى، مش الكتابة الأولى." }
 ],
 "quiz": [
  { "q": "إيه أفضل سطر موضوع (subject) لإيميل تأخير؟", "options": [{"text":"Report"},{"text":"Important!!"},{"text":"Delay in the Q3 report — new date 12 June"},{"text":"Hello"}], "answer": 2, "explain": "الموضوع بيقول المشكلة والحل في سطر واحد." },
  { "q": "أنهي جملة بتدي السبب من غير لوم؟", "options": [{"text":"The operations team failed again."},{"text":"One section of the data has not arrived from the operations team yet."},{"text":"It is not my fault."},{"text":"Nobody sent me the data."}], "answer": 1, "explain": "الوصف المحايد للسبب هو الأسلوب المهني." },
  { "q": "إيه أفضل طريقة تقول بيها إنك هتسلّم يوم الخميس؟", "options": [{"text":"Maybe Thursday."},{"text":"We will send it on Thursday, 12 June."},{"text":"Thursday, God willing."},{"text":"As soon as possible."}], "answer": 1, "explain": "التزام بتاريخ محدد، مش تقريب." },
  { "q": "ليه بنكتب I should have warned you last week؟", "options": [{"text":"عشان نبرر التأخير"},{"text":"عشان نعترف بتقصير حصل ونبني ثقة"},{"text":"عشان نلوم العميل"},{"text":"عشان نطلب مهلة"}], "answer": 1, "explain": "الاعتراف المحدد بيقلل الغضب وبيبان محترف." },
  { "q": "أنهي جملة طلب مهذب؟", "options": [{"text":"Confirm Thursday."},{"text":"You must confirm Thursday."},{"text":"Could you confirm that Thursday is still early enough?"},{"text":"I need your answer now."}], "answer": 2, "explain": "Could you… هي الصيغة المهنية للطلب." },
  { "q": "إيه أضعف نقطة في إيميل تأخير؟", "options": [{"text":"سبب واضح في سطر"},{"text":"ميعاد جديد محدد"},{"text":"مفيش اعتذار ولا التزام"},{"text":"طلب تأكيد من العميل"}], "answer": 2, "explain": "الإيميل من غير اعتراف والتزام بيقرا كإهمال." }
 ],
 "exercises": [
  { "task": "اكتب الإيميل (100-130 كلمة) قبل ما تقرا الموديل، وبعدها قيّم نفسك بالجدول واكتب درجتك من 12.", "hint": "استخدم الهيكل السبعة سطور.", "code": "التقييم المتوقع: مهمة 4/4 لو قلت الأربع عناصر، ترابط 2-3/3، جرامر 2-3/3، مفردات 1-2/2. أقل من 8 = أعد الكتابة.", "why": "الكتابة بتتحسن بالتكرار مع مقياس، مش بقراءة موديلات كتير." },
  { "task": "خد الموديل وغيّر فيه: خلي التأخير أسبوعين بدل 3 أيام، والسبب إن المورد مش موجود، والعميل محتاج التقرير لبنك.", "hint": "غيّر الأرقام والسبب، وسيب الهيكل زي ما هو.", "code": "Subject: Delay in the Q3 report — new date 26 June. …the report will be two weeks later than we agreed… The delay is because our data supplier is closed for maintenance until the 20th… If the supplier reopens early, I will send it sooner. Could you confirm whether the bank deadline allows the 26th?", "why": "إعادة الاستخدام بهيكل ثابت هي الطريقة اللي بتخلي الكتابة أسرع في الشغل." },
  { "task": "اكتب نسخة قصيرة جدًا (3 سطور) من نفس الإيميل لزميل داخلي، مش لعميل.", "hint": "أقل رسمية: Hi Sara, quick update…", "code": "Hi Sara, quick update: the Q3 report will be three days late because operations data is missing. New date is Thursday 12 June — I will send it Wednesday if the data arrives early.", "why": "نفس المعلومة بأسلوب مختلف حسب اللي بتكلمه — ده تحكم في الأسلوب، وهو مهارة B1 عليا." }
 ]
},
{
 "id": "b1u1-speak",
 "level": "B1",
 "skill": "speaking",
 "nav": "كلام: اشرح مشكلة في دقيقة",
 "title": "🗣️ كلام: اشرح مشكلة واقترح حل في ٩٠ ثانية",
 "subtitle": "هيكل من 4 خطوات، وموديل تقارن بيه تسجيلك",
 "blocks": [
  { "type": "p", "text": "المهارة اللي بتتطلب منك في أي مقابلة أو اجتماع: تشرح مشكلة، وتقترح حل، وتقول إيه اللي محتاجه، كله في دقيقة ونص. الهيكل اللي هتستخدمه اسمه PSCA: Problem, Cause, Solution, Ask." },
  { "type": "table", "rows": [
    ["Problem", "إيه المشكلة بالظبط؟ سطر واحد", "The report is going to be three days late."],
    ["Cause", "ليه؟ من غير لوم", "One section of data has not arrived from operations."],
    ["Solution", "إيه اللي هتعمله؟ خيارين لو ممكن", "I can send the complete report on Thursday, or a partial one on Monday."],
    ["Ask", "محتاج إيه من اللي قدامك؟", "I need to know which one works for the board meeting."]
  ] },
  { "type": "h", "text": "الموديل (اسمع واقرا، بعدين سجل نسختك)" },
  { "type": "p", "text": "«The report is going to be three days late. One section of the data hasn't arrived from operations yet, and I would rather give you complete numbers than a report with gaps. I have two options: I can send the full report on Thursday, or a partial version on Monday so you have something for the board. What I need from you is a decision on which one is more useful — and if it is Thursday, I will send it Wednesday evening if the data comes in early.»" },
  { "type": "note", "text": "لاحظ: مفيش جملة واحدة طويلة. الجمل قصيرة وواضحة، وكل جملة فيها معلومة واحدة. ده اللي بيخلي الكلام سهل المتابعة — وده اللي بيفرق بين B1 وA2 أكتر من أي جرامر." },
  { "type": "h", "text": "عبارات بتشتغل في أي موقف" },
  { "type": "list", "items": [
    "The problem is that… = المشكلة إن",
    "This is because… = ده بسبب إن",
    "What I can do is… = اللي أقدر أعمله هو",
    "What I need from you is… = اللي محتاجه منك هو",
    "Let me know which one works better for you. = قولي أنهي أنسب ليك",
    "Just to be clear, … = عشان نوضح"
  ] },
  { "type": "p", "text": "التمرين: سجل نفسك ٩٠ ثانية على موقف من الحياة الحقيقية (مشروع جامعي اتأخر، شغل مشترك، ميزانية زادت). اسمع التسجيل، وعدّل حاجة واحدة بس في المرة التانية: إما الطول، أو الترتيب، أو السرعة." }
 ],
 "quiz": [
  { "q": "إيه ترتيب PSCA؟", "options": [{"text":"Problem, Solution, Cause, Ask"},{"text":"Problem, Cause, Solution, Ask"},{"text":"Ask, Problem, Cause, Solution"},{"text":"Cause, Ask, Problem, Solution"}], "answer": 1, "explain": "المشكلة، السبب، الحل، الطلب." },
  { "q": "إيه أفضل طريقة تقول بيها السبب؟", "options": [{"text":"Operations are useless."},{"text":"The data hasn't arrived from operations yet."},{"text":"I don't know why."},{"text":"It's not my problem."}], "answer": 1, "explain": "وصف محايد من غير لوم." },
  { "q": "ليه بنقدم خيارين بدل حل واحد؟", "options": [{"text":"عشان نبين إننا مشغولين"},{"text":"عشان نخلي القرار عند الطرف التاني بسرعة"},{"text":"عشان نتجنب المسؤولية"},{"text":"عشان الكلام يطول"}], "answer": 1, "explain": "الخيارين بيخلوا القرار سهل وسريع." },
  { "q": "إيه الجملة اللي بتقفل الكلام بطلب واضح؟", "options": [{"text":"That's all."},{"text":"What I need from you is a decision on which option works."},{"text":"Anyway…"},{"text":"I hope it's fine."}], "answer": 1, "explain": "طلب واضح في الآخر هو اللي بيخلي الكلام مفيد." },
  { "q": "إيه أهم حاجة في الكلام للـ B1؟", "options": [{"text":"جمل طويلة معقدة"},{"text":"جمل قصيرة، معلومة واحدة في كل جملة"},{"text":"كلمات صعبة"},{"text":"سرعة عالية"}], "answer": 1, "explain": "الوضوح أهم من التعقيد في الكلام المهني." },
  { "q": "إمتى تستخدم Just to be clear؟", "options": [{"text":"لما تبدأ الكلام"},{"text":"لما تتأكد إن الطرف التاني فهم نقطة مهمة"},{"text":"لما تسكت"},{"text":"لما تعتذر"}], "answer": 1, "explain": "بتستخدمها لتثبيت نقطة قبل ما تكمل." }
 ],
 "exercises": [
  { "task": "سجل ٩٠ ثانية: مشروع اتأخر أسبوع، السبب مورد، عندك حلين، ومحتاج قرار. استخدم PSCA.", "hint": "اكتب أربع نقاط على ورقة قبل التسجيل، ومتقراش من الورق.", "code": "نموذج: The project is a week late. The supplier moved our slot. I can deliver the first part on the 9th, or the whole thing on the 18th. What I need from you is a decision today.", "why": "التحضير بأربع نقاط بيمنع التوهان وبيخلي الكلام منظم." },
  { "task": "اسمع تسجيلك واكتب أهم حاجتين محتاجين تحسين: الطول، الترتيب، السرعة، أو الوضوح.", "hint": "قيّم نفسك بصدق، ومتقارنش بحد غير نفسك.", "code": "مثال: 1) الكلام كان 65 ثانية بس، محتاج أضيف مثال. 2) السبب اتقال بعد الحل، محتاج أرتب.", "why": "التقييم الذاتي هو اللي بيحوّل التمرين لمهارة." },
  { "task": "قول نفس الموقف لمدير (رسمي) ولصاحبك (ودي) في نسختين قصيرتين.", "hint": "الفرق في الكلمات والتحية مش في المعلومة.", "code": "Manager: The report will be three days late because the operations data is missing; I will send it Thursday and need your confirmation. Friend: Quick heads up — the report is three days late, data from ops is missing, I'll send it Thursday.", "why": "تغيير الأسلوب حسب اللي بتكلمه مهارة أساسية في B1." }
 ]
}
);
