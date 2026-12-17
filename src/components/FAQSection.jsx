
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  MessageCircle,
  ShieldCheck,
  CreditCard,
  Building2,
  CalendarCheck,
  Users,
  HeartPulse,
  HelpCircle,
  ArrowRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const FAQSection = () => {
  const navigate = useNavigate();

  const [active, setActive] = useState(0);

  const faqs = [
    {
      question: "What is MediTrack Hospital Management System?",
      answer:
        "MediTrack is a hospital management platform designed to bring important hospital operations together. It supports workflows such as patient registration, appointment management, medical records, doctor management, admissions, billing, and other hospital activities.",
      icon: HeartPulse,
    },
    {
      question: "Is patient data secure?",
      answer:
        "Patient information should be handled through appropriate access controls, secure authentication, and responsible data-management practices. The exact security measures depend on the application's implemented backend, hosting configuration, and deployment settings.",
      icon: ShieldCheck,
    },
    {
      question: "Does MediTrack support appointment management?",
      answer:
        "Yes. MediTrack includes an appointment workflow that allows patients to submit appointment details and supports appointment management through the hospital application.",
      icon: CalendarCheck,
    },
    {
      question: "Does it support billing and payments?",
      answer:
        "MediTrack includes billing-related workflows. Online payment functionality can be used where the payment gateway integration is configured and enabled.",
      icon: CreditCard,
    },
    {
      question: "Can small clinics use MediTrack?",
      answer:
        "MediTrack is designed around common healthcare management workflows. Its suitability for a particular clinic or hospital depends on the required features, user capacity, infrastructure, and configuration.",
      icon: Building2,
    },
    {
      question: "Can different hospital staff members access the system?",
      answer:
        "MediTrack includes role-based application workflows for different user types, such as administrators, doctors, and staff. Available access depends on the permissions configured for each role.",
      icon: Users,
    },
  ];

  const toggleFAQ = (index) => {
    setActive(active === index ? null : index);
  };

  return (
    <section className="relative overflow-hidden bg-slate-50 py-20 md:py-28">

      {/* Background Decorations */}
      <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-teal-100/50 blur-3xl" />

      <div className="absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-blue-100/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-100 bg-white px-5 py-2 shadow-sm">
            <HelpCircle size={17} className="text-teal-600" />

            <span className="text-xs font-bold uppercase tracking-[0.18em] text-teal-700">
              Help & Information
            </span>
          </div>

          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
            Frequently Asked{" "}
            <span className="bg-gradient-to-r from-teal-600 to-cyan-500 bg-clip-text text-transparent">
              Questions
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            Find answers to common questions about MediTrack,
            its hospital management features, and how the platform
            supports everyday healthcare workflows.
          </p>

          <div className="mx-auto mt-7 h-1 w-24 rounded-full bg-gradient-to-r from-teal-500 to-cyan-400" />
        </motion.div>

        {/* FAQ Layout */}
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">

          {/* Left Information Panel */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-4"
          >
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-teal-950 to-teal-800 p-8 text-white shadow-xl md:p-9">

              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-teal-400/10 blur-2xl" />

              <div className="relative z-10">

                <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
                  <MessageCircle size={27} className="text-teal-300" />
                </div>

                <h3 className="text-2xl font-bold leading-snug">
                  Have More Questions?
                </h3>

                <p className="mt-4 text-sm leading-7 text-teal-50/80">
                  Need additional information about MediTrack?
                  Our contact page can help you get in touch
                  with the team.
                </p>

                <div className="my-8 h-px bg-white/15" />

                <div className="space-y-5">

                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                      <ShieldCheck size={19} className="text-teal-300" />
                    </div>

                    <span className="text-sm font-medium text-teal-50">
                      Hospital workflow information
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                      <Users size={19} className="text-teal-300" />
                    </div>

                    <span className="text-sm font-medium text-teal-50">
                      User and role information
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                      <HeartPulse size={19} className="text-teal-300" />
                    </div>

                    <span className="text-sm font-medium text-teal-50">
                      Healthcare management support
                    </span>
                  </div>

                </div>

                <button
                  onClick={() => navigate("/contact-us")}
                  className="group mt-9 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-white px-6 py-4 text-sm font-bold text-teal-900 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-teal-50"
                >
                  Contact Our Team

                  <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </button>

              </div>
            </div>
          </motion.div>

          {/* Right FAQ Accordion */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-4 lg:col-span-8"
          >
            {faqs.map((faq, index) => {
              const Icon = faq.icon;
              const isActive = active === index;

              return (
                <motion.div
                  key={faq.question}
                  layout
                  className={`overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                    isActive
                      ? "border-teal-200 shadow-[0_12px_35px_rgba(15,118,110,0.09)]"
                      : "border-slate-200 shadow-sm hover:border-teal-100 hover:shadow-md"
                  }`}
                >

                  <button
                    type="button"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isActive}
                    aria-controls={`faq-answer-${index}`}
                    className="flex w-full items-center justify-between gap-5 p-5 text-left sm:p-6"
                  >
                    <div className="flex items-center gap-4">

                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-all duration-300 ${
                          isActive
                            ? "bg-teal-600 text-white"
                            : "bg-teal-50 text-teal-700"
                        }`}
                      >
                        <Icon size={21} />
                      </div>

                      <span className="text-base font-bold leading-6 text-slate-800 sm:text-lg">
                        {faq.question}
                      </span>

                    </div>

                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isActive
                          ? "rotate-180 bg-teal-50 text-teal-700"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      <ChevronDown size={20} />
                    </div>

                  </button>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        id={`faq-answer-${index}`}
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.3,
                          ease: "easeInOut",
                        }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-6 sm:px-6 sm:pb-7">

                          <div className="ml-0 border-l-2 border-teal-200 pl-5 sm:ml-16">
                            <p className="text-sm leading-8 text-slate-600 sm:text-base">
                              {faq.answer}
                            </p>
                          </div>

                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </motion.div>
              );
            })}
          </motion.div>

        </div>

        {/* Bottom Message */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 text-center"
        >
          <p className="text-sm text-slate-500">
            Still looking for an answer?
            <button
              onClick={() => navigate("/contact-us")}
              className="ml-2 font-bold text-teal-700 transition-colors hover:text-teal-900"
            >
              Get in touch with us
            </button>
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default FAQSection;
