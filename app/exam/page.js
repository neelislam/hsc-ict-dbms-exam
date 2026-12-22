"use client";
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { verbExamQuestions } from "../../data/verbExamQuestions";
import ResultSheet from "./ResultSheet";

const GOOGLE_SHEET_URL =
  "https://script.google.com/macros/s/AKfycbzf7m5Al32LI17J8RcSTRH2owkj9tsWfaiFuOWC99YfLe7XIPF3AWQuj2TqPXlbTgmP2Q/exec";

export default function VerbExamPage() {
  const [step, setStep] = useState("login"); // login | exam | result
  const [studentName, setStudentName] = useState("");
  const [studentPhone, setStudentPhone] = useState("");
  const [timeLeft, setTimeLeft] = useState(40 * 60);
  const [answers, setAnswers] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("idle"); // idle | sent | failed

  const calculateScore = useCallback(() => {
    return verbExamQuestions.reduce(
      (sum, q) => sum + (answers[q.id] === q.answer ? 1 : 0),
      0
    );
  }, [answers]);

  const sendToSheet = useCallback(async () => {
    const score = calculateScore();
    const summary = verbExamQuestions
      .map((q, i) => `${i + 1}:${answers[q.id] || "-"}`)
      .join(" | ");

    const payload = {
      examType: "HSC_27_VERB_PRACTICE_50",
      name: studentName.trim(),
      phone: studentPhone.trim(),
      score: `${score} / ${verbExamQuestions.length}`,
      cq1: "",
      cq2: "",
      cq3: "",
      cq4: "",
      cq5: "",
      mcqSummary: summary,
      submittedAt: new Date().toISOString(),
    };

    try {
      await fetch(GOOGLE_SHEET_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
      });
      setSubmitStatus("sent");
    } catch (error) {
      console.error("Verb exam submit failed:", error);
      setSubmitStatus("failed");
    }
  }, [answers, calculateScore, studentName, studentPhone]);

  const handleFinishExam = useCallback(async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    await sendToSheet();
    setIsSubmitting(false);
    setStep("result");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [isSubmitting, sendToSheet]);

  useEffect(() => {
    if (step !== "exam" || isSubmitting || timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [step, isSubmitting, timeLeft]);

  useEffect(() => {
    if (step !== "exam" || timeLeft !== 0 || isSubmitting) return;
    const timer = setTimeout(() => handleFinishExam(), 0);
    return () => clearTimeout(timer);
  }, [step, timeLeft, isSubmitting, handleFinishExam]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const handleStartExam = (e) => {
    e.preventDefault();
    if (!studentName.trim() || !studentPhone.trim()) {
      alert("দয়া করে তোমার নাম এবং মোবাইল নম্বর দাও!");
      return;
    }
    setAnswers({});
    setTimeLeft(40 * 60);
    setSubmitStatus("idle");
    setStep("exam");
  };

  if (step === "login") {
    return (
      <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center p-4 font-sans">
        <div className="w-full max-w-md space-y-4">
          <div className="bg-white p-1.5 rounded-2xl shadow-sm border border-slate-200 flex gap-2">
            <div className="flex-1 text-center py-2.5 px-4 rounded-xl bg-blue-600 text-white font-bold text-sm">
              📝 Verb Exam
            </div>
            <Link
              href="/materials"
              className="flex-1 text-center py-2.5 px-4 rounded-xl text-slate-700 hover:bg-slate-100 font-bold text-sm transition"
            >
              📚 স্টাডি ম্যাটেরিয়ালস
            </Link>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
            <div className="text-center mb-6">
              <span className="inline-block bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full mb-2">
                এইচএসসি ব্যাচ ২৭ • English 2nd
              </span>
              <h1 className="text-2xl font-bold text-slate-800">
                Right Form of Verbs Test
              </h1>
              <p className="text-slate-500 text-sm mt-1">
                বোর্ড ও টপ কলেজ টেস্টের ৫০টি প্রশ্ন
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

              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-800 space-y-1">
                <p className="font-semibold">নিয়মাবলী:</p>
                <p>• মোট প্রশ্ন: ৫০টি | সময়: ৪০ মিনিট</p>
                <p>• শেষে বাংলা ব্যাখ্যাসহ সলভ ও PDF/CSV/TXT ডাউনলোড পাবে</p>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition cursor-pointer"
              >
                পরীক্ষা শুরু করো
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  if (step === "exam") {
    const answeredCount = Object.keys(answers).length;
    return (
      <div className="min-h-screen bg-slate-100 pb-16 font-sans">
        <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm px-4 py-3">
          <div className="max-w-3xl mx-auto flex items-center justify-between gap-3">
            <div>
              <h2 className="font-bold text-slate-800 text-sm sm:text-base">
                {studentName} ({answeredCount}/{verbExamQuestions.length})
              </h2>
              <p className="text-xs text-slate-500">{studentPhone}</p>
            </div>
            <div
              className={`px-3 py-1.5 rounded-lg font-mono font-bold text-sm ${
                timeLeft < 300
                  ? "bg-red-100 text-red-600 animate-pulse"
                  : "bg-blue-50 text-blue-700"
              }`}
            >
              সময়: {formatTime(timeLeft)}
            </div>
          </div>
        </header>

        <main className="max-w-3xl mx-auto p-4 space-y-5">
          {verbExamQuestions.map((q, idx) => (
            <div
              key={q.id}
              className="bg-white rounded-2xl shadow-sm p-5 border border-slate-200 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold text-slate-900 text-sm sm:text-base">
                  {idx + 1}. {q.sentence}
                </p>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                  {q.source}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {q.options.map((opt) => {
                  const selected = answers[q.id] === opt;
                  return (
                    <label
                      key={opt}
                      className={`flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer text-sm transition ${
                        selected
                          ? "border-blue-600 bg-blue-50 text-blue-900 font-semibold"
                          : "border-slate-200 hover:bg-slate-50 text-slate-700"
                      }`}
                    >
                      <input
                        type="radio"
                        name={`verb-q-${q.id}`}
                        checked={selected}
                        onChange={() =>
                          setAnswers((prev) => ({ ...prev, [q.id]: opt }))
                        }
                        className="w-4 h-4 text-blue-600"
                      />
                      <span>{opt}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={handleFinishExam}
            disabled={isSubmitting}
            className={`w-full text-white font-bold py-4 rounded-xl text-lg transition ${
              isSubmitting
                ? "bg-slate-400 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700 cursor-pointer"
            }`}
          >
            {isSubmitting ? "ফলাফল জমা হচ্ছে..." : "পরীক্ষা শেষ করো ও সলভ দেখো"}
          </button>
        </main>
      </div>
    );
  }

  return (
    <ResultSheet
      studentName={studentName}
      studentPhone={studentPhone}
      questions={verbExamQuestions}
      answers={answers}
      submitStatus={submitStatus}
      onRetrySubmit={sendToSheet}
      onRestart={() => {
        setAnswers({});
        setTimeLeft(40 * 60);
        setStep("login");
      }}
    />
  );
}
