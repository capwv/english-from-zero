/* A1 stage test — listening pool. Fifteen clips, five per paper, each with its own short script.
   Transcripts are hidden until the paper is submitted. Until the recorded files exist the play
   button speaks the script with the browser voice. */
(function () {
  if (window.A1_LISTEN) return;
  window.A1_LISTEN = [
    { id: 1, clip: 'audio/a1-listen-01.mp3', script: 'My name is Sara and I am twenty years old.', q: 'How old is Sara?', o: ['Twelve', 'Twenty', 'Twenty-two', 'Thirty'], a: 1, e: 'I am twenty years old.' },
    { id: 2, clip: 'audio/a1-listen-02.mp3', script: 'I work in a hospital in Cairo.', q: 'Where does the speaker work?', o: ['In a school', 'In a hospital', 'In a bank', 'In a shop'], a: 1, e: 'I work in a hospital.' },
    { id: 3, clip: 'audio/a1-listen-03.mp3', script: 'The class starts at nine in the morning.', q: 'What time does the class start?', o: ['At eight', 'At nine', 'At ten', 'At eleven'], a: 1, e: 'starts at nine.' },
    { id: 4, clip: 'audio/a1-listen-04.mp3', script: 'I have two brothers and one sister.', q: 'How many brothers does the speaker have?', o: ['One', 'Two', 'Three', 'None'], a: 1, e: 'two brothers and one sister.' },
    { id: 5, clip: 'audio/a1-listen-05.mp3', script: 'She goes to work by train every day.', q: 'She goes to work by ___.', o: ['By bus', 'By car', 'By train', 'She walks'], a: 2, e: 'by train.' },
    { id: 6, clip: 'audio/a1-listen-06.mp3', script: 'The shop opens at eight and closes at ten.', q: 'When does the shop close?', o: ['At eight', 'At nine', 'At ten', 'At eleven'], a: 2, e: 'closes at ten.' },
    { id: 7, clip: 'audio/a1-listen-07.mp3', script: 'We have lunch at two o\'clock.', q: 'What time is lunch?', o: ['At twelve', 'At one', 'At two', 'At three'], a: 2, e: 'at two o\'clock.' },
    { id: 8, clip: 'audio/a1-listen-08.mp3', script: 'My father is a teacher in a small school.', q: 'The father works as a ___.', o: ['A driver', 'A teacher', 'A doctor', 'A farmer'], a: 1, e: 'My father is a teacher.' },
    { id: 9, clip: 'audio/a1-listen-09.mp3', script: 'I live in Assiut with my family.', q: 'Where does the speaker live?', o: ['Cairo', 'Alexandria', 'Assiut', 'Giza'], a: 2, e: 'I live in Assiut.' },
    { id: 10, clip: 'audio/a1-listen-10.mp3', script: 'The meeting is on Monday at ten.', q: 'When is the meeting?', o: ['Sunday at ten', 'Monday at ten', 'Monday at two', 'Friday at ten'], a: 1, e: 'on Monday at ten.' },
    { id: 11, clip: 'audio/a1-listen-11.mp3', script: 'Can I have a coffee, please?', q: 'What does the speaker want?', o: ['Tea', 'Coffee', 'Water', 'Juice'], a: 1, e: 'a coffee.' },
    { id: 12, clip: 'audio/a1-listen-12.mp3', script: 'My sister is ten years old and she is at school.', q: 'How old is the sister?', o: ['Five', 'Ten', 'Twelve', 'Twenty'], a: 1, e: 'ten years old.' },
    { id: 13, clip: 'audio/a1-listen-13.mp3', script: 'The ticket costs twenty pounds.', q: 'How much is the ticket?', o: ['Twelve pounds', 'Twenty pounds', 'Twenty-two pounds', 'Thirty pounds'], a: 1, e: 'twenty pounds.' },
    { id: 14, clip: 'audio/a1-listen-14.mp3', script: 'I study English every evening at home.', q: 'When does the speaker study English?', o: ['Every morning', 'Every evening', 'On Friday', 'At work'], a: 1, e: 'every evening at home.' },
    { id: 15, clip: 'audio/a1-listen-15.mp3', script: 'Please close the window. It is cold.', q: 'What does the speaker ask for?', o: ['To open the door', 'To close the window', 'To turn on the light', 'To open the window'], a: 1, e: 'close the window.' }
  ];
})();
