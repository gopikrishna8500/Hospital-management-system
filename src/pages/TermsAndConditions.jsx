
import React from "react";
import { motion } from "framer-motion";

import {
  ShieldCheck,
  FileText,
  UserCheck,
  CalendarDays,
  HeartPulse,
  CreditCard,
  LockKeyhole,
  AlertTriangle,
  Scale,
  Mail,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Stethoscope,
} from "lucide-react";

// =========================================================
// ANIMATION VARIANTS
// =========================================================

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 25,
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

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

// =========================================================
// TERMS AND CONDITIONS DATA
// =========================================================

const termsSections = [
  {
    id: "introduction",
    number: "01",
    title: "Introduction",
    icon: FileText,
    description:
      "Welcome to MediTrack. These Terms and Conditions explain the rules and guidelines for accessing and using the MediTrack platform and its related services.",
    paragraphs: [
      "MediTrack provides digital tools and features designed to support healthcare-related activities, including appointment management, patient information management, medical records, billing, and other healthcare services.",
      "These terms apply to visitors, patients, healthcare professionals, hospital staff, and other authorized users who access or use the platform.",
      "Please read these Terms and Conditions carefully before using MediTrack.",
    ],
  },
  {
    id: "acceptance",
    number: "02",
    title: "Acceptance of Terms",
    icon: CheckCircle2,
    description:
      "By accessing or using MediTrack, you acknowledge that you have read and understood these Terms and Conditions.",
    paragraphs: [
      "If you do not agree with these terms, you should discontinue using the platform.",
      "Where applicable, additional terms or policies may apply to specific services and features.",
      "Continued use of MediTrack after changes to these terms are published may constitute acceptance of the updated terms, subject to applicable law.",
    ],
  },
  {
    id: "accounts",
    number: "03",
    title: "User Accounts and Responsibilities",
    icon: UserCheck,
    description:
      "Users are responsible for maintaining the security and accuracy of their account information.",
    paragraphs: [
      "Users must provide accurate and complete information when creating or using an account.",
      "Login credentials must be kept confidential. Users should not share their passwords or allow unauthorized individuals to access their accounts.",
      "Users must notify the appropriate MediTrack administrator if they suspect unauthorized access or suspicious account activity.",
      "Users are responsible for activities performed through their accounts, subject to applicable law and the circumstances of any unauthorized access.",
      "Access to certain features may be restricted based on the user's assigned role and permissions.",
    ],
  },
  {
    id: "appointments",
    number: "04",
    title: "Appointments and Scheduling",
    icon: CalendarDays,
    description:
      "MediTrack may provide tools for requesting, scheduling, viewing, and managing healthcare appointments.",
    paragraphs: [
      "Appointment availability may change depending on doctor schedules, hospital operations, and other circumstances.",
      "Submitting an appointment request does not necessarily mean that the appointment has been confirmed. Users should check the confirmation or status displayed by the platform.",
      "Patients should provide accurate contact information and appointment details.",
      "Rescheduling and cancellation requests are subject to the applicable hospital procedures and policies communicated to the patient.",
      "MediTrack or the relevant healthcare provider may need to modify an appointment when operational or medical circumstances require it.",
    ],
  },
  {
    id: "medical-information",
    number: "05",
    title: "Medical Information and Healthcare Services",
    icon: HeartPulse,
    description:
      "MediTrack supports healthcare administration but does not replace professional medical judgment.",
    paragraphs: [
      "Information displayed through MediTrack may include appointment details, patient records, reports, and other healthcare-related information.",
      "The platform is intended to support communication and healthcare administration. It does not independently diagnose medical conditions, prescribe medicines, or replace consultation with a qualified healthcare professional.",
      "Medical decisions, diagnoses, prescriptions, and treatment plans must be made by appropriately qualified healthcare professionals.",
      "Patients should consult their healthcare provider if they have questions about their medical condition, reports, medications, or treatment.",
      "For urgent or life-threatening medical situations, users should seek immediate emergency medical assistance rather than relying on the platform.",
    ],
  },
  {
    id: "payments",
    number: "06",
    title: "Payments and Billing",
    icon: CreditCard,
    description:
      "Certain services accessed through MediTrack may involve consultation fees or other charges.",
    paragraphs: [
      "Applicable fees and payment details will be communicated through the relevant hospital or service provider.",
      "Users should review the amount and payment information before completing a transaction.",
      "Payment processing may be handled by third-party payment service providers and may be subject to their respective terms and conditions.",
      "Refunds, cancellations, and payment disputes will be handled according to the applicable hospital or service provider policies and applicable law.",
      "MediTrack does not guarantee the uninterrupted availability of third-party payment services.",
    ],
  },
  {
    id: "privacy",
    number: "07",
    title: "Privacy and Data Protection",
    icon: LockKeyhole,
    description:
      "We recognize that healthcare-related information requires careful handling.",
    paragraphs: [
      "Information collected or processed through MediTrack may include personal details, contact information, appointment information, and healthcare-related records, depending on the features used.",
      "Personal information should be handled in accordance with the applicable Privacy Policy and relevant data protection requirements.",
      "Users must not access, copy, disclose, or share another person's personal or medical information without proper authorization.",
      "Authorized healthcare and administrative users must access information only when necessary for their assigned responsibilities.",
      "For more information about information handling, please refer to our Privacy Policy.",
    ],
    link: {
      label: "Read Privacy Policy",
      path: "/privacy-policy",
    },
  },
  {
    id: "acceptable-use",
    number: "08",
    title: "Acceptable Use",
    icon: ShieldCheck,
    description:
      "Users must use MediTrack responsibly and only for legitimate purposes.",
    paragraphs: [
      "Users must not use the platform for unlawful, fraudulent, misleading, or harmful activities.",
      "Users must not attempt to access accounts, records, systems, or information without authorization.",
      "Users must not interfere with the security, performance, or availability of the platform.",
      "Users must not upload malicious software, harmful content, or information that violates another person's rights.",
      "Any misuse of the platform may result in access restrictions or other appropriate action, subject to applicable law.",
    ],
  },
  {
    id: "availability",
    number: "09",
    title: "Platform Availability",
    icon: Stethoscope,
    description:
      "We aim to provide a reliable platform, but uninterrupted availability cannot be guaranteed.",
    paragraphs: [
      "MediTrack may occasionally be unavailable because of maintenance, upgrades, technical issues, network interruptions, or circumstances beyond our reasonable control.",
      "Certain features may be modified, suspended, or discontinued when necessary.",
      "Users should not rely on MediTrack as the only means of accessing urgent medical assistance or essential healthcare information.",
    ],
  },
  {
    id: "third-party",
    number: "10",
    title: "Third-Party Services",
    icon: ArrowUpRight,
    description:
      "Some MediTrack features may depend on external services or integrations.",
    paragraphs: [
      "These services may include payment gateways, email services, hosting providers, maps, or other external technologies.",
      "Third-party services may have their own terms, privacy policies, and availability conditions.",
      "MediTrack is not responsible for the independent policies or operations of third-party providers, subject to applicable law.",
    ],
  },
  {
    id: "liability",
    number: "11",
    title: "Limitation of Liability",
    icon: Scale,
    description:
      "The platform is provided as a digital support tool for healthcare-related administration.",
    paragraphs: [
      "We make reasonable efforts to maintain accurate and useful platform information. However, we do not guarantee that all information will always be complete, accurate, or available without interruption.",
      "To the extent permitted by applicable law, MediTrack and its operators will not be responsible for losses arising from unauthorized use, service interruptions, third-party service failures, or reliance on information that should be verified with an appropriate healthcare professional.",
      "Nothing in these terms excludes or limits any liability that cannot legally be excluded or limited under applicable law.",
    ],
  },
  {
    id: "changes",
    number: "12",
    title: "Changes to These Terms",
    icon: FileText,
    description:
      "These Terms and Conditions may be updated when necessary.",
    paragraphs: [
      "We may revise these terms to reflect changes in platform features, services, operational requirements, or applicable laws.",
      "Updated terms will be published on this page with a revised update date.",
      "Users are encouraged to review this page periodically to stay informed about the applicable terms.",
    ],
  },
];

// =========================================================
// TERMS AND CONDITIONS PAGE
// =========================================================

const TermsAndConditions = () => {
  return (
    <div className="min-h-screen overflow-hidden bg-slate-50">

      {/* =====================================================
          HERO SECTION
      ===================================================== */}

      <section className="relative overflow-hidden bg-linear-to-br from-slate-950 via-slate-900 to-teal-950 px-5 py-20 sm:px-8 lg:py-28">

        {/* Background Decorations */}

        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="pointer-events-none absolute inset-0 opacity-[0.06]">
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                "radial-gradient(#ffffff 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl">

          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="max-w-4xl"
          >

            {/* Badge */}

            <motion.div variants={fadeUp}>
              <span className="inline-flex items-center gap-2 rounded-full border border-teal-400/20 bg-teal-400/10 px-5 py-2 text-sm font-semibold text-teal-300">
                <ShieldCheck size={17} />
                MediTrack Legal Information
              </span>
            </motion.div>

            {/* Heading */}

            <motion.h1
              variants={fadeUp}
              className="mt-8 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Terms &
              <span className="block bg-linear-to-r from-teal-300 to-cyan-300 bg-clip-text text-transparent">
                Conditions
              </span>
            </motion.h1>

            {/* Description */}

            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg"
            >
              Please review the terms and guidelines that apply when
              accessing and using MediTrack. Our goal is to provide
              a transparent and responsible digital healthcare
              experience.
            </motion.p>

            {/* Information */}

            <motion.div
              variants={fadeUp}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-md">
                <FileText className="text-teal-300" size={20} />

                <div>
                  <p className="text-xs text-slate-400">
                    Document
                  </p>
                  <p className="text-sm font-semibold text-white">
                    Terms of Service
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-md">
                <ShieldCheck className="text-teal-300" size={20} />

                <div>
                  <p className="text-xs text-slate-400">
                    Platform
                  </p>
                  <p className="text-sm font-semibold text-white">
                    MediTrack
                  </p>
                </div>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </section>

      {/* =====================================================
          INTRODUCTION SECTION
      ===================================================== */}

      <section className="px-5 py-12 sm:px-8">

        <div className="mx-auto max-w-7xl">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]"
          >

            {/* Welcome Card */}

            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10">

              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
                <FileText size={28} />
              </div>

              <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                Welcome to MediTrack
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                These terms establish the basic responsibilities and
                expectations for people using our digital healthcare
                platform. By using MediTrack, you agree to follow
                the applicable terms described on this page.
              </p>

              <div className="mt-7 flex items-start gap-3 rounded-2xl bg-teal-50 p-5">
                <CheckCircle2
                  className="mt-1 shrink-0 text-teal-600"
                  size={21}
                />

                <p className="text-sm leading-7 text-teal-900">
                  Please read all sections carefully, especially
                  those relating to appointments, medical information,
                  payments, and privacy.
                </p>
              </div>

            </div>

            {/* Quick Navigation */}

            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10">

              <h2 className="text-xl font-bold text-slate-900">
                On This Page
              </h2>

              <p className="mt-2 text-sm leading-7 text-slate-500">
                Quickly navigate to the section you want to read.
              </p>

              <div className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">

                {termsSections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="group flex items-center justify-between rounded-xl px-3 py-3 transition-all duration-300 hover:bg-teal-50"
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-xs font-bold text-teal-600">
                        {section.number}
                      </span>

                      <span className="text-sm font-medium text-slate-700 transition-colors group-hover:text-teal-700">
                        {section.title}
                      </span>
                    </span>

                    <ChevronRight
                      size={17}
                      className="text-slate-400 transition-all group-hover:translate-x-1 group-hover:text-teal-600"
                    />
                  </a>
                ))}

              </div>

            </div>

          </motion.div>

        </div>
      </section>

      {/* =====================================================
          TERMS CONTENT
      ===================================================== */}

      <section className="px-5 pb-16 sm:px-8">

        <div className="mx-auto max-w-7xl">

          <div className="mb-10">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-teal-600">
              Legal Guidelines
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Our Terms of Service
            </h2>

            <p className="mt-4 max-w-2xl leading-8 text-slate-500">
              The following sections explain the important conditions
              that apply when using MediTrack and its features.
            </p>
          </div>

          <div className="grid gap-6">

            {termsSections.map((section, index) => {
              const SectionIcon = section.icon;

              return (
                <motion.article
                  key={section.id}
                  id={section.id}
                  initial={{
                    opacity: 0,
                    y: 25,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.12,
                  }}
                  transition={{
                    duration: 0.55,
                    delay: index % 2 === 0 ? 0 : 0.08,
                  }}
                  className="scroll-mt-28 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-teal-200 hover:shadow-lg sm:p-9"
                >

                  {/* Section Heading */}

                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start">

                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-teal-50 to-cyan-50 text-teal-700">
                      <SectionIcon size={27} />
                    </div>

                    <div className="flex-1">

                      <div className="mb-2 flex flex-wrap items-center gap-3">

                        <span className="rounded-lg bg-teal-50 px-3 py-1 text-xs font-bold text-teal-700">
                          SECTION {section.number}
                        </span>

                      </div>

                      <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">
                        {section.title}
                      </h3>

                      <p className="mt-3 leading-7 text-slate-500">
                        {section.description}
                      </p>

                    </div>

                  </div>

                  {/* Section Content */}

                  <div className="mt-7 space-y-4 border-t border-slate-100 pt-6">

                    {section.paragraphs.map((paragraph, paragraphIndex) => (
                      <div
                        key={paragraphIndex}
                        className="flex items-start gap-3"
                      >

                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-teal-500" />

                        <p className="text-sm leading-8 text-slate-600 sm:text-base">
                          {paragraph}
                        </p>

                      </div>
                    ))}

                    {/* Privacy Policy Link */}

                    {section.link && (
                      <a
                        href={section.link.path}
                        className="mt-4 inline-flex items-center gap-2 rounded-xl bg-teal-50 px-5 py-3 text-sm font-semibold text-teal-700 transition-all duration-300 hover:bg-teal-100"
                      >
                        {section.link.label}

                        <ArrowUpRight size={17} />
                      </a>
                    )}

                  </div>

                </motion.article>
              );
            })}

          </div>

        </div>
      </section>

      {/* =====================================================
          IMPORTANT NOTICE
      ===================================================== */}

      <section className="px-5 pb-16 sm:px-8">

        <div className="mx-auto max-w-7xl">

          <motion.div
            initial={{
              opacity: 0,
              y: 25,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.6,
            }}
            className="relative overflow-hidden rounded-3xl bg-linear-to-br from-slate-900 to-teal-950 p-7 sm:p-10 lg:p-12"
          >

            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-teal-400/10 blur-3xl" />

            <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-center">

              <div>

                <div className="flex items-center gap-3">
                  <AlertTriangle className="text-amber-300" size={25} />

                  <span className="text-sm font-bold uppercase tracking-wider text-teal-300">
                    Important Information
                  </span>
                </div>

                <h2 className="mt-5 text-2xl font-bold text-white sm:text-3xl">
                  Your Health Comes First
                </h2>

                <p className="mt-4 max-w-2xl leading-8 text-slate-300">
                  MediTrack is designed to support healthcare
                  administration and communication. It is not a
                  substitute for professional medical consultation
                  or emergency medical services.
                </p>

              </div>

              <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-teal-300/20 bg-teal-400/10 text-teal-300">
                <HeartPulse size={42} />
              </div>

            </div>

          </motion.div>

        </div>
      </section>

      {/* =====================================================
          CONTACT SECTION
      ===================================================== */}

      <section className="px-5 pb-20 sm:px-8">

        <div className="mx-auto max-w-5xl">

          <motion.div
            initial={{
              opacity: 0,
              y: 25,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.6,
            }}
            className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-12"
          >

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
              <Mail size={30} />
            </div>

            <h2 className="mt-6 text-2xl font-bold text-slate-900 sm:text-3xl">
              Have Questions About These Terms?
            </h2>

            <p className="mx-auto mt-4 max-w-xl leading-8 text-slate-500">
              If you have questions or concerns regarding these
              Terms and Conditions, please contact the MediTrack
              team.
            </p>

            <a
              href="mailto:hospitalmanagement.meditrack@gmail.com"
              className="mt-7 inline-flex items-center gap-3 rounded-xl bg-teal-600 px-7 py-4 font-semibold text-white shadow-lg shadow-teal-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-teal-700"
            >
              <Mail size={19} />

              Contact MediTrack

              <ArrowUpRight size={18} />
            </a>

            <div className="mt-8 border-t border-slate-100 pt-6">
              <p className="text-xs leading-6 text-slate-400">
                These Terms and Conditions should be reviewed and
                approved by the responsible hospital or platform
                operator before being treated as the final legal
                terms of service.
              </p>
            </div>

          </motion.div>

        </div>
      </section>

    </div>
  );
};

export default TermsAndConditions;
