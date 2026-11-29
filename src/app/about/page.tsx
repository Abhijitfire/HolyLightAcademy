"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/components/LanguageProvider";
import { INITIAL_SCHOOL_PROFILE } from "@/lib/store";
import { Shield, Target, Compass, HeartHandshake } from "lucide-react";

export default function AboutPage() {
  const { t } = useLanguage();

  const values = [
    { icon: Shield, title: t("Integrity", "সততা"), desc: t("Honesty and responsibility in all actions.", "সকল কাজে সততা ও দায়িত্বশীলতা।") },
    { icon: Target, title: t("Academic Discipline", "শিক্ষাগত শৃঙ্খলা"), desc: t("Consistent effort and curiosity.", "নিয়মিত অধ্যবসায় ও জানার আগ্রহ।") },
    { icon: Compass, title: t("Respect", "শ্রদ্ধাশীলতা"), desc: t("Respect for teachers, peers, and community.", "শিক্ষক, সহপাঠী ও সমাজের প্রতি শ্রদ্ধা।") },
    { icon: HeartHandshake, title: t("Inclusivity", "অন্তর্ভুক্তি"), desc: t("Welcoming environment for every child.", "প্রতিটি শিশুর জন্য সহায়ক পরিবেশ।") },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full space-y-12">
        <div className="space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-royal-700">
            {t("About Us", "আমাদের সম্পর্কে")}
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-navy-900">
            {t("The Holy Light Academy", "দ্য হোলি লাইট অ্যাকাডেমি")}
          </h1>
          <p className="text-slate-600 leading-relaxed">
            {t(
              `Located in Balapara, New Cooch Behar, West Bengal, The Holy Light Academy is a private unaided, co-educational school (Established: ${INITIAL_SCHOOL_PROFILE.establishedYear}) serving students from Class I to Class VIII in both English and Bengali medium.`,
              `বালাপাড়া, নিউ কোচবিহার, পশ্চিমবঙ্গে অবস্থিত দ্য হোলি লাইট অ্যাকাডেমি একটি বেসরকারি সহ-শিক্ষা বিদ্যালয়, যেখানে ইংরেজি ও বাংলা মাধ্যমে প্রথম থেকে অষ্টম শ্রেণি পর্যন্ত পাঠদান করা হয়।`
            )}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <h2 className="font-bold text-xl text-navy-900">{t("Our Vision", "আমাদের লক্ষ্য")}</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {t(
                "To build a strong educational foundation where every student grows intellectually, morally, and socially.",
                "একটি শক্তিশালী শিক্ষার ভিত্তি গড়ে তোলা যেখানে প্রতিটি শিক্ষার্থী বৌদ্ধিক, নৈতিক ও সামাজিকভাবে বিকশিত হয়।"
              )}
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <h2 className="font-bold text-xl text-navy-900">{t("Our Mission", "আমাদের উদ্দেশ্য")}</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {t(
                "To deliver structured, student-centered teaching supported by modern ICT tools, library resources, and value education.",
                "আধুনিক আইসিটি সরঞ্জাম, গ্রন্থাগার ও মূল্যবোধ শিক্ষার মাধ্যমে সুসংগঠিত ও শিক্ষার্থী-কেন্দ্রিক পাঠদান।"
              )}
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-navy-900">{t("Institutional Values", "প্রতিষ্ঠানের মূল্যবোধ")}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <div key={i} className="bg-white p-5 rounded-2xl border border-slate-200 space-y-2">
                  <Icon className="w-6 h-6 text-gold-500" />
                  <h3 className="font-bold text-navy-900 text-sm">{v.title}</h3>
                  <p className="text-xs text-slate-600">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
