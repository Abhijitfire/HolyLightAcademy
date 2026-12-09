"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CONFIGURABLE_CLASSES } from "@/lib/store";

export default function ProgrammesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-warm-cream">
      <Navbar />
      <main className="flex-1 py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-dark-text">Preschool Programmes</h1>
          <p className="text-sm text-slate-600 mt-1">
            Age eligibility and programme availability are configurable by Kidzee Alipurduar management.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 gap-6">
          {CONFIGURABLE_CLASSES.map((prog) => (
            <div key={prog} className="bg-white rounded-3xl p-6 border border-slate-200 space-y-3">
              <h2 className="text-xl font-bold text-dark-text">{prog}</h2>
              <p className="text-xs font-semibold text-coral">Age Eligibility: To be confirmed by center</p>
              <p className="text-sm text-slate-600">
                Play-based learning, social-emotional growth, early literacy, and creative exploration.
              </p>
              <Link href="/admissions/enquire" className="inline-block text-xs font-bold text-dark-text underline">
                Enquire for {prog} →
              </Link>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
