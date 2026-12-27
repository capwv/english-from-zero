/* A1 stage test — reading pool. Ten short passages, five items each, two per paper.
   A1 texts: short sentences, present simple, everyday situations, no idiom. */
(function () {
  if (window.A1_READ) return;
  window.A1_READ = {
    passages: {
      A: { title: 'Passage A — Mona\'s day', text: 'Mona is a nurse. She works in a hospital in Cairo. She starts work at eight in the morning and finishes at four. She goes to work by bus. In the evening she studies English at home. She likes her job because she helps people.' },
      B: { title: 'Passage B — my family', text: 'I have a small family. My father is a driver and my mother is a teacher. I have one brother. His name is Ali and he is ten years old. We live in a flat near the school. Our flat has two bedrooms and a small kitchen.' },
      C: { title: 'Passage C — the shop', text: 'There is a small shop near my house. It opens at seven and closes at ten. You can buy bread, milk and fruit there. The man in the shop is very friendly. His name is Hassan. He knows all the people in the street.' },
      D: { title: 'Passage D — a new student', text: 'Karim is a new student. He is from Alexandria, but now he lives in Assiut. He studies accounting at university. He has classes from Sunday to Thursday. On Friday he visits his family or plays football with his friends.' },
      E: { title: 'Passage E — my room', text: 'My room is small but I like it. There is a bed, a desk and a chair. The desk is under the window. My books are on the desk. There is a picture of my family on the wall. I do my homework in this room every evening.' },
      F: { title: 'Passage F — the bus', text: 'The bus to the city centre comes every twenty minutes. It starts at six in the morning and the last bus is at eleven at night. A ticket costs ten pounds. The bus is often full in the morning because people go to work.' },
      G: { title: 'Passage G — breakfast', text: 'In my family we have breakfast together on Friday. We eat bread, cheese and eggs, and we drink tea. My mother makes the tea. After breakfast, my father reads the newspaper and I clean the table. Then we visit my grandmother.' },
      H: { title: 'Passage H — learning English', text: 'Sara wants to learn English. She listens to short lessons on her phone every day. She writes five new words in a small notebook. On Saturday she meets her friend and they speak English together for one hour. She says speaking is difficult but she is not afraid.' },
      I: { title: 'Passage I — the library', text: 'The library is next to the post office. It is open from nine to five, but it is closed on Friday. You can borrow three books for two weeks. There are computers too, and students can use them for free. It is quiet, so many students study there.' },
      J: { title: 'Passage J — a phone call', text: 'Ahmed: Hello, this is Ahmed. Is Mona there?  Sara: No, she is at work. She finishes at four.  Ahmed: OK, can you tell her to call me?  Sara: Yes, of course.  Ahmed: Thank you. Goodbye.' }
    },
    items: [
      { p: 'A', q: 'What is Mona\'s job?', o: ['A teacher', 'A nurse', 'A driver', 'A student'], a: 1, e: 'Mona is a nurse.' },
      { p: 'A', q: 'What time does she start work?', o: ['At four', 'At eight', 'At ten', 'At six'], a: 1, e: 'She starts work at eight in the morning.' },
      { p: 'A', q: 'How does she go to work?', o: ['By bus', 'By car', 'By train', 'She walks'], a: 0, e: 'She goes to work by bus.' },
      { p: 'A', q: 'What does she do in the evening?', o: ['She works', 'She studies English', 'She visits her family', 'She plays football'], a: 1, e: 'In the evening she studies English at home.' },
      { p: 'A', q: 'Why does she like her job?', o: ['Because it is near her house', 'Because she helps people', 'Because the money is good', 'Because she works at night'], a: 1, e: 'She likes her job because she helps people.' },

      { p: 'B', q: 'What is the father\'s job?', o: ['A driver', 'A teacher', 'A nurse', 'A student'], a: 0, e: 'My father is a driver.' },
      { p: 'B', q: 'How old is Ali?', o: ['Five', 'Ten', 'Twelve', 'Fifteen'], a: 1, e: 'He is ten years old.' },
      { p: 'B', q: 'How many bedrooms are there in the flat?', o: ['One', 'Two', 'Three', 'Four'], a: 1, e: 'Our flat has two bedrooms.' },
      { p: 'B', q: 'Who is a teacher?', o: ['The father', 'The mother', 'Ali', 'The writer'], a: 1, e: 'my mother is a teacher.' },
      { p: 'B', q: 'Where do they live?', o: ['In a house in the city centre', 'In a flat near the school', 'In a village', 'Near the hospital'], a: 1, e: 'We live in a flat near the school.' },

      { p: 'C', q: 'When does the shop open?', o: ['At ten', 'At seven', 'At eight', 'At six'], a: 1, e: 'It opens at seven.' },
      { p: 'C', q: 'What can you buy there?', o: ['Books and pens', 'Bread, milk and fruit', 'Clothes', 'Medicine'], a: 1, e: 'You can buy bread, milk and fruit there.' },
      { p: 'C', q: 'What is the shopkeeper\'s name?', o: ['Hassan', 'Karim', 'Ali', 'Mona'], a: 0, e: 'His name is Hassan.' },
      { p: 'C', q: 'How long is the shop open every day?', o: ['Three hours', 'Eight hours', 'Fifteen hours', 'Twenty-four hours'], a: 2, e: 'من ٧ الصبح لـ ١٠ بالليل = ١٥ ساعة.' },
      { p: 'C', q: 'The man in the shop is ___.', o: ['friendly', 'angry', 'busy', 'new'], a: 0, e: 'The man in the shop is very friendly.' },

      { p: 'D', q: 'Where does Karim come from?', o: ['Assiut', 'Alexandria', 'Cairo', 'Giza'], a: 1, e: 'He is from Alexandria, but now he lives in Assiut.' },
      { p: 'D', q: 'What does he study?', o: ['English', 'Accounting', 'Medicine', 'Engineering'], a: 1, e: 'He studies accounting at university.' },
      { p: 'D', q: 'How many days does he have classes?', o: ['Three', 'Four', 'Five', 'Six'], a: 2, e: 'from Sunday to Thursday = خمسة أيام.' },
      { p: 'D', q: 'What does he do on Friday?', o: ['He studies', 'He visits family or plays football', 'He works', 'He travels to Alexandria'], a: 1, e: 'On Friday he visits his family or plays football.' },
      { p: 'D', q: 'Karim is ___.', o: ['a teacher', 'a new student', 'a driver', 'a nurse'], a: 1, e: 'Karim is a new student.' },

      { p: 'E', q: 'Where is the desk?', o: ['Under the window', 'Next to the bed', 'Near the door', 'On the wall'], a: 0, e: 'The desk is under the window.' },
      { p: 'E', q: 'What is on the wall?', o: ['A clock', 'A picture of the family', 'A map', 'A book'], a: 1, e: 'There is a picture of my family on the wall.' },
      { p: 'E', q: 'Where are the books?', o: ['On the bed', 'On the desk', 'Under the chair', 'In the kitchen'], a: 1, e: 'My books are on the desk.' },
      { p: 'E', q: 'How is the room?', o: ['Big and empty', 'Small but the writer likes it', 'New and bright', 'Cold and dark'], a: 1, e: 'My room is small but I like it.' },
      { p: 'E', q: 'What does the writer do in the room every evening?', o: ['Sleeps', 'Does homework', 'Cooks', 'Watches TV'], a: 1, e: 'I do my homework in this room every evening.' },

      { p: 'F', q: 'How often does the bus come?', o: ['Every ten minutes', 'Every twenty minutes', 'Every hour', 'Twice a day'], a: 1, e: 'The bus comes every twenty minutes.' },
      { p: 'F', q: 'When is the last bus?', o: ['At six in the morning', 'At eleven at night', 'At ten at night', 'At midday'], a: 1, e: 'the last bus is at eleven at night.' },
      { p: 'F', q: 'How much is a ticket?', o: ['Five pounds', 'Ten pounds', 'Twenty pounds', 'Free'], a: 1, e: 'A ticket costs ten pounds.' },
      { p: 'F', q: 'Why is the bus full in the morning?', o: ['Because people go to work', 'Because it is cheap', 'Because there is one bus', 'Because students travel'], a: 0, e: 'because people go to work.' },
      { p: 'F', q: 'Where does the bus go?', o: ['To the airport', 'To the city centre', 'To the school', 'To Alexandria'], a: 1, e: 'The bus to the city centre.' },

      { p: 'G', q: 'When does the family have breakfast together?', o: ['Every day', 'On Friday', 'On Sunday', 'In the evening'], a: 1, e: 'we have breakfast together on Friday.' },
      { p: 'G', q: 'Who makes the tea?', o: ['The father', 'The mother', 'The writer', 'The grandmother'], a: 1, e: 'My mother makes the tea.' },
      { p: 'G', q: 'What does the father do after breakfast?', o: ['He reads the newspaper', 'He cleans the table', 'He cooks', 'He sleeps'], a: 0, e: 'my father reads the newspaper.' },
      { p: 'G', q: 'What does the writer do after breakfast?', o: ['Reads the newspaper', 'Cleans the table', 'Makes tea', 'Goes to work'], a: 1, e: 'I clean the table.' },
      { p: 'G', q: 'What do they do after that?', o: ['They go shopping', 'They visit the grandmother', 'They watch TV', 'They study'], a: 1, e: 'Then we visit my grandmother.' },

      { p: 'H', q: 'What does Sara want to do?', o: ['Learn English', 'Find a job', 'Travel', 'Buy a phone'], a: 0, e: 'Sara wants to learn English.' },
      { p: 'H', q: 'What does she do every day?', o: ['She writes a letter', 'She listens to short lessons on her phone', 'She meets her friend', 'She reads a book'], a: 1, e: 'She listens to short lessons on her phone every day.' },
      { p: 'H', q: 'How many new words does she write?', o: ['Three', 'Five', 'Ten', 'Twenty'], a: 1, e: 'She writes five new words.' },
      { p: 'H', q: 'What do they do on Saturday?', o: ['They study grammar', 'They speak English together for one hour', 'They watch films', 'They go to the library'], a: 1, e: 'they speak English together for one hour.' },
      { p: 'H', q: 'What does Sara say about speaking?', o: ['It is easy', 'It is difficult but she is not afraid', 'It is boring', 'She does not like it'], a: 1, e: 'She says speaking is difficult but she is not afraid.' },

      { p: 'I', q: 'Where is the library?', o: ['Next to the post office', 'Next to the school', 'In the city centre', 'Near the hospital'], a: 0, e: 'The library is next to the post office.' },
      { p: 'I', q: 'When is the library closed?', o: ['On Friday', 'On Sunday', 'At five', 'In the morning'], a: 0, e: 'it is closed on Friday.' },
      { p: 'I', q: 'How many books can you borrow?', o: ['One', 'Two', 'Three', 'Five'], a: 2, e: 'You can borrow three books.' },
      { p: 'I', q: 'For how long can you keep the books?', o: ['One week', 'Two weeks', 'One month', 'Three days'], a: 1, e: 'for two weeks.' },
      { p: 'I', q: 'Can students use the computers?', o: ['Yes, for free', 'Yes, but they pay', 'No', 'Only teachers'], a: 0, e: 'students can use them for free.' },

      { p: 'J', q: 'Who is calling?', o: ['Mona', 'Ahmed', 'Sara', 'Ali'], a: 1, e: 'Hello, this is Ahmed.' },
      { p: 'J', q: 'Where is Mona?', o: ['At home', 'At work', 'At the library', 'At school'], a: 1, e: 'she is at work.' },
      { p: 'J', q: 'What time does Mona finish work?', o: ['At two', 'At four', 'At six', 'At eight'], a: 1, e: 'She finishes at four.' },
      { p: 'J', q: 'What does Ahmed want?', o: ['To visit Mona', 'To tell her to call him', 'To meet Sara', 'To go to work'], a: 1, e: 'can you tell her to call me?' },
      { p: 'J', q: 'Does Sara agree?', o: ['Yes, of course', 'No, she cannot', 'She does not answer', 'She says Mona is at home'], a: 0, e: 'Yes, of course.' }
    ]
  };
})();
