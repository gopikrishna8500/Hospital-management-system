
import React from "react";
import {
  Ambulance,
  Pill,
  FileText,
  FlaskConical,
  ShieldCheck,
  Headset,
  ArrowUpRight,
  HeartPulse,
  Clock3,
  CheckCircle2,
  Activity,
  Stethoscope,
  PhoneCall,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

const services = [
  {
    title: "Emergency Ambulance",
    category: "Emergency Care",
    number: "01",
    path: "/services/ambulance",
    image:
      "https://images.unsplash.com/photo-1587745416684-47953f16f02f?auto=format&fit=crop&w=900&q=85",
    icon: Ambulance,
    description:
      "24/7 emergency ambulance services with trained paramedics and medical support for urgent patient transportation.",
    features: [
      "Emergency Response",
      "Trained Medical Staff",
      "24/7 Assistance",
    ],
  },
  {
    title: "Pharmacy & Medicine Supply",
    category: "Pharmacy Care",
    number: "02",
    path: "/services/pharmacy",
    image:
      "https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=900&q=85",
    icon: Pill,
    description:
      "Convenient access to medicines and pharmaceutical assistance with professional guidance from pharmacy staff.",
    features: [
      "Medicine Assistance",
      "Pharmacist Guidance",
      "Patient Support",
    ],
  },
  {
    title: "Digital Medical Records",
    category: "Digital Healthcare",
    number: "03",
    path: "/services/emr",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=85",
    icon: FileText,
    description:
      "Organized digital patient records that help authorized healthcare professionals access medical information efficiently.",
    features: [
      "Digital Documentation",
      "Patient History",
      "Easy Record Access",
    ],
  },
  {
    title: "Lab Test & Diagnostics",
    category: "Diagnostics",
    number: "04",
    path: "/services/lab-tests",
    image:
      "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=900&q=85",
    icon: FlaskConical,
    description:
      "Modern diagnostic and laboratory services designed to support medical evaluation and informed treatment decisions.",
    features: [
      "Laboratory Testing",
      "Diagnostic Support",
      "Digital Reports",
    ],
  },
  {
    title: "Insurance & Billing",
    category: "Financial Assistance",
    number: "05",
    path: "/services/insurance",
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=900&q=85",
    icon: ShieldCheck,
    description:
      "Clear billing information and assistance with available health insurance processes for a smoother hospital experience.",
    features: [
      "Transparent Billing",
      "Insurance Assistance",
      "Payment Support",
    ],
  },
  {
    title: "24/7 Patient Support",
    category: "Patient Assistance",
    number: "06",
    path: "/services/support",
    image:
      "https://images.unsplash.com/photo-1551601651-2a8555f1a136?auto=format&fit=crop&w=900&q=85",
    icon: Headset,
    description:
      "Friendly patient assistance for general enquiries, appointment information and hospital service guidance.",
    features: [
      "Patient Guidance",
      "Appointment Assistance",
      "Dedicated Support",
    ],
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
    y: 30,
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

const Services = () => {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = {
    initial: shouldReduceMotion ? false : { opacity: 0, y: 25 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.12 },
    transition: { duration: shouldReduceMotion ? 0 : 0.7 },
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#f5f8fc]">

      {/* HERO SECTION */}

      <section className="relative isolate overflow-hidden bg-[#071b35] text-white">

        <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-20">
          <div className="absolute -right-20 -top-32 h-64 w-64 rounded-full bg-teal-400 blur-[100px] sm:h-96 sm:w-96 sm:blur-[120px]" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-blue-500 blur-[100px] sm:h-80 sm:w-80 sm:blur-[130px]" />
        </div>

        <div className="pointer-events-none absolute inset-0 opacity-[0.05]">
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "45px 45px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-10 lg:py-24 xl:py-28">

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-10 xl:gap-14">

            {/* HERO CONTENT */}

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.8 }}
              className="min-w-0"
            >

              <div className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-teal-400/30 bg-teal-400/10 px-3 py-2 text-xs font-semibold text-teal-300 sm:mb-7 sm:px-4 sm:text-sm">
                <Sparkles size={16} className="shrink-0" />
                Quality Healthcare, Every Day
              </div>

              <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl lg:text-[3.25rem] xl:text-6xl">
                Healthcare Services

                <span className="mt-2 block text-teal-400">
                  Designed Around You.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-7 text-blue-100/80 sm:mt-7 sm:text-base sm:leading-8 lg:text-lg">
                Discover comprehensive healthcare services supported by
                modern technology, dedicated medical professionals, and
                patient-focused care.
              </p>

              <div className="mt-6 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 sm:mt-7 sm:inline-flex sm:border-0 sm:bg-transparent sm:px-0 sm:py-0">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10">
                  <HeartPulse className="text-teal-300" size={23} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-white">
                    Patient First
                  </p>
                  <p className="text-xs text-blue-200">
                    Care you can trust
                  </p>
                </div>

              </div>

              <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap">

                <a
                  href="#services"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-teal-500 px-6 py-3.5 font-semibold text-white shadow-lg shadow-teal-900/30 transition-all duration-300 hover:-translate-y-1 hover:bg-teal-400 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-300/40 sm:w-auto sm:px-7"
                >
                  Explore Services
                  <ArrowUpRight size={19} />
                </a>

                <Link
                  to="/appointment"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl border border-white/30 px-6 py-3.5 font-semibold text-white transition-all duration-300 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/30 sm:w-auto sm:px-7"
                >
                  Book Appointment
                  <ChevronRight size={19} />
                </Link>

              </div>

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: shouldReduceMotion ? 0 : 0.8 }}
                className="mt-9 flex flex-col gap-4 border-t border-white/10 pt-6 sm:mt-12 sm:flex-row sm:flex-wrap sm:gap-x-7 sm:gap-y-4 sm:border-0 sm:pt-0"
              >

                <div className="flex items-center gap-2 text-sm text-blue-100">
                  <ShieldCheck className="shrink-0 text-teal-400" size={19} />
                  Patient-Focused Care
                </div>

                <div className="flex items-center gap-2 text-sm text-blue-100">
                  <HeartPulse className="shrink-0 text-teal-400" size={19} />
                  Modern Healthcare
                </div>

                <div className="flex items-center gap-2 text-sm text-blue-100">
                  <Clock3 className="shrink-0 text-teal-400" size={19} />
                  Dedicated Support
                </div>

              </motion.div>

            </motion.div>

            {/* RESPONSIVE HERO ILLUSTRATION */}

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.9 }}
              className="relative mx-auto flex w-full max-w-md items-center justify-center lg:max-w-none"
            >

              <div className="relative aspect-square w-full max-w-72.5 sm:max-w-95 lg:max-w-110 xl:max-w-122.5">

                <div className="absolute inset-7 rounded-full border border-teal-300/20 sm:inset-8" />
                <div className="absolute inset-14 rounded-full border border-teal-300/20 sm:inset-16" />
                <div className="absolute inset-20 rounded-full border border-teal-300/20 sm:inset-24" />

                <div className="absolute inset-14 flex items-center justify-center rounded-full border border-white/10 bg-linear-to-br from-teal-400/20 to-blue-500/10 shadow-2xl backdrop-blur-sm sm:inset-16">

                  <div className="flex h-28 w-28 rotate-[-8deg] items-center justify-center rounded-[28px] bg-linear-to-br from-teal-400 to-cyan-600 shadow-2xl sm:h-40 sm:w-40 sm:rounded-[38px] lg:h-48 lg:w-48">

                    <div className="rotate-[8deg]">
                      <HeartPulse
                        size={76}
                        strokeWidth={1.3}
                        className="text-white sm:h-24 sm:w-24 lg:h-25 lg:w-25"
                      />
                    </div>

                  </div>

                </div>

                <motion.div
                  animate={shouldReduceMotion ? {} : { y: [0, -10, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute right-0 top-[12%] flex items-center gap-2 rounded-xl bg-white p-2.5 text-[#102b48] shadow-xl sm:gap-3 sm:rounded-2xl sm:p-4"
                >

                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-50 sm:h-11 sm:w-11 sm:rounded-xl">
                    <Activity className="text-teal-600" size={23} />
                  </div>

                  <div>
                    <p className="text-xs font-bold sm:text-sm">
                      Modern Care
                    </p>
                    <p className="text-[10px] text-gray-500 sm:text-xs">
                      Advanced support
                    </p>
                  </div>

                </motion.div>

                <motion.div
                  animate={shouldReduceMotion ? {} : { y: [0, 10, 0] }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute bottom-[12%] left-0 flex items-center gap-2 rounded-xl bg-white p-2.5 text-[#102b48] shadow-xl sm:gap-3 sm:rounded-2xl sm:p-4"
                >

                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 sm:h-11 sm:w-11 sm:rounded-xl">
                    <Stethoscope className="text-blue-600" size={23} />
                  </div>

                  <div>
                    <p className="text-xs font-bold sm:text-sm">
                      Expert Support
                    </p>
                    <p className="text-[10px] text-gray-500 sm:text-xs">
                      Patient focused
                    </p>
                  </div>

                </motion.div>

              </div>

            </motion.div>

          </div>

        </div>

        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-7 bg-[#f5f8fc] [clip-path:polygon(0_100%,100%_100%,100%_0,0_100%)] sm:h-12" />

      </section>

      {/* INTRODUCTION SECTION */}

      <section className="mx-auto max-w-7xl px-4 pb-10 pt-14 sm:px-6 sm:pb-12 sm:pt-20 lg:px-10">

        <motion.div
          {...fadeUp}
          className="mx-auto max-w-3xl text-center"
        >

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-100 bg-teal-50 px-3 py-2 text-xs font-bold text-teal-700 sm:px-4 sm:text-sm">
            <HeartPulse size={16} />
            OUR HEALTHCARE SOLUTIONS
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-[#102b48] sm:text-3xl md:text-4xl lg:text-5xl">
            Healthcare Services
            <span className="mt-2 block text-teal-600">
              Designed Around You.
            </span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-gray-500 sm:mt-6 sm:text-base sm:leading-8 lg:text-lg">
            From emergency assistance and pharmacy services to diagnostics
            and digital medical records, we bring essential healthcare
            services together to support your healthcare journey.
          </p>

        </motion.div>

      </section>

      {/* SERVICE CARDS */}

      <section
        id="services"
        className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-16 sm:px-6 sm:pb-20 lg:px-10 lg:pb-24"
      >

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7"
        >

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.number}
                variants={cardVariants}
                whileHover={shouldReduceMotion ? {} : { y: -7 }}
                className="h-full min-w-0"
              >

                <Link
                  to={service.path}
                  aria-label={`Explore ${service.title}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-[0_8px_35px_rgba(15,40,70,0.05)] transition-all duration-300 hover:shadow-[0_22px_55px_rgba(15,40,70,0.13)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-400/40 sm:rounded-3xl"
                >

                  {/* SERVICE IMAGE */}

                  <div className="relative h-48 shrink-0 overflow-hidden sm:h-52 lg:h-56">

                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-linear-to-t from-[#071b35]/85 via-[#071b35]/10 to-transparent" />

                    <div className="absolute left-3 top-3 sm:left-5 sm:top-5">
                      <span className="rounded-full bg-white/95 px-3 py-2 text-[10px] font-bold tracking-wide text-teal-700 shadow-lg backdrop-blur-md sm:px-4 sm:text-xs">
                        {service.category}
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-3 right-3 flex items-center justify-between gap-2 sm:bottom-5 sm:left-5 sm:right-5">

                      <div className="flex min-w-0 items-center gap-2 sm:gap-3">

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/95 shadow-lg backdrop-blur-md sm:h-12 sm:w-12">
                          <Icon size={22} className="text-teal-700 sm:h-6.25 sm:w-6.25" />
                        </div>

                        <span className="truncate text-xs font-bold text-white sm:text-sm">
                          MediTrack Healthcare
                        </span>

                      </div>

                      <span className="shrink-0 text-2xl font-bold text-white/60 sm:text-3xl">
                        {service.number}
                      </span>

                    </div>

                  </div>

                  {/* SERVICE CONTENT */}

                  <div className="flex flex-1 flex-col p-5 sm:p-6 lg:p-7">

                    <h3 className="mb-3 text-lg font-bold text-[#102b48] transition-colors group-hover:text-teal-700 sm:text-xl">
                      {service.title}
                    </h3>

                    <p className="min-h-22 text-sm leading-7 text-gray-500">
                      {service.description}
                    </p>

                    <div className="mt-5 space-y-3 border-t border-gray-100 pt-5 sm:mt-6 sm:pt-6">

                      {service.features.map((feature, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-3 text-sm text-gray-600"
                        >

                          <CheckCircle2
                            size={17}
                            className="shrink-0 text-teal-500"
                          />

                          <span>{feature}</span>

                        </div>
                      ))}

                    </div>

                    <div className="mt-auto flex items-center justify-between gap-3 pt-6 sm:pt-7">

                      <span className="text-sm font-bold text-[#102b48]">
                        Explore Service
                      </span>

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-50 transition-all duration-300 group-hover:translate-x-1 group-hover:bg-teal-500">
                        <ArrowUpRight
                          size={19}
                          className="text-teal-700 transition-colors group-hover:text-white"
                        />
                      </div>

                    </div>

                  </div>

                </Link>

              </motion.div>
            );
          })}

        </motion.div>

      </section>

      {/* HEALTHCARE EXPERIENCE SECTION */}

      <section className="border-y border-gray-100 bg-white py-14 sm:py-20">

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-14">

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.8 }}
              className="relative min-w-0 pb-5 sm:pb-7"
            >

              <div className="overflow-hidden rounded-2xl shadow-2xl sm:rounded-[30px]">

                <img
                  src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1200&q=90"
                  alt="Healthcare professional providing patient care"
                  loading="lazy"
                  decoding="async"
                  className="h-65 w-full object-cover sm:h-90 lg:h-105 xl:h-115"
                />

              </div>

              <div className="absolute -bottom-1 right-2 flex max-w-[calc(100%-16px)] items-center gap-3 rounded-xl border border-gray-100 bg-white p-3 shadow-xl sm:bottom-0 sm:right-5 sm:gap-4 sm:rounded-2xl sm:p-5">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 sm:h-14 sm:w-14">
                  <HeartPulse size={25} className="text-teal-600 sm:h-7.5 sm:w-7.5" />
                </div>

                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#102b48] sm:text-base">
                    Care Comes First
                  </p>
                  <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                    Every step of the journey
                  </p>
                </div>

              </div>

            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.8 }}
              className="min-w-0"
            >

              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-2 text-xs font-bold text-teal-700 sm:mb-6 sm:px-4 sm:text-sm">
                <Activity size={16} />
                THE MEDTRACK DIFFERENCE
              </div>

              <h2 className="text-2xl font-bold leading-tight text-[#102b48] sm:text-3xl md:text-4xl">
                A Better Healthcare
                <span className="mt-2 block text-teal-600">
                  Experience Starts Here.
                </span>
              </h2>

              <p className="mt-5 text-sm leading-7 text-gray-500 sm:mt-6 sm:text-base sm:leading-8">
                Healthcare should be convenient, organized and centered
                around the patient. Our service approach brings together
                essential hospital support and technology to help make
                every interaction easier.
              </p>

              <div className="mt-7 space-y-5 sm:mt-8">

                <div className="flex items-start gap-3 sm:gap-4">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 sm:h-11 sm:w-11">
                    <ShieldCheck className="text-teal-600" size={23} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-[#102b48] sm:text-base">
                      Patient-Centered Approach
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-gray-500">
                      Services designed to support patients throughout
                      their hospital experience.
                    </p>
                  </div>

                </div>

                <div className="flex items-start gap-3 sm:gap-4">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 sm:h-11 sm:w-11">
                    <Stethoscope className="text-blue-600" size={23} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-[#102b48] sm:text-base">
                      Coordinated Healthcare Support
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-gray-500">
                      Access to essential healthcare services and
                      assistance in one place.
                    </p>
                  </div>

                </div>

                <div className="flex items-start gap-3 sm:gap-4">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-50 sm:h-11 sm:w-11">
                    <Activity className="text-cyan-600" size={23} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-[#102b48] sm:text-base">
                      Technology-Supported Services
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-gray-500">
                      Digital tools that help organize healthcare
                      information and service workflows.
                    </p>
                  </div>

                </div>

              </div>

            </motion.div>

          </div>

        </div>

      </section>

      {/* EMERGENCY SUPPORT BANNER */}

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-10">

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.7 }}
          className="relative overflow-hidden rounded-2xl bg-linear-to-r from-[#0b2948] via-[#104568] to-[#087e85] p-6 sm:rounded-[30px] sm:p-10 lg:p-14"
        >

          <div className="pointer-events-none absolute -right-20 -top-32 h-64 w-64 rounded-full bg-teal-300/20 blur-3xl sm:h-80 sm:w-80" />
          <div className="pointer-events-none absolute -bottom-32 left-1/3 h-56 w-56 rounded-full bg-blue-300/10 blur-3xl sm:h-72 sm:w-72" />

          <div className="relative flex flex-col items-center justify-between gap-7 lg:flex-row lg:gap-9">

            <div className="flex min-w-0 flex-col items-center gap-4 text-center sm:flex-row sm:items-start sm:gap-6 sm:text-left">

              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/15 sm:h-16 sm:w-16">
                <Ambulance size={32} className="text-teal-200" />
              </div>

              <div className="min-w-0">

                <div className="mb-3 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-200 sm:justify-start sm:text-sm">
                  <Clock3 size={16} />
                  Always Here to Help
                </div>

                <h2 className="text-xl font-bold text-white sm:text-2xl md:text-3xl">
                  Need Medical Assistance?
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-7 text-blue-100/80 sm:text-base">
                  For appointment enquiries and hospital assistance,
                  connect with our team. For emergencies, contact your
                  local emergency services.
                </p>

              </div>

            </div>

            <Link
              to="/appointment"
              className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-3 rounded-xl bg-white px-6 py-3.5 font-bold text-[#0b4561] shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-teal-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/40 sm:w-auto sm:px-7"
            >
              <PhoneCall size={19} />
              Book Appointment
              <ArrowUpRight size={18} />
            </Link>

          </div>

        </motion.div>

      </section>

      {/* TRUST SECTION */}

      <section className="border-t border-gray-100 bg-white py-12 sm:py-14">

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">

          <div className="mb-9 text-center sm:mb-10">

            <p className="text-xs font-bold uppercase tracking-widest text-teal-600 sm:text-sm">
              YOUR HEALTH MATTERS
            </p>

            <h2 className="mt-3 text-xl font-bold text-[#102b48] sm:text-2xl md:text-3xl">
              Supporting Better Healthcare Experiences
            </h2>

          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6 lg:gap-8">

            <div className="text-center">

              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50">
                <ShieldCheck className="text-teal-600" size={27} />
              </div>

              <h3 className="font-bold text-[#102b48]">
                Patient-Focused Care
              </h3>

              <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-gray-500">
                Care and assistance centered around patient needs.
              </p>

            </div>

            <div className="text-center">

              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50">
                <Stethoscope className="text-blue-600" size={27} />
              </div>

              <h3 className="font-bold text-[#102b48]">
                Professional Support
              </h3>

              <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-gray-500">
                Dedicated support throughout the healthcare journey.
              </p>

            </div>

            <div className="text-center">

              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-50">
                <HeartPulse className="text-cyan-600" size={27} />
              </div>

              <h3 className="font-bold text-[#102b48]">
                Modern Healthcare
              </h3>

              <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-gray-500">
                Technology-supported hospital services.
              </p>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
};

export default Services;
