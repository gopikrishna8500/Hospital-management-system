
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Play,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
  Activity,
  Sparkles,
} from "lucide-react";

const HeroSection = () => {
  const navigate = useNavigate();

  /* =================================
     HERO SLIDER DATA
  ================================= */

  const slides = [
    {
      image:
        "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=2000&q=85",
      eyebrow: "SMARTER HEALTHCARE MANAGEMENT",
      title: "Smart Patient Tracking.",
      highlight: "Seamless Hospital Management.",
      subtitle:
        "Bring essential hospital workflows together with MediTrack.",
      description:
        "Manage patient registration, appointments, medical records, billing, and hospital operations through one organized platform.",
      button: "Request a Demo",
      link: "/contact-us",
      secondaryButton: "Explore Features",
      secondaryLink: "/about",
    },
    {
      image:
        "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=2000&q=85",
      eyebrow: "CONNECTED HOSPITAL WORKFLOWS",
      title: "Simplify Every Step.",
      highlight: "Coordinate Better Care.",
      subtitle:
        "A centralized workspace for modern healthcare teams.",
      description:
        "Organize patient information, doctor schedules, appointments, diagnostic details, and pharmacy workflows in one place.",
      button: "Explore Features",
      link: "/about",
      secondaryButton: "Contact Us",
      secondaryLink: "/contact-us",
    },
    {
      image:
        "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=2000&q=85",
      eyebrow: "A BETTER WAY TO MANAGE HEALTHCARE",
      title: "Empower Your Team.",
      highlight: "Organize Hospital Operations.",
      subtitle:
        "Technology designed around essential hospital activities.",
      description:
        "Bring administration and patient-care workflows together with an organized digital hospital management experience.",
      button: "Book an Appointment",
      link: "/appointments/form",
      secondaryButton: "Request a Demo",
      secondaryLink: "/contact-us",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  /* =================================
     SLIDER NAVIGATION
  ================================= */

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + slides.length) % slides.length
    );
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  /* =================================
     AUTOMATIC SLIDER
  ================================= */

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 5500);

    return () => clearInterval(interval);
  }, [isPaused, slides.length]);

  const currentSlide = slides[currentIndex];

  /* =================================
     ANIMATION VARIANTS
  ================================= */

  const textVariants = {
    hidden: {
      opacity: 0,
      y: 35,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <>
      {/* =================================
          PREMIUM HERO IMAGE SLIDER
      ================================= */}

      <section
        className="relative h-[680px] min-h-[600px] w-full overflow-hidden bg-slate-950 sm:h-[750px] lg:h-[850px]"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        aria-label="MediTrack introduction"
      >

        {/* Background Slides */}
        <AnimatePresence mode="sync">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1 },
              scale: { duration: 6, ease: "linear" },
            }}
            className="absolute inset-0"
          >
            <img
              src={currentSlide.image}
              alt="Healthcare professionals and hospital environment"
              className="h-full w-full object-cover"
              fetchPriority="high"
            />
          </motion.div>
        </AnimatePresence>

        {/* Image Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/75 to-slate-950/35" />

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-slate-950/20" />

        {/* Decorative Background */}
        <div className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-teal-500/10 blur-[100px]" />

        <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-cyan-500/10 blur-[100px]" />

        {/* Hero Content */}
        <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-6 pb-20 pt-24 sm:px-10 lg:px-12">

          <div className="max-w-4xl text-white">

            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial="hidden"
                animate="visible"
                exit={{
                  opacity: 0,
                  y: -15,
                  transition: { duration: 0.25 },
                }}
                variants={textVariants}
              >

                {/* Eyebrow */}
                <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-teal-300/30 bg-teal-400/10 px-5 py-2.5 backdrop-blur-md">

                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-300 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-teal-400" />
                  </span>

                  <span className="text-[10px] font-bold tracking-[0.2em] text-teal-200 sm:text-xs">
                    {currentSlide.eyebrow}
                  </span>

                </div>

                {/* Main Heading */}
                <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">

                  {currentSlide.title}

                  <span className="mt-2 block bg-gradient-to-r from-teal-300 via-cyan-300 to-teal-100 bg-clip-text text-transparent">
                    {currentSlide.highlight}
                  </span>

                </h1>

                {/* Subtitle */}
                <h2 className="mt-7 max-w-3xl text-lg font-semibold leading-relaxed text-teal-100 sm:text-xl md:text-2xl">
                  {currentSlide.subtitle}
                </h2>

                {/* Description */}
                <p className="mt-5 max-w-2xl text-sm leading-8 text-slate-200 sm:text-base md:text-lg">
                  {currentSlide.description}
                </p>

                {/* Buttons */}
                <div className="mt-9 flex flex-col gap-4 sm:flex-row">

                  <button
                    onClick={() => navigate(currentSlide.link)}
                    className="group inline-flex items-center justify-center gap-3 rounded-xl bg-teal-500 px-8 py-4 text-sm font-bold text-white shadow-xl shadow-teal-950/30 transition-all duration-300 hover:-translate-y-1 hover:bg-teal-400 hover:shadow-teal-500/20"
                  >
                    {currentSlide.button}

                    <ArrowRight
                      size={19}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </button>

                  <button
                    onClick={() => navigate(currentSlide.secondaryLink)}
                    className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/40 bg-white/10 px-8 py-4 text-sm font-bold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-slate-900"
                  >
                    <Play size={17} />

                    {currentSlide.secondaryButton}
                  </button>

                </div>

                {/* Trust Indicators */}
                <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-white/15 pt-7">

                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-teal-300">
                      <HeartPulse size={21} />
                    </div>

                    <div>
                      <p className="text-sm font-bold text-white">
                        Patient Focused
                      </p>
                      <p className="text-xs text-slate-300">
                        Organized care workflows
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-teal-300">
                      <ShieldCheck size={21} />
                    </div>

                    <div>
                      <p className="text-sm font-bold text-white">
                        Role-Based Access
                      </p>
                      <p className="text-xs text-slate-300">
                        Configurable user permissions
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-teal-300">
                      <Stethoscope size={21} />
                    </div>

                    <div>
                      <p className="text-sm font-bold text-white">
                        Connected Workflows
                      </p>
                      <p className="text-xs text-slate-300">
                        Hospital operations
                      </p>
                    </div>
                  </div>

                </div>

              </motion.div>
            </AnimatePresence>

          </div>
        </div>

        {/* Previous Button */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/30 text-white backdrop-blur-md transition-all hover:scale-110 hover:bg-teal-600 sm:left-6 sm:h-14 sm:w-14"
        >
          <ChevronLeft size={27} />
        </button>

        {/* Next Button */}
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/30 text-white backdrop-blur-md transition-all hover:scale-110 hover:bg-teal-600 sm:right-6 sm:h-14 sm:w-14"
        >
          <ChevronRight size={27} />
        </button>

        {/* Slider Indicators */}
        <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3">

          {slides.map((slide, index) => (
            <button
              key={index}
              type="button"
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={currentIndex === index ? "true" : undefined}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                currentIndex === index
                  ? "w-10 bg-teal-400"
                  : "w-2.5 bg-white/60 hover:bg-white"
              }`}
            />
          ))}

          <span className="ml-3 text-xs font-semibold tracking-widest text-white/80">
            0{currentIndex + 1} / 0{slides.length}
          </span>

        </div>

      </section>

      {/* =================================
          PREMIUM MEDTRACK INTRODUCTION
      ================================= */}

      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-teal-950 to-teal-900 py-24 text-white md:py-32">

        {/* Background Decorations */}
        <div className="pointer-events-none absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-teal-500/15 blur-[110px]" />

        <div className="pointer-events-none absolute -bottom-40 -right-32 h-[500px] w-[500px] rounded-full bg-cyan-400/10 blur-[110px]" />

        <div className="pointer-events-none absolute inset-0 opacity-[0.04]">
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                "radial-gradient(#ffffff 1px, transparent 1px)",
              backgroundSize: "30px 30px",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">

          <div className="mx-auto max-w-4xl text-center">

            {/* Label */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="mb-7 inline-flex items-center gap-2 rounded-full border border-teal-300/20 bg-white/5 px-5 py-2.5 backdrop-blur-md"
            >
              <Sparkles size={16} className="text-teal-300" />

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal-200">
                Introducing MediTrack
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl lg:text-6xl"
            >
              Intelligent Hospital Management

              <span className="mt-3 block bg-gradient-to-r from-teal-300 to-cyan-300 bg-clip-text text-transparent">
                Powered by MediTrack
              </span>
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="mx-auto mt-8 max-w-3xl text-base leading-8 text-teal-100/85 sm:text-lg md:text-xl"
            >
              Simplify hospital administration with an organized
              digital platform for patient management, electronic
              medical records, appointments, billing, and essential
              healthcare workflows.
            </motion.p>

            {/* Feature Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35, duration: 0.8 }}
              className="mt-10 flex flex-wrap justify-center gap-3"
            >

              {[
                "Patient Management",
                "Electronic Medical Records",
                "Appointment Management",
                "Hospital Administration",
              ].map((item, index) => (
                <span
                  key={index}
                  className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-semibold text-teal-50 backdrop-blur-sm sm:text-sm"
                >
                  {item}
                </span>
              ))}

            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mt-12 flex flex-col justify-center gap-4 sm:flex-row"
            >

              <button
                onClick={() => navigate("/appointments/form")}
                className="group inline-flex items-center justify-center gap-3 rounded-xl bg-teal-500 px-9 py-4 text-sm font-bold text-white shadow-xl shadow-teal-950/30 transition-all duration-300 hover:-translate-y-1 hover:bg-teal-400"
              >
                Book Appointment

                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>

              <button
                onClick={() => navigate("/contact-us")}
                className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/30 bg-white/5 px-9 py-4 text-sm font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-teal-950"
              >
                Request Enterprise Demo

                <Activity size={18} />
              </button>

            </motion.div>

          </div>

          {/* Bottom Decorative Line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="mx-auto mt-20 h-px max-w-4xl origin-center bg-gradient-to-r from-transparent via-teal-400/50 to-transparent"
          />

          <p className="mt-7 text-center text-xs font-medium tracking-widest text-teal-100/50">
            MEDICAL TECHNOLOGY • ORGANIZED WORKFLOWS • BETTER MANAGEMENT
          </p>

        </div>
      </section>
    </>
  );
};

export default HeroSection;
