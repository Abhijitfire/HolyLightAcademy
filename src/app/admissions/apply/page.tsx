"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/components/LanguageProvider";
import { CONFIGURABLE_CLASSES, INITIAL_SCHOOL_PROFILE, loadApplications, saveApplications } from "@/lib/store";
import { CheckCircle2, Upload, ArrowLeft, ArrowRight, Save } from "lucide-react";

const INITIAL_FORM = {
  studentName: "",
  dob: "",
  gender: "Male",
  session: INITIAL_SCHOOL_PROFILE.activeSession,
  applyingClass: "Class I",
  medium: "English",
  previousSchool: "",
  previousClass: "",
  fatherName: "",
  motherName: "",
  guardianName: "",
  primaryMobile: "",
  email: "",
  occupation: "",
  houseNumber: "",
  villageLocality: "",
  postOffice: "",
  policeStation: "",
  district: "Cooch Behar",
  state: "West Bengal",
  pinCode: "",
  photoFile: "",
  birthCertFile: "",
  tcFile: "",
  declarationAccepted: false,
  privacyConsent: false,
};

export default function ApplyPage() {
  const { t } = useLanguage();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(INITIAL_FORM);
  const [savedNotice, setSavedNotice] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    const draft = window.localStorage.getItem("hla_app_draft");
    if (draft) {
      try {
        setForm({ ...INITIAL_FORM, ...JSON.parse(draft) });
      } catch {
        // ignore invalid draft
      }
    }
  }, []);

  const saveDraft = () => {
    window.localStorage.setItem("hla_app_draft", JSON.stringify(form));
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  const handleFileChange = (field: "photoFile" | "birthCertFile" | "tcFile", e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      alert(t("File size must be under 5 MB.", "ফাইলের আকার ৫ মেগাবাইটের কম হতে হবে।"));
      return;
    }
    setForm((prev) => ({ ...prev, [field]: file.name }));
  };

  const handleSubmit = () => {
    const ref = `HLA-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const current = loadApplications();
    saveApplications([
      {
        id: `app-${Date.now()}`,
        applicationNumber: ref,
        session: form.session,
        applyingClass: form.applyingClass,
        medium: form.medium as "English" | "Bengali",
        status: "SUBMITTED",
        studentName: form.studentName || "Unnamed Student",
        studentDob: form.dob || "2018-01-01",
        gender: form.gender,
        fatherName: form.fatherName || "—",
        motherName: form.motherName || "—",
        primaryMobile: form.primaryMobile || "—",
        email: form.email || undefined,
        villageLocality: form.villageLocality || "—",
        postOffice: form.postOffice || "—",
        policeStation: form.policeStation || "—",
        district: form.district,
        state: form.state,
        pinCode: form.pinCode || "—",
        documents: [
          ...(form.photoFile ? [{ type: "Student Photograph", fileName: form.photoFile, status: "PENDING" as const }] : []),
          ...(form.birthCertFile ? [{ type: "Birth Certificate", fileName: form.birthCertFile, status: "PENDING" as const }] : []),
        ],
        feeStatus: "UNPAID",
        timeline: [
          {
            status: "SUBMITTED",
            message: "Application submitted online.",
            timestamp: new Date().toLocaleString(),
          },
        ],
        createdAt: new Date().toISOString(),
      },
      ...current,
    ]);
    window.localStorage.removeItem("hla_app_draft");
    setSubmittedRef(ref);
  };

  const stepLabels = [
    t("Student Info", "শিক্ষার্থীর তথ্য"),
    t("Parent Info", "অভিভাবকের তথ্য"),
    t("Address", "ঠিকানা"),
    t("Documents", "নথিপত্র"),
    t("Declaration", "ঘোষণাপত্র"),
    t("Review", "পর্যালোচনা"),
  ];

  if (submittedRef) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 py-12 px-4 max-w-2xl mx-auto w-full">
          <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 text-center space-y-4 shadow-sm">
            <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
            <h1 className="text-2xl font-bold text-navy-900">
              {t("Application Submitted Successfully", "আবেদন সফলভাবে জমা হয়েছে")}
            </h1>
            <p className="text-sm text-slate-600">
              {t("Your Application Reference Number:", "আপনার আবেদন রেফারেন্স নম্বর:")}
            </p>
            <div className="inline-block px-6 py-3 rounded-xl bg-navy-900 text-gold-400 font-mono font-bold text-xl">
              {submittedRef}
            </div>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              {t(
                "Please save this reference number to track your application status and document verification updates.",
                "আবেদনের অবস্থা ও নথি যাচাইয়ের তথ্য জানতে এই নম্বরটি সংরক্ষণ করুন।"
              )}
            </p>
            <div className="pt-4">
              <Link href="/admissions/track" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gold-500 text-navy-950 font-bold text-sm">
                {t("Track Application", "আবেদন ট্র্যাক করুন")}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-10 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-navy-900">
              {t("Online Admission Application", "অনলাইন ভর্তির আবেদনপত্র")}
            </h1>
            <p className="text-xs text-slate-500">
              {t(`Session ${form.session} • Step ${step} of 6`, `শিক্ষাবর্ষ ${form.session} • ধাপ ${step} / ৬`)}
            </p>
          </div>
          <button
            type="button"
            onClick={saveDraft}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            {savedNotice ? t("Draft Saved!", "খসড়া সংরক্ষিত!") : t("Save Draft", "খসড়া সংরক্ষণ")}
          </button>
        </div>

        {/* Progress Indicator */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {stepLabels.map((label, idx) => {
            const num = idx + 1;
            const active = num === step;
            const done = num < step;
            return (
              <div
                key={label}
                className={`p-2 rounded-xl text-center text-xs font-semibold border ${
                  active
                    ? "bg-navy-900 text-white border-navy-900"
                    : done
                    ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                    : "bg-white text-slate-500 border-slate-200"
                }`}
              >
                {num}. {label}
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          {step === 1 && (
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">{t("Student Full Name *", "শিক্ষার্থীর পূর্ণ নাম *")}</label>
                <input value={form.studentName} onChange={(e) => setForm({ ...form, studentName: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">{t("Date of Birth *", "জন্ম তারিখ *")}</label>
                <input type="date" value={form.dob} onChange={(e) => setForm({ ...form, dob: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">{t("Gender *", "লিঙ্গ *")}</label>
                <select value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white">
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">{t("Applying Class *", "আবেদনকৃত শ্রেণি *")}</label>
                <select value={form.applyingClass} onChange={(e) => setForm({ ...form, applyingClass: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white">
                  {CONFIGURABLE_CLASSES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">{t("Medium *", "মাধ্যম *")}</label>
                <select value={form.medium} onChange={(e) => setForm({ ...form, medium: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white">
                  <option value="English">English</option>
                  <option value="Bengali">Bengali</option>
                </select>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">{t("Father's Name *", "পিতার নাম *")}</label>
                <input value={form.fatherName} onChange={(e) => setForm({ ...form, fatherName: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">{t("Mother's Name *", "মাতার নাম *")}</label>
                <input value={form.motherName} onChange={(e) => setForm({ ...form, motherName: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">{t("Primary Mobile *", "মোবাইল নম্বর *")}</label>
                <input type="tel" value={form.primaryMobile} onChange={(e) => setForm({ ...form, primaryMobile: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">{t("Email (Optional)", "ইমেইল (ঐচ্ছিক)")}</label>
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">{t("Village / Locality *", "গ্রাম / এলাকা *")}</label>
                <input value={form.villageLocality} onChange={(e) => setForm({ ...form, villageLocality: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">{t("Post Office *", "ডাকঘর *")}</label>
                <input value={form.postOffice} onChange={(e) => setForm({ ...form, postOffice: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">{t("Police Station *", "থানা *")}</label>
                <input value={form.policeStation} onChange={(e) => setForm({ ...form, policeStation: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">{t("PIN Code *", "পিন কোড *")}</label>
                <input value={form.pinCode} onChange={(e) => setForm({ ...form, pinCode: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <p className="text-xs text-slate-500">
                {t("Documents are stored privately and accessed only via signed URLs by authorized staff.", "নথিপত্র সম্পূর্ণ গোপনীয়তার সাথে সংরক্ষিত থাকে।")}
              </p>
              {[
                { key: "photoFile" as const, label: t("Student Photograph (JPG/PNG, max 5MB)", "শিক্ষার্থীর ছবি") },
                { key: "birthCertFile" as const, label: t("Birth Certificate (PDF/JPG, max 5MB)", "জন্ম শংসাপত্র") },
                { key: "tcFile" as const, label: t("Transfer Certificate (Optional)", "ট্রান্সফার সার্টিফিকেট (ঐচ্ছিক)") },
              ].map((doc) => (
                <label key={doc.key} className="flex items-center justify-between p-4 rounded-xl border border-dashed border-slate-300 hover:bg-slate-50 cursor-pointer">
                  <div className="flex items-center gap-3">
                    <Upload className="w-5 h-5 text-royal-700" />
                    <div>
                      <div className="text-sm font-semibold text-navy-900">{doc.label}</div>
                      <div className="text-xs text-slate-500">{form[doc.key] || t("Click to select file", "ফাইল নির্বাচন করুন")}</div>
                    </div>
                  </div>
                  <input type="file" accept=".jpg,.jpeg,.png,.pdf" className="hidden" onChange={(e) => handleFileChange(doc.key, e)} />
                </label>
              ))}
            </div>
          )}

          {step === 5 && (
            <div className="space-y-4">
              <label className="flex items-start gap-3 text-sm text-slate-700 cursor-pointer">
                <input type="checkbox" checked={form.declarationAccepted} onChange={(e) => setForm({ ...form, declarationAccepted: e.target.checked })} className="mt-1" />
                <span>{t("I declare that all information provided in this application is true and accurate.", "আমি ঘোষণা করছি যে এই আবেদনে প্রদত্ত সকল তথ্য সত্য ও সঠিক।")}</span>
              </label>
              <label className="flex items-start gap-3 text-sm text-slate-700 cursor-pointer">
                <input type="checkbox" checked={form.privacyConsent} onChange={(e) => setForm({ ...form, privacyConsent: e.target.checked })} className="mt-1" />
                <span>{t("I consent to The Holy Light Academy processing this data for admission purposes.", "ভর্তি প্রক্রিয়ার জন্য তথ্য ব্যবহারের সম্মতি প্রদান করছি।")}</span>
              </label>
            </div>
          )}

          {step === 6 && (
            <div className="space-y-3 text-sm">
              <h2 className="font-bold text-navy-900">{t("Review Application Summary", "আবেদনের সারসংক্ষেপ")}</h2>
              <div className="grid sm:grid-cols-2 gap-3 bg-surface p-4 rounded-xl">
                <div><span className="text-slate-500">Student:</span> <strong>{form.studentName || "—"}</strong></div>
                <div><span className="text-slate-500">Class:</span> <strong>{form.applyingClass} ({form.medium})</strong></div>
                <div><span className="text-slate-500">Father:</span> <strong>{form.fatherName || "—"}</strong></div>
                <div><span className="text-slate-500">Mobile:</span> <strong>{form.primaryMobile || "—"}</strong></div>
                <div><span className="text-slate-500">Locality:</span> <strong>{form.villageLocality || "—"}, {form.pinCode || "—"}</strong></div>
                <div><span className="text-slate-500">Documents:</span> <strong>{[form.photoFile, form.birthCertFile].filter(Boolean).length} attached</strong></div>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <button
              type="button"
              disabled={step === 1}
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-700 disabled:opacity-40 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              {t("Previous", "পূর্ববর্তী")}
            </button>

            {step < 6 ? (
              <button
                type="button"
                onClick={() => setStep((s) => Math.min(6, s + 1))}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-navy-900 text-white text-sm font-semibold hover:bg-royal-700 cursor-pointer"
              >
                {t("Next Step", "পরবর্তী ধাপ")}
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                disabled={!form.declarationAccepted || !form.privacyConsent}
                onClick={handleSubmit}
                className="px-6 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-sm disabled:opacity-50 cursor-pointer"
              >
                {t("Submit Application", "আবেদন জমা দিন")}
              </button>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
