"use client";
import { useState } from "react";
import Link from "next/link";
import { subjects } from "../../data/studymaterials";

export default function StudyMaterialsPage() {
  const [selectedSubjectId, setSelectedSubjectId] = useState(null);
  const [selectedTopicId, setSelectedTopicId] = useState(null);

  const activeSubject = subjects.find((s) => s.id === selectedSubjectId);
  const activeTopic = activeSubject?.topics.find((t) => t.id === selectedTopicId);

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans pb-16">
      {/* উপরের নেভিগেশন বার (প্রিন্টের সময় লুকানো থাকবে) */}
      <div className="print:hidden sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm px-4 py-3">
        <div className="max-w-3xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="px-4 py-2 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-100 border border-slate-200 transition"
            >
              📝 এক্সাম
            </Link>
            <span className="px-4 py-2 rounded-xl text-sm font-bold bg-blue-600 text-white shadow-sm">
              📚 স্টাডি ম্যাটেরিয়ালস
            </span>
          </div>

          <span className="bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1 rounded-full">
            এইচএসসি ব্যাচ ২৭
          </span>
        </div>
      </div>

      <main className="max-w-3xl mx-auto p-4 mt-2">
        {/* ধাপ ১: সাবজেক্ট নির্বাচন */}
        {!activeSubject && (
          <div className="space-y-5">
            <div className="text-center py-4">
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
                স্টাডি ম্যাটেরিয়ালস
              </h1>
              <p className="text-slate-500 text-sm mt-1">
                পড়ার জন্য নিচ থেকে তোমার পছন্দের বিষয় নির্বাচন করো
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {subjects.map((subject) => (
                <button
                  key={subject.id}
                  onClick={() => {
                    setSelectedSubjectId(subject.id);
                    setSelectedTopicId(null);
                  }}
                  className="text-left bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:border-blue-500 hover:shadow-md transition cursor-pointer group"
                >
                  <span
                    className={`inline-block text-xs font-bold px-3 py-1 rounded-full mb-3 ${
                      subject.color === "blue"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-indigo-100 text-indigo-700"
                    }`}
                  >
                    {subject.badge}
                  </span>
                  <h2 className="text-xl font-bold text-slate-800 group-hover:text-blue-700 transition">
                    {subject.name}
                  </h2>
                  <p className="text-slate-500 text-sm mt-1.5">
                    {subject.subtitle}
                  </p>
                  <p className="text-blue-600 font-semibold text-sm mt-4">
                    প্রবেশ করো →
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ধাপ ২: টপিক বা অধ্যায় তালিকা */}
        {activeSubject && !activeTopic && (
          <div className="space-y-5">
            <button
              onClick={() => setSelectedSubjectId(null)}
              className="text-sm font-semibold text-blue-600 hover:text-blue-800 cursor-pointer flex items-center gap-1"
            >
              ← সব বিষয়ে ফিরে যাও
            </button>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <h1 className="text-2xl font-bold text-slate-800">
                {activeSubject.name}
              </h1>
              <p className="text-slate-500 text-sm mt-1">
                {activeSubject.subtitle} — নিচ থেকে একটি টপিক সিলেক্ট করো:
              </p>

              <div className="grid grid-cols-1 gap-3 mt-5">
                {activeSubject.topics.map((topic, index) => (
                  <button
                    key={topic.id}
                    onClick={() => setSelectedTopicId(topic.id)}
                    className="text-left p-4 rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50/40 transition flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-bold bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-md">
                          {index + 1}
                        </span>
                        <h3 className="font-bold text-slate-800 text-base">
                          {topic.title}
                        </h3>
                      </div>
                      <p className="text-slate-500 text-xs sm:text-sm mt-1">
                        {topic.subtitle}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 text-xs font-bold px-3 py-1 rounded-full ${
                        topic.ready
                          ? "bg-green-100 text-green-700"
                          : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {topic.ready ? "পড়ো →" : "শীঘ্রই আসছে"}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ধাপ ৩: নির্দিষ্ট টপিকের বিস্তারিত নোটস ও PDF প্রিন্ট */}
        {activeSubject && activeTopic && (
          <div className="space-y-4">
            {/* উপরের অ্যাকশন বাটন (প্রিন্টের সময় লুকানো থাকবে) */}
            <div className="print:hidden flex flex-wrap items-center justify-between gap-3">
              <button
                onClick={() => setSelectedTopicId(null)}
                className="text-sm font-semibold text-blue-600 hover:text-blue-800 cursor-pointer"
              >
                ← {activeSubject.name}-এর টপিকে ফিরে যাও
              </button>

              {activeTopic.ready && (
                <button
                  onClick={handlePrintPdf}
                  className="bg-green-600 hover:bg-green-700 text-white font-bold text-sm px-5 py-2.5 rounded-xl shadow-sm transition cursor-pointer"
                >
                  📄 PDF ডাউনলোড / প্রিন্ট করো
                </button>
              )}
            </div>

            {activeTopic.ready ? (
              <article className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 space-y-6">
                <header className="border-b border-slate-200 pb-4">
                  <span className="inline-block bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full mb-2">
                    HSC 27 • {activeSubject.name}
                  </span>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                    {activeTopic.title}
                  </h1>
                  <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed">
                    {activeTopic.intro}
                  </p>
                </header>

                <div className="space-y-6">
                  {activeTopic.sections.map((section, sIdx) => (
                    <section key={sIdx} className="space-y-3 break-inside-avoid">
                      <h2 className="text-lg font-bold text-blue-800 bg-blue-50 px-4 py-2 rounded-xl border-l-4 border-blue-600">
                        {section.heading}
                      </h2>

                      <div className="space-y-3 pl-1">
                        {section.rules.map((rule, rIdx) => (
                          <div
                            key={rIdx}
                            className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-1.5"
                          >
                            <h3 className="font-bold text-slate-800 text-sm sm:text-base">
                              • {rule.title}
                            </h3>
                            <p className="text-slate-700 text-sm leading-relaxed">
                              {rule.detail}
                            </p>
                            <div className="mt-2 bg-white border border-slate-200 rounded-lg p-3 text-sm font-mono text-slate-800 whitespace-pre-line">
                              <span className="text-xs font-sans font-bold text-green-700 block mb-1">
                                উদাহরণ:
                              </span>
                              {rule.example}
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>
                  ))}
                </div>

                <footer className="border-t border-slate-200 pt-4 text-center text-xs text-slate-400">
                  এইচএসসি ব্যাচ ২৭ স্টাডি ম্যাটেরিয়ালস • নিয়মিত অনুশীলন করো
                </footer>
              </article>
            ) : (
              /* আইসিটি অধ্যায়গুলোর খালি/প্লেসহোল্ডার পেজ */
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-10 text-center space-y-3">
                <div className="text-4xl">🚧</div>
                <h1 className="text-xl sm:text-2xl font-bold text-slate-800">
                  {activeTopic.title}
                </h1>
                <p className="text-slate-500 text-sm max-w-md mx-auto">
                  {activeTopic.subtitle}
                </p>
                <div className="inline-block bg-amber-50 border border-amber-200 text-amber-800 text-sm font-semibold px-4 py-2 rounded-xl mt-2">
                  এই অধ্যায়ের স্টাডি ম্যাটেরিয়ালস শীঘ্রই যুক্ত করা হবে।
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
