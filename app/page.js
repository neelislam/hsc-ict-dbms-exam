import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-4">
        <header className="text-center mb-6">
          <h1 className="text-2xl font-bold text-slate-800">এইচএসসি ব্যাচ ২৭</h1>
          <p className="text-slate-600 text-sm mt-1">আজ কী করতে চাও?</p>
        </header>
        <Link href="/exam" className="block bg-blue-600 hover:bg-blue-700 text-white rounded-2xl p-6">
          <span className="block text-xl font-bold">এক্সাম</span>
          <span className="text-sm text-blue-100">নাম ও মোবাইল নম্বর দিয়ে পরীক্ষা দাও</span>
        </Link>
        <Link href="/study" className="block bg-white border-2 border-slate-200 hover:border-blue-500 rounded-2xl p-6">
          <span className="block text-xl font-bold text-slate-800">স্টাডি ম্যাটেরিয়ালস</span>
          <span className="text-sm text-slate-500">লগইন ছাড়াই পড়ো</span>
        </Link>
      </div>
    </main>
  );
}
