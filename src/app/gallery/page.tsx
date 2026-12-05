"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/components/LanguageProvider";
import { X } from "lucide-react";

const CATEGORIES = ["All", "School Events", "Annual Functions", "Sports", "Celebrations"];

const GALLERY_ITEMS = [
  { src: "/images/campus-ground.jpg", title: "School Campus & Playground", category: "School Events" },
  { src: "/images/campus-gate.jpg", title: "School Entrance Gate", category: "School Events" },
  { src: "/images/campus-flag.jpg", title: "Flag Hoisting & Assembly", category: "Celebrations" },
  { src: "/images/hero-annual-day.jpg", title: "Annual Day & Pre-Christmas Celebration", category: "Annual Functions" },
  { src: "/images/investiture-ceremony.jpg", title: "Investiture Ceremony 2026", category: "School Events" },
  { src: "/images/campus-assembly.jpg", title: "Campus Flag Hoisting & Assembly", category: "Celebrations" },
  { src: "/images/sports-students.jpg", title: "Students in Sports Uniform on Playground", category: "Sports" },
  { src: "/images/sports-inauguration.jpg", title: "Inter-House Sports Inauguration", category: "Sports" },
  { src: "/images/cultural-dance.jpg", title: "Annual Cultural Dance Performance", category: "Annual Functions" },
  { src: "/images/baal-kala-utsav.webp", title: "Baal Kala Utsav Celebration", category: "Celebrations" },
  { src: "/images/diwali-celebration.jpg", title: "Diwali Celebration", category: "Celebrations" },
  { src: "/images/school-event-stage.jpg", title: "Official Stage & Felicitation Ceremony", category: "School Events" },
];

export default function GalleryPage() {
  const { t } = useLanguage();
  const [active, setActive] = useState("All");
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(null);

  const filtered = active === "All" ? GALLERY_ITEMS : GALLERY_ITEMS.filter((i) => i.category === active);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full space-y-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-royal-700">
            {t("Campus Gallery", "ক্যাম্পাস গ্যালারি")}
          </span>
          <h1 className="text-3xl font-bold text-navy-900 mt-1">
            {t("Life at The Holy Light Academy", "দ্য হোলি লাইট অ্যাকাডেমির মুহূর্তসমূহ")}
          </h1>
          <p className="text-slate-600 text-sm mt-2">
            {t(
              "Photographs are published only after parent/guardian consent verification.",
              "অভিভাবকের সম্মতি যাচাইয়ের পরই শিক্ষার্থীদের ছবি প্রকাশ করা হয়।"
            )}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                active === cat
                  ? "bg-navy-900 text-white"
                  : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <button
              key={item.src}
              onClick={() => setLightbox({ src: item.src, title: item.title })}
              className="group text-left bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <div className="text-[11px] font-semibold text-royal-700 uppercase tracking-wider">{item.category}</div>
                <div className="font-bold text-sm text-navy-900 mt-0.5">{item.title}</div>
              </div>
            </button>
          ))}
        </div>
      </main>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-3 right-3 p-2 rounded-full bg-black/60 text-white hover:bg-black cursor-pointer"
              aria-label="Close Lightbox"
            >
              <X className="w-5 h-5" />
            </button>
            <img src={lightbox.src} alt={lightbox.title} className="w-full max-h-[75vh] object-contain bg-black" />
            <div className="p-4 text-sm font-bold text-navy-900">{lightbox.title}</div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
