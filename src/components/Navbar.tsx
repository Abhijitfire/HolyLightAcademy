"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, Globe, GraduationCap } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();

  const navLinks = [
    { href: "/", label: t("Home", "হোম") },
    { href: "/about", label: t("About Us", "আমাদের সম্পর্কে") },
    { href: "/academics", label: t("Academics", "শিক্ষা কার্যক্রম") },
    { href: "/facilities", label: t("Facilities", "সুযোগ-সুবিধা") },
    { href: "/faculty", label: t("Faculty", "শিক্ষকমণ্ডলী") },
    { href: "/gallery", label: t("Gallery", "গ্যালারি") },
    { href: "/contact", label: t("Contact", "যোগাযোগ") },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo & School Name */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-navy-900 text-gold-400 flex items-center justify-center shadow-sm group-hover:bg-royal-700 transition-colors">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <div className="font-bold text-navy-900 text-base md:text-lg leading-tight">
                {t("Kamakhyaguri Mission High School", "কামাখ্যাগুড়ি মিশন হাই স্কুল")}
              </div>
              <div className="text-xs text-slate-500">
                {t("Kamakhyaguri, PIN 736202", "কামাখ্যাগুড়ি, পিন ৭৩৬২০২")}
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-700 hover:text-navy-900 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => setLang(lang === "en" ? "bn" : "en")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-navy-900 hover:bg-slate-50 transition-colors cursor-pointer"
              aria-label="Switch Language"
            >
              <Globe className="w-3.5 h-3.5 text-royal-700" />
              {lang === "en" ? "বাংলা" : "English"}
            </button>
            <Link
              href="/admissions/track"
              className="text-sm font-medium text-royal-700 hover:text-navy-900 px-2"
            >
              {t("Track", "স্ট্যাটাস")}
            </Link>
            <Link
              href="/admissions"
              className="px-4 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold text-sm shadow-sm transition-colors"
            >
              {t("Apply for Admission", "ভর্তির আবেদন")}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setLang(lang === "en" ? "bn" : "en")}
              className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-navy-900"
            >
              {lang === "en" ? "বাংলা" : "EN"}
            </button>
            <button
              onClick={() => setOpen(!open)}
              className="p-2 rounded-lg text-navy-900 hover:bg-slate-100"
              aria-label="Toggle Menu"
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
            <Link
              href="/admissions/track"
              onClick={() => setOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-royal-700 hover:bg-slate-50"
            >
              {t("Track Application", "আবেদনের অবস্থা দেখুন")}
            </Link>
            <Link
              href="/admissions"
              onClick={() => setOpen(false)}
              className="block text-center px-4 py-2.5 rounded-xl bg-gold-500 text-navy-950 font-semibold text-sm"
            >
              {t("Apply for Admission", "ভর্তির আবেদন")}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
