
export const mcqQuestions = [
  {
    id: 1,
    question: "একটি কলেজের ডেটাবেসে Student_ID, Name, Department এবং Phone সংরক্ষিত আছে। Student_ID-এর মান প্রতিটি শিক্ষার্থীর জন্য আলাদা। Student_ID কোন ধরনের Key?",
    options: ["Foreign Key", "Primary Key", "Secondary Key", "Composite Key"],
    answer: "Primary Key"
  },
  {
    id: 2,
<<<<<<< HEAD
    question: "একটি Student টেবিলে একই শিক্ষার্থীর নাম একাধিকবার থাকতে পারে। কিন্তু Roll Number কখনো একই হবে না। কোন ফিল্ডটি Primary Key হিসেবে নির্বাচন করা সবচেয়ে যৌক্তিক?",
=======
    question: "একটি Student টেবিলে একই শিক্ষার্থীর নাম একাধিকবার থাকতে পারে। কিন্তু Roll Number কখনো একই হবে না। কোন ফিল্ডটি Primary Key হিসেবে নির্বাচন করা সবচেয়ে যৌক্তিক?",
>>>>>>> 398eef3 (Store CQ questions with student answers in Google Sheet)
    options: ["Name", "Department", "Roll Number", "Address"],
    answer: "Roll Number"
  },
  {
    id: 3,
<<<<<<< HEAD
    question: "একটি প্রতিষ্ঠানের Student এবং Department নামে দুটি টেবিল রয়েছে। Student টেবিলের Department_ID ফিল্ডটি Department টেবিলের Primary Key-কে নির্দেশ করে। এটি কী?",
=======
    question: "একটি প্রতিষ্ঠানের Student এবং Department নামে দুটি টেবিল রয়েছে। Student টেবিলের Department_ID ফিল্ডটি Department টেবিলের Primary Key-কে নির্দেশ করে। এটি কী?",
>>>>>>> 398eef3 (Store CQ questions with student answers in Google Sheet)
    options: ["Candidate Key", "Foreign Key", "Composite Key", "Super Key"],
    answer: "Foreign Key"
  },
  {
    id: 4,
<<<<<<< HEAD
    question: "একটি টেবিলে ৫০টি রেকর্ড এবং ৬টি ফিল্ড রয়েছে। টেবিলটিতে মোট কতটি সারি ও কলাম থাকবে?",
=======
    question: "একটি টেবিলে ৫০টি রেকর্ড এবং ৬টি ফিল্ড রয়েছে। টেবিলটিতে মোট কতটি সারি ও কলাম থাকবে?",
>>>>>>> 398eef3 (Store CQ questions with student answers in Google Sheet)
    options: ["৬টি সারি ও ৫০টি কলাম", "৫০টি সারি ও ৬টি কলাম", "৫৬টি সারি ও কলাম", "৩০০টি সারি ও কলাম"],
    answer: "৫০টি সারি ও ৬টি কলাম"
  },
  {
    id: 5,
<<<<<<< HEAD
    question: "একটি লাইব্রেরিতে প্রতিটি বইয়ের জন্য একটি Book_ID, Book_Name এবং Price রাখা হয়। Book_ID দিয়ে প্রতিটি বইকে আলাদাভাবে শনাক্ত করা হয়। Book_ID-এর বৈশিষ্ট্য কোনটি?",
=======
    question: "একটি লাইব্রেরিতে প্রতিটি বইয়ের জন্য একটি Book_ID, Book_Name এবং Price রাখা হয়। Book_ID দিয়ে প্রতিটি বইকে আলাদাভাবে শনাক্ত করা হয়। Book_ID-এর বৈশিষ্ট্য কোনটি?",
>>>>>>> 398eef3 (Store CQ questions with student answers in Google Sheet)
    options: ["Null Value", "Unique Identifier", "Duplicate Field", "Foreign Record"],
    answer: "Unique Identifier"
  },
  {
    id: 6,
<<<<<<< HEAD
    question: "একটি ব্যাংক অ্যাকাউন্টের Balance ফিল্ডে ২৫০০০.৫০ টাকা সংরক্ষণ করতে হবে। কোন Data Type সবচেয়ে উপযোগী?",
=======
    question: "একটি ব্যাংক অ্যাকাউন্টের Balance ফিল্ডে ২৫০০০.৫০ টাকা সংরক্ষণ করতে হবে। কোন Data Type সবচেয়ে উপযোগী?",
>>>>>>> 398eef3 (Store CQ questions with student answers in Google Sheet)
    options: ["Text", "Currency", "Yes/No", "AutoNumber"],
    answer: "Currency"
  },
  {
    id: 7,
<<<<<<< HEAD
    question: "একটি অনলাইন পরীক্ষার ডেটাবেসে Student_ID স্বয়ংক্রিয়ভাবে ১, ২, ৩, ৪ এভাবে তৈরি করতে হবে। কোন Data Type ব্যবহার করা উচিত?",
=======
    question: "একটি অনলাইন পরীক্ষার ডেটাবেসে Student_ID স্বয়ংক্রিয়ভাবে ১, ২, ৩, ৪ এভাবে তৈরি করতে হবে। কোন Data Type ব্যবহার করা উচিত?",
>>>>>>> 398eef3 (Store CQ questions with student answers in Google Sheet)
    options: ["Short Text", "Number", "AutoNumber", "Date/Time"],
    answer: "AutoNumber"
  },
  {
    id: 8,
<<<<<<< HEAD
    question: "একটি প্রতিষ্ঠানের কর্মচারীদের ছবিও ডেটাবেসে সংরক্ষণ করতে হবে। MS Access-এর প্রচলিত Data Type অনুযায়ী কোনটি ব্যবহার করা যায়?",
=======
    question: "একটি প্রতিষ্ঠানের কর্মচারীদের ছবিও ডেটাবেসে সংরক্ষণ করতে হবে। MS Access-এর প্রচলিত Data Type অনুযায়ী কোনটি ব্যবহার করা যায়?",
>>>>>>> 398eef3 (Store CQ questions with student answers in Google Sheet)
    options: ["Currency", "OLE Object", "Yes/No", "AutoNumber"],
    answer: "OLE Object"
  },
  {
    id: 9,
<<<<<<< HEAD
    question: "একটি ডেটাবেসে ১০,০০০ শিক্ষার্থীর তথ্য রয়েছে। নির্দিষ্ট Roll Number-এর শিক্ষার্থী দ্রুত খুঁজে বের করতে Index তৈরি করা হলো। এর প্রধান উদ্দেশ্য কী?",
    options: ["ডেটা মুছে ফেলা", "ডেটা অনুসন্ধান দ্রুত করা", "ডেটার আকার বাড়ানো", "টেবিলের নাম পরিবর্তন করা"],
=======
    question: "একটি ডেটাবেসে ১০,০০০ শিক্ষার্থীর তথ্য রয়েছে। নির্দিষ্ট Roll Number-এর শিক্ষার্থী দ্রুত খুঁজে বের করতে Index তৈরি করা হলো। এর প্রধান উদ্দেশ্য কী?",
    options: ["ডেটা মুছে ফেলা", "ডেটা অনুসন্ধান দ্রুত করা", "ডেটার আকার বাড়ানো", "টেবিলের নাম পরিবর্তন করা"],
>>>>>>> 398eef3 (Store CQ questions with student answers in Google Sheet)
    answer: "ডেটা অনুসন্ধান দ্রুত করা"
  },
  {
    id: 10,
    question: "একটি টেবিলের সব শিক্ষার্থীর নাম A থেকে Z ক্রমে সাজাতে হলে কোন পদ্ধতি ব্যবহার করতে হবে?",
    options: ["Descending Sorting", "Ascending Sorting", "Filtering", "Encryption"],
    answer: "Ascending Sorting"
  },
  {
    id: 11,
<<<<<<< HEAD
    question: "একটি কলেজের ডেটাবেসে ৫০০ জন শিক্ষার্থীর তথ্য রয়েছে। শুধু বিজ্ঞান বিভাগের শিক্ষার্থীদের তথ্য দেখাতে হবে। কোন পদ্ধতি সবচেয়ে উপযোগী?",
=======
    question: "একটি কলেজের ডেটাবেসে ৫০০ জন শিক্ষার্থীর তথ্য রয়েছে। শুধু বিজ্ঞান বিভাগের শিক্ষার্থীদের তথ্য দেখাতে হবে। কোন পদ্ধতি সবচেয়ে উপযোগী?",
>>>>>>> 398eef3 (Store CQ questions with student answers in Google Sheet)
    options: ["Sorting", "Filtering", "Indexing", "Encryption"],
    answer: "Filtering"
  },
  {
    id: 12,
<<<<<<< HEAD
    question: "একটি বিদ্যালয়ে একজন শিক্ষক একাধিক শিক্ষার্থীকে পড়ান। কিন্তু প্রতিটি শিক্ষার্থীর জন্য একজন নির্দিষ্ট শ্রেণিশিক্ষক রয়েছে। শিক্ষক ও শিক্ষার্থীর মধ্যে সম্পর্ক কোনটি?",
=======
    question: "একটি বিদ্যালয়ে একজন শিক্ষক একাধিক শিক্ষার্থীকে পড়ান। কিন্তু প্রতিটি শিক্ষার্থীর জন্য একজন নির্দিষ্ট শ্রেণিশিক্ষক রয়েছে। শিক্ষক ও শিক্ষার্থীর মধ্যে সম্পর্ক কোনটি?",
>>>>>>> 398eef3 (Store CQ questions with student answers in Google Sheet)
    options: ["One-to-One", "One-to-Many", "Many-to-Many", "No Relationship"],
    answer: "One-to-Many"
  },
  {
    id: 13,
<<<<<<< HEAD
    question: "একটি বিশ্ববিদ্যালয়ে একজন শিক্ষার্থী একাধিক কোর্স করতে পারে এবং একটি কোর্সে একাধিক শিক্ষার্থী ভর্তি হতে পারে। এটি কোন ধরনের Relationship?",
=======
    question: "একটি বিশ্ববিদ্যালয়ে একজন শিক্ষার্থী একাধিক কোর্স করতে পারে এবং একটি কোর্সে একাধিক শিক্ষার্থী ভর্তি হতে পারে। এটি কোন ধরনের Relationship?",
>>>>>>> 398eef3 (Store CQ questions with student answers in Google Sheet)
    options: ["One-to-One", "One-to-Many", "Many-to-Many", "Many-to-One"],
    answer: "Many-to-Many"
  },
  {
    id: 14,
    question: "একটি Student টেবিলের Primary Key হিসেবে Roll ব্যবহৃত হচ্ছে। অন্য একটি Result টেবিলে একই Roll সংরক্ষিত আছে। Result টেবিলের Roll ফিল্ডটি কী হিসেবে কাজ করতে পারে?",
    options: ["Foreign Key", "AutoNumber", "Composite Record", "Null Key"],
    answer: "Foreign Key"
  },
  {
    id: 15,
<<<<<<< HEAD
    question: "একটি ডেটাবেসে একই শিক্ষার্থীর নাম, ঠিকানা ও ফোন নম্বর বিভিন্ন টেবিলে বারবার সংরক্ষণ করা হচ্ছে। এতে কোন সমস্যা সৃষ্টি হয়?",
=======
    question: "একটি ডেটাবেসে একই শিক্ষার্থীর নাম, ঠিকানা ও ফোন নম্বর বিভিন্ন টেবিলে বারবার সংরক্ষণ করা হচ্ছে। এতে কোন সমস্যা সৃষ্টি হয়?",
>>>>>>> 398eef3 (Store CQ questions with student answers in Google Sheet)
    options: ["Data Encryption", "Data Redundancy", "Data Sorting", "Data Filtering"],
    answer: "Data Redundancy"
  },
  {
    id: 16,
<<<<<<< HEAD
    question: "একটি ডেটাবেসে নতুন টেবিল তৈরি করতে SQL-এর কোন কমান্ড ব্যবহৃত হয়?",
=======
    question: "একটি ডেটাবেসে নতুন টেবিল তৈরি করতে SQL-এর কোন কমান্ড ব্যবহৃত হয়?",
>>>>>>> 398eef3 (Store CQ questions with student answers in Google Sheet)
    options: ["INSERT", "UPDATE", "CREATE", "SELECT"],
    answer: "CREATE"
  },
  {
    id: 17,
    question: "একটি প্রতিষ্ঠানের Employee টেবিল থেকে সব রেকর্ড দেখতে কোন SQL Query সঠিক?",
    options: ["SELECT * FROM Employee;", "SHOW ALL Employee;", "DISPLAY Employee;", "GET Employee ALL;"],
    answer: "SELECT * FROM Employee;"
  },
  {
    id: 18,
    question: "Student টেবিলের Department ফিল্ডে 'Science' থাকা রেকর্ডগুলো বের করতে কোন SQL Query সঠিক?",
    options: [
      "SELECT * FROM Student WHERE Department = 'Science';",
      "SELECT Department FROM Student;",
      "DELETE FROM Student WHERE Department = 'Science';",
      "UPDATE Student SET Department = 'Science';"
    ],
    answer: "SELECT * FROM Student WHERE Department = 'Science';"
  },
  {
    id: 19,
    question: "একটি Student টেবিলে নতুন শিক্ষার্থীর তথ্য যোগ করতে কোন SQL Command ব্যবহার করতে হবে?",
    options: ["SELECT", "INSERT INTO", "UPDATE", "ALTER"],
    answer: "INSERT INTO"
  },
  {
    id: 20,
    question: "একটি Employee টেবিলের Salary ফিল্ডের সব কর্মচারীর বেতন ৫০০০ টাকা বৃদ্ধি করতে কোন SQL Command ব্যবহার করা হবে?",
    options: ["INSERT", "DELETE", "UPDATE", "DROP"],
    answer: "UPDATE"
  },
  {
    id: 21,
<<<<<<< HEAD
    question: "নিচের কোন SQL Command একটি টেবিলের কাঠামো পরিবর্তন করতে ব্যবহৃত হয়?",
=======
    question: "নিচের কোন SQL Command একটি টেবিলের কাঠামো পরিবর্তন করতে ব্যবহৃত হয়?",
>>>>>>> 398eef3 (Store CQ questions with student answers in Google Sheet)
    options: ["SELECT", "ALTER TABLE", "INSERT INTO", "DELETE FROM"],
    answer: "ALTER TABLE"
  },
  {
    id: 22,
    question: "একটি ডেটাবেস থেকে Employee নামের সম্পূর্ণ টেবিলটি মুছে ফেলতে কোন Command ব্যবহার করতে হবে?",
    options: ["DELETE FROM Employee;", "DROP TABLE Employee;", "UPDATE Employee;", "REMOVE Employee;"],
    answer: "DROP TABLE Employee;"
  },
  {
    id: 23,
<<<<<<< HEAD
    question: "একটি টেবিলের নির্দিষ্ট শর্ত পূরণকারী রেকর্ডগুলো মুছে ফেলতে কোন SQL Command ব্যবহার করা হয়?",
=======
    question: "একটি টেবিলের নির্দিষ্ট শর্ত পূরণকারী রেকর্ডগুলো মুছে ফেলতে কোন SQL Command ব্যবহার করা হয়?",
>>>>>>> 398eef3 (Store CQ questions with student answers in Google Sheet)
    options: ["DROP", "DELETE", "ALTER", "CREATE"],
    answer: "DELETE"
  },
  {
    id: 24,
<<<<<<< HEAD
    question: "নিচের কোন SQL Statement-এ ভুল রয়েছে? উদ্দেশ্য হলো Student টেবিল থেকে Name ও Roll দেখানো।",
=======
    question: "নিচের কোন SQL Statement-এ ভুল রয়েছে? উদ্দেশ্য হলো Student টেবিল থেকে Name ও Roll দেখানো।",
>>>>>>> 398eef3 (Store CQ questions with student answers in Google Sheet)
    options: [
      "SELECT Name, Roll FROM Student;",
      "SELECT * FROM Student;",
      "SELECT Name Roll FROM Student;",
      "SELECT Roll, Name FROM Student;"
    ],
    answer: "SELECT Name Roll FROM Student;"
  },
  {
    id: 25,
    question: "একটি SQL Query-তে WHERE Clause ব্যবহার করার প্রধান কারণ কী?",
<<<<<<< HEAD
    options: ["নতুন টেবিল তৈরি করা", "নির্দিষ্ট শর্ত অনুযায়ী রেকর্ড নির্বাচন করা", "টেবিলের নাম পরিবর্তন করা", "সব রেকর্ড মুছে ফেলা"],
    answer: "নির্দিষ্ট শর্ত অনুযায়ী রেকর্ড নির্বাচন করা"
  },
  {
    id: 26,
    question: "একটি Student টেবিলের Marks ফিল্ড থেকে সর্বোচ্চ নম্বর বের করতে কোন Aggregate Function ব্যবহার করা হয়?",
=======
    options: ["নতুন টেবিল তৈরি করা", "নির্দিষ্ট শর্ত অনুযায়ী রেকর্ড নির্বাচন করা", "টেবিলের নাম পরিবর্তন করা", "সব রেকর্ড মুছে ফেলা"],
    answer: "নির্দিষ্ট শর্ত অনুযায়ী রেকর্ড নির্বাচন করা"
  },
  {
    id: 26,
    question: "একটি Student টেবিলের Marks ফিল্ড থেকে সর্বোচ্চ নম্বর বের করতে কোন Aggregate Function ব্যবহার করা হয়?",
>>>>>>> 398eef3 (Store CQ questions with student answers in Google Sheet)
    options: ["MIN()", "COUNT()", "MAX()", "SUM()"],
    answer: "MAX()"
  },
  {
    id: 27,
<<<<<<< HEAD
    question: "একটি Employee টেবিলে মোট কতজন কর্মচারী আছে তা গণনা করতে কোন SQL Function ব্যবহার করা হয়?",
=======
    question: "একটি Employee টেবিলে মোট কতজন কর্মচারী আছে তা গণনা করতে কোন SQL Function ব্যবহার করা হয়?",
>>>>>>> 398eef3 (Store CQ questions with student answers in Google Sheet)
    options: ["SUM()", "COUNT()", "AVG()", "MAX()"],
    answer: "COUNT()"
  },
  {
    id: 28,
<<<<<<< HEAD
    question: "একটি ডেটাবেসে কোনো শিক্ষার্থীর Phone ফিল্ডে এখনো কোনো তথ্য দেওয়া হয়নি। এই অবস্থাকে SQL-এ কী দিয়ে প্রকাশ করা হয়?",
=======
    question: "একটি ডেটাবেসে কোনো শিক্ষার্থীর Phone ফিল্ডে এখনো কোনো তথ্য দেওয়া হয়নি। এই অবস্থাকে SQL-এ কী দিয়ে প্রকাশ করা হয়?",
>>>>>>> 398eef3 (Store CQ questions with student answers in Google Sheet)
    options: ["0", "NULL", "FALSE", "SPACE"],
    answer: "NULL"
  },
  {
    id: 29,
    question: "একটি ডেটাবেসের টেবিলের কাঠামো, ফিল্ডের নাম এবং Data Type নির্ধারণের কাজ কোন Language Category-এর অন্তর্ভুক্ত?",
    options: ["DML", "DDL", "DCL", "TCL"],
    answer: "DDL"
  },
  {
    id: 30,
<<<<<<< HEAD
    question: "একটি ব্যাংকের ডেটাবেসে একজন ব্যবহারকারী অনুমতি ছাড়া অন্যের অ্যাকাউন্টের তথ্য দেখতে পারছে। কোন ব্যবস্থা ডেটাবেসের তথ্যের গোপনীয়তা রক্ষায় সবচেয়ে সহায়ক?",
=======
    question: "একটি ব্যাংকের ডেটাবেসে একজন ব্যবহারকারী অনুমতি ছাড়া অন্যের অ্যাকাউন্টের তথ্য দেখতে পারছে। কোন ব্যবস্থা ডেটাবেসের তথ্যের গোপনীয়তা রক্ষায় সবচেয়ে সহায়ক?",
>>>>>>> 398eef3 (Store CQ questions with student answers in Google Sheet)
    options: ["Sorting", "Filtering", "Access Control ও Encryption", "Indexing"],
    answer: "Access Control ও Encryption"
  }
];

export const cqQuestions = [
  {
    id: "cq1",
    title: "প্রশ্ন ১ (টেবিল বিশ্লেষণ ও তৈরি)",
    instruction: "একটি কলেজের ডেটাবেসে Student নামে একটি টেবিল তৈরি করতে হবে। টেবিলে Roll (পূর্ণসংখ্যা), Name (লেখা), Department (লেখা), GPA (দশমিক সংখ্যা) এবং Phone (লেখা) ফিল্ড থাকবে। Roll হবে Primary Key। CREATE TABLE ব্যবহার করে সম্পূর্ণ SQL Query লেখো।"
  },
  {
    id: "cq2",
    title: "প্রশ্ন ২ (ডেটা সংযোজন ও অনুসন্ধান)",
    instruction: "Student টেবিলে Roll: 205, Name: 'Rahim', Department: 'Science', GPA: 4.85 এবং Phone: '01712345678' তথ্য সংযোজন করো। এরপর Science বিভাগের শিক্ষার্থীদের Name ও GPA প্রদর্শনের SQL Query লেখো।"
  },
  {
    id: "cq3",
    title: "প্রশ্ন ৩ (শর্ত ও Aggregate Function)",
<<<<<<< HEAD
    instruction: "একটি Student টেবিলে Roll, Name, Department ও Marks ফিল্ড রয়েছে। (ক) যেসব শিক্ষার্থীর Marks ৮০-এর বেশি তাদের সব তথ্য দেখাও। (খ) সর্বোচ্চ Marks নির্ণয় করো। (গ) মোট শিক্ষার্থীর সংখ্যা নির্ণয় করো। (ঘ) Marks-এর নিম্নক্রম অনুসারে শিক্ষার্থীদের সাজাও। প্রতিটির SQL Query লেখো।"
=======
    instruction: "একটি Student টেবিলে Roll, Name, Department ও Marks ফিল্ড রয়েছে। (ক) যেসব শিক্ষার্থীর Marks ৮০-এর বেশি তাদের সব তথ্য দেখাও। (খ) সর্বোচ্চ Marks নির্ণয় করো। (গ) মোট শিক্ষার্থীর সংখ্যা নির্ণয় করো। (ঘ) Marks-এর নিম্নক্রম অনুসারে শিক্ষার্থীদের সাজাও। প্রতিটির SQL Query লেখো।"
>>>>>>> 398eef3 (Store CQ questions with student answers in Google Sheet)
  },
  {
    id: "cq4",
    title: "প্রশ্ন ৪ (টেবিলের সম্পর্ক ও হালনাগাদ)",
<<<<<<< HEAD
    instruction: "একটি প্রতিষ্ঠানের Student এবং Result নামে দুটি টেবিল রয়েছে। Student টেবিলের Roll হলো Primary Key এবং Result টেবিলের Roll হলো Foreign Key। (ক) Result টেবিলে নতুন ফিল্ড যোগ করার SQL Query লেখো। (খ) Roll 105-এর শিক্ষার্থীর Marks 90 করার Query লেখো। (গ) Roll 105-এর ফলাফল প্রদর্শনের Query লেখো। (ঘ) Primary Key ও Foreign Key-এর মধ্যে পার্থক্য ব্যাখ্যা করো।"
=======
    instruction: "একটি প্রতিষ্ঠানের Student এবং Result নামে দুটি টেবিল রয়েছে। Student টেবিলের Roll হলো Primary Key এবং Result টেবিলের Roll হলো Foreign Key। (ক) Result টেবিলে নতুন ফিল্ড যোগ করার SQL Query লেখো। (খ) Roll 105-এর শিক্ষার্থীর Marks 90 করার Query লেখো। (গ) Roll 105-এর ফলাফল প্রদর্শনের Query লেখো। (ঘ) Primary Key ও Foreign Key-এর মধ্যে পার্থক্য ব্যাখ্যা করো।"
>>>>>>> 398eef3 (Store CQ questions with student answers in Google Sheet)
  }
];
