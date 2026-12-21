"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { subjects } from "../../../data/study";

export default function Subject() {
  const { subject } = useParams();
  const s = subjects[subject];
  if (!s) return <p className="p-6">বিষয়টি পাওয়া যায়নি।</p>;
  return (
    <main className="min-h-screen bg-slate-100 p-4">
      <div className="max-w-2xl mx-auto space-y-3">
        <Link href="/study" className="text-blue-700 text-sm">← সব বিষয়</Link>
        <h1 className="text-2xl font-bold text-slate-800">{s.name}</h1>
        {Object.entries(s.topics).map(([key, t]) => (
          <Link key={key} href={`/study/${subject}/${key}`} className="block bg-white rounded-xl p-4 border border-slate-200 hover:border-blue-500 font-semibold text-slate-800">
            {t.title}
          </Link>
        ))}
      </div>
    </main>
  );
}
