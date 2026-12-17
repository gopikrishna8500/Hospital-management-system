
import React from "react";
import {
  FileText,
  ShieldCheck,
  Database,
  Activity,
  HeartPulse,
  LockKeyhole,
  ClipboardList,
  Stethoscope,
  Clock,
  Cloud,
  CheckCircle2,
  ArrowRight,
  Laptop,
  FileSearch,
  UserRound,
} from "lucide-react";

import { motion } from "framer-motion";


const EmrPage = () => {

  const emrFeatures = [
    {
      icon: Database,
      title: "Centralized Patient Records",
      text: "Organize patient information, medical history, treatments, and clinical documents in one digital system.",
    },
    {
      icon: ShieldCheck,
      title: "Privacy & Data Protection",
      text: "Support secure handling of patient information with controlled access and appropriate security practices.",
    },
    {
      icon: FileText,
      title: "Digital Medical Reports",
      text: "Keep medical reports, prescriptions, and clinical documentation organized for easier access.",
    },
  ];


  const capabilities = [
    {
      icon: UserRound,
      title: "Patient Profiles",
      text: "Access organized patient details and medical history.",
    },
    {
      icon: ClipboardList,
      title: "Treatment History",
      text: "Maintain records of diagnoses, treatments, and clinical notes.",
    },
    {
      icon: FileSearch,
      title: "Medical Reports",
      text: "Organize laboratory reports and medical documentation.",
    },
    {
      icon: Stethoscope,
      title: "Clinical Support",
      text: "Help healthcare professionals review relevant patient information.",
    },
  ];


  const securityHighlights = [
    "Role-based access control",
    "Organized digital documentation",
    "Controlled access to patient information",
    "Structured clinical record management",
  ];


  const fadeUp = {
    hidden: {
      opacity: 0,
      y: 30,
    },
    visible: {
      opacity: 1,
      y: 0,
    },
  };


  return (
    <div className="min-h-screen bg-slate-50">


      {/* =====================================================
          HERO SECTION
      ===================================================== */}

      <section className="relative overflow-hidden bg-linear-to-br from-[#073B42] via-[#075B61] to-[#0D8580] text-white">

        <div className="absolute inset-0 opacity-10">

          <div className="absolute -top-24 -right-20 w-96 h-96 border border-white rounded-full" />

          <div className="absolute top-20 -right-10 w-72 h-72 border border-white rounded-full" />

          <div className="absolute -bottom-40 left-10 w-96 h-96 border border-white rounded-full" />

        </div>


        <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-28">

          <div className="grid lg:grid-cols-2 gap-14 items-center">


            {/* LEFT CONTENT */}

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ duration: 0.7 }}
            >

              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-7">

                <HeartPulse
                  size={17}
                  className="text-teal-200"
                />

                <span className="text-sm font-medium text-teal-50">
                  Digital Healthcare Management
                </span>

              </div>


              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-7">

                Electronic
                <span className="block text-teal-200">
                  Medical Records
                </span>

              </h1>


              <p className="text-teal-50/90 text-base md:text-lg leading-8 max-w-xl mb-9">

                Bring patient information, medical history,
                prescriptions, and clinical reports together
                through an organized digital record management
                experience.

              </p>


              <div className="flex flex-wrap gap-4">

                <a
                  href="#emr-features"
                  className="inline-flex items-center gap-2 bg-white text-teal-900 px-7 py-4 rounded-xl font-bold shadow-lg hover:bg-teal-50 hover:-translate-y-1 transition-all duration-300"
                >

                  Explore EMR Features

                  <ArrowRight size={19} />

                </a>


                <a
                  href="/contact-us"
                  className="inline-flex items-center gap-2 border border-white/40 text-white px-7 py-4 rounded-xl font-semibold hover:bg-white/10 transition-all duration-300"
                >

                  Contact Us

                </a>

              </div>


              <div className="flex flex-wrap gap-6 mt-10">

                <div className="flex items-center gap-2 text-sm text-teal-100">

                  <ShieldCheck size={19} />

                  Security-focused design

                </div>


                <div className="flex items-center gap-2 text-sm text-teal-100">

                  <Database size={19} />

                  Organized records

                </div>

              </div>

            </motion.div>



            {/* RIGHT IMAGE */}

            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.9, x: 30 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >

              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/20">

                <img
                  src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=85"
                  alt="Healthcare professional reviewing digital medical records"
                  className="w-full h-82.5 md:h-107.5 object-cover"
                />

                <div className="absolute inset-0 bg-linear-to-t from-[#063C42]/85 via-transparent to-transparent" />


                <div className="absolute bottom-0 left-0 right-0 p-7">

                  <div className="flex items-center gap-4">

                    <div className="bg-white/20 backdrop-blur-md p-3 rounded-xl">

                      <FileText size={28} />

                    </div>

                    <div>

                      <h3 className="text-xl font-bold">
                        Smarter Medical Documentation
                      </h3>

                      <p className="text-teal-100 text-sm">
                        Organized information for better coordination.
                      </p>

                    </div>

                  </div>

                </div>

              </div>


              <motion.div
                className="absolute -bottom-6 -left-5 md:-left-8 bg-white text-slate-800 rounded-2xl shadow-xl p-4 md:p-5 flex items-center gap-4"
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >

                <div className="bg-teal-100 text-teal-700 p-3 rounded-xl">

                  <Database size={25} />

                </div>

                <div>

                  <p className="font-bold text-lg">
                    Digital Records
                  </p>

                  <p className="text-xs text-gray-500">
                    Structured patient information
                  </p>

                </div>

              </motion.div>

            </motion.div>

          </div>

        </div>

      </section>



      {/* =====================================================
          EMR INTRODUCTION
      ===================================================== */}

      <section className="max-w-7xl mx-auto px-6 py-20">

        <motion.div
          className="text-center max-w-3xl mx-auto mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
        >

          <span className="text-teal-700 font-bold text-sm uppercase tracking-[3px]">
            Modern Medical Documentation
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4 mb-5">
            A Smarter Way to Manage Patient Information
          </h2>

          <p className="text-gray-500 leading-8">

            Electronic Medical Records help healthcare
            organizations maintain structured digital
            documentation. Patient history, treatment details,
            and medical reports can be organized to support
            clinical workflows.

          </p>

        </motion.div>



        {/* FEATURE CARDS */}

        <div
          id="emr-features"
          className="grid md:grid-cols-3 gap-8"
        >

          {emrFeatures.map((feature, index) => {

            const Icon = feature.icon;

            return (

              <motion.div
                key={feature.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{
                  duration: 0.5,
                  delay: index * 0.15,
                }}
                className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
              >

                <div className="w-16 h-16 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center mb-6">

                  <Icon size={30} />

                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-4">

                  {feature.title}

                </h3>

                <p className="text-gray-500 leading-7">

                  {feature.text}

                </p>

              </motion.div>

            );

          })}

        </div>

      </section>



      {/* =====================================================
          EMR WORKFLOW SECTION
      ===================================================== */}

      <section className="bg-white py-20">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid lg:grid-cols-2 gap-14 items-center">


            {/* IMAGE */}

            <motion.div
              className="relative"
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >

              <div className="rounded-3xl overflow-hidden shadow-xl">

                <img
                  src="https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=1200&q=85"
                  alt="Healthcare professional working with digital patient information"
                  className="w-full h-87.5 md:h-120 object-cover"
                />

              </div>


              <div className="absolute -bottom-7 right-5 md:-right-7 bg-teal-800 text-white rounded-2xl p-6 shadow-xl">

                <div className="flex items-center gap-3">

                  <Activity size={28} />

                  <div>

                    <p className="font-bold text-lg">
                      Digital Workflow
                    </p>

                    <p className="text-teal-100 text-sm">
                      Organized documentation
                    </p>

                  </div>

                </div>

              </div>

            </motion.div>



            {/* CONTENT */}

            <motion.div
              initial={{ opacity: 0, x: 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >

              <span className="text-teal-700 font-bold text-sm uppercase tracking-[3px]">
                Connected Information
              </span>


              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4 mb-6">

                Keep Important Medical Information Organized

              </h2>


              <p className="text-gray-500 leading-8 mb-8">

                A structured EMR approach helps healthcare
                professionals review relevant patient information
                and maintain continuity across clinical workflows.

              </p>


              <div className="space-y-5">

                {[
                  "Patient demographics and profiles",
                  "Medical history and treatment records",
                  "Prescriptions and clinical notes",
                  "Laboratory reports and documentation",
                ].map((item) => (

                  <div
                    key={item}
                    className="flex items-center gap-3"
                  >

                    <div className="bg-teal-100 text-teal-700 rounded-full p-1">

                      <CheckCircle2 size={19} />

                    </div>

                    <span className="text-slate-700 font-medium">
                      {item}
                    </span>

                  </div>

                ))}

              </div>

            </motion.div>

          </div>

        </div>

      </section>



      {/* =====================================================
          EMR CAPABILITIES
      ===================================================== */}

      <section className="bg-slate-100 py-20">

        <div className="max-w-7xl mx-auto px-6">

          <motion.div
            className="text-center max-w-2xl mx-auto mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
          >

            <span className="text-teal-700 font-bold text-sm uppercase tracking-[3px]">
              Core Capabilities
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4 mb-4">
              Everything in One Organized System
            </h2>

            <p className="text-gray-500 leading-7">
              Support everyday hospital documentation with
              structured information and accessible records.
            </p>

          </motion.div>


          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {capabilities.map((item, index) => {

              const Icon = item.icon;

              return (

                <motion.div
                  key={item.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  className="bg-white rounded-2xl p-7 shadow-sm border border-slate-100 hover:shadow-lg transition-all duration-300"
                >

                  <div className="bg-teal-50 text-teal-700 w-14 h-14 flex items-center justify-center rounded-xl mb-5">

                    <Icon size={27} />

                  </div>

                  <h3 className="font-bold text-lg text-slate-900 mb-3">
                    {item.title}
                  </h3>

                  <p className="text-gray-500 text-sm leading-6">
                    {item.text}
                  </p>

                </motion.div>

              );

            })}

          </div>

        </div>

      </section>



      {/* =====================================================
          SECURITY SECTION
      ===================================================== */}

      <section className="bg-white py-20">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid lg:grid-cols-2 gap-14 items-center">


            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >

              <div className="bg-teal-100 text-teal-800 w-16 h-16 flex items-center justify-center rounded-2xl mb-7">

                <LockKeyhole size={31} />

              </div>


              <span className="text-teal-700 font-bold text-sm uppercase tracking-[3px]">
                Information Security
              </span>


              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4 mb-6">

                Patient Information Deserves Careful Protection

              </h2>


              <p className="text-gray-500 leading-8 mb-8">

                Medical information is sensitive. A well-designed
                record management system should support appropriate
                access controls, responsible information handling,
                and secure documentation practices.

              </p>


              <div className="space-y-5">

                {securityHighlights.map((item) => (

                  <div
                    key={item}
                    className="flex items-center gap-3"
                  >

                    <div className="bg-teal-100 text-teal-700 rounded-full p-1">

                      <CheckCircle2 size={19} />

                    </div>

                    <span className="text-slate-700 font-medium">
                      {item}
                    </span>

                  </div>

                ))}

              </div>

            </motion.div>



            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >

              <div className="rounded-3xl overflow-hidden shadow-xl">

                <img
                  src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85"
                  alt="Digital information security and computer technology"
                  className="w-full h-87.5 md:h-112.5 object-cover"
                />

              </div>


              <div className="absolute -bottom-6 -left-4 md:-left-7 bg-white rounded-2xl shadow-xl p-5 flex items-center gap-4">

                <div className="bg-blue-100 text-blue-700 p-3 rounded-xl">

                  <ShieldCheck size={27} />

                </div>

                <div>

                  <p className="font-bold text-slate-900">
                    Controlled Access
                  </p>

                  <p className="text-sm text-gray-500">
                    Responsible record handling
                  </p>

                </div>

              </div>

            </motion.div>

          </div>

        </div>

      </section>



      {/* =====================================================
          FINAL CALL TO ACTION
      ===================================================== */}

      <section className="relative overflow-hidden bg-linear-to-r from-[#073B42] to-teal-700 py-20 px-6">

        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full border border-white/10" />

        <div className="absolute -bottom-32 -left-20 w-96 h-96 rounded-full border border-white/10" />


        <motion.div
          className="relative max-w-4xl mx-auto text-center text-white"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >

          <div className="flex justify-center mb-6">

            <div className="bg-white/10 border border-white/20 p-5 rounded-2xl">

              <Laptop size={38} />

            </div>

          </div>


          <span className="text-teal-200 font-bold text-sm uppercase tracking-[3px]">
            Digital Healthcare
          </span>


          <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-6">

            Make Medical Records More Organized

          </h2>


          <p className="text-teal-100 text-base md:text-lg leading-8 max-w-2xl mx-auto mb-9">

            Discover how digital medical record management
            can support your hospital's documentation and
            day-to-day clinical workflows.

          </p>


          <a
            href="/contact-us"
            className="inline-flex items-center justify-center gap-3 bg-white text-teal-900 px-9 py-4 rounded-xl font-bold shadow-xl hover:bg-teal-50 hover:-translate-y-1 transition-all duration-300"
          >

            Contact Our Team

            <ArrowRight size={20} />

          </a>

        </motion.div>

      </section>

    </div>
  );
};


export default EmrPage;
