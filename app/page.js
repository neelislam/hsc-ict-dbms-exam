import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-xl bg-white rounded-3xl shadow-lg border border-slate-200 p-7 sm:p-9 space-y-6 text-center">
        <span className="inline-block bg-blue-100 text-blue-700 text-xs font-bold px-3.5 py-1 rounded-full">
          এইচএসসি ব্যাচ ২৭ • Portal
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          এক্সাম ও স্টাডি ম্যাটেরিয়ালস
        </h1>
        <p className="text-slate-600 text-sm">
          শুধু পরীক্ষার সময় লগইন করে পরীক্ষা দাও; বাকি সময় স্টাডি ম্যাটেরিয়ালস থেকে রুলস ও প্র্যাকটিস পড়ো।
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <Link
            href="/exam"
            className="p-5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-sm transition flex flex-col items-center gap-1"
          >
            <span className="text-2xl">📝</span>
            <span>এক্সাম (Verb 50 Qs)</span>
            <span className="text-xs font-normal text-blue-100">
              লগইন করে পরীক্ষা দাও
            </span>
          </Link>

          <Link
            href="/materials"
            className="p-5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold shadow-sm transition flex flex-col items-center gap-1"
          >
            <span className="text-2xl">📚</span>
            <span>স্টাডি ম্যাটেরিয়ালস</span>
            <span className="text-xs font-normal text-slate-300">
              ইংলিশ ও আইসিটি নোটস
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
