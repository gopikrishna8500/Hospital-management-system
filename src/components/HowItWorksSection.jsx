
import React from "react";
import { motion } from "framer-motion";
import {
  UserPlus,
  CalendarCheck,
  Stethoscope,
  ClipboardList,
  BarChart3,
  ArrowDown,
  CheckCircle2,
  HeartPulse,
  Sparkles,
} from "lucide-react";

const HowItWorksSection = () => {
  const steps = [
    {
      number: "01",
      title: "Register Patient & Create Records",
      description:
        "Register patient details and organize essential medical information within the MediTrack platform.",
      icon: UserPlus,
      tag: "Patient Registration",
    },
    {
      number: "02",
      title: "Assign Doctor & Manage Appointments",
      description:
        "Coordinate doctor assignments, consultation schedules, and patient appointment information.",
      icon: CalendarCheck,
      tag: "Appointment Management",
    },
    {
      number: "03",
      title: "Manage Treatment & Diagnostics",
      description:
        "Maintain relevant treatment information, medical records, and diagnostic details throughout the care process.",
      icon: Stethoscope,
      tag: "Patient Care",
    },
    {
      number: "04",
      title: "Organize Billing & Hospital Records",
      description:
        "Manage billing information, payment records, admissions, and other essential hospital workflows.",
      icon: ClipboardList,
      tag: "Hospital Operations",
    },
    {
      number: "05",
      title: "Review Reports & Hospital Insights",
      description:
        "Access available dashboard statistics and organized reports to support hospital administration.",
      icon: BarChart3,
      tag: "Administration",
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const stepVariants = {
    hidden: {
      opacity: 0,
      y: 35,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="relative overflow-hidden bg-slate-50 py-20 md:py-28">

      {/* Background Decorations */}
      <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-teal-100/50 blur-3xl" />

      <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-cyan-100/50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-100 bg-white px-5 py-2 shadow-sm">
            <Sparkles size={16} className="text-teal-600" />

            <span className="text-xs font-bold uppercase tracking-[0.18em] text-teal-700">
              Simple & Organized Workflow
            </span>
          </div>

          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            How{" "}
            <span className="bg-gradient-to-r from-teal-600 to-cyan-500 bg-clip-text text-transparent">
              MediTrack
            </span>{" "}
            Works
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            Explore how MediTrack brings essential hospital
            activities together through a structured workflow
            from patient registration to hospital administration.
          </p>

          <div className="mx-auto mt-7 h-1 w-24 rounded-full bg-gradient-to-r from-teal-500 to-cyan-400" />
        </motion.div>

        {/* Workflow Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="relative mx-auto max-w-5xl"
        >

          {/* Vertical Timeline Line */}
          <div className="absolute bottom-16 left-8 top-16 hidden w-0.5 bg-gradient-to-b from-teal-400 via-cyan-400 to-teal-100 md:left-1/2 md:block md:-translate-x-1/2" />

          <div className="space-y-8 md:space-y-10">

            {steps.map((step, index) => {
              const Icon = step.icon;
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={step.number}
                  variants={stepVariants}
                  className={`relative flex flex-col items-center gap-5 md:flex-row md:gap-0 ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >

                  {/* Timeline Number */}
                  <div className="absolute left-8 top-8 z-20 hidden h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border-4 border-slate-50 bg-teal-600 text-sm font-extrabold text-white shadow-lg shadow-teal-600/20 md:left-1/2 md:flex">
                    {index + 1}
                  </div>

                  {/* Step Card */}
                  <div className="w-full md:w-[46%]">

                    <motion.div
                      whileHover={{ y: -5 }}
                      className="group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-7 shadow-[0_8px_30px_rgba(15,23,42,0.05)] transition-all duration-500 hover:border-teal-200 hover:shadow-[0_20px_45px_rgba(15,23,42,0.10)] sm:p-8"
                    >

                      {/* Background Decoration */}
                      <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-teal-50 opacity-0 transition-all duration-500 group-hover:scale-150 group-hover:opacity-100" />

                      <div className="relative z-10">

                        {/* Card Top */}
                        <div className="mb-6 flex items-center justify-between">

                          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-50 to-cyan-50 text-teal-700 transition-all duration-500 group-hover:scale-110 group-hover:from-teal-600 group-hover:to-cyan-600 group-hover:text-white">
                            <Icon size={30} strokeWidth={1.8} />
                          </div>

                          <span className="text-4xl font-extrabold text-slate-100 transition-colors group-hover:text-teal-100">
                            {step.number}
                          </span>

                        </div>

                        {/* Tag */}
                        <span className="inline-flex rounded-full bg-teal-50 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-teal-700">
                          {step.tag}
                        </span>

                        {/* Title */}
                        <h3 className="mt-5 text-xl font-bold leading-snug text-slate-900 transition-colors group-hover:text-teal-700">
                          {step.title}
                        </h3>

                        {/* Description */}
                        <p className="mt-4 text-sm leading-7 text-slate-500">
                          {step.description}
                        </p>

                        {/* Bottom Accent */}
                        <div className="mt-6 flex items-center gap-2 border-t border-slate-100 pt-5">
                          <CheckCircle2
                            size={17}
                            className="text-teal-600"
                          />

                          <span className="text-xs font-semibold text-slate-500">
                            MediTrack Workflow
                          </span>
                        </div>

                      </div>
                    </motion.div>

                  </div>

                  {/* Center Connector for Desktop */}
                  <div className="hidden w-[8%] items-center justify-center md:flex">
                    <div className="h-3 w-3 rounded-full border-2 border-teal-500 bg-white shadow-sm" />
                  </div>

                  {/* Empty Alternating Column */}
                  <div className="hidden w-[46%] md:block" />

                </motion.div>
              );
            })}

          </div>
        </motion.div>

        {/* Bottom Message */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-20 rounded-3xl bg-gradient-to-r from-slate-950 via-teal-950 to-teal-800 p-8 text-center shadow-xl md:p-12"
        >

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-teal-300">
            <HeartPulse size={32} />
          </div>

          <h3 className="mt-6 text-2xl font-bold text-white md:text-3xl">
            Bringing Healthcare Operations Together
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-teal-50/80 md:text-base">
            From patient registration to administrative workflows,
            MediTrack provides a centralized experience for managing
            essential hospital activities.
          </p>

          <div className="mx-auto mt-7 flex h-1 w-24 items-center justify-center rounded-full bg-gradient-to-r from-teal-400 to-cyan-300">
            <ArrowDown size={16} className="hidden" />
          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default HowItWorksSection;
