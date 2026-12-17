
import React from "react";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  ClipboardCheck,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
  UserPlus,
} from "lucide-react";
import AdmissionForm from "../components/AdmissionForm";

const Admission = () => {
  const benefits = [
    {
      icon: ClipboardCheck,
      title: "Patient Registration",
      description: "Record essential patient admission details.",
    },
    {
      icon: ShieldCheck,
      title: "Secure Information",
      description: "Maintain organized patient admission records.",
    },
    {
      icon: HeartPulse,
      title: "Quality Healthcare",
      description: "Support a smooth hospital admission process.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 text-slate-800 sm:px-6 lg:px-8 lg:py-10">
      <div className="mx-auto max-w-7xl space-y-8">

        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl bg-linear-to-r from-slate-950 via-slate-900 to-teal-900 shadow-xl"
        >
          <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full bg-teal-400/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-blue-400/10 blur-3xl" />

          <div className="relative z-10 grid items-center gap-8 p-6 sm:p-9 lg:grid-cols-2 lg:p-12">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-teal-200">
                <Activity size={15} />
                MEDITRACK HOSPITAL MANAGEMENT
              </div>

              <h1 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                Patient
                <span className="block text-teal-300">
                  Admission
              </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                Register new patients and manage their hospital admission
                information through a streamlined and organized process.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3 text-sm text-slate-200">
                <span className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/10 px-4 py-3">
                  <ShieldCheck size={17} className="text-teal-300" />
                  Secure Registration
                </span>

                <span className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/10 px-4 py-3">
                  <HeartPulse size={17} className="text-teal-300" />
                  Patient Care
                </span>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="absolute inset-0 rounded-3xl bg-teal-400/10 blur-2xl" />

              <img
                src="https://images.unsplash.com/photo-1551076805-e1869033e561?w=1000&auto=format&fit=crop&q=85"
                alt="Healthcare professional assisting with patient care"
                className="relative h-72 w-full rounded-3xl border border-white/15 object-cover shadow-2xl"
              />

              <div className="absolute -bottom-5 -left-5 flex items-center gap-3 rounded-2xl border border-white/70 bg-white p-4 shadow-xl">
                <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
                  <UserPlus size={23} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    Patient Admission
                  </p>
                  <p className="text-xs text-slate-500">
                    Simplified registration
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* Information Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {benefits.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.12 }}
                whileHover={{ y: -5 }}
                className="flex items-start gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-lg"
              >
                <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
                  <Icon size={23} />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-slate-500">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Admission Form */}
        <motion.section
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 px-5 py-6 sm:flex-row sm:items-center sm:px-8">
            <div className="flex items-center gap-4">
              <div className="rounded-2xl bg-teal-50 p-3 text-teal-700">
                <Stethoscope size={25} />
              </div>

              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Admission Details
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Complete the form below to register a patient.
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 self-start rounded-full bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 sm:self-center">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Registration Portal
            </div>
          </div>

          <div className="p-5 sm:p-8">
            <AdmissionForm />
          </div>
        </motion.section>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex items-start gap-3 rounded-2xl border border-teal-100 bg-teal-50/70 p-4 sm:p-5"
        >
          <ShieldCheck
            size={20}
            className="mt-0.5 shrink-0 text-teal-700"
          />

          <p className="text-sm leading-6 text-teal-900">
            <strong>Important:</strong> Please ensure that all patient
            information is entered accurately during registration. Handle
            patient information according to your hospital's privacy and
            security procedures.
          </p>
        </motion.div>

      </div>
    </div>
  );
};

export default Admission;
