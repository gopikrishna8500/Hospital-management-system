
import React from "react";
import { motion } from "framer-motion";

import {
  ShieldCheck,
  LockKeyhole,
  Database,
  UserRound,
  FileText,
  Share2,
  Cookie,
  Clock,
  Mail,
  Phone,
  Shield,
  Eye,
  HeartPulse,
  ChevronRight,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

// =========================================================
// PRIVACY POLICY PAGE
// =========================================================

const PrivacyPolicyPage = () => {
  const sections = [
    {
      id: "information",
      number: "01",
      icon: Database,
      title: "Information We Collect",
      description:
        "Depending on the features you use, MediTrack may collect information necessary to provide and operate its healthcare management services.",
      points: [
        "Personal details such as name, email address and phone number.",
        "Patient registration and appointment information.",
        "Medical records and healthcare information submitted through the platform.",
        "Doctor, staff and hospital account information.",
        "Technical information such as browser type, device information and usage logs.",
      ],
    },
    {
      id: "usage",
      number: "02",
      icon: Eye,
      title: "How We Use Your Information",
      description:
        "Information may be used for legitimate platform operations and to support the services requested by users.",
      points: [
        "To manage patient registrations and appointments.",
        "To support hospital administration and healthcare workflows.",
        "To maintain and manage user accounts and access permissions.",
        "To process billing and related administrative activities where enabled.",
        "To respond to support requests and platform-related enquiries.",
        "To improve platform functionality, reliability and user experience.",
      ],
    },
    {
      id: "medical",
      number: "03",
      icon: HeartPulse,
      title: "Medical and Health Information",
      description:
        "Healthcare information requires special care. Access to patient information should be limited to authorized users for permitted healthcare and administrative purposes.",
      points: [
        "Medical information may include consultation details, reports and treatment-related records entered into MediTrack.",
        "Users should only access patient information they are authorized to view.",
        "Patient information should not be disclosed or used for unrelated purposes.",
        "Hospitals and healthcare providers remain responsible for their lawful handling of patient records.",
      ],
    },
    {
      id: "sharing",
      number: "04",
      icon: Share2,
      title: "Information Sharing",
      description:
        "MediTrack does not treat personal information as public information. Information may be shared only where necessary and permitted.",
      points: [
        "With authorized hospital personnel involved in providing healthcare services.",
        "With service providers who support platform operations, where applicable.",
        "When required by applicable law, regulation or a valid legal request.",
        "Where necessary to protect the rights, safety and security of users or the platform.",
      ],
    },
    {
      id: "security",
      number: "05",
      icon: LockKeyhole,
      title: "Data Security",
      description:
        "Protecting information is important. Appropriate technical and organizational safeguards should be implemented to help protect information against unauthorized access, alteration, disclosure or loss.",
      points: [
        "Access should be restricted according to user roles and permissions.",
        "Account credentials should be kept confidential.",
        "Users should log out when using shared devices.",
        "Any suspected security incident should be reported promptly to the responsible hospital or platform administrator.",
      ],
    },
    {
      id: "retention",
      number: "06",
      icon: Clock,
      title: "Data Retention",
      description:
        "Personal and healthcare information should be retained only for as long as necessary for the purposes for which it was collected, subject to applicable legal, regulatory and healthcare recordkeeping requirements.",
      points: [
        "Retention periods may vary depending on the type of information.",
        "Healthcare records may be subject to specific legal retention requirements.",
        "Deletion or archival requests may be subject to applicable legal obligations.",
      ],
    },
    {
      id: "cookies",
      number: "07",
      icon: Cookie,
      title: "Cookies and Technical Information",
      description:
        "The platform may use cookies or similar technologies where needed to support its functionality.",
      points: [
        "To support login sessions and essential platform functions.",
        "To maintain user preferences where supported.",
        "To understand technical performance and improve usability where such tools are enabled.",
        "Users can manage browser cookie settings, although disabling certain cookies may affect functionality.",
      ],
    },
    {
      id: "rights",
      number: "08",
      icon: UserRound,
      title: "Your Privacy Rights",
      description:
        "Depending on applicable law, individuals may have rights concerning their personal information.",
      points: [
        "Request access to personal information held about them.",
        "Request correction of inaccurate or incomplete information.",
        "Raise concerns about the use or handling of their information.",
        "Request deletion or restriction where legally permitted.",
        "Withdraw consent where processing is based on consent, subject to applicable requirements.",
      ],
    },
    {
      id: "third-party",
      number: "09",
      icon: Shield,
      title: "Third-Party Services",
      description:
        "Certain features may rely on external services or integrations. Those services may have their own privacy policies and terms.",
      points: [
        "Payment processing services, where enabled.",
        "Email and communication services, where enabled.",
        "Hosting, infrastructure and technical service providers.",
        "External websites or resources linked through the platform.",
      ],
    },
    {
      id: "children",
      number: "10",
      icon: ShieldCheck,
      title: "Children's Privacy",
      description:
        "MediTrack is a healthcare management platform and may contain patient information relating to minors when entered by an authorized healthcare provider or representative.",
      points: [
        "Information relating to minors should be handled in accordance with applicable laws.",
        "Hospitals and authorized representatives should ensure that appropriate permissions and safeguards are in place.",
      ],
    },
    {
      id: "updates",
      number: "11",
      icon: FileText,
      title: "Changes to This Privacy Policy",
      description:
        "This Privacy Policy may be updated from time to time to reflect changes in platform functionality, operational practices or applicable legal requirements.",
      points: [
        "The updated policy will be published on this page.",
        "The latest revision date will be displayed at the top of the policy.",
        "Users should periodically review this page for updates.",
      ],
    },
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen overflow-hidden bg-slate-50">

      {/* =====================================================
          HERO SECTION
      ===================================================== */}

      <section className="relative overflow-hidden bg-linear-to-br from-slate-950 via-slate-900 to-teal-950 px-6 pb-24 pt-20 md:pb-32 md:pt-28">

        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl" />

        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="absolute inset-0 opacity-[0.06]">
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
              backgroundSize: "50px 50px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl">

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >

            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-teal-400/20 bg-teal-400/10 px-5 py-2.5 text-sm font-semibold text-teal-300">
              <ShieldCheck size={17} />
              Your Privacy Matters
            </div>

            <h1 className="mb-7 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
              Privacy Policy
              <span className="mt-2 block bg-linear-to-r from-teal-300 to-cyan-300 bg-clip-text text-transparent">
                Your Trust. Our Responsibility.
              </span>
            </h1>

            <p className="max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
              At MediTrack, we understand the importance of protecting
              personal and healthcare information. This Privacy Policy
              explains how information may be collected, used, shared
              and protected when using our platform.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">

              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200 backdrop-blur">
                <LockKeyhole size={17} className="text-teal-300" />
                Privacy & Security
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200 backdrop-blur">
                <HeartPulse size={17} className="text-teal-300" />
                Healthcare Information
              </div>

            </div>

          </motion.div>

        </div>
      </section>

      {/* =====================================================
          INTRODUCTION AND CONTENT
      ===================================================== */}

      <section className="relative z-10 mx-auto -mt-12 max-w-7xl px-5 pb-20 md:px-8">

        <div className="grid gap-8 lg:grid-cols-[300px_1fr]">

          {/* =================================================
              LEFT SIDEBAR
          ================================================= */}

          <motion.aside
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="h-fit rounded-3xl border border-slate-100 bg-white p-6 shadow-xl shadow-slate-200/50 lg:sticky lg:top-8"
          >

            <div className="mb-6 flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
                <ShieldCheck size={25} />
              </div>

              <div>
                <h2 className="font-bold text-slate-900">
                  Privacy Guide
                </h2>
                <p className="text-xs text-slate-500">
                  MediTrack Policies
                </p>
              </div>

            </div>

            <div className="mb-5 h-px bg-slate-100" />

            <p className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-400">
              On This Page
            </p>

            <nav className="space-y-1">

              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="group flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 transition-all duration-300 hover:bg-teal-50 hover:text-teal-700"
                >
                  <span className="flex items-center gap-2">
                    <section.icon
                      size={15}
                      className="text-slate-400 transition-colors group-hover:text-teal-600"
                    />
                    {section.title}
                  </span>

                  <ChevronRight
                    size={15}
                    className="opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100"
                  />
                </a>
              ))}

            </nav>

            <div className="mt-7 rounded-2xl bg-linear-to-br from-slate-900 to-teal-950 p-5">

              <LockKeyhole
                size={24}
                className="mb-3 text-teal-300"
              />

              <h3 className="mb-2 font-bold text-white">
                Privacy First
              </h3>

              <p className="text-xs leading-6 text-slate-300">
                Responsible handling of personal and healthcare
                information is an important part of MediTrack.
              </p>

            </div>

          </motion.aside>

          {/* =================================================
              RIGHT CONTENT
          ================================================= */}

          <div className="min-w-0 space-y-7">

            {/* Introduction Card */}

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl border border-slate-100 bg-white p-7 shadow-sm md:p-10"
            >

              <div className="mb-6 flex items-center gap-3">

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
                  <FileText size={24} />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    Introduction
                  </h2>
                  <p className="text-sm text-slate-500">
                    Understanding our privacy practices
                  </p>
                </div>

              </div>

              <p className="leading-8 text-slate-600">
                Welcome to MediTrack. This platform is designed to
                support healthcare management and administrative
                workflows. This Privacy Policy describes the
                information-handling practices applicable to the
                platform and should be read together with our Terms
                & Conditions.
              </p>

              <p className="mt-4 leading-8 text-slate-600">
                By using MediTrack, you acknowledge that you have
                read this policy. Where consent is legally required
                for a particular activity, that consent will be
                obtained separately as required by applicable law.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3 rounded-2xl bg-slate-50 p-4">

                <span className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <Clock size={16} className="text-teal-600" />
                  Last Updated: 18 December 2026
                </span>

              </div>

            </motion.div>

            {/* Privacy Sections */}

            {sections.map((section, index) => (
              <motion.section
                key={section.id}
                id={section.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.5,
                  delay: index % 2 === 0 ? 0.05 : 0,
                }}
                className="scroll-mt-8 rounded-3xl border border-slate-100 bg-white p-7 shadow-sm transition-all duration-300 hover:shadow-lg hover:shadow-slate-200/40 md:p-9"
              >

                <div className="mb-6 flex items-start gap-4">

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-teal-50 to-cyan-50 text-teal-700">
                    <section.icon size={26} />
                  </div>

                  <div className="min-w-0 flex-1">

                    <div className="mb-2 flex items-center gap-2">

                      <span className="text-xs font-bold tracking-wider text-teal-600">
                        SECTION {section.number}
                      </span>

                    </div>

                    <h2 className="text-xl font-bold text-slate-900 md:text-2xl">
                      {section.title}
                    </h2>

                  </div>

                </div>

                <p className="mb-6 leading-8 text-slate-600">
                  {section.description}
                </p>

                <div className="space-y-3">

                  {section.points.map((point, pointIndex) => (
                    <div
                      key={pointIndex}
                      className="flex items-start gap-3"
                    >

                      <CheckCircle2
                        size={18}
                        className="mt-1 shrink-0 text-teal-600"
                      />

                      <p className="text-sm leading-7 text-slate-600 md:text-base">
                        {point}
                      </p>

                    </div>
                  ))}

                </div>

              </motion.section>
            ))}

            {/* Contact Information */}

            <motion.section
              id="contact"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="scroll-mt-8 overflow-hidden rounded-3xl bg-linear-to-br from-slate-950 via-slate-900 to-teal-950 p-8 shadow-xl md:p-10"
            >

              <div className="relative z-10">

                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-teal-400/20 bg-teal-400/10 text-teal-300">
                  <Mail size={27} />
                </div>

                <h2 className="mb-4 text-2xl font-bold text-white md:text-3xl">
                  Privacy Questions?
                </h2>

                <p className="mb-8 max-w-xl leading-8 text-slate-300">
                  If you have questions, concerns or requests regarding
                  this Privacy Policy or the handling of your personal
                  information, please contact the MediTrack team.
                </p>

                <div className="flex flex-wrap gap-4">

                  <a
                    href="mailto:hospitalmanagement.meditrack@gmail.com?subject=Privacy%20Policy%20Enquiry"
                    className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-6 py-3.5 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-teal-400"
                  >
                    <Mail size={18} />
                    Contact MediTrack
                    <ArrowUpRight size={17} />
                  </a>

                  <a
                    href="/contact-us"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-3.5 font-semibold text-white transition-all duration-300 hover:bg-white/10"
                  >
                    Contact Page
                    <ArrowUpRight size={17} />
                  </a>

                </div>

              </div>

              <div className="pointer-events-none absolute" />

            </motion.section>

            {/* Bottom Note */}

            <div className="rounded-2xl border border-teal-100 bg-teal-50/70 p-6">

              <div className="flex items-start gap-3">

                <ShieldCheck
                  size={23}
                  className="mt-1 shrink-0 text-teal-700"
                />

                <div>

                  <h3 className="mb-2 font-bold text-slate-900">
                    Important Privacy Notice
                  </h3>

                  <p className="text-sm leading-7 text-slate-600">
                    This page is a general description of intended
                    privacy practices. The final policy should be
                    reviewed and updated to accurately reflect the
                    actual MediTrack system, its integrations,
                    hospital arrangements and applicable legal
                    requirements before publication.
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
};

export default PrivacyPolicyPage;
