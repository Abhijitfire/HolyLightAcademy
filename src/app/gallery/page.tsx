"use client";

import React, { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/components/LanguageProvider";
import { GalleryPhoto, loadGalleryPhotos } from "@/lib/store";
import { X, Sparkles, Palette, Music, BookOpen, TreePine, PartyPopper } from "lucide-react";

const CATEGORIES = ["All", "Classroom", "Activities", "Sports", "Celebrations", "Events", "Campus"];

const GALLERY_ITEMS = [
  {
    id: "g1",
    title: "Playgroup Storytelling Corner (Demo)",
    category: "Classroom",
    bg: "from-sunshine/40 to-coral/20",
    icon: BookOpen,
  },
  {
    id: "g2",
    title: "Art & Colour Exploration (Demo)",
    category: "Activities",
    bg: "from-coral/30 to-lavender/30",
    icon: Palette,
  },
  {
    id: "g3",
    title: "Music & Rhyme Time (Demo)",
    category: "Activities",
    bg: "from-sky/30 to-mint/30",
    icon: Music,
  },
  {
    id: "g4",
    title: "Annual Preschool Celebration (Demo)",
    category: "Celebrations",
    bg: "from-lavender/40 to-sunshine/30",
    icon: PartyPopper,
  },
  {
    id: "g5",
    title: "Outdoor Learning Garden (Demo)",
    category: "Campus",
    bg: "from-mint/40 to-sky/25",
    icon: TreePine,
  },
  {
    id: "g6",
    title: "Parents' Orientation Day (Demo)",
    category: "Events",
    bg: "from-sunshine/30 to-sky/30",
    icon: Sparkles,
  },
];

export default function GalleryPage() {
  const { t } = useLanguage();
  const [active, setActive] = useState("All");
  const [uploaded, setUploaded] = useState<GalleryPhoto[]>([]);
  const [lightbox, setLightbox] = useState<{ title: string; category: string; imageUrl?: string; icon?: React.ElementType; bg?: string } | null>(null);

  useEffect(() => {
    setUploaded(loadGalleryPhotos());
    const onStorage = () => setUploaded(loadGalleryPhotos());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const filteredDemo = active === "All" ? GALLERY_ITEMS : GALLERY_ITEMS.filter((i) => i.category === active);
  const filteredUploaded = active === "All" ? uploaded : uploaded.filter((i) => i.category === active);

  return (
    <div className="min-h-screen flex flex-col bg-warm-cream">
      <Navbar />
      <main className="flex-1 py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full space-y-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-coral">
            {t("Campus Gallery", "ক্যাম্পাস গ্যালারি")}
          </span>
          <h1 className="text-3xl font-bold text-dark-text mt-1">
            {t("Life at Kidzee Alipurduar", "কিডজি আলিপুরদুয়ারের মুহূর্তসমূহ")}
          </h1>
          <p className="text-slate-600 text-sm mt-2">
            {t(
              "Demo gallery placeholders — center administrators can upload verified campus & activity photos via Admin → Website CMS.",
              "ডেমো গ্যালারি — অ্যাডমিন সিএমএস থেকে অনুমোদিত ছবি আপলোড করা যাবে।"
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
                  ? "bg-dark-text text-white"
                  : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredUploaded.map((item) => (
            <button
              key={item.id}
              onClick={() => setLightbox({ title: item.title, category: item.category, imageUrl: item.imageUrl })}
              className="group text-left bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all cursor-pointer"
            >
              <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="p-4">
                <div className="text-[11px] font-bold text-coral uppercase tracking-wider">{item.category}</div>
                <div className="font-bold text-sm text-dark-text mt-0.5">{item.title}</div>
              </div>
            </button>
          ))}
          {filteredDemo.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setLightbox(item)}
                className="group text-left bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all cursor-pointer"
              >
                <div className={`aspect-[4/3] bg-gradient-to-br ${item.bg} flex flex-col items-center justify-center p-6`}>
                  <Icon className="w-12 h-12 text-dark-text/80 group-hover:scale-110 transition-transform" />
                  <span className="mt-2 text-[11px] font-semibold text-dark-text/70">Kidzee Alipurduar</span>
                </div>
                <div className="p-4">
                  <div className="text-[11px] font-bold text-coral uppercase tracking-wider">{item.category}</div>
                  <div className="font-bold text-sm text-dark-text mt-0.5">{item.title}</div>
                </div>
              </button>
            );
          })}
        </div>
      </main>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div className="relative max-w-lg w-full bg-white rounded-3xl overflow-hidden shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-3 right-3 p-2 rounded-full bg-black/60 text-white hover:bg-black cursor-pointer"
              aria-label="Close Lightbox"
            >
              <X className="w-5 h-5" />
            </button>
            {lightbox.imageUrl ? (
              <img src={lightbox.imageUrl} alt={lightbox.title} className="w-full max-h-[70vh] object-contain bg-black" />
            ) : (
              <div className={`aspect-[4/3] bg-gradient-to-br ${lightbox.bg} flex flex-col items-center justify-center p-8`}>
                {lightbox.icon && <lightbox.icon className="w-16 h-16 text-dark-text" />}
              </div>
            )}
            <div className="p-5">
              <div className="text-xs font-bold text-coral uppercase">{lightbox.category}</div>
              <div className="text-base font-bold text-dark-text mt-1">{lightbox.title}</div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
