"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Calendar, Clock, CheckCircle2 } from "lucide-react";

const TIME_SLOTS = ["10:00 AM – 10:30 AM", "11:00 AM – 11:30 AM", "12:00 PM – 12:30 PM"];

export default function VisitBookingPage() {
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState(TIME_SLOTS[0]);
  const [parentName, setParentName] = useState("");
  const [mobile, setMobile] = useState("");
  const [bookedRef, setBookedRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookedRef(`VIS-2026-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-warm-cream">
      <Navbar />
      <main className="flex-1 py-12 px-4 sm:px-6 lg:px-8 max-w-2xl mx-auto w-full">
        {bookedRef ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-8 text-center space-y-4 shadow-sm">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h1 className="text-2xl font-bold text-dark-text">Visit Request Submitted</h1>
            <p className="text-sm text-slate-600">
              Reference ID: <strong className="font-mono text-dark-text">{bookedRef}</strong>
            </p>
            <p className="text-xs text-slate-500">
              Your requested slot ({date} • {slot}) is pending confirmation by the Kidzee Alipurduar office.
            </p>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-dark-text">Book a School Visit</h1>
              <p className="text-xs text-slate-500 mt-1">
                Select a preferred date and time slot to tour Kidzee Alipurduar.
              </p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Parent / Guardian Name *</label>
                <input required value={parentName} onChange={(e) => setParentName(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Mobile Number *</label>
                <input required type="tel" pattern="[0-9]{10}" placeholder="10-digit mobile" value={mobile} onChange={(e) => setMobile(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-1">
                    <Calendar className="w-3.5 h-3.5 text-coral" /> Preferred Date *
                  </label>
                  <input required type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
                </div>
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-1">
                    <Clock className="w-3.5 h-3.5 text-coral" /> Time Slot *
                  </label>
                  <select value={slot} onChange={(e) => setSlot(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white">
                    {TIME_SLOTS.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <button type="submit" className="w-full py-3 rounded-2xl bg-coral hover:bg-coral/90 text-white font-bold text-sm cursor-pointer">
                Request Campus Visit
              </button>
            </form>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
