
import React from "react";
import {
  Microscope,
  FileSearch,
  Clock,
  FlaskConical,
  Activity,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  TestTube,
  ClipboardList,
  HeartPulse,
  Stethoscope,
} from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const LabTestsPage = () => {
  const services = [
    {
      icon: Microscope,
      title: "Advanced Laboratory Testing",
      description:
        "Laboratory investigations supported by appropriate diagnostic equipment and qualified laboratory professionals.",
      color: "text-teal-600",
      bg: "bg-teal-50",
    },
    {
      icon: FileSearch,
      title: "Digital Diagnostic Reports",
      description:
        "A convenient digital reporting experience to help patients and healthcare professionals access test information.",
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      icon: Clock,
      title: "Efficient Report Processing",
      description:
        "A streamlined testing and reporting workflow designed to support timely clinical decisions.",
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      icon: FlaskConical,
      title: "Clinical Pathology",
      description:
        "Diagnostic laboratory investigations that support the evaluation of different health conditions.",
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      icon: Activity,
      title: "Health Monitoring",
      description:
        "Diagnostic testing that can help healthcare professionals monitor a patient's health over time.",
      color: "text-rose-600",
      bg: "bg-rose-50",
    },
    {
      icon: ShieldCheck,
      title: "Quality-Focused Processes",
      description:
        "Careful sample handling and laboratory procedures designed to support reliable diagnostic reporting.",
      color: "text-indigo-600",
      bg: "bg-indigo-50",
    },
  ];

  const process = [
    {
      number: "01",
      icon: ClipboardList,
      title: "Book Your Test",
      description:
        "Contact the hospital or visit the laboratory to understand the available tests and preparation requirements.",
    },
    {
      number: "02",
      icon: TestTube,
      title: "Sample Collection",
      description:
        "The laboratory team collects the required sample following the applicable collection procedures.",
    },
    {
      number: "03",
      icon: Microscope,
      title: "Laboratory Analysis",
      description:
        "The collected sample is processed and examined using the appropriate laboratory methods.",
    },
    {
      number: "04",
      icon: FileSearch,
      title: "Receive Your Report",
      description:
        "Once verified and released, your diagnostic report can be accessed through the available hospital reporting process.",
    },
  ];

  return (
    <div className="min-h-screen overflow-hidden bg-slate-50">

      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-slate-950 via-teal-950 to-teal-800 px-6 pb-32 pt-20 text-white">

        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-teal-400/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          <motion.div
            initial={{ opacity: 0, x: -45 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-teal-300/30 bg-white/10 px-4 py-2 text-sm font-medium text-teal-100 backdrop-blur-md">
              <Microscope size={17} />
              Laboratory & Diagnostic Services
            </div>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Better Insights.
              <span className="block text-teal-300">
                Better Healthcare.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Diagnostic laboratory services play an important role in
              understanding health conditions and supporting informed
              medical decisions. Explore our laboratory and diagnostic
              service information.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-7 py-4 font-semibold text-white shadow-lg shadow-teal-950/30 transition duration-300 hover:-translate-y-1 hover:bg-teal-400"
              >
                Contact Our Team
                <ArrowRight size={19} />
              </Link>

              <a
                href="#lab-services"
                className="rounded-xl border border-white/25 bg-white/10 px-7 py-4 font-semibold text-white backdrop-blur-sm transition duration-300 hover:bg-white/20"
              >
                Explore Services
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="text-teal-300" size={18} />
                Diagnostic Support
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle2 className="text-teal-300" size={18} />
                Patient-Focused Care
              </div>
            </div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.9, y: 25 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <div className="absolute -inset-5 rounded-[2rem] bg-teal-400/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/10 p-3 shadow-2xl backdrop-blur-sm">

              <img
                src="https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1200&q=85"
                alt="Modern medical laboratory equipment"
                className="h-[350px] w-full rounded-[1.5rem] object-cover sm:h-[440px]"
              />

              <div className="absolute bottom-8 left-8 right-8 rounded-2xl border border-white/20 bg-slate-950/75 p-5 backdrop-blur-xl">
                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-teal-500/20 p-3 text-teal-300">
                    <HeartPulse size={28} />
                  </div>

                  <div>
                    <h3 className="font-bold text-white">
                      Supporting Better Decisions
                    </h3>
                    <p className="mt-1 text-sm text-slate-300">
                      Diagnostic information for healthcare professionals.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </motion.div>

        </div>

        <div className="absolute bottom-0 left-0 w-full">
          <svg
            viewBox="0 0 1440 120"
            className="block h-16 w-full sm:h-24"
            preserveAspectRatio="none"
          >
            <path
              fill="#f8fafc"
              d="M0,64 C240,120 480,10 720,55 C960,100 1200,120 1440,45 L1440,120 L0,120 Z"
            />
          </svg>
        </div>

      </section>

      {/* INTRODUCTION */}
      <section className="px-6 py-16 sm:py-20">

        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="font-semibold uppercase tracking-[0.2em] text-teal-600">
              Laboratory Excellence
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
              Diagnostic Services That Support
              <span className="text-teal-600"> Better Care</span>
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Laboratory investigations provide valuable information
              that helps healthcare professionals assess patient health,
              identify potential concerns and monitor treatment progress.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Our diagnostic service information is designed to help
              patients understand the testing process, sample collection
              and report access.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Information about diagnostic testing",
                "Guidance on sample collection procedures",
                "Support for understanding laboratory reports",
                "A patient-focused testing experience",
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <CheckCircle2
                    className="mt-1 shrink-0 text-teal-600"
                    size={20}
                  />
                  <span className="text-slate-700">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=1000&q=85"
              alt="Healthcare professional working in a diagnostic laboratory"
              className="h-[400px] w-full rounded-3xl object-cover shadow-xl"
            />

            <div className="absolute -bottom-6 -left-4 rounded-2xl bg-white p-5 shadow-xl sm:-left-7">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-teal-50 p-3 text-teal-600">
                  <Stethoscope size={27} />
                </div>
                <div>
                  <p className="font-bold text-slate-900">
                    Clinical Support
                  </p>
                  <p className="text-sm text-slate-500">
                    Informed healthcare decisions
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>

      </section>

      {/* LAB SERVICES */}
      <section id="lab-services" className="bg-white px-6 py-20">

        <div className="mx-auto max-w-7xl">

          <motion.div
            className="mx-auto mb-14 max-w-2xl text-center"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="font-semibold uppercase tracking-[0.2em] text-teal-600">
              What We Offer
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Laboratory & Diagnostic Services
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Explore the different aspects of laboratory testing and
              diagnostic support that contribute to patient care.
            </p>
          </motion.div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.div
                  key={service.title}
                  className="group rounded-2xl border border-slate-100 bg-slate-50 p-8 transition duration-300 hover:-translate-y-2 hover:border-teal-100 hover:bg-white hover:shadow-xl"
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div
                    className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl ${service.bg} transition duration-300 group-hover:scale-110`}
                  >
                    <Icon size={31} className={service.color} />
                  </div>

                  <h3 className="text-xl font-bold text-slate-900">
                    {service.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-600">
                    {service.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 font-semibold text-teal-700">
                    <span>Learn More</span>
                    <ArrowRight
                      size={17}
                      className="transition group-hover:translate-x-1"
                    />
                  </div>
                </motion.div>
              );
            })}

          </div>

        </div>

      </section>

      {/* TESTING PROCESS */}
      <section className="bg-slate-50 px-6 py-20">

        <div className="mx-auto max-w-7xl">

          <motion.div
            className="mx-auto mb-16 max-w-2xl text-center"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="font-semibold uppercase tracking-[0.2em] text-teal-600">
              Simple Process
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              How Laboratory Testing Works
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Understand the typical steps involved in a diagnostic
              laboratory visit.
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

            {process.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.number}
                  className="relative rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12 }}
                >
                  <div className="mb-6 flex items-center justify-between">
                    <div className="rounded-xl bg-teal-50 p-4 text-teal-700">
                      <Icon size={28} />
                    </div>

                    <span className="text-3xl font-extrabold text-slate-100">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900">
                    {step.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {step.description}
                  </p>

                  {index !== process.length - 1 && (
                    <div className="absolute -right-5 top-12 z-10 hidden text-teal-300 lg:block">
                      <ArrowRight size={25} />
                    </div>
                  )}
                </motion.div>
              );
            })}

          </div>

        </div>

      </section>

      {/* IMAGE / TRUST SECTION */}
      <section className="px-6 py-20">

        <div className="mx-auto grid max-w-7xl items-center gap-12 overflow-hidden rounded-[2rem] bg-gradient-to-br from-teal-950 to-slate-900 p-8 text-white shadow-2xl sm:p-12 lg:grid-cols-2">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="font-semibold uppercase tracking-[0.2em] text-teal-300">
              Patient-Centered Diagnostics
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
              Every Test Is a Step Towards
              <span className="text-teal-300"> Better Understanding.</span>
            </h2>

            <p className="mt-6 leading-8 text-slate-300">
              Understanding your diagnostic testing process can make
              your healthcare journey easier. Our team can guide you
              regarding available tests, preparation instructions and
              report-related queries.
            </p>

            <Link
              to="/contact-us"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-teal-500 px-7 py-4 font-semibold text-white transition hover:-translate-y-1 hover:bg-teal-400"
            >
              Get In Touch
              <ArrowRight size={19} />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <img
              src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1100&q=85"
              alt="Medical laboratory diagnostic work"
              className="h-[340px] w-full rounded-2xl object-cover shadow-2xl sm:h-[400px]"
            />
          </motion.div>

        </div>

      </section>

      {/* FINAL CTA */}
      <section className="px-6 pb-20">

        <motion.div
          className="mx-auto max-w-5xl rounded-3xl border border-teal-100 bg-white p-8 text-center shadow-lg sm:p-12"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
            <FileSearch size={32} />
          </div>

          <h2 className="mt-6 text-3xl font-extrabold text-slate-900">
            Need Information About a Lab Test?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
            Contact our team for information about available diagnostic
            services, sample collection and laboratory reporting.
          </p>

          <Link
            to="/contact-us"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-teal-700 px-8 py-4 font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-teal-800"
          >
            Contact Us
            <ArrowRight size={19} />
          </Link>
        </motion.div>

      </section>

    </div>
  );
};

export default LabTestsPage;
