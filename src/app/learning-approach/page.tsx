"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const THEMES = [
  "Learning Through Play",
  "Creative Expression",
  "Communication",
  "Social Development",
  "Discovery and Exploration",
  "Early Learning Foundations",
];

export default function LearningApproachPage() {
  return (
    <div className="min-h-screen flex flex-col bg-warm-cream">
      <Navbar />
      <main className="flex-1 py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-dark-text">Our Learning Philosophy</h1>
          <p className="text-sm text-slate-600 mt-1">
            Proposed early childhood learning themes (editable by school management).
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {THEMES.map((theme) => (
            <div key={theme} className="bg-white rounded-3xl p-6 border border-slate-200 space-y-2">
              <h2 className="text-lg font-bold text-dark-text">{theme}</h2>
              <p className="text-sm text-slate-600">
                Child-centered activities designed to nurture curiosity, confidence, and joyful learning.
              </p>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
