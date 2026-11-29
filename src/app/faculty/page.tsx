"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/components/LanguageProvider";
import { Users } from "lucide-react";

export default function FacultyPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full space-y-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-royal-700">
            {t("Faculty Directory", "শিক্ষকমণ্ডলী")}
          </span>
          <h1 className="text-3xl font-bold text-navy-900 mt-1">
            {t("Our Teachers & Academic Staff", "আমাদের শিক্ষক ও শিক্ষাকর্মীবৃন্দ")}
          </h1>
          <p className="text-slate-600 text-sm mt-2">
            {t(
              "Only verified and school-approved faculty profiles are published here.",
              "কেবল বিদ্যালয় কর্তৃক অনুমোদিত শিক্ষকদের তথ্য এখানে প্রকাশিত হয়।"
            )}
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-surface text-royal-700 flex items-center justify-center mx-auto">
            <Users className="w-6 h-6" />
          </div>
          <h2 className="font-bold text-navy-900">
            {t("Faculty Profiles Pending School Approval", "শিক্ষকদের তথ্য প্রকাশের অপেক্ষায়")}
          </h2>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            {t(
              "Administrators can add and publish approved teacher profiles (photo, designation, subject, qualification) from the Admin CMS.",
              "অ্যাডমিন সিএমএস থেকে অনুমোদিত শিক্ষকদের প্রোফাইল যুক্ত ও প্রকাশ করা যাবে।"
            )}
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
