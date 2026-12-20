export const mcqQuestions = [
  {
    id: 1,
    question: "একটি কলেজের ডেটাবেসে Student_ID, Name, Department এবং Phone সংরক্ষিত আছে। Student_ID-এর মান প্রতিটি শিক্ষার্থীর জন্য আলাদা এবং কখনো ফাঁকা (NULL) রাখা যায় না। Student_ID কোন ধরনের Key?",
    options: ["Foreign Key", "Primary Key", "Secondary Key", "Alternate Key"],
    answer: "Primary Key"
  },
  {
    id: 2,
    question: "একটি Student টেবিলে একই শিক্ষার্থীর নাম একাধিকবার থাকতে পারে। কিন্তু Roll Number এবং Registration Number দুটিই আলাদাভাবে প্রতিটি রেকর্ডকে অদ্বিতীয়ভাবে শনাক্ত করতে পারে। এদের একত্রে কী বলা হয়?",
    options: ["Composite Key", "Candidate Key", "Foreign Key", "Secondary Key"],
    answer: "Candidate Key"
  },
  {
    id: 3,
    question: "Candidate Key থেকে একটিকে Primary Key হিসেবে বেছে নেওয়ার পর অবশিষ্ট Candidate Key-গুলোকে কী বলা হয়?",
    options: ["Super Key", "Alternate Key", "Foreign Key", "Composite Key"],
    answer: "Alternate Key"
  },
  {
    id: 4,
    question: "কোনো টেবিলে একক কোনো ফিল্ড দিয়ে রেকর্ড শনাক্ত করা না গেলে একাধিক ফিল্ডকে একত্রিত করে যে Primary Key তৈরি করা হয়, তাকে কী বলে?",
    options: ["Foreign Key", "Composite Primary Key", "Candidate Key", "Null Key"],
    answer: "Composite Primary Key"
  },
  {
    id: 5,
    question: "একটি প্রতিষ্ঠানের Student এবং Department নামে দুটি টেবিল রয়েছে। Student টেবিলের Department_ID ফিল্ডটি Department টেবিলের Primary Key-কে নির্দেশ করে। এক্ষেত্রে কোন বৈশিষ্ট্যটি Foreign Key-এর জন্য সত্য?",
    options: [
      "মান অবশ্যই অদ্বিতীয় হতে হবে",
      "একই মান একাধিকবার ও NULL হতে পারে",
      "এটি সবসময় AutoNumber হতে হয়",
      "এর সাথে অন্য টেবিলের কোনো সম্পর্ক থাকে না"
    ],
    answer: "একই মান একাধিকবার ও NULL হতে পারে"
  },
  {
    id: 6,
    question: "একটি টেবিলে ৫০টি রেকর্ড এবং ৬টি ফিল্ড রয়েছে। টেবিলটিতে মোট কতটি সারি (Tuple), কলাম (Attribute) ও সেল (Cell) থাকবে?",
    options: [
      "৬টি সারি, ৫০টি কলাম, ৩০০টি সেল",
      "৫০টি সারি, ৬টি কলাম, ৩০০টি সেল",
      "৫৬টি সারি, ৬টি কলাম, ৩৩৬টি সেল",
      "৫০টি সারি, ৫০টি কলাম, ২৫০০টি সেল"
    ],
    answer: "৫০টি সারি, ৬টি কলাম, ৩০০টি সেল"
  },
  {
    id: 7,
    question: "রিলেশনাল ডেটাবেসের পরিভাষায় একটি টেবিলের কলাম সংখ্যাকে এবং সারি সংখ্যাকে যথাক্রমে কী বলা হয়?",
    options: ["Cardinality ও Degree", "Degree ও Cardinality", "Domain ও Tuple", "Schema ও Instance"],
    answer: "Degree ও Cardinality"
  },
  {
    id: 8,
    question: "একটি ব্যাংক অ্যাকাউন্টের Balance ফিল্ডে ২৫০০০.৫০ টাকা এবং লেনদেনের তারিখ সংরক্ষণ করতে হবে। কোন দুটি Data Type সবচেয়ে উপযোগী?",
    options: ["Text ও Memo", "Currency ও Date/Time", "AutoNumber ও Number", "Number ও Yes/No"],
    answer: "Currency ও Date/Time"
  },
  {
    id: 9,
    question: "MS Access-এ একজন শিক্ষার্থীর বিস্তারিত জীবনী বা ২৫৫ অক্ষরের বেশি লেখা সংরক্ষণের জন্য কোন Data Type ব্যবহৃত হয়?",
    options: ["Short Text", "Long Text (Memo)", "OLE Object", "Hyperlink"],
    answer: "Long Text (Memo)"
  },
  {
    id: 10,
    question: "একটি অনলাইন পরীক্ষার ডেটাবেসে Student_ID স্বয়ংক্রিয়ভাবে ১, ২, ৩, ৪ এভাবে তৈরি করতে হবে এবং এটি পরিবর্তন করা যাবে না। কোন Data Type ব্যবহার করা উচিত?",
    options: ["Short Text", "Number", "AutoNumber", "Lookup Wizard"],
    answer: "AutoNumber"
  },
  {
    id: 11,
    question: "একটি প্রতিষ্ঠানের কর্মচারীদের ছবি, স্বাক্ষর বা অডিও ফাইল ডেটাবেসে সংরক্ষণ করতে হলে কোন Data Type ব্যবহার করা হয়?",
    options: ["Currency", "OLE Object", "Attachment বা Hyperlink", "Yes/No"],
    answer: "OLE Object"
  },
  {
    id: 12,
    question: "একটি ডেটাবেসে ১০,০০০ শিক্ষার্থীর তথ্য রয়েছে। মূল টেবিলের সারির ক্রম পরিবর্তন না করেই দ্রুত অনুসন্ধান করার জন্য কোনটি তৈরি করা হয়?",
    options: ["Sorting", "Indexing", "Filtering", "Query"],
    answer: "Indexing"
  },
  {
    id: 13,
    question: "Sorting এবং Indexing-এর মধ্যে প্রধান পার্থক্য কী?",
    options: [
      "Sorting মূল টেবিলের ডেটার ক্রম পরিবর্তন করে, Indexing করে না",
      "Indexing মূল টেবিলের ডেটা মুছে ফেলে",
      "Sorting শুধুমাত্র সংখ্যার ওপর কাজ করে",
      "Indexing শুধুমাত্র Text ফিল্ডে ব্যবহার করা যায়"
    ],
    answer: "Sorting মূল টেবিলের ডেটার ক্রম পরিবর্তন করে, Indexing করে না"
  },
  {
    id: 14,
    question: "একটি টেবিলের সব শিক্ষার্থীর প্রাপ্ত নম্বর সবচেয়ে বড় থেকে সবচেয়ে ছোট ক্রমে সাজাতে হলে SQL-এ কী ব্যবহার করতে হবে?",
    options: ["ORDER BY Marks ASC", "ORDER BY Marks DESC", "GROUP BY Marks DESC", "SORT BY Marks DESC"],
    answer: "ORDER BY Marks DESC"
  },
  {
    id: 15,
    question: "একটি কলেজের ডেটাবেসে ৫০০ জন শিক্ষার্থীর তথ্য রয়েছে। শুধু বিজ্ঞান বিভাগের যেসব শিক্ষার্থীর GPA ৫.০০, তাদের দেখতে কোনটি সবচেয়ে উপযোগী?",
    options: ["Sorting", "Indexing", "Filtering / Conditional Query", "Encryption"],
    answer: "Filtering / Conditional Query"
  },
  {
    id: 16,
    question: "একটি বিদ্যালয়ে একজন প্রধান শিক্ষক একটি বিদ্যালয়েরই দায়িত্বে থাকেন এবং একটি বিদ্যালয়ের একজনই প্রধান শিক্ষক থাকেন। এটি কোন ধরনের Relationship?",
    options: ["One-to-One", "One-to-Many", "Many-to-One", "Many-to-Many"],
    answer: "One-to-One"
  },
  {
    id: 17,
    question: "একজন শিক্ষক একাধিক শ্রেণিতে পাঠদান করেন এবং একটি শ্রেণিতে একাধিক শিক্ষক পাঠদান করেন। এই সম্পর্কটি বাস্তবায়নের জন্য কী প্রয়োজন?",
    options: ["একটি Primary Key", "একটি Junction বা তৃতীয় টেবিল", "একটি Currency ফিল্ড", "একটি Index ফাইল"],
    answer: "একটি Junction বা তৃতীয় টেবিল"
  },
  {
    id: 18,
    question: "দুইটি টেবিলের মধ্যে One-to-Many রিলেশনশিপ তৈরি করতে হলে কোন শর্তটি অবশ্যই মানতে হবে?",
    options: [
      "উভয় টেবিলে একই নামের টেবিল থাকতে হবে",
      "দুটি টেবিলে একটি কমন ফিল্ড থাকতে হবে এবং প্যারেন্ট টেবিলে সেটি Primary Key হতে হবে",
      "উভয় টেবিলে সমান সংখ্যক রেকর্ড থাকতে হবে",
      "কমন ফিল্ডটি অবশ্যই Text টাইপ হতে হবে"
    ],
    answer: "দুটি টেবিলে একটি কমন ফিল্ড থাকতে হবে এবং প্যারেন্ট টেবিলে সেটি Primary Key হতে হবে"
  },
  {
    id: 19,
    question: "একটি ডেটাবেসে একই শিক্ষার্থীর নাম, ঠিকানা ও ফোন নম্বর বিভিন্ন টেবিলে বারবার সংরক্ষণ করা হচ্ছে। এতে কোন সমস্যাটি সরাসরি সৃষ্টি হয়?",
    options: ["Data Security", "Data Redundancy ও Inconsistency", "Data Sorting", "Referential Integrity"],
    answer: "Data Redundancy ও Inconsistency"
  },
  {
    id: 20,
    question: "একটি ডেটাবেসে প্যারেন্ট টেবিল থেকে কোনো রেকর্ড মুছে ফেললে চাইল্ড টেবিলে তার সম্পর্কিত রেকর্ড অকার্যকর না হয়—এই নিয়মটিকে কী বলে?",
    options: ["Data Encryption", "Referential Integrity", "Data Normalization", "Data Mining"],
    answer: "Referential Integrity"
  },
  {
    id: 21,
    question: "নিচের কোনটি DDL (Data Definition Language) কমান্ডের সঠিক সেট?",
    options: [
      "SELECT, INSERT, UPDATE, DELETE",
      "CREATE, ALTER, DROP, TRUNCATE",
      "GRANT, REVOKE",
      "COMMIT, ROLLBACK"
    ],
    answer: "CREATE, ALTER, DROP, TRUNCATE"
  },
  {
    id: 22,
    question: "নিচের কোনটি DML (Data Manipulation Language) কমান্ডের সঠিক সেট?",
    options: [
      "CREATE, ALTER, DROP",
      "INSERT, UPDATE, DELETE, SELECT",
      "GRANT, REVOKE, DROP",
      "ALTER, COMMIT, SAVEPOINT"
    ],
    answer: "INSERT, UPDATE, DELETE, SELECT"
  },
  {
    id: 23,
    question: "টেবিলের কাঠামো ঠিক রেখে শুধুমাত্র ভেতরের নির্দিষ্ট শর্তযুক্ত রেকর্ডগুলো মুছে ফেলতে কোন SQL Command ব্যবহৃত হয়?",
    options: ["DROP TABLE", "DELETE FROM ... WHERE", "ALTER TABLE", "REMOVE FROM"],
    answer: "DELETE FROM ... WHERE"
  },
  {
    id: 24,
    question: "DELETE এবং DROP কমান্ডের মধ্যে মূল পার্থক্য কী?",
    options: [
      "DELETE টেবিলের রেকর্ড মোছে, DROP সম্পূর্ণ টেবিল ও কাঠামো মুছে ফেলে",
      "DROP রেকর্ড মোছে, DELETE কাঠামো মোছে",
      "উভয়ই একই কাজ করে",
      "DELETE হলো DDL এবং DROP হলো DML"
    ],
    answer: "DELETE টেবিলের রেকর্ড মোছে, DROP সম্পূর্ণ টেবিল ও কাঠামো মুছে ফেলে"
  },
  {
    id: 25,
    question: "Student টেবিলে 'Email' নামে একটি নতুন কলাম যোগ করতে হলে কোন SQL Query সঠিক?",
    options: [
      "INSERT INTO Student ADD Email VARCHAR(50);",
      "ALTER TABLE Student ADD Email VARCHAR(50);",
      "UPDATE TABLE Student ADD Email VARCHAR(50);",
      "CREATE COLUMN Email ON Student;"
    ],
    answer: "ALTER TABLE Student ADD Email VARCHAR(50);"
  },
  {
    id: 26,
    question: "Employee টেবিলে যাদের বেতন ১৫,০০০ থেকে ৩০,০০০-এর মধ্যে (উভয় মানসহ), তাদের দেখাতে কোন Query সঠিক?",
    options: [
      "SELECT * FROM Employee WHERE Salary BETWEEN 15000 AND 30000;",
      "SELECT * FROM Employee WHERE Salary IN (15000, 30000);",
      "SELECT * FROM Employee WHERE Salary > 15000 OR Salary < 30000;",
      "SELECT * FROM Employee WHERE Salary LIKE 15000-30000;"
    ],
    answer: "SELECT * FROM Employee WHERE Salary BETWEEN 15000 AND 30000;"
  },
  {
    id: 27,
    question: "Student টেবিলে যেসব শিক্ষার্থীর নাম 'A' অক্ষর দিয়ে শুরু হয়েছে, তাদের খুঁজে বের করতে কোন SQL Query সঠিক?",
    options: [
      "SELECT * FROM Student WHERE Name = 'A*';",
      "SELECT * FROM Student WHERE Name LIKE 'A%';",
      "SELECT * FROM Student WHERE Name LIKE '%A';",
      "SELECT * FROM Student WHERE Name IN ('A');"
    ],
    answer: "SELECT * FROM Student WHERE Name LIKE 'A%';"
  },
  {
    id: 28,
    question: "SQL-এ কোনো টেবিল থেকে পুনরাবৃত্তিমুক্ত (Unique) বিভাগের নামগুলো দেখাতে কোন Keyword ব্যবহৃত হয়?",
    options: ["UNIQUE", "DISTINCT", "SINGLE", "DIFFERENT"],
    answer: "DISTINCT"
  },
  {
    id: 29,
    question: "Student টেবিলে যাদের Phone ফিল্ডে কোনো ডেটা এখনো দেওয়া হয়নি (ফাঁকা), তাদের বের করতে কোন শর্তটি সঠিক?",
    options: [
      "WHERE Phone = NULL",
      "WHERE Phone IS NULL",
      "WHERE Phone = 0",
      "WHERE Phone == EMPTY"
    ],
    answer: "WHERE Phone IS NULL"
  },
  {
    id: 30,
    question: "কোনো SQL Query-তে যদি UPDATE Employee SET Salary = 20000; লিখে WHERE ক্লজ বাদ দেওয়া হয়, তবে কী ঘটবে?",
    options: [
      "SQL Error দেখাবে",
      "কোনো রেকর্ডই পরিবর্তন হবে না",
      "টেবিলের সকল কর্মচারীর বেতন ২০,০০০ হয়ে যাবে",
      "শুধু প্রথম কর্মচারীর বেতন পরিবর্তন হবে"
    ],
    answer: "টেবিলের সকল কর্মচারীর বেতন ২০,০০০ হয়ে যাবে"
  },
  {
    id: 31,
    question: "নিচের কোনটি SQL-এর Aggregate Function নয়?",
    options: ["COUNT()", "AVG()", "UPPER()", "SUM()"],
    answer: "UPPER()"
  },
  {
    id: 32,
    question: "একটি Student টেবিলে বিভাগ অনুযায়ী (Science, Arts, Commerce) প্রতি বিভাগে কতজন শিক্ষার্থী আছে তা বের করতে কোন Clause অপরিহার্য?",
    options: ["ORDER BY", "GROUP BY", "DISTINCT", "JOIN"],
    answer: "GROUP BY"
  },
  {
    id: 33,
    question: "GROUP BY ব্যবহার করে তৈরি করা গ্রুপগুলোর ওপর শর্ত আরোপ করতে WHERE-এর পরিবর্তে কোন Clause ব্যবহার করা হয়?",
    options: ["HAVING", "WHERE", "FILTER", "CHECK"],
    answer: "HAVING"
  },
  {
    id: 34,
    question: "Student টেবিলে 'Science' এবং 'Commerce' বিভাগের শিক্ষার্থীদের দেখাতে নিচের কোন Query-টি সংক্ষিপ্ত ও সঠিক?",
    options: [
      "SELECT * FROM Student WHERE Dept IN ('Science', 'Commerce');",
      "SELECT * FROM Student WHERE Dept = 'Science' AND Dept = 'Commerce';",
      "SELECT * FROM Student WHERE Dept BETWEEN 'Science' AND 'Commerce';",
      "SELECT * FROM Student HAVING Dept = 'Science';"
    ],
    answer: "SELECT * FROM Student WHERE Dept IN ('Science', 'Commerce');"
  },
  {
    id: 35,
    question: "SELECT * FROM Student WHERE Dept = 'Science' AND Dept = 'Arts'; এই কোয়েরির ফলাফল কী হবে (যেখানে একজন শিক্ষার্থী এক বিভাগেই পড়ে)?",
    options: [
      "উভয় বিভাগের সবাই দেখাবে",
      "শুধু বিজ্ঞান বিভাগ দেখাবে",
      "কোনো রেকর্ডই দেখাবে না (Empty Set)",
      "সিনট্যাক্স এরর দেবে"
    ],
    answer: "কোনো রেকর্ডই দেখাবে না (Empty Set)"
  },
  {
    id: 36,
    question: "একটি টেবিলে Marks ফিল্ডে যথাক্রমে 80, NULL, 90, 70 রয়েছে। AVG(Marks) ফাংশনের মান কত হবে (SQL-এ NULL বাদ যায়)?",
    options: ["60", "80", "75", "NULL"],
    answer: "80"
  },
  {
    id: 37,
    question: "নিচের কোন SQL Query-তে ভুল রয়েছে?",
    options: [
      "SELECT Name, Roll FROM Student;",
      "SELECT Name Roll FROM Student;",
      "SELECT * FROM Student;",
      "SELECT COUNT(*) FROM Student;"
    ],
    answer: "SELECT Name Roll FROM Student;"
  },
  {
    id: 38,
    question: "SQL-এ DCL (Data Control Language)-এর অন্তর্ভুক্ত কমান্ড কোনগুলো?",
    options: ["CREATE ও DROP", "INSERT ও UPDATE", "GRANT ও REVOKE", "COMMIT ও ROLLBACK"],
    answer: "GRANT ও REVOKE"
  },
  {
    id: 39,
    question: "ব্যবহারকারীর জন্য সহজে ডেটা এন্ট্রি, সম্পাদনা এবং প্রদর্শনের ইন্টারফেস তৈরি করতে MS Access-এ কোন অবজেক্ট ব্যবহৃত হয়?",
    options: ["Query", "Form", "Report", "Macro"],
    answer: "Form"
  },
  {
    id: 40,
    question: "ডেটাবেসের সংরক্ষিত তথ্যগুলোকে আকর্ষণীয় ফরম্যাটে প্রিন্ট বা হার্ডকপি আকারে প্রকাশের জন্য কোনটি ব্যবহৃত হয়?",
    options: ["Form", "Table", "Report", "Module"],
    answer: "Report"
  },
  {
    id: 41,
    question: "ডেটাকে গোপন কোড বা অপাঠযোগ্য ফরম্যাটে রূপান্তর করে হ্যাকারদের হাত থেকে রক্ষা করার প্রক্রিয়াকে কী বলে?",
    options: ["Decryption", "Encryption", "Normalization", "Indexing"],
    answer: "Encryption"
  },
  {
    id: 42,
    question: "এনক্রিপ্টেড ডেটাকে পুনরায় মূল পাঠযোগ্য তথ্যে ফিরিয়ে আনার প্রক্রিয়া কী?",
    options: ["Encoding", "Encryption", "Decryption", "Hashing"],
    answer: "Decryption"
  },
  {
    id: 43,
    question: "ডেটাবেসের নিরাপত্তা ব্যবস্থায় Ciphertext কী?",
    options: [
      "মূল পাঠযোগ্য তথ্য",
      "এনক্রিপশনের মাধ্যমে পরিবর্তিত অপাঠযোগ্য তথ্য",
      "পাসওয়ার্ড তৈরির নিয়ম",
      "একটি টেবিলের ব্যাকআপ কপি"
    ],
    answer: "এনক্রিপশনের মাধ্যমে পরিবর্তিত অপাঠযোগ্য তথ্য"
  },
  {
    id: 44,
    question: "ডেটাবেস থেকে কোনো নির্দিষ্ট মান মুছে গেলে বা সার্ভার ক্র্যাশ করলে তথ্য পুনরুদ্ধারের সবচেয়ে নির্ভরযোগ্য উপায় কোনটি?",
    options: ["Sorting", "Regular Backup ও Recovery", "Filtering", "Query Optimization"],
    answer: "Regular Backup ও Recovery"
  },
  {
    id: 45,
    question: "বড় প্রতিষ্ঠানগুলোতে একাধিক শাখার ডেটা একই সাথে ব্যবস্থাপনার জন্য কোন ধরনের ডেটাবেস ব্যবহৃত হয়?",
    options: ["Flat File Database", "Distributed Database", "Single Table Database", "Text File"],
    answer: "Distributed Database"
  },
  {
    id: 46,
    question: "নিচের কোনটি ডেটাবেস ম্যানেজমেন্ট সিস্টেম (DBMS)-এর উদাহরণ নয়?",
    options: ["Oracle", "MySQL", "MS Excel", "PostgreSQL"],
    answer: "MS Excel"
  },
  {
    id: 47,
    question: "একটি টেবিলে GPA ফিল্ডে সর্বোচ্চ মান 5.00 এবং সর্বনিম্ন মান 0.00 নির্দিষ্ট করে দিতে MS Access-এ কোন প্রোপার্টি ব্যবহার করা হয়?",
    options: ["Input Mask", "Validation Rule", "Default Value", "Indexed"],
    answer: "Validation Rule"
  },
  {
    id: 48,
    question: "কোনো ফিল্ডে ডেটা এন্ট্রির সময় নির্দিষ্ট ফরম্যাট (যেমন ফোন নম্বর 01XXX-XXXXXX) বাধ্যতামূলক করতে কোন প্রোপার্টি ব্যবহৃত হয়?",
    options: ["Validation Text", "Input Mask", "Caption", "Format"],
    answer: "Input Mask"
  },
  {
    id: 49,
    question: "একটি প্রতিষ্ঠানের ডেটাবেসে অপ্রয়োজনীয় পুনরাবৃত্তি দূর করে টেবিলকে ক্ষুদ্র ও সুগঠিত টেবিলে বিভক্ত করার প্রক্রিয়াকে কী বলে?",
    options: ["Indexing", "Normalization", "Encryption", "Filtering"],
    answer: "Normalization"
  },
  {
    id: 50,
    question: "SELECT Name FROM Student WHERE Roll = 105; — এই কোয়েরিটি মূলত কোন ধরনের ল্যাঙ্গুয়েজ স্টেটমেন্ট?",
    options: ["DDL", "DML", "DCL", "TCL"],
    answer: "DML"
  }
];

export const cqQuestions = [
  {
    id: "cq1",
    title: "প্রশ্ন ১ (টেবিল ডিজাইন, Key ও কাঠামো তৈরি)",
    instruction: "একটি কলেজের ডেটাবেসে Student নামে একটি টেবিল তৈরি করো। কলামগুলো হলো: Roll (পূর্ণসংখ্যা, Primary Key), Name (সর্বোচ্চ ৫০ অক্ষরের লেখা, ফাঁকা রাখা যাবে না), Dept (লেখা, ডিফল্ট মান 'Science'), GPA (দশমিক সংখ্যা), এবং Phone (লেখা, অদ্বিতীয়)। (ক) উপরের শর্তাবলী মেনে CREATE TABLE Query লেখো। (খ) এই টেবিলে পরবর্তীতে 'Email' নামে একটি নতুন কলাম যোগ করার ALTER TABLE Query লেখো।"
  },
  {
    id: "cq2",
    title: "প্রশ্ন ২ (ডেটা সংযোজন, হালনাগাদ ও মুছে ফেলা)",
    instruction: "ধরো Student টেবিলে Roll, Name, Dept, GPA এবং Phone কলাম আছে। (ক) Roll: 205, Name: 'Rahim', Dept: 'Science', GPA: 4.85, Phone: '01712345678' তথ্যটি সংযোজনের INSERT Query লেখো। (খ) Roll 205-এর GPA পরিবর্তন করে 5.00 করার UPDATE Query লেখো। (গ) যাদের GPA 2.00-এর কম তাদের রেকর্ড মুছে ফেলার DELETE Query লেখো।"
  },
  {
    id: "cq3",
    title: "প্রশ্ন ৩ (জটিল শর্ত, LIKE, BETWEEN ও NULL)",
    instruction: "একটি Employee টেবিলে Emp_ID, Name, Dept, Salary এবং Phone ফিল্ড রয়েছে। নিচের প্রতিটির জন্য SQL Query লেখো: (ক) যেসব কর্মচারীর বেতন ২০,০০০ থেকে ৪০,০০০-এর মধ্যে এবং যারা 'IT' বা 'HR' বিভাগে কাজ করে। (খ) যাদের নাম 'M' অক্ষর দিয়ে শুরু হয়েছে। (গ) যাদের Phone নম্বর এখনো দেওয়া হয়নি (NULL)। (ঘ) সকল কর্মচারীর নাম ও বেতন বেতনের নিম্নক্রম (DESC) অনুসারে প্রদর্শন করো।"
  },
  {
    id: "cq4",
    title: "প্রশ্ন ৪ (Aggregate Function, GROUP BY ও HAVING)",
    instruction: "Student টেবিলে Roll, Name, Dept এবং Marks ফিল্ড রয়েছে। নিচের প্রতিটির জন্য SQL Query লেখো: (ক) টেবিলের সর্বোচ্চ (MAX), সর্বনিম্ন (MIN) এবং গড় (AVG) Marks নির্ণয় করো। (খ) প্রতিটি বিভাগে (Dept) মোট কতজন শিক্ষার্থী আছে তা বের করো। (গ) যেসব বিভাগে ১০ জনের বেশি শিক্ষার্থী রয়েছে শুধুমাত্র সেই বিভাগগুলো ও তাদের শিক্ষার্থীর সংখ্যা প্রদর্শন করো।"
  },
  {
    id: "cq5",
    title: "প্রশ্ন ৫ (একাধিক টেবিলের সম্পর্ক ও JOIN)",
    instruction: "একটি প্রতিষ্ঠানে Student (Roll [PK], Name, Dept) এবং Result (Result_ID [PK], Roll [FK], Marks, Grade) নামে দুটি টেবিল রয়েছে। (ক) Student এবং Result টেবিলের মধ্যে Roll ফিল্ডের মাধ্যমে সম্পর্ক স্থাপন করে প্রতিটি শিক্ষার্থীর Roll, Name এবং Marks দেখানোর SQL Query লেখো। (খ) যেসব শিক্ষার্থীর Marks ৮০ বা তার বেশি তাদের Name, Dept ও Grade দেখাও। (গ) Primary Key ও Foreign Key-এর ৩টি মূল পার্থক্য লেখো।"
  }
];
