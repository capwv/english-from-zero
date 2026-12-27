/* A2 stage test — listening pool. Fifteen clips, five per paper, each with its own short script.
   Transcripts stay hidden until the paper is submitted. The clip files are recorded by Ahmed in
   his own voice; until audio/a2-listen-NN.mp3 exist the play button falls back to the browser voice,
   so the A2 gate is not deployed before the recordings land. */
(function () {
  if (window.A2_LISTEN) return;
  window.A2_LISTEN = [
    { id: 1, clip: 'audio/a2-listen-01.mp3', script: 'Yesterday I went to the market and bought some bread.', q: 'What did the speaker buy?', o: ['Some bread', 'Some milk', 'A ticket', 'A phone'], a: 0, e: 'bought some bread.' },
    { id: 2, clip: 'audio/a2-listen-02.mp3', script: 'I am going to visit my grandmother next Friday.', q: 'When is the speaker going to visit?', o: ['Last Friday', 'Next Friday', 'Tomorrow morning', 'On Sunday'], a: 1, e: 'next Friday.' },
    { id: 3, clip: 'audio/a2-listen-03.mp3', script: 'Cairo is bigger than Assiut, but it is much noisier.', q: 'What does the speaker say about Cairo?', o: ['It is smaller and quieter', 'It is bigger but noisier', 'It is bigger and quieter', 'It is the same as Assiut'], a: 1, e: 'bigger than Assiut, but much noisier.' },
    { id: 4, clip: 'audio/a2-listen-04.mp3', script: 'I have lived in this flat for three years.', q: 'How long has the speaker lived there?', o: ['Three months', 'Three weeks', 'Three years', 'Thirty years'], a: 2, e: 'for three years.' },
    { id: 5, clip: 'audio/a2-listen-05.mp3', script: 'You must show your ticket at the door.', q: 'What must you show at the door?', o: ['Your ticket', 'Your passport', 'Your bag', 'Your phone'], a: 0, e: 'show your ticket.' },
    { id: 6, clip: 'audio/a2-listen-06.mp3', script: 'I usually have breakfast at seven, but on Fridays I sleep late.', q: 'What does the speaker do on Fridays?', o: ['Works early', 'Sleeps late', 'Eats at seven', 'Goes to the market'], a: 1, e: 'on Fridays I sleep late.' },
    { id: 7, clip: 'audio/a2-listen-07.mp3', script: 'There is not any milk left, so we need to buy some.', q: 'Why do they need to buy milk?', o: ['The milk is old', 'There is not any left', 'They have guests', 'The shop is closed'], a: 1, e: 'There is not any milk left.' },
    { id: 8, clip: 'audio/a2-listen-08.mp3', script: 'My brother is a nurse and he works at night.', q: 'When does the brother work?', o: ['In the morning', 'In the afternoon', 'At night', 'At the weekend only'], a: 2, e: 'he works at night.' },
    { id: 9, clip: 'audio/a2-listen-09.mp3', script: 'She has just finished her homework.', q: 'What has she just finished?', o: ['Her dinner', 'Her homework', 'Her exam', 'Her work'], a: 1, e: 'finished her homework.' },
    { id: 10, clip: 'audio/a2-listen-10.mp3', script: 'We should leave now if we want to catch the bus.', q: 'Why should they leave now?', o: ['To catch the bus', 'To meet a friend', 'To buy a ticket', 'To eat dinner'], a: 0, e: 'if we want to catch the bus.' },
    { id: 11, clip: 'audio/a2-listen-11.mp3', script: 'The restaurant was full, so we ate at a small cafe near the station.', q: 'Where did they eat?', o: ['At the restaurant', 'At home', 'At a cafe near the station', 'At the station cafe in the market'], a: 2, e: 'we ate at a small cafe near the station.' },
    { id: 12, clip: 'audio/a2-listen-12.mp3', script: 'I cannot come tomorrow because I have an exam.', q: 'Why can the speaker not come?', o: ['Because of work', 'Because of an exam', 'Because of a trip', 'Because of a meeting'], a: 1, e: 'because I have an exam.' },
    { id: 13, clip: 'audio/a2-listen-13.mp3', script: 'This is the cheapest phone in the shop, but it is also the slowest.', q: 'What does the speaker say about the phone?', o: ['Cheapest and fastest', 'Cheapest but slowest', 'Most expensive but fastest', 'Cheapest and newest'], a: 1, e: 'the cheapest phone in the shop, but also the slowest.' },
    { id: 14, clip: 'audio/a2-listen-14.mp3', script: 'He has never been to Alexandria, but he wants to go next summer.', q: 'Where does he want to go?', o: ['To Assiut', 'To Alexandria', 'To Cairo', 'To the market'], a: 1, e: 'he wants to go to Alexandria next summer.' },
    { id: 15, clip: 'audio/a2-listen-15.mp3', script: 'I take the bus to work, and it takes about twenty minutes.', q: 'How long is the journey?', o: ['About ten minutes', 'About twenty minutes', 'About an hour', 'About five minutes'], a: 1, e: 'it takes about twenty minutes.' }
  ];
})();
