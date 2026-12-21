"use client";

export default function ResultSheet({
  studentName,
  studentPhone,
  questions,
  answers,
  submitStatus,
  onRestart,
}) {
  const total = questions.length;
  const correctCount = questions.reduce(
    (acc, q) => acc + (answers[q.id] === q.answer ? 1 : 0),
    0
  );
  const wrongCount = total - correctCount;
  const percentage = Math.round((correctCount / total) * 100);
  const timestamp = new Date().toLocaleString("bn-BD");

  const downloadCsv = () => {
    const headers = [
      "No",
      "Source",
      "Sentence",
      "Your Answer",
      "Correct Answer",
      "Status",
      "Rule",
      "Explanation",
    ];
    const rows = questions.map((q, idx) => {
      const userAns = answers[q.id] || "Not Answered";
      const status = userAns === q.answer ? "Correct" : "Wrong";
      const cells = [
        idx + 1,
        q.source,
        q.sentence,
        userAns,
        q.answer,
        status,
        q.rule,
        q.explanation,
      ].map((v) => `"${String(v).replace(/"/g, '""')}"`);
      return cells.join(",");
    });

    const summary = [
      `"Student Name","${studentName.replace(/"/g, '""')}"`,
      `"Phone","${studentPhone.replace(/"/g, '""')}"`,
      `"Score","${correctCount}/${total} (${percentage}%)"`,
      `"Date","${timestamp}"`,
      "",
      headers.join(","),
      ...rows,
    ].join("\n");

    const blob = new Blob(["\uFEFF" + summary], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${studentName || "student"}-verb-result-sheet.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadSolveTxt = () => {
    const lines = [
      "HSC 27 - RIGHT FORM OF VERBS (50 Qs) RESULT & SOLVE SHEET",
      `Student: ${studentName} | Phone: ${studentPhone}`,
      `Score: ${correctCount} / ${total} (${percentage}%) | Correct: ${correctCount} | Wrong: ${wrongCount}`,
      `Time: ${timestamp}`,
      "============================================================",
      "",
    ];

    questions.forEach((q, idx) => {
      const userAns = answers[q.id] || "Not Answered";
      const isCorrect = userAns === q.answer;
      lines.push(`${idx + 1}. [${q.source}] ${q.sentence}`);
      lines.push(`   Your Answer   : ${userAns} (${isCorrect ? "CORRECT" : "WRONG"})`);
      lines.push(`   Correct Answer: ${q.answer}`);
      lines.push(`   Rule          : ${q.rule}`);
      lines.push(`   Explanation   : ${q.explanation}`);
      lines.push("");
    });

    const blob = new Blob([lines.join("\n")], {
      type: "text/plain;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${studentName || "student"}-verb-solve-sheet.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-100 p-4 sm:p-6 font-sans">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="inline-block bg-emerald-100 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full mb-2">
                HSC 27 • Verb Practice Result Sheet
              </span>
              <h1 className="text-2xl font-extrabold text-slate-900">
                পরীক্ষা সম্পন্ন হয়েছে!
              </h1>
              <p className="text-slate-600 text-sm mt-1">
                শিক্ষার্থী: <strong>{studentName}</strong> ({studentPhone})
              </p>
              <p className="text-xs text-slate-400 mt-0.5">{timestamp}</p>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-2xl px-5 py-3 text-center">
              <p className="text-xs text-blue-700 font-semibold">প্রাপ্ত নম্বর</p>
              <p className="text-3xl font-extrabold text-blue-800">
                {correctCount} / {total}
              </p>
              <p className="text-xs text-blue-600 font-bold">{percentage}%</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 mt-5 text-center">
            <div className="bg-green-50 border border-green-200 rounded-xl p-3">
              <p className="text-xs text-green-700 font-medium">সঠিক</p>
              <p className="text-xl font-bold text-green-800">{correctCount}</p>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-xl p-3">
              <p className="text-xs text-red-700 font-medium">ভুল / ফাঁকা</p>
              <p className="text-xl font-bold text-red-800">{wrongCount}</p>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
              <p className="text-xs text-slate-600 font-medium">মোট প্রশ্ন</p>
              <p className="text-xl font-bold text-slate-800">{total}</p>
            </div>
          </div>

          <p className="text-xs text-slate-500 mt-4">
            {submitStatus === "failed"
              ? "নেটওয়ার্ক সমস্যার কারণে Google Sheet-এ পাঠানো যায়নি; নিচ থেকে CSV/PDF ডাউনলোড করে স্যারকে পাঠাও।"
              : "তোমার ফলাফল Google Sheet-এ জমা হয়েছে। নিচ থেকে রেজাল্ট ও সলভ শিট ডাউনলোড করতে পারবে।"}
          </p>
          {submitStatus === "failed" && onRetrySubmit && (
  <button
    type="button"
    onClick={onRetrySubmit}
    className="bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm px-4 py-2.5 rounded-xl cursor-pointer transition"
  >
    ☁️ Sheet-এ আবার পাঠাও
  </button>
)}


          <div className="print:hidden flex flex-wrap gap-2.5 mt-5">
            <button
              type="button"
              onClick={() => window.print()}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm px-4 py-2.5 rounded-xl cursor-pointer transition"
            >
              🖨️ PDF / Print রেজাল্ট ও সলভ
            </button>
            <button
              type="button"
              onClick={downloadCsv}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-4 py-2.5 rounded-xl cursor-pointer transition"
            >
              📊 CSV রেজাল্ট শিট
            </button>
            <button
              type="button"
              onClick={downloadSolveTxt}
              className="bg-slate-800 hover:bg-slate-900 text-white font-bold text-sm px-4 py-2.5 rounded-xl cursor-pointer transition"
            >
              📄 TXT সলভ শিট
            </button>
            <button
              type="button"
              onClick={onRestart}
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm px-4 py-2.5 rounded-xl cursor-pointer transition"
            >
              ↻ আবার পরীক্ষা দাও
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-5 sm:p-6 border border-slate-200 space-y-4">
          <h2 className="text-lg font-bold text-slate-800 border-b pb-2">
            সম্পূর্ণ উত্তরমালা ও বাংলা ব্যাখ্যা (৫০টি)
          </h2>

          {questions.map((q, idx) => {
            const userAns = answers[q.id];
            const isCorrect = userAns === q.answer;
            return (
              <div
                key={q.id}
                className={`p-4 rounded-xl border text-sm space-y-1.5 break-inside-avoid ${
                  isCorrect
                    ? "bg-green-50/70 border-green-200"
                    : "bg-red-50/70 border-red-200"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-bold text-slate-900">
                    {idx + 1}. {q.sentence}
                  </p>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600">
                    {q.source}
                  </span>
                </div>

                <p>
                  তোমার উত্তর:{" "}
                  <strong className={isCorrect ? "text-green-700" : "text-red-700"}>
                    {userAns || "উত্তর দাওনি"}
                  </strong>
                  {!isCorrect && (
                    <span className="ml-3 text-green-700">
                      সঠিক উত্তর: <strong>{q.answer}</strong>
                    </span>
                  )}
                </p>

                <p className="text-xs text-blue-800 font-semibold">
                  নিয়ম: {q.rule}
                </p>
                <p className="text-xs text-slate-700 leading-relaxed">
                  ব্যাখ্যা: {q.explanation}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
