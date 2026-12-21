"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { subjects } from "../../../../data/study";
import { transformation } from "../../../../data/transformation";

export default function Topic() {
  const { subject, topic } = useParams();
  const t = subjects[subject]?.topics?.[topic];
  if (!t) return <p className="p-6">টপিকটি পাওয়া যায়নি।</p>;

  const detailed = t.id === "transformation";
  const sections = detailed
    ? [{ heading: "নিয়ম, হ্যাক ও উদাহরণ", rules: transformation.rules.map(([title, example]) => ({ title, example })) }]
    : t.sections || [];
  const practice = (detailed ? transformation.practice : t.practice || []).map((p) =>
    Array.isArray(p) ? p : [p.question || p.q, p.answer || p.a]
  );

  return (
    <main className="min-h-screen bg-slate-100 p-4 print:bg-white print:p-0">
      <article className="max-w-2xl mx-auto space-y-4 text-slate-800">
        <div className="flex justify-between items-center print:hidden">
          <Link href={`/study/${subject}`} className="text-blue-700 text-sm">← সব টপিক</Link>
          {sections.length > 0 && (
            <button onClick={() => window.print()} className="bg-blue-600 text-white text-sm font-bold px-4 py-2 rounded-lg">PDF ডাউনলোড</button>
          )}
        </div>
        <h1 className="text-2xl font-bold">{t.title}</h1>
        {t.intro && <p className="leading-relaxed">{detailed ? transformation.intro : t.intro}</p>}
        {sections.length === 0 && <p className="bg-white rounded-xl p-5">ম্যাটেরিয়ালস শিগগিরই আসছে।</p>}
        {sections.map((s, i) => (
          <div key={i} className="space-y-3">
            <h2 className="text-lg font-bold">{s.heading}</h2>
            {s.rules?.map((r, j) => (
              <section key={j} className="bg-white rounded-xl p-4 border border-slate-200 break-inside-avoid">
                <h3 className="font-bold">{r.title}</h3>
                {r.detail && <p className="mt-1">{r.detail}</p>}
                <p className="mt-2 text-blue-800 whitespace-pre-line">{r.example}</p>
              </section>
            ))}
          </div>
        ))}
        {practice.length > 0 && (
          <section className="space-y-2">
            <h2 className="text-lg font-bold">নিজে চেষ্টা করো</h2>
            {practice.map(([q, a], i) => (
              <details key={i} className="bg-white rounded-xl p-3 border border-slate-200 break-inside-avoid">
                <summary className="cursor-pointer">{q}</summary>
                <p className="mt-2 font-semibold text-green-700">{a}</p>
              </details>
            ))}
            <p className="hidden print:block text-sm">উত্তর: {practice.map(([, a], i) => `${i + 1}. ${a}`).join("; ")}</p>
          </section>
        )}
      </article>
    </main>
  );
}
