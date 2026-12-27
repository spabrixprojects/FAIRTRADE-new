"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Building Construction",
    description:
      "Construction of commercial, residential and other buildings for public and private sectors.",
    image: "/images/building_construction.jpg",
    alt: "Commercial and residential building construction in Qatar",
  },
  {
    title: "Substation Construction",
    description:
      "Kahramaa primary and standard substations including 11 KV substation projects.",
    image: "/images/substation_construction.jpeg",
    alt: "Kahramaa primary and standard substation construction",
  },
  {
    title: "Civil Construction",
    description:
      "Civil works for various infrastructure and building projects.",
    image: "/images/civil_construction.jpg",
    alt: "Civil engineering and infrastructure works in Qatar",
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
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-16 sm:py-20 lg:py-28 bg-white overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 lg:gap-8 mb-10 lg:mb-16"
        >
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-8 h-[3px] bg-[#1FBCFE] rounded-full inline-block" />
              <span className="text-xs font-bold tracking-[0.2em] text-[#1FBCFE] uppercase">
                OUR PROJECTS
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0b1a32] leading-tight">
              Featured <span className="text-[#1FBCFE]">Projects</span>
            </h2>
          </div>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed lg:max-w-xl">
            A selection of our construction projects showcasing our
            commitment to quality, safety and timely delivery.
          </p>
        </motion.div>

        {/* Mobile Horizontal Slider / Desktop Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="
            flex gap-5 overflow-x-auto overflow-y-hidden
            snap-x snap-mandatory
            pb-5
            -mx-4 px-4
            sm:mx-0 sm:px-0 sm:pb-0
            sm:grid sm:grid-cols-2
            lg:grid-cols-3 lg:gap-8
            [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden
          "
        >
          {projects.map((proj) => (
            <motion.article
              key={proj.title}
              variants={cardVariants}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="
                group flex flex-col flex-none
                w-[85%] min-w-0
                snap-start
                rounded-3xl overflow-hidden
                border border-slate-200/90
                bg-white shadow-sm
                hover:shadow-xl
                transition-all duration-300
                sm:w-auto sm:flex-auto
              "
            >
              {/* Image */}
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-slate-100">
                <Image
                  src={proj.image}
                  alt={proj.alt}
                  fill
                  sizes="(max-width: 639px) 85vw, (max-width: 1023px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-106"
                />
              </div>

              {/* Content */}
              <div className="p-5 sm:p-6 lg:p-7 flex flex-col flex-1">
                <h3 className="text-lg sm:text-xl font-bold text-[#0b1a32] mb-2 tracking-tight group-hover:text-[#0072ea] transition-colors">
                  {proj.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {proj.description}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Mobile Swipe Hint */}
        <p className="sm:hidden text-center text-xs text-slate-400 mt-2">
          Swipe to explore more projects →
        </p>
      </div>
    </section>
  );
}