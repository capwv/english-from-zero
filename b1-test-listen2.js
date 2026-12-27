/* B1 stage test — listening pool, second batch (clips 15 to 20).
   Loads after b1-test-listen.js and extends the same list. Each item still carries its own clip
   path, its own script line, and a key written for the recorded line.
   These six clips are not recorded yet: the play button falls back to the browser voice until the
   files land at audio/b1-listen-15.mp3 ... -20.mp3. */
(function () {
  if (!window.B1_LISTEN) window.B1_LISTEN = { items: [] };
  var L = window.B1_LISTEN.items;
  L.push(
    { id: 15, clip: "audio/b1-listen-15.mp3", script: "The meeting has been moved forward to nine thirty, not ten.",
      q: "What time has the meeting been moved to?", o: ["Ten o'clock", "Nine thirty", "Nine o'clock", "It is cancelled"], a: 1, e: "moved forward to nine thirty — يعني قدّموه، مش أجّلوه." },
    { id: 16, clip: "audio/b1-listen-16.mp3", script: "I sent the invoice on Monday, and the payment arrived on Friday.",
      q: "When did the payment arrive?", o: ["Monday", "Wednesday", "Friday", "It has not arrived"], a: 2, e: "the payment arrived on Friday." },
    { id: 17, clip: "audio/b1-listen-17.mp3", script: "The team needs two more days to finish the report.",
      q: "How many more days does the team need?", o: ["One", "Two", "Three", "Four"], a: 1, e: "two more days." },
    { id: 18, clip: "audio/b1-listen-18.mp3", script: "We have three suppliers, and only one of them delivers on time.",
      q: "How many suppliers deliver on time?", o: ["Three", "Two", "One", "None"], a: 2, e: "only one of them delivers on time." },
    { id: 19, clip: "audio/b1-listen-19.mp3", script: "The client asked for a discount of five per cent, and we offered three.",
      q: "What did we offer?", o: ["Five per cent", "Three per cent", "Nothing", "Ten per cent"], a: 1, e: "we offered three — والعميل طلب خمسة." },
    { id: 20, clip: "audio/b1-listen-20.mp3", script: "Please send the figures by Wednesday noon at the latest.",
      q: "When are the figures needed at the latest?", o: ["Wednesday noon", "Wednesday evening", "Thursday noon", "Friday"], a: 0, e: "by Wednesday noon at the latest." }
  );
})();
