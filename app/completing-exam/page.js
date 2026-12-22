"use client";
import { useState, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import { completingQuestions } from "../../data/completingQuestions";

const GOOGLE_SHEET_URL =
  "https://script.google.com/macros/s/AKfycbzf7m5Al32LI17J8RcSTRH2owkj9tsWfaiFuOWC99YfLe7XIPF3AWQuj2TqPXlbTgmP2Q/exec";

const STORAGE_KEY = "hsc27_completing_progress_v1";

export default function CompletingExamPage() {
  const [step, setStep] = useState("login"); // login | exam | result
  const [studentName, setStudentName] = useState("");
  const [studentPhone, setStudentPhone] = useState("");
  const [answers, setAnswers] = useState({});
  const [bookmarks, setBookmarks] = useState({});
  const [attemptCount, setAttemptCount] = useState(0);
  const [lastSavedAt, setLastSavedAt] = useState("");
  const [timeLeft, setTimeLeft] = useState(45 * 60);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("idle");
  const [onlyWrongInResult, setOnlyWrongInResult] = useState(true);

  // Progress লোড করা
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved.studentName) setStudentName(saved.studentName);
      if (saved.studentPhone) setStudentPhone(saved.studentPhone);
      if (saved.answers) setAnswers(saved.answers);
      if (saved.bookmarks) setBookmarks(saved.bookmarks);
      if (typeof saved.attemptCount === "number") setAttemptCount(saved.attemptCount);
      if (saved.lastSavedAt) setLastSavedAt(saved.lastSavedAt);
    } catch (e) {
      console.error("Progress load error:", e);
    }
  }, []);

  // Progress সেভ করা
  const persistProgress = useCallback(
    (nextAnswers, nextBookmarks, nextAttempt = attemptCount) => {
      const now = new Date().toLocaleTimeString("bn-BD");
      setLastSavedAt(now);
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            studentName,
            studentPhone,
            answers: nextAnswers,
            bookmarks: nextBookmarks,
            attemptCount: nextAttempt,
            lastSavedAt: now,
          })
        );
      } catch (e) {
        console.error("Progress save error:", e);
      }
    },
    [attemptCount, studentName, studentPhone]
  );

  const wrongQuestions = useMemo(
    () => completingQuestions.filter((q) => answers[q.id] !== q.answer),
    [answers]
  );

  const correctCount = completingQuestions.length - wrongQuestions.length;

  const sendToSheet = useCallback(async () => {
    const wrongDetails = wrongQuestions
      .map(
        (q) =>
          `Q${q.id}(${q.rule}): got="${answers[q.id] || "BLANK"}" | ans="${q.answer}"`
      )
      .join(" | ");

    const payload = {
      examType: "HSC_27_COMPLETING_SENTENCE_60",
      name: studentName.trim(),
      phone: studentPhone.trim(),
      score: `${correctCount} / ${completingQuestions.length}`,
      wrongCount: wrongQuestions.length,
      wrongList: wrongDetails || "NONE",
      cq1: wrongDetails || "NONE",
      cq2: "",
      cq3: "",
      cq4: "",
      cq5: "",
      mcqSummary: completingQuestions
        .map((q) => `${q.id}:${answers[q.id] === q.answer ? "OK" : "ERR"}`)
        .join(" | "),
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
    } catch (e) {
      console.error("Sheet submit failed:", e);
      setSubmitStatus("failed");
    }
  }, [answers, correctCount, studentName, studentPhone, wrongQuestions]);

  const handleFinish = useCallback(async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    const nextAttempt = attemptCount + 1;
    setAttemptCount(nextAttempt);
    persistProgress(answers, bookmarks, nextAttempt);
    await sendToSheet();
    setIsSubmitting(false);
    setStep("result");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [answers, attemptCount, bookmarks, isSubmitting, persistProgress, sendToSheet]);

  useEffect(() => {
    if (step !== "exam" || isSubmitting || timeLeft <= 0) return;
    const t = setInterval(() => setTimeLeft((p) => (p > 0 ? p - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [step, isSubmitting, timeLeft]);

  useEffect(() => {
    if (step !== "exam" || timeLeft !== 0 || isSubmitting) return;
    const t = setTimeout(() => handleFinish(), 0);
    return () => clearTimeout(t);
  }, [step, timeLeft, isSubmitting, handleFinish]);

  const formatTime = (s) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const downloadWrongCsv = () => {
    const headers = [
      "Q_No",
      "Source",
      "Prompt",
      "Student_Answer",
      "Correct_Answer",
      "Rule",
      "Explanation",
    ];
    const rows = wrongQuestions.map((q) =>
      [
        q.id,
        q.source,
        q.prompt,
        answers[q.id] || "BLANK",
        q.answer,
        q.rule,
        q.explanation,
      ]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(",")
    );
    const content = [
      `"Student","${studentName}"`,
      `"Phone","${studentPhone}"`,
      `"Score","${correctCount}/${completingQuestions.length}"`,
      `"Wrong Count","${wrongQuestions.length}"`,
      "",
      headers.join(","),
      ...rows,
    ].join("\n");

    const blob = new Blob(["\uFEFF" + content], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${studentName || "student"}-completing-mistakes.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadMistakesTxt = () => {
    const lines = [
      "HSC 27 - COMPLETING SENTENCE MISTAKES & EXPLANATION SHEET",
      `Student: ${studentName} | Phone: ${studentPhone}`,
      `Score: ${correctCount}/${completingQuestions.length} | Mistakes: ${wrongQuestions.length}`,
      "============================================================",
      "",
    ];
    wrongQuestions.forEach((q) => {
      lines.push(`${q.id}. [${q.source}] ${q.prompt}`);
      lines.push(`   Your Answer   : ${answers[q.id] || "Not Answered"}`);
      lines.push(`   Correct Answer: ${q.answer}`);
      lines.push(`   Rule          : ${q.rule}`);
      lines.push(`   Why Wrong/Fix : ${q.explanation}`);
      lines.push("");
    });
    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${studentName || "student"}-completing-mistakes.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearProgress = () => {
    localStorage.removeItem(STORAGE_KEY);
    setAnswers({});
    setBookmarks({});
    setAttemptCount(0);
    setLastSavedAt("");
  };

  if (step === "login") {
    const savedAnswered = Object.keys(answers).length;
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 font-sans">
        <div className="w-full max-w-md space-y-4">
          <div className="bg-white p-1.5 rounded-2xl shadow-sm border border-slate-200 flex gap-2">
            <Link
              href="/exam"
              className="flex-1 text-center py-2.5 px-3 rounded-xl text-slate-700 hover:bg-slate-100 font-bold text-xs sm:text-sm"
            >
              Verb Exam
            </Link>
            <div className="flex-1 text-center py-2.5 px-3 rounded-xl bg-indigo-600 text-white font-bold text-xs sm:text-sm">
              Completing (60)
            </div>
            <Link
              href="/materials"
              className="flex-1 text-center py-2.5 px-3 rounded-xl text-slate-700 hover:bg-slate-100 font-bold text-xs sm:text-sm"
            >
              Materials
            </Link>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200 space-y-4">
            <div className="text-center">
              <span className="inline-block bg-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full mb-2">
                HSC 27 • Completing Sentences
              </span>
              <h1 className="text-2xl font-bold text-slate-900">
                Completing Sentence Test
              </h1>
              <p className="text-slate-500 text-sm mt-1">
                বোর্ড ও টপ কলেজের ৬০টি প্রশ্ন • Progress Auto-Save
              </p>
            </div>

            {savedAnswered > 0 && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs text-emerald-800 flex items-center justify-between gap-2">
                <span>
                  আগের প্রোগ্রেস সেভ আছে: <strong>{savedAnswered}/60</strong> (Attempt: {attemptCount})
                </span>
                <button
                  type="button"
                  onClick={clearProgress}
                  className="underline font-bold cursor-pointer"
                >
                  Reset
                </button>
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!studentName.trim() || !studentPhone.trim()) return;
                persistProgress(answers, bookmarks, attemptCount);
                setSubmitStatus("idle");
                setStep("exam");
              }}
              className="space-y-3.5"
            >
              <input
                type="text"
                required
                placeholder="তোমার পুরো নাম"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-slate-800"
              />
              <input
                type="tel"
                required
                placeholder="মোবাইল নম্বর (০১XXXXXXXXX)"
                value={studentPhone}
                onChange={(e) => setStudentPhone(e.target.value)}
                className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-slate-800"
              />
              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl cursor-pointer transition"
              >
                {savedAnswered > 0 ? "প্রোগ্রেসসহ চালিয়ে যাও" : "পরীক্ষা শুরু করো"}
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
                {studentName} • {answeredCount}/{completingQuestions.length}
              </h2>
              <p className="text-xs text-slate-500">
                {lastSavedAt ? `Auto-saved: ${lastSavedAt}` : "Progress saving..."}
              </p>
            </div>
            <div className="px-3 py-1.5 rounded-lg font-mono font-bold text-sm bg-indigo-50 text-indigo-700">
              {formatTime(timeLeft)}
            </div>
          </div>
        </header>

        <main className="max-w-3xl mx-auto p-4 space-y-4">
          {completingQuestions.map((q) => {
            const isBookmarked = !!bookmarks[q.id];
            return (
              <div
                key={q.id}
                className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="font-semibold text-slate-900 text-sm sm:text-base">
                    {q.id}. {q.prompt}
                  </p>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                      {q.source}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const next = { ...bookmarks, [q.id]: !isBookmarked };
                        setBookmarks(next);
                        persistProgress(answers, next);
                      }}
                      className={`text-xs px-2.5 py-0.5 rounded-full border cursor-pointer ${
                        isBookmarked
                          ? "bg-amber-100 border-amber-300 text-amber-800 font-bold"
                          : "bg-white border-slate-200 text-slate-500"
                      }`}
                    >
                      {isBookmarked ? "★ Marked" : "☆ Mark"}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt) => {
                    const active = answers[q.id] === opt;
                    return (
                      <label
                        key={opt}
                        className={`flex items-center gap-2 p-3 rounded-xl border cursor-pointer text-sm ${
                          active
                            ? "border-indigo-600 bg-indigo-50 text-indigo-900 font-semibold"
                            : "border-slate-200 hover:bg-slate-50 text-slate-700"
                        }`}
                      >
                        <input
                          type="radio"
                          name={`comp-${q.id}`}
                          checked={active}
                          onChange={() => {
                            const next = { ...answers, [q.id]: opt };
                            setAnswers(next);
                            persistProgress(next, bookmarks);
                          }}
                        />
                        <span>{opt}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            );
          })}

          <button
            type="button"
            onClick={handleFinish}
            disabled={isSubmitting}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-xl text-lg cursor-pointer"
          >
            {isSubmitting ? "Sheet-এ পাঠানো হচ্ছে..." : "পরীক্ষা শেষ করো ও ভুলগুলোর সলভ দেখো"}
          </button>
        </main>
      </div>
    );
  }

  const listToShow = onlyWrongInResult ? wrongQuestions : completingQuestions;

  return (
    <div className="min-h-screen bg-slate-100 p-4 sm:p-6 font-sans">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900">
                Completing Sentence — Result & Mistake Sheet
              </h1>
              <p className="text-sm text-slate-600 mt-1">
                <strong>{studentName}</strong> ({studentPhone}) • Sheet Status:{" "}
                <span className="font-bold text-indigo-700">{submitStatus}</span>
              </p>
            </div>
            <div className="bg-indigo-50 border border-indigo-200 rounded-2xl px-5 py-3 text-center">
              <p className="text-xs text-indigo-700 font-semibold">Score</p>
              <p className="text-3xl font-extrabold text-indigo-900">
                {correctCount} / {completingQuestions.length}
              </p>
            </div>
          </div>

          <div className="print:hidden flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm px-4 py-2.5 rounded-xl cursor-pointer"
            >
              🖨️ PDF / Print সলভ শিট
            </button>
            <button
              type="button"
              onClick={downloadWrongCsv}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-4 py-2.5 rounded-xl cursor-pointer"
            >
              📊 Mistakes CSV (স্যারের রেকর্ডের জন্য)
            </button>
            <button
              type="button"
              onClick={downloadMistakesTxt}
              className="bg-slate-800 hover:bg-slate-900 text-white font-bold text-sm px-4 py-2.5 rounded-xl cursor-pointer"
            >
              📄 Mistakes TXT
            </button>
            <button
              type="button"
              onClick={sendToSheet}
              className="bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm px-4 py-2.5 rounded-xl cursor-pointer"
            >
              ☁️ Sheet-এ আবার পাঠাও
            </button>
            <button
              type="button"
              onClick={() => setStep("exam")}
              className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm px-4 py-2.5 rounded-xl cursor-pointer"
            >
              ← প্রশ্নে ফিরে যাও
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
            <h2 className="font-bold text-slate-900 text-lg">
              {onlyWrongInResult
                ? `ভুল করা প্রশ্ন ও ব্যাখ্যা (${wrongQuestions.length}টি)`
                : `সব প্রশ্ন ও ব্যাখ্যা (${completingQuestions.length}টি)`}
            </h2>
            <button
              type="button"
              onClick={() => setOnlyWrongInResult((p) => !p)}
              className="print:hidden text-xs font-bold px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 cursor-pointer"
            >
              {onlyWrongInResult ? "সব ৬০টি প্রশ্ন দেখাও" : "শুধু ভুলগুলো দেখাও"}
            </button>
          </div>

          {listToShow.length === 0 ? (
            <p className="text-emerald-700 font-semibold text-sm">
              অসাধারণ! কোনো ভুল করোনি।
            </p>
          ) : (
            listToShow.map((q) => {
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
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-bold text-slate-900">
                      {q.id}. {q.prompt}
                    </p>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600">
                      {q.source}
                    </span>
                  </div>
                  <p>
                    তোমার উত্তর:{" "}
                    <strong className={isCorrect ? "text-green-700" : "text-red-700"}>
                      {userAns || "উত্তর দাওনি"}
                    </strong>{" "}
                    | সঠিক উত্তর:{" "}
                    <strong className="text-green-700">{q.answer}</strong>
                  </p>
                  <p className="text-xs font-semibold text-indigo-800">
                    নিয়ম: {q.rule}
                  </p>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    কেন ভুল / কী হবে: {q.explanation}
                  </p>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
