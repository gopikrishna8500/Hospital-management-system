
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  CalendarDays,
  Clock3,
  ShieldCheck,
  Stethoscope,
  ArrowRight,
  CheckCircle2,
  HeartPulse,
  UserRound,
  ClipboardList,
  CreditCard,
  Headphones,
  Activity,
  Sparkles,
  Phone,
  Video,
  Building2,
} from "lucide-react";

const Appointment = () => {
  const steps = [
    {
      number: "01",
      icon: UserRound,
      title: "Choose Your Doctor",
      description:
        "Explore our doctors and select the specialist who best suits your healthcare needs.",
    },
    {
      number: "02",
      icon: CalendarDays,
      title: "Select Date & Time",
      description:
        "Choose a convenient appointment date and available consultation time.",
    },
    {
      number: "03",
      icon: CreditCard,
      title: "Complete Payment",
      description:
        "Complete your appointment payment securely through our online payment system.",
    },
    {
      number: "04",
      icon: CheckCircle2,
      title: "Get Confirmation",
      description:
        "Receive your appointment confirmation and keep your booking details handy.",
    },
  ];

  const benefits = [
    {
      icon: Clock3,
      title: "Convenient Scheduling",
      description:
        "Choose an appointment time that fits your schedule.",
    },
    {
      icon: Stethoscope,
      title: "Specialist Doctors",
      description:
        "Find the right medical specialist for your healthcare needs.",
    },
    {
      icon: ShieldCheck,
      title: "Secure Online Payment",
      description:
        "Make appointment payments through the integrated payment gateway.",
    },
    {
      icon: HeartPulse,
      title: "Patient-Focused Care",
      description:
        "A simple and convenient appointment booking experience.",
    },
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: "easeOut" },
    },
  };

  return (
    <div className="min-h-screen overflow-hidden bg-white text-slate-800">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#071b35]">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-teal-400/10 blur-3xl" />
        <div className="absolute -bottom-40 left-10 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:px-10 lg:grid-cols-2 lg:py-28">

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-400/10 px-4 py-2 text-sm font-medium text-teal-300">
              <Sparkles size={16} />
              Your Health, Our Priority
            </div>

            <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Book Your
              <span className="block text-teal-400">
                Appointment
              </span>
              With Ease.
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Your healthcare journey starts here. Connect with the right
              medical specialist, choose a convenient time, and book your
              appointment through MediTrack.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/appointments/form"
                className="group inline-flex items-center gap-3 rounded-xl bg-teal-500 px-7 py-4 font-bold text-white shadow-lg shadow-teal-500/20 transition-all duration-300 hover:-translate-y-1 hover:bg-teal-400"
              >
                Book an Appointment
                <ArrowRight
                  size={19}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/doctors"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-7 py-4 font-semibold text-white transition-all duration-300 hover:border-teal-400 hover:bg-white/10"
              >
                <Stethoscope size={19} />
                Explore Doctors
              </Link>
            </div>

            <div className="mt-12 grid max-w-lg grid-cols-2 gap-5 border-t border-white/10 pt-8">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-teal-400/10 p-3 text-teal-300">
                  <CalendarDays size={22} />
                </div>
                <div>
                  <p className="font-semibold text-white">
                    Easy Booking
                  </p>
                  <p className="text-xs text-slate-400">
                    Simple online process
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-teal-400/10 p-3 text-teal-300">
                  <ShieldCheck size={22} />
                </div>
                <div>
                  <p className="font-semibold text-white">
                    Secure Payment
                  </p>
                  <p className="text-xs text-slate-400">
                    Online payment gateway
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto w-full max-w-xl"
          >
            <div className="absolute -left-5 -top-5 z-10 hidden rounded-2xl border border-white/20 bg-white p-4 shadow-2xl sm:block">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-teal-50 p-3 text-teal-600">
                  <HeartPulse size={25} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">
                    Better Healthcare
                  </p>
                  <p className="text-xs text-slate-500">
                    Starts with a visit
                  </p>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-4xl border border-white/10 bg-white/5 p-2 shadow-2xl shadow-black/30">
              <img
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1100&q=85"
                alt="Doctor providing professional medical care"
                className="h-95 w-full rounded-3xl object-cover sm:h-120"
              />
            </div>

            <div className="absolute -bottom-6 -right-3 max-w-65 rounded-2xl border border-slate-100 bg-white p-5 shadow-2xl sm:-right-6">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-teal-50 p-3 text-teal-600">
                  <CalendarDays size={23} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">
                    Ready to Book?
                  </p>
                  <p className="text-xs text-slate-500">
                    Start your appointment today.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* INTRODUCTION STRIP */}
      <section className="relative z-10 mx-auto -mt-1 max-w-7xl px-6 py-12 md:px-10">
        <div className="grid gap-5 rounded-3xl border border-slate-100 bg-white p-7 shadow-xl shadow-slate-200/50 sm:grid-cols-3 sm:p-9">
          <div className="flex items-center gap-4">
            <div className="rounded-2xl bg-blue-50 p-4 text-blue-700">
              <Building2 size={27} />
            </div>
            <div>
              <h3 className="font-bold text-slate-800">
                Hospital Care
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Convenient appointment access
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="rounded-2xl bg-teal-50 p-4 text-teal-700">
              <Activity size={27} />
            </div>
            <div>
              <h3 className="font-bold text-slate-800">
                Specialist Services
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Choose your medical department
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="rounded-2xl bg-indigo-50 p-4 text-indigo-700">
              <ClipboardList size={27} />
            </div>
            <div>
              <h3 className="font-bold text-slate-800">
                Simple Process
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Book in a few easy steps
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY BOOK ONLINE */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-teal-600">
            Why Choose MediTrack
          </span>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#102a43] sm:text-4xl">
            Healthcare Booking Made Simpler
          </h2>

          <p className="mt-5 leading-7 text-slate-500">
            Spend less time arranging appointments and more time focusing
            on what matters most — your health.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12, duration: 0.5 }}
                whileHover={{ y: -7 }}
                className="group rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition-all duration-300 hover:border-teal-200 hover:shadow-xl hover:shadow-teal-900/5"
              >
                <div className="mb-6 inline-flex rounded-2xl bg-teal-50 p-4 text-teal-600 transition-colors group-hover:bg-teal-600 group-hover:text-white">
                  <Icon size={27} />
                </div>

                <h3 className="text-lg font-bold text-[#102a43]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* BOOKING PROCESS */}
      <section className="bg-[#f4f8fb] py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mx-auto mb-16 max-w-2xl text-center"
          >
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-teal-600">
              How It Works
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-[#102a43] sm:text-4xl">
              Four Simple Steps to Book
            </h2>

            <p className="mt-5 leading-7 text-slate-500">
              Our streamlined appointment process helps you arrange
              your consultation with ease.
            </p>
          </motion.div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12 }}
                  className="relative rounded-2xl border border-slate-100 bg-white p-7 shadow-sm"
                >
                  <div className="mb-7 flex items-center justify-between">
                    <div className="rounded-2xl bg-teal-50 p-4 text-teal-600">
                      <Icon size={28} />
                    </div>

                    <span className="text-3xl font-extrabold text-slate-100">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#102a43]">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/appointments/form"
              className="inline-flex items-center gap-3 rounded-xl bg-[#0d9488] px-8 py-4 font-bold text-white shadow-lg shadow-teal-900/15 transition-all duration-300 hover:-translate-y-1 hover:bg-teal-700"
            >
              Start Your Booking
              <ArrowRight size={19} />
            </Link>
          </div>
        </div>
      </section>

      {/* HEALTHCARE IMAGE SECTION */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:px-10 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <img
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1100&q=85"
            alt="Healthcare professionals discussing patient care"
            className="h-97.5 w-full rounded-3xl object-cover shadow-xl sm:h-115"
          />

          <div className="absolute -bottom-5 -right-3 rounded-2xl bg-white p-5 shadow-xl sm:-right-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                <HeartPulse size={25} />
              </div>
              <div>
                <p className="font-bold text-slate-800">
                  Care Comes First
                </p>
                <p className="text-xs text-slate-500">
                  Every step of your journey
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="pt-5 lg:pl-5"
        >
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-teal-600">
            Your Health Matters
          </span>

          <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#102a43] sm:text-4xl">
            Take the First Step Towards Better Health.
          </h2>

          <p className="mt-6 leading-8 text-slate-500">
            MediTrack makes it easier to access appointment services.
            Select a doctor, provide your details and complete your
            booking through our convenient online process.
          </p>

          <div className="mt-8 space-y-5">
            {[
              "Convenient online appointment requests",
              "Doctor and department selection",
              "Integrated online payment process",
              "Appointment confirmation after successful booking",
            ].map((point) => (
              <div key={point} className="flex items-start gap-3">
                <CheckCircle2
                  size={21}
                  className="mt-0.5 shrink-0 text-teal-600"
                />
                <p className="font-medium text-slate-700">{point}</p>
              </div>
            ))}
          </div>

          <Link
            to="/appointments/form"
            className="mt-9 inline-flex items-center gap-3 rounded-xl bg-[#102a43] px-7 py-4 font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-teal-700"
          >
            Book Your Appointment
            <ArrowRight size={19} />
          </Link>
        </motion.div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 pb-20 md:px-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-4xl bg-linear-to-r from-[#082b49] via-[#0d5264] to-[#0d9488] px-7 py-14 text-center sm:px-14 sm:py-16">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-35 border-white/5" />
          <div className="absolute -bottom-24 -left-10 h-64 w-64 rounded-full border-35 border-white/5" />

          <div className="relative">
            <div className="mx-auto mb-6 inline-flex rounded-2xl bg-white/10 p-4 text-white">
              <HeartPulse size={32} />
            </div>

            <h2 className="mx-auto max-w-3xl text-3xl font-extrabold text-white sm:text-4xl">
              Your Health Deserves the Right Attention.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-teal-50/90">
              Take control of your healthcare journey. Book your
              appointment with MediTrack today.
            </p>

            <Link
              to="/appointments/form"
              className="mt-9 inline-flex items-center gap-3 rounded-xl bg-white px-8 py-4 font-bold text-[#0d5264] shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-teal-50"
            >
              Book an Appointment Now
              <ArrowRight size={19} />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Appointment;
