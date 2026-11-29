"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/components/LanguageProvider";
import { CONFIGURABLE_CLASSES, INITIAL_SCHOOL_PROFILE, loadEnquiries, saveEnquiries } from "@/lib/store";
import { CheckCircle2, ArrowRight } from "lucide-react";

export default function EnquirePage() {
  const { t } = useLanguage();
  const [enquiryId, setEnquiryId] = useState<string | null>(null);
  const [form, setForm] = useState({
    parentName: "",
    mobile: "",
    email: "",
    studentName: "",
    dob: "",
    currentSchool: "",
    applyingClass: "Class I",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const code = `ENQ-2026-${randomNum}`;
    const current = loadEnquiries();
    saveEnquiries([
      {
        id: `enq-${Date.now()}`,
        enquiryCode: code,
        parentName: form.parentName,
        mobile: form.mobile,
        email: form.email || undefined,
        studentName: form.studentName,
        currentSchool: form.currentSchool || undefined,
        applyingClass: form.applyingClass,
        session: INITIAL_SCHOOL_PROFILE.activeSession,
        status: "NEW",
        createdAt: new Date().toISOString(),
      },
      ...current,
    ]);
    setEnquiryId(code);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-12 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto w-full">
        {enquiryId ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 text-center space-y-4 shadow-sm">
            <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
            <h1 className="text-2xl font-bold text-navy-900">
              {t("Admission Enquiry Submitted", "ভর্তির অনুসন্ধান জমা হয়েছে")}
            </h1>
            <p className="text-sm text-slate-600">
              {t("Your unique Enquiry Reference ID is:", "আপনার অনুসন্ধান রেফারেন্স নম্বর:")}
            </p>
            <div className="inline-block px-5 py-2.5 rounded-xl bg-navy-900 text-gold-400 font-mono font-bold text-lg">
              {enquiryId}
            </div>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              {t(
                "Our admission office will contact you shortly. You may also proceed directly to the online application.",
                "আমাদের অফিস শীঘ্রই আপনার সাথে যোগাযোগ করবে। আপনি সরাসরি অনলাইন আবেদনও করতে পারেন।"
              )}
            </p>
            <div className="pt-4 flex justify-center gap-3">
              <Link href="/admissions/apply" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gold-500 text-navy-950 font-bold text-sm">
                {t("Proceed to Application", "আবেদনপত্রে যান")}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-royal-700">
                {t(`Session ${INITIAL_SCHOOL_PROFILE.activeSession}`, `শিক্ষাবর্ষ ${INITIAL_SCHOOL_PROFILE.activeSession}`)}
              </span>
              <h1 className="text-2xl font-bold text-navy-900 mt-1">
                {t("Admission Enquiry Form", "ভর্তির অনুসন্ধান ফর্ম")}
              </h1>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t("Parent / Guardian Name *", "অভিভাবকের নাম *")}
                  </label>
                  <input
                    required
                    value={form.parentName}
                    onChange={(e) => setForm({ ...form, parentName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t("Mobile Number *", "মোবাইল নম্বর *")}
                  </label>
                  <input
                    required
                    type="tel"
                    pattern="[0-9]{10}"
                    placeholder="10-digit mobile"
                    value={form.mobile}
                    onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t("Student Name *", "শিক্ষার্থীর নাম *")}
                  </label>
                  <input
                    required
                    value={form.studentName}
                    onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t("Applying Class *", "যে শ্রেণির জন্য আবেদন *")}
                  </label>
                  <select
                    value={form.applyingClass}
                    onChange={(e) => setForm({ ...form, applyingClass: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
                  >
                    {CONFIGURABLE_CLASSES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t("Email (Optional)", "ইমেইল (ঐচ্ছিক)")}
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t("Current School (If applicable)", "বর্তমান বিদ্যালয় (যদি থাকে)")}
                  </label>
                  <input
                    value={form.currentSchool}
                    onChange={(e) => setForm({ ...form, currentSchool: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-sm cursor-pointer"
              >
                {t("Submit Enquiry", "অনুসন্ধান জমা দিন")}
              </button>
            </form>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
