
import React from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Clock,
  Cloud,
  HeartPulse,
  CheckCircle2,
  ArrowUpRight,
  Stethoscope,
} from "lucide-react";

const WhyChooseUsSection = () => {
  const points = [
    {
      icon: ShieldCheck,
      title: "Security-Conscious Design",
      desc: "Organize patient and hospital information with structured access and role-based workflows, according to your system configuration.",
      number: "01",
      color: "from-teal-500 to-emerald-500",
      bg: "bg-teal-50",
      iconColor: "text-teal-600",
    },
    {
      icon: Clock,
      title: "Simplified Workflows",
      desc: "Manage appointments, patient records, and everyday hospital activities through a more organized digital workflow.",
      number: "02",
      color: "from-blue-500 to-cyan-500",
      bg: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      icon: Cloud,
      title: "Flexible Access",
      desc: "Work with your hospital management system through supported devices and configured deployment environments.",
      number: "03",
      color: "from-violet-500 to-indigo-500",
      bg: "bg-violet-50",
      iconColor: "text-violet-600",
    },
    {
      icon: HeartPulse,
      title: "Patient-Focused Approach",
      desc: "Support healthcare teams with organized patient information and coordinated administrative processes.",
      number: "04",
      color: "from-rose-500 to-pink-500",
      bg: "bg-rose-50",
      iconColor: "text-rose-600",
    },
  ];

  const containerVariants = {
    hidden: {
      opacity: 0,
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.18,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 40,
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
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-teal-50/40 py-20 md:py-28">

      {/* Background Decorations */}
      <div className="absolute -top-20 -left-20 w-80 h-80 bg-teal-100/40 rounded-full blur-3xl" />

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-100/40 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-teal-50 border border-teal-100 text-teal-700 px-5 py-2 rounded-full mb-6">
            <Stethoscope size={17} />
            <span className="text-sm font-semibold tracking-wide">
              The MediTrack Advantage
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight mb-6">
            Why Choose{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-cyan-500">
              MediTrack?
            </span>
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            A smarter way to organize hospital operations, support
            healthcare professionals, and manage essential patient
            information through one integrated platform.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7"
        >
          {points.map((item) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.number}
                variants={cardVariants}
                whileHover={{ y: -10 }}
                className="group relative bg-white border border-gray-100 rounded-3xl p-8 shadow-lg shadow-slate-200/50 hover:shadow-2xl hover:shadow-teal-900/10 transition-shadow duration-300 overflow-hidden"
              >

                {/* Card Number */}
                <div className="absolute top-7 right-7 text-5xl font-extrabold text-slate-100 group-hover:text-teal-50 transition-colors duration-300">
                  {item.number}
                </div>

                {/* Icon */}
                <div
                  className={`relative w-16 h-16 ${item.bg} rounded-2xl flex items-center justify-center mb-7 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon
                    size={31}
                    className={item.iconColor}
                    strokeWidth={1.8}
                  />
                </div>

                {/* Card Content */}
                <h3 className="relative text-xl font-bold text-slate-900 mb-4 group-hover:text-teal-700 transition-colors duration-300">
                  {item.title}
                </h3>

                <p className="text-gray-600 text-sm leading-7 mb-7">
                  {item.desc}
                </p>

                {/* Bottom Indicator */}
                <div className="flex items-center gap-2">
                  <div
                    className={`h-1 w-10 rounded-full bg-gradient-to-r ${item.color} group-hover:w-16 transition-all duration-300`}
                  />

                  <CheckCircle2
                    size={16}
                    className="text-teal-500"
                  />
                </div>

                {/* Hover Accent */}
                <div
                  className={`absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r ${item.color} group-hover:w-full transition-all duration-500`}
                />

              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16"
        >
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-teal-900 to-cyan-900 p-8 md:p-12">

            {/* Decorative Shapes */}
            <div className="absolute -top-20 -right-10 w-72 h-72 rounded-full bg-cyan-400/10 blur-3xl" />

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">

              <div className="text-center md:text-left max-w-2xl">
                <div className="inline-flex items-center gap-2 text-cyan-200 text-sm font-semibold mb-4">
                  <HeartPulse size={18} />
                  <span>Designed Around Healthcare Workflows</span>
                </div>

                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  Bring Your Hospital Operations Together
                </h3>

                <p className="text-teal-100 leading-relaxed">
                  Make everyday hospital administration more organized
                  with a platform that brings essential management
                  workflows into one place.
                </p>
              </div>

              <div className="shrink-0">
                <div className="w-20 h-20 rounded-3xl bg-white/10 border border-white/20 flex items-center justify-center">
                  <Stethoscope
                    size={42}
                    className="text-cyan-300"
                    strokeWidth={1.5}
                  />
                </div>
              </div>

            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default WhyChooseUsSection;
