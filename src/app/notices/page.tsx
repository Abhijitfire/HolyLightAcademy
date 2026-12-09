"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Bell } from "lucide-react";

export default function NoticesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-warm-cream">
      <Navbar />
      <main className="flex-1 py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full space-y-6">
        <h1 className="text-3xl font-bold text-dark-text">Notices &amp; Announcements</h1>
        <div className="bg-white rounded-3xl p-10 border border-dashed border-slate-300 text-center space-y-2">
          <Bell className="w-8 h-8 text-coral mx-auto" />
          <h2 className="font-bold text-dark-text">No Published Notices Yet</h2>
          <p className="text-sm text-slate-500">
            School administrators can publish official notices and holiday circulars from the Admin Dashboard.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
