"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  Calendar,
  Compass,
  Lightbulb,
  Sprout,
  Palette,
  Music,
  TreePine,
  BookOpen,
  Calculator,
  Clock,
  Quote,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { useLanguage } from "@/components/LanguageProvider";

const GARDEN_SPOTS = [
  {
    id: "alphabet",
    title: "Alphabet Tree",
    icon: BookOpen,
    color: "bg-sunshine/30 border-sunshine text-dark-text",
    desc: "Letters, phonics, storytelling, and early language confidence.",
  },
  {
    id: "number",
    title: "Number House",
    icon: Calculator,
    color: "bg-sky/30 border-sky text-dark-text",
    desc: "Playful counting, shapes, patterns, and early numeracy.",
  },
  {
    id: "colour",
    title: "Colour Garden",
    icon: Palette,
    color: "bg-coral/25 border-coral text-dark-text",
    desc: "Colours, textures, sensory play, and visual creativity.",
  },
  {
    id: "nature",
    title: "Nature Corner",
    icon: TreePine,
    color: "bg-mint/40 border-mint text-dark-text",
    desc: "Environmental discovery, plants, seasons, and curiosity.",
  },
  {
    id: "art",
    title: "Art Station",
    icon: Sparkles,
    color: "bg-lavender/40 border-lavender text-dark-text",
    desc: "Drawing, clay modelling, craft, and fine motor skills.",
  },
  {
    id: "music",
    title: "Music Corner",
    icon: Music,
    color: "bg-sunshine/25 border-sunshine text-dark-text",
    desc: "Rhythm, rhymes, movement, and joyful expression.",
  },
];

export default function HomePage() {
  const { t } = useLanguage();
  const [activeSpot, setActiveSpot] = useState(GARDEN_SPOTS[0]);

  const programmes = [
    {
      name: "Playgroup",
      age: "Age eligibility: To be confirmed by center",
      bg: "bg-sunshine/20 border-sunshine/60",
      objectives: "Sensory play, social comfort, motor skills, and joyful routines.",
    },
    {
      name: "Nursery",
      age: "Age eligibility: To be confirmed by center",
      bg: "bg-sky/20 border-sky/60",
      objectives: "Phonics readiness, pre-writing, number awareness, and creative expression.",
    },
    {
      name: "Kindergarten (LKG & UKG)",
      age: "Age eligibility: To be confirmed by center",
      bg: "bg-mint/25 border-mint/70",
      objectives: "Early reading, foundational numeracy, communication, and school readiness.",
    },
  ];

  const schedule = [
    { time: "Morning (Editable)", title: "Welcome & Circle Time", desc: "Warm greetings, rhymes, and sharing." },
    { time: "Mid-Morning", title: "Learning & Creative Play", desc: "Hands-on phonics, numbers, and art." },
    { time: "Break", title: "Snack & Outdoor Play", desc: "Healthy habits and motor skill games." },
    { time: "Afternoon", title: "Storytime & Goodbye", desc: "Stories, reflection, and happy goodbyes." },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-warm-cream">
      <Navbar />

      <main className="flex-1">
        {/* 3D-INSPIRED PRESCHOOL HERO */}
        <section className="relative overflow-hidden bg-gradient-to-b from-sky/20 via-warm-cream to-warm-cream py-14 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sunshine/40 border border-sunshine text-dark-text text-xs font-bold tracking-wide">
                <Sparkles className="w-3.5 h-3.5 text-coral" />
                {t("WELCOME TO A WORLD OF POSSIBILITIES", "সম্ভাবনার এক নতুন জগতে স্বাগতম")}
              </div>

              <h1 className="text-4xl sm:text-5xl font-bold text-dark-text leading-tight">
                {t("Little Steps Today. Big Dreams Tomorrow.", "আজকের ছোট পদক্ষেপ। আগামীর বড় স্বপ্ন।")}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                {t(
                  "Every child has a wonderful story to tell. Discover a joyful learning environment where curiosity, creativity and confidence grow together.",
                  "প্রতিটি শিশুর বলার মতো একটি সুন্দর গল্প আছে। এমন এক আনন্দময় শিক্ষার পরিবেশ আবিষ্কার করুন যেখানে কৌতূহল, সৃজনশীলতা ও আত্মবিশ্বাস একসাথে বেড়ে ওঠে।"
                )}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/admissions/enquire"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-coral hover:bg-coral/90 text-white font-bold text-sm shadow-md hover:-translate-y-0.5 transition-all"
                >
                  {t("Explore Admissions", "ভর্তি সম্পর্কে জানুন")}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/admissions/visit"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-dark-text border-2 border-sky font-bold text-sm shadow-sm hover:-translate-y-0.5 transition-all"
                >
                  <Calendar className="w-4 h-4 text-sky" />
                  {t("Book a School Visit", "ক্যাম্পাস ভিজিট বুক করুন")}
                </Link>
              </div>
            </div>

            {/* Layered 3D-Style Miniature Learning Garden Illustration */}
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl bg-white border-2 border-sunshine/60 p-6 shadow-xl">
                <div className="grid grid-cols-3 gap-3">
                  <div className="animate-float rounded-2xl bg-sunshine/30 p-4 text-center">
                    <div className="text-2xl font-bold text-dark-text">A B C</div>
                    <div className="text-xs text-slate-600 mt-1">Language</div>
                  </div>
                  <div className="animate-float rounded-2xl bg-sky/30 p-4 text-center" style={{ animationDelay: "0.6s" }}>
                    <div className="text-2xl font-bold text-dark-text">1 2 3</div>
                    <div className="text-xs text-slate-600 mt-1">Numeracy</div>
                  </div>
                  <div className="animate-float rounded-2xl bg-mint/40 p-4 text-center" style={{ animationDelay: "1.2s" }}>
                    <div className="text-2xl font-bold text-dark-text">🎨 🎵</div>
                    <div className="text-xs text-slate-600 mt-1">Creativity</div>
                  </div>
                </div>
                <div className="mt-4 rounded-2xl bg-gradient-to-r from-lavender/30 via-sky/20 to-mint/30 p-5 text-center border border-slate-100">
                  <div className="font-bold text-dark-text text-base">
                    {t("Kidzee Alipurduar • Learning Garden", "কিডজি আলিপুরদুয়ার • লার্নিং গার্ডেন")}
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    {t(
                      "Playgroup • Nursery • Kindergarten (Subject to Center Confirmation)",
                      "প্লেগ্রুপ • নার্সারি • কিন্ডারগার্টেন"
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION A: WELCOME TO KIDZEE */}
        <section className="py-14 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h2 className="text-3xl font-bold text-dark-text">
                {t("Where Every Little Mind Shines.", "যেখানে প্রতিটি ছোট মন উজ্জ্বল হয়।")}
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                {t(
                  "A warm, child-centric preschool concept in Alipurduar designed around curiosity, safety, and joyful early learning.",
                  "আলিপুরদুয়ারে শিশুদের কৌতূহল, নিরাপত্তা ও আনন্দময় প্রারম্ভিক শিক্ষাকে কেন্দ্র করে তৈরি একটি আধুনিক প্রিস্কুল।"
                )}
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { icon: Compass, title: "Explore", bg: "bg-sky/20", desc: "Hands-on discovery in a safe, welcoming space." },
                { icon: Lightbulb, title: "Discover", bg: "bg-sunshine/25", desc: "Playful activities that spark natural curiosity." },
                { icon: Sprout, title: "Grow", bg: "bg-mint/30", desc: "Confidence, social skills, and school readiness." },
              ].map((v) => {
                const Icon = v.icon;
                return (
                  <div key={v.title} className="rounded-3xl p-6 bg-warm-cream border border-slate-200/80 hover:-translate-y-1 transition-transform">
                    <div className={`w-12 h-12 rounded-2xl ${v.bg} flex items-center justify-center mb-4`}>
                      <Icon className="w-6 h-6 text-dark-text" />
                    </div>
                    <h3 className="text-lg font-bold text-dark-text">{v.title}</h3>
                    <p className="text-sm text-slate-600 mt-1">{v.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION B: LEARNING JOURNEY */}
        <section className="py-14 bg-warm-cream">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-3xl font-bold text-dark-text">{t("Our Learning Journey", "আমাদের শিক্ষার যাত্রা")}</h2>
                <p className="text-sm text-slate-600 mt-1">{t("Proposed preschool programmes (editable by center management).", "প্রস্তাবিত প্রিস্কুল প্রোগ্রাম।")}</p>
              </div>
              <Link href="/programmes" className="text-sm font-bold text-coral hover:underline">
                {t("View All Programmes →", "সব প্রোগ্রাম দেখুন →")}
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {programmes.map((p) => (
                <div key={p.name} className={`rounded-3xl p-6 border-2 ${p.bg} space-y-3`}>
                  <h3 className="text-xl font-bold text-dark-text">{p.name}</h3>
                  <div className="text-xs font-semibold text-slate-600">{p.age}</div>
                  <p className="text-sm text-slate-700">{p.objectives}</p>
                  <Link href="/admissions/enquire" className="inline-block text-xs font-bold text-dark-text underline pt-2">
                    Enquire Now →
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION D: INTERACTIVE LEARNING GARDEN */}
        <section className="py-14 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold text-dark-text">{t("Interactive Learning Garden", "ইন্টারঅ্যাক্টিভ লার্নিং গার্ডেন")}</h2>
              <p className="text-sm text-slate-600 mt-1">Click any corner below to explore how children learn through play.</p>
            </div>
            <div className="grid lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
                {GARDEN_SPOTS.map((spot) => {
                  const Icon = spot.icon;
                  const isActive = activeSpot.id === spot.id;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveSpot(spot)}
                      className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                        isActive ? `${spot.color} shadow-md scale-[1.02]` : "bg-warm-cream border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <Icon className="w-6 h-6 mb-2" />
                      <div className="font-bold text-sm">{spot.title}</div>
                    </button>
                  );
                })}
              </div>
              <div className="lg:col-span-5 rounded-3xl p-8 bg-warm-cream border-2 border-sunshine/60 space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-coral">Selected Learning Corner</span>
                <h3 className="text-2xl font-bold text-dark-text">{activeSpot.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{activeSpot.desc}</p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION E: A DAY AT SCHOOL */}
        <section className="py-14 bg-warm-cream">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-dark-text">{t("A Day at School (Sample Schedule)", "বিদ্যালয়ে একটি দিন")}</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {schedule.map((item) => (
                <div key={item.title} className="bg-white rounded-2xl p-5 border border-slate-200 space-y-2">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-coral">
                    <Clock className="w-3.5 h-3.5" />
                    {item.time}
                  </div>
                  <h3 className="font-bold text-dark-text text-base">{item.title}</h3>
                  <p className="text-xs text-slate-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION G: SAMPLE TESTIMONIALS */}
        <section className="py-14 bg-white">
          <div className="max-w-4xl mx-auto px-4 text-center space-y-4">
            <Quote className="w-8 h-8 text-sunshine mx-auto" />
            <p className="text-base sm:text-lg italic text-slate-700">
              “Sample Parent Testimonial (Demo Mode): Verified parent testimonials can be added and published from the Admin Dashboard.”
            </p>
            <div className="text-xs font-bold text-slate-500">— Parent Feedback Placeholder</div>
          </div>
        </section>

        {/* SECTION H: ADMISSION CTA */}
        <section className="py-14 bg-gradient-to-r from-sunshine/30 via-coral/15 to-sky/25">
          <div className="max-w-5xl mx-auto px-4 text-center space-y-5">
            <h2 className="text-3xl font-bold text-dark-text">
              {t("Ready to Begin Your Child's Learning Journey?", "আপনার সন্তানের শিক্ষাজীবন শুরু করতে প্রস্তুত?")}
            </h2>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/admissions/enquire" className="px-6 py-3.5 rounded-2xl bg-coral text-white font-bold text-sm shadow-md">
                {t("Enquire for Admission", "ভর্তির অনুসন্ধান করুন")}
              </Link>
              <Link href="/admissions/visit" className="px-6 py-3.5 rounded-2xl bg-white text-dark-text border border-slate-300 font-bold text-sm">
                {t("Book a School Visit", "ক্যাম্পাস ভিজিট বুক করুন")}
              </Link>
            </div>
          </div>
        </section>
      </main>

      <WhatsAppButton />
      <Footer />
    </div>
  );
}
