
"use client";

import React from "react";
import Image from "next/image";
import { Building2 } from "lucide-react";
import { motion } from "framer-motion";

const leftColVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1] as const,
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

export default function About() {
  return (
    <section
      id="about"
      className="py-16 sm:py-20 lg:py-28 bg-white overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

          {/* Left Column - Content */}
          <motion.div
            variants={leftColVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            {/* Kicker badge */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-2.5 mb-3 sm:mb-4"
            >
              <span className="w-8 h-[3px] bg-[#0072ea] rounded-full inline-block" />
              <span className="text-xs font-bold tracking-[0.2em] text-[#1FBCFE] uppercase">
                ABOUT US
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h2
              variants={itemVariants}
              className="text-3xl sm:text-4xl lg:text-[50px] font-black tracking-tight text-[#0b1a32] leading-[1.12] mb-5 sm:mb-6"
            >
              Experience.
              <br />
              Expertise. <span className="text-[#1FBCFE]">Commitment.</span>
            </motion.h2>

            {/* Text description */}
            <motion.div
              variants={itemVariants}
              className="space-y-4 text-slate-600 text-sm sm:text-base lg:text-lg leading-relaxed max-w-xl"
            >
              <p>
                Fairtrade Contracting Trading &amp; Services (FTC) is a
                Qatar-based company specializing in civil construction,
                primary and standard substations, building construction,
                MEP installations and interior works. We also provide
                facility maintenance, building materials trading and
                hospitality services.
              </p>

              <p>
                With more than a decade of experience, we deliver projects
                across the public and private sectors through careful
                planning, professional project management and a commitment
                to quality, safety and timely delivery.
              </p>
            </motion.div>
          </motion.div>

          {/* Right Column - Image */}
          <div className="lg:col-span-6 relative w-full pt-2 pb-6 sm:pb-8 px-2 sm:px-4 lg:pl-8 lg:pr-8 lg:-translate-x-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-lg lg:max-w-xl mx-auto"
            >

              {/* Main Photo */}
              <div className="relative h-[290px] xs:h-[340px] sm:h-[400px] lg:h-[440px] w-full rounded-2xl sm:rounded-3xl overflow-hidden -skew-x-[8deg] sm:-skew-x-[12deg] lg:-skew-x-[14deg] shadow-2xl border border-slate-100 bg-slate-100 group">
                <div className="relative w-full h-full skew-x-[8deg] sm:skew-x-[12deg] lg:skew-x-[14deg] scale-[1.2] sm:scale-[1.28] group-hover:scale-[1.32] transition-transform duration-700 ease-out">
                  <Image
                    src="/about1.png"
                    alt="Construction professionals and engineering work at a project site"
                    fill
                    priority
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 80vw, 540px"
                    className="object-cover object-[center_35%]"
                  />
                </div>
              </div>

              {/* Floating Quality Badge */}
              <motion.div
                initial={{ opacity: 0, y: 25, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: 0.3,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="absolute -bottom-4 left-3 sm:-bottom-6 sm:left-6 z-20 max-w-[calc(100%-24px)]"
              >
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 4.5,
                    ease: "easeInOut",
                  }}
                  className="bg-white/98 backdrop-blur-md rounded-2xl p-3 sm:p-4 shadow-2xl border border-slate-100 flex items-center gap-3 select-none"
                >
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-blue-50 flex items-center justify-center text-[#0072ea] shrink-0 border border-blue-100">
                    <Building2 className="w-5 h-5 sm:w-6 sm:h-6 text-[#0072ea]" />
                  </div>

                  <div>
                    <span className="text-[10px] sm:text-[11px] font-semibold tracking-wider text-slate-500 uppercase block leading-tight">
                      Our Commitment
                    </span>

                    <span className="text-xs sm:text-base font-extrabold text-[#0b1a32] leading-tight block">
                      Quality &amp; Safety
                    </span>

                    <span className="text-[11px] sm:text-xs font-bold text-[#0072ea] block leading-tight">
                      Every Project
                    </span>
                  </div>
                </motion.div>
              </motion.div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
