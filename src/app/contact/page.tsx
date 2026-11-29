"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/components/LanguageProvider";
import { MapPin, Phone, Mail, Clock, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full space-y-10">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-royal-700">
            {t("Contact Us", "যোগাযোগ")}
          </span>
          <h1 className="text-3xl font-bold text-navy-900 mt-1">
            {t("Get in Touch with the School Office", "বিদ্যালয় অফিসের সাথে যোগাযোগ করুন")}
          </h1>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-royal-700 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-sm text-navy-900">{t("Address", "ঠিকানা")}</div>
                  <div className="text-sm text-slate-600">Balapara, New Cooch Behar, Cooch Behar, West Bengal, India</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-royal-700 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-sm text-navy-900">{t("Phone", "ফোন")}</div>
                  <div className="text-sm text-slate-600">{t("To be confirmed by School Office", "বিদ্যালয় অফিস কর্তৃক নিশ্চিত হবে")}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-royal-700 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-sm text-navy-900">{t("Email", "ইমেইল")}</div>
                  <div className="text-sm text-slate-600">admissions@holylightacademy.example</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-royal-700 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-sm text-navy-900">{t("Office Hours", "অফিস সময়")}</div>
                  <div className="text-sm text-slate-600">Monday – Saturday, 9:00 AM – 2:30 PM (Provisional)</div>
                </div>
              </div>
            </div>

            <a
              href="https://maps.google.com/?q=Balapara+New+Cooch+Behar+West+Bengal"
              target="_blank"
              rel="noreferrer"
              className="block text-center w-full py-3 rounded-xl bg-navy-900 text-white font-semibold text-sm hover:bg-royal-700 transition-colors"
            >
              {t("Open in Google Maps", "গুগল ম্যাপে দেখুন")}
            </a>
          </div>

          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200">
            {submitted ? (
              <div className="py-12 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h2 className="text-xl font-bold text-navy-900">{t("Message Received", "বার্তা গৃহীত হয়েছে")}</h2>
                <p className="text-sm text-slate-600">
                  {t("Thank you for contacting The Holy Light Academy. Our office will respond shortly.", "যোগাযোগের জন্য ধন্যবাদ। আমাদের অফিস শীঘ্রই উত্তর দেবে।")}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="font-bold text-lg text-navy-900">{t("Send a Message", "বার্তা পাঠান")}</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input required placeholder={t("Your Name *", "আপনার নাম *")} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
                  <input required type="tel" placeholder={t("Mobile Number *", "মোবাইল নম্বর *")} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
                </div>
                <input type="email" placeholder={t("Email (Optional)", "ইমেইল (ঐচ্ছিক)")} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
                <textarea required rows={4} placeholder={t("How can we help you? *", "আমরা কীভাবে সাহায্য করতে পারি? *")} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
                <button type="submit" className="px-6 py-3 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-sm cursor-pointer">
                  {t("Send Message", "বার্তা পাঠান")}
                </button>
              </form>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
