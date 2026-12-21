import Link from "next/link";
import { mcqQuestions } from "../../data/questions";

export default function ResultSheet({ name, phone, answers, submitStatus }) {
  const total = mcqQuestions.length;
  const correct = mcqQuestions.filter((q) => answers[q.id] === q.answer).length;
  const skipped = mcqQuestions.filter((q) => !answers[q.id]).length;
  const marks = [
    ["মোট প্রশ্ন", total],
    ["সঠিক", correct],
    ["ভুল", total - correct - skipped],
    ["উত্তর দাওনি", skipped],
    ["প্রাপ্ত নম্বর", `${correct} / ${total}`],
    ["শতকরা", `${Math.round((correct / total) * 100)}%`],
  ];

  return (
    <div className="min-h-screen bg-slate-100 p-4 text-slate-800 print:bg-white print:p-0">
      <div className="max-w-2xl mx-auto space-y-4">
        <div className="flex justify-between items-center print:hidden">
          <Link href="/" className="text-blue-700 text-sm">← হোম</Link>
          <button onClick={() => window.print()} className="bg-blue-600 text-white font-bold px-4 py-2 rounded-lg">
            PDF ডাউনলোড
          </button>
        </div>

        <section className="bg-white rounded-xl p-5 border border-slate-200">
          <h1 className="text-xl font-bold text-center">মার্কশিট: আইসিটি অধ্যায় ৬</h1>
          <p className="text-center text-sm mb-3">{name} ({phone})</p>
          <table className="w-full text-sm">
            <tbody>
              {marks.map(([label, value]) => (
                <tr key={label} className="border-t">
                  <td className="py-1">{label}</td>
                  <td className="py-1 text-right font-bold">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-xs text-slate-500 mt-3 print:hidden">
            {submitStatus === "failed"
              ? "রেজাল্ট পাঠানো যায়নি; স্যারকে স্ক্রিনশট দাও।"
              : "রেজাল্ট স্যারের কাছে পাঠানো হয়েছে।"}
          </p>
        </section>

        {mcqQuestions.map((q, i) => (
          <section key={q.id} className="bg-white rounded-xl p-4 border border-slate-200 text-sm break-inside-avoid">
            <p className="font-semibold">{i + 1}। {q.question}</p>
            <ul className="mt-2 space-y-1">
              {q.options.map((opt) => (
                <li key={opt} className={opt === q.answer ? "text-green-700 font-bold" : opt === answers[q.id] ? "text-red-700" : ""}>
                  {opt === q.answer ? "✓" : opt === answers[q.id] ? "✗" : "○"} {opt}
                </li>
              ))}
            </ul>
            <p className="mt-2">তোমার উত্তর: {answers[q.id] || "দাওনি"}</p>
            {q.explanation && <p className="mt-1 text-blue-800">ব্যাখ্যা: {q.explanation}</p>}
          </section>
        ))}
      </div>
    </div>
  );
}
