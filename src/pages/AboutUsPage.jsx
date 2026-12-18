
import React from "react";
import { useNavigate } from "react-router-dom";
import {
  HeartPulse,
  ShieldCheck,
  Award,
  Clock,
  CheckCircle2,
  ArrowRight,
  Target,
  Eye,
  Stethoscope,
  Activity,
  Users,
  Sparkles,
  Quote,
  LockKeyhole,
  CalendarCheck,
  Building2,
  Heart,
} from "lucide-react";

import { motion, useReducedMotion } from "framer-motion";

const images = {
  hero: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=85",
  hospital: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=85",
  doctor: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=85",
  team: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?auto=format&fit=crop&w=1000&q=85",
  care: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=85",
};

const AboutUs = () => {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.2 : 0.65,
        ease: "easeOut",
      },
    },
  };

  const fadeLeft = {
    hidden: {
      opacity: 0,
      x: shouldReduceMotion ? 0 : -35,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: shouldReduceMotion ? 0.2 : 0.7,
        ease: "easeOut",
      },
    },
  };

  const fadeRight = {
    hidden: {
      opacity: 0,
      x: shouldReduceMotion ? 0 : 35,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: shouldReduceMotion ? 0.2 : 0.7,
        ease: "easeOut",
      },
    },
  };

  const stagger = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
      },
    },
  };

  const floatAnimation = (distance = 9, duration = 5) =>
    shouldReduceMotion
      ? {}
      : {
          y: [0, -distance, 0],
          transition: {
            duration,
            repeat: Infinity,
            ease: "easeInOut",
          },
        };

  const coreValues = [
    {
      icon: ShieldCheck,
      title: "Integrity & Trust",
      desc: "We value the privacy, security and trust of patients and healthcare professionals.",
      number: "01",
    },
    {
      icon: HeartPulse,
      title: "Patient First",
      desc: "We believe technology should simplify healthcare and support better patient experiences.",
      number: "02",
    },
    {
      icon: Award,
      title: "Excellence",
      desc: "We continuously strive to improve the quality, usability and reliability of our platform.",
      number: "03",
    },
  ];

  const journey = [
    {
      year: "2022",
      title: "The Beginning",
      text: "Started development of a smart hospital administration system with a vision to simplify healthcare operations.",
    },
    {
      year: "2023",
      title: "Growing Capabilities",
      text: "Introduced role-based access and expanded the platform's hospital management capabilities.",
    },
    {
      year: "2024",
      title: "Expanding the Platform",
      text: "Developed additional modules for appointments, billing, patient records and hospital administration.",
    },
  ];

  const capabilities = [
    {
      icon: Users,
      title: "Patient Management",
      text: "Organized patient information and records.",
    },
    {
      icon: CalendarCheck,
      title: "Appointments",
      text: "Simplified appointment scheduling.",
    },
    {
      icon: Building2,
      title: "Hospital Operations",
      text: "Support for essential administrative workflows.",
    },
    {
      icon: Activity,
      title: "Reports & Insights",
      text: "Access to useful management information.",
    },
  ];

  const gallery = [
    {
      image: images.hospital,
      title: "Modern Healthcare Spaces",
      text: "A connected environment for organized hospital operations.",
    },
    {
      image: images.doctor,
      title: "People Behind Patient Care",
      text: "Supporting the professionals who make healthcare possible.",
    },
    {
      image: images.team,
      title: "Better Team Collaboration",
      text: "Bringing healthcare teams and information together.",
    },
  ];

  const testimonials = [
    {
      text: "Digital tools that bring patient information and administrative processes together can support more efficient hospital management.",
      name: "Healthcare Administrator",
      role: "Hospital Administration",
      initials: "HA",
    },
    {
      text: "Technology should make everyday healthcare workflows easier, allowing teams to focus more on patients and less on manual processes.",
      name: "Healthcare Professional",
      role: "Clinical Operations",
      initials: "HP",
    },
  ];

  const sectionViewport = {
    once: true,
    amount: 0.15,
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-slate-50 text-slate-800">

      {/* ================= HERO ================= */}

      <section className="relative isolate overflow-hidden bg-[#071D35] pb-24 pt-16 text-white sm:pb-28 sm:pt-20 md:pt-24 lg:pb-32">

        {/* Background decorations */}
        {!shouldReduceMotion && (
          <>
            <motion.div
              animate={{
                scale: [1, 1.12, 1],
                opacity: [0.16, 0.28, 0.16],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute -right-32 -top-40 h-72 w-72 rounded-full bg-teal-400 blur-[100px] sm:h-96 sm:w-96 lg:h-125 lg:w-125"
            />

            <motion.div
              animate={{
                scale: [1.1, 1, 1.1],
                opacity: [0.12, 0.24, 0.12],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute -bottom-40 -left-32 h-72 w-72 rounded-full bg-blue-500 blur-[100px] sm:h-96 sm:w-96 lg:h-112.5 lg:w-112.5"
            />
          </>
        )}

        {/* Background grid */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.045]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
        </div>

        <div className="relative mx-auto w-full max-w-350 px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-12 xl:gap-16">

            {/* Hero content */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="min-w-0 text-center lg:text-left"
            >
              <motion.span
                variants={fadeUp}
                className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-400/10 px-4 py-2 text-xs font-bold tracking-wider text-teal-300 sm:text-sm"
              >
                <Sparkles size={16} />
                ABOUT MEDITRACK
              </motion.span>

              <motion.h1
                variants={fadeUp}
                className="mb-6 text-3xl font-extrabold leading-[1.2] tracking-tight sm:text-4xl md:text-5xl lg:text-[3.25rem] xl:text-6xl"
              >
                Transforming Healthcare

                <span className="mt-2 block text-teal-400">
                  Through Technology
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="mx-auto max-w-xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8 lg:mx-0 lg:text-lg"
              >
                MediTrack brings healthcare operations together
                through intelligent digital solutions. Our goal is
                to simplify hospital management, organize
                information and support healthcare professionals
                in delivering better patient care.
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap lg:justify-start"
              >
                <button
                  type="button"
                  onClick={() => navigate("/contact-us")}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-teal-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-teal-900/30 transition-all duration-300 hover:-translate-y-1 hover:bg-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-300 focus:ring-offset-2 focus:ring-offset-[#071D35] sm:px-7 sm:text-base"
                >
                  Get in Touch
                  <ArrowRight size={18} />
                </button>

                <button
                  type="button"
                  onClick={() => navigate("/services")}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/25 px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:border-teal-300 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-teal-300 sm:px-7 sm:text-base"
                >
                  Explore Services
                </button>
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-xs font-medium text-slate-300 sm:gap-x-7 sm:text-sm lg:justify-start"
              >
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="shrink-0 text-teal-400" />
                  Patient-focused
                </span>

                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="shrink-0 text-teal-400" />
                  Connected workflows
                </span>
              </motion.div>
            </motion.div>

            {/* Hero image */}
            <motion.div
              initial={{
                opacity: 0,
                scale: shouldReduceMotion ? 1 : 0.94,
                x: shouldReduceMotion ? 0 : 25,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                x: 0,
              }}
              transition={{
                duration: shouldReduceMotion ? 0.2 : 0.8,
                ease: "easeOut",
                delay: 0.15,
              }}
              className="relative mx-auto w-full max-w-162.5 pb-7 lg:pb-4"
            >
              <motion.div animate={floatAnimation(9, 5)} className="relative">

                <div className="absolute -inset-2 rotate-2 rounded-4xl border border-teal-300/30 sm:-inset-3 sm:rounded-[2.5rem]" />

                <div className="relative overflow-hidden rounded-[1.6rem] shadow-2xl shadow-black/30 sm:rounded-4xl">
                  <img
                    src={images.hero}
                    alt="Healthcare professional working in a modern medical environment"
                    fetchPriority="high"
                    className="aspect-4/3 w-full object-cover sm:aspect-5/4 lg:aspect-4/3"
                  />

                  <div className="absolute inset-0 bg-linear-to-t from-[#071D35]/85 via-transparent to-transparent" />

                  <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7 md:p-8">
                    <p className="mb-2 text-xs font-bold tracking-widest text-teal-300 sm:text-sm">
                      SMARTER HEALTHCARE
                    </p>

                    <h3 className="max-w-md text-xl font-bold leading-tight text-white sm:text-2xl md:text-3xl">
                      Technology that supports better care.
                    </h3>
                  </div>
                </div>
              </motion.div>

              {/* Floating feature card */}
              <motion.div
                animate={floatAnimation(7, 4)}
                className="absolute -bottom-1 left-3 right-3 mx-auto flex max-w-70 items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3.5 text-slate-800 shadow-2xl sm:-bottom-3 sm:left-5 sm:right-auto sm:max-w-none sm:p-4 md:left-8"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 sm:h-12 sm:w-12">
                  <HeartPulse size={25} />
                </div>

                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#102A43] sm:text-base">
                    Healthcare First
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    People at the centre
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Bottom wave */}
        <div className="pointer-events-none absolute bottom-0 left-0 w-full overflow-hidden leading-none">
          <svg
            viewBox="0 0 1440 120"
            className="h-12 w-full sm:h-16 md:h-24"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0,64 C320,120 600,110 900,70 C1150,36 1320,40 1440,65 L1440,120 L0,120 Z"
              fill="#f8fafc"
            />
          </svg>
        </div>
      </section>

      <main className="mx-auto w-full max-w-350 px-4 py-14 sm:px-6 sm:py-16 md:py-20 lg:px-10 xl:px-14">

        {/* ================= INTRO ================= */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewport}
          variants={fadeUp}
          className="mx-auto mb-16 max-w-3xl text-center md:mb-20"
        >
          <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-600 sm:text-sm">
            Who We Are
          </span>

          <h2 className="mt-3 text-2xl font-extrabold leading-tight text-[#102A43] sm:text-3xl md:text-4xl">
            Technology With a Purpose
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base sm:leading-8">
            Building a connected healthcare experience through
            thoughtful technology, simplified workflows and
            patient-focused digital solutions.
          </p>
        </motion.div>

        {/* ================= OUR STORY ================= */}

        <section className="mb-24 grid items-center gap-12 md:mb-28 lg:grid-cols-2 lg:gap-16">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={sectionViewport}
            variants={fadeLeft}
            className="relative mx-auto w-full max-w-150 pb-8 pr-3 sm:pb-10 sm:pr-5"
          >
            <div className="absolute -left-2 -top-3 h-20 w-20 rounded-3xl bg-teal-100 sm:-left-4 sm:-top-5 sm:h-28 sm:w-28" />

            <img
              src={images.care}
              alt="Healthcare professional providing patient care"
              loading="lazy"
              className="relative aspect-4/3 w-full rounded-3xl object-cover shadow-xl sm:aspect-5/4 lg:aspect-4/3"
            />

            <motion.div
              animate={floatAnimation(7, 4)}
              className="absolute -bottom-1 right-0 z-10 w-[min(85%,270px)] rounded-2xl border border-slate-100 bg-white p-4 shadow-xl sm:-bottom-2 sm:right-0 sm:p-5"
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700 sm:h-11 sm:w-11">
                <Stethoscope size={23} />
              </div>

              <h3 className="text-sm font-bold text-[#102A43] sm:text-base">
                Care Meets Technology
              </h3>

              <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm sm:leading-6">
                Designed to simplify everyday healthcare workflows.
              </p>
            </motion.div>

            <div className="absolute -bottom-3 -left-2 -z-10 h-20 w-20 rounded-3xl bg-blue-100 sm:-bottom-5 sm:-left-4 sm:h-24 sm:w-24" />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={sectionViewport}
            variants={fadeRight}
            className="min-w-0"
          >
            <span className="text-xs font-extrabold uppercase tracking-widest text-teal-600 sm:text-sm">
              Our Story
            </span>

            <h2 className="mt-3 text-2xl font-extrabold leading-tight text-[#102A43] sm:text-3xl md:text-4xl">
              Making Hospital Management Simpler and Smarter
            </h2>

            <p className="mb-5 mt-6 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
              Founded with the vision of digitizing healthcare
              management, MediTrack was developed to address
              everyday challenges in hospital administration.
            </p>

            <p className="mb-7 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
              By bringing essential hospital processes into a
              connected digital environment, our platform aims
              to simplify patient management, support healthcare
              teams and make administrative workflows more organized.
            </p>

            <div className="space-y-4">
              {[
                "Simplified hospital administration",
                "Organized patient and appointment management",
                "Connected tools for healthcare teams",
                "Technology designed for growing institutions",
              ].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{
                    opacity: 0,
                    x: shouldReduceMotion ? 0 : -12,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: shouldReduceMotion ? 0 : index * 0.1,
                  }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2
                    className="mt-0.5 shrink-0 text-teal-600"
                    size={20}
                  />

                  <span className="text-sm font-medium leading-6 text-slate-700 sm:text-base">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* ================= IMAGE GALLERY ================= */}

        <section className="mb-24 md:mb-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={sectionViewport}
            variants={fadeUp}
            className="mx-auto mb-10 max-w-3xl text-center sm:mb-12"
          >
            <span className="text-xs font-extrabold uppercase tracking-widest text-teal-600 sm:text-sm">
              Healthcare In Focus
            </span>

            <h2 className="mt-3 text-2xl font-extrabold leading-tight text-[#102A43] sm:text-3xl md:text-4xl">
              Supporting Every Part of Care
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base sm:leading-8">
              From hospital environments to healthcare professionals,
              every part of care deserves better connected processes.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={sectionViewport}
            variants={stagger}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
          >
            {gallery.map((item) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                whileHover={
                  shouldReduceMotion ? {} : { y: -7 }
                }
                className="group overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl"
              >
                <div className="aspect-16/10 overflow-hidden sm:aspect-5/4 lg:aspect-16/10">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="p-5 sm:p-6">
                  <h3 className="mb-2 text-lg font-bold text-[#102A43] sm:text-xl">
                    {item.title}
                  </h3>

                  <p className="text-sm leading-7 text-slate-500">
                    {item.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* ================= MISSION & VISION ================= */}

        <section className="mb-24 md:mb-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={sectionViewport}
            variants={fadeUp}
            className="mx-auto mb-10 max-w-3xl text-center sm:mb-12"
          >
            <span className="text-xs font-extrabold uppercase tracking-widest text-teal-600 sm:text-sm">
              Our Purpose
            </span>

            <h2 className="mt-3 text-2xl font-extrabold text-[#102A43] sm:text-3xl md:text-4xl">
              Mission & Vision
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base sm:leading-8">
              Guided by a clear purpose and a long-term vision
              for more connected healthcare operations.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 sm:gap-7 md:grid-cols-2">

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={sectionViewport}
              variants={fadeLeft}
              whileHover={shouldReduceMotion ? {} : { y: -6 }}
              className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-xl sm:p-8 lg:p-10"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                <Target size={28} />
              </div>

              <h3 className="mb-4 text-xl font-extrabold text-[#102A43] sm:text-2xl">
                Our Mission
              </h3>

              <p className="text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
                To provide hospitals with smart digital
                infrastructure that simplifies patient management,
                improves workflow organization and supports
                efficient healthcare delivery.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={sectionViewport}
              variants={fadeRight}
              whileHover={shouldReduceMotion ? {} : { y: -6 }}
              className="rounded-3xl bg-[#102A43] p-6 shadow-xl transition-all duration-300 sm:p-8 lg:p-10"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-400/15 text-teal-300">
                <Eye size={28} />
              </div>

              <h3 className="mb-4 text-xl font-extrabold text-white sm:text-2xl">
                Our Vision
              </h3>

              <p className="text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
                To build a trusted healthcare technology platform
                that supports hospitals, clinics and medical
                institutions with accessible, scalable and
                connected management solutions.
              </p>
            </motion.div>
          </div>
        </section>

        {/* ================= CORE VALUES ================= */}

        <section className="mb-24 md:mb-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={sectionViewport}
            variants={fadeUp}
            className="mb-10 text-center sm:mb-12"
          >
            <span className="text-xs font-extrabold uppercase tracking-widest text-teal-600 sm:text-sm">
              What Drives Us
            </span>

            <h2 className="mt-3 text-2xl font-extrabold text-[#102A43] sm:text-3xl md:text-4xl">
              Our Core Values
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={sectionViewport}
            variants={stagger}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
          >
            {coreValues.map((value) => (
              <motion.div
                key={value.number}
                variants={fadeUp}
                whileHover={shouldReduceMotion ? {} : { y: -7 }}
                className="group relative overflow-hidden rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-xl sm:p-8"
              >
                <span className="pointer-events-none absolute right-5 top-3 text-5xl font-black text-slate-100 transition-colors group-hover:text-teal-50 sm:right-7 sm:top-5 sm:text-6xl">
                  {value.number}
                </span>

                <div className="relative mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 transition-all duration-300 group-hover:bg-teal-600 group-hover:text-white">
                  <value.icon size={27} />
                </div>

                <h3 className="mb-3 text-lg font-extrabold text-[#102A43] sm:text-xl">
                  {value.title}
                </h3>

                <p className="text-sm leading-7 text-slate-500 sm:text-base">
                  {value.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* ================= CAPABILITIES ================= */}

        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewport}
          variants={fadeUp}
          className="relative mb-24 overflow-hidden rounded-[1.75rem] bg-linear-to-br from-[#0F766E] to-[#102A43] p-6 text-white sm:mb-28 sm:rounded-4xl sm:p-8 md:p-12 lg:p-14"
        >
          {!shouldReduceMotion && (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 45,
                repeat: Infinity,
                ease: "linear",
              }}
              className="pointer-events-none absolute -right-28 -top-28 h-64 w-64 rounded-full border border-white/10 sm:h-80 sm:w-80"
            />
          )}

          <div className="relative mb-9 text-center sm:mb-12">
            <span className="text-xs font-extrabold uppercase tracking-widest text-teal-200 sm:text-sm">
              Our Capabilities
            </span>

            <h2 className="mt-3 text-2xl font-extrabold leading-tight sm:text-3xl md:text-4xl">
              One Platform, Connected Operations
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-teal-50/80 sm:text-base sm:leading-8">
              Essential digital tools designed to bring important
              hospital management workflows together.
            </p>
          </div>

          <motion.div
            variants={stagger}
            className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {capabilities.map((item) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                whileHover={shouldReduceMotion ? {} : { y: -6 }}
                className="rounded-2xl border border-white/10 bg-white/8 p-5 transition-all duration-300 hover:bg-white/15 sm:p-6"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-teal-300">
                  <item.icon size={26} />
                </div>

                <h3 className="mb-2 text-base font-bold sm:text-lg">
                  {item.title}
                </h3>

                <p className="text-sm leading-6 text-teal-50/75">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* ================= JOURNEY ================= */}

        <section className="mb-24 md:mb-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={sectionViewport}
            variants={fadeUp}
            className="mb-10 text-center sm:mb-14"
          >
            <span className="text-xs font-extrabold uppercase tracking-widest text-teal-600 sm:text-sm">
              Our Progress
            </span>

            <h2 className="mt-3 text-2xl font-extrabold text-[#102A43] sm:text-3xl md:text-4xl">
              Our Journey
            </h2>

            <p className="mt-4 text-sm text-slate-500 sm:text-base">
              The milestones behind the evolution of MediTrack.
            </p>
          </motion.div>

          <div className="relative mx-auto max-w-3xl">

            {/* Timeline line */}
            <div className="absolute bottom-5 left-4.75 top-5 w-0.5 bg-teal-100 sm:left-5.75" />

            <div className="space-y-6 sm:space-y-8">
              {journey.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{
                    opacity: 0,
                    x: shouldReduceMotion ? 0 : -20,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: shouldReduceMotion ? 0 : index * 0.1,
                  }}
                  className="relative flex gap-4 sm:gap-6"
                >
                  <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-4 border-teal-100 bg-teal-600 text-white sm:h-12 sm:w-12">
                    <Clock size={16} />
                  </div>

                  <div className="min-w-0 flex-1 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all duration-300 hover:shadow-lg sm:p-6">
                    <span className="mb-3 inline-flex rounded-full bg-teal-50 px-3 py-1 text-xs font-extrabold text-teal-700 sm:text-sm">
                      {item.year}
                    </span>

                    <h3 className="mb-2 text-lg font-extrabold text-[#102A43] sm:text-xl">
                      {item.title}
                    </h3>

                    <p className="text-sm leading-7 text-slate-500 sm:text-base">
                      {item.text}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= SECURITY ================= */}

        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewport}
          variants={fadeUp}
          className="mb-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:mb-28 sm:p-8 md:p-10 lg:p-12"
        >
          <div className="grid items-center gap-8 md:grid-cols-[0.85fr_1.5fr] md:gap-10">

            <div className="flex flex-col items-center text-center md:items-start md:text-left">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 sm:h-20 sm:w-20">
                <LockKeyhole size={36} />
              </div>

              <span className="text-xs font-extrabold uppercase tracking-widest text-teal-600 sm:text-sm">
                Trust & Responsibility
              </span>

              <h2 className="mt-3 text-2xl font-extrabold text-[#102A43] sm:text-3xl">
                Security Matters
              </h2>
            </div>

            <div className="min-w-0">
              <p className="mb-6 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
                Healthcare information deserves careful handling.
                MediTrack is designed with attention to secure
                access, role-based workflows and responsible
                information management.
              </p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                {[
                  "Role-based access approach",
                  "Authentication and access controls",
                  "Organized information management",
                  "Focus on responsible data handling",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-xl bg-slate-50 p-4"
                  >
                    <CheckCircle2
                      className="mt-0.5 shrink-0 text-teal-600"
                      size={19}
                    />

                    <span className="text-sm font-medium leading-6 text-slate-700">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        {/* ================= TESTIMONIALS ================= */}

        <section className="mb-24 md:mb-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={sectionViewport}
            variants={fadeUp}
            className="mx-auto mb-10 max-w-3xl text-center sm:mb-12"
          >
            <span className="text-xs font-extrabold uppercase tracking-widest text-teal-600 sm:text-sm">
              Our Approach
            </span>

            <h2 className="mt-3 text-2xl font-extrabold text-[#102A43] sm:text-3xl md:text-4xl">
              Healthcare, Better Connected
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base sm:leading-8">
              The value of digital healthcare lies in making
              everyday processes more organized and accessible.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
            {testimonials.map((item, index) => (
              <motion.div
                key={item.initials}
                initial={{
                  opacity: 0,
                  y: shouldReduceMotion ? 0 : 25,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: shouldReduceMotion ? 0 : index * 0.12,
                }}
                whileHover={shouldReduceMotion ? {} : { y: -5 }}
                className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-xl sm:p-8"
              >
                <Quote
                  size={32}
                  className="mb-5 text-teal-200 sm:mb-6"
                />

                <p className="mb-7 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
                  {item.text}
                </p>

                <div className="flex items-center gap-3 border-t border-slate-100 pt-5 sm:gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-teal-100 text-sm font-extrabold text-teal-700 sm:h-12 sm:w-12">
                    {item.initials}
                  </div>

                  <div className="min-w-0">
                    <h4 className="text-sm font-bold text-[#102A43] sm:text-base">
                      {item.name}
                    </h4>

                    <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
                      {item.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ================= FINAL CTA ================= */}

        <motion.section
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={sectionViewport}
          transition={{
            duration: shouldReduceMotion ? 0.2 : 0.7,
          }}
          className="relative isolate overflow-hidden rounded-[1.75rem] bg-[#071D35] px-5 py-12 text-center sm:rounded-4xl sm:px-8 sm:py-14 md:px-12 md:py-16"
        >
          {!shouldReduceMotion && (
            <>
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 7,
                  repeat: Infinity,
                }}
                className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-teal-500/20 blur-3xl sm:h-72 sm:w-72"
              />

              <motion.div
                animate={{
                  scale: [1.15, 1, 1.15],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                }}
                className="pointer-events-none absolute -bottom-24 -left-20 h-56 w-56 rounded-full bg-blue-500/20 blur-3xl sm:h-72 sm:w-72"
              />
            </>
          )}

          <div className="relative mx-auto max-w-3xl">
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-400/15 text-teal-300 sm:mb-7 sm:h-16 sm:w-16">
              <Heart size={31} />
            </div>

            <span className="text-xs font-extrabold uppercase tracking-widest text-teal-300 sm:text-sm">
              Let's Connect
            </span>

            <h2 className="mt-4 text-2xl font-extrabold leading-tight text-white sm:text-3xl md:text-4xl">
              Join the Future of Digital Healthcare
            </h2>

            <p className="mx-auto mb-8 mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:mb-9 sm:text-base sm:leading-8">
              Discover how MediTrack can support more organized
              hospital operations through connected digital solutions.
            </p>

            <motion.button
              type="button"
              whileHover={shouldReduceMotion ? {} : { scale: 1.04, y: -3 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
              onClick={() => navigate("/contact-us")}
              className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-teal-500 px-7 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-teal-950/30 transition-colors duration-300 hover:bg-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-300 focus:ring-offset-2 focus:ring-offset-[#071D35] sm:w-auto sm:px-8 sm:text-base"
            >
              Contact Our Team
              <ArrowRight size={19} />
            </motion.button>
          </div>
        </motion.section>

      </main>
    </div>
  );
};

export default AboutUs;
