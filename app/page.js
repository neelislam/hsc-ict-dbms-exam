"use client";
import { useState, useEffect, useCallback } from "react";
import { mcqQuestions, cqQuestions } from "../data/questions";

const GOOGLE_SHEET_URL =
  "https://script.google.com/macros/s/AKfycbxik8m5kxkeiRsuR_i-EPJpzOQj9wM9UW6rITXfVP0oexvLiZkBHYTNFqk4t_vhnUtGIA/exec";

export default function ExamPage() {
  // স্টেটসমূহ
  const [step, setStep] = useState("login"); // login | exam | result
  const [studentName, setStudentName] = useState("");
  const [studentPhone, setStudentPhone] = useState("");
  const [timeLeft, setTimeLeft] = useState(50 * 60); // ৫০ মিনিট = ৩০০০ সেকেন্ড
  const [mcqAnswers, setMcqAnswers] = useState({});
  const [cqAnswers, setCqAnswers] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("idle"); // idle | sent | failed

  // স্কোর হিসাব করা
  const calculateScore = useCallback(() => {
    let score = 0;
    mcqQuestions.forEach((q) => {
      if (mcqAnswers[q.id] === q.answer) {
        score += 1;
      }
    });
    return score;
  }, [mcqAnswers]);

  // পরীক্ষা শেষ করা এবং Google Sheet-এ পাঠানো
  const handleFinishExam = useCallback(async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);

    const finalScore = calculateScore();

    // কোন প্রশ্নে কী উত্তর দিয়েছে তার সংক্ষিপ্ত সারসংক্ষেপ
    const mcqSummary = mcqQuestions
      .map((q, i) => `${i + 1}:${mcqAnswers[q.id] || "-"}`)
      .join(" | ");

    // প্রতিটি CQ-এর প্রশ্নসহ স্টুডেন্টের উত্তর তৈরি
    const buildCqEntry = (cqId) => {
      const cq = cqQuestions.find((item) => item.id === cqId);
      const ans = (cqAnswers[cqId] || "").trim() || "উত্তর দেয়নি";
      if (!cq) return ans;
      return `${cq.title}: ${cq.instruction}\n\nউত্তর:\n${ans}`;
    };

    const cq1Full = buildCqEntry("cq1");
    const cq2Full = buildCqEntry("cq2");
    const cq3Full = buildCqEntry("cq3");
    const cq4Full = buildCqEntry("cq4");
    const cq5Full = buildCqEntry("cq5");

    const payload = {
      name: studentName.trim(),
      phone: studentPhone.trim(),
      score: `${finalScore} / ${mcqQuestions.length}`,
      cq1: cqAnswers["cq1"] || "",
      cq2: cqAnswers["cq2"] || "",
      cq3: cqAnswers["cq3"] || "",
      cq4: cqAnswers["cq4"] || "",
      cq5: cqAnswers["cq5"] || "",
      cq1Full,
      cq2Full,
      cq3Full,
      cq4Full,
      cq5Full,
      mcqSummary,
    };

    try {
      await fetch(GOOGLE_SHEET_URL, {
        method: "POST",
        mode: "no-cors", // CORS এরর এড়ানোর জন্য
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(payload),
      });
      setSubmitStatus("sent");
    } catch (error) {
      console.error("Result submit failed:", error);
      setSubmitStatus("failed");
    } finally {
      setIsSubmitting(false);
      setStep("result");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [calculateScore, cqAnswers, isSubmitting, mcqAnswers, studentName, studentPhone]);

  // টাইমার কাউন্টডাউন
  useEffect(() => {
    if (step !== "exam" || isSubmitting || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [step, isSubmitting, timeLeft]);

  // সময় শেষ হলে অটো সাবমিট
  useEffect(() => {
    if (step !== "exam" || timeLeft !== 0 || isSubmitting) return;

    const timer = setTimeout(() => {
      handleFinishExam();
    }, 0);

    return () => clearTimeout(timer);
  }, [step, timeLeft, isSubmitting, handleFinishExam]);

  // সময়কে মিনিট:সেকেন্ড ফরম্যাটে রূপান্তর
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  // পরীক্ষা শুরু
  const handleStartExam = (e) => {
    e?.preventDefault?.();
    if (!studentName.trim() || !studentPhone.trim()) {
      alert("দয়া করে তোমার নাম এবং ফোন নম্বর সঠিকভাবে দাও!");
      return;
    }
    setSubmitStatus("idle");
    setStep("exam");
  };

  // MCQ উত্তর সিলেক্ট
  const handleMcqSelect = (qId, option) => {
    setMcqAnswers((prev) => ({ ...prev, [qId]: option }));
  };

  // CQ উত্তর লেখা
  const handleCqChange = (cqId, value) => {
    setCqAnswers((prev) => ({ ...prev, [cqId]: value }));
  };

  // ১. লগইন স্ক্রিন
  if (step === "login") {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 font-sans">
        <div className="bg-white w-full max-w-md rounded-2xl shadow-lg p-6">
          <div className="text-center mb-6">
            <span className="inline-block bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full mb-2">
              এইচএসসি ব্যাচ ২৭
            </span>
            <h1 className="text-2xl font-bold text-slate-800">
              তথ্য ও যোগাযোগ প্রযুক্তি পরীক্ষা
            </h1>
            <p className="text-slate-500 text-sm mt-1">
              অধ্যায় ৬: ডেটাবেস ম্যানেজমেন্ট সিস্টেম
            </p>
          </div>

          <form onSubmit={handleStartExam} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                তোমার পুরো নাম
              </label>
              <input
                type="text"
                required
                placeholder="যেমন: রাহাত আহমেদ"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none text-slate-800"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                মোবাইল নম্বর
              </label>
              <input
                type="tel"
                required
                placeholder="০১XXXXXXXXX"
                value={studentPhone}
                onChange={(e) => setStudentPhone(e.target.value)}
                className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none text-slate-800"
              />
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-sm text-amber-800">
              <p className="font-semibold mb-1">পরীক্ষার নিয়মাবলী:</p>
              <ul className="list-disc list-inside space-y-1 text-xs">
                <li>মোট সময়: ৫০ মিনিট (সময় শেষ হলে অটো সাবমিট হবে)</li>
                <li>৫০টি বহুনির্বাচনি এবং ৫টি কোয়েরি প্রশ্ন থাকবে</li>
                <li>পরীক্ষা শেষ না হওয়া পর্যন্ত কোনো উত্তর দেখা যাবে না</li>
              </ul>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition duration-200 cursor-pointer"
            >
              পরীক্ষা শুরু করো
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ২. মূল পরীক্ষার স্ক্রিন
  if (step === "exam") {
    return (
      <div className="min-h-screen bg-slate-100 pb-16 font-sans">
        {/* স্টিকি হেডার ও টাইমার */}
        <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm px-4 py-3">
          <div className="max-w-2xl mx-auto flex justify-between items-center">
            <div>
              <h2 className="font-bold text-slate-800 text-sm sm:text-base">
                {studentName}
              </h2>
              <p className="text-xs text-slate-500">{studentPhone}</p>
            </div>
            <div
              className={`px-3 py-1.5 rounded-lg font-mono font-bold text-sm sm:text-base ${
                timeLeft < 300
                  ? "bg-red-100 text-red-600 animate-pulse"
                  : "bg-blue-50 text-blue-700"
              }`}
            >
              সময় বাকি: {formatTime(timeLeft)}
            </div>
          </div>
        </header>

        <main className="max-w-2xl mx-auto p-4 space-y-6">
          {/* বহুনির্বাচনি অংশ */}
          <section className="bg-white rounded-2xl shadow-sm p-5">
            <h2 className="text-lg font-bold text-slate-800 border-b pb-2 mb-4">
              ক বিভাগ: বহুনির্বাচনি প্রশ্ন (৫০টি)
            </h2>

            <div className="space-y-6">
              {mcqQuestions.map((q, index) => (
                <div key={q.id} className="space-y-2.5">
                  <p className="font-medium text-slate-800 text-sm sm:text-base">
                    {index + 1}। {q.question}
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    {q.options.map((opt) => (
                      <label
                        key={opt}
                        className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition text-sm ${
                          mcqAnswers[q.id] === opt
                            ? "border-blue-500 bg-blue-50 text-blue-800 font-medium"
                            : "border-slate-200 hover:bg-slate-50 text-slate-700"
                        }`}
                      >
                        <input
                          type="radio"
                          name={`q-${q.id}`}
                          value={opt}
                          checked={mcqAnswers[q.id] === opt}
                          onChange={() => handleMcqSelect(q.id, opt)}
                          className="w-4 h-4 text-blue-600"
                        />
                        {opt}
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* সৃজনশীল / কোয়েরি অংশ */}
          <section className="bg-white rounded-2xl shadow-sm p-5 space-y-5">
            <div>
              <h2 className="text-lg font-bold text-slate-800 border-b pb-2 mb-3">
                খ বিভাগ: ডেটাবেস কোয়েরি (সৃজনশীল)
              </h2>
              <p className="text-sm text-slate-600 mb-3">
                নিচের <strong>&lsquo;শিক্ষার্থী&rsquo;</strong> টেবিলটি ভালো করে লক্ষ্য করো এবং প্রশ্নগুলোর কোয়েরি লেখো:
              </p>

              {/* নমুনা টেবিল */}
              <div className="overflow-x-auto rounded-lg border border-slate-200 mb-4">
                <table className="w-full text-sm text-left text-slate-700">
                  <thead className="bg-slate-100 text-slate-800 font-semibold">
                    <tr>
                      <th className="px-4 py-2 border-b">রোল</th>
                      <th className="px-4 py-2 border-b">নাম</th>
                      <th className="px-4 py-2 border-b">বিভাগ</th>
                      <th className="px-4 py-2 border-b">বেতন</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="px-4 py-2">১০১</td>
                      <td className="px-4 py-2">সাকিব</td>
                      <td className="px-4 py-2">বিজ্ঞান</td>
                      <td className="px-4 py-2">২৫০০</td>
                    </tr>
                    <tr className="border-b">
                      <td className="px-4 py-2">১০২</td>
                      <td className="px-4 py-2">নাফিসা</td>
                      <td className="px-4 py-2">ব্যবসায়</td>
                      <td className="px-4 py-2">২০০০</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2">১০৩</td>
                      <td className="px-4 py-2">রাফি</td>
                      <td className="px-4 py-2">বিজ্ঞান</td>
                      <td className="px-4 py-2">২২০০</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="space-y-4">
              {cqQuestions.map((cq) => (
                <div key={cq.id} className="space-y-2">
                  <label className="block font-semibold text-slate-800 text-sm">
                    {cq.title}: {cq.instruction}
                  </label>
                  <textarea
                    rows={3}
                    placeholder="এখানে তোমার কোয়েরি লেখো..."
                    value={cqAnswers[cq.id] || ""}
                    onChange={(e) => handleCqChange(cq.id, e.target.value)}
                    className="w-full p-3 border border-slate-300 rounded-xl font-mono text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none text-slate-800"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* শেষ বাটন */}
          <button
            onClick={handleFinishExam}
            disabled={isSubmitting}
            className={`w-full text-white font-bold py-4 rounded-xl shadow-md text-lg transition ${
              isSubmitting
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700 cursor-pointer"
            }`}
          >
            {isSubmitting ? "ফলাফল জমা হচ্ছে..." : "পরীক্ষা শেষ করো"}
          </button>
        </main>
      </div>
    );
  }

  // ৩. ফলাফল স্ক্রিন
  const score = calculateScore();
  return (
    <div className="min-h-screen bg-slate-100 p-4 font-sans">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
          <h1 className="text-2xl font-bold text-slate-800 mb-1">
            পরীক্ষা সম্পন্ন হয়েছে!
          </h1>
          <p className="text-slate-600 mb-4">
            শিক্ষার্থী: <strong>{studentName}</strong> ({studentPhone})
          </p>

          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 inline-block min-w-[200px]">
            <p className="text-sm text-blue-700 font-medium">
              বহুনির্বাচনি প্রাপ্ত নম্বর
            </p>
            <p className="text-4xl font-extrabold text-blue-800 mt-1">
              {score} / {mcqQuestions.length}
            </p>
          </div>
          <p className="text-xs text-slate-500 mt-3">
            {submitStatus === "failed"
              ? "নেটওয়ার্ক সমস্যার কারণে শিট পাঠানো যায়নি; দয়া করে স্যারকে স্ক্রিনশট দাও।"
              : "তোমার ফলাফল ও কোয়েরিগুলো সফলভাবে স্যারের কাছে জমা হয়েছে।"}
          </p>
        </div>

        {/* ভুল-সঠিক উত্তরমালা */}
        <div className="bg-white rounded-2xl shadow-sm p-5 space-y-4">
          <h2 className="font-bold text-slate-800 border-b pb-2">
            বহুনির্বাচনি উত্তরমালা
          </h2>
          {mcqQuestions.map((q, idx) => {
            const userAns = mcqAnswers[q.id];
            const isCorrect = userAns === q.answer;
            return (
              <div
                key={q.id}
                className={`p-3 rounded-xl border text-sm ${
                  isCorrect
                    ? "bg-green-50 border-green-200"
                    : "bg-red-50 border-red-200"
                }`}
              >
                <p className="font-medium text-slate-800">
                  {idx + 1}। {q.question}
                </p>
                <p className="mt-1">
                  তোমার উত্তর:{" "}
                  <strong className={isCorrect ? "text-green-700" : "text-red-700"}>
                    {userAns || "উত্তর দাওনি"}
                  </strong>
                </p>
                {!isCorrect && (
                  <p className="text-green-700">
                    সঠিক উত্তর: <strong>{q.answer}</strong>
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
