"use client";

import React from "react";
import Logo from "./Logo";
import { Phone, Mail, MapPin, FileText } from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative bg-[#040e1e] text-white overflow-hidden">
      {/* Decorative Dark Top Wave */}
      <div className="relative w-full h-12 sm:h-16 overflow-hidden pointer-events-none select-none">
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1440 70"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M0,25 C320,65 520,5 820,30 C1120,55 1300,10 1440,35 L1440,70 L0,70 Z"
            fill="#0a1729"
          />
          <path
            d="M0,35 C340,15 620,55 940,25 C1180,5 1340,40 1440,30 L1440,70 L0,70 Z"
            fill="#040e1e"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-8 relative z-10">
        {/* Main 4-Column Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 items-start"
        >

          {/* Column 1: Brand Info */}
          <div className="lg:col-span-4 flex flex-col pr-0 lg:pr-6">
            <a href="/" className="inline-flex items-center mb-5">
              <Logo light />
            </a>

            <p className="text-slate-300 text-sm leading-relaxed max-w-sm mb-5">
              A trusted construction and contracting company in the State of
              Qatar, delivering quality, safety and reliable services.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 lg:border-l lg:border-slate-800 lg:pl-6">
            <h4 className="text-base font-extrabold text-white mb-5 tracking-tight">
              Quick Links
            </h4>

            <ul className="space-y-3 text-sm text-slate-300">
              <li>
                <a href="/" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="/#services" className="hover:text-white transition-colors">
                  Our Services
                </a>
              </li>
              <li>
                <a href="/#projects" className="hover:text-white transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="/careers" className="hover:text-white transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="/#contact" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div className="lg:col-span-3">
            <h4 className="text-base font-extrabold text-white mb-5 tracking-tight">
              Our Services
            </h4>

            <ul className="space-y-3 text-sm text-slate-300">
              <li>
                <a href="/#services" className="hover:text-white transition-colors">
                  Building Construction
                </a>
              </li>
              <li>
                <a href="/#services" className="hover:text-white transition-colors">
                  MEP Installation
                </a>
              </li>
              <li>
                <a href="/#services" className="hover:text-white transition-colors">
                  Interior Works
                </a>
              </li>
              <li>
                <a href="/#services" className="hover:text-white transition-colors">
                  Maintenance Services
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div className="lg:col-span-3 lg:border-l lg:border-slate-800 lg:pl-6">
            <div className="space-y-4 text-sm text-slate-200">

              {/* Phone */}
              <div className="flex items-center gap-3.5">
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-white shrink-0">
                  <Phone className="w-4 h-4" />
                </div>

                <a
                  href="tel:+97466410548"
                  className="font-bold text-white hover:text-slate-300 transition-colors"
                >
                  +974 66410548
                </a>
              </div>

              {/* Email */}
              <div className="flex items-center gap-3.5">
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-white shrink-0">
                  <Mail className="w-4 h-4" />
                </div>

                <div className="flex flex-col">
                  <a
                    href="mailto:info@fairtradetc.com"
                    className="font-bold text-white hover:text-slate-300 transition-colors text-xs sm:text-sm"
                  >
                    info@fairtradetc.com
                  </a>

                  <a
                    href="mailto:fairtradetc@gmail.com"
                    className="font-bold text-white hover:text-slate-300 transition-colors text-xs sm:text-sm"
                  >
                    fairtradetc@gmail.com
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3.5">
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-white shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>

                <span className="font-bold text-white">
                  State of Qatar
                </span>
              </div>

              {/* CR Number */}
        

            </div>
          </div>
        </motion.div>

        {/* Centered Copyright Bar */}
        <div className="pt-6 border-t border-slate-800 flex items-center justify-center text-center text-xs text-slate-400">
          <p>
            &copy; 2026 Fairtrade Contracting Trading &amp; Services. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}