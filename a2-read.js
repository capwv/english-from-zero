/* A2 stage test — reading pool. Ten passages, five items each, two per paper.
   A2 texts: past simple and future stories, comparisons, everyday situations, 60 to 100 words. */
(function () {
  if (window.A2_READ) return;
  window.A2_READ = {
    passages: {
      A: { title: 'Passage A — a trip to Alexandria', text: 'Last Friday my cousin and I went to Alexandria by train. We left Cairo at seven in the morning and arrived two hours later. First we walked along the sea and took a lot of photos. Then we ate fish at a small restaurant near the library. It was more expensive than our usual restaurant, but the food was better. We came home at night and I was very tired.' },
      B: { title: 'Passage B — the new supermarket', text: 'A new supermarket opened near our house last month. It is bigger than the old shop, and it has much more choice. The prices are a little higher, but there are always some special offers on fruit and milk. I usually go there on Fridays because it is quiet in the morning. My mother says she prefers the old shop because it is closer, but she still buys her bread at the new one.' },
      C: { title: 'Passage C — Salma\'s busy week', text: 'Salma works in a bank from Sunday to Thursday. She always gets up at six, and she never has breakfast at home because she leaves early. On Fridays she usually visits her parents in the village. She hardly ever goes out in the evening during the week, but at the weekend she sometimes meets her friends at a cafe. She says she is tired on Sunday morning, but she likes her job.' },
      D: { title: 'Passage D — a phone call about a train', text: 'Karim: I am going to travel to Aswan next Thursday. What time does the train leave? Sara: There is one at six in the evening, and another at ten at night. Karim: I will take the six o\'clock one. Can I buy the ticket online? Sara: Yes, but you should buy it today because the train is often full. Karim: Thanks. I will book it now and I will send you the details.' },
      E: { title: 'Passage E — Omar\'s flat', text: 'Omar lives in a small flat on the third floor. There is a kitchen, a bathroom and two rooms. The flat is in a quiet street near the market, so he can walk to the shops in five minutes. There are some plants on the balcony and a big window in the living room. He has lived there for two years, and he does not want to move because the rent is cheap.' },
      F: { title: 'Passage F — a day at the clinic', text: 'Yesterday Nour felt ill, so she went to the clinic near her work. She waited for an hour because there were many people. The doctor asked her some questions and then gave her some medicine. He told her she must rest for two days and she should drink a lot of water. She went home, slept all afternoon, and felt much better in the evening.' },
      G: { title: 'Passage G — a message about homework', text: 'Hi Hany, I have already finished the English homework, but I have not started the maths exercises yet. There are twenty questions and I do not understand question seven. Can you explain it to me? I have asked the teacher, but she was busy. I am going to study at the library tomorrow afternoon, so we can meet there at four. Bring your book. Thanks, Tarek' },
      H: { title: 'Passage H — a weekend in the village', text: 'We spent the weekend at my grandmother\'s house in the village. The village is quieter than the city and the air is cleaner. In the morning we helped her in the garden, and in the afternoon we visited my uncle. His new house is the biggest in the street. On Saturday evening we sat outside and drank tea. I did not want to come back to Cairo on Sunday.' },
      I: { title: 'Passage I — a lost bag at the station', text: 'When I arrived at the station, I could not find my bag. I looked under the seat and behind the door, but it was not there. I went to the office and asked the man where I could report a lost bag. He asked me what colour it was and what was inside. I told him it was black with a book and my keys. Ten minutes later a woman brought it to the office.' },
      J: { title: 'Passage J — learning to drive', text: 'Mariam has wanted to learn to drive since she was eighteen. She started lessons three months ago, and she has already taken six. At first she was afraid of the traffic, but now she feels more confident. Her teacher says she drives carefully and that she should take the test next month. She has not decided yet, because she wants more practice on the main road.' }
    },
    items: [
      { p: 'A', q: 'How did they travel to Alexandria?', o: ['By bus', 'By train', 'By car', 'By plane'], a: 1, e: 'went to Alexandria by train.' },
      { p: 'A', q: 'What did they do first?', o: ['They ate fish', 'They visited the library', 'They walked along the sea', 'They went home'], a: 2, e: 'First we walked along the sea.' },
      { p: 'A', q: 'How was the restaurant?', o: ['Cheaper and worse', 'More expensive but better', 'Cheaper but worse', 'The same as usual'], a: 1, e: 'more expensive than our usual restaurant, but the food was better.' },
      { p: 'A', q: 'When did they come home?', o: ['In the morning', 'At noon', 'At night', 'The next day'], a: 2, e: 'We came home at night.' },
      { p: 'A', q: 'How did the writer feel at the end?', o: ['Very tired', 'Angry', 'Hungry', 'Afraid'], a: 0, e: 'I was very tired.' },

      { p: 'B', q: 'How does the new supermarket compare with the old shop?', o: ['It is smaller', 'It is bigger with more choice', 'It is cheaper and quieter', 'It is the same size'], a: 1, e: 'It is bigger than the old shop, and it has much more choice.' },
      { p: 'B', q: 'What does the supermarket often have?', o: ['Special offers on fruit and milk', 'Free bread', 'Closed days', 'Long queues'], a: 0, e: 'there are always some special offers on fruit and milk.' },
      { p: 'B', q: 'When does the writer usually go?', o: ['On Friday morning', 'On Friday evening', 'On Sunday', 'Every day'], a: 0, e: 'I usually go there on Fridays because it is quiet in the morning.' },
      { p: 'B', q: 'Why does the mother prefer the old shop?', o: ['It is bigger', 'It is closer', 'It is cheaper', 'It has better bread'], a: 1, e: 'she prefers the old shop because it is closer.' },
      { p: 'B', q: 'Where does the mother still buy bread?', o: ['At the old shop', 'At the market', 'At the new supermarket', 'She makes it at home'], a: 2, e: 'she still buys her bread at the new one.' },

      { p: 'C', q: 'How many days does Salma work?', o: ['Five days', 'Four days', 'Six days', 'Seven days'], a: 0, e: 'from Sunday to Thursday, which is five days.' },
      { p: 'C', q: 'Why does she never have breakfast at home?', o: ['She does not like breakfast', 'She leaves early', 'She eats at work', 'She is not hungry'], a: 1, e: 'she never has breakfast at home because she leaves early.' },
      { p: 'C', q: 'What does she usually do on Fridays?', o: ['She works', 'She visits her parents', 'She meets friends', 'She stays in bed'], a: 1, e: 'On Fridays she usually visits her parents.' },
      { p: 'C', q: 'How often does she go out in the evening during the week?', o: ['Always', 'Usually', 'Hardly ever', 'Every night'], a: 2, e: 'She hardly ever goes out in the evening during the week.' },
      { p: 'C', q: 'What does she say about her job?', o: ['She wants to leave it', 'She likes it', 'It is boring', 'It is very easy'], a: 1, e: 'she likes her job.' },

      { p: 'D', q: 'Where is Karim going?', o: ['To Aswan', 'To Alexandria', 'To Cairo', 'To the library'], a: 0, e: 'I am going to travel to Aswan.' },
      { p: 'D', q: 'Which train will he take?', o: ['The six in the morning', 'The six in the evening', 'The ten at night', 'He does not say'], a: 1, e: 'I will take the six o\'clock one, after the evening train was mentioned.' },
      { p: 'D', q: 'Why should he buy the ticket today?', o: ['The price goes up', 'The train is often full', 'The office closes', 'Sara asked him to'], a: 1, e: 'you should buy it today because the train is often full.' },
      { p: 'D', q: 'Can he buy the ticket online?', o: ['Yes', 'No', 'Only at the station', 'Sara does not know'], a: 0, e: 'Yes, but you should buy it today.' },
      { p: 'D', q: 'What will Karim do next?', o: ['Call the station', 'Book the ticket', 'Meet Sara', 'Change the day'], a: 1, e: 'I will book it now.' },

      { p: 'E', q: 'Which floor does Omar live on?', o: ['The first', 'The second', 'The third', 'The ground floor'], a: 2, e: 'on the third floor.' },
      { p: 'E', q: 'How long does it take to walk to the shops?', o: ['Two minutes', 'Five minutes', 'Ten minutes', 'Half an hour'], a: 1, e: 'he can walk to the shops in five minutes.' },
      { p: 'E', q: 'What is on the balcony?', o: ['Some plants', 'A table', 'A bike', 'Nothing'], a: 0, e: 'There are some plants on the balcony.' },
      { p: 'E', q: 'How long has he lived there?', o: ['Two months', 'Two years', 'Five years', 'Ten years'], a: 1, e: 'He has lived there for two years.' },
      { p: 'E', q: 'Why does he not want to move?', o: ['The rent is cheap', 'The flat is big', 'He likes the noise', 'It is near his work'], a: 0, e: 'he does not want to move because the rent is cheap.' },

      { p: 'F', q: 'Why did Nour go to the clinic?', o: ['She felt ill', 'She had a meeting', 'She wanted medicine for her mother', 'She works there'], a: 0, e: 'Nour felt ill, so she went to the clinic.' },
      { p: 'F', q: 'Why did she wait an hour?', o: ['The doctor was late', 'There were many people', 'She arrived early', 'She forgot her papers'], a: 1, e: 'She waited for an hour because there were many people.' },
      { p: 'F', q: 'What did the doctor tell her to do?', o: ['Rest two days and drink water', 'Go to work', 'Take no medicine', 'Come back tomorrow'], a: 0, e: 'she must rest for two days and she should drink a lot of water.' },
      { p: 'F', q: 'What did she do at home?', o: ['She cooked', 'She slept all afternoon', 'She studied', 'She went out'], a: 1, e: 'She went home, slept all afternoon.' },
      { p: 'F', q: 'How did she feel in the evening?', o: ['Worse', 'The same', 'Much better', 'Very tired'], a: 2, e: 'felt much better in the evening.' },

      { p: 'G', q: 'Which homework has Hany finished?', o: ['The maths', 'The English', 'Both', 'Neither'], a: 1, e: 'I have already finished the English homework.' },
      { p: 'G', q: 'What does he not understand?', o: ['Question seven', 'Question twenty', 'The whole lesson', 'The English task'], a: 0, e: 'I do not understand question seven.' },
      { p: 'G', q: 'Why did the teacher not help him?', o: ['She was busy', 'She was absent', 'She refused', 'He did not ask'], a: 0, e: 'I have asked the teacher, but she was busy.' },
      { p: 'G', q: 'Where are they going to meet?', o: ['At school', 'At the library', 'At a cafe', 'At home'], a: 1, e: 'I am going to study at the library tomorrow afternoon.' },
      { p: 'G', q: 'What time will they meet?', o: ['At two', 'At three', 'At four', 'At five'], a: 2, e: 'we can meet there at four.' },

      { p: 'H', q: 'Where did they spend the weekend?', o: ['At a hotel', 'At their grandmother\'s house', 'At the beach', 'At home'], a: 1, e: 'We spent the weekend at my grandmother\'s house.' },
      { p: 'H', q: 'How is the village compared with the city?', o: ['Noisier and busier', 'Quieter with cleaner air', 'Bigger and quieter', 'The same'], a: 1, e: 'The village is quieter than the city and the air is cleaner.' },
      { p: 'H', q: 'What did they do in the morning?', o: ['Visited an uncle', 'Helped in the garden', 'Drank tea outside', 'Went shopping'], a: 1, e: 'In the morning we helped her in the garden.' },
      { p: 'H', q: 'What is special about the uncle\'s house?', o: ['It is the oldest', 'It is the biggest in the street', 'It has a garden', 'It is near the sea'], a: 1, e: 'His new house is the biggest in the street.' },
      { p: 'H', q: 'How did the writer feel about leaving?', o: ['Happy to go back', 'Did not want to come back', 'Bored', 'Worried'], a: 1, e: 'I did not want to come back to Cairo.' },

      { p: 'I', q: 'Where did the writer look first?', o: ['In the office', 'Under the seat and behind the door', 'On the train', 'At home'], a: 1, e: 'I looked under the seat and behind the door.' },
      { p: 'I', q: 'What did the man in the office ask?', o: ['For money', 'What colour the bag was and what was inside', 'For the train ticket', 'Where the writer lived'], a: 1, e: 'He asked me what colour it was and what was inside.' },
      { p: 'I', q: 'What was in the bag?', o: ['A book and keys', 'Money and a phone', 'Clothes', 'Papers and a pen'], a: 0, e: 'it was black with a book and my keys.' },
      { p: 'I', q: 'Who brought the bag back?', o: ['The man in the office', 'A woman', 'A policeman', 'The writer\'s friend'], a: 1, e: 'a woman brought it to the office.' },
      { p: 'I', q: 'How long did it take?', o: ['Ten minutes', 'An hour', 'Two hours', 'The next day'], a: 0, e: 'Ten minutes later a woman brought it to the office.' },

      { p: 'J', q: 'When did Mariam start her lessons?', o: ['Three weeks ago', 'Three months ago', 'Three years ago', 'Last week'], a: 1, e: 'She started lessons three months ago.' },
      { p: 'J', q: 'How many lessons has she taken?', o: ['Three', 'Six', 'Eight', 'Ten'], a: 1, e: 'she has already taken six.' },
      { p: 'J', q: 'What was she afraid of at first?', o: ['The teacher', 'The traffic', 'The test', 'The car'], a: 1, e: 'At first she was afraid of the traffic.' },
      { p: 'J', q: 'What does her teacher say about her driving?', o: ['She drives too fast', 'She drives carefully', 'She needs a new car', 'She should stop'], a: 1, e: 'Her teacher says she drives carefully.' },
      { p: 'J', q: 'Why has she not decided about the test?', o: ['She has no money', 'She wants more practice', 'She is too old', 'The teacher said no'], a: 1, e: 'she wants more practice on the main road.' }
    ]
  };
})();
