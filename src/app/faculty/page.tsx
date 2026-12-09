"use client";

import React, { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/components/LanguageProvider";
import { FacultyMember, loadFaculty } from "@/lib/store";
import { Users } from "lucide-react";

export default function FacultyPage() {
  const { t } = useLanguage();
  const [faculty, setFaculty] = useState<FacultyMember[]>([]);

  useEffect(() => {
    setFaculty(loadFaculty().filter((f) => f.isPublished));
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-warm-cream">
      <Navbar />
      <main className="flex-1 py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full space-y-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-coral">
            {t("Faculty Directory", "শিক্ষকমণ্ডলী")}
          </span>
          <h1 className="text-3xl font-bold text-dark-text mt-1">
            {t("Our Educators & Staff", "আমাদের শিক্ষিকা ও কর্মীবৃন্দ")}
          </h1>
          <p className="text-slate-600 text-sm mt-2">
            {t(
              "Only verified and center-approved educator profiles are published here.",
              "কেবল কেন্দ্র কর্তৃক অনুমোদিত শিক্ষিকাদের তথ্য এখানে প্রকাশিত হয়।"
            )}
          </p>
        </div>

        {faculty.length === 0 ? (
          <div className="bg-white rounded-3xl border border-dashed border-slate-300 p-12 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-warm-cream text-coral flex items-center justify-center mx-auto">
              <Users className="w-6 h-6" />
            </div>
            <h2 className="font-bold text-dark-text">
              {t("Faculty Profiles Pending Approval", "শিক্ষিকাদের তথ্য প্রকাশের অপেক্ষায়")}
            </h2>
            <p className="text-sm text-slate-500 max-w-md mx-auto">
              {t(
                "Administrators can add and publish approved educator profiles from Admin → Website CMS.",
                "অ্যাডমিন সিএমএস থেকে অনুমোদিত শিক্ষিকাদের প্রোফাইল যুক্ত ও প্রকাশ করা যাবে।"
              )}
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {faculty.map((f) => (
              <div key={f.id} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3">
                {f.photoUrl ? (
                  <img src={f.photoUrl} alt={f.name} className="w-20 h-20 rounded-2xl object-cover" />
                ) : (
                  <div className="w-20 h-20 rounded-2xl bg-sunshine/30 flex items-center justify-center text-dark-text font-bold text-xl">
                    {f.name.charAt(0)}
                  </div>
                )}
                <div>
                  <h2 className="font-bold text-lg text-dark-text">{f.name}</h2>
                  <div className="text-xs font-semibold text-coral">{f.designation}</div>
                </div>
                {f.subject && <div className="text-xs text-slate-600">Area: {f.subject}</div>}
                {f.qualification && <div className="text-xs text-slate-500">Qualification: {f.qualification}</div>}
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
