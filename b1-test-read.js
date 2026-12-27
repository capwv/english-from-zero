/* B1 stage test — reading passages and items.
   Each paper draws two passages (five items each), so a retake never repeats a passage.
   window.B1_READ = { passages: { A: {title, text}, ... }, items: [{p, q, o, a, e}, ...] } */
(function () {
  if (window.B1_READ) return;
  window.B1_READ = {
    passages: {
      A: {
        title: "Passage A — my first job",
        text: "When I was nineteen I took a summer job in a small printing shop. The owner hired me to answer the phone, but by the second week I was pricing jobs and calling suppliers. The first month was hard: I made three mistakes on one order and the shop lost money. The owner did not shout. He sat with me and went through the invoice line by line. After six weeks I stopped seeing the shop as a list of tasks and started seeing it as a system: the order, the paper, the machine and the customer are four connected parts, and a delay in one shows up in all four. I would not recommend that shop to a friend looking for an easy job, and I would not recommend the salary. But I would recommend the experience of being responsible for something real while someone was willing to correct me."
      },
      B: {
        title: "Passage B — a reason and a time",
        text: "A task without feedback is just stress. Most people calm down when they hear a time, and almost nobody calms down when they hear a reason. In one week I called forty customers about late orders. At first I explained why the order was late: the supplier, the paper, the machine. Half of them stayed angry. Then I changed one thing: I said what I knew, what I did not know, and the exact time I would call back. The angry calls fell by half. The lesson is not that reasons do not matter. It is that a reason without a time sounds like an excuse, and a time without a reason sounds like a promise someone is willing to keep. Customers are not always right, but they are always waiting, and the waiting is what they are angry about."
      },
      C: {
        title: "Passage C — working from home",
        text: "From January, everyone in the operations team works from home on Tuesdays and Thursdays. The office stays open on those days for anyone who needs the printers or a quiet room, but you must book a desk by Monday at noon. Meetings move online, and the weekly review stays on Wednesday at ten so that everyone has one fixed hour in the office. The change is a trial for three months. In March we will ask each team what worked and what did not, and the decision for the rest of the year will be based on those answers, not on how the managers feel about it."
      },
      D: {
        title: "Passage D — watching or doing",
        text: "Two students asked me the same question last week: is a big company internship worth it if you only watch? An internship where you only watch teaches you what good work looks like, and that has value, but it is not the same as doing work under pressure. If you have to choose, choose the smaller company where someone is willing to correct you. The salary will be worse and the office will be noisy. What you want is one person who will read your work and tell you what is wrong with it, line by line, at least once a week. That is the only thing I would put a condition on: provided that someone corrects you, take the small company."
      }
    },
    items: [
      { p: "A", q: "What was the writer hired to do?", o: ["Price jobs", "Answer the phone", "Call suppliers", "Manage the shop"], a: 1, e: "The owner hired me to answer the phone — الحاجات التانية اتعلمها بعدين." },
      { p: "A", q: "How long did it take before he saw the shop as a system?", o: ["Two weeks", "One month", "Six weeks", "Three months"], a: 2, e: "After six weeks I stopped seeing the shop as a list of tasks." },
      { p: "A", q: "What did the owner do after the mistakes?", o: ["He shouted at him", "He fired him", "He went through the invoice with him line by line", "He changed the supplier"], a: 2, e: "He did not shout. He sat with me and went through the invoice line by line." },
      { p: "A", q: "What does the writer say about the salary?", o: ["It was fair", "He would not recommend it", "It was the best part", "It was never paid"], a: 1, e: "I would not recommend the salary." },
      { p: "A", q: "What does he mean by «a system»?", o: ["A list of tasks", "Four connected parts where a delay in one shows up in all four", "A machine he learned to use", "The owner's way of working"], a: 1, e: "النص بيشرحها صريحة: أربع أجزاء متصلة، والتأخير في واحد بيبان في الكل." },

      { p: "B", q: "According to the text, most people calm down when they hear ___.", o: ["a reason", "a time", "an apology", "a discount"], a: 1, e: "Most people calm down when they hear a time, and almost nobody calms down when they hear a reason." },
      { p: "B", q: "What was the writer's first approach with angry customers?", o: ["Explaining why the order was late", "Offering a refund", "Transferring the call", "Saying nothing"], a: 0, e: "At first I explained why the order was late." },
      { p: "B", q: "What happened after he changed what he said?", o: ["Nothing changed", "Angry calls fell by half", "All customers stopped calling", "The orders got later"], a: 1, e: "The angry calls fell by half." },
      { p: "B", q: "«A reason without a time sounds like ___» completes with:", o: ["an excuse", "a promise", "a report", "a warning"], a: 0, e: "a reason without a time sounds like an excuse." },
      { p: "B", q: "The writer's view of customers is that they ___.", o: ["are always right", "are always waiting, and that is what angers them", "never listen to reasons", "only care about money"], a: 1, e: "Customers are not always right, but they are always waiting, and the waiting is what they are angry about." },

      { p: "C", q: "Which days does the operations team work from home?", o: ["Monday and Wednesday", "Tuesday and Thursday", "Wednesday and Friday", "Every day"], a: 1, e: "works from home on Tuesdays and Thursdays." },
      { p: "C", q: "To use a desk in the office you must ___.", o: ["ask a manager", "book it by Monday at noon", "arrive before nine", "pay a fee"], a: 1, e: "you must book a desk by Monday at noon." },
      { p: "C", q: "What happens to the weekly review?", o: ["It moves online", "It is cancelled", "It stays on Wednesday at ten", "It moves to Monday"], a: 2, e: "the weekly review stays on Wednesday at ten." },
      { p: "C", q: "How long is the trial?", o: ["One month", "Three months", "Six months", "A year"], a: 1, e: "The change is a trial for three months." },
      { p: "C", q: "The decision in March will be based on ___.", o: ["the managers' feelings", "what each team reports worked and did not work", "the number of desks booked", "the cost of the office"], a: 1, e: "based on those answers, not on how the managers feel about it." },

      { p: "D", q: "What does the writer say a watching-only internship teaches?", o: ["Nothing at all", "What good work looks like, but not doing work under pressure", "How to manage a team", "How to ask for a higher salary"], a: 1, e: "teaches you what good work looks like… but it is not the same as doing work under pressure." },
      { p: "D", q: "If a student has to choose, the writer says choose ___.", o: ["the big company", "the smaller company where someone corrects you", "the one with the better salary", "the one closest to home"], a: 1, e: "choose the smaller company where someone is willing to correct you." },
      { p: "D", q: "What does he say about the salary at the small company?", o: ["It will be better", "It will be worse", "It is not mentioned", "It is the same"], a: 1, e: "The salary will be worse and the office will be noisy." },
      { p: "D", q: "What is the one condition he puts on the choice?", o: ["The internship must be paid", "Someone must be willing to correct you", "The company must be famous", "The internship must be short"], a: 1, e: "provided that someone corrects you, take the small company." },
      { p: "D", q: "«provided that» in the last sentence means ___.", o: ["although", "on the condition that", "because", "unless"], a: 1, e: "provided that = بشرط إن." }
    ]
  };
})();
