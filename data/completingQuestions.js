export const completingQuestions = [
  {
    id: 1,
    source: "Dhaka Board",
    prompt: "It is high time we ___.",
    options: [
      "changed our bad habits",
      "change our bad habits",
      "will change our bad habits",
      "are changing our bad habits"
    ],
    answer: "changed our bad habits",
    rule: "It is high time + Subject + V2",
    explanation: "'It is high time'-এর পর Subject থাকলে Past Indefinite (V2) বসে। 'change' বা 'will change' দিলে tense-এর নিয়ম ভাঙায় ভুল হবে।"
  },
  {
    id: 2,
    source: "Rajuk Uttara Model College",
    prompt: "Walk fast lest ___.",
    options: [
      "you should miss the train",
      "you will miss the train",
      "you missed the train",
      "you are missing the train"
    ],
    answer: "you should miss the train",
    rule: "lest + Subject + should/might + V1",
    explanation: "'lest'-এর পর সাধারণত 'should + V1' বসে (কখনও 'will' বসে না)।"
  },
  {
    id: 3,
    source: "Notre Dame College",
    prompt: "Hardly had we reached the station ___.",
    options: [
      "when the train left",
      "than the train left",
      "before the train left",
      "so the train left"
    ],
    answer: "when the train left",
    rule: "Hardly had ... when + Past Indefinite",
    explanation: "'Hardly had'-এর correlative হলো 'when' (আর 'No sooner had'-এর সাথে 'than' বসে)। 'than' বসালে ভুল হবে।"
  },
  {
    id: 4,
    source: "Viqarunnisa Noon School & College",
    prompt: "No sooner had I seen the police ___.",
    options: [
      "than the thief ran away",
      "when the thief ran away",
      "that the thief ran away",
      "so the thief ran away"
    ],
    answer: "than the thief ran away",
    rule: "No sooner had ... than + Past Indefinite",
    explanation: "'No sooner had'-এর পর অবশ্যই 'than' বসে এবং পরের অংশ Past Indefinite হয়।"
  },
  {
    id: 5,
    source: "Holy Cross College",
    prompt: "Scarcely had he finished the speech ___.",
    options: [
      "when the audience clapped",
      "than the audience clapped",
      "then the audience clapped",
      "which the audience clapped"
    ],
    answer: "when the audience clapped",
    rule: "Scarcely had ... when + Past Indefinite",
    explanation: "'Scarcely had'-এর সঠিক জোড়া হলো 'when'। 'than' ব্যবহার করলে ভুল হবে।"
  },
  {
    id: 6,
    source: "St. Joseph Higher Secondary School",
    prompt: "If you had informed me earlier, ___.",
    options: [
      "I would have helped you",
      "I would help you",
      "I will help you",
      "I had helped you"
    ],
    answer: "I would have helped you",
    rule: "Third Conditional: If + had + V3, S + would have + V3",
    explanation: "অতীতের শর্ত পূরণ না হলে ফলাফলে 'would have + V3' বসে। 'would help' দিলে 2nd conditional-এর সাথে মিলে যায়।"
  },
  {
    id: 7,
    source: "Dhaka College",
    prompt: "Had I the wings of a bird, ___.",
    options: [
      "I would fly in the sky",
      "I will fly in the sky",
      "I would have flown in the sky",
      "I fly in the sky"
    ],
    answer: "I would fly in the sky",
    rule: "Inverted Unreal Conditional → would + V1",
    explanation: "অবাস্তব কল্পনা বোঝালে 'would + V1' হয়। 'will fly' tense-এর দিক থেকে ভুল।"
  },
  {
    id: 8,
    source: "Rajshahi Board",
    prompt: "Unless you work hard, ___.",
    options: [
      "you cannot prosper in life",
      "you can prosper in life",
      "you will prosper in life",
      "you prospered in life"
    ],
    answer: "you cannot prosper in life",
    rule: "Unless (যদি না) → Negative outcome",
    explanation: "'Unless' নিজেই নেতিবাচক অর্থ দেয়, তাই পরের অংশে 'cannot/will not prosper' অর্থগতভাবে সঠিক।"
  },
  {
    id: 9,
    source: "Chattogram Board",
    prompt: "He is so weak that ___.",
    options: [
      "he cannot walk",
      "he can walk",
      "he walking",
      "to walk"
    ],
    answer: "he cannot walk",
    rule: "so + adj + that + S + cannot/could not + V1",
    explanation: "দুর্বলতার কারণে হাঁটতে না পারা বোঝাতে 'that'-এর পর clause ও 'cannot walk' বসে।"
  },
  {
    id: 10,
    source: "Milestone College",
    prompt: "The sum was too hard for me ___.",
    options: [
      "to solve",
      "solving",
      "that I solve",
      "solved"
    ],
    answer: "to solve",
    rule: "too + adj + (for + obj) + to + V1",
    explanation: "'too ... to' গঠনে 'to'-এর পর Verb-এর base form ('solve') বসে।"
  },
  {
    id: 11,
    source: "Sylhet Board",
    prompt: "He talks as if ___.",
    options: [
      "he knew everything",
      "he knows everything",
      "he will know everything",
      "he knowing everything"
    ],
    answer: "he knew everything",
    rule: "Present + as if/as though + Past Indefinite (Subjunctive)",
    explanation: "আগের অংশ Present হলে অবাস্তব ভান বোঝাতে 'as if'-এর পর V2 ('knew') বসে।"
  },
  {
    id: 12,
    source: "Jessore Board",
    prompt: "He pretended as if ___.",
    options: [
      "he had not seen me",
      "he does not see me",
      "he did not see me",
      "he has not seen me"
    ],
    answer: "he had not seen me",
    rule: "Past + as if/as though + Past Perfect",
    explanation: "আগের অংশ Past হলে 'as if'-এর পর Past Perfect ('had not seen') বসে।"
  },
  {
    id: 13,
    source: "Comilla Board",
    prompt: "Ten years have passed since ___.",
    options: [
      "I last met him",
      "I meet him",
      "I will meet him",
      "I am meeting him"
    ],
    answer: "I last met him",
    rule: "Present Perfect + since + Past Indefinite",
    explanation: "'since'-এর আগের অংশ Present/Present Perfect হলে পরের অংশ Past Indefinite হয়।"
  },
  {
    id: 14,
    source: "Dinajpur Board",
    prompt: "Five years had passed since ___.",
    options: [
      "we had visited Cox's Bazar",
      "we visit Cox's Bazar",
      "we are visiting Cox's Bazar",
      "we will visit Cox's Bazar"
    ],
    answer: "we had visited Cox's Bazar",
    rule: "Past Perfect + since + Past Perfect",
    explanation: "'since'-এর আগের অংশ Past Perfect হলে পরের অংশও Past Perfect হয়।"
  },
  {
    id: 15,
    source: "Barishal Board",
    prompt: "United we stand, ___.",
    options: [
      "divided we fall",
      "divided we fell",
      "if we divide",
      "we are falling"
    ],
    answer: "divided we fall",
    rule: "Proverb / Parallel contrast",
    explanation: "এটি একটি প্রচলিত প্রবাদবাক্য; 'United we stand, divided we fall'।"
  },
  {
    id: 16,
    source: "Mymensingh Board",
    prompt: "Strike the iron ___.",
    options: [
      "while it is hot",
      "when it was hot",
      "if it hot",
      "so it is hot"
    ],
    answer: "while it is hot",
    rule: "Idiomatic proverb",
    explanation: "সুযোগ থাকতে কাজ সেরে ফেলা বোঝাতে 'while it is hot' বসে।"
  },
  {
    id: 17,
    source: "Adamjee Cantonment Public College",
    prompt: "He worked hard so that ___.",
    options: [
      "he could shine in life",
      "he can shine in life",
      "he shines in life",
      "he shining in life"
    ],
    answer: "he could shine in life",
    rule: "Past + so that + S + could/might + V1",
    explanation: "উদ্দেশ্য বোঝাতে আগের অংশ Past হলে 'so that'-এর পর 'could/might + V1' বসে।"
  },
  {
    id: 18,
    source: "Dhaka Residential Model College",
    prompt: "We read attentively in order that ___.",
    options: [
      "we may get GPA-5",
      "we got GPA-5",
      "we are getting GPA-5",
      "we had got GPA-5"
    ],
    answer: "we may get GPA-5",
    rule: "Present + in order that + S + may/can + V1",
    explanation: "আগের অংশ Present হলে 'in order that'-এর পর 'may/can + V1' বসে।"
  },
  {
    id: 19,
    source: "Notre Dame College",
    prompt: "In spite of his poverty, ___.",
    options: [
      "he is honest",
      "he is dishonest",
      "but he is honest",
      "although he is honest"
    ],
    answer: "he is honest",
    rule: "In spite of + Noun phrase, contrasting clause",
    explanation: "বিপরীত ভাব বোঝাতে 'In spite of'-এর পর কমা দিয়ে মূল clause বসে; 'but/although' বসানো ভুল।"
  },
  {
    id: 20,
    source: "Rajuk Uttara Model College",
    prompt: "Though he tried his best, ___.",
    options: [
      "he could not succeed",
      "he succeeded easily",
      "but he failed",
      "so he failed"
    ],
    answer: "he could not succeed",
    rule: "Though/Although + Clause, contrasting clause",
    explanation: "'Though'-এর সাথে 'but' বসে না এবং অর্থগত বিপরীত ফল 'he could not succeed' হতে হবে।"
  },
  {
    id: 21,
    source: "Dhaka Board",
    prompt: "It is a long time since ___.",
    options: [
      "I saw you last",
      "I see you",
      "I will see you",
      "I am seeing you"
    ],
    answer: "I saw you last",
    rule: "Present + since + Past Indefinite",
    explanation: "আগের অংশ Present হলে 'since'-এর পর Past Indefinite ('saw') বসে।"
  },
  {
    id: 22,
    source: "Viqarunnisa Noon School & College",
    prompt: "I wish I ___.",
    options: [
      "were a millionaire",
      "am a millionaire",
      "will be a millionaire",
      "be a millionaire"
    ],
    answer: "were a millionaire",
    rule: "I wish + Subjunctive 'were'",
    explanation: "অবাস্তব ইচ্ছায় 'I wish'-এর পর 'were' বসে।"
  },
  {
    id: 23,
    source: "Holy Cross College",
    prompt: "Wait here until ___.",
    options: [
      "I come back",
      "I will come back",
      "I came back earlier",
      "I am coming back"
    ],
    answer: "I come back",
    rule: "Time clause with 'until' (Present Indefinite)",
    explanation: "'until'-এর clause-এ সাধারণত future tense বসে না; 'I come back' সঠিক।"
  },
  {
    id: 24,
    source: "St. Joseph Higher Secondary School",
    prompt: "He was so tired that ___.",
    options: [
      "he could not take a step",
      "he can take a step",
      "he takes a step",
      "walking"
    ],
    answer: "he could not take a step",
    rule: "Past 'so ... that' → could not + V1",
    explanation: "আগের অংশ Past ('was') হওয়ায় 'could not take a step' হবে।"
  },
  {
    id: 25,
    source: "Dhaka College",
    prompt: "Scarcely had the bell rung ___.",
    options: [
      "when the students left the room",
      "than the students left the room",
      "so the students left the room",
      "while the students left"
    ],
    answer: "when the students left the room",
    rule: "Scarcely had ... when",
    explanation: "'Scarcely had'-এর সঠিক conjunction হলো 'when'।"
  },
  {
    id: 26,
    source: "Rajshahi Board",
    prompt: "Had I known his address, ___.",
    options: [
      "I would have visited him",
      "I would visit him",
      "I will visit him",
      "I visit him"
    ],
    answer: "I would have visited him",
    rule: "Inverted 3rd Conditional",
    explanation: "'Had + S + V3' হলো 3rd conditional; তাই পরের অংশে 'would have + V3' বসে।"
  },
  {
    id: 27,
    source: "Chattogram Board",
    prompt: "Do not make a noise while ___.",
    options: [
      "the teacher is lecturing",
      "the teacher lectured",
      "the teacher will lecture",
      "lectured"
    ],
    answer: "the teacher is lecturing",
    rule: "while + Continuous action",
    explanation: "চলমান কাজের সময় শব্দ না করতে বলা হচ্ছে, তাই 'is lecturing' সঠিক।"
  },
  {
    id: 28,
    source: "Sylhet Board",
    prompt: "If you do not hurry, ___.",
    options: [
      "you will miss the bus",
      "you missed the bus",
      "you would have missed",
      "you missing the bus"
    ],
    answer: "you will miss the bus",
    rule: "First Conditional",
    explanation: "'If + Present', তাই পরের অংশে 'will/can + V1' বসে।"
  },
  {
    id: 29,
    source: "Jessore Board",
    prompt: "The man is too dishonest ___.",
    options: [
      "to be trusted",
      "to trust him",
      "trusting",
      "that he trusts"
    ],
    answer: "to be trusted",
    rule: "Passive infinitive after 'too ... to'",
    explanation: "মানুষটি বিশ্বাসের যোগ্য নয় (তাকে বিশ্বাস করা যায় না)—passive অর্থে 'to be trusted' সঠিক।"
  },
  {
    id: 30,
    source: "Comilla Board",
    prompt: "He behaves as though ___.",
    options: [
      "he were a king",
      "he is a king",
      "he will be a king",
      "he being a king"
    ],
    answer: "he were a king",
    rule: "as though + Subjunctive 'were'",
    explanation: "রাজা না হয়েও রাজার মতো আচরণ বোঝাতে 'were' বসে।"
  },
  {
    id: 31,
    source: "Dinajpur Board",
    prompt: "No sooner had the doctor arrived ___.",
    options: [
      "than the patient died",
      "when the patient died",
      "before the patient died",
      "that the patient died"
    ],
    answer: "than the patient died",
    rule: "No sooner had ... than",
    explanation: "'No sooner had'-এর সাথে সবসময় 'than' বসে।"
  },
  {
    id: 32,
    source: "Barishal Board",
    prompt: "Without reading attentively, ___.",
    options: [
      "you cannot pass the exam",
      "you can pass the exam",
      "you passed the exam",
      "pass the exam"
    ],
    answer: "you cannot pass the exam",
    rule: "Without + V-ing → negative result",
    explanation: "মনোযোগ দিয়ে না পড়লে পাস করা যাবে না—এটিই অর্থগতভাবে সঠিক।"
  },
  {
    id: 33,
    source: "Mymensingh Board",
    prompt: "By reading books regularly, ___.",
    options: [
      "we can enrich our mind",
      "we cannot enrich our mind",
      "we are enriching",
      "enriched our mind"
    ],
    answer: "we can enrich our mind",
    rule: "By + V-ing → positive result",
    explanation: "নিয়মিত বই পড়ার ইতিবাচক ফল 'we can enrich our mind'।"
  },
  {
    id: 34,
    source: "Adamjee Cantonment Public College",
    prompt: "A stitch in time ___.",
    options: [
      "saves nine",
      "saved nine",
      "will save nine",
      "is saving nine"
    ],
    answer: "saves nine",
    rule: "Proverb (Present Indefinite)",
    explanation: "সময়ের এক ফোঁড় অসময়ের দশ ফোঁড়—চিরন্তন প্রবাদে 'saves nine'।"
  },
  {
    id: 35,
    source: "Dhaka Residential Model College",
    prompt: "I cannot help ___.",
    options: [
      "laughing at his joke",
      "laugh at his joke",
      "to laugh at his joke",
      "laughed at his joke"
    ],
    answer: "laughing at his joke",
    rule: "cannot help + V-ing",
    explanation: "'cannot help'-এর পর Gerund (V-ing) বসে।"
  },
  {
    id: 36,
    source: "Notre Dame College",
    prompt: "I would rather die than ___.",
    options: [
      "beg",
      "to beg",
      "begging",
      "begged"
    ],
    answer: "beg",
    rule: "would rather ... than + V1",
    explanation: "তুলনামূলক পছন্দে 'than'-এর পর bare infinitive ('beg') বসে।"
  },
  {
    id: 37,
    source: "Rajuk Uttara Model College",
    prompt: "Had I not missed the bus, ___.",
    options: [
      "I would have reached in time",
      "I would reach in time",
      "I will reach in time",
      "I reach in time"
    ],
    answer: "I would have reached in time",
    rule: "3rd Conditional (Negative)",
    explanation: "অতীতের শর্তের বিপরীত ফল 'would have reached'।"
  },
  {
    id: 38,
    source: "Viqarunnisa Noon School & College",
    prompt: "The sooner you start, ___.",
    options: [
      "the sooner you will finish",
      "you will finish soon",
      "sooner you finish",
      "the soon you finish"
    ],
    answer: "the sooner you will finish",
    rule: "Double Comparative (The + comp, the + comp)",
    explanation: "সমানুপাতিক পরিবর্তনে উভয় অংশে 'the + comparative' বসে।"
  },
  {
    id: 39,
    source: "Holy Cross College",
    prompt: "He is so honest that ___.",
    options: [
      "nobody can bribe him",
      "everybody bribes him",
      "he takes bribes",
      "to bribe him"
    ],
    answer: "nobody can bribe him",
    rule: "so ... that (Logical consequence)",
    explanation: "সৎ মানুষের ক্ষেত্রে ঘুষ দেওয়া সম্ভব নয়—এটিই যুক্তিসঙ্গত।"
  },
  {
    id: 40,
    source: "St. Joseph Higher Secondary School",
    prompt: "It is time ___.",
    options: [
      "to start our revision",
      "starting our revision",
      "we starting",
      "will start"
    ],
    answer: "to start our revision",
    rule: "It is time + to + V1 (no subject)",
    explanation: "Subject না থাকলে 'It is time'-এর পর 'to + V1' বসে।"
  },
  {
    id: 41,
    source: "Dhaka Board",
    prompt: "Although it was raining heavily, ___.",
    options: [
      "they went out for practice",
      "but they went out",
      "so they stayed home",
      "they going out"
    ],
    answer: "they went out for practice",
    rule: "Although + contrast",
    explanation: "ভারী বৃষ্টি সত্ত্বেও বের হওয়া—বৈপরীত্য বোঝাতে 'they went out for practice' সঠিক।"
  },
  {
    id: 42,
    source: "Rajshahi Board",
    prompt: "Since he was ill, ___.",
    options: [
      "he could not attend the class",
      "he attended the class",
      "so he missed",
      "attending the class"
    ],
    answer: "he could not attend the class",
    rule: "Since (কারণ) + result",
    explanation: "অসুস্থতার কারণ দেখিয়ে ফলাফল 'he could not attend the class'।"
  },
  {
    id: 43,
    source: "Chattogram Board",
    prompt: "I know the boy ___.",
    options: [
      "who won the first prize",
      "whom won the first prize",
      "which won the first prize",
      "whose won"
    ],
    answer: "who won the first prize",
    rule: "Relative pronoun for person (Subject)",
    explanation: "ব্যক্তির subject বোঝাতে 'who' বসে।"
  },
  {
    id: 44,
    source: "Sylhet Board",
    prompt: "This is the place ___.",
    options: [
      "where I was born",
      "who I was born",
      "whom I was born",
      "what I was born"
    ],
    answer: "where I was born",
    rule: "Relative adverb for place",
    explanation: "স্থান বোঝাতে 'where' বসে।"
  },
  {
    id: 45,
    source: "Jessore Board",
    prompt: "Time and tide ___.",
    options: [
      "wait for none",
      "waits for none",
      "is waiting for none",
      "waited none"
    ],
    answer: "wait for none",
    rule: "Plural subject proverb",
    explanation: "'Time and tide' দুটি আলাদা বিষয় বোঝায়, তাই plural verb 'wait for none'।"
  },
  {
    id: 46,
    source: "Comilla Board",
    prompt: "If I were you, ___.",
    options: [
      "I would accept the offer",
      "I will accept the offer",
      "I accept the offer",
      "I had accepted"
    ],
    answer: "I would accept the offer",
    rule: "2nd Conditional advice",
    explanation: "'If + were' থাকলে প্রধান অংশে 'would + V1' বসে।"
  },
  {
    id: 47,
    source: "Dinajpur Board",
    prompt: "He spoke so softly that ___.",
    options: [
      "I could hardly hear him",
      "I can hear him clearly",
      "hearing him",
      "to hear"
    ],
    answer: "I could hardly hear him",
    rule: "Past 'so ... that' (Meaning)",
    explanation: "খুব আস্তে কথা বলায় প্রায় শোনা যায়নি—'I could hardly hear him'।"
  },
  {
    id: 48,
    source: "Barishal Board",
    prompt: "Let us go out for a walk, ___?",
    options: [
      "shall we",
      "will we",
      "do we",
      "aren't we"
    ],
    answer: "shall we",
    rule: "Tag question for 'Let us'",
    explanation: "'Let us'-এর tag question সাধারণত 'shall we' হয়।"
  },
  {
    id: 49,
    source: "Mymensingh Board",
    prompt: "Scarcely had we entered the hall ___.",
    options: [
      "when the power went off",
      "than the power went off",
      "so the power went off",
      "then power off"
    ],
    answer: "when the power went off",
    rule: "Scarcely had ... when",
    explanation: "'Scarcely had'-এর পর 'when' বসে।"
  },
  {
    id: 50,
    source: "Milestone College",
    prompt: "He is not only a good student ___.",
    options: [
      "but also a good debater",
      "and a good debater",
      "or a good debater",
      "yet a good debater"
    ],
    answer: "but also a good debater",
    rule: "Correlative conjunction: not only ... but also",
    explanation: "'not only'-এর সঠিক জোড়া হলো 'but also'।"
  },
  {
    id: 51,
    source: "Dhaka College",
    prompt: "I met him while ___.",
    options: [
      "he was crossing the road",
      "he cross the road",
      "he will cross",
      "crosses"
    ],
    answer: "he was crossing the road",
    rule: "Past Continuous after 'while'",
    explanation: "অতীতের চলমান কাজের মাঝে অন্য ঘটনা বোঝাতে Past Continuous বসে।"
  },
  {
    id: 52,
    source: "Rajuk Uttara Model College",
    prompt: "Had the rain stopped, ___.",
    options: [
      "we would have resumed the match",
      "we resume the match",
      "we will resume",
      "resuming"
    ],
    answer: "we would have resumed the match",
    rule: "Inverted 3rd Conditional",
    explanation: "'Had + S + V3' → 'would have + V3'।"
  },
  {
    id: 53,
    source: "Notre Dame College",
    prompt: "No sooner had the teacher entered the class ___.",
    options: [
      "than the students stood up",
      "when the students stood up",
      "that they stood up",
      "so they stood up"
    ],
    answer: "than the students stood up",
    rule: "No sooner had ... than",
    explanation: "'No sooner had'-এর সাথে 'than' বসে।"
  },
  {
    id: 54,
    source: "Viqarunnisa Noon School & College",
    prompt: "It is high time ___.",
    options: [
      "we took a firm decision",
      "we take a firm decision",
      "we are taking",
      "taking"
    ],
    answer: "we took a firm decision",
    rule: "It is high time + S + V2",
    explanation: "Subject থাকলে 'It is high time'-এর পর V2 ('took') বসে।"
  },
  {
    id: 55,
    source: "Holy Cross College",
    prompt: "He saved some money so that ___.",
    options: [
      "he could buy a laptop",
      "he buys a laptop",
      "buying a laptop",
      "to buy"
    ],
    answer: "he could buy a laptop",
    rule: "Past + so that + could + V1",
    explanation: "অতীতের উদ্দেশ্যে 'could + V1' বসে।"
  },
  {
    id: 56,
    source: "St. Joseph Higher Secondary School",
    prompt: "Unless you follow the rules, ___.",
    options: [
      "you will face punishment",
      "you get punishment always",
      "you faced yesterday",
      "punishment"
    ],
    answer: "you will face punishment",
    rule: "Unless + Future consequence",
    explanation: "নিয়ম না মানলে শাস্তির সম্মুখীন হতে হবে।"
  },
  {
    id: 57,
    source: "Dhaka Board",
    prompt: "A rolling stone ___.",
    options: [
      "gathers no moss",
      "gathered no moss",
      "is gathering moss",
      "gather no moss"
    ],
    answer: "gathers no moss",
    rule: "Proverb (Singular subject)",
    explanation: "'A rolling stone gathers no moss'—চিরন্তন প্রবাদ।"
  },
  {
    id: 58,
    source: "Rajshahi Board",
    prompt: "If I had a car, ___.",
    options: [
      "I would drive to Sylhet",
      "I will drive to Sylhet",
      "I would have driven",
      "drive to Sylhet"
    ],
    answer: "I would drive to Sylhet",
    rule: "2nd Conditional (Unreal present)",
    explanation: "বর্তমানে গাড়ি না থাকার কল্পনায় 'would + V1' বসে।"
  },
  {
    id: 59,
    source: "Chattogram Board",
    prompt: "Lest he should fail, ___.",
    options: [
      "he is studying day and night",
      "he failed already",
      "so he studies",
      "studying"
    ],
    answer: "he is studying day and night",
    rule: "Meaningful completion with 'lest'",
    explanation: "ফেল করার আশঙ্কায় দিনরাত পড়াশোনা করছে—অর্থগতভাবে সঠিক।"
  },
  {
    id: 60,
    source: "Sylhet Board",
    prompt: "The sooner we finish this task, ___.",
    options: [
      "the better it will be",
      "better it is",
      "so better",
      "good it will be"
    ],
    answer: "the better it will be",
    rule: "Double Comparative",
    explanation: "'The sooner ..., the better ...' সঠিক কাঠামো।"
  }
];
