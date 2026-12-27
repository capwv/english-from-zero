/* B1 stage test — reading pool, second batch (passages E to J).
   Loads after b1-test-read.js and extends the same pool, so the engine sees one list. */
(function () {
  if (!window.B1_READ) window.B1_READ = { passages: {}, items: [] };
  var P = window.B1_READ.passages, I = window.B1_READ.items;

  P.E = {
    title: "Passage E — the price letter",
    text: "When our paper supplier raised prices by nine per cent, my first idea was to write a short email saying we would leave. My manager stopped me. She said a threat you cannot keep is worse than no threat at all, and we both knew we could not move the order in less than two months. So we wrote a different letter. We accepted the increase for the next order, asked for the price list in writing, and asked for one thing: a fixed price for the following six months. The supplier agreed to four months. That was less than we asked for and more than we had before. The lesson stayed with me. In a negotiation, do not ask for what sounds strong; ask for what the other side can actually give you today."
  };
  I.push(
    { p: "E", q: "What was the writer's first idea?", o: ["To accept the increase", "To write an email saying they would leave", "To call the supplier", "To reduce the order"], a: 1, e: "my first idea was to write a short email saying we would leave." },
    { p: "E", q: "Why did the manager stop him?", o: ["Because the supplier was a friend", "Because a threat you cannot keep is worse than no threat", "Because the price was fair", "Because he was too busy"], a: 1, e: "a threat you cannot keep is worse than no threat at all." },
    { p: "E", q: "What did they ask for in the letter?", o: ["A discount of nine per cent", "A fixed price for six months", "A new supplier", "A longer delivery time"], a: 1, e: "asked for one thing: a fixed price for the following six months." },
    { p: "E", q: "What did the supplier agree to?", o: ["Six months", "Four months", "Nothing", "Nine per cent off"], a: 1, e: "The supplier agreed to four months." },
    { p: "E", q: "What is the lesson of the passage?", o: ["Always threaten to leave", "Ask for what sounds strong", "Ask for what the other side can give you today", "Never accept a price increase"], a: 2, e: "do not ask for what sounds strong; ask for what the other side can actually give you today." }
  );

  P.F = {
    title: "Passage F — a meeting that should have been an email",
    text: "The weekly status meeting at our office used to take ninety minutes. Forty of those minutes were spent reading numbers that everyone already had in a shared file. When the new manager arrived, she did three things. She moved the numbers into one page that everybody reads before the meeting. She cut the meeting to thirty minutes. And she made one rule: if a question needs more than two minutes, it goes to a separate call with only the people involved. Attendance stayed the same, and the decisions did not get worse. In fact two projects that had been stuck for weeks were finished in the following month, because the people who owned them stopped waiting for the weekly meeting to raise the problem."
  };
  I.push(
    { p: "F", q: "How long did the weekly meeting use to take?", o: ["Thirty minutes", "Forty minutes", "Ninety minutes", "Two hours"], a: 2, e: "used to take ninety minutes." },
    { p: "F", q: "What were forty minutes spent on?", o: ["Reading numbers everyone already had", "Discussing new projects", "Solving customer problems", "Training new staff"], a: 0, e: "Forty of those minutes were spent reading numbers that everyone already had." },
    { p: "F", q: "What was the manager's rule about long questions?", o: ["They are banned", "They go to a separate call with only the people involved", "They wait for next week", "They are written down"], a: 1, e: "if a question needs more than two minutes, it goes to a separate call with only the people involved." },
    { p: "F", q: "What happened to attendance?", o: ["It fell", "It stayed the same", "It doubled", "It is not mentioned"], a: 1, e: "Attendance stayed the same, and the decisions did not get worse." },
    { p: "F", q: "Why did two stuck projects finish the following month?", o: ["They got more money", "The owners stopped waiting for the weekly meeting to raise the problem", "The manager did the work herself", "The clients changed the brief"], a: 1, e: "because the people who owned them stopped waiting for the weekly meeting to raise the problem." }
  );

  P.G = {
    title: "Passage G — one day, two hundred parcels",
    text: "Youssef drives a delivery van in a city of four million people. He starts at six and plans his day in the first ten minutes, because after that the phone does not stop. His rule is simple: the parcels with a time window go first, and the ones without a window go last. He says the mistake new drivers make is to follow the map in order. The map does not know that a school street is closed at eight, or that the building with the slow lift has thirty parcels today. He also calls ahead for the three addresses he knows are difficult, and that one call saves him about twenty minutes every day. He does not finish earlier than other drivers. He finishes less tired."
  };
  I.push(
    { p: "G", q: "When does Youssef plan his day?", o: ["The night before", "In the first ten minutes after six", "After the first delivery", "At lunch"], a: 1, e: "He starts at six and plans his day in the first ten minutes." },
    { p: "G", q: "Which parcels does he deliver first?", o: ["The heaviest", "The ones with a time window", "The closest", "The ones for businesses"], a: 1, e: "the parcels with a time window go first." },
    { p: "G", q: "What mistake does he say new drivers make?", o: ["Starting too late", "Following the map in order", "Taking too many breaks", "Driving too fast"], a: 1, e: "the mistake new drivers make is to follow the map in order." },
    { p: "G", q: "What does calling ahead do for him?", o: ["It makes customers happy only", "It saves him about twenty minutes a day", "It reduces his parcels", "It changes his route"], a: 1, e: "that one call saves him about twenty minutes every day." },
    { p: "G", q: "How does his day end compared with other drivers?", o: ["He finishes earlier", "He finishes later", "He finishes less tired", "He works extra hours"], a: 2, e: "He does not finish earlier than other drivers. He finishes less tired." }
  );

  P.H = {
    title: "Passage H — a course review nobody asked for",
    text: "I finished the data course last month, and I want to write the review I wish I had read. The first half is good: the instructor explains cleaning data slowly and shows the mistakes she makes herself, which is rare. The second half is thin. Six lessons on dashboards repeat the same three ideas, and the final project asks you to copy a template rather than build anything. The certificate says forty hours. My honest estimate is twenty hours of real work and twenty hours of watching. Would I take it again? Yes, but only for the first half, and only if someone else is paying. If you are paying yourself, buy a book, do the exercises, and ask a working analyst to look at your work once a week. That will teach you more in a month."
  };
  I.push(
    { p: "H", q: "What does the writer praise about the first half?", o: ["The speed", "The instructor shows her own mistakes", "The final project", "The certificate"], a: 1, e: "shows the mistakes she makes herself, which is rare." },
    { p: "H", q: "What is the problem with the second half?", o: ["It is too short", "Six lessons repeat the same three ideas and the project copies a template", "The instructor is absent", "It is in another language"], a: 1, e: "Six lessons on dashboards repeat the same three ideas, and the final project asks you to copy a template." },
    { p: "H", q: "What is the writer's honest estimate of the hours?", o: ["Forty hours of real work", "Twenty hours of real work and twenty of watching", "Ten hours", "Sixty hours"], a: 1, e: "My honest estimate is twenty hours of real work and twenty hours of watching." },
    { p: "H", q: "Under what condition would he take the course again?", o: ["If it were cheaper", "Only for the first half, and only if someone else is paying", "If it had more lessons", "If it gave a better certificate"], a: 1, e: "Yes, but only for the first half, and only if someone else is paying." },
    { p: "H", q: "What does he suggest to someone paying themselves?", o: ["Wait for a discount", "Buy a book, do the exercises, and get weekly feedback from a working analyst", "Take the course anyway", "Find a free course"], a: 1, e: "buy a book, do the exercises, and ask a working analyst to look at your work once a week." }
  );

  P.I = {
    title: "Passage I — the interview I did not get",
    text: "I did not get the job, and the feedback was more useful than the offer would have been. The interviewer said my answers were correct but general. When she asked how I handle a late supplier, I described what a good company should do. She wanted to know what I did last March, with which supplier, and what it cost. I had the story in my head; I had never written it down. Since then I keep four stories ready, each with a number in it: a problem I solved, a mistake I made, a time I disagreed with a manager, and a time I learned something faster than expected. I did not get that job. I got the next one, and the difference was not my English. It was that I stopped describing and started telling."
  };
  I.push(
    { p: "I", q: "What did the interviewer say about his answers?", o: ["They were wrong", "They were correct but general", "They were too long", "They were in the wrong language"], a: 1, e: "my answers were correct but general." },
    { p: "I", q: "What did she want to hear about the late supplier?", o: ["What a good company should do", "What he did last March, with which supplier, and what it cost", "The supplier's name only", "A book he read"], a: 1, e: "She wanted to know what I did last March, with which supplier, and what it cost." },
    { p: "I", q: "What does he keep ready now?", o: ["A list of companies", "Four stories, each with a number in it", "A written exam", "A reference letter"], a: 1, e: "I keep four stories ready, each with a number in it." },
    { p: "I", q: "Which story is NOT one of the four?", o: ["A problem he solved", "A mistake he made", "A time he disagreed with a manager", "A holiday he enjoyed"], a: 3, e: "الأربعة: مشكلة حلّها، غلطة عملها، خلاف مع مدير، وحاجة اتعلمها أسرع من المتوقع." },
    { p: "I", q: "What made the difference in the next interview?", o: ["Better English", "He stopped describing and started telling", "A better CV", "A friend inside the company"], a: 1, e: "the difference was not my English. It was that I stopped describing and started telling." }
  );

  P.J = {
    title: "Passage J — the budget memo",
    text: "To all team leads. The training budget for the second half of the year is cut by thirty per cent. This is not a decision about who deserves training; it is a decision about cash, and the finance team has to find the money somewhere. Three rules apply from Monday. First, any course above five hundred pounds needs my written approval before you book it. Second, we pay for courses that end with something we can use: a report, a tool, a process we change. Third, if two people need the same course, one of them teaches the other in a one-hour session, and we pay for one seat. I know this is uncomfortable. Send me your list of what you would cut last, and I will protect as much of it as I can."
  };
  I.push(
    { p: "J", q: "How much is the training budget cut by?", o: ["Thirteen per cent", "Thirty per cent", "Half", "Five hundred pounds"], a: 1, e: "cut by thirty per cent." },
    { p: "J", q: "What does the writer say the cut is about?", o: ["Who deserves training", "Cash", "Poor performance", "A new strategy"], a: 1, e: "it is a decision about cash." },
    { p: "J", q: "What needs written approval?", o: ["Any course", "Any course above five hundred pounds", "Any course with two people", "Any course in the second half"], a: 1, e: "any course above five hundred pounds needs my written approval before you book it." },
    { p: "J", q: "What must a paid course end with?", o: ["A certificate", "Something the team can use: a report, a tool, or a changed process", "A test", "A presentation to the manager"], a: 1, e: "we pay for courses that end with something we can use." },
    { p: "J", q: "What does the writer ask team leads to send?", o: ["A list of courses they want", "A list of what they would cut last", "A budget plan", "Names of people to train"], a: 1, e: "Send me your list of what you would cut last, and I will protect as much of it as I can." }
  );
})();
