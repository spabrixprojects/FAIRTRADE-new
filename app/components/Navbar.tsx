"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { ArrowRight, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100 py-3"
          : "bg-transparent py-5 sm:py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="/"
            onClick={closeMenu}
            className="flex items-center transition-opacity hover:opacity-95"
          >
            <Logo />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-9">
            <a
              href="/"
              className={`text-[15px] font-semibold transition-colors ${
                pathname === "/"
                  ? "text-[#0072ea] hover:text-blue-700"
                  : "text-[#1e293b] hover:text-[#0072ea]"
              }`}
            >
              Home
            </a>

            <a
              href="/#about"
              className="text-[15px] font-semibold text-[#1e293b] hover:text-[#0072ea] transition-colors"
            >
              About
            </a>

            <a
              href="/#projects"
              className="text-[15px] font-semibold text-[#1e293b] hover:text-[#0072ea] transition-colors"
            >
              Projects
            </a>

            <a
              href="/careers"
              className={`text-[15px] font-semibold transition-colors ${
                pathname === "/careers"
                  ? "text-[#0072ea] hover:text-blue-700"
                  : "text-[#1e293b] hover:text-[#0072ea]"
              }`}
            >
              Careers
            </a>

            <a
              href="/#contact"
              className="text-[15px] font-semibold text-[#1e293b] hover:text-[#0072ea] transition-colors"
            >
              Contact
            </a>
          </nav>

          {/* Desktop Quote Button */}
          <div className="hidden md:flex items-center">
            <motion.a
              href="/#contact"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="inline-flex items-center justify-center gap-2 bg-[#1FBCFE] hover:bg-[#005ec4] text-white text-[15px] font-semibold px-6 py-2.5 rounded-xl shadow-sm hover:shadow-md transition-all group"
            >
              <span>Get A Quote</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-slate-800 hover:text-[#0072ea] p-2.5 rounded-xl bg-white/80 backdrop-blur-sm border border-slate-200/70 shadow-sm transition-colors"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Backdrop and Drawer via AnimatePresence */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-[60] md:hidden bg-slate-950/40 backdrop-blur-[3px]"
              onClick={closeMenu}
              aria-hidden="true"
            />

            {/* Right Drawer */}
            <motion.aside
              key="drawer"
              id="mobile-navigation"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 26, stiffness: 240 }}
              className="fixed top-0 right-0 bottom-0 z-[70] md:hidden
                w-[min(320px,85vw)]
                h-[100dvh]
                rounded-l-3xl rounded-r-none
                bg-white shadow-2xl border-l border-slate-100
                overflow-hidden"
            >
              <div className="flex flex-col h-full overflow-hidden">
                {/* Drawer Header */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 shrink-0">
                  <span className="text-lg font-extrabold tracking-tight text-[#0b1a32]">
                    Menu
                  </span>

                  <button
                    type="button"
                    onClick={closeMenu}
                    aria-label="Close mobile menu"
                    className="p-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-600 hover:bg-blue-50 hover:text-[#0072ea] transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Navigation Links */}
                <nav className="flex flex-col gap-2 p-5 overflow-hidden">
                  <a
                    href="/"
                    onClick={closeMenu}
                    className={`flex items-center justify-between px-4 py-3 rounded-2xl font-semibold transition-colors ${
                      pathname === "/"
                        ? "bg-blue-50 text-[#0072ea]"
                        : "text-slate-700 hover:bg-slate-50 hover:text-[#0072ea]"
                    }`}
                  >
                    Home
                    <ArrowRight className={`w-4 h-4 ${pathname === "/" ? "" : "text-slate-400"}`} />
                  </a>

                  <a
                    href="/#about"
                    onClick={closeMenu}
                    className="flex items-center justify-between px-4 py-3 rounded-2xl text-slate-700 font-semibold hover:bg-slate-50 hover:text-[#0072ea] transition-colors"
                  >
                    About
                    <ArrowRight className="w-4 h-4 text-slate-400" />
                  </a>

                  <a
                    href="/#projects"
                    onClick={closeMenu}
                    className="flex items-center justify-between px-4 py-3 rounded-2xl text-slate-700 font-semibold hover:bg-slate-50 hover:text-[#0072ea] transition-colors"
                  >
                    Projects
                    <ArrowRight className="w-4 h-4 text-slate-400" />
                  </a>

                  <a
                    href="/careers"
                    onClick={closeMenu}
                    className={`flex items-center justify-between px-4 py-3 rounded-2xl font-semibold transition-colors ${
                      pathname === "/careers"
                        ? "bg-blue-50 text-[#0072ea]"
                        : "text-slate-700 hover:bg-slate-50 hover:text-[#0072ea]"
                    }`}
                  >
                    Careers
                    <ArrowRight className={`w-4 h-4 ${pathname === "/careers" ? "" : "text-slate-400"}`} />
                  </a>

                  <a
                    href="/#contact"
                    onClick={closeMenu}
                    className="flex items-center justify-between px-4 py-3 rounded-2xl text-slate-700 font-semibold hover:bg-slate-50 hover:text-[#0072ea] transition-colors"
                  >
                    Contact
                    <ArrowRight className="w-4 h-4 text-slate-400" />
                  </a>

                  {/* Quote Button */}
                  <div className="mt-3 pt-4 border-t border-slate-100">
                    <a
                      href="/#contact"
                      onClick={closeMenu}
                      className="w-full flex items-center justify-center gap-2 bg-[#1FBCFE] hover:bg-[#005ec4] text-white font-bold px-5 py-3.5 rounded-2xl shadow-lg shadow-blue-500/20 transition-all"
                    >
                      Get A Quote
                      <ArrowRight className="w-4 h-4" />
                    </a>

                    <p className="text-center text-xs text-slate-400 mt-3">
                      Let&apos;s build something great together.
                    </p>
                  </div>
                </nav>

                {/* Bottom Accent */}
                <div className="mt-auto px-5 pb-5 shrink-0">
                  <div className="h-1 w-12 rounded-full bg-[#0072ea]/20 mx-auto" />
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}