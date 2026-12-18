
import React, { useState } from "react";
import {
  Phone,
  Mail,
  Clock,
  MapPin,
  Ambulance,
  CalendarDays,
  ArrowRight,
  ShieldCheck,
  Headset,
  Building2,
  CheckCircle2,
  HeartPulse,
  MessageSquare,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const departments = [
  "Cardiology",
  "Neurology",
  "Orthopedics",
  "Pediatrics",
  "Emergency",
  "Radiology",
];

const contactCards = [
  {
    icon: Phone,
    title: "Call Our Reception",
    description: "Speak with our hospital support team.",
    detail: "+91XXXXXXXXXX",
    color: "bg-teal-50 text-teal-700",
  },
  {
    icon: Mail,
    title: "Email Support",
    description: "Send us your questions and inquiries.",
    detail: "hospitalmanagement.meditrack@gmail.com",
    color: "bg-blue-50 text-blue-700",
  },
  {
    icon: MapPin,
    title: "Visit Our Hospital",
    description: "We are here to provide quality care.",
    detail: "Hyderabad, Telangana, India",
    color: "bg-indigo-50 text-indigo-700",
  },
];

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 25,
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

const ContactUsPage = () => {
  const shouldReduceMotion = useReducedMotion();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    department: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Current implementation logs the request locally.
    // Connect this handler to your backend API when ready.
    console.log("Appointment Request:", formData);

    setSubmitted(true);

    setFormData({
      fullName: "",
      phone: "",
      email: "",
      department: "",
      message: "",
    });
  };

  const animationProps = {
    initial: shouldReduceMotion ? false : "hidden",
    whileInView: "visible",
    viewport: { once: true, amount: 0.12 },
    variants: fadeUp,
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-slate-50">

      {/* =====================================================
          EMERGENCY BANNER
      ===================================================== */}

      <div className="bg-red-600 px-4 py-3 text-white">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-2 text-center text-sm font-semibold sm:flex-row sm:flex-wrap sm:gap-3 sm:text-base">

          <div className="flex items-center gap-2">
            <Ambulance size={20} className="shrink-0" />

            <span>24/7 Emergency Services</span>
          </div>

          <span className="hidden text-red-200 sm:block">|</span>

          <a
            href="tel:+18009110000"
            className="rounded-md transition hover:text-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Call: +1 (800) 911-0000
          </a>

        </div>

      </div>

      {/* =====================================================
          HERO SECTION
      ===================================================== */}

      <section className="relative isolate overflow-hidden bg-linear-to-br from-[#073B42] via-[#075B61] to-[#0D8580] text-white">

        <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-10">
          <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full border border-white sm:h-96 sm:w-96" />
          <div className="absolute -right-10 top-20 h-48 w-48 rounded-full border border-white sm:h-72 sm:w-72" />
          <div className="absolute -bottom-40 left-10 h-64 w-64 rounded-full border border-white sm:h-96 sm:w-96" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-10 lg:py-24 xl:py-28">

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-12 xl:gap-16">

            {/* HERO CONTENT */}

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.7,
              }}
              className="min-w-0"
            >

              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-2 sm:mb-7 sm:px-4">

                <HeartPulse
                  size={17}
                  className="shrink-0 text-teal-200"
                />

                <span className="text-xs font-medium text-teal-50 sm:text-sm">
                  We Are Here For You
                </span>

              </div>

              <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">

                Contact Us &

                <span className="mt-2 block text-teal-200">
                  Patient Services
                </span>

              </h1>

              <p className="mt-5 max-w-xl text-sm leading-7 text-teal-50/90 sm:mt-7 sm:text-base sm:leading-8 md:text-lg">

                Your health and comfort are our priority. Connect with
                our care team for appointments, medical inquiries,
                insurance assistance, and patient support.

              </p>

              <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap">

                <a
                  href="#appointment-form"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 font-bold text-teal-900 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-teal-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/40 sm:w-auto sm:px-7"
                >
                  Request Appointment
                  <ArrowRight size={19} />
                </a>

                <a
                  href="tel:+18005550100"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/40 px-6 py-3.5 font-semibold text-white transition-all duration-300 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/30 sm:w-auto sm:px-7"
                >
                  <Phone size={18} />
                  Call Reception
                </a>

              </div>

              <div className="mt-8 flex flex-col gap-4 border-t border-white/15 pt-6 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-x-7 sm:gap-y-4">

                <div className="flex items-center gap-2 text-sm text-teal-100">
                  <ShieldCheck size={19} className="shrink-0" />
                  Patient-focused care
                </div>

                <div className="flex items-center gap-2 text-sm text-teal-100">
                  <Clock size={19} className="shrink-0" />
                  24/7 emergency support
                </div>

              </div>

            </motion.div>

            {/* HERO IMAGE */}

            <motion.div
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, scale: 0.94, x: 25 }
              }
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.8,
                delay: shouldReduceMotion ? 0 : 0.15,
              }}
              className="relative mx-auto w-full max-w-xl pb-7 sm:pb-8 lg:max-w-none"
            >

              <div className="relative overflow-hidden rounded-2xl border border-white/20 shadow-2xl sm:rounded-3xl">

                <img
                  src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1200&q=85"
                  alt="Healthcare professional assisting a patient"
                  loading="lazy"
                  decoding="async"
                  className="h-65 w-full object-cover sm:h-90 md:h-105 lg:h-107.5 xl:h-120"
                />

                <div className="absolute inset-0 bg-linear-to-t from-[#063C42]/90 via-[#063C42]/10 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-7">

                  <div className="flex items-center gap-3">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/20 backdrop-blur-md sm:h-14 sm:w-14">
                      <HeartPulse size={25} />
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-base font-bold sm:text-xl">
                        Your Health Matters
                      </h3>

                      <p className="mt-1 text-xs text-teal-100 sm:text-sm">
                        Compassionate care, every step of the way.
                      </p>
                    </div>

                  </div>

                </div>

              </div>

              <motion.div
                className="absolute -bottom-1 left-2 flex max-w-[calc(100%-16px)] items-center gap-3 rounded-xl bg-white p-3 text-slate-800 shadow-xl sm:bottom-0 sm:left-5 sm:gap-4 sm:rounded-2xl sm:p-5 lg:-left-5 xl:-left-7"
                animate={
                  shouldReduceMotion ? {} : { y: [0, -7, 0] }
                }
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700 sm:h-12 sm:w-12">
                  <Headset size={24} />
                </div>

                <div className="min-w-0">
                  <p className="text-sm font-bold sm:text-lg">
                    Patient Support
                  </p>

                  <p className="text-[11px] text-gray-500 sm:text-xs">
                    Always ready to assist
                  </p>
                </div>

              </motion.div>

            </motion.div>

          </div>

        </div>

      </section>

      {/* =====================================================
          CONTACT INFORMATION CARDS
      ===================================================== */}

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-10">

        <motion.div
          {...animationProps}
          className="mx-auto mb-10 max-w-2xl text-center sm:mb-12"
        >

          <span className="text-xs font-bold uppercase tracking-[2px] text-teal-700 sm:text-sm sm:tracking-[3px]">
            Get In Touch
          </span>

          <h2 className="mt-4 text-2xl font-bold text-slate-900 sm:text-3xl md:text-4xl">
            We're Always Ready to Help
          </h2>

          <p className="mt-4 text-sm leading-7 text-gray-500 sm:text-base">
            Reach out to our team through any of the following
            contact channels. We are happy to assist you.
          </p>

        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">

          {contactCards.map((card, index) => {
            const Icon = card.icon;

            return (
              <motion.div
                key={card.title}
                initial={shouldReduceMotion ? false : "hidden"}
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={fadeUp}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.5,
                  delay: shouldReduceMotion ? 0 : index * 0.12,
                }}
                whileHover={shouldReduceMotion ? {} : { y: -6 }}
                className="min-w-0 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-xl sm:p-7"
              >

                <div className={`${card.color} mb-5 flex h-12 w-12 items-center justify-center rounded-xl sm:mb-6 sm:h-14 sm:w-14 sm:rounded-2xl`}>
                  <Icon size={26} />
                </div>

                <h3 className="mb-3 text-lg font-bold text-slate-900 sm:text-xl">
                  {card.title}
                </h3>

                <p className="mb-5 text-sm leading-6 text-gray-500">
                  {card.description}
                </p>

                <p className="wrap-break-word text-sm font-semibold leading-6 text-teal-800">
                  {card.detail}
                </p>

              </motion.div>
            );
          })}

        </div>

      </section>

      {/* =====================================================
          CONTACT DETAILS AND APPOINTMENT FORM
      ===================================================== */}

      <section className="bg-white py-14 sm:py-20">

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-14">

            {/* LEFT SIDE - HOSPITAL INFORMATION */}

            <motion.div
              {...animationProps}
              className="min-w-0"
            >

              <span className="text-xs font-bold uppercase tracking-[2px] text-teal-700 sm:text-sm sm:tracking-[3px]">
                Hospital Information
              </span>

              <h2 className="mt-4 text-2xl font-bold text-slate-900 sm:text-3xl md:text-4xl">
                Everything You Need to Know
              </h2>

              <p className="mb-8 mt-5 text-sm leading-7 text-gray-500 sm:mb-10 sm:text-base">
                Find important information about our hospital,
                visiting schedules, and billing assistance.
                Our team is committed to making your experience
                comfortable and convenient.
              </p>

              {/* GENERAL INFORMATION */}

              <div className="mb-8 sm:mb-10">

                <div className="mb-5 flex items-center gap-3 sm:mb-6">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
                    <Building2 size={23} />
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 sm:text-xl">
                    General Information
                  </h3>

                </div>

                <div className="space-y-5 pl-1 sm:pl-2">

                  <div className="flex items-start gap-4">

                    <Phone
                      className="mt-1 shrink-0 text-teal-700"
                      size={20}
                    />

                    <div className="min-w-0">
                      <p className="font-semibold text-slate-800">
                        Main Reception
                      </p>

                      <a
                        href="tel:+18005550100"
                        className="text-sm text-gray-500 transition hover:text-teal-700"
                      >
                        +91XXXXXXXXXX
                      </a>
                    </div>

                  </div>

                  <div className="flex items-start gap-4">

                    <Mail
                      className="mt-1 shrink-0 text-teal-700"
                      size={20}
                    />

                    <div className="min-w-0">
                      <p className="font-semibold text-slate-800">
                        Email Address
                      </p>

                      <a
                        href="mailto:hospitalmanagement.meditrack@gmail.com"
                        className="break-all text-sm text-gray-500 transition hover:text-teal-700"
                      >
                        hospitalmanagement.meditrack@gmail.com
                      </a>
                    </div>

                  </div>

                  <div className="flex items-start gap-4">

                    <MapPin
                      className="mt-1 shrink-0 text-teal-700"
                      size={20}
                    />

                    <div className="min-w-0">
                      <p className="font-semibold text-slate-800">
                        Hospital Address
                      </p>

                      <p className="text-sm leading-6 text-gray-500">
                        Hyderabad, Telangana, India
                      </p>
                    </div>

                  </div>

                </div>

              </div>

              {/* VISITING HOURS */}

              <div className="mb-7 rounded-2xl border border-slate-100 bg-slate-50 p-5 sm:mb-8 sm:p-7">

                <div className="mb-5 flex items-center gap-3 sm:mb-6">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                    <Clock size={23} />
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 sm:text-xl">
                    Visiting Hours
                  </h3>

                </div>

                <div className="space-y-4">

                  <div className="flex flex-col gap-1 border-b border-gray-200 pb-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3">

                    <span className="text-sm font-medium text-gray-600">
                      Monday - Friday
                    </span>

                    <span className="text-sm font-semibold text-slate-800">
                      8:00 AM – 8:00 PM
                    </span>

                  </div>

                  <div className="flex flex-col gap-1 border-b border-gray-200 pb-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3">

                    <span className="text-sm font-medium text-gray-600">
                      Saturday
                    </span>

                    <span className="text-sm font-semibold text-slate-800">
                      9:00 AM – 6:00 PM
                    </span>

                  </div>

                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-3">

                    <span className="text-sm font-medium text-gray-600">
                      Sunday
                    </span>

                    <span className="text-sm font-semibold text-red-600">
                      Emergency Only
                    </span>

                  </div>

                </div>

              </div>

              {/* BILLING SUPPORT */}

              <div className="rounded-2xl border border-teal-100 bg-teal-50 p-5 sm:p-7">

                <div className="mb-4 flex items-center gap-3">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-teal-700">
                    <MessageSquare size={22} />
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 sm:text-xl">
                    Insurance & Billing Support
                  </h3>

                </div>

                <p className="mb-5 text-sm leading-7 text-gray-600">
                  For insurance verification, billing questions,
                  or payment assistance, please contact our
                  billing support team.
                </p>

                <div className="space-y-3">

                  <a
                    href="tel:+18005550200"
                    className="flex items-center gap-3 text-sm font-semibold text-teal-800 transition hover:text-teal-600"
                  >
                    <Phone size={18} className="shrink-0" />
                    +91XXXXXXXXXX
                  </a>

                  <a
                    href="mailto:hospitalmanagement.meditrack@gmail.com"
                    className="flex min-w-0 items-start gap-3 break-all text-sm font-semibold text-teal-800 transition hover:text-teal-600"
                  >
                    <Mail size={18} className="mt-0.5 shrink-0" />
                    hospitalmanagement.meditrack@gmail.com
                  </a>

                </div>

              </div>

            </motion.div>

            {/* RIGHT SIDE - APPOINTMENT FORM */}

            <motion.div
              id="appointment-form"
              {...animationProps}
              className="min-w-0 scroll-mt-24 rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm sm:rounded-3xl sm:p-7 md:p-9"
            >

              <div className="mb-7 sm:mb-8">

                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-teal-100 text-teal-800 sm:h-14 sm:w-14 sm:rounded-2xl">
                  <CalendarDays size={27} />
                </div>

                <span className="text-xs font-bold uppercase tracking-[2px] text-teal-700 sm:text-sm">
                  Appointment Request
                </span>

                <h2 className="mb-3 mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">
                  Let's Schedule Your Visit
                </h2>

                <p className="text-sm leading-7 text-gray-500 sm:text-base">
                  Complete the form below and our team can
                  follow up with you regarding your request.
                </p>

              </div>

              {/* SUBMISSION MESSAGE */}

              {submitted && (
                <motion.div
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, y: -10 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  role="status"
                  aria-live="polite"
                  className="mb-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-800"
                >

                  <CheckCircle2
                    size={22}
                    className="mt-0.5 shrink-0"
                  />

                  <div>
                    <p className="font-bold">
                      Form submitted in this session
                    </p>

                    <p className="mt-1 text-sm leading-6">
                      This form currently logs the request in the browser
                      console. It has not been sent to the hospital.
                    </p>
                  </div>

                </motion.div>
              )}

              <form
                onSubmit={handleSubmit}
                className="space-y-5"
              >

                {/* FULL NAME */}

                <div>

                  <label
                    htmlFor="contact-fullName"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Full Name
                  </label>

                  <input
                    id="contact-fullName"
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    minLength={2}
                    maxLength={100}
                    className="min-h-12 w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-800 outline-none transition-all placeholder:text-gray-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-100"
                    required
                  />

                </div>

                {/* PHONE AND EMAIL */}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                  <div className="min-w-0">

                    <label
                      htmlFor="contact-phone"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Phone Number
                    </label>

                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter phone number"
                      autoComplete="tel"
                      maxLength={20}
                      className="min-h-12 w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-800 outline-none transition-all placeholder:text-gray-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-100"
                      required
                    />

                  </div>

                  <div className="min-w-0">

                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Email Address
                    </label>

                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter email address"
                      autoComplete="email"
                      maxLength={150}
                      className="min-h-12 w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-800 outline-none transition-all placeholder:text-gray-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-100"
                      required
                    />

                  </div>

                </div>

                {/* DEPARTMENT */}

                <div>

                  <label
                    htmlFor="contact-department"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Select Department
                  </label>

                  <select
                    id="contact-department"
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    className="min-h-12 w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-gray-600 outline-none transition-all focus:border-teal-600 focus:ring-4 focus:ring-teal-100"
                    required
                  >

                    <option value="">
                      Choose a department
                    </option>

                    {departments.map((department) => (
                      <option
                        key={department}
                        value={department}
                      >
                        {department}
                      </option>
                    ))}

                  </select>

                </div>

                {/* MESSAGE */}

                <div>

                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    How Can We Help You?
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    maxLength={2000}
                    placeholder="Describe your medical concern or appointment requirements..."
                    className="min-h-32 w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm leading-6 text-slate-800 outline-none transition-all placeholder:text-gray-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-100"
                    required
                  />

                  <p className="mt-1 text-right text-xs text-gray-400">
                    {formData.message.length}/2000 characters
                  </p>

                </div>

                {/* SUBMIT BUTTON */}

                <button
                  type="submit"
                  className="flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-linear-to-r from-teal-800 to-teal-600 px-5 py-4 font-bold text-white shadow-lg shadow-teal-900/15 transition-all duration-300 hover:-translate-y-1 hover:from-teal-700 hover:to-teal-500 hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-300/50"
                >

                  Submit Appointment Request

                  <ArrowRight size={19} />

                </button>

                <p className="text-center text-xs leading-5 text-gray-400">
                  Please do not include sensitive medical information
                  in this general inquiry form.
                </p>

              </form>

            </motion.div>

          </div>

        </div>

      </section>

      {/* =====================================================
          HOSPITAL LOCATION
      ===================================================== */}

      <section className="bg-slate-100 py-14 sm:py-20">

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">

          <motion.div
            {...animationProps}
            className="mb-9 text-center sm:mb-12"
          >

            <span className="text-xs font-bold uppercase tracking-[2px] text-teal-700 sm:text-sm sm:tracking-[3px]">
              Find Us
            </span>

            <h2 className="mb-4 mt-4 text-2xl font-bold text-slate-900 sm:text-3xl md:text-4xl">
              Visit Our Hospital
            </h2>

            <p className="mx-auto max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
              We look forward to welcoming you. Find our location
              and plan your visit with ease.
            </p>

          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.7,
            }}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl sm:rounded-3xl"
          >

            <div className="flex flex-col gap-4 p-5 sm:p-6 md:flex-row md:items-center md:justify-between md:px-8">

              <div className="flex min-w-0 items-center gap-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
                  <MapPin size={25} />
                </div>

                <div className="min-w-0">

                  <h3 className="text-base font-bold text-slate-900 sm:text-lg">
                    Hospital Location
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    Hyderabad, Telangana, India
                  </p>

                </div>

              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Hyderabad%2C+Telangana%2C+India"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 font-semibold text-white transition-all hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-300/50 md:w-auto"
              >

                Get Directions

                <ArrowRight size={18} />

              </a>

            </div>

            <div className="h-70 w-full sm:h-87.5 md:h-105 lg:h-115">

              <iframe
                title="Hyderabad Hospital Location Map"
                src="https://maps.google.com/maps?q=Hyderabad%2C%20Telangana%2C%20India&t=&z=12&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="border-0"
              />

            </div>

          </motion.div>

        </div>

      </section>

      {/* =====================================================
          FINAL SUPPORT BANNER
      ===================================================== */}

      <section className="bg-linear-to-r from-[#073B42] to-teal-700 px-4 py-14 sm:px-6 sm:py-16">

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.6,
          }}
          className="mx-auto max-w-5xl text-center text-white"
        >

          <div className="mb-5 flex justify-center">

            <div className="rounded-2xl border border-white/20 bg-white/10 p-4">
              <Headset size={32} />
            </div>

          </div>

          <h2 className="text-2xl font-bold sm:text-3xl md:text-4xl">
            We're Here When You Need Us
          </h2>

          <p className="mx-auto mb-7 mt-5 max-w-2xl text-sm leading-7 text-teal-100 sm:mb-8 sm:text-base">
            Whether you need assistance with appointments,
            hospital services, or general inquiries, our team
            is ready to help.
          </p>

          <a
            href="tel:+18005550100"
            className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-white px-7 py-4 font-bold text-teal-900 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-teal-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/40 sm:w-auto"
          >

            <Phone size={19} />

            Contact Our Team

          </a>

        </motion.div>

      </section>

    </div>
  );
};

export default ContactUsPage;
