/* A2 stage test — grammar and vocabulary pools.
   A2 means A2: wh-questions, prepositions of time and place, past simple, will and going to,
   can/must/should, comparatives and superlatives, present perfect, some/any/much/many, and
   adverbs of frequency, over everyday vocabulary. window.A2_BANK = { grammar, vocab } */
(function () {
  if (window.A2_BANK) return;
  window.A2_BANK = {
    grammar: [
      { q: '___ did you go last weekend?', o: ['Where', 'What', 'Who', 'Why'], a: 0, e: 'بنسأل عن المكان بـ Where.' },
      { q: '___ is that man at the door?', o: ['What', 'Who', 'Where', 'When'], a: 1, e: 'بنسأل عن الشخص بـ Who.' },
      { q: '___ did she leave early?', o: ['Who', 'Where', 'Why', 'What'], a: 2, e: 'بنسأل عن السبب بـ Why.' },
      { q: 'I have English class ___ Monday.', o: ['in', 'on', 'at', 'to'], a: 1, e: 'مع أيام الأسبوع بنستخدم on.' },
      { q: 'We meet ___ nine o\'clock.', o: ['on', 'in', 'at', 'by'], a: 2, e: 'مع الساعة بنستخدم at.' },
      { q: 'He was born ___ 1998.', o: ['at', 'on', 'in', 'of'], a: 2, e: 'مع السنوات بنستخدم in.' },
      { q: 'Yesterday I ___ to the market with my sister.', o: ['go', 'goes', 'went', 'going'], a: 2, e: 'الماضي البسيط من go هو went.' },
      { q: 'She ___ not come to the party last night.', o: ['do', 'did', 'does', 'was'], a: 1, e: 'النفي في الماضي بـ did not + المصدر.' },
      { q: '___ you see the match yesterday?', o: ['Do', 'Did', 'Were', 'Have'], a: 1, e: 'السؤال في الماضي بـ Did.' },
      { q: 'They ___ dinner when I arrived.', o: ['have', 'had', 'were having', 'has'], a: 2, e: 'حدث مستمر في الماضي بنستخدم were having.' },
      { q: 'Next year I ___ study at university.', o: ['am going to', 'went to', 'have', 'was'], a: 0, e: 'الخطة المستقبلية بـ am going to.' },
      { q: 'I think it ___ rain tomorrow.', o: ['is going', 'will', 'was', 'did'], a: 1, e: 'التوقع بـ will.' },
      { q: 'We ___ going to travel in July.', o: ['is', 'am', 'are', 'be'], a: 2, e: 'مع we بنستخدم are going to.' },
      { q: 'You ___ stop at a red light.', o: ['can', 'must', 'might', 'would'], a: 1, e: 'الإلزام بـ must.' },
      { q: 'You look tired. You ___ go to bed early.', o: ['should', 'must not', 'cannot', 'will'], a: 0, e: 'النصيحة بـ should.' },
      { q: 'She ___ swim very well when she was five.', o: ['can', 'could', 'must', 'should'], a: 1, e: 'القدرة في الماضي بـ could.' },
      { q: 'Cairo is ___ than Assiut.', o: ['big', 'bigger', 'biggest', 'more big'], a: 1, e: 'المقارنة بين اتنين: bigger.' },
      { q: 'This is the ___ film I have ever seen.', o: ['good', 'better', 'best', 'well'], a: 2, e: 'التفضيل: the best.' },
      { q: 'My new phone is ___ expensive than the old one.', o: ['more', 'most', 'much', 'many'], a: 0, e: 'الصفة الطويلة بتاخد more.' },
      { q: 'Alexandria is not as ___ as Cairo.', o: ['busy', 'busier', 'busiest', 'more busy'], a: 0, e: 'بعد as بنستخدم الصفة زي ما هي.' },
      { q: 'I ___ never been to Turkey.', o: ['have', 'has', 'am', 'was'], a: 0, e: 'مع I بنستخدم have + been.' },
      { q: 'She has ___ finished her homework.', o: ['yet', 'already', 'ago', 'since'], a: 1, e: 'already مع الإثبات.' },
      { q: 'We have lived here ___ 2019.', o: ['for', 'since', 'ago', 'from'], a: 1, e: 'since مع نقطة بداية في الزمن.' },
      { q: 'There is not ___ milk in the fridge.', o: ['many', 'much', 'a lot', 'few'], a: 1, e: 'مع غير المعدود في النفي بنستخدم much.' },
      { q: 'How ___ students are in your class?', o: ['much', 'many', 'any', 'some'], a: 1, e: 'مع المعدود بنستخدم many.' },
      { q: 'I ___ go to the gym on Fridays.', o: ['usual', 'usually', 'usualy', 'usualy go'], a: 1, e: 'ظرف التكرار usually.' }
    ],
    vocab: [
      { q: 'I buy bread and fruit at the ___.', o: ['market', 'hospital', 'library', 'bank'], a: 0, e: 'السوق هو market.' },
      { q: 'You need a ___ to travel by train.', o: ['recipe', 'ticket', 'bill', 'menu'], a: 1, e: 'تذكرة السفر ticket.' },
      { q: 'The ___ from home to work takes twenty minutes.', o: ['journey', 'journal', 'joke', 'juice'], a: 0, e: 'الرحلة أو المشوار journey.' },
      { q: 'We pay the ___ for the flat every month.', o: ['rent', 'rental car', 'rest', 'rate'], a: 0, e: 'إيجار الشقة rent.' },
      { q: 'There was a long ___ at the bank, so I waited.', o: ['queue', 'key', 'coin', 'card'], a: 0, e: 'الصف أو الطابور queue.' },
      { q: 'Can I ___ your pen for a minute?', o: ['lend', 'borrow', 'bring', 'buy'], a: 1, e: 'borrow يعني أستعير.' },
      { q: 'Could you ___ me ten pounds until tomorrow?', o: ['borrow', 'lend', 'rent', 'keep'], a: 1, e: 'lend يعني أُقرض.' },
      { q: 'That restaurant is too ___ for me; I cannot pay these prices.', o: ['cheap', 'expensive', 'quiet', 'empty'], a: 1, e: 'غالي expensive.' },
      { q: 'The library is a ___ place to study.', o: ['noisy', 'quiet', 'busy', 'loud'], a: 1, e: 'هادئ quiet.' },
      { q: 'I got up ___ to catch the first bus.', o: ['late', 'early', 'slowly', 'quickly'], a: 1, e: 'مبكر early.' },
      { q: 'The doctor gave me some ___ for my cough.', o: ['medicine', 'machine', 'magazine', 'message'], a: 0, e: 'الدوا medicine.' },
      { q: 'My mother has a ___ for chicken soup.', o: ['receipt', 'recipe', 'record', 'report'], a: 1, e: 'وصفة الطبخ recipe.' },
      { q: 'I have an ___ with the dentist at four.', o: ['appointment', 'apartment', 'application', 'argument'], a: 0, e: 'ميعاد مع الطبيب appointment.' },
      { q: 'You can leave your ___ at the hotel desk.', o: ['luggage', 'language', 'league', 'lunch'], a: 0, e: 'الشنط luggage.' },
      { q: 'Our ___ next door is very friendly.', o: ['neighbour', 'nephew', 'nurse', 'notice'], a: 0, e: 'الجار neighbour.' },
      { q: 'My laptop is broken, so I need to ___ it.', o: ['repair', 'repeat', 'reply', 'report'], a: 0, e: 'يصلّح repair.' },
      { q: 'I ___ that we take the earlier train.', o: ['suggest', 'support', 'suppose', 'supply'], a: 0, e: 'يقترح suggest.' },
      { q: 'The train will ___ at seven in the morning.', o: ['arrive', 'leave', 'live', 'drive'], a: 0, e: 'يوصل arrive.' },
      { q: 'Do not ___ your umbrella at home; it will rain.', o: ['forget', 'forgive', 'forbid', 'forgetful'], a: 0, e: 'تنسى forget.' },
      { q: 'Be ___ with the hot water.', o: ['careful', 'careless', 'carefuly', 'caring'], a: 0, e: 'حريص careful.' }
    ]
  };
})();
