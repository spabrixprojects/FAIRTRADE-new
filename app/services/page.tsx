import React from "react";
import Navbar from "../components/Navbar";
import Services from "../components/Services";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Link from "next/link";
import { ArrowRight, ChevronRight, CheckCircle2, ShieldCheck, Clock, Award } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services & Solutions | Fairtrade Contracting Trading & Services Qatar",
  description:
    "Comprehensive contracting and commercial services in Qatar: Building Construction, Substation Construction, Building Materials Trading, and Hospitality Services.",
};

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />

      <main className="flex-1">
        {/* Services Page Header Banner */}
        <section className="relative pt-28 pb-20 lg:pt-36 lg:pb-24 bg-gradient-to-b from-[#09172c] via-[#0d213f] to-[#09172c] text-white overflow-hidden">
          {/* Subtle geometric dot grid pattern */}
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300 mb-6">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="w-4 h-4 text-sky-400" />
              <span className="text-[#38bdf8] font-semibold">Services</span>
            </div>

            {/* Title & Tagline */}
            <div className="max-w-3xl">
              <div className="flex items-center gap-2.5 mb-4">
                <span className="w-8 h-0.5 bg-[#0072ea]" />
                <span className="text-xs font-bold tracking-[0.2em] text-[#38bdf8] uppercase">
                  OUR CAPABILITIES & EXPERTISE
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight mb-6">
                Turnkey Contracting & <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500">
                  Comprehensive Services
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                We deliver high-grade building construction, certified Kahramaa substation
                infrastructure, certified building materials trading, and tailored hospitality solutions
                across the State of Qatar.
              </p>
            </div>

            {/* Key Highlights Pill Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12 pt-8 border-t border-slate-700/60">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-6 h-6 text-sky-400 shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-slate-200">
                  Kahramaa Certified
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Award className="w-6 h-6 text-sky-400 shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-slate-200">
                  Strict ISO Quality
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-6 h-6 text-sky-400 shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-slate-200">
                  On-Time Delivery
                </span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-sky-400 shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-slate-200">
                  Proven Excellence
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* The Full Services Section */}
        <Services />

        {/* Quick CTA Banner */}
        <section className="py-16 bg-slate-50 border-y border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b1a32] mb-4">
              Need a Customized Contracting or Service Solution?
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto mb-8 text-sm sm:text-base">
              Speak directly with our technical estimators and project specialists to review specifications, timelines, and competitive pricing.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-[#0072ea] hover:bg-[#005ec4] text-white font-semibold px-8 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all"
            >
              <span>Request a Technical Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </section>

        {/* Contact Form */}
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
