/* B1 stage test — listening items.
   Each item has its own short clip (one voice line), its own script (the text that clip says),
   and an answer key built from that script. The transcript is shown only after the paper is
   submitted, never while it is open.
   Placeholder playback: if audio/b1-listen-NN.mp3 is not there yet, the browser speaks the
   script so the item is playable. The key is written for the recorded line, not for the voice.
   window.B1_LISTEN = { items: [{id, clip, script, q, o, a, e}, ...] } */
(function () {
  if (window.B1_LISTEN) return;
  window.B1_LISTEN = {
    items: [
      { id: 1, clip: "audio/b1-listen-01.mp3", script: "The delivery moved from the tenth to the eighteenth, because the supplier moved our slot.",
        q: "The delivery moved from the 10th to ___.", o: ["the 14th", "the 18th", "the 9th", "the 20th"], a: 1, e: "الراوي بيقول eighteenth، يعني ١٨." },
      { id: 2, clip: "audio/b1-listen-02.mp3", script: "We can print the first two hundred units locally, and the rest stays with the supplier.",
        q: "How many units can be printed locally?", o: ["100", "200", "500", "all of them"], a: 1, e: "the first two hundred units." },
      { id: 3, clip: "audio/b1-listen-03.mp3", script: "The local printing costs about eight per cent more on those units.",
        q: "The local printing costs about ___ more.", o: ["5%", "8%", "10%", "15%"], a: 1, e: "eight per cent more." },
      { id: 4, clip: "audio/b1-listen-04.mp3", script: "I need the revised cost before five today, not tomorrow morning.",
        q: "When does she need the revised cost?", o: ["Tomorrow morning", "Before five today", "Thursday", "The 14th"], a: 1, e: "before five today، والنص بينفي tomorrow." },
      { id: 5, clip: "audio/b1-listen-05.mp3", script: "Tell me the day you know, not the day you have a solution.",
        q: "What does she ask him to change?", o: ["Call her every day", "Tell her the day he knows, not the day he has a solution", "Email her manager instead", "Change the supplier"], a: 1, e: "الجملة واضحة: يوم ما يعرف، مش يوم ما يلاقي حل." },
      { id: 6, clip: "audio/b1-listen-06.mp3", script: "I will call you on Thursday to confirm the schedule.",
        q: "When will he call to confirm?", o: ["Monday", "Wednesday", "Thursday", "Friday"], a: 2, e: "I will call you on Thursday." },
      { id: 7, clip: "audio/b1-listen-07.mp3", script: "The client wants the report by Sunday, so we cannot miss that deadline.",
        q: "When does the client want the report?", o: ["Friday", "Saturday", "Sunday", "Monday"], a: 2, e: "by Sunday." },
      { id: 8, clip: "audio/b1-listen-08.mp3", script: "I should have told you about the delay on Monday.",
        q: "«I should have told you» means ___.", o: ["I must tell you now", "I was supposed to tell you earlier", "I will tell you later", "I will not tell you"], a: 1, e: "should have + التصريف التالت = كان المفروض عملتها قبل كده." },
      { id: 9, clip: "audio/b1-listen-09.mp3", script: "The meeting has been put off until Monday morning.",
        q: "When is the meeting now?", o: ["Monday morning", "Monday evening", "This morning", "It is cancelled"], a: 0, e: "put off = أجّل، والميعاد الجديد Monday morning." },
      { id: 10, clip: "audio/b1-listen-10.mp3", script: "I am afraid we have to call off Friday's session.",
        q: "What happens to Friday's session?", o: ["It is moved to Monday", "It is cancelled", "It starts earlier", "It moves online"], a: 1, e: "call off = إلغاء نهائي، مش تأجيل." },
      { id: 11, clip: "audio/b1-listen-11.mp3", script: "Please keep me in the loop about the pricing.",
        q: "What does «keep me in the loop» mean?", o: ["Send me the invoice", "Keep me informed", "Call me once a month", "Put me in a meeting"], a: 1, e: "keep someone in the loop = خليني على علم أول بأول." },
      { id: 12, clip: "audio/b1-listen-12.mp3", script: "The invoice goes out before payment, and the receipt after it.",
        q: "Which document goes out before payment?", o: ["The receipt", "The invoice", "The report", "The contract"], a: 1, e: "invoice قبل الدفع، وreceipt بعده." },
      { id: 13, clip: "audio/b1-listen-13.mp3", script: "She is in charge of the Cairo office now.",
        q: "What is her role in the Cairo office?", o: ["She works there part time", "She is in charge of it", "She is leaving it", "She visits it monthly"], a: 1, e: "in charge of = مسؤولة عن." },
      { id: 14, clip: "audio/b1-listen-14.mp3", script: "We ran out of paper on Friday, so the printing stopped.",
        q: "Why did the printing stop?", o: ["The machine broke", "They ran out of paper", "The client cancelled", "The team was away"], a: 1, e: "ran out of paper = الورق خلص." }
    ]
  };
})();
