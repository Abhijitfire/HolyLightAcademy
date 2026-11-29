"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/components/LanguageProvider";
import { BookOpen, Monitor, Trees, Wifi, Presentation } from "lucide-react";

export default function FacilitiesPage() {
  const { t } = useLanguage();

  const facilities = [
    {
      icon: Presentation,
      title: t("Classrooms & Smart-Class / ICT", "শ্রেণিকক্ষ ও স্মার্ট-ক্লাস / আইসিটি"),
      desc: t("Well-ventilated classrooms with smart-class / ICT learning support.", "পর্যাপ্ত আলো-বাতাসযুক্ত শ্রেণিকক্ষ ও স্মার্ট-ক্লাস/আইসিটি সুবিধা।"),
    },
    {
      icon: BookOpen,
      title: t("School Library", "বিদ্যালয় গ্রন্থাগার"),
      desc: t("Age-appropriate books and reading resources for primary and middle-school students.", "প্রাথমিক ও মাধ্যমিক শিক্ষার্থীদের উপযোগী বই ও পাঠ্যসামগ্রী।"),
    },
    {
      icon: Monitor,
      title: t("Computer & Internet Facility", "কম্পিউটার ও ইন্টারনেট সুবিধা"),
      desc: t("Dedicated computer learning with internet connectivity.", "ইন্টারনেট সংযোগসহ কম্পিউটার শিক্ষার ব্যবস্থা।"),
    },
    {
      icon: Trees,
      title: t("Playground", "খেলার মাঠ"),
      desc: t("Outdoor playground for physical education, sports, and morning assemblies.", "শারীরিক শিক্ষা, খেলাধুলা ও প্রাত্যহিক সমাবেশের জন্য খেলার মাঠ।"),
    },
    {
      icon: Wifi,
      title: t("Digital Administration", "ডিজিটাল প্রশাসন"),
      desc: t("Online admission enquiries, application tracking, and digital records.", "অনলাইন ভর্তি অনুসন্ধান, আবেদন ট্র্যাকিং ও ডিজিটাল নথিপত্র।"),
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full space-y-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-royal-700">
            {t("Campus Facilities", "ক্যাম্পাস সুবিধা")}
          </span>
          <h1 className="text-3xl font-bold text-navy-900 mt-1">
            {t("Facilities at The Holy Light Academy", "দ্য হোলি লাইট অ্যাকাডেমির সুযোগ-সুবিধা")}
          </h1>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
                <div className="w-11 h-11 rounded-xl bg-navy-900/5 text-royal-700 flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </div>
                <h2 className="font-bold text-navy-900">{f.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </main>
      <Footer />
    </div>
  );
}
