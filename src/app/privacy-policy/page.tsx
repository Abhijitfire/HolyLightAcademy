import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-warm-cream">
      <Navbar />
      <main className="flex-1 py-12 px-4 max-w-4xl mx-auto w-full space-y-4">
        <h1 className="text-3xl font-bold text-dark-text">Privacy Policy</h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Kidzee Alipurduar respects the privacy of parents and children. Information submitted through admission enquiry and campus visit forms is used solely for admission communication and scheduling, with explicit parent consent.
        </p>
      </main>
      <Footer />
    </div>
  );
}
