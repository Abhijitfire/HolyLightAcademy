"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/components/LanguageProvider";
import { INITIAL_SCHOOL_PROFILE, CONFIGURABLE_CLASSES } from "@/lib/store";
import { FileText, CheckCircle2, ArrowRight, HelpCircle, Calendar } from "lucide-react";

export default function AdmissionsInfoPage() {
  const { t } = useLanguage();

  const steps = [
    t("1. Submit Online Enquiry or Start Application", "১. অনলাইন অনুসন্ধান বা আবেদন শুরু করুন"),
    t("2. Complete 6-Step Application & Upload Documents", "২. ৬-ধাপের আবেদনপত্র ও নথিপত্র আপলোড করুন"),
    t("3. Office Document Verification & Interaction", "৩. অফিস কর্তৃক নথি যাচাই ও সাক্ষাৎকার"),
    t("4. Principal Approval & Fee Verification", "৪. অধ্যক্ষের অনুমোদন ও ফি যাচাই"),
    t("5. Admission Confirmation & Student ID", "৫. ভর্তি নিশ্চিতকরণ ও শিক্ষার্থী আইডি প্রদান"),
  ];

  const docs = [
    t("Student Passport-size Photograph", "শিক্ষার্থীর পাসপোর্ট সাইজের ছবি"),
    t("Birth Certificate", "জন্ম শংসাপত্র"),
    t("Previous School Transfer Certificate (if applicable)", "পূর্ববর্তী বিদ্যালয়ের ট্রান্সফার সার্টিফিকেট (প্রযোজ্য ক্ষেত্রে)"),
    t("Previous Academic Record / Marksheet (if applicable)", "পূর্ববর্তী শ্রেণির মার্কশিট (প্রযোজ্য ক্ষেত্রে)"),
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full space-y-10">
        <div className="bg-navy-900 text-white rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-400">
              <Calendar className="w-4 h-4" />
              {t(`Session ${INITIAL_SCHOOL_PROFILE.activeSession}`, `শিক্ষাবর্ষ ${INITIAL_SCHOOL_PROFILE.activeSession}`)}
            </div>
            <h1 className="text-3xl font-bold">
              {t("Admissions Information", "ভর্তি সংক্রান্ত তথ্য")}
            </h1>
            <p className="text-slate-300 text-sm max-w-xl">
              {INITIAL_SCHOOL_PROFILE.admissionsOpen
                ? t("Online enquiries and applications are currently open for Playgroup to Senior KG.", "প্লেগ্রুপ থেকে সিনিয়র কেজির জন্য অনলাইন অনুসন্ধান ও আবেদন চলছে।")
                : t("Admissions are currently closed. Please check back or contact the school office.", "বর্তমানে ভর্তি বন্ধ আছে। অনুগ্রহ করে বিদ্যালয় অফিসে যোগাযোগ করুন।")}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/admissions/enquire" className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20">
              {t("Enquire Now", "অনুসন্ধান করুন")}
            </Link>
            <Link href="/admissions/apply" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-sm">
              {t("Apply Online", "অনলাইন আবেদন")}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
            <h2 className="font-bold text-lg text-navy-900">{t("Admission Procedure", "ভর্তি প্রক্রিয়া")}</h2>
            <ul className="space-y-3">
              {steps.map((s, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
            <h2 className="font-bold text-lg text-navy-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-royal-700" />
              {t("Required Documents", "প্রয়োজনীয় নথিপত্র")}
            </h2>
            <ul className="space-y-3">
              {docs.map((d, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-royal-700 shrink-0 mt-0.5" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
          <h2 className="font-bold text-lg text-navy-900">{t("Classes Available", "উপলব্ধ শ্রেণিসমূহ")}</h2>
          <div className="flex flex-wrap gap-2">
            {CONFIGURABLE_CLASSES.map((c) => (
              <span key={c} className="px-3.5 py-1.5 rounded-lg bg-surface border border-slate-200 text-xs font-semibold text-navy-900">
                {c}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-surface p-6 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <HelpCircle className="w-6 h-6 text-royal-700 shrink-0" />
            <div>
              <div className="font-bold text-sm text-navy-900">{t("Already applied?", "ইতিমধ্যে আবেদন করেছেন?")}</div>
              <div className="text-xs text-slate-600">{t("Track your application status using your reference number.", "আপনার রেফারেন্স নম্বর দিয়ে আবেদনের অবস্থা দেখুন।")}</div>
            </div>
          </div>
          <Link href="/admissions/track" className="px-5 py-2.5 rounded-xl bg-navy-900 text-white text-sm font-semibold hover:bg-royal-700">
            {t("Track Application", "আবেদন ট্র্যাক করুন")}
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
