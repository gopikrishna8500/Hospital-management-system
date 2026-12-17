
import React from "react";
import {
  Headphones,
  MessageCircle,
  Clock,
  Phone,
  Mail,
  CalendarDays,
  ClipboardList,
  UserRound,
  HeartHandshake,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  Stethoscope,
  FileText,
  LifeBuoy,
} from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const SupportPage = () => {
  const supportServices = [
    {
      icon: CalendarDays,
      title: "Appointment Assistance",
      description:
        "Get guidance with appointment booking, scheduling and general appointment-related queries.",
      color: "text-teal-600",
      bg: "bg-teal-50",
    },
    {
      icon: MessageCircle,
      title: "Patient Enquiries",
      description:
        "Find assistance with general hospital information, available services and patient enquiries.",
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      icon: FileText,
      title: "Reports & Records",
      description:
        "Get information about accessing diagnostic reports and understanding hospital record procedures.",
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      icon: UserRound,
      title: "Patient Guidance",
      description:
        "Receive general guidance about hospital departments, patient services and care processes.",
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
    {
      icon: Phone,
      title: "Contact Assistance",
      description:
        "Reach the hospital through its available contact channels for service-related questions.",
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      icon: HeartHandshake,
      title: "Patient Experience",
      description:
        "Share feedback and suggestions to help improve the overall patient experience.",
      color: "text-rose-600",
      bg: "bg-rose-50",
    },
  ];

  const supportSteps = [
    {
      number: "01",
      icon: MessageCircle,
      title: "Share Your Query",
      description:
        "Tell us what assistance you need through the available hospital contact channels.",
    },
    {
      number: "02",
      icon: ClipboardList,
      title: "Query Review",
      description:
        "Your enquiry can be directed to the appropriate team for further assistance.",
    },
    {
      number: "03",
      icon: Headphones,
      title: "Get Assistance",
      description:
        "The relevant support team can guide you regarding the next steps.",
    },
    {
      number: "04",
      icon: CheckCircle2,
      title: "Follow Up",
      description:
        "Contact the hospital again if you need additional information or clarification.",
    },
  ];

  const faqs = [
    {
      question: "How can I book a hospital appointment?",
      answer:
        "You can visit the appointment section of our website to explore the available appointment booking options.",
    },
    {
      question: "How can I contact the hospital?",
      answer:
        "Visit our Contact Us page to find the hospital's available contact information and enquiry options.",
    },
    {
      question: "Where can I get information about hospital services?",
      answer:
        "Explore the Services section of our website to learn more about the different hospital services.",
    },
    {
      question: "How can I enquire about medical reports?",
      answer:
        "Contact the hospital team for guidance about diagnostic report availability and the applicable report access process.",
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
              <Headphones size={17} />
              Patient Support & Assistance
            </div>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              We're Here
              <span className="block text-teal-300">
                To Help You.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Your healthcare journey matters. Find guidance for
              appointments, hospital services, general enquiries
              and patient-related assistance through our support information.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">

              <Link
                to="/contact-us"
                className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-7 py-4 font-semibold text-white shadow-lg shadow-teal-950/30 transition duration-300 hover:-translate-y-1 hover:bg-teal-400"
              >
                Contact Support
                <ArrowRight size={19} />
              </Link>

              <a
                href="#support-services"
                className="rounded-xl border border-white/25 bg-white/10 px-7 py-4 font-semibold text-white backdrop-blur-sm transition duration-300 hover:bg-white/20"
              >
                Explore Support
              </a>

            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-300">

              <div className="flex items-center gap-2">
                <CheckCircle2 className="text-teal-300" size={18} />
                Patient Assistance
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle2 className="text-teal-300" size={18} />
                Service Guidance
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
                src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=85"
                alt="Professional support team assisting people"
                className="h-[350px] w-full rounded-[1.5rem] object-cover sm:h-[440px]"
              />

              <div className="absolute bottom-8 left-8 right-8 rounded-2xl border border-white/20 bg-slate-950/75 p-5 backdrop-blur-xl">

                <div className="flex items-center gap-4">

                  <div className="rounded-xl bg-teal-500/20 p-3 text-teal-300">
                    <HeartHandshake size={28} />
                  </div>

                  <div>
                    <h3 className="font-bold text-white">
                      Every Patient Matters
                    </h3>

                    <p className="mt-1 text-sm text-slate-300">
                      Guidance throughout your hospital journey.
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
              We Are Here For You
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
              Making Your
              <span className="text-teal-600"> Healthcare Journey Easier</span>
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Finding the right information and knowing where to go
              can make a difference during a hospital visit. Our
              patient support information is designed to help you
              navigate common hospital services and enquiries.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Whether you need appointment information, assistance
              with hospital services or guidance about patient records,
              you can reach out through the available contact channels.
            </p>

            <div className="mt-8 space-y-4">

              {[
                "Guidance with appointment-related enquiries",
                "Information about hospital departments",
                "Help with general patient service questions",
                "Support for feedback and suggestions",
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

                  <span className="text-slate-700">
                    {item}
                  </span>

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
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=85"
              alt="Healthcare professional providing patient assistance"
              className="h-[400px] w-full rounded-3xl object-cover shadow-xl"
            />

            <div className="absolute -bottom-6 -left-4 rounded-2xl bg-white p-5 shadow-xl sm:-left-7">

              <div className="flex items-center gap-3">

                <div className="rounded-xl bg-teal-50 p-3 text-teal-600">
                  <ShieldCheck size={27} />
                </div>

                <div>
                  <p className="font-bold text-slate-900">
                    Support You Can Reach
                  </p>

                  <p className="text-sm text-slate-500">
                    Clear information and guidance
                  </p>
                </div>

              </div>

            </div>

          </motion.div>

        </div>

      </section>

      {/* SUPPORT SERVICES */}
      <section
        id="support-services"
        className="bg-white px-6 py-20"
      >

        <div className="mx-auto max-w-7xl">

          <motion.div
            className="mx-auto mb-14 max-w-2xl text-center"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >

            <span className="font-semibold uppercase tracking-[0.2em] text-teal-600">
              How We Can Help
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Patient Support Services
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Explore the different areas where patients and visitors
              may need hospital assistance.
            </p>

          </motion.div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

            {supportServices.map((service, index) => {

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
                    <Icon
                      size={31}
                      className={service.color}
                    />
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

      {/* SUPPORT PROCESS */}
      <section className="bg-slate-50 px-6 py-20">

        <div className="mx-auto max-w-7xl">

          <motion.div
            className="mx-auto mb-16 max-w-2xl text-center"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >

            <span className="font-semibold uppercase tracking-[0.2em] text-teal-600">
              Easy Assistance
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              How Patient Support Works
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              A simple overview of how you can get help with
              common hospital-related enquiries.
            </p>

          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

            {supportSteps.map((step, index) => {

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

                  {index !== supportSteps.length - 1 && (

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

      {/* FAQ SECTION */}
      <section className="bg-white px-6 py-20">

        <div className="mx-auto max-w-5xl">

          <motion.div
            className="mb-12 text-center"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
              <HelpCircle size={32} />
            </div>

            <span className="mt-6 block font-semibold uppercase tracking-[0.2em] text-teal-600">
              Helpful Information
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Frequently Asked Questions
            </h2>

          </motion.div>

          <div className="space-y-4">

            {faqs.map((faq, index) => (

              <motion.details
                key={index}
                className="group rounded-2xl border border-slate-200 bg-slate-50 p-6 transition duration-300 open:border-teal-200 open:bg-white open:shadow-md"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >

                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900">

                  <span>{faq.question}</span>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-700 transition duration-300 group-open:rotate-45">
                    <span className="text-xl">+</span>
                  </span>

                </summary>

                <p className="mt-4 border-t border-slate-100 pt-4 leading-7 text-slate-600">
                  {faq.answer}
                </p>

              </motion.details>

            ))}

          </div>

        </div>

      </section>

      {/* CONTACT SUPPORT */}
      <section className="px-6 py-20">

        <div className="mx-auto grid max-w-7xl items-center gap-10 rounded-[2rem] bg-gradient-to-br from-teal-950 to-slate-900 p-8 text-white shadow-2xl sm:p-12 lg:grid-cols-2">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >

            <span className="font-semibold uppercase tracking-[0.2em] text-teal-300">
              We're Just a Message Away
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
              Need Assistance?
              <span className="text-teal-300">
                {" "}Let's Connect.
              </span>
            </h2>

            <p className="mt-6 leading-8 text-slate-300">
              For appointment information, hospital service enquiries
              or general assistance, reach out to our team through
              the Contact Us page.
            </p>

            <Link
              to="/contact-us"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-teal-500 px-7 py-4 font-semibold text-white transition hover:-translate-y-1 hover:bg-teal-400"
            >
              Contact Our Team
              <ArrowRight size={19} />
            </Link>

          </motion.div>

          <motion.div
            className="grid gap-5 sm:grid-cols-2"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >

            <div className="rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur-md">

              <div className="mb-5 inline-flex rounded-xl bg-teal-500/20 p-3 text-teal-300">
                <Phone size={27} />
              </div>

              <h3 className="text-lg font-bold">
                Phone Enquiries
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-300">
                Find the hospital's contact number on our Contact Us page.
              </p>

            </div>

            <div className="rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur-md">

              <div className="mb-5 inline-flex rounded-xl bg-teal-500/20 p-3 text-teal-300">
                <Mail size={27} />
              </div>

              <h3 className="text-lg font-bold">
                Email Enquiries
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-300">
                Use the hospital's published email contact for general enquiries.
              </p>

            </div>

            <div className="rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur-md sm:col-span-2">

              <div className="flex items-start gap-4">

                <div className="rounded-xl bg-teal-500/20 p-3 text-teal-300">
                  <LifeBuoy size={27} />
                </div>

                <div>
                  <h3 className="text-lg font-bold">
                    Need Urgent Medical Attention?
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    This support page is for general enquiries, not emergency
                    medical care. For a medical emergency, contact local
                    emergency services or visit the nearest emergency department.
                  </p>
                </div>

              </div>

            </div>

          </motion.div>

        </div>

      </section>

    </div>
  );
};

export default SupportPage;
