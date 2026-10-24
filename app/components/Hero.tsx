
"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowRight,
  CalendarDays,
  MapPin,
  Building2,
  ShieldCheck,
} from "lucide-react";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const statsContainerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1] as const,
      staggerChildren: 0.1,
    },
  },
};

const statItemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const stats = [
  {
    value: "2016",
    label: "Established",
    icon: CalendarDays,
  },
  {
    value: "Qatar",
    label: "Our Location",
    icon: MapPin,
  },
  {
    value: "MEP",
    label: "Engineering Services",
    icon: Building2,
  },
  {
    value: "Quality",
    label: "Our Commitment",
    icon: ShieldCheck,
  },
];

export default function Hero() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden bg-white">
        <div className="relative flex min-h-[100svh] w-full flex-col lg:h-screen lg:max-h-[880px] lg:min-h-[640px]">
          {/* Background Image */}
          <motion.div
            initial={{ scale: 1.06, opacity: 0.9 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 h-full w-full"
          >
            <Image
              src="/images/hero_background.jpg"
              alt="Fairtrade Contracting construction and engineering projects in Qatar"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center sm:object-[72%_center] lg:object-[82%_center]"
            />
          </motion.div>

          {/* Mobile White Overlay */}
          <div
            className="pointer-events-none absolute inset-0 lg:hidden"
            style={{
              background:
                "linear-gradient(to bottom, rgba(255,255,255,0.38) 0%, rgba(255,255,255,0.26) 50%, rgba(255,255,255,0.12) 100%)",
            }}
          />

          {/* Desktop Gradient Overlay */}
          <div
            className="pointer-events-none absolute inset-0 hidden lg:block"
            style={{
              background:
                "linear-gradient(to right, rgba(255,255,255,1) 0%, rgba(255,255,255,0.98) 28%, rgba(255,255,255,0.86) 42%, rgba(255,255,255,0.35) 56%, rgba(255,255,255,0) 70%)",
            }}
          />

          {/* Decorative Watermark */}
          <motion.div
            initial={{ opacity: 0, rotate: -3 }}
            animate={{ opacity: 0.2, rotate: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="pointer-events-none absolute -left-10 -top-10 hidden h-[500px] w-[500px] select-none lg:block"
          >
            <svg viewBox="0 0 400 400" fill="none" className="h-full w-full">
              <path
                d="M-50 50 L180 -20 L240 180 L30 220 Z"
                fill="url(#facet-grad-1)"
                opacity="0.25"
              />
              <path
                d="M30 180 L220 140 L280 320 L70 380 Z"
                fill="url(#facet-grad-2)"
                opacity="0.18"
              />
              <defs>
                <linearGradient
                  id="facet-grad-1"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#0072ea" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                </linearGradient>
                <linearGradient
                  id="facet-grad-2"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#0072ea" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>

          {/* Hero Content */}
          <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pb-10 pt-24 sm:px-6 sm:py-16 lg:px-8 lg:py-10">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="flex max-w-xl flex-col lg:col-span-7"
              >
                {/* Kicker */}
                <motion.div
                  variants={itemVariants}
                  className="mb-4 flex items-center gap-3"
                >
                  <div className="h-7 w-[3px] shrink-0 rounded-full bg-[#1FBCFE] sm:h-8" />
                  <div className="flex flex-col">
                    <span className="text-[11px] font-bold uppercase leading-tight tracking-[0.22em] text-slate-700 sm:text-xs lg:text-[#64748b]">
                      BUILDING TODAY
                    </span>
                    <span className="mt-0.5 text-[11px] font-bold uppercase leading-tight tracking-[0.22em] text-slate-700 sm:text-xs lg:text-[#64748b]">
                      FOR A BRIGHTER TOMORROW
                    </span>
                  </div>
                </motion.div>

                {/* Heading */}
                <motion.h1
                  variants={itemVariants}
                  className="mb-5 text-4xl font-black leading-[1.08] tracking-tight text-[#0b1a32] drop-shadow-sm sm:text-5xl lg:text-[48px] lg:drop-shadow-none xl:text-[54px]"
                >
                  Your Trusted Partner in
                  <br />
                  Construction, Trading
                  <br />
                  <span className="text-[#1FBCFE]">&amp; Services.</span>
                </motion.h1>

                {/* Description */}
                <motion.p
                  variants={itemVariants}
                  className="mb-6 max-w-lg text-sm font-medium leading-relaxed text-slate-800 sm:text-base lg:text-slate-600"
                >
                  Fairtrade Contracting Trading &amp; Services (FTC) is a
                  Qatar-based company specializing in civil construction,
                  building materials trading, MEP installations and facility
                  maintenance, delivering quality, safety and reliability across
                  every project.
                </motion.p>

                {/* Buttons */}
                <motion.div
                  variants={itemVariants}
                  className="flex w-full flex-col items-start gap-2.5 sm:w-auto sm:flex-row sm:items-center sm:gap-3"
                >
                  <motion.a
                    href="#projects"
                    whileHover={{ scale: 1.025, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="group inline-flex w-fit items-center justify-center gap-1.5 rounded-lg bg-[#1FBCFE] px-4 py-2.5 text-xs font-semibold text-white shadow-md transition-colors hover:bg-[#005ec4] sm:gap-2 sm:rounded-xl sm:px-7 sm:py-3 sm:text-[15px]"
                  >
                    <span>Explore Our Projects</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 sm:h-4 sm:w-4" />
                  </motion.a>

                  <motion.a
                    href="#contact"
                    whileHover={{ scale: 1.025, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex w-fit items-center justify-center rounded-lg border border-slate-400/80 bg-white/90 px-4 py-2.5 text-xs font-semibold text-[#0b1a32] backdrop-blur-sm transition-colors hover:bg-white sm:rounded-xl sm:px-7 sm:py-3 sm:text-[15px] lg:bg-white lg:backdrop-blur-none lg:hover:bg-slate-50"
                  >
                    Contact Us
                  </motion.a>
                </motion.div>
              </motion.div>

              {/* Quality Badge - Desktop */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.35,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="hidden flex-col items-end justify-end self-end lg:col-span-5 lg:flex"
              >
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 5,
                    ease: "easeInOut",
                  }}
                  className="rounded-2xl border border-white/35 bg-white/20 px-6 py-4 text-right shadow-2xl backdrop-blur-md"
                >
                  <div className="space-y-1 text-[11px] font-black uppercase tracking-[0.28em] text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
                    <div>QUALITY</div>
                    <div>SAFETY</div>
                    <div>INTEGRITY</div>
                    <div>INNOVATION</div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Statistics Card */}
      <section className="relative z-10 w-full bg-white px-4 pb-8 pt-5 sm:px-6 sm:pb-10 sm:pt-7 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.div
            variants={statsContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="overflow-hidden rounded-xl border border-slate-200/80 bg-white/95 shadow-lg shadow-slate-900/5 backdrop-blur-xl"
          >
            {/* Two Columns on Mobile, Four on Desktop */}
            <div className="grid grid-cols-2 divide-x divide-y divide-slate-200/80 lg:grid-cols-4 lg:divide-y-0">
              {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                  <motion.div
                    key={stat.label}
                    variants={statItemVariants}
                    className="flex min-w-0 items-center gap-2.5 px-3 py-4 sm:gap-3 sm:px-4 sm:py-5 lg:px-5"
                  >
                    {/* Icon */}
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 sm:h-10 sm:w-10">
                      <Icon
                        className="h-4 w-4 text-[#0072ea] sm:h-[18px] sm:w-[18px]"
                        strokeWidth={1.8}
                      />
                    </div>

                    {/* Value and Label */}
                    <div className="min-w-0">
                      <div className="text-sm font-black leading-tight tracking-tight text-[#0b1a32] sm:text-lg lg:text-xl">
                        {stat.value}
                      </div>
                      <div className="mt-1 text-[10px] leading-tight text-slate-500 sm:text-[11px] lg:text-xs">
                        {stat.label}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
