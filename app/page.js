import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-3xl bg-white rounded-3xl shadow-lg border border-slate-200 p-7 sm:p-9 space-y-6 text-center">
        <span className="inline-block bg-blue-100 text-blue-700 text-xs font-bold px-3.5 py-1 rounded-full">
          এইচএসসি ব্যাচ ২৭ • Portal
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          এক্সাম ও স্টাডি ম্যাটেরিয়ালস
        </h1>
        <p className="text-slate-600 text-sm">
          পরীক্ষার সময় লগইন করে পরীক্ষা দাও; বাকি সময় স্টাডি ম্যাটেরিয়ালস থেকে রুলস ও প্র্যাকটিস পড়ো।
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-2">
          <Link
            href="/exam"
            className="p-5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-sm transition flex flex-col items-center gap-1"
          >
            <span className="text-2xl">📝</span>
            <span>Verb Exam</span>
            <span className="text-xs font-normal text-blue-100">৫০টি প্রশ্ন</span>
          </Link>

          <Link
            href="/completing-exam"
            className="p-5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-sm transition flex flex-col items-center gap-1"
          >
            <span className="text-2xl">✍️</span>
            <span>Completing</span>
            <span className="text-xs font-normal text-indigo-100">৬০টি প্রশ্ন</span>
          </Link>

          <Link
            href="/complex-simple-exam"
            className="p-5 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-bold shadow-sm transition flex flex-col items-center gap-1"
          >
            <span className="text-2xl">🔄</span>
            <span>Complex→Simple</span>
            <span className="text-xs font-normal text-teal-100">৫০টি প্রশ্ন</span>
          </Link>

          <Link
            href="/materials"
            className="p-5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold shadow-sm transition flex flex-col items-center gap-1"
          >
            <span className="text-2xl">📚</span>
            <span>স্টাডি ম্যাটেরিয়ালস</span>
            <span className="text-xs font-normal text-slate-300">ইংলিশ ও আইসিটি</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
