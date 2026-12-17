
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

import { motion } from "framer-motion";

const services = [
  {
    title: "Emergency Ambulance",
    category: "Emergency Care",
    number: "01",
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

const Services = () => {
  return (
    <div className="min-h-screen bg-[#f5f8fc] overflow-hidden">

      {/* ==========================================
          PREMIUM HERO SECTION
      ========================================== */}

      <section className="relative bg-[#071b35] text-white overflow-hidden">

        {/* Background Decorations */}

        <div className="absolute inset-0 opacity-20">

          <div className="absolute -top-32 -right-20 w-96 h-96 bg-teal-400 rounded-full blur-[120px]" />

          <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500 rounded-full blur-[130px]" />

        </div>

        <div className="absolute inset-0 opacity-[0.06]">

          <div
            className="w-full h-full"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "45px 45px",
            }}
          />

        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28">

          <div className="grid lg:grid-cols-2 gap-14 items-center">

            {/* Hero Content */}

            <motion.div
              initial={{ opacity: 0, x: -35 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-teal-400/30 bg-teal-400/10 text-teal-300 text-sm font-semibold mb-7">
                <Sparkles size={16} />
                Quality Healthcare, Every Day
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.15] tracking-tight">
                Healthcare Services

                <span className="block text-teal-400 mt-2">
                  Designed Around You.
                </span>
              </h1>

              <p className="text-blue-100/80 text-base sm:text-lg leading-8 mt-7 max-w-xl">
                Discover comprehensive healthcare services supported by
                modern technology, dedicated medical professionals, and
                patient-focused care.
              </p>

              <div className="flex items-center gap-3 px-4 py-3">

                <div className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center">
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

              <div className="flex flex-wrap gap-4 mt-9">

                <a
                  href="#services"
                  className="inline-flex items-center gap-3 bg-teal-500 hover:bg-teal-400 text-white font-semibold px-7 py-4 rounded-xl shadow-lg shadow-teal-900/30 transition-all duration-300 hover:-translate-y-1"
                >
                  Explore Services
                  <ArrowUpRight size={19} />
                </a>

                <a
                  href="/appointment"
                  className="inline-flex items-center gap-3 border border-white/30 hover:bg-white/10 text-white font-semibold px-7 py-4 rounded-xl transition-all duration-300"
                >
                  Book Appointment
                  <ChevronRight size={19} />
                </a>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="flex flex-wrap gap-x-8 gap-y-4 mt-12"
                >

                  <div className="flex items-center gap-2 text-blue-100 text-sm">
                    <ShieldCheck className="text-teal-400" size={19} />
                    Patient-Focused Care
                  </div>

                  <div className="flex items-center gap-2 text-blue-100 text-sm">
                    <HeartPulse className="text-teal-400" size={19} />
                    Modern Healthcare
                  </div>

                  <div className="flex items-center gap-2 text-blue-100 text-sm">
                    <Clock3 className="text-teal-400" size={19} />
                    Dedicated Support
                  </div>

                </motion.div>

              </div>

            </motion.div>

            {/* Hero Illustration */}

            <motion.div
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9 }}
              className="relative hidden md:flex justify-center items-center"
            >

              <div className="relative w-full max-w-md aspect-square">

                <div className="absolute inset-8 rounded-full border border-teal-300/20" />

                <div className="absolute inset-16 rounded-full border border-teal-300/20" />

                <div className="absolute inset-24 rounded-full border border-teal-300/20" />

                <div className="absolute inset-16 bg-linear-to-br from-teal-400/20 to-blue-500/10 rounded-full backdrop-blur-sm border border-white/10 flex items-center justify-center shadow-2xl">

                  <div className="w-48 h-48 bg-linear-to-br from-teal-400 to-cyan-600 rounded-[42px] rotate-[-8deg] shadow-2xl flex items-center justify-center">

                    <div className="rotate-[8deg]">
                      <HeartPulse
                        size={100}
                        strokeWidth={1.3}
                        className="text-white"
                      />
                    </div>

                  </div>

                </div>

                <motion.div
                  animate={{ y: [0, -12, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute top-12 right-0 bg-white text-[#102b48] rounded-2xl p-4 shadow-xl flex items-center gap-3"
                >

                  <div className="w-11 h-11 bg-teal-50 rounded-xl flex items-center justify-center">
                    <Activity className="text-teal-600" size={25} />
                  </div>

                  <div>
                    <p className="font-bold text-sm">
                      Modern Care
                    </p>

                    <p className="text-xs text-gray-500">
                      Advanced support
                    </p>
                  </div>

                </motion.div>

                <motion.div
                  animate={{ y: [0, 12, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity }}
                  className="absolute bottom-12 left-0 bg-white text-[#102b48] rounded-2xl p-4 shadow-xl flex items-center gap-3"
                >

                  <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center">
                    <Stethoscope className="text-blue-600" size={25} />
                  </div>

                  <div>
                    <p className="font-bold text-sm">
                      Expert Support
                    </p>

                    <p className="text-xs text-gray-500">
                      Patient focused
                    </p>
                  </div>

                </motion.div>

              </div>

            </motion.div>

          </div>

        </div>

        <div className="absolute bottom-0 left-0 right-0 h-12 bg-[#f5f8fc] [clip-path:polygon(0_100%,100%_100%,100%_0,0_100%)]" />

      </section>


      {/* ==========================================
          INTRODUCTION SECTION
      ========================================== */}

      <section className="max-w-7xl mx-auto px-6 lg:px-10 pt-20 pb-12">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto"
        >

          <div className="inline-flex items-center gap-2 text-teal-700 bg-teal-50 border border-teal-100 px-4 py-2 rounded-full text-sm font-bold mb-5">
            <HeartPulse size={16} />
            OUR HEALTHCARE SOLUTIONS
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#102b48] tracking-tight">
            Healthcare Services

            <span className="block text-teal-600 mt-2">
              Designed Around You.
            </span>
          </h2>

          <p className="text-gray-500 mt-6 text-base sm:text-lg leading-8">
            From emergency assistance and pharmacy services to diagnostics
            and digital medical records, we bring essential healthcare
            services together to support your healthcare journey.
          </p>

        </motion.div>

      </section>


      {/* ==========================================
          PREMIUM SERVICE CARDS
      ========================================== */}

      <section
        id="services"
        className="max-w-7xl mx-auto px-6 lg:px-10 pb-24"
      >

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7"
        >

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.number}
                variants={cardVariants}
                whileHover={{ y: -9 }}
                className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-[0_8px_35px_rgba(15,40,70,0.05)] hover:shadow-[0_22px_55px_rgba(15,40,70,0.13)] transition-all duration-300"
              >

                {/* Service Image */}

                <div className="relative h-56 overflow-hidden">

                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                  <div className="absolute inset-0 bg-linear-to-t from-[#071b35]/80 via-transparent to-transparent" />

                  <div className="absolute top-5 left-5">
                    <span className="bg-white/95 backdrop-blur-md text-teal-700 text-xs font-bold tracking-wide px-4 py-2 rounded-full shadow-lg">
                      {service.category}
                    </span>
                  </div>

                  <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">

                    <div className="flex items-center gap-3">

                      <div className="w-12 h-12 rounded-xl bg-white/95 backdrop-blur-md flex items-center justify-center shadow-lg">
                        <Icon
                          size={25}
                          className="text-teal-700"
                        />
                      </div>

                      <span className="text-white font-bold text-sm">
                        MediTrack Healthcare
                      </span>

                    </div>

                    <span className="text-white/60 text-3xl font-bold">
                      {service.number}
                    </span>

                  </div>

                </div>

                {/* Service Content */}

                <div className="p-7">

                  <h3 className="text-xl font-bold text-[#102b48] mb-3 group-hover:text-teal-700 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-gray-500 text-sm leading-7 min-h-21">
                    {service.description}
                  </p>

                  <div className="border-t border-gray-100 mt-6 pt-6 space-y-3">

                    {service.features.map((feature, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 text-sm text-gray-600"
                      >

                        <CheckCircle2
                          size={17}
                          className="text-teal-500 shrink-0"
                        />

                        {feature}

                      </div>
                    ))}

                  </div>

                  <div className="mt-7 flex items-center justify-between">

                    <span className="text-sm font-bold text-[#102b48]">
                      Quality Healthcare
                    </span>

                    <div className="w-10 h-10 rounded-full bg-teal-50 group-hover:bg-teal-500 flex items-center justify-center transition-all duration-300">
                      <ArrowUpRight
                        size={19}
                        className="text-teal-700 group-hover:text-white transition-colors"
                      />
                    </div>

                  </div>

                </div>

              </motion.div>
            );
          })}

        </motion.div>

      </section>


      {/* ==========================================
          HEALTHCARE EXPERIENCE SECTION
      ========================================== */}

      <section className="bg-white py-20 border-y border-gray-100">

        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          <div className="grid lg:grid-cols-2 gap-14 items-center">

            {/* Healthcare Image */}

            <motion.div
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >

              <div className="rounded-[30px] overflow-hidden shadow-2xl">

                <img
                  src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1200&q=90"
                  alt="Healthcare professional providing patient care"
                  loading="lazy"
                  className="w-full h-105 object-cover"
                />

              </div>

              <div className="absolute -bottom-7 -right-4 sm:right-6 bg-white rounded-2xl shadow-xl p-5 flex items-center gap-4 border border-gray-100">

                <div className="w-14 h-14 bg-teal-50 rounded-xl flex items-center justify-center">
                  <HeartPulse size={30} className="text-teal-600" />
                </div>

                <div>
                  <p className="text-[#102b48] font-bold">
                    Care Comes First
                  </p>

                  <p className="text-gray-500 text-sm mt-1">
                    Every step of the journey
                  </p>
                </div>

              </div>

            </motion.div>


            {/* Healthcare Content */}

            <motion.div
              initial={{ opacity: 0, x: 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >

              <div className="inline-flex items-center gap-2 text-teal-700 bg-teal-50 px-4 py-2 rounded-full text-sm font-bold mb-6">
                <Activity size={16} />
                THE MEDTRACK DIFFERENCE
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold text-[#102b48] leading-tight">
                A Better Healthcare

                <span className="block text-teal-600 mt-2">
                  Experience Starts Here.
                </span>
              </h2>

              <p className="text-gray-500 leading-8 mt-6">
                Healthcare should be convenient, organized and centered
                around the patient. Our service approach brings together
                essential hospital support and technology to help make
                every interaction easier.
              </p>

              <div className="space-y-5 mt-8">

                <div className="flex items-start gap-4">

                  <div className="w-11 h-11 shrink-0 bg-teal-50 rounded-xl flex items-center justify-center">
                    <ShieldCheck className="text-teal-600" size={23} />
                  </div>

                  <div>
                    <h3 className="font-bold text-[#102b48]">
                      Patient-Centered Approach
                    </h3>

                    <p className="text-gray-500 text-sm leading-6 mt-1">
                      Services designed to support patients throughout
                      their hospital experience.
                    </p>
                  </div>

                </div>

                <div className="flex items-start gap-4">

                  <div className="w-11 h-11 shrink-0 bg-blue-50 rounded-xl flex items-center justify-center">
                    <Stethoscope className="text-blue-600" size={23} />
                  </div>

                  <div>
                    <h3 className="font-bold text-[#102b48]">
                      Coordinated Healthcare Support
                    </h3>

                    <p className="text-gray-500 text-sm leading-6 mt-1">
                      Access to essential healthcare services and
                      assistance in one place.
                    </p>
                  </div>

                </div>

                <div className="flex items-start gap-4">

                  <div className="w-11 h-11 shrink-0 bg-cyan-50 rounded-xl flex items-center justify-center">
                    <Activity className="text-cyan-600" size={23} />
                  </div>

                  <div>
                    <h3 className="font-bold text-[#102b48]">
                      Technology-Supported Services
                    </h3>

                    <p className="text-gray-500 text-sm leading-6 mt-1">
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


      {/* ==========================================
          EMERGENCY SUPPORT BANNER
      ========================================== */}

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[30px] bg-linear-to-r from-[#0b2948] via-[#104568] to-[#087e85] p-8 sm:p-12 lg:p-14"
        >

          <div className="absolute -right-20 -top-32 w-80 h-80 bg-teal-300/20 rounded-full blur-3xl" />

          <div className="absolute -bottom-32 left-1/3 w-72 h-72 bg-blue-300/10 rounded-full blur-3xl" />

          <div className="relative flex flex-col lg:flex-row items-center justify-between gap-9">

            <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-6">

              <div className="w-16 h-16 shrink-0 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center">
                <Ambulance size={34} className="text-teal-200" />
              </div>

              <div>

                <div className="flex items-center justify-center sm:justify-start gap-2 text-teal-200 text-sm font-bold uppercase tracking-wider mb-3">
                  <Clock3 size={16} />
                  Always Here to Help
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  Need Medical Assistance?
                </h2>

                <p className="text-blue-100/80 mt-3 max-w-xl leading-7">
                  For appointment enquiries and hospital assistance,
                  connect with our team. For emergencies, contact your
                  local emergency services.
                </p>

              </div>

            </div>

            <a
              href="/appointment"
              className="shrink-0 inline-flex items-center justify-center gap-3 bg-white text-[#0b4561] hover:bg-teal-50 font-bold px-7 py-4 rounded-xl shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <PhoneCall size={19} />
              Book Appointment
              <ArrowUpRight size={18} />
            </a>

          </div>

        </motion.div>

      </section>


      {/* ==========================================
          TRUST SECTION
      ========================================== */}

      <section className="bg-white border-t border-gray-100 py-14">

        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          <div className="text-center mb-10">

            <p className="text-teal-600 text-sm font-bold tracking-widest uppercase">
              YOUR HEALTH MATTERS
            </p>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#102b48] mt-3">
              Supporting Better Healthcare Experiences
            </h2>

          </div>

          <div className="grid sm:grid-cols-3 gap-8 text-center">

            <div>

              <div className="w-14 h-14 mx-auto rounded-2xl bg-teal-50 flex items-center justify-center mb-4">
                <ShieldCheck className="text-teal-600" size={27} />
              </div>

              <h3 className="font-bold text-[#102b48]">
                Patient-Focused Care
              </h3>

              <p className="text-sm text-gray-500 mt-2">
                Care and assistance centered around patient needs.
              </p>

            </div>

            <div>

              <div className="w-14 h-14 mx-auto rounded-2xl bg-blue-50 flex items-center justify-center mb-4">
                <Stethoscope className="text-blue-600" size={27} />
              </div>

              <h3 className="font-bold text-[#102b48]">
                Professional Support
              </h3>

              <p className="text-sm text-gray-500 mt-2">
                Dedicated support throughout the healthcare journey.
              </p>

            </div>

            <div>

              <div className="w-14 h-14 mx-auto rounded-2xl bg-cyan-50 flex items-center justify-center mb-4">
                <HeartPulse className="text-cyan-600" size={27} />
              </div>

              <h3 className="font-bold text-[#102b48]">
                Modern Healthcare
              </h3>

              <p className="text-sm text-gray-500 mt-2">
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
