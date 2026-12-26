export const complexToSimpleQuestions = [
  {
    id: 1,
    source: "Dhaka Board",
    complex: "Since he was ill, he could not attend the class.",
    options: [
      "Because of his illness, he could not attend the class.",
      "He was ill and could not attend the class.",
      "Despite his illness, he could not attend the class.",
      "For being ill, he attending the class."
    ],
    answer: "Because of his illness, he could not attend the class.",
    rule: "Since/As (reason) → Because of + possessive/noun phrase",
    explanation: "কারণ বোঝানো Complex বাক্যকে Simple করতে 'Since/As' বাদ দিয়ে 'Because of + noun phrase' বসে।"
  },
  {
    id: 2,
    source: "Rajuk Uttara Model College",
    complex: "Although he is poor, he is honest.",
    options: [
      "In spite of his poverty, he is honest.",
      "Because of his poverty, he is honest.",
      "He is poor and honest.",
      "In spite of being honest, he is poor."
    ],
    answer: "In spite of his poverty, he is honest.",
    rule: "Although/Though → In spite of / Despite + noun phrase",
    explanation: "বৈপরীত্য বোঝাতে 'Although' তুলে দিয়ে 'In spite of + noun phrase' (বা 'Despite + V-ing') ব্যবহৃত হয়।"
  },
  {
    id: 3,
    source: "Notre Dame College",
    complex: "When the thief saw the police, he ran away.",
    options: [
      "Seeing the police, the thief ran away.",
      "The thief saw the police and ran away.",
      "To see the police, the thief ran away.",
      "Having seen the police, running away."
    ],
    answer: "Seeing the police, the thief ran away.",
    rule: "When + same subject (simultaneous action) → Present Participle (V-ing)",
    explanation: "উভয় clause-এর subject এক হলে এবং কাজটি প্রায় সাথে সাথে ঘটলে 'When' বাদ দিয়ে V-ing বসে।"
  },
  {
    id: 4,
    source: "Viqarunnisa Noon School & College",
    complex: "When the sun had set, we returned home.",
    options: [
      "The sun having set, we returned home.",
      "Setting the sun, we returned home.",
      "After sun set, returning home.",
      "Because of sunset, we return home."
    ],
    answer: "The sun having set, we returned home.",
    rule: "Different subjects (prior action) → Nominative Absolute (Subject + having + V3)",
    explanation: "দুই অংশের subject আলাদা ('the sun' ও 'we') হওয়ায় 'having + V3'-এর আগে 'The sun' রাখতে হয়।"
  },
  {
    id: 5,
    source: "Holy Cross College",
    complex: "He works hard so that he can prosper in life.",
    options: [
      "He works hard to prosper in life.",
      "He works hard for prosper.",
      "Working hard, he prospered in life.",
      "He works hard in spite of prospering."
    ],
    answer: "He works hard to prosper in life.",
    rule: "so that / in order that → to / in order to + V1",
    explanation: "উদ্দেশ্য বোঝানো 'so that'-এর বদলে Simple বাক্যে Infinitive ('to + V1') বসে।"
  },
  {
    id: 6,
    source: "St. Joseph Higher Secondary School",
    complex: "He is so weak that he cannot walk.",
    options: [
      "He is too weak to walk.",
      "He is very weak to walking.",
      "He is enough weak to walk.",
      "Too weak, he cannot walk."
    ],
    answer: "He is too weak to walk.",
    rule: "so + adj + that + S + cannot/could not + V1 → too + adj + to + V1",
    explanation: "নেতিবাচক সীমাবদ্ধতা বোঝাতে 'so ... that ... cannot' রূপান্তরিত হয়ে 'too ... to' হয়।"
  },
  {
    id: 7,
    source: "Dhaka College",
    complex: "If you read attentively, you will pass.",
    options: [
      "By reading attentively, you will pass.",
      "Without reading attentively, you will pass.",
      "In spite of reading attentively, you will pass.",
      "Read attentively to pass."
    ],
    answer: "By reading attentively, you will pass.",
    rule: "If + affirmative condition → By + V-ing",
    explanation: "হাঁ-বোধক শর্ত বোঝাতে 'If'-এর পরিবর্তে 'By + V-ing' বসে।"
  },
  {
    id: 8,
    source: "Rajshahi Board",
    complex: "If you do not work hard, you will fail.",
    options: [
      "Without working hard, you will fail.",
      "By working hard, you will fail.",
      "Because of hard work, you will fail.",
      "Unless working hard, you will fail."
    ],
    answer: "Without working hard, you will fail.",
    rule: "If + negative condition → Without + V-ing",
    explanation: "না-বোধক শর্তে 'If ... do not' তুলে দিয়ে 'Without + V-ing' ব্যবহৃত হয়।"
  },
  {
    id: 9,
    source: "Chattogram Board",
    complex: "I know the boy who is honest.",
    options: [
      "I know the honest boy.",
      "I know a boy honesty.",
      "Knowing the boy, he is honest.",
      "I know boy honest."
    ],
    answer: "I know the honest boy.",
    rule: "Relative clause (who + be + adj) → Pre-modifier adjective",
    explanation: "Adjective clause-কে সংক্ষিপ্ত করে noun-এর আগে adjective ('honest') বসালে Simple বাক্য হয়।"
  },
  {
    id: 10,
    source: "Milestone College",
    complex: "People who live in glass houses should not throw stones.",
    options: [
      "People living in glass houses should not throw stones.",
      "Glass house people throwing not stones.",
      "To live in glass houses, no stones.",
      "People lived in glass houses should not throw stones."
    ],
    answer: "People living in glass houses should not throw stones.",
    rule: "Relative clause (active) → Present Participle phrase",
    explanation: "'who live'-এর বদলে 'living' বসালে বাক্যটি Simple হয়।"
  },
  {
    id: 11,
    source: "Sylhet Board",
    complex: "The book which was written by him is costly.",
    options: [
      "The book written by him is costly.",
      "Writing by him, the book is costly.",
      "The book write by him is costly.",
      "His written book costing much."
    ],
    answer: "The book written by him is costly.",
    rule: "Passive relative clause → Past Participle (V3)",
    explanation: "'which was written'-কে সংক্ষিপ্ত করে 'written' রাখলে Simple বাক্য হয়।"
  },
  {
    id: 12,
    source: "Jessore Board",
    complex: "That he is honest is known to all.",
    options: [
      "His honesty is known to all.",
      "Being honest, all know him.",
      "To be honest, known to all.",
      "He is honest known to all."
    ],
    answer: "His honesty is known to all.",
    rule: "Noun clause as subject → Noun phrase",
    explanation: "'That he is honest' noun clause-এর বদলে 'His honesty' বসানো যায়।"
  },
  {
    id: 13,
    source: "Comilla Board",
    complex: "Tell me where you live.",
    options: [
      "Tell me your address.",
      "Tell me living place.",
      "Tell me to live where.",
      "Tell me live address."
    ],
    answer: "Tell me your address.",
    rule: "Noun clause (object) → Noun phrase",
    explanation: "'where you live'-এর অর্থ সংক্ষেপে 'your address'।"
  },
  {
    id: 14,
    source: "Dinajpur Board",
    complex: "As soon as the bell rang, the students entered the room.",
    options: [
      "Immediately after the ringing of the bell, the students entered the room.",
      "Bell ringing, entering the room.",
      "Despite the bell, students entered.",
      "To ring the bell, students entered."
    ],
    answer: "Immediately after the ringing of the bell, the students entered the room.",
    rule: "As soon as → Immediately after / On + noun phrase",
    explanation: "তাৎক্ষণিক ঘটনার ক্ষেত্রে 'Immediately after + noun phrase' দিয়ে Simple বাক্য হয়।"
  },
  {
    id: 15,
    source: "Barishal Board",
    complex: "Since it was raining, we stayed indoors.",
    options: [
      "Because of rain, we stayed indoors.",
      "In spite of rain, we stayed indoors.",
      "Raining, staying indoors.",
      "To rain, we stayed indoors."
    ],
    answer: "Because of rain, we stayed indoors.",
    rule: "Weather 'it' + reason → Because of + noun",
    explanation: "কারণ বোঝাতে 'Because of rain' ব্যবহার করা সবচেয়ে স্বাভাবিক।"
  },
  {
    id: 16,
    source: "Mymensingh Board",
    complex: "Though he tried hard, he could not win the prize.",
    options: [
      "In spite of his hard effort, he could not win the prize.",
      "Because of trying hard, he could not win.",
      "Trying hard, winning the prize.",
      "He tried hard to not win."
    ],
    answer: "In spite of his hard effort, he could not win the prize.",
    rule: "Though → In spite of + noun phrase",
    explanation: "প্রচেষ্টা সত্ত্বেও ব্যর্থতা বোঝাতে 'In spite of his hard effort' সঠিক।"
  },
  {
    id: 17,
    source: "Adamjee Cantonment Public College",
    complex: "After he had completed his graduation, he joined a bank.",
    options: [
      "Having completed his graduation, he joined a bank.",
      "Completing graduation, joining a bank.",
      "To complete graduation, he joined.",
      "After graduation, joining a bank."
    ],
    answer: "Having completed his graduation, he joined a bank.",
    rule: "After + Past Perfect → Having + V3",
    explanation: "আগে সম্পন্ন হওয়া কাজ বোঝাতে Perfect Participle ('Having completed') বসে।"
  },
  {
    id: 18,
    source: "Dhaka Residential Model College",
    complex: "He is a man whom everyone respects.",
    options: [
      "He is a man respected by everyone.",
      "He is everyone respecting man.",
      "To respect him, he is a man.",
      "He is respecting everyone."
    ],
    answer: "He is a man respected by everyone.",
    rule: "Object relative clause → Past Participle phrase",
    explanation: "'whom everyone respects'-কে সংক্ষিপ্ত করে 'respected by everyone' লেখা যায়।"
  },
  {
    id: 19,
    source: "Notre Dame College",
    complex: "We eat so that we may live.",
    options: [
      "We eat to live.",
      "We eat for living.",
      "Eating, we live.",
      "We eat because of life."
    ],
    answer: "We eat to live.",
    rule: "so that + may/can → to + V1",
    explanation: "উদ্দেশ্যসূচক 'so that we may live' Simple-এ 'to live' হয়।"
  },
  {
    id: 20,
    source: "Rajuk Uttara Model College",
    complex: "The sum is so difficult that I cannot solve it.",
    options: [
      "The sum is too difficult for me to solve.",
      "The sum is very difficult to solving.",
      "Too difficult sum to solve it.",
      "The sum is enough difficult to solve."
    ],
    answer: "The sum is too difficult for me to solve.",
    rule: "so ... that + S + cannot → too ... for + obj + to + V1",
    explanation: "কর্তা নির্দিষ্ট ('I') থাকলে 'for me' যুক্ত করে 'too difficult for me to solve' হয়।"
  },
  {
    id: 21,
    source: "Dhaka Board",
    complex: "It is certain that he will come.",
    options: [
      "He is certain to come.",
      "Coming is certain of him.",
      "He coming certainly.",
      "Certainty is he comes."
    ],
    answer: "He is certain to come.",
    rule: "It is adj that + S + will → S + be + adj + to + V1",
    explanation: "Noun clause-এর বদলে Infinitive গঠন 'He is certain to come'।"
  },
  {
    id: 22,
    source: "Viqarunnisa Noon School & College",
    complex: "Nobody knows when the earthquake will occur.",
    options: [
      "Nobody knows the time of the earthquake.",
      "Nobody knows occurring earthquake.",
      "Nobody knows earthquake time to occur.",
      "Nobody knowing earthquake time."
    ],
    answer: "Nobody knows the time of the earthquake.",
    rule: "when-clause → noun phrase",
    explanation: "'when the earthquake will occur'-এর সংক্ষিপ্ত রূপ 'the time of the earthquake'।"
  },
  {
    id: 23,
    source: "Holy Cross College",
    complex: "If you do not obey the law, you will be punished.",
    options: [
      "Without obeying the law, you will be punished.",
      "By obeying the law, you will be punished.",
      "In spite of obeying the law, punishment.",
      "Obeying law to punish."
    ],
    answer: "Without obeying the law, you will be punished.",
    rule: "If not → Without + V-ing",
    explanation: "আইন না মানলে শাস্তি—'Without obeying the law' দিয়ে Simple হয়।"
  },
  {
    id: 24,
    source: "St. Joseph Higher Secondary School",
    complex: "As he was tired, he went to bed early.",
    options: [
      "Being tired, he went to bed early.",
      "Tiredness, going to bed early.",
      "Although tired, he went to bed.",
      "To be tired, he went to bed."
    ],
    answer: "Being tired, he went to bed early.",
    rule: "As/Since + be verb → Being + adj",
    explanation: "কারণ বোঝানো 'As he was tired' Simple-এ 'Being tired' হয়।"
  },
  {
    id: 25,
    source: "Dhaka College",
    complex: "He was so intelligent that he solved it in a minute.",
    options: [
      "He was intelligent enough to solve it in a minute.",
      "He was too intelligent to solve it.",
      "Intelligent enough, solving in a minute.",
      "He was very intelligent solving it."
    ],
    answer: "He was intelligent enough to solve it in a minute.",
    rule: "Positive 'so ... that' → adj + enough + to + V1",
    explanation: "কাজটি করতে পারার সামর্থ্য বোঝাতে 'too ... to' নয়, 'enough to' বসে।"
  },
  {
    id: 26,
    source: "Rajshahi Board",
    complex: "I do not know what his father is.",
    options: [
      "I do not know his father's profession.",
      "I do not know father's being.",
      "I do not know what father.",
      "Not knowing his father is."
    ],
    answer: "I do not know his father's profession.",
    rule: "what-clause (occupation) → noun phrase",
    explanation: "পেশা বোঝাতে 'what his father is'-এর বদলে 'his father's profession' বসে।"
  },
  {
    id: 27,
    source: "Chattogram Board",
    complex: "Although the weather was rough, the ship sailed.",
    options: [
      "Despite the rough weather, the ship sailed.",
      "Because of rough weather, the ship sailed.",
      "Weather being rough, sailing.",
      "In spite of weather rough, sailed."
    ],
    answer: "Despite the rough weather, the ship sailed.",
    rule: "Although → Despite + noun phrase",
    explanation: "'Despite'-এর পর সরাসরি 'the rough weather' বসে (of বসে না)।"
  },
  {
    id: 28,
    source: "Sylhet Board",
    complex: "When I reached home, it was raining.",
    options: [
      "At the time of my reaching home, it was raining.",
      "Reaching home, raining.",
      "To reach home, it rained.",
      "Despite reaching home, raining."
    ],
    answer: "At the time of my reaching home, it was raining.",
    rule: "When-clause → Prepositional time phrase",
    explanation: "সময় বোঝাতে 'At the time of my reaching home' Simple গঠন।"
  },
  {
    id: 29,
    source: "Jessore Board",
    complex: "He admitted that he was guilty.",
    options: [
      "He admitted his guilt.",
      "He admitted being guilty man.",
      "Admitting guilt, he was.",
      "He admitted to guilt."
    ],
    answer: "He admitted his guilt.",
    rule: "that-clause → noun phrase",
    explanation: "'that he was guilty'-এর সংক্ষিপ্ত noun রূপ 'his guilt'।"
  },
  {
    id: 30,
    source: "Comilla Board",
    complex: "Unless you practice regularly, you cannot improve.",
    options: [
      "Without regular practice, you cannot improve.",
      "With regular practice, you cannot improve.",
      "By practicing, not improving.",
      "Despite practicing, improving."
    ],
    answer: "Without regular practice, you cannot improve.",
    rule: "Unless → Without + noun/V-ing",
    explanation: "অনুশীলন ছাড়া উন্নতি অসম্ভব—'Without regular practice'।"
  },
  {
    id: 31,
    source: "Dinajpur Board",
    complex: "The man who stole the watch was caught.",
    options: [
      "The man stealing the watch was caught.",
      "The watch-stealing man catching.",
      "To steal the watch, caught.",
      "Man stolen watch was caught."
    ],
    answer: "The man stealing the watch was caught.",
    rule: "Active relative clause → Present Participle",
    explanation: "'who stole'-এর বদলে 'stealing' ব্যবহার করলে Simple বাক্য হয়।"
  },
  {
    id: 32,
    source: "Barishal Board",
    complex: "Because he lacked money, he could not buy the book.",
    options: [
      "For lack of money, he could not buy the book.",
      "In spite of lack of money, he bought it.",
      "Lacking money, buying the book.",
      "To lack money, he could not buy."
    ],
    answer: "For lack of money, he could not buy the book.",
    rule: "Because + clause → For lack of + noun",
    explanation: "অভাবজনিত কারণে 'For lack of money' সঠিক Simple রূপ।"
  },
  {
    id: 33,
    source: "Mymensingh Board",
    complex: "While he was sleeping, a snake bit him.",
    options: [
      "During his sleep, a snake bit him.",
      "Sleeping, biting him.",
      "In spite of sleep, snake bit.",
      "To sleep, snake bit him."
    ],
    answer: "During his sleep, a snake bit him.",
    rule: "While-clause → During + noun phrase",
    explanation: "ঘুমন্ত অবস্থার সময় বোঝাতে 'During his sleep' বসে।"
  },
  {
    id: 34,
    source: "Adamjee Cantonment Public College",
    complex: "It is said that he is a genius.",
    options: [
      "He is said to be a genius.",
      "Saying him genius, all tell.",
      "To say genius, he is.",
      "He is genius said."
    ],
    answer: "He is said to be a genius.",
    rule: "It is said that + S + be → S + is said to be",
    explanation: "Impersonal passive-কে Simple করতে Infinitive ('to be') ব্যবহৃত হয়।"
  },
  {
    id: 35,
    source: "Dhaka Residential Model College",
    complex: "If you walk fast, you can catch the bus.",
    options: [
      "By walking fast, you can catch the bus.",
      "Without walking fast, catching bus.",
      "Walking fast, missing bus.",
      "To walk fast, bus caught."
    ],
    answer: "By walking fast, you can catch the bus.",
    rule: "If + affirmative → By + V-ing",
    explanation: "শর্ত পূরণের উপায় হিসেবে 'By walking fast' বসে।"
  },
  {
    id: 36,
    source: "Notre Dame College",
    complex: "Though he had enough wealth, he was miser.",
    options: [
      "In spite of having enough wealth, he was a miser.",
      "Because of wealth, he was a miser.",
      "Having wealth, being a miser.",
      "Despite wealth, generous."
    ],
    answer: "In spite of having enough wealth, he was a miser.",
    rule: "Though → In spite of + V-ing/noun",
    explanation: "সম্পদ থাকা সত্ত্বেও কৃপণ—'In spite of having enough wealth'।"
  },
  {
    id: 37,
    source: "Rajuk Uttara Model College",
    complex: "I hope that I shall get A+.",
    options: [
      "I hope to get A+.",
      "I hope getting A+.",
      "Hoping A+, I get.",
      "I am hope to get A+."
    ],
    answer: "I hope to get A+.",
    rule: "that-clause (same subject) → to + V1",
    explanation: "একই কর্তার ক্ষেত্রে 'hope that I shall' সংক্ষেপে 'hope to' হয়।"
  },
  {
    id: 38,
    source: "Viqarunnisa Noon School & College",
    complex: "Since the water was polluted, nobody drank it.",
    options: [
      "Because of polluted water, nobody drank it.",
      "In spite of polluted water, nobody drank it.",
      "Polluting water, nobody drank.",
      "To pollute water, nobody drank."
    ],
    answer: "Because of polluted water, nobody drank it.",
    rule: "Since (reason) → Because of + adj + noun",
    explanation: "দূষিত পানির কারণ বোঝাতে 'Because of polluted water' সঠিক।"
  },
  {
    id: 39,
    source: "Holy Cross College",
    complex: "He cannot go out because he has a fever.",
    options: [
      "He cannot go out due to fever.",
      "He cannot go out despite fever.",
      "Having fever, going out.",
      "He cannot go out to have fever."
    ],
    answer: "He cannot go out due to fever.",
    rule: "because + clause → due to / because of + noun",
    explanation: "কারণ বোঝাতে 'due to fever' দিয়ে Simple বাক্য হয়।"
  },
  {
    id: 40,
    source: "St. Joseph Higher Secondary School",
    complex: "The boy who is standing there is my brother.",
    options: [
      "The boy standing there is my brother.",
      "The boy stood there is my brother.",
      "Standing boy there, brother.",
      "My brother is boy standing."
    ],
    answer: "The boy standing there is my brother.",
    rule: "who + is + V-ing → V-ing phrase",
    explanation: "'who is standing' বাদ দিয়ে 'standing' রাখলে Simple বাক্য হয়।"
  },
  {
    id: 41,
    source: "Dhaka Board",
    complex: "He is so tall that he can touch the ceiling.",
    options: [
      "He is tall enough to touch the ceiling.",
      "He is too tall to touch the ceiling.",
      "Touching ceiling, he is tall.",
      "Too tall, touching ceiling."
    ],
    answer: "He is tall enough to touch the ceiling.",
    rule: "so ... that + can → adj + enough + to + V1",
    explanation: "সক্ষমতা বোঝাতে 'tall enough to touch' সঠিক।"
  },
  {
    id: 42,
    source: "Rajshahi Board",
    complex: "When the winter comes, migratory birds arrive.",
    options: [
      "In winter, migratory birds arrive.",
      "Coming winter, arriving birds.",
      "Despite winter, birds arrive.",
      "To come winter, birds arrive."
    ],
    answer: "In winter, migratory birds arrive.",
    rule: "When-clause (season) → Prepositional phrase",
    explanation: "ঋতু বোঝাতে 'In winter' দিয়ে Simple বাক্য হয়।"
  },
  {
    id: 43,
    source: "Chattogram Board",
    complex: "We must save money so that we can face emergencies.",
    options: [
      "We must save money to face emergencies.",
      "Saving money, facing emergencies.",
      "In spite of saving, emergencies.",
      "We must save money for face."
    ],
    answer: "We must save money to face emergencies.",
    rule: "so that → to + V1",
    explanation: "উদ্দেশ্য বোঝাতে 'to face emergencies' বসে।"
  },
  {
    id: 44,
    source: "Sylhet Board",
    complex: "Although he had no ticket, he entered the train.",
    options: [
      "Without a ticket, he entered the train.",
      "With a ticket, he entered the train.",
      "Because of no ticket, he entered.",
      "Ticketless, not entering."
    ],
    answer: "Without a ticket, he entered the train.",
    rule: "Although + lack → Without + noun phrase",
    explanation: "টিকিট ছাড়া ট্রেনে ওঠা বোঝাতে 'Without a ticket' সঠিক।"
  },
  {
    id: 45,
    source: "Jessore Board",
    complex: "I saw a bird which was flying in the sky.",
    options: [
      "I saw a bird flying in the sky.",
      "Seeing a bird, flying in the sky.",
      "I saw flying bird sky.",
      "To fly, I saw a bird."
    ],
    answer: "I saw a bird flying in the sky.",
    rule: "which was + V-ing → V-ing phrase",
    explanation: "'which was flying' সংক্ষিপ্ত করে 'flying' বসালে Simple হয়।"
  },
  {
    id: 46,
    source: "Comilla Board",
    complex: "Since he was absent, he missed the lecture.",
    options: [
      "Because of his absence, he missed the lecture.",
      "In spite of his absence, he missed it.",
      "Absenting, missing lecture.",
      "To be absent, missed lecture."
    ],
    answer: "Because of his absence, he missed the lecture.",
    rule: "Since (reason) → Because of + noun",
    explanation: "অনুপস্থিতির কারণ বোঝাতে 'Because of his absence'।"
  },
  {
    id: 47,
    source: "Dinajpur Board",
    complex: "If you do not take care of your health, you will fall sick.",
    options: [
      "Without taking care of your health, you will fall sick.",
      "By taking care of health, falling sick.",
      "Taking care, falling sick.",
      "In spite of care, sick."
    ],
    answer: "Without taking care of your health, you will fall sick.",
    rule: "If not → Without + V-ing",
    explanation: "স্বাস্থ্যের যত্ন না নিলে অসুস্থ হওয়ার শর্ত 'Without taking care'।"
  },
  {
    id: 48,
    source: "Barishal Board",
    complex: "He proved that he was innocent.",
    options: [
      "He proved his innocence.",
      "Proving innocence, he was.",
      "He proved to innocent.",
      "Innocent proving, he."
    ],
    answer: "He proved his innocence.",
    rule: "that-clause → noun phrase",
    explanation: "'that he was innocent'-এর noun রূপ 'his innocence'।"
  },
  {
    id: 49,
    source: "Mymensingh Board",
    complex: "As soon as he heard the news, he burst into tears.",
    options: [
      "On hearing the news, he burst into tears.",
      "Hearing news, bursting tears.",
      "Despite the news, he cried.",
      "To hear news, he wept."
    ],
    answer: "On hearing the news, he burst into tears.",
    rule: "As soon as → On + V-ing",
    explanation: "খবর শোনার সাথে সাথেই কান্না বোঝাতে 'On hearing the news' সঠিক।"
  },
  {
    id: 50,
    source: "Milestone College",
    complex: "Though the task was hard, they completed it on time.",
    options: [
      "In spite of the hard task, they completed it on time.",
      "Because of the hard task, they completed it.",
      "Completing task, hard.",
      "To complete task, they failed."
    ],
    answer: "In spite of the hard task, they completed it on time.",
    rule: "Though → In spite of + noun phrase",
    explanation: "কঠিন কাজ সত্ত্বেও সময়মতো শেষ করা—'In spite of the hard task'।"
  }
];
