"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/components/LanguageProvider";
import { DEMO_APPLICATIONS, AdmissionApplication, loadApplications } from "@/lib/store";
import { Search, CheckCircle2, Clock } from "lucide-react";

export default function TrackApplicationPage() {
  const { t } = useLanguage();
  const [query, setQuery] = useState("HLA-2026-0001");
  const [result, setResult] = useState<AdmissionApplication | null>(DEMO_APPLICATIONS[0]);
  const [notFound, setNotFound] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const allApps = loadApplications();
    const found = allApps.find(
      (a) => a.applicationNumber.toLowerCase() === query.trim().toLowerCase()
    );
    if (found) {
      setResult(found);
      setNotFound(false);
    } else {
      setResult(null);
      setNotFound(true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-12 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto w-full space-y-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-royal-700">
            {t("Application Tracking", "আবেদন ট্র্যাকিং")}
          </span>
          <h1 className="text-3xl font-bold text-navy-900 mt-1">
            {t("Track Your Admission Application", "আপনার ভর্তির আবেদনের অবস্থা দেখুন")}
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            {t("Demo reference: HLA-2026-0001", "ডেমো রেফারেন্স: HLA-2026-0001")}
          </p>
        </div>

        <form onSubmit={handleSearch} className="flex gap-3">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. HLA-2026-0001"
            className="flex-1 px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm font-mono"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-navy-900 text-white text-sm font-semibold hover:bg-royal-700 cursor-pointer"
          >
            <Search className="w-4 h-4" />
            {t("Track", "খুঁজুন")}
          </button>
        </form>

        {notFound && (
          <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center text-sm text-slate-600">
            {t("No application found with that reference number.", "এই রেফারেন্স নম্বরে কোনো আবেদন পাওয়া যায়নি।")}
          </div>
        )}

        {result && (
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div>
                <div className="text-xs text-slate-500">{result.applicationNumber}</div>
                <h2 className="text-xl font-bold text-navy-900">{result.studentName}</h2>
                <div className="text-xs text-slate-600">{result.applyingClass} • {result.medium} Medium</div>
              </div>
              <span className="px-3.5 py-1.5 rounded-full bg-royal-700/10 text-royal-700 font-bold text-xs">
                {result.status.replace(/_/g, " ")}
              </span>
            </div>

            <div className="space-y-4">
              <h3 className="font-bold text-sm text-navy-900">{t("Status Timeline", "অবস্থার বিবরণ")}</h3>
              <div className="space-y-4">
                {result.timeline.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    {idx === result.timeline.length - 1 ? (
                      <Clock className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                    ) : (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <div className="text-sm font-semibold text-navy-900">{item.status.replace(/_/g, " ")}</div>
                      <div className="text-xs text-slate-600">{item.message}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5">{item.timestamp}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
