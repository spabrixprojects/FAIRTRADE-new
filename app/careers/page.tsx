import React from "react";
import Navbar from "../components/Navbar";
import CareersList from "../components/CareersList";
import Footer from "../components/Footer";
import Link from "next/link";
import {
  ChevronRight,
  ShieldCheck,
  Award,
  Briefcase,
  Mail,
  MapPin,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers | Fairtrade Trading Contracting and Services Qatar",
  description:
    "Explore current job openings at Fairtrade Trading Contracting and Services in Qatar, including Offshore Scaffolders, Spray Painters, Blasters, and Admin Assistant.",
};

export default function CareersPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />

      <main className="flex-1">
        {/* Careers Page Hero Banner (Light theme to keep fixed Navbar crisp & legible) */}
        <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-20 bg-gradient-to-b from-slate-50 via-blue-50/40 to-white border-b border-slate-100 overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 mb-6">
              <Link href="/" className="hover:text-[#0072ea] transition-colors">
                Home
              </Link>
              <ChevronRight className="w-4 h-4 text-slate-400" />
              <span className="text-[#0072ea] font-semibold">Careers</span>
            </div>

            {/* Title & Tagline */}
            <div className="max-w-3xl">
              <div className="flex items-center gap-2.5 mb-4">
                <span className="w-8 h-0.5 bg-[#0072ea]" />
                <span className="text-xs font-bold tracking-[0.2em] text-[#0072ea] uppercase">
                  CAREERS AT FAIRTRADE
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0b1a32] leading-tight mb-5">
                Build Your Career With{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0072ea] to-[#1FBCFE]">
                  Fairtrade Qatar
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Join Fairtrade Trading Contracting and Services. We are actively recruiting
                qualified offshore specialists and dedicated office professionals across the
                State of Qatar.
              </p>
            </div>

            {/* Key Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10 pt-8 border-t border-slate-200/80">
              <div className="flex items-center gap-3">
                <Briefcase className="w-5 h-5 text-[#0072ea] shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-slate-700">
                  Offshore &amp; Onshore Roles
                </span>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-[#0072ea] shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-slate-700">
                  Strict HSE Standards
                </span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-[#0072ea] shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-slate-700">
                  State of Qatar
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Award className="w-5 h-5 text-[#0072ea] shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-slate-700">
                  Oil &amp; Gas Projects
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Job Listings */}
        <CareersList />

        {/* Direct CV Submission CTA */}
        <section className="py-16 bg-white border-t border-slate-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b1a32] mb-3">
              Ready to Apply?
            </h2>
            <p className="text-slate-600 mb-7 text-sm sm:text-base max-w-2xl mx-auto">
              Send your updated CV and relevant certifications directly to our recruitment team.
              Please mention the position you are applying for in the email subject line.
            </p>
            <a
              href="mailto:career.fairtrade@gmail.com?subject=Job%20Application%20%E2%80%93%20Fairtrade%20Qatar"
              className="inline-flex items-center gap-2.5 bg-[#0072ea] hover:bg-[#005ec4] text-white font-semibold px-8 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all"
            >
              <Mail className="w-4 h-4" />
              <span>Email CV to career.fairtrade@gmail.com</span>
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
