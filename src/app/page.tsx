"use client";

import React from "react";
import Link from "next/link";
import {
  BookOpen,
  Monitor,
  Trees,
  Users,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Sparkles,
  Calendar,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/components/LanguageProvider";
import { INITIAL_SCHOOL_PROFILE } from "@/lib/store";

export default function HomePage() {
  const { t } = useLanguage();

  const highlights = [
    {
      icon: BookOpen,
      title: t("Classes I to VIII", "প্রথম থেকে অষ্টম শ্রেণি"),
      desc: t(
        "Structured primary and middle-school curriculum (UDISE+ 2025–26 profile).",
        "সুসংগঠিত প্রাথমিক ও মাধ্যমিক স্তরের পাঠ্যক্রম।"
      ),
    },
    {
      icon: Users,
      title: t("English & Bengali Medium", "ইংরেজি ও বাংলা মাধ্যম"),
      desc: t(
        "Bilingual learning environment fostering strong foundational literacy.",
        "শক্তিশালী ভিত্তি গঠনের জন্য দ্বিভাষিক শিক্ষার পরিবেশ।"
      ),
    },
    {
      icon: Monitor,
      title: t("Smart-Class & Computer Lab", "স্মার্ট-ক্লাস ও কম্পিউটার ল্যাব"),
      desc: t(
        "ICT-enabled classrooms with computer and internet facilities.",
        "কম্পিউটার ও ইন্টারনেট সুবিধাসহ আইসিটি-সমৃদ্ধ শ্রেণিকক্ষ।"
      ),
    },
    {
      icon: Trees,
      title: t("Library & Playground", "গ্রন্থাগার ও খেলার মাঠ"),
      desc: t(
        "Dedicated reading resources and outdoor space for holistic growth.",
        "সার্বিক বিকাশের জন্য গ্রন্থাগার ও খেলার মাঠ।"
      ),
    },
  ];

  const whyChoose = [
    t("Safe, disciplined, and welcoming co-educational campus", "নিরাপদ, সুশৃঙ্খল ও আনন্দদায়ক সহ-শিক্ষা পরিবেশ"),
    t("Balanced focus on academics, values, and co-curricular growth", "পড়াশোনা, মূল্যবোধ ও সহ-পাঠ্যক্রমিক কার্যক্রমের সমন্বয়"),
    t("Transparent digital admission & parent communication", "স্বচ্ছ ডিজিটাল ভর্তি প্রক্রিয়া ও অভিভাবক যোগাযোগ"),
    t("Rooted in Balapara, serving New Cooch Behar families", "বালাপাড়া ও নিউ কোচবিহারের পরিবারগুলোর বিশ্বস্ত প্রতিষ্ঠান"),
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative bg-navy-900 text-white overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900 to-royal-700/80" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-gold-400 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                {t(
                  `Admissions ${INITIAL_SCHOOL_PROFILE.activeSession} • Kamakhyaguri, PIN 736202`,
                  `ভর্তি ${INITIAL_SCHOOL_PROFILE.activeSession} • কামাখ্যাগুড়ি, পিন ৭৩৬২০২`
                )}
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight">
                {t(
                  INITIAL_SCHOOL_PROFILE.taglineEn,
                  INITIAL_SCHOOL_PROFILE.taglineBn
                )}
              </h1>

              <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
                {t(
                  "St. Xavier's School (Kamakhyaguri) is a private unaided, co-educational school in Kamakhyaguri, Alipurduar (PIN 736202), offering Classes I–VIII in English and Bengali medium.",
                  "সেন্ট জেভিয়ার্স স্কুল (কামাখ্যাগুড়ি) আলিপুরদুয়ার জেলার কামাখ্যাগুড়িতে (পিন ৭৩৬২০২) অবস্থিত একটি বেসরকারি সহ-শিক্ষা বিদ্যালয়।"
                )}
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  href="/admissions/apply"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-sm shadow-lg transition-colors"
                >
                  {t("Apply for Admission", "অনলাইন আবেদন করুন")}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 transition-colors"
                >
                  {t("Explore Our School", "বিদ্যালয় সম্পর্কে জানুন")}
                </Link>
              </div>
            </div>

            {/* Campus Photography Placeholder (Replaceable via Admin CMS) */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-navy-800/80 border border-white/15 p-4 shadow-2xl">
                <div className="aspect-[4/3] rounded-xl bg-gradient-to-tr from-navy-950 to-royal-700/50 border border-dashed border-white/25 flex flex-col items-center justify-center text-center p-6">
                  <BookOpen className="w-12 h-12 text-gold-400 mb-3" />
                  <p className="text-sm font-semibold text-white">
                    {t("St. Xavier's School Campus Photo", "বিদ্যালয় প্রাঙ্গণের ছবি")}
                  </p>
                  <p className="text-xs text-slate-300 mt-1">
                    {t(
                      "Upload verified campus photo via Admin → Website CMS",
                      "অ্যাডমিন সিএমএস থেকে বিদ্যালয়ের ছবি আপলোড করুন"
                    )}
                  </p>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                  <div className="bg-white/5 rounded-lg p-2.5">
                    <div className="text-gold-400 font-bold text-sm">I – VIII</div>
                    <div className="text-[11px] text-slate-300">{t("Classes", "শ্রেণি")}</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-2.5">
                    <div className="text-gold-400 font-bold text-sm">EN / BN</div>
                    <div className="text-[11px] text-slate-300">{t("Medium", "মাধ্যম")}</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-2.5">
                    <div className="text-gold-400 font-bold text-sm">2007*</div>
                    <div className="text-[11px] text-slate-300">{t("Est. (Prov.)", "স্থাপিত")}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 1 & 2. SCHOOL INTRODUCTION & EDUCATIONAL PHILOSOPHY */}
        <section className="py-16 bg-warm-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10 items-center">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-royal-700">
                {t("About Our Institution", "আমাদের প্রতিষ্ঠান")}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-navy-900">
                {t(
                  "Nurturing Young Minds in New Cooch Behar",
                  "নিউ কোচবিহারে নবীন মনের বিকাশ"
                )}
              </h2>
              <p className="text-slate-600 leading-relaxed">
                {t(
                  "The Holy Light Academy is dedicated to providing accessible, value-based primary and middle-school education. Our educational philosophy balances conceptual clarity with character formation, respect, and curiosity.",
                  "দ্য হোলি লাইট অ্যাকাডেমি মূল্যবোধ-ভিত্তিক প্রাথমিক ও মাধ্যমিক শিক্ষা প্রদানে প্রতিশ্রুতিবদ্ধ। আমাদের শিক্ষা দর্শন স্পষ্ট ধারণা, চরিত্র গঠন ও কৌতূহলের সমন্বয় ঘটায়।"
                )}
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-royal-700 hover:text-navy-900"
              >
                {t("Read our full story", "বিস্তারিত পড়ুন")}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
              <h3 className="font-bold text-lg text-navy-900">
                {t("Why Choose Our School", "কেন আমাদের বিদ্যালয় বেছে নেবেন")}
              </h3>
              <ul className="space-y-3">
                {whyChoose.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircle2 className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 3 & 5. ACADEMIC PROGRAMME & FACILITIES */}
        <section className="py-16 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-navy-900">
                {t("Academic Highlights & Facilities", "শিক্ষা কার্যক্রম ও সুযোগ-সুবিধা")}
              </h2>
              <p className="text-slate-600 mt-2 text-sm sm:text-base">
                {t(
                  "Designed to support foundational learning, digital literacy, and physical well-being.",
                  "মৌলিক শিক্ষা, ডিজিটাল সাক্ষরতা ও শারীরিক বিকাশের উপযোগী পরিবেশ।"
                )}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {highlights.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="w-11 h-11 rounded-xl bg-navy-900/5 text-royal-700 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-navy-900 mb-2">{item.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. PRINCIPAL'S MESSAGE */}
        <section className="py-16 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-navy-900 text-white rounded-3xl p-8 sm:p-12 grid md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-4 flex flex-col items-center text-center">
                <div className="w-28 h-28 rounded-full bg-navy-800 border-2 border-gold-400 flex items-center justify-center text-gold-400 mb-3">
                  <ShieldCheck className="w-12 h-12" />
                </div>
                <div className="font-bold text-sm">{INITIAL_SCHOOL_PROFILE.principalName}</div>
                <div className="text-xs text-slate-400 mt-1">
                  {t("The Holy Light Academy", "দ্য হোলি লাইট অ্যাকাডেমি")}
                </div>
              </div>
              <div className="md:col-span-8 space-y-4">
                <span className="text-xs font-bold uppercase tracking-wider text-gold-400">
                  {t("Principal's Message", "অধ্যক্ষের বার্তা")}
                </span>
                <blockquote className="text-base sm:text-lg text-slate-100 leading-relaxed italic">
                  “{t(INITIAL_SCHOOL_PROFILE.principalMessageEn, INITIAL_SCHOOL_PROFILE.principalMessageBn)}”
                </blockquote>
              </div>
            </div>
          </div>
        </section>

        {/* 7. CAMPUS GALLERY PREVIEW */}
        <section className="py-16 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-royal-700">
                  {t("Campus Life", "ক্যাম্পাস জীবন")}
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 mt-1">
                  {t("Moments at The Holy Light Academy", "দ্য হোলি লাইট অ্যাকাডেমির কিছু মুহূর্ত")}
                </h2>
              </div>
              <Link href="/gallery" className="text-sm font-semibold text-royal-700 hover:text-navy-900">
                {t("View Full Gallery →", "সম্পূর্ণ গ্যালারি দেখুন →")}
              </Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { src: "/images/campus-assembly.jpg", title: t("Morning Assembly & Flag Hoisting", "প্রাত্যহিক সমাবেশ") },
                { src: "/images/investiture-ceremony.jpg", title: t("Investiture Ceremony 2026", "ইনভেস্টিচার অনুষ্ঠান ২০২৬") },
                { src: "/images/sports-students.jpg", title: t("Sports & Playground", "খেলাধুলা ও মাঠ") },
                { src: "/images/cultural-dance.jpg", title: t("Annual Cultural Programme", "বার্ষিক সাংস্কৃতিক অনুষ্ঠান") },
              ].map((img) => (
                <Link key={img.src} href="/gallery" className="group rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-sm">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={img.src} alt={img.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <div className="p-3 text-xs font-semibold text-navy-900 truncate">{img.title}</div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 8 & 9. ADMISSION INFORMATION & PARENT ENQUIRY CTA */}
        <section className="py-16 bg-warm-white border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-royal-700">
                <Calendar className="w-4 h-4" />
                {t(`Academic Session ${INITIAL_SCHOOL_PROFILE.activeSession}`, `শিক্ষাবর্ষ ${INITIAL_SCHOOL_PROFILE.activeSession}`)}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-navy-900">
                {t("Ready to Begin Your Child's Journey?", "আপনার সন্তানের শিক্ষাজীবন শুরু করতে প্রস্তুত?")}
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                {t(
                  "Submit an online admission enquiry, complete the multi-step application form, or track an existing application.",
                  "অনলাইন ভর্তির অনুসন্ধান জমা দিন, আবেদনপত্র পূরণ করুন অথবা আপনার আবেদনের বর্তমান অবস্থা দেখুন।"
                )}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/admissions/enquire"
                className="px-5 py-3 rounded-xl border border-navy-900 text-navy-900 font-semibold text-sm hover:bg-navy-900 hover:text-white transition-colors"
              >
                {t("Make an Enquiry", "অনুসন্ধান করুন")}
              </Link>
              <Link
                href="/admissions/apply"
                className="px-6 py-3 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-sm shadow-sm transition-colors"
              >
                {t("Apply Online", "অনলাইন আবেদন")}
              </Link>
            </div>
          </div>
        </section>

        {/* 10. CONTACT BAR */}
        <section className="py-8 bg-surface border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4 text-sm text-slate-700">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-royal-700" />
              <span>Kamakhyaguri &amp; Uttar Kamakhyaguri, Alipurduar, West Bengal – 736202</span>
            </div>
            <Link href="/contact" className="font-semibold text-royal-700 hover:underline">
              {t("View Contact Details & Directions →", "যোগাযোগ ও দিকনির্দেশনা দেখুন →")}
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
