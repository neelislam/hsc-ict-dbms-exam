import Link from "next/link";
import { subjects } from "../../data/study";

export default function Study() {
  return (
    <main className="min-h-screen bg-slate-100 p-4">
      <div className="max-w-2xl mx-auto space-y-4">
        <Link href="/" className="text-blue-700 text-sm">← হোম</Link>
        <h1 className="text-2xl font-bold text-slate-800">বিষয় বেছে নাও</h1>
        {Object.entries(subjects).map(([key, s]) => (
          <Link key={key} href={`/study/${key}`} className="block bg-white rounded-2xl p-5 border border-slate-200 hover:border-blue-500">
            <span className="text-lg font-bold text-slate-800">{s.name}</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
