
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
import { motion } from "framer-motion";

const images = {
  hero: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=85",
  hospital: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=85",
  doctor: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=85",
  team: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?auto=format&fit=crop&w=1000&q=85",
  care: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=85",
};

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const fadeLeft = {
  hidden: { opacity: 0, x: -45 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const fadeRight = {
  hidden: { opacity: 0, x: 45 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const AboutUs = () => {
  const navigate = useNavigate();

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

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 overflow-hidden">

      {/* ================= HERO ================= */}

      <section className="relative bg-[#071D35] text-white pt-28 md:pt-36 pb-24 overflow-hidden">

        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.35, 0.2] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 -right-32 w-125 h-125 rounded-full bg-teal-400 blur-[120px]"
        />

        <motion.div
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.15, 0.3, 0.15] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-40 -left-32 w-112.5 h-112.5 rounded-full bg-blue-500 blur-[120px]"
        />

        <div className="absolute inset-0 opacity-[0.05]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "55px 55px",
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-center">

            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
            >
              <motion.span
                variants={fadeUp}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-teal-400/30 bg-teal-400/10 text-teal-300 text-sm font-semibold mb-7"
              >
                <Sparkles size={16} />
                ABOUT MEDITRACK
              </motion.span>

              <motion.h1
                variants={fadeUp}
                className="text-4xl sm:text-5xl xl:text-6xl font-bold leading-tight tracking-tight mb-7"
              >
                Transforming Healthcare
                <span className="block text-teal-400 mt-2">
                  Through Technology
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="text-slate-300 text-base sm:text-lg leading-8 max-w-xl"
              >
                MediTrack brings healthcare operations together
                through intelligent digital solutions. Our goal is
                to simplify hospital management, organize
                information and support healthcare professionals
                in delivering better patient care.
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="flex flex-wrap gap-4 mt-9"
              >
                <button
                  onClick={() => navigate("/contact-us")}
                  className="inline-flex items-center gap-2 bg-teal-500 hover:bg-teal-400 text-white px-7 py-3.5 rounded-xl font-semibold shadow-lg shadow-teal-900/30 transition-all duration-300 hover:-translate-y-1"
                >
                  Get in Touch
                  <ArrowRight size={18} />
                </button>

                <button
                  onClick={() => navigate("/services")}
                  className="inline-flex items-center gap-2 border border-white/20 hover:bg-white/10 text-white px-7 py-3.5 rounded-xl font-semibold transition-all duration-300"
                >
                  Explore Services
                </button>
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="flex flex-wrap gap-6 mt-10 text-sm text-slate-300"
              >
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-teal-400" />
                  Patient-focused
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-teal-400" />
                  Connected workflows
                </span>
              </motion.div>
            </motion.div>

            {/* Hero image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 35 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
              className="relative"
            >
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="relative"
              >
                <div className="absolute -inset-3 rounded-4xl border border-teal-300/30 rotate-3" />

                <img
                  src={images.hero}
                  alt="Healthcare professional working in a modern medical environment"
                  className="relative w-full h-87.5 md:h-117.5 object-cover rounded-4xl shadow-2xl"
                />

                <div className="absolute inset-0 rounded-4xl bg-linear-to-t from-[#071D35]/70 via-transparent to-transparent" />

                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-teal-300 text-sm font-semibold mb-2">
                    SMARTER HEALTHCARE
                  </p>
                  <h3 className="text-2xl md:text-3xl font-bold text-white">
                    Technology that supports better care.
                  </h3>
                </div>
              </motion.div>

              {/* Floating feature card */}
              <motion.div
                animate={{ y: [0, -9, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-7 -left-4 md:-left-10 bg-white text-slate-800 rounded-2xl p-4 md:p-5 shadow-2xl flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
                  <HeartPulse size={27} />
                </div>
                <div>
                  <p className="font-bold text-[#102A43]">
                    Healthcare First
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    People at the centre
                  </p>
                </div>
              </motion.div>
            </motion.div>

          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
          <svg
            viewBox="0 0 1440 120"
            className="w-full h-16 md:h-24"
            preserveAspectRatio="none"
          >
            <path
              d="M0,64 C320,120 600,110 900,70 C1150,36 1320,40 1440,65 L1440,120 L0,120 Z"
              fill="#f8fafc"
            />
          </svg>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-24">

        {/* ================= INTRO ================= */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-teal-600 text-sm font-bold tracking-[0.2em] uppercase">
            Who We Are
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mt-3 mb-5">
            Technology With a Purpose
          </h2>

          <p className="text-slate-500 leading-8">
            Building a connected healthcare experience through
            thoughtful technology, simplified workflows and
            patient-focused digital solutions.
          </p>
        </motion.div>

        {/* ================= OUR STORY ================= */}

        <section className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-28">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeLeft}
            className="relative"
          >
            <div className="absolute -top-5 -left-5 w-28 h-28 bg-teal-100 rounded-3xl" />

            <img
              src={images.care}
              alt="Healthcare professional providing patient care"
              className="relative w-full h-87.5 md:h-107.5 object-cover rounded-3xl shadow-xl"
            />

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-6 -right-3 md:-right-7 bg-white rounded-2xl shadow-xl p-5 max-w-57.5"
            >
              <div className="w-11 h-11 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-3">
                <Stethoscope size={24} />
              </div>
              <h3 className="font-bold text-[#102A43]">
                Care Meets Technology
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                Designed to simplify everyday healthcare workflows.
              </p>
            </motion.div>

            <div className="absolute -bottom-5 -left-5 w-24 h-24 bg-blue-100 rounded-3xl -z-10" />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeRight}
          >
            <span className="text-teal-600 text-sm font-bold tracking-widest uppercase">
              Our Story
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mt-3 mb-6 leading-tight">
              Making Hospital Management Simpler and Smarter
            </h2>

            <p className="text-slate-600 leading-8 mb-5">
              Founded with the vision of digitizing healthcare
              management, MediTrack was developed to address
              everyday challenges in hospital administration.
            </p>

            <p className="text-slate-600 leading-8 mb-8">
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
                  key={index}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2
                    className="text-teal-600 shrink-0 mt-0.5"
                    size={21}
                  />
                  <span className="text-slate-700 font-medium">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* ================= IMAGE GALLERY ================= */}

        <section className="mb-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-12"
          >
            <span className="text-teal-600 text-sm font-bold tracking-widest uppercase">
              Healthcare In Focus
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mt-3">
              Supporting Every Part of Care
            </h2>
            <p className="text-slate-500 mt-4 max-w-2xl mx-auto leading-7">
              From hospital environments to healthcare professionals,
              every part of care deserves better connected processes.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={stagger}
            className="grid md:grid-cols-3 gap-6"
          >
            {gallery.map((item, index) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                whileHover={{ y: -9 }}
                className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="overflow-hidden h-60">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#102A43] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-slate-500 leading-7 text-sm">
                    {item.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* ================= MISSION & VISION ================= */}

        <section className="mb-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-12"
          >
            <span className="text-teal-600 text-sm font-bold tracking-widest uppercase">
              Our Purpose
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mt-3">
              Mission & Vision
            </h2>
            <p className="text-slate-500 mt-4 max-w-2xl mx-auto leading-7">
              Guided by a clear purpose and a long-term vision
              for more connected healthcare operations.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-7">

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeLeft}
              whileHover={{ y: -7 }}
              className="bg-white rounded-3xl p-8 md:p-10 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center mb-7">
                <Target size={29} />
              </div>
              <h3 className="text-2xl font-bold text-[#102A43] mb-4">
                Our Mission
              </h3>
              <p className="text-slate-600 leading-8">
                To provide hospitals with smart digital
                infrastructure that simplifies patient management,
                improves workflow organization and supports
                efficient healthcare delivery.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeRight}
              whileHover={{ y: -7 }}
              className="bg-[#102A43] rounded-3xl p-8 md:p-10 shadow-xl transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-teal-400/15 text-teal-300 flex items-center justify-center mb-7">
                <Eye size={29} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Our Vision
              </h3>
              <p className="text-slate-300 leading-8">
                To build a trusted healthcare technology platform
                that supports hospitals, clinics and medical
                institutions with accessible, scalable and
                connected management solutions.
              </p>
            </motion.div>

          </div>
        </section>

        {/* ================= CORE VALUES ================= */}

        <section className="mb-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-12"
          >
            <span className="text-teal-600 text-sm font-bold tracking-widest uppercase">
              What Drives Us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mt-3">
              Our Core Values
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {coreValues.map((value) => (
              <motion.div
                key={value.number}
                variants={fadeUp}
                whileHover={{ y: -8 }}
                className="group bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden"
              >
                <span className="absolute right-7 top-5 text-5xl font-black text-slate-100 group-hover:text-teal-50 transition-colors">
                  {value.number}
                </span>

                <div className="relative w-14 h-14 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center mb-7 group-hover:bg-teal-600 group-hover:text-white transition-all duration-300">
                  <value.icon size={28} />
                </div>

                <h3 className="text-xl font-bold text-[#102A43] mb-3">
                  {value.title}
                </h3>
                <p className="text-slate-500 leading-7">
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
          viewport={{ once: true }}
          variants={fadeUp}
          className="mb-28 rounded-4xl bg-linear-to-br from-[#0F766E] to-[#102A43] p-8 md:p-14 text-white relative overflow-hidden"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
            className="absolute -right-28 -top-28 w-80 h-80 rounded-full border border-white/10"
          />

          <div className="relative text-center mb-12">
            <span className="text-teal-200 text-sm font-bold tracking-widest uppercase">
              Our Capabilities
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              One Platform, Connected Operations
            </h2>
            <p className="text-teal-50/80 mt-4 max-w-2xl mx-auto leading-7">
              Essential digital tools designed to bring important
              hospital management workflows together.
            </p>
          </div>

          <motion.div
            variants={stagger}
            className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {capabilities.map((item, index) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                whileHover={{ y: -8, scale: 1.02 }}
                className="bg-white/9 border border-white/10 rounded-2xl p-6 hover:bg-white/15 transition-all duration-300"
              >
                <item.icon className="text-teal-300 mb-5" size={30} />
                <h3 className="font-bold text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-teal-50/75 leading-6">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* ================= JOURNEY ================= */}

        <section className="mb-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-14"
          >
            <span className="text-teal-600 text-sm font-bold tracking-widest uppercase">
              Our Progress
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mt-3">
              Our Journey
            </h2>
            <p className="text-slate-500 mt-4">
              The milestones behind the evolution of MediTrack.
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto relative">
            <div className="absolute left-4.75 top-4 bottom-4 w-px bg-teal-200" />

            <div className="space-y-10">
              {journey.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: -25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.12 }}
                  className="relative flex gap-6"
                >
                  <div className="relative z-10 w-10 h-10 rounded-full bg-teal-600 border-4 border-teal-100 flex items-center justify-center shrink-0">
                    <Clock size={15} className="text-white" />
                  </div>

                  <div className="bg-white border border-slate-100 rounded-2xl p-6 flex-1 shadow-sm hover:shadow-lg transition-all duration-300">
                    <span className="inline-block text-teal-700 text-sm font-bold bg-teal-50 px-3 py-1 rounded-full mb-3">
                      {item.year}
                    </span>
                    <h3 className="text-xl font-bold text-[#102A43] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-slate-500 leading-7">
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
          viewport={{ once: true }}
          variants={fadeUp}
          className="mb-28 bg-white rounded-3xl border border-slate-100 shadow-sm p-8 md:p-12"
        >
          <div className="grid md:grid-cols-[1fr_2fr] gap-10 items-center">
            <div className="flex flex-col items-center text-center md:text-left md:items-start">
              <div className="w-20 h-20 bg-teal-50 rounded-3xl flex items-center justify-center mb-6">
                <LockKeyhole size={42} className="text-teal-700" />
              </div>
              <span className="text-teal-600 text-sm font-bold tracking-widest uppercase">
                Trust & Responsibility
              </span>
              <h2 className="text-3xl font-bold text-[#102A43] mt-3">
                Security Matters
              </h2>
            </div>

            <div>
              <p className="text-slate-600 leading-8 mb-6">
                Healthcare information deserves careful handling.
                MediTrack is designed with attention to secure
                access, role-based workflows and responsible
                information management.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  "Role-based access approach",
                  "Authentication and access controls",
                  "Organized information management",
                  "Focus on responsible data handling",
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 bg-slate-50 rounded-xl p-4"
                  >
                    <CheckCircle2
                      className="text-teal-600 shrink-0"
                      size={20}
                    />
                    <span className="text-sm font-medium text-slate-700">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        {/* ================= TESTIMONIALS ================= */}

        <section className="mb-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-12"
          >
            <span className="text-teal-600 text-sm font-bold tracking-widest uppercase">
              Our Approach
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mt-3">
              Healthcare, Better Connected
            </h2>
            <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
              The value of digital healthcare lies in making
              everyday processes more organized and accessible.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <Quote size={34} className="text-teal-200 mb-6" />
                <p className="text-slate-600 leading-8 text-lg mb-8">
                  {item.text}
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-teal-100 text-teal-700 font-bold flex items-center justify-center">
                    {item.initials}
                  </div>
                  <div>
                    <h4 className="font-bold text-[#102A43]">
                      {item.name}
                    </h4>
                    <p className="text-sm text-slate-500">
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
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-4xl bg-[#071D35] overflow-hidden p-9 md:p-16 text-center"
        >
          <motion.div
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 7, repeat: Infinity }}
            className="absolute -top-24 -right-20 w-72 h-72 rounded-full bg-teal-500/20 blur-3xl"
          />

          <motion.div
            animate={{ scale: [1.2, 1, 1.2] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute -bottom-24 -left-20 w-72 h-72 rounded-full bg-blue-500/20 blur-3xl"
          />

          <div className="relative max-w-3xl mx-auto">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-teal-400/15 flex items-center justify-center mb-7">
              <Heart size={34} className="text-teal-300" />
            </div>

            <span className="text-teal-300 text-sm font-bold tracking-widest uppercase">
              Let's Connect
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-white mt-4 mb-5 leading-tight">
              Join the Future of Digital Healthcare
            </h2>

            <p className="text-slate-300 leading-8 mb-9">
              Discover how MediTrack can support more organized
              hospital operations through connected digital solutions.
            </p>

            <motion.button
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate("/contact-us")}
              className="inline-flex items-center gap-3 bg-teal-500 hover:bg-teal-400 text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-teal-950/30 transition-colors"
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
