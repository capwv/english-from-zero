/* A1 stage test — grammar and vocabulary pools.
   A1 means A1: present simple and continuous, to be, articles, plurals, there is/are, can,
   prepositions, question words, some/any, possessives, and everyday vocabulary.
   window.A1_BANK = { grammar: [...], vocab: [...] } */
(function () {
  if (window.A1_BANK) return;
  window.A1_BANK = {
    grammar: [
      { q: 'She ___ a teacher.', o: ['is', 'are', 'am', 'be'], a: 0, e: 'مع she بنستخدم is.' },
      { q: 'They ___ from Cairo.', o: ['is', 'am', 'are', 'be'], a: 2, e: 'مع they بنستخدم are.' },
      { q: 'I ___ a student.', o: ['is', 'am', 'are', 'be'], a: 1, e: 'مع I بنستخدم am.' },
      { q: '___ you like coffee?', o: ['Do', 'Does', 'Is', 'Are'], a: 0, e: 'مع you في المضارع البسيط بنستخدم Do.' },
      { q: 'He ___ to work by bus every day.', o: ['go', 'goes', 'going', 'is go'], a: 1, e: 'مع he الفعل بياخد s: goes.' },
      { q: 'I ___ TV now.', o: ['watch', 'am watching', 'watches', 'watching'], a: 1, e: 'now = دلوقتي، فالمضارع المستمر: am + ing.' },
      { q: 'There ___ two books on the table.', o: ['is', 'are', 'am', 'be'], a: 1, e: 'مع الجمع بنستخدم there are.' },
      { q: 'This is ___ apple.', o: ['a', 'an', 'the', 'some'], a: 1, e: 'قبل حرف متحرك (a, e, i, o, u) بنستخدم an.' },
      { q: 'I have two ___.', o: ['child', 'childs', 'children', 'childrens'], a: 2, e: 'جمع child هو children.' },
      { q: '___ is your name?', o: ['What', 'Who', 'Where', 'When'], a: 0, e: 'بنسأل عن الاسم بـ What.' },
      { q: '___ do you live?', o: ['What', 'Who', 'Where', 'How'], a: 2, e: 'بنسأل عن المكان بـ Where.' },
      { q: 'I ___ swim, but I can\'t drive.', o: ['can', 'cans', 'can to', 'am can'], a: 0, e: 'can + مصدر من غير to.' },
      { q: 'The book is ___ the table.', o: ['on', 'in', 'at', 'to'], a: 0, e: 'on = على السطح.' },
      { q: 'We have ___ milk in the fridge.', o: ['a', 'an', 'some', 'many'], a: 2, e: 'some مع غير المعدود في الإثبات.' },
      { q: 'There aren\'t ___ chairs in the room.', o: ['some', 'any', 'a', 'much'], a: 1, e: 'any في النفي والسؤال.' },
      { q: 'This is my sister. ___ name is Mona.', o: ['His', 'Her', 'Their', 'Its'], a: 1, e: 'sister مؤنث، فـ Her.' },
      { q: 'My brother ___ football every Friday.', o: ['play', 'plays', 'playing', 'is play'], a: 1, e: 'مع he/she/it الفعل بياخد s.' },
      { q: '___ old are you?', o: ['How', 'What', 'Who', 'Where'], a: 0, e: 'How old are you? = عندك كام سنة؟' },
      { q: 'I ___ not like fish.', o: ['do', 'does', 'am', 'is'], a: 0, e: 'النفي في المضارع البسيط مع I: do not.' },
      { q: 'She ___ not work on Friday.', o: ['do', 'does', 'is', 'are'], a: 1, e: 'مع she في النفي: does not.' },
      { q: 'Look! The baby ___.', o: ['cries', 'is crying', 'cry', 'are crying'], a: 1, e: 'Look! = دلوقتي، فالمضارع المستمر.' },
      { q: 'How many ___ are there?', o: ['student', 'students', 'a student', 'student\'s'], a: 1, e: 'بعد how many بنستخدم الجمع.' },
      { q: 'I get up ___ seven o\'clock.', o: ['in', 'on', 'at', 'to'], a: 2, e: 'مع الساعة بنستخدم at.' },
      { q: 'We go to school ___ Sunday.', o: ['in', 'on', 'at', 'of'], a: 1, e: 'مع أيام الأسبوع بنستخدم on.' },
      { q: '___ is a doctor. He works in a hospital.', o: ['He', 'She', 'It', 'They'], a: 0, e: 'He للمذكر.' },
      { q: 'Are there ___ shops near here?', o: ['some', 'any', 'a', 'much'], a: 1, e: 'any في السؤال.' }
    ],
    vocab: [
      { q: 'What is the number after nine?', o: ['ten', 'eleven', 'eight', 'twelve'], a: 0, e: 'بعد 9 بيجي 10 = ten.' },
      { q: 'Which day comes after Monday?', o: ['Sunday', 'Tuesday', 'Friday', 'Saturday'], a: 1, e: 'بعد الاتنين بيجي الثلاثاء = Tuesday.' },
      { q: 'My father\'s brother is my ___.', o: ['uncle', 'aunt', 'cousin', 'nephew'], a: 0, e: 'أخو الأب = العم/الخال = uncle.' },
      { q: 'A person who drives a bus is a ___.', o: ['driver', 'teacher', 'nurse', 'waiter'], a: 0, e: 'سواق = driver.' },
      { q: 'I drink ___ in the morning.', o: ['tea', 'bread', 'rice', 'cheese'], a: 0, e: 'tea بيتشرب.' },
      { q: 'It is 7:30. We say ___.', o: ['seven thirty', 'thirty seven', 'seven and half', 'half seven'], a: 0, e: '7:30 = seven thirty.' },
      { q: 'The colour of the sky is ___.', o: ['blue', 'green', 'brown', 'grey'], a: 0, e: 'لون السما أزرق = blue.' },
      { q: 'I ___ breakfast at eight.', o: ['have', 'make', 'do', 'take'], a: 0, e: 'have breakfast هي التركيبة الصح.' },
      { q: 'Please ___ the door.', o: ['open', 'opens', 'opening', 'opened'], a: 0, e: 'بعد please في الأمر بنستخدم المصدر.' },
      { q: 'We sleep in the ___.', o: ['bedroom', 'kitchen', 'bathroom', 'garden'], a: 0, e: 'غرفة النوم = bedroom.' },
      { q: 'The opposite of «big» is ___.', o: ['small', 'long', 'tall', 'wide'], a: 0, e: 'عكس big هو small.' },
      { q: 'A week has ___ days.', o: ['five', 'six', 'seven', 'ten'], a: 2, e: 'الأسبوع ٧ أيام.' },
      { q: 'I go to the ___ to buy medicine.', o: ['pharmacy', 'bank', 'library', 'bakery'], a: 0, e: 'صيدلية = pharmacy.' },
      { q: 'She is 25 ___.', o: ['years', 'year old', 'years old', 'old years'], a: 2, e: 'العمر: years old.' },
      { q: 'We ___ English every day.', o: ['study', 'studies', 'studying', 'studied'], a: 0, e: 'مع we بنستخدم الفعل من غير s.' },
      { q: 'The opposite of «hot» is ___.', o: ['cold', 'warm', 'dry', 'wet'], a: 0, e: 'عكس hot هو cold.' },
      { q: 'My mother\'s mother is my ___.', o: ['grandmother', 'grandfather', 'sister', 'aunt'], a: 0, e: 'أم الأم = الجدة = grandmother.' },
      { q: 'I write with a ___.', o: ['pen', 'cup', 'chair', 'door'], a: 0, e: 'بنكتب بقلم = pen.' },
      { q: 'How do you say «شكرًا» in English?', o: ['Sorry', 'Please', 'Thank you', 'Hello'], a: 2, e: 'شكرًا = Thank you.' },
      { q: 'We have lunch at ___.', o: ['noon', 'night', 'morning', 'evening'], a: 0, e: 'الغداء بيكون وقت الظهر = noon.' }
    ]
  };
})();
