"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Mail, Phone, Clock, ShieldCheck } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-navy-950 text-slate-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <h3 className="text-white font-bold text-lg mb-3">
            {t("St. Xavier's School (Kamakhyaguri)", "সেন্ট জেভিয়ার্স স্কুল (কামাখ্যাগুড়ি)")}
          </h3>
          <p className="text-sm text-slate-400 leading-relaxed mb-4">
            {t(
              "Private unaided, co-educational school (Classes I–VIII) in English and Bengali medium.",
              "ইংরেজি ও বাংলা মাধ্যমে পরিচালিত বেসরকারি সহ-শিক্ষা বিদ্যালয় (প্রথম থেকে অষ্টম শ্রেণি)।"
            )}
          </p>
          <p className="text-xs text-slate-500">
            {t("Est. 2007 (Subject to school confirmation)", "স্থাপিত: ২০০৭ (বিদ্যালয় কর্তৃক নিশ্চিতকরণ সাপেক্ষ)")}
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-3">
            {t("Quick Links", "গুরুত্বপূর্ণ লিংক")}
          </h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-gold-400 transition-colors">{t("About Us", "আমাদের সম্পর্কে")}</Link></li>
            <li><Link href="/academics" className="hover:text-gold-400 transition-colors">{t("Academics", "শিক্ষা কার্যক্রম")}</Link></li>
            <li><Link href="/facilities" className="hover:text-gold-400 transition-colors">{t("Facilities", "সুযোগ-সুবিধা")}</Link></li>
            <li><Link href="/faculty" className="hover:text-gold-400 transition-colors">{t("Faculty", "শিক্ষকমণ্ডলী")}</Link></li>
            <li><Link href="/gallery" className="hover:text-gold-400 transition-colors">{t("Gallery", "গ্যালারি")}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-3">
            {t("Admissions", "ভর্তি সংক্রান্ত")}
          </h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/admissions" className="hover:text-gold-400 transition-colors">{t("Admission Information", "ভর্তির তথ্য")}</Link></li>
            <li><Link href="/admissions/enquire" className="hover:text-gold-400 transition-colors">{t("Admission Enquiry", "ভর্তির অনুসন্ধান")}</Link></li>
            <li><Link href="/admissions/apply" className="hover:text-gold-400 transition-colors">{t("Online Application", "অনলাইন আবেদন")}</Link></li>
            <li><Link href="/admissions/track" className="hover:text-gold-400 transition-colors">{t("Track Application", "আবেদন ট্র্যাক করুন")}</Link></li>
            <li><Link href="/admin" className="inline-flex items-center gap-1.5 text-slate-400 hover:text-gold-400 transition-colors"><ShieldCheck className="w-3.5 h-3.5" />{t("Admin Portal", "অ্যাডমিন পোর্টাল")}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-3">
            {t("Contact", "যোগাযোগ")}
          </h4>
          <ul className="space-y-2.5 text-sm text-slate-400">
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
              <span>Kamakhyaguri &amp; Uttar Kamakhyaguri, Alipurduar, West Bengal – 736202</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-gold-400 shrink-0" />
              <span>{t("To be confirmed by School Office", "বিদ্যালয় অফিস কর্তৃক নিশ্চিত হবে")}</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-gold-400 shrink-0" />
              <span>admissions@holylightacademy.example</span>
            </li>
            <li className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-gold-400 shrink-0" />
              <span>{t("Mon – Sat (Office Hours)", "সোম – শনি (অফিস সময়)")}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-navy-800 py-4 px-4 text-center text-xs text-slate-500">
        © 2026 St. Xavier&apos;s School, Kamakhyaguri (PIN 736202). All rights reserved.
      </div>
    </footer>
  );
}
