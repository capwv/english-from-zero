var CURRICULUM = window.CURRICULUM || [];
window.CURRICULUM = CURRICULUM;
/* B1 rebuild — unit 1: work and study life.
   Lessons are written in the site's existing schema so they render today.
   ids are prefixed b1u1- so they never collide with the old b1-* lessons,
   which get removed when unit 4 ships. */
CURRICULUM.push(
{
 "id": "b1u1-grammar",
 "level": "B1",
 "skill": "core",
 "nav": "الشرط التاني في الشغل",
 "title": "📚 الشرط التاني: بتتكلم عن موقف مش حقيقي",
 "subtitle": "If I had more time, I would take the course — وإمتى تستخدم were بدل was",
 "blocks": [
  { "type": "p", "text": "الشرط التاني بتستخدمه لما تتكلم عن حاجة مش حقيقية دلوقتي، أو حاجة بتتخيلها. مش عن حاجة ممكن تحصل بكرة. المثال اللي هيفضل معاك: «لو معايا وقت أكتر، كنت خدت الكورس». إنت مش معاك وقت، فإنت بتتخيل." },
  { "type": "h", "text": "التركيبة: if + past simple، وبعدها would + المصدر" },
  { "type": "table", "rows": [
    ["If I had more time,", "I would take the course.", "لو معايا وقت أكتر، كنت هاخد الكورس"],
    ["If she spoke German,", "she would apply for the job in Berlin.", "لو بتتكلم ألماني، كانت قدمت على الوظيفة في برلين"],
    ["If we didn't work on Fridays,", "we would finish the report on Thursday.", "لو مش بنشتغل الجمعة، كنا خلصنا التقرير الخميس"],
    ["What would you do", "if you lost your job tomorrow?", "كنت هتعمل إيه لو خسرت شغلك بكرة؟"]
  ] },
  { "type": "note", "text": "لاحظ حاجة مهمة: الفعل بعد if في الماضي (had, spoke, didn't work)، لكن المعنى في الحاضر أو المستقبل. ده مش ماضي حقيقي، ده ماضي «التخيل» في الإنجليزي." },
  { "type": "h", "text": "would ولا will؟" },
  { "type": "p", "text": "لو الموقف ممكن يحصل فعلًا، استخدم الشرط الأول: `If I get the visa, I will travel in June`. لو بتتخيل موقف مش واقعي أو مش متوقع، استخدم الشرط التاني: `If I got the visa, I would travel in June`. الفرق مش في النتيجة، الفرق في احتمال حدوث الشرط." },
  { "type": "h", "text": "were بدل was مع I و he و she" },
  { "type": "p", "text": "في الكلام الرسمي والامتحانات، بنقول `If I were you, I would apply` مش `If I was you`. القاعدة دي بتظهر كتير في نصايح الشغل: `If I were the manager, I would change the schedule`. في الكلام اليومي السريع هتسمع was، لكن في الإيميل والكتابة استخدم were." },
  { "type": "list", "items": [
    "If I were you, I would ask for a written offer before you resign. = لو كنت مكانك، كنت طلبت عرض مكتوب قبل ما تستقيل",
    "If he were more organised, he would finish on time. = لو كان منظم أكتر، كان خلص في الوقت",
    "If it weren't for the traffic, I would arrive by nine. = لولا الزحمة، كنت وصلت الساعة ٩"
  ] },
  { "type": "h", "text": "أخطاء بتتكرر" },
  { "type": "table", "rows": [
    ["If I would have time, I would help.", "❌ غلط", "would مش بتيجي بعد if"],
    ["If I had time, I would help.", "✅ صح", "الماضي بعد if، وwould في الجزء التاني"],
    ["If I had time, I will help.", "❌ غلط", "لو بدأت بـ had، كمّل بـ would"],
    ["If I will get the visa, I will travel.", "❌ غلط", "بعد if مبنستخدمش will: If I get the visa, I will travel"]
  ] },
  { "type": "note", "text": "في الشغل، الشرط التاني هو اللغة اللي بتستخدمها في التفاوض والمقترحات المهذبة: `It would help if we had the numbers by Sunday` مش أمر، و`Would it be possible to move the meeting?` مش طلب مباشر. ده أسلوب محترف ومهم للـ B1." }
 ],
 "quiz": [
  { "q": "اختار الجملة الصح:", "options": [{"text":"If I would have more time, I would study more."},{"text":"If I had more time, I would study more."},{"text":"If I have more time, I would study more."},{"text":"If I had more time, I will study more."}], "answer": 1, "explain": "بعد if بنستخدم الماضي البسيط، والجزء التاني would + المصدر." },
  { "q": "كمّل: If she ___ German, she would apply for the job in Berlin.", "options": [{"text":"speaks"},{"text":"spoke"},{"text":"would speak"},{"text":"will speak"}], "answer": 1, "explain": "الشرط التاني: الماضي البسيط بعد if." },
  { "q": "إمتى تستخدم were بدل was؟", "options": [{"text":"مع I و he و she في الشرط التاني، خصوصًا في الكتابة الرسمية"},{"text":"مع they بس"},{"text":"في الماضي البسيط العادي دايمًا"},{"text":"مع الأفعال المساعدة بس"}], "answer": 0, "explain": "If I were you / If he were here — الصيغة الرسمية للشرط التاني." },
  { "q": "«لو معايا فلوس، كنت اشتريت لابتوب جديد» — إيه الصح؟", "options": [{"text":"If I have money, I would buy a new laptop."},{"text":"If I had money, I would buy a new laptop."},{"text":"If I had money, I will buy a new laptop."},{"text":"If I would have money, I bought a new laptop."}], "answer": 1, "explain": "موقف مش حقيقي دلوقتي = had + would buy." },
  { "q": "إيه الفرق بين If I get the visa, I will travel و If I got the visa, I would travel؟", "options": [{"text":"مفيش فرق"},{"text":"التانية بتتكلم عن الماضي"},{"text":"الأولى موقف ممكن يحصل، والتانية تخيل أقل احتمالًا"},{"text":"الأولى غلط"}], "answer": 2, "explain": "الشرط الأول للموقف الممكن، التاني للتخيل أو غير الواقعي." },
  { "q": "في إيميل شغل، أنهي جملة أليق؟", "options": [{"text":"Send me the numbers by Sunday."},{"text":"It would help if we had the numbers by Sunday."},{"text":"You must send numbers Sunday now."},{"text":"If you would send numbers, I would happy."}], "answer": 1, "explain": "الشرط التاني بيلطف الطلب وبيبقى مناسب للإيميل المهني." }
 ],
 "exercises": [
  { "task": "حوّل الجمل دي للشرط التاني: (1) I don't have a car, so I take the bus. (2) She doesn't speak English, so she can't join the meeting.", "hint": "ابدأ بـ If، وحوّل النفي للماضي، وبعدها would + المصدر.", "code": "1) If I had a car, I would drive to work. 2) If she spoke English, she could join the meeting.", "why": "could مقبولة زي would تقدر تستخدمها لما الجزء التاني فيه قدرة." },
  { "task": "اكتب 3 جمل عن شغلك أو دراستك بالشرط التاني: حاجة تتمناها، وحاجة هتغيرها، ونصيحة لحد.", "hint": "استخدم If I had… / If I were… / If I were you…", "code": "If I had more free time, I would study data analysis. If I were the team leader, I would start meetings with the numbers. If I were you, I would ask for the feedback in writing.", "why": "التلات أشكال دي هي اللي هتستخدمها فعلًا في الكلام عن الشغل." },
  { "task": "صحح الغلط في الجمل دي: (1) If I would know the answer, I would tell you. (2) If he will come early, we would start.", "hint": "شوف الفعل اللي بعد if الأول.", "code": "1) If I knew the answer, I would tell you. 2) If he came early, we would start. (أو: If he comes early, we will start — لو الموقف ممكن)", "why": "مفيش would ولا will بعد if." },
  { "task": "اكتب إيميل قصير (3-4 سطور) لمديرك تقترح فيه تغيير موعد اجتماع، باستخدام الشرط التاني.", "hint": "It would help if… / Would it be possible if…", "code": "Hi Omar, I hope you are well. It would help if we moved Thursday's meeting to the morning, because the finance report arrives at noon. If we met at ten, I would have the numbers ready before the call. Would that work for you?", "why": "الطلب المهذب في الشغل بيعتمد على would بدل الأوامر." }
 ]
},
{
 "id": "b1u1-vocab",
 "level": "B1",
 "skill": "core",
 "nav": "كلمات الشغل الحقيقية",
 "title": "📚 كلمات الشغل: collocations اللي بتفرق",
 "subtitle": "apply for / be responsible for / meet a deadline — الكلمة الصح مع الحرف الصح",
 "blocks": [
  { "type": "p", "text": "في الشغل، الغلط الأشهر مش في الجرامر، هو في الكلمة اللي بتروح مع كلمة تانية. الإنجليزي بيسميها collocations. لو قلت `I applied to the job` حد هيفهمك، بس `applied for the job` هي الصح. الفرق ده هو اللي بيفرق بين إنجليزي مقبول وإنجليزي محترف." },
  { "type": "h", "text": "أفعال الشغل وحروفها" },
  { "type": "table", "rows": [
    ["apply for", "a job / a scholarship / a visa", "قدم على"],
    ["be responsible for", "the report / the team / the budget", "مسؤول عن"],
    ["deal with", "customers / complaints / a problem", "بيتعامل مع"],
    ["work on", "a project / a task", "بيشتغل على"],
    ["report to", "the manager / the head of department", "بيتبع"],
    ["look after", "the accounts / the clients", "بيراعي / بيهتم بـ"],
    ["set up", "a meeting / a system", "بيعمل / بيجهز"],
    ["follow up", "with a client / on an email", "بيتابع"]
  ] },
  { "type": "note", "text": "لاحظ: apply for الوظيفة، لكن apply to الجامعة أو الشركة (المؤسسة نفسها). `I applied to Cairo University` و`I applied for a scholarship`. دي من الفروق اللي بتظهر في المقابلات." },
  { "type": "h", "text": "التعبيرات اللي بتتقال في الإيميل" },
  { "type": "list", "items": [
    "meet a deadline = تسلّم في الميعاد. عكسها miss a deadline.",
    "be on track = ماشي في الخطة. We are on track to finish by Thursday.",
    "get back to someone = ترد على حد بعدين. I will get back to you by Sunday.",
    "keep someone in the loop = تخلي حد في الصورة. Please keep me in the loop.",
    "take on responsibility = تاخد مسؤولية. She took on the training for new staff.",
    "run a meeting = تدير اجتماع. He runs the weekly meeting."
  ] },
  { "type": "h", "text": "أسماء بتتقال غلط" },
  { "type": "table", "rows": [
    ["❌ a work", "✅ work (غير معدود) أو a job", "شغل"],
    ["❌ an information", "✅ information (غير معدود)", "معلومة"],
    ["❌ a feedback", "✅ feedback / some feedback", "تقييم"],
    ["❌ a training", "✅ training / a training session", "تدريب"],
    ["❌ a research", "✅ research / a study", "بحث"]
  ] },
  { "type": "p", "text": "الكلمات دي غير معدودة في الإنجليزي، يعني مفيش a ولا جمع بـ s. الغلط ده بيظهر في الـ CV والإيميلات، وبيبان فورًا لأي حد بيقرا إنجليزي كويس. `I have three years of experience` مش `experiences`، و`Please send me the information` مش `informations`." }
 ],
 "quiz": [
  { "q": "اختار الصح: I want to ___ this job.", "options": [{"text":"apply for"},{"text":"apply to"},{"text":"apply on"},{"text":"apply with"}], "answer": 0, "explain": "الوظيفة بتاخد for: apply for a job." },
  { "q": "اختار الصح: She is responsible ___ the monthly report.", "options": [{"text":"of"},{"text":"for"},{"text":"on"},{"text":"about"}], "answer": 1, "explain": "be responsible for حاجة." },
  { "q": "«سلّم في الميعاد» بالإنجليزي؟", "options": [{"text":"met the deadline"},{"text":"made the deadline up"},{"text":"got the deadline"},{"text":"took the deadline"}], "answer": 0, "explain": "meet a deadline = تسلّم في الميعاد، وعكسها miss." },
  { "q": "أنهي جملة صح؟", "options": [{"text":"Please send me the informations."},{"text":"Please send me an information."},{"text":"Please send me the information."},{"text":"Please send me informations."}], "answer": 2, "explain": "information غير معدودة: مفيش a ولا s." },
  { "q": "«هرد عليك يوم الحد» — إيه الأنسب في إيميل؟", "options": [{"text":"I will answer you Sunday."},{"text":"I will get back to you by Sunday."},{"text":"I will reply back you on Sunday."},{"text":"I will return to you Sunday."}], "answer": 1, "explain": "get back to someone هي الصيغة المهنية الشائعة." },
  { "q": "اختار الصح: I applied ___ Cairo University last year.", "options": [{"text":"for"},{"text":"to"},{"text":"on"},{"text":"at"}], "answer": 1, "explain": "المؤسسة بتاخد to: applied to the university." }
 ],
 "exercises": [
  { "task": "املا الفراغ بالحرف الصح: (1) He deals ___ customer complaints. (2) I work ___ the budget with Sara. (3) She reports ___ the finance manager.", "hint": "deal with / work on / report to", "code": "1) with 2) on 3) to", "why": "التلات تركيبات دي بتتكرر في كل وصف وظيفي." },
  { "task": "صحح الكلمات غير المعدودة: I have five years of experiences and I need more informations about the trainings.", "hint": "شيل الـ s من التلات كلمات.", "code": "I have five years of experience and I need more information about the training.", "why": "experience بمعنى الخبرة، information، training — كلها غير معدودة." },
  { "task": "اكتب 4 جمل عن شغلك أو دراستك باستخدام 4 تعبيرات من الجدول.", "hint": "استخدم apply for, responsible for, meet a deadline, follow up.", "code": "I applied for an internship at a bank. I am responsible for the weekly report. We met the deadline on Thursday. I follow up with clients by email.", "why": "الاستخدام في جملة من حياتك هو اللي بيثبت الكلمة." },
  { "task": "اكتب إيميل من 3 سطور بتقول فيه إنك هتسلّم التقرير يوم الخميس وإنك محتاج معلومة من الفريق.", "hint": "استخدم on track, get back to you, information.", "code": "Hi team, we are on track to finish the report by Thursday. I need one piece of information from finance before we send it. Could you get back to me by Tuesday?", "why": "الإيميل القصير الواضح هو الشكل اللي الشركات بتطلبه." }
 ]
}
);
