import React from "react";
import Image from "next/image";
import {
  Diamond,
  Shield,
  Handshake,
  Lightbulb,
  Sliders,
  Leaf,
  Users,
} from "lucide-react";

const principles = [
  {
    name: "Quality",
    icon: Diamond,
  },
  {
    name: "Safety",
    icon: Shield,
  },
  {
    name: "Integrity",
    icon: Handshake,
  },
  {
    name: "Innovation",
    icon: Lightbulb,
  },
  {
    name: "Flexibility",
    icon: Sliders,
  },
  {
    name: "Environmental Responsibility",
    icon: Leaf,
  },
  {
    name: "Community",
    icon: Users,
  },
];

export default function Values() {
  return (
    <section className="py-20 lg:py-28 bg-[#f8fafc] border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Section: Worker image on left, Heading & Paragraph on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-14">
          {/* Worker photo cutout/card */}
          <div className="lg:col-span-3 hidden lg:block">
            <div className="relative h-48 w-full rounded-2xl overflow-hidden shadow-md border border-slate-200 group">
              <Image
                src="/images/construction_team.jpg"
                alt="Engineers upholding FTC values"
                fill
                className="object-cover object-left group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            </div>
          </div>

          {/* Heading */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-6 h-0.5 bg-[#0072ea]" />
              <span className="text-xs font-bold tracking-[0.25em] text-[#0072ea] uppercase">
                VALUES
              </span>
              <span className="w-6 h-0.5 bg-[#0072ea]" />
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0b1a32] leading-tight">
              The Principles<br />
              <span className="text-[#0072ea]">That Drive Us.</span>
            </h2>
          </div>

          {/* Paragraph on the right */}
          <div className="lg:col-span-4">
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Our values shape the way we work, make decisions and build long-term
              relationships. They drive our commitment to quality, safety and
              sustainable growth.
            </p>
          </div>
        </div>

        {/* 7 Value Cards in a single clean row across desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 sm:gap-4">
          {principles.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.name}
                className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-sm hover:shadow-lg hover:border-sky-300 transition-all flex flex-col items-center justify-between text-center min-h-[145px] group cursor-default"
              >
                <div className="w-12 h-12 rounded-xl bg-sky-50 flex items-center justify-center text-[#0072ea] mb-3 group-hover:scale-110 group-hover:bg-[#0072ea] group-hover:text-white transition-all duration-300">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xs sm:text-sm font-bold text-[#0b1a32] tracking-tight group-hover:text-[#0072ea] transition-colors leading-snug">
                  {item.name}
                </h3>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
