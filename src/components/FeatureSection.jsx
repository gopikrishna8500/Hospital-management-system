
import React from "react";
import {
  UserCheck,
  FileText,
  CalendarCheck,
  CreditCard,
  Box,
  Activity,
  ArrowUpRight,
  ShieldCheck,
  Stethoscope,
  ClipboardList,
  HeartPulse,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const FeaturesSection = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: UserCheck,
      number: "01",
      title: "Patient Management",
      description:
        "Organize patient registration, admission records, patient history, and ward allocation through a centralized management workflow.",
      tag: "Patient Care",
    },
    {
      icon: FileText,
      number: "02",
      title: "Electronic Medical Records",
      description:
        "Keep patient medical information organized, including treatment history, prescriptions, diagnostic details, and available reports.",
      tag: "Digital Records",
    },
    {
      icon: CalendarCheck,
      number: "03",
      title: "Appointments Management",
      description:
        "Manage patient appointment requests, doctor schedules, consultation details, and appointment records in one place.",
      tag: "Scheduling",
    },
    {
      icon: CreditCard,
      number: "04",
      title: "Billing Management",
      description:
        "Organize billing records, payment information, invoices, and related financial workflows for hospital operations.",
      tag: "Finance",
    },
    {
      icon: Box,
      number: "05",
      title: "Inventory & Pharmacy",
      description:
        "Manage pharmacy and inventory information with organized stock records and medicine-related operational workflows.",
      tag: "Inventory",
    },
    {
      icon: Activity,
      number: "06",
      title: "Admin Dashboard",
      description:
        "Access a centralized dashboard for hospital management activities, available statistics, records, and operational insights.",
      tag: "Administration",
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 35,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="relative overflow-hidden bg-white py-20 md:py-28">

      {/* Background Decorations */}
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-teal-50 blur-3xl" />

      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-100 bg-teal-50/70 px-5 py-2">
            <Sparkles size={16} className="text-teal-600" />

            <span className="text-xs font-bold uppercase tracking-[0.18em] text-teal-700">
              Powerful Healthcare Solutions
            </span>
          </div>

          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Core Features of{" "}
            <span className="bg-gradient-to-r from-teal-600 to-cyan-500 bg-clip-text text-transparent">
              MediTrack
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            Simplify hospital operations with an integrated management
            platform designed to organize patient information,
            appointments, billing, and essential healthcare workflows.
          </p>

          <div className="mx-auto mt-7 h-1 w-24 rounded-full bg-gradient-to-r from-teal-500 to-cyan-400" />
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.number}
                variants={cardVariants}
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-7 shadow-[0_8px_30px_rgba(15,23,42,0.04)] transition-all duration-500 hover:border-teal-200 hover:shadow-[0_20px_45px_rgba(15,23,42,0.10)] sm:p-8"
              >

                {/* Top Decoration */}
                <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-teal-50 opacity-0 transition-all duration-500 group-hover:scale-150 group-hover:opacity-100" />

                <div className="relative z-10">

                  {/* Card Header */}
                  <div className="mb-7 flex items-center justify-between">

                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-50 to-cyan-50 text-teal-700 shadow-sm transition-all duration-500 group-hover:scale-110 group-hover:from-teal-600 group-hover:to-cyan-600 group-hover:text-white">
                      <Icon size={30} strokeWidth={1.8} />
                    </div>

                    <span className="text-3xl font-extrabold text-slate-100 transition-colors duration-300 group-hover:text-teal-100">
                      {feature.number}
                    </span>

                  </div>

                  {/* Category */}
                  <span className="inline-flex rounded-full bg-slate-100 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 transition-colors duration-300 group-hover:bg-teal-50 group-hover:text-teal-700">
                    {feature.tag}
                  </span>

                  {/* Title */}
                  <h3 className="mt-5 text-xl font-bold leading-snug text-slate-900 transition-colors duration-300 group-hover:text-teal-700">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-4 min-h-[100px] text-sm leading-7 text-slate-500">
                    {feature.description}
                  </p>

                  {/* Bottom Accent */}
                  <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5">

                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      MediTrack Platform
                    </span>

                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-50 text-slate-400 transition-all duration-300 group-hover:translate-x-1 group-hover:bg-teal-600 group-hover:text-white">
                      <ArrowUpRight size={19} />
                    </div>

                  </div>

                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom Information Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 rounded-3xl border border-teal-100 bg-gradient-to-r from-teal-50 via-white to-cyan-50 p-8 md:p-10"
        >
          <div className="flex flex-col items-center justify-between gap-7 text-center md:flex-row md:text-left">

            <div className="flex flex-col items-center gap-5 sm:flex-row">

              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-teal-600 text-white shadow-lg shadow-teal-600/20">
                <ShieldCheck size={30} />
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  One Platform. Connected Hospital Workflows.
                </h3>

                <p className="mt-2 max-w-xl text-sm leading-7 text-slate-600">
                  Bring essential hospital management activities
                  together with MediTrack's integrated platform.
                </p>
              </div>

            </div>

            <button
              onClick={() => navigate("/contact-us")}
              className="inline-flex shrink-0 items-center gap-3 rounded-xl bg-teal-700 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-teal-700/20 transition-all duration-300 hover:-translate-y-1 hover:bg-teal-800 hover:shadow-xl"
            >
              Get in Touch

              <ArrowUpRight size={19} />
            </button>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default FeaturesSection;
