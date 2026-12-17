
import React from "react";
import {
  Pill,
  Truck,
  Clock,
  ShieldCheck,
  ClipboardList,
  FileText,
  HeartPulse,
  PackageCheck,
  ArrowRight,
  CheckCircle2,
  Stethoscope,
  ShoppingBag,
  UserRound,
} from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const PharmacyPage = () => {
  const pharmacyServices = [
    {
      icon: Pill,
      title: "Medicine Dispensing",
      description:
        "Prescription-based medicine dispensing with appropriate guidance for patients.",
      color: "text-teal-600",
      bg: "bg-teal-50",
    },
    {
      icon: ClipboardList,
      title: "Prescription Support",
      description:
        "Assistance with understanding prescriptions and checking medicine details.",
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      icon: PackageCheck,
      title: "Medicine Availability",
      description:
        "Support for checking the availability of prescribed medicines and healthcare products.",
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      icon: Truck,
      title: "Medicine Supply",
      description:
        "Organized medicine procurement and supply processes to support patient care.",
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
    {
      icon: ShieldCheck,
      title: "Responsible Medication",
      description:
        "Emphasis on appropriate dispensing practices and medicine-use instructions.",
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      icon: HeartPulse,
      title: "Patient Assistance",
      description:
        "Helpful information about prescribed medicines and pharmacy-related queries.",
      color: "text-rose-600",
      bg: "bg-rose-50",
    },
  ];

  const processSteps = [
    {
      number: "01",
      icon: FileText,
      title: "Prescription",
      description:
        "Bring your valid prescription or follow the hospital's prescribed medicine request process.",
    },
    {
      number: "02",
      icon: ClipboardList,
      title: "Prescription Review",
      description:
        "The pharmacy team reviews the prescription and checks the relevant medicine details.",
    },
    {
      number: "03",
      icon: Pill,
      title: "Medicine Dispensing",
      description:
        "Medicines are dispensed according to the prescription and applicable pharmacy procedures.",
    },
    {
      number: "04",
      icon: UserRound,
      title: "Patient Guidance",
      description:
        "Patients receive relevant instructions about medicine usage, dosage and precautions.",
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
              <Pill size={17} />
              Pharmacy & Medication Services
            </div>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Your Health.
              <span className="block text-teal-300">
                Our Pharmacy Care.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Access information about pharmacy services, prescription
              support and medicine dispensing. Our goal is to make
              the medication process easier to understand for patients.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">

              <Link
                to="/contact-us"
                className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-7 py-4 font-semibold text-white shadow-lg shadow-teal-950/30 transition duration-300 hover:-translate-y-1 hover:bg-teal-400"
              >
                Contact Pharmacy
                <ArrowRight size={19} />
              </Link>

              <a
                href="#pharmacy-services"
                className="rounded-xl border border-white/25 bg-white/10 px-7 py-4 font-semibold text-white backdrop-blur-sm transition duration-300 hover:bg-white/20"
              >
                Explore Services
              </a>

            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-300">

              <div className="flex items-center gap-2">
                <CheckCircle2 className="text-teal-300" size={18} />
                Prescription Support
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle2 className="text-teal-300" size={18} />
                Patient Assistance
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
                src="https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&w=1200&q=85"
                alt="Pharmacy medicines and healthcare products"
                className="h-[350px] w-full rounded-[1.5rem] object-cover sm:h-[440px]"
              />

              <div className="absolute bottom-8 left-8 right-8 rounded-2xl border border-white/20 bg-slate-950/75 p-5 backdrop-blur-xl">

                <div className="flex items-center gap-4">

                  <div className="rounded-xl bg-teal-500/20 p-3 text-teal-300">
                    <ShieldCheck size={28} />
                  </div>

                  <div>
                    <h3 className="font-bold text-white">
                      Responsible Pharmacy Care
                    </h3>

                    <p className="mt-1 text-sm text-slate-300">
                      Supporting informed medication use.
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
              Pharmacy Care
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
              Supporting Your
              <span className="text-teal-600"> Medication Journey</span>
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Pharmacy services are an important part of the healthcare
              experience. From prescription review to medicine dispensing,
              patients need clear information and appropriate guidance.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Our pharmacy service information helps patients understand
              the medication process and the importance of following
              professional medical instructions.
            </p>

            <div className="mt-8 space-y-4">

              {[
                "Prescription-based medicine dispensing",
                "Information about prescribed medicines",
                "Guidance on dosage and precautions",
                "Support with pharmacy-related queries",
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
              src="https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=1000&q=85"
              alt="Pharmacy shelves with medicine products"
              className="h-[400px] w-full rounded-3xl object-cover shadow-xl"
            />

            <div className="absolute -bottom-6 -left-4 rounded-2xl bg-white p-5 shadow-xl sm:-left-7">

              <div className="flex items-center gap-3">

                <div className="rounded-xl bg-teal-50 p-3 text-teal-600">
                  <HeartPulse size={27} />
                </div>

                <div>
                  <p className="font-bold text-slate-900">
                    Patient-Focused Care
                  </p>

                  <p className="text-sm text-slate-500">
                    Medication guidance and support
                  </p>
                </div>

              </div>

            </div>

          </motion.div>

        </div>

      </section>

      {/* PHARMACY SERVICES */}
      <section
        id="pharmacy-services"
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
              What We Offer
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Our Pharmacy Services
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Explore the different aspects of pharmacy care and
              medication support available to patients.
            </p>

          </motion.div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

            {pharmacyServices.map((service, index) => {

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

      {/* MEDICINE DISPENSING PROCESS */}
      <section className="bg-slate-50 px-6 py-20">

        <div className="mx-auto max-w-7xl">

          <motion.div
            className="mx-auto mb-16 max-w-2xl text-center"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >

            <span className="font-semibold uppercase tracking-[0.2em] text-teal-600">
              Simple Process
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              How Our Pharmacy Process Works
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              A simple overview of the typical prescription and
              medicine dispensing journey.
            </p>

          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

            {processSteps.map((step, index) => {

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

                  {index !== processSteps.length - 1 && (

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

      {/* MEDICATION SAFETY */}
      <section className="px-6 py-20">

        <div className="mx-auto grid max-w-7xl items-center gap-12 overflow-hidden rounded-[2rem] bg-gradient-to-br from-teal-950 to-slate-900 p-8 text-white shadow-2xl sm:p-12 lg:grid-cols-2">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >

            <span className="font-semibold uppercase tracking-[0.2em] text-teal-300">
              Medication Awareness
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
              Use Medicines
              <span className="text-teal-300"> Responsibly.</span>
            </h2>

            <p className="mt-6 leading-8 text-slate-300">
              Taking medicines correctly is important for safe and
              effective treatment. Always follow the instructions
              provided by your prescribing healthcare professional.
            </p>

            <div className="mt-8 space-y-4">

              {[
                "Follow the prescribed dosage and schedule.",
                "Do not change or stop medication without medical advice.",
                "Check expiry dates and storage instructions.",
                "Ask a qualified professional if you have questions.",
              ].map((item, index) => (

                <div
                  key={index}
                  className="flex items-start gap-3"
                >

                  <CheckCircle2
                    size={20}
                    className="mt-1 shrink-0 text-teal-300"
                  />

                  <p className="text-slate-200">
                    {item}
                  </p>

                </div>

              ))}

            </div>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >

            <img
              src="https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?auto=format&fit=crop&w=1100&q=85"
              alt="Pharmaceutical medicines and healthcare supplies"
              className="h-[340px] w-full rounded-2xl object-cover shadow-2xl sm:h-[400px]"
            />

          </motion.div>

        </div>

      </section>

      {/* FINAL CTA */}
      <section className="px-6 pb-20">

        <motion.div
          className="mx-auto max-w-5xl rounded-3xl border border-teal-100 bg-white p-8 text-center shadow-lg sm:p-12"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
            <ShoppingBag size={32} />
          </div>

          <h2 className="mt-6 text-3xl font-extrabold text-slate-900">
            Need Pharmacy Assistance?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
            Get in touch with our team for information about prescription
            requirements, medicine availability and pharmacy-related queries.
          </p>

          <Link
            to="/contact-us"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-teal-700 px-8 py-4 font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-teal-800"
          >
            Contact Us
            <ArrowRight size={19} />
          </Link>

        </motion.div>

      </section>

    </div>
  );
};

export default PharmacyPage;
