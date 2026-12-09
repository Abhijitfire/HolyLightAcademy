import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-warm-cream">
      <Navbar />
      <main className="flex-1 py-12 px-4 max-w-4xl mx-auto w-full space-y-4">
        <h1 className="text-3xl font-bold text-dark-text">Terms &amp; Conditions</h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          All programme details, timings, and admission schedules displayed on this website are subject to confirmation by Kidzee Alipurduar management.
        </p>
      </main>
      <Footer />
    </div>
  );
}
