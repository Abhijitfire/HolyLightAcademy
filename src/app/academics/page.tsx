"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/components/LanguageProvider";
import { CONFIGURABLE_CLASSES } from "@/lib/store";
import { BookOpen, Languages, Laptop, ClipboardCheck } from "lucide-react";

export default function AcademicsPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full space-y-10">
        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-royal-700">
            {t("Academics", "শিক্ষা কার্যক্রম")}
          </span>
          <h1 className="text-3xl font-bold text-navy-900">
            {t("Preschool Programmes (Playgroup – Senior KG)", "প্রিস্কুল প্রোগ্রাম (প্লেগ্রুপ – সিনিয়র কেজি)")}
          </h1>
          <p className="text-slate-600 max-w-2xl text-sm sm:text-base">
            {t(
              "Class availability and academic calendars are configurable by the school administration.",
              "শ্রেণি ও শিক্ষাপঞ্জি বিদ্যালয় প্রশাসন কর্তৃক নির্ধারিত ও পরিবর্তনযোগ্য।"
            )}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2">
            <Languages className="w-6 h-6 text-royal-700" />
            <h3 className="font-bold text-navy-900">{t("Medium of Instruction", "শিক্ষার মাধ্যম")}</h3>
            <p className="text-xs text-slate-600">{t("English & Bengali Medium", "ইংরেজি ও বাংলা মাধ্যম")}</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2">
            <BookOpen className="w-6 h-6 text-royal-700" />
            <h3 className="font-bold text-navy-900">{t("Core Curriculum", "মূল পাঠ্যক্রম")}</h3>
            <p className="text-xs text-slate-600">{t("Languages, Mathematics, Science, Social Studies & ICT.", "ভাষা, গণিত, বিজ্ঞান, সমাজবিদ্যা ও আইসিটি।")}</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2">
            <Laptop className="w-6 h-6 text-royal-700" />
            <h3 className="font-bold text-navy-900">{t("Smart-Class Learning", "স্মার্ট-ক্লাস শিক্ষা")}</h3>
            <p className="text-xs text-slate-600">{t("Audio-visual & computer-assisted instruction.", "অডিও-ভিজ্যুয়াল ও কম্পিউটার সহায়ক পাঠদান।")}</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2">
            <ClipboardCheck className="w-6 h-6 text-royal-700" />
            <h3 className="font-bold text-navy-900">{t("Assessments", "মূল্যায়ন")}</h3>
            <p className="text-xs text-slate-600">{t("Continuous evaluation & term examinations.", "ধারাবাহিক মূল্যায়ন ও সাময়িক পরীক্ষা।")}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <h2 className="font-bold text-lg text-navy-900 mb-4">
            {t("Classes Offered (UDISE+ 2025–26 Profile)", "উপলব্ধ শ্রেণিসমূহ")}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {CONFIGURABLE_CLASSES.map((cls) => (
              <div key={cls} className="p-3 rounded-xl bg-surface border border-slate-200 text-center font-semibold text-sm text-navy-900">
                {cls}
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
