"use client";

import React, { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  FileText,
  User,
  Layers,
  Pencil,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const infoContainerVariants = {
  hidden: { opacity: 0, x: -25 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1] as const,
      staggerChildren: 0.08,
    },
  },
};

const infoItemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        service: "",
        message: "",
      });
    }, 4000);
  };

  return (
    <section
      id="contact"
      className="relative m-0 w-full max-w-full overflow-x-clip bg-white p-0 pb-14 scroll-mt-0 sm:pb-16 lg:pb-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid w-full min-w-0 grid-cols-1 items-center gap-10 md:gap-12 lg:grid-cols-12 lg:gap-12">

          {/* Contact Information */}
          <motion.div
            variants={infoContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="flex min-w-0 flex-col lg:col-span-5"
          >
            <motion.div variants={infoItemVariants} className="mb-4 flex items-center gap-2.5">
              <span className="inline-block h-[3px] w-8 rounded-full bg-slate-500" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
                Contact Us
              </span>
            </motion.div>

            <motion.h2 variants={infoItemVariants} className="mb-5 text-3xl font-black leading-tight tracking-tight text-[#0b1a32] sm:text-4xl lg:text-5xl">
              Let&apos;s Discuss
              <br />
              Your <span className="text-[#0b1a32]">Next Project</span>
            </motion.h2>

            <motion.p variants={infoItemVariants} className="mb-8 max-w-md text-sm leading-7 text-slate-600 sm:text-base lg:mb-10">
              Get in touch with our team for construction, trading or
              hospitality requirements. We&apos;re here to help.
            </motion.p>

            {/* Contact Details */}
            <div className="w-full max-w-md divide-y divide-slate-100 border-y border-slate-100">

              {/* Phone */}
              <motion.div
                variants={infoItemVariants}
                whileHover={{ x: 3 }}
                transition={{ duration: 0.2 }}
                className="flex min-w-0 items-center gap-4 py-4"
              >
                <Phone className="h-5 w-5 shrink-0 text-slate-500" />
                <a
                  href="tel:+97466410548"
                  className="break-words text-sm font-bold text-[#0b1a32] transition-colors hover:text-slate-500 sm:text-base"
                >
                  +974 66410548
                </a>
              </motion.div>

              {/* Email */}
              <motion.div
                variants={infoItemVariants}
                whileHover={{ x: 3 }}
                transition={{ duration: 0.2 }}
                className="flex min-w-0 items-center gap-4 py-4"
              >
                <Mail className="h-5 w-5 shrink-0 text-slate-500" />
                <div className="flex min-w-0 flex-col gap-1">
                  <a
                    href="mailto:info@fairtradetc.com"
                    className="break-all text-sm font-bold text-[#0b1a32] transition-colors hover:text-slate-500"
                  >
                    info@fairtradetc.com
                  </a>
                  <a
                    href="mailto:fairtradetc@gmail.com"
                    className="break-all text-sm font-bold text-[#0b1a32] transition-colors hover:text-slate-500"
                  >
                    fairtradetc@gmail.com
                  </a>
                </div>
              </motion.div>

              {/* Location */}
              <motion.div
                variants={infoItemVariants}
                whileHover={{ x: 3 }}
                transition={{ duration: 0.2 }}
                className="flex min-w-0 items-center gap-4 py-4"
              >
                <MapPin className="h-5 w-5 shrink-0 text-slate-500" />
                <span className="text-sm font-bold text-[#0b1a32] sm:text-base">
                  State of Qatar
                </span>
              </motion.div>

              {/* Registration */}
          
            </div>
          </motion.div>

          {/* Enquiry Form */}
          <div className="w-full min-w-0 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="w-full min-w-0 overflow-hidden rounded-2xl border border-[#142d4d] bg-[#0b1d33] p-5 text-white shadow-xl sm:rounded-3xl sm:p-8 lg:p-10"
            >

              {/* Form Header */}
              <div className="mb-7">
             
              
              </div>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <CheckCircle2 className="mb-4 h-14 w-14 text-emerald-400 sm:h-16 sm:w-16" />
                    <h4 className="mb-2 text-xl font-bold text-white sm:text-2xl">
                      Enquiry Received!
                    </h4>
                    <p className="max-w-sm text-sm leading-6 text-slate-300">
                      Thank you for reaching out. Our team will get back to you
                      shortly.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    onSubmit={handleSubmit}
                    className="w-full min-w-0 space-y-5"
                  >
                    {/* Name and Email */}
                    <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2">

                      {/* Full Name */}
                      <div className="min-w-0">
                        <label className="mb-2 block text-xs font-semibold text-slate-300">
                          Full Name <span className="text-rose-400">*</span>
                        </label>
                        <div className="relative min-w-0">
                          <User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 sm:left-4" />
                          <input
                            type="text"
                            required
                            autoComplete="name"
                            value={formData.fullName}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                fullName: e.target.value,
                              })
                            }
                            placeholder="Your name"
                            className="w-full min-w-0 rounded-xl border border-[#293b50] bg-[#122844] py-3.5 pl-10 pr-3 text-sm text-white outline-none transition-colors placeholder:text-slate-400 focus:border-slate-400 sm:pl-11 sm:pr-4"
                          />
                        </div>
                      </div>

                      {/* Email */}
                      <div className="min-w-0">
                        <label className="mb-2 block text-xs font-semibold text-slate-300">
                          Email Address <span className="text-rose-400">*</span>
                        </label>
                        <div className="relative min-w-0">
                          <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 sm:left-4" />
                          <input
                            type="email"
                            required
                            autoComplete="email"
                            value={formData.email}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                email: e.target.value,
                              })
                            }
                            placeholder="Your email"
                            className="w-full min-w-0 rounded-xl border border-[#293b50] bg-[#122844] py-3.5 pl-10 pr-3 text-sm text-white outline-none transition-colors placeholder:text-slate-400 focus:border-slate-400 sm:pl-11 sm:pr-4"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Phone and Service */}
                    <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2">

                      {/* Phone */}
                      <div className="min-w-0">
                        <label className="mb-2 block text-xs font-semibold text-slate-300">
                          Phone Number <span className="text-rose-400">*</span>
                        </label>
                        <div className="relative min-w-0">
                          <Phone className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 sm:left-4" />
                          <input
                            type="tel"
                            required
                            autoComplete="tel"
                            value={formData.phone}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                phone: e.target.value,
                              })
                            }
                            placeholder="Your phone number"
                            className="w-full min-w-0 rounded-xl border border-[#293b50] bg-[#122844] py-3.5 pl-10 pr-3 text-sm text-white outline-none transition-colors placeholder:text-slate-400 focus:border-slate-400 sm:pl-11 sm:pr-4"
                          />
                        </div>
                      </div>

                      {/* Service - Free Text Input */}
                      <div className="min-w-0">
                        <label className="mb-2 block text-xs font-semibold text-slate-300">
                          Service Required <span className="text-rose-400">*</span>
                        </label>
                        <div className="relative min-w-0">
                          <Layers className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 sm:left-4" />
                          <input
                            type="text"
                            required
                            value={formData.service}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                service: e.target.value,
                              })
                            }
                            placeholder="Enter required service"
                            className="w-full min-w-0 rounded-xl border border-[#293b50] bg-[#122844] py-3.5 pl-10 pr-3 text-sm text-white outline-none transition-colors placeholder:text-slate-400 focus:border-slate-400 sm:pl-11 sm:pr-4"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Message */}
                    <div className="min-w-0">
                      <label className="mb-2 block text-xs font-semibold text-slate-300">
                        Message <span className="text-rose-400">*</span>
                      </label>
                      <div className="relative min-w-0">
                        <Pencil className="absolute left-3.5 top-4 h-4 w-4 text-slate-400 sm:left-4" />
                        <textarea
                          rows={4}
                          required
                          value={formData.message}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              message: e.target.value,
                            })
                          }
                          placeholder="Tell us about your project, requirements or timeline..."
                          className="w-full min-w-0 resize-y rounded-xl border border-[#293b50] bg-[#122844] py-3.5 pl-10 pr-3 text-sm text-white outline-none transition-colors placeholder:text-slate-400 focus:border-slate-400 sm:pl-11 sm:pr-4"
                        />
                      </div>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-1">
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.025, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ duration: 0.2 }}
                        className="group inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#1FBCFE] px-6 py-3.5 font-bold text-white transition-colors hover:bg-slate-600 sm:w-auto sm:px-8 shadow-sm hover:shadow-md"
                      >
                        <span>Send Enquiry</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </motion.button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}