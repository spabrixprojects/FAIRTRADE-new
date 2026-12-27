"use client";

import React from "react";
import Image from "next/image";
import { Building2, Zap, Layers, Bell } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    title: "Building Construction",
    description:
      "Turnkey construction of commercial, residential and institutional buildings with precision, safety and quality.",
    image: "/images/building_construction.jpg",
    alt: "Turnkey Building Construction in Qatar",
    icon: Building2,
  },
  {
    title: "Substation Construction",
    description:
      "Specialized engineering and construction of Kahramaa primary and standard 11 kV substations.",
    image: "/images/substation_construction.jpeg",
    alt: "Kahramaa Substation Construction Qatar",
    icon: Zap,
  },
  {
    title: "Building Materials Trading",
    description:
      "Supply of construction materials, industrial supplies and related products to support projects across Qatar.",
    image: "/images/building_materials.jpg",
    alt: "Building Materials Trading Qatar",
    icon: Layers,
  },
  {
    title: "Hospitality Services",
    description:
      "Professional hospitality services for hotels, residences and commercial facilities.",
    image: "/images/hospitality_services.jpg",
    alt: "Hospitality and Facility Services in Qatar",
    icon: Bell,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

export default function Services() {
  return (
    <section
      id="services"
      className="relative isolate overflow-hidden bg-white py-16 text-slate-900 scroll-mt-20 lg:py-20"
    >
      {/* Decorative Brand Watermark */}
      <div className="pointer-events-none absolute right-0 top-0 h-[300px] w-[380px] select-none opacity-40">
        <svg viewBox="0 0 400 300" fill="none" className="h-full w-full">
          <polygon
            points="200,0 350,150 250,250 100,100"
            fill="url(#serv-grad-1)"
          />
          <polygon
            points="300,50 450,200 350,300 200,150"
            fill="url(#serv-grad-2)"
          />
          <defs>
            <linearGradient id="serv-grad-1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0072ea" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.02" />
            </linearGradient>
            <linearGradient id="serv-grad-2" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 grid grid-cols-1 items-end gap-6 lg:mb-12 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <div className="mb-3 flex items-center gap-2.5">
              <span className="inline-block h-[3px] w-8 rounded-full bg-[#1FBCFE]" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1FBCFE]">
                OUR SERVICES
              </span>
            </div>

            <h2 className="text-3xl font-black leading-[1.12] tracking-tight text-[#0b1a32] sm:text-4xl lg:text-[46px]">
              Integrated Construction,
              <br />
              Trading &amp; Service{" "}
              <span className="text-[#1FBCFE]">Solutions.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-slate-300 lg:pl-8">
            <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
              Delivering construction, building materials trading and
              hospitality services with a focus on quality, safety and
              long-term value across Qatar.
            </p>
          </div>
        </motion.div>

        {/* Compact Service Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5"
        >
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                variants={cardVariants}
                whileHover={{
                  y: -5,
                  transition: { duration: 0.25, ease: "easeOut" },
                }}
                className="group relative flex flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-md shadow-slate-900/5 transition-all duration-300 hover:border-sky-200 hover:shadow-xl hover:shadow-blue-900/10"
              >
                {/* Shorter Image */}
                <div className="relative h-36 w-full shrink-0 overflow-hidden bg-slate-100 sm:h-40">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b1a32]/60 via-transparent to-transparent" />

                  {/* Number Badge */}
                  <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/40 bg-white/20 text-[11px] font-bold text-white shadow-lg backdrop-blur-md">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                </div>

                {/* Compact Glassmorphism Content */}
                <div className="relative flex flex-1 flex-col overflow-hidden bg-gradient-to-br from-[#0b1a32]/95 via-[#10294b]/95 to-[#075985]/90 p-4 text-white backdrop-blur-xl sm:p-[18px]">
                  {/* Blue Glow */}
                  <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-sky-400/20 blur-3xl transition-colors duration-500 group-hover:bg-sky-300/30" />

                  <div className="pointer-events-none absolute -bottom-12 -left-8 h-24 w-24 rounded-full bg-blue-500/20 blur-3xl" />

                  {/* Glass Shine */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.07] via-transparent to-white/[0.02]" />

                  <div className="relative z-10">
                    {/* Compact Icon */}
                    <div className="mb-3 flex items-center gap-2.5">
                      <motion.div
                        whileHover={{ scale: 1.08, rotate: 5 }}
                        transition={{ duration: 0.2 }}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-sky-300/30 bg-sky-400/15 shadow-inner shadow-white/5 backdrop-blur-md"
                      >
                        <Icon
                          className="h-[18px] w-[18px] text-sky-300"
                          strokeWidth={1.9}
                        />
                      </motion.div>

                      <div className="h-px flex-1 bg-gradient-to-r from-sky-300/60 to-transparent" />
                    </div>

                    {/* Title */}
                    <h3 className="mb-2 text-base font-bold leading-snug tracking-tight text-white transition-colors duration-300 group-hover:text-sky-200 sm:text-[17px]">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs leading-[1.6] text-slate-200/90">
                      {service.description}
                    </p>
                  </div>

                  {/* Bottom Accent */}
                  <div className="relative z-10 mt-4 h-[2px] w-8 shrink-0 rounded-full bg-sky-400/80 transition-all duration-500 group-hover:w-14 group-hover:bg-sky-300" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}