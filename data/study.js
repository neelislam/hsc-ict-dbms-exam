export const subjects = [
  {
    id: "english",
    name: "ইংরেজি ২য় পত্র (English)",
    subtitle: "HSC 27 গ্রামার শর্টকাট ও স্টাডি নোটস",
    badge: "৪টি টপিক প্রস্তুত",
    color: "blue",
    topics: [
      {
        id: "verb",
        title: "Verb (Right Form of Verbs)",
        subtitle: "সঠিক ফর্ম ব্যবহারের সহজ নিয়ম ও উদাহরণ",
        ready: true,
        intro:
          "বাক্যের Tense, Subject এবং Person অনুযায়ী Verb-এর সঠিক রূপ বসানোকেই Right Form of Verbs বলে। নিচে HSC পরীক্ষার সবচেয়ে গুরুত্বপূর্ণ নিয়মগুলো সহজ বাংলায় দেওয়া হলো:",
        sections: [
          {
            heading: "১. Subject অনুযায়ী Verb (Subject-Verb Agreement)",
            rules: [
              {
                title: "Third Person Singular Number হলে",
                detail:
                  "Present Indefinite Tense-এ Subject যদি He, She, It বা যেকোনো একটি নাম হয়, তাহলে Verb-এর শেষে s বা es যোগ করতে হয়।",
                example: "He (go) to college daily. → He goes to college daily.",
              },
              {
                title: "Collective Noun বা একক পরিমাণ",
                detail:
                  "সময়, দূরত্ব বা টাকার পরিমাণ এককভাবে বোঝালে Verb সবসময় Singular হয়।",
                example:
                  "Fifty miles (be) a long distance. → Fifty miles is a long distance.",
              },
            ],
          },
          {
            heading: "২. বিশেষ কিছু শব্দের পর Verb-এর রূপ",
            rules: [
              {
                title: "Modal Auxiliary-এর পর",
                detail:
                  "can, could, may, might, shall, should, will, would, must ইত্যাদির পর Verb-এর সবসময় Base Form (V1) বসে। আর Passive হলে (Modal + be + V3) হয়।",
                example:
                  "You must (obey) your parents. → You must obey your parents.\nThe work must be (do). → The work must be done.",
              },
              {
                title: "Preposition-এর পর (to বাদে)",
                detail:
                  "of, in, at, for, by, with, without, before, after ইত্যাদির পর Verb এলে তার সাথে ing (V-ing) যুক্ত হয়। শুধু 'to'-এর পর V1 বসে।",
                example:
                  "He left without (say) anything. → He left without saying anything.",
              },
              {
                title: "ব্যতিক্রম: যার পর 'to' থাকা সত্ত্বেও ing বসে",
                detail:
                  "with a view to, look forward to, get used to, addicted to—এগুলোর পর সবসময় Verb+ing বসে।",
                example:
                  "I am looking forward to (meet) you. → I am looking forward to meeting you.",
              },
            ],
          },
          {
            heading: "৩. Tense নির্ণয়ের শর্টকাট (Marker Words)",
            rules: [
              {
                title: "Present Indefinite চেনার উপায়",
                detail:
                  "always, regular, daily, everyday, often, usually, generally থাকলে Present Indefinite হয়।",
                example:
                  "She usually (wake) up at 6 AM. → She usually wakes up at 6 AM.",
              },
              {
                title: "Present Perfect চেনার উপায়",
                detail:
                  "just, just now, already, yet, ever, lately, recently থাকলে have/has + V3 হয়।",
                example:
                  "I just (finish) my homework. → I have just finished my homework.",
              },
              {
                title: "Past Indefinite চেনার উপায়",
                detail:
                  "yesterday, ago, long since, last night/week/year থাকলে Verb-এর Past Form (V2) বসে।",
                example:
                  "He (leave) Dhaka yesterday. → He left Dhaka yesterday.",
              },
              {
                title: "It is time / It is high time",
                detail:
                  "এরপর Subject থাকলে Verb-এর Past Form (V2) হয়। Subject না থাকলে to + V1 হয়।",
                example:
                  "It is high time we (change) our bad habits. → It is high time we changed our bad habits.",
              },
            ],
          },
          {
            heading: "৪. একই বাক্যে দুটি Verb ও শর্তমূলক বাক্য",
            rules: [
              {
                title: "Simple Sentence-এ দুটি Verb থাকলে",
                detail:
                  "একই বাক্যে দুটি মূল Verb পরপর এলে দ্বিতীয়টির সাথে ing যুক্ত হয়। (উদ্দেশ্য বোঝালে to + V1)।",
                example:
                  "I saw him (play) cricket. → I saw him playing cricket.",
              },
              {
                title: "While-এর ব্যবহার",
                detail:
                  "While-এর ঠিক পরেই Verb থাকলে V-ing হয়। আর Subject থাকলে Past Continuous (was/were + V-ing) হয়।",
                example:
                  "While (walk) in the garden, I saw a snake. → While walking in the garden, I saw a snake.",
              },
            ],
          },
        ],
      },
      {
        id: "tense",
        title: "Tense (কাল)",
        subtitle: "১২টি Tense-এর গঠন ও চেনার সহজ উপায়",
        ready: true,
        intro:
          "ইংরেজি গ্রামারের মূল ভিত্তি হলো Tense। নিচের সহজ ছক ও উদাহরণগুলো মনে রাখলে যেকোনো Sentence, Voice বা Narration সহজেই করতে পারবে।",
        sections: [
          {
            heading: "১. Present Tense (বর্তমান কাল)",
            rules: [
              {
                title: "Present Indefinite (সাধারণ বর্তমান)",
                detail: "গঠন: Subject + V1 (s/es) + Object. (অভ্যাস বা চিরন্তন সত্য)",
                example: "He reads the newspaper every morning.",
              },
              {
                title: "Present Continuous (চলমান বর্তমান)",
                detail: "গঠন: Subject + am/is/are + V-ing + Object.",
                example: "They are playing football right now.",
              },
              {
                title: "Present Perfect (পুরাঘটিত বর্তমান)",
                detail: "গঠন: Subject + have/has + V3 + Object. (কাজ শেষ, ফল বর্তমান)",
                example: "I have completed my HSC ICT exam.",
              },
              {
                title: "Present Perfect Continuous",
                detail:
                  "গঠন: Subject + have/has been + V-ing + since/for + time.",
                example: "It has been raining since morning.",
              },
            ],
          },
          {
            heading: "২. Past Tense (অতীত কাল)",
            rules: [
              {
                title: "Past Indefinite (সাধারণ অতীত)",
                detail: "গঠন: Subject + V2 + Object.",
                example: "She visited Cox's Bazar last year.",
              },
              {
                title: "Past Continuous (চলমান অতীত)",
                detail: "গঠন: Subject + was/were + V-ing + Object.",
                example: "I was reading a book when he called me.",
              },
              {
                title: "Past Perfect (পুরাঘটিত অতীত)",
                detail:
                  "গঠন: Subject + had + V3 + Object. (অতীতের দুটি কাজের মধ্যে যেটি আগে ঘটে সেটি Past Perfect, পরেরটি Past Indefinite)",
                example:
                  "The patient had died before the doctor came.",
              },
              {
                title: "Past Perfect Continuous",
                detail: "গঠন: Subject + had been + V-ing + since/for + time.",
                example: "They had been waiting for two hours.",
              },
            ],
          },
          {
            heading: "৩. Future Tense (ভবিষ্যৎ কাল)",
            rules: [
              {
                title: "Future Indefinite (সাধারণ ভবিষ্যৎ)",
                detail: "গঠন: Subject + shall/will + V1 + Object.",
                example: "We will start our revision tomorrow.",
              },
              {
                title: "Future Continuous (চলমান ভবিষ্যৎ)",
                detail: "গঠন: Subject + will be + V-ing + Object.",
                example: "He will be studying at 9 PM tonight.",
              },
              {
                title: "Future Perfect (পুরাঘটিত ভবিষ্যৎ)",
                detail: "গঠন: Subject + will have + V3 + Object.",
                example: "By 2027, I will have passed my HSC exam.",
              },
            ],
          },
        ],
      },
      {
        id: "narration",
        title: "Narration (উক্তি পরিবর্তন)",
        subtitle: "Direct থেকে Indirect করার সব সহজ নিয়ম",
        ready: true,
        intro:
          "বক্তার কথাকে সরাসরি বললে Direct Speech এবং নিজের ভাষায় ঘুরিয়ে বললে Indirect Speech বলে। Narration করতে ৩টি জিনিস পরিবর্তন করতে হয়: Person, Tense এবং কিছু নির্দিষ্ট শব্দ।",
        sections: [
          {
            heading: "১. Person পরিবর্তনের নিয়ম (SON সূত্র)",
            rules: [
              {
                title: "1st Person (I, me, my, we, our)",
                detail: "সবসময় Reporting Verb-এর Subject অনুযায়ী পরিবর্তিত হয়।",
                example: 'He said, "I am busy." → He said that he was busy.',
              },
              {
                title: "2nd Person (you, your)",
                detail: "সবসময় Reporting Verb-এর Object অনুযায়ী পরিবর্তিত হয়।",
                example:
                  'He said to me, "You are late." → He told me that I was late.',
              },
              {
                title: "3rd Person (he, she, it, they, name)",
                detail: "কোনো পরিবর্তন হয় না (No Change)।",
                example:
                  'Rafi said, "He plays well." → Rafi said that he played well.',
              },
            ],
          },
          {
            heading: "২. Tense পরিবর্তনের চার্ট (Reporting Verb Past হলে)",
            rules: [
              {
                title: "Present → Past",
                detail:
                  "Present Indefinite → Past Indefinite | Present Continuous → Past Continuous | Present Perfect → Past Perfect",
                example:
                  'She said, "I have done it." → She said that she had done it.',
              },
              {
                title: "Past → Past Perfect",
                detail:
                  "Past Indefinite → Past Perfect (had + V3) | Past Continuous → Past Perfect Continuous",
                example:
                  'He said, "I went home." → He said that he had gone home.',
              },
              {
                title: "Modal ও নৈকট্যসূচক শব্দ পরিবর্তন",
                detail:
                  "will→would, can→could, may→might | now→then, today→that day, tomorrow→the next day, yesterday→the previous day, here→there, this→that।",
                example:
                  'He said, "I will go tomorrow." → He said that he would go the next day.',
              },
            ],
          },
          {
            heading: "৩. Sentence অনুযায়ী Conjunction ও Verb পরিবর্তন",
            rules: [
              {
                title: "Assertive Sentence",
                detail: "said to → told এবং ইনভার্টেড কমা উঠে that বসে।",
                example:
                  'Tina said to me, "I like tea." → Tina told me that she liked tea.',
              },
              {
                title: "Interrogative Sentence (প্রশ্নবোধক)",
                detail:
                  "said to → asked. Auxiliary Verb দিয়ে শুরু হলে if বসে, WH-word দিয়ে শুরু হলে ওই WH-word-ই বসে।",
                example:
                  'He said to me, "Do you know him?" → He asked me if I knew him.',
              },
              {
                title: "Imperative Sentence (আদেশ/অনুরোধ)",
                detail:
                  "অর্থ অনুযায়ী ordered/requested/advised/forbade বসে এবং কমা উঠে to (না বোধক হলে not to) বসে।",
                example:
                  'Teacher said, "Read attentively." → Teacher advised to read attentively.',
              },
            ],
          },
        ],
      },
      {
        id: "transformation",
        title: "Transformation of Sentence",
        subtitle: "অর্থ ঠিক রেখে বাক্য পরিবর্তনের নিয়ম",
        ready: true,
        intro:
          "বাক্যের মূল অর্থ অপরিবর্তিত রেখে গঠন পরিবর্তন করাই হলো Transformation of Sentence। HSC পরীক্ষায় প্রায়ই Affirmative-Negative, Voice এবং Degree পরিবর্তন আসে।",
        sections: [
          {
            heading: "১. Affirmative থেকে Negative করার নিয়ম",
            rules: [
              {
                title: "Only / Alone থাকলে",
                detail:
                  "ব্যক্তি বোঝালে → None but | বস্তু বোঝালে → Nothing but | সংখ্যা বা বয়স বোঝালে → Not more than / Not less than।",
                example:
                  "Only Allah can help us. → None but Allah can help us.",
              },
              {
                title: "Must থাকলে",
                detail:
                  "Must-এর পরিবর্তে cannot but + V1 অথবা cannot help + V-ing বসে।",
                example:
                  "We must respect our elders. → We cannot but respect our elders.",
              },
              {
                title: "Every / All থাকলে",
                detail:
                  "Every-এর পরিবর্তে There is no + পরের শব্দ + but + বাকি অংশ।",
                example:
                  "Every mother loves her child. → There is no mother but loves her child.",
              },
              {
                title: "Too ... to থাকলে",
                detail:
                  "too → so এবং to → that + Subject + cannot/could not + V1।",
                example:
                  "He is too weak to walk. → He is so weak that he cannot walk.",
              },
            ],
          },
          {
            heading: "২. Assertive থেকে Interrogative করার নিয়ম",
            rules: [
              {
                title: "হাঁ-বোধক হলে না-বোধক প্রশ্ন",
                detail:
                  "Auxiliary verb সামনে এনে n't যুক্ত করতে হয়। শেষে প্রশ্নবোধক চিহ্ন (?) দিতে হয়।",
                example: "He is a good student. → Isn't he a good student?",
              },
              {
                title: "Everyone / Everybody থাকলে",
                detail: "পরিবর্তে Who doesn't / Who didn't বসে।",
                example:
                  "Everybody loves a brave man. → Who doesn't love a brave man?",
              },
            ],
          },
          {
            heading: "৩. Simple, Complex ও Compound (মূল সূত্র)",
            rules: [
              {
                title: "তিনটি রূপ এক নজরে (কারণ বোঝালে)",
                detail:
                  "Simple: Because of / V-ing | Complex: Since / As / Because | Compound: and / so",
                example:
                  "Simple: Being ill, he stayed home.\nComplex: As he was ill, he stayed home.\nCompound: He was ill and so he stayed home.",
              },
              {
                title: "তিনটি রূপ এক নজরে (বৈপরীত্য বোঝালে)",
                detail:
                  "Simple: In spite of / Despite | Complex: Though / Although | Compound: but",
                example:
                  "Simple: In spite of being poor, he is honest.\nComplex: Though he is poor, he is honest.\nCompound: He is poor but honest.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "ict",
    name: "তথ্য ও যোগাযোগ প্রযুক্তি (ICT)",
    subtitle: "HSC 27 সকল অধ্যায়ের তালিকা",
    badge: "৬টি অধ্যায়",
    color: "indigo",
    topics: [
      {
        id: "ch1",
        title: "অধ্যায় ১: তথ্য ও যোগাযোগ প্রযুক্তি: বিশ্ব ও বাংলাদেশ প্রেক্ষিত",
        subtitle: "ভার্চুয়াল রিয়েলিটি, AI, রোবটিক্স, ক্রায়োসার্জারি ইত্যাদি",
        ready: false,
      },
      {
        id: "ch2",
        title: "অধ্যায় ২: কমিউনিকেশন সিস্টেমস ও নেটওয়ার্কিং",
        subtitle: "ডেটা ট্রান্সমিশন, মাধ্যম, নেটওয়ার্ক টপোলজি ও ক্লাউড কম্পিউটিং",
        ready: false,
      },
      {
        id: "ch3",
        title: "অধ্যায় ৩: সংখ্যা পদ্ধতি ও ডিজিটাল ডিভাইস",
        subtitle: "বাইনারি-অক্টাল-হেক্সাডেসিমেল রূপান্তর ও লজিক গেট",
        ready: false,
      },
      {
        id: "ch4",
        title: "অধ্যায় ৪: ওয়েব ডিজাইন পরিচিতি এবং HTML",
        subtitle: "HTML ট্যাগ, টেবিল, লিস্ট, হাইপারলিঙ্ক ও ওয়েবসাইট কাঠামো",
        ready: false,
      },
      {
        id: "ch5",
        title: "অধ্যায় ৫: প্রোগ্রামিং ভাষা (C Programming)",
        subtitle: "অ্যালগরিদম, ফ্লোচার্ট, লুপ, অ্যারে ও C প্রোগ্রাম",
        ready: false,
      },
      {
        id: "ch6",
        title: "অধ্যায় ৬: ডেটাবেস ম্যানেজমেন্ট সিস্টেম (DBMS)",
        subtitle: "ডেটাবেস রিলেশন, Key, SQL কোয়েরি ও সিকিউরিটি",
        ready: false,
      },
    ],
  },
];

