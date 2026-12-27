"use client";

import React, { useState } from "react";
import {
  MapPin,
  Briefcase,
  Mail,
  CheckCircle2,
  AlertCircle,
  Clock,
  ShieldCheck,
  UserCheck,
  ChevronDown,
  ChevronUp,
  Send,
  Building2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type FilterCategory = "all" | "offshore" | "office";

interface SubRole {
  title: string;
  requirements: string[];
}

interface JobOpening {
  id: string;
  category: "offshore" | "office";
  badge: string;
  urgent?: boolean;
  title: string;
  company: string;
  location: string;
  position: string;
  experience: string;
  gender?: string;
  email: string;
  summary: string;
  requirements?: string[];
  responsibilities?: string[];
  subRoles?: SubRole[];
  howToApplyNote: string;
  ctaSubject: string;
}

const JOB_OPENINGS: JobOpening[] = [
  {
    id: "offshore-scaffolders-qatar",
    category: "offshore",
    badge: "WE ARE HIRING!",
    title: "Offshore Scaffolders – Qatar",
    company: "Fairtrade Trading Contracting and Services",
    location: "Offshore – Qatar",
    position: "Scaffolder",
    experience: "Min. 5 Years (Oil & Gas)",
    email: "career.fairtrade@gmail.com",
    summary:
      "Seeking experienced and certified Offshore Scaffolders with valid CISRS certification to erect, modify, inspect, and dismantle scaffolding structures in an offshore Oil & Gas environment in Qatar.",
    requirements: [
      "Valid CISRS certification is mandatory.",
      "Minimum 5 years of experience in the Oil & Gas industry.",
      "Offshore scaffolding experience is preferred.",
      "Good knowledge of scaffolding standards and safety procedures.",
      "Basic English communication skills.",
      "Must be familiar with offshore HSE requirements and work permit systems.",
      "Physically fit to work in an offshore environment.",
    ],
    responsibilities: [
      "Erect, modify and dismantle scaffolding structures as per approved drawings and specifications.",
      "Ensure all scaffolding activities comply with project specifications and safety standards.",
      "Inspect scaffolding materials before use and report any damaged or defective components.",
      "Ensure proper installation of scaffold platforms, guardrails, toe boards, ladders and access points.",
      "Work safely at heights while following approved offshore safety procedures.",
      "Coordinate with supervisors, chargehands and other trades to complete assigned activities.",
      "Maintain proper housekeeping at the worksite.",
      "Ensure scaffolding structures are inspected and tagged before being released for use.",
      "Follow all HSE requirements, risk assessments and method statements.",
      "Report unsafe conditions, hazards and incidents to the supervisor immediately.",
    ],
    howToApplyNote:
      "Interested candidates can submit their updated CV and CISRS certification to career.fairtrade@gmail.com. Only candidates meeting the above requirements are encouraged to apply.",
    ctaSubject: "Application for Offshore Scaffolder – Qatar",
  },
  {
    id: "offshore-spray-painter-blaster",
    category: "offshore",
    badge: "URGENT JOB OPENING",
    urgent: true,
    title: "Spray Painter & Blaster / Blaster Painter",
    company: "Fairtrade Trading Contracting and Services",
    location: "Offshore – Qatar",
    position: "Spray Painter / Blaster Painter",
    experience: "Relevant Offshore Oil & Gas Experience Required",
    email: "career.fairtrade@gmail.com",
    summary:
      "Urgent offshore job opening in Qatar for experienced Spray Painters and Blasters / Blaster Painters with mandatory previous offshore Oil & Gas experience.",
    subRoles: [
      {
        title: "1. Spray Painter",
        requirements: [
          "Previous offshore experience is mandatory.",
          "Experience in industrial and oil & gas painting works.",
          "Knowledge of airless spray painting equipment and techniques.",
          "Must follow offshore HSE and safety procedures.",
        ],
      },
      {
        title: "2. Blaster / Blaster Painter",
        requirements: [
          "Previous offshore experience is mandatory.",
          "Experience in abrasive blasting and surface preparation.",
          "Knowledge of blasting equipment and techniques.",
          "Familiarity with surface preparation standards and safety procedures.",
        ],
      },
    ],
    howToApplyNote:
      "Send your updated CV to career.fairtrade@gmail.com. Relevant offshore oil & gas experience is required.",
    ctaSubject: "Application for Offshore Spray Painter / Blaster – Qatar",
  },
  {
    id: "admin-assistant-qatar",
    category: "office",
    badge: "WE ARE HIRING!",
    title: "Admin Assistant",
    company: "Fairtrade Trading Contracting and Services",
    location: "Qatar",
    position: "Admin Assistant",
    gender: "Female",
    experience: "Minimum 1 Year of Relevant Experience",
    email: "career.fairtrade@gmail.com",
    summary:
      "Looking for an organized, detail-oriented Female Admin Assistant in Qatar to manage daily office administration, documentation, correspondence, and coordination with clients and suppliers.",
    responsibilities: [
      "Handle daily office administration and documentation.",
      "Manage incoming and outgoing emails and correspondence.",
      "Maintain employee records and company files.",
      "Prepare quotations, invoices, and other office documents.",
      "Coordinate with clients, suppliers, and staff.",
      "Handle basic MS Office tasks (Word, Excel, and Outlook).",
      "Support daily office operations.",
    ],
    requirements: [
      "Minimum 1 year of administrative experience.",
      "Good communication skills.",
      "Basic computer knowledge.",
      "Good organizational and multitasking skills.",
    ],
    howToApplyNote:
      "Send your CV to career.fairtrade@gmail.com. Interested candidates are requested to apply immediately.",
    ctaSubject: "Application for Admin Assistant – Qatar",
  },
];

export default function CareersList() {
  const [filter, setFilter] = useState<FilterCategory>("all");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    "offshore-scaffolders-qatar": true,
    "offshore-spray-painter-blaster": true,
    "admin-assistant-qatar": true,
  });

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredJobs = JOB_OPENINGS.filter((job) =>
    filter === "all" ? true : job.category === filter
  );

  return (
    <section className="py-16 lg:py-24 bg-slate-50/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Category Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-8 h-0.5 bg-[#0072ea]" />
              <span className="text-xs font-bold tracking-[0.2em] text-[#0072ea] uppercase">
                OPEN POSITIONS
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1a32] tracking-tight">
              Current Job Openings
            </h2>
            <p className="text-slate-600 mt-2 max-w-2xl text-sm sm:text-base">
              Explore our active offshore and onshore vacancies across the State of Qatar.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="inline-flex p-1.5 bg-white border border-slate-200 rounded-2xl shadow-sm self-start md:self-auto">
            {[
              { key: "all", label: `All Openings (${JOB_OPENINGS.length})` },
              {
                key: "offshore",
                label: `Offshore (${JOB_OPENINGS.filter((j) => j.category === "offshore").length})`,
              },
              {
                key: "office",
                label: `Office / Admin (${JOB_OPENINGS.filter((j) => j.category === "office").length})`,
              },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key as FilterCategory)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  filter === tab.key
                    ? "bg-[#0072ea] text-white shadow-sm"
                    : "text-slate-600 hover:text-[#0b1a32] hover:bg-slate-50"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Job Cards */}
        <div className="space-y-8">
          {filteredJobs.map((job, idx) => {
            const isExpanded = !!expandedIds[job.id];
            return (
              <motion.article
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="bg-white rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-md transition-shadow overflow-hidden"
              >
                {/* Card Header */}
                <div className="p-6 sm:p-8 border-b border-slate-100">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 mb-3">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase ${
                            job.urgent
                              ? "bg-rose-50 text-rose-700 border border-rose-200"
                              : "bg-blue-50 text-[#0072ea] border border-blue-200"
                          }`}
                        >
                          {job.urgent ? (
                            <AlertCircle className="w-3.5 h-3.5" />
                          ) : (
                            <Briefcase className="w-3.5 h-3.5" />
                          )}
                          {job.badge}
                        </span>

                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                          <MapPin className="w-3.5 h-3.5 text-[#0072ea]" />
                          {job.location}
                        </span>

                        {job.gender && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200">
                            <UserCheck className="w-3.5 h-3.5" />
                            Gender: {job.gender}
                          </span>
                        )}
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0b1a32] tracking-tight">
                        {job.title}
                      </h3>

                      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-3 text-sm text-slate-600">
                        <span className="inline-flex items-center gap-1.5">
                          <Building2 className="w-4 h-4 text-slate-400" />
                          <strong className="font-semibold text-slate-800">Company:</strong>{" "}
                          {job.company}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="w-4 h-4 text-slate-400" />
                          <strong className="font-semibold text-slate-800">Experience:</strong>{" "}
                          {job.experience}
                        </span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
                      <a
                        href={`mailto:${job.email}?subject=${encodeURIComponent(job.ctaSubject)}`}
                        className="inline-flex items-center justify-center gap-2 bg-[#0072ea] hover:bg-[#005ec4] text-white font-semibold px-6 py-3 rounded-xl shadow-sm hover:shadow transition-all text-sm w-full sm:w-auto"
                      >
                        <Send className="w-4 h-4" />
                        <span>Apply Now</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => toggleExpand(job.id)}
                        aria-expanded={isExpanded}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 font-semibold text-sm transition-colors w-full sm:w-auto cursor-pointer"
                      >
                        <span>{isExpanded ? "Hide Details" : "View Details"}</span>
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
                    {job.summary}
                  </p>
                </div>

                {/* Expandable Body */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 sm:p-8 bg-slate-50/50 space-y-8">
                        {/* Sub-roles (for Spray Painter & Blaster) */}
                        {job.subRoles && (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {job.subRoles.map((sub) => (
                              <div
                                key={sub.title}
                                className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs"
                              >
                                <h4 className="text-lg font-extrabold text-[#0b1a32] mb-4 flex items-center gap-2">
                                  <ShieldCheck className="w-5 h-5 text-[#0072ea] shrink-0" />
                                  {sub.title}
                                </h4>
                                <ul className="space-y-2.5">
                                  {sub.requirements.map((req, i) => (
                                    <li
                                      key={i}
                                      className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                                    >
                                      <CheckCircle2 className="w-4 h-4 text-[#0072ea] shrink-0 mt-0.5" />
                                      <span>{req}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Requirements & Responsibilities Grid */}
                        {(job.requirements || job.responsibilities) && (
                          <div
                            className={`grid grid-cols-1 ${
                              job.requirements && job.responsibilities
                                ? "lg:grid-cols-2"
                                : ""
                            } gap-6`}
                          >
                            {job.requirements && (
                              <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
                                <h4 className="text-lg font-extrabold text-[#0b1a32] mb-4 flex items-center gap-2">
                                  <ShieldCheck className="w-5 h-5 text-[#0072ea] shrink-0" />
                                  Requirements
                                </h4>
                                <ul className="space-y-2.5">
                                  {job.requirements.map((req, i) => (
                                    <li
                                      key={i}
                                      className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                                    >
                                      <CheckCircle2 className="w-4 h-4 text-[#0072ea] shrink-0 mt-0.5" />
                                      <span>{req}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {job.responsibilities && (
                              <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
                                <h4 className="text-lg font-extrabold text-[#0b1a32] mb-4 flex items-center gap-2">
                                  <Briefcase className="w-5 h-5 text-[#0072ea] shrink-0" />
                                  Roles &amp; Responsibilities
                                </h4>
                                <ol className="space-y-2.5">
                                  {job.responsibilities.map((resp, i) => (
                                    <li
                                      key={i}
                                      className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed"
                                    >
                                      <span className="w-5 h-5 rounded-full bg-blue-50 text-[#0072ea] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                                        {i + 1}
                                      </span>
                                      <span>{resp}</span>
                                    </li>
                                  ))}
                                </ol>
                              </div>
                            )}
                          </div>
                        )}

                        {/* How to Apply Banner */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-gradient-to-r from-[#09172c] to-[#0f294d] text-white">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-300">
                              <Mail className="w-4 h-4" />
                              How to Apply
                            </div>
                            <p className="text-sm text-slate-200 leading-relaxed">
                              {job.howToApplyNote}
                            </p>
                          </div>

                          <a
                            href={`mailto:${job.email}?subject=${encodeURIComponent(
                              job.ctaSubject
                            )}`}
                            className="inline-flex items-center justify-center gap-2 bg-[#1FBCFE] hover:bg-[#0072ea] text-white font-bold px-5 py-3 rounded-xl transition-colors text-sm shrink-0"
                          >
                            <Mail className="w-4 h-4" />
                            <span>{job.email}</span>
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
