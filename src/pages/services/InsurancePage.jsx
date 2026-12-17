
import React from "react";
import {
  ShieldCheck,
  FileText,
  CreditCard,
  HeartPulse,
  Wallet,
  Receipt,
  BadgeCheck,
  Building2,
  ClipboardCheck,
  CheckCircle2,
  ArrowRight,
  Phone,
  LockKeyhole,
  Headset,
  Landmark,
} from "lucide-react";

import { motion } from "framer-motion";


const InsurancePage = () => {

  const insuranceFeatures = [
    {
      icon: ShieldCheck,
      title: "Insurance Assistance",
      text: "Guidance with insurance documentation, policy information, and claim-related queries.",
    },
    {
      icon: FileText,
      title: "Transparent Billing",
      text: "Organized billing statements and itemized information to help patients understand their charges.",
    },
    {
      icon: CreditCard,
      title: "Convenient Payments",
      text: "A convenient payment experience with available payment methods and billing support.",
    },
  ];


  const billingServices = [
    {
      icon: ClipboardCheck,
      title: "Claim Documentation",
      text: "Assistance with organizing documents required for insurance claim processing.",
    },
    {
      icon: Receipt,
      title: "Detailed Bill Statements",
      text: "Clear billing information to help patients review their hospital expenses.",
    },
    {
      icon: Wallet,
      title: "Payment Assistance",
      text: "Support with payment-related questions and available payment options.",
    },
    {
      icon: Building2,
      title: "Insurance Coordination",
      text: "Help with insurance-related communication and coordination.",
    },
  ];


  const claimSteps = [
    {
      number: "01",
      title: "Share Your Insurance Details",
      text: "Provide your insurance policy information and relevant identification documents.",
    },
    {
      number: "02",
      title: "Document Verification",
      text: "The hospital team reviews the submitted information and identifies any additional documentation needed.",
    },
    {
      number: "03",
      title: "Claim Coordination",
      text: "The team assists with the applicable insurance documentation and coordination process.",
    },
    {
      number: "04",
      title: "Billing Assistance",
      text: "Receive guidance regarding billing statements, payment requirements, and claim-related updates.",
    },
  ];


  const fadeUp = {
    hidden: {
      opacity: 0,
      y: 30,
    },
    visible: {
      opacity: 1,
      y: 0,
    },
  };


  return (
    <div className="min-h-screen bg-slate-50">


      {/* =====================================================
          HERO SECTION
      ===================================================== */}

      <section className="relative overflow-hidden bg-gradient-to-br from-[#073B42] via-[#075B61] to-[#0D8580] text-white">

        <div className="absolute inset-0 opacity-10">

          <div className="absolute -top-24 -right-20 w-96 h-96 border border-white rounded-full" />

          <div className="absolute top-20 -right-10 w-72 h-72 border border-white rounded-full" />

          <div className="absolute -bottom-40 left-10 w-96 h-96 border border-white rounded-full" />

        </div>


        <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-28">

          <div className="grid lg:grid-cols-2 gap-14 items-center">


            {/* LEFT CONTENT */}

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ duration: 0.7 }}
            >

              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-7">

                <ShieldCheck
                  size={17}
                  className="text-teal-200"
                />

                <span className="text-sm font-medium text-teal-50">
                  Patient Financial Support
                </span>

              </div>


              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-7">

                Insurance &
                <span className="block text-teal-200">
                  Billing Services
                </span>

              </h1>


              <p className="text-teal-50/90 text-base md:text-lg leading-8 max-w-xl mb-9">

                Managing hospital expenses should be clear and
                convenient. Our support team helps patients
                understand billing information, organize insurance
                documentation, and navigate payment-related queries.

              </p>


              <div className="flex flex-wrap gap-4">

                <a
                  href="#billing-services"
                  className="inline-flex items-center gap-2 bg-white text-teal-900 px-7 py-4 rounded-xl font-bold shadow-lg hover:bg-teal-50 hover:-translate-y-1 transition-all duration-300"
                >

                  Explore Our Services

                  <ArrowRight size={19} />

                </a>


                <a
                  href="/contact-us"
                  className="inline-flex items-center gap-2 border border-white/40 text-white px-7 py-4 rounded-xl font-semibold hover:bg-white/10 transition-all duration-300"
                >

                  Contact Support

                </a>

              </div>


              <div className="flex flex-wrap gap-6 mt-10">

                <div className="flex items-center gap-2 text-sm text-teal-100">

                  <BadgeCheck size={19} />

                  Billing assistance

                </div>


                <div className="flex items-center gap-2 text-sm text-teal-100">

                  <LockKeyhole size={19} />

                  Privacy-conscious support

                </div>

              </div>

            </motion.div>



            {/* RIGHT IMAGE */}

            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.9, x: 30 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >

              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/20">

                <img
                  src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=85"
                  alt="Healthcare billing and insurance documentation"
                  className="w-full h-[330px] md:h-[430px] object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#063C42]/85 via-transparent to-transparent" />


                <div className="absolute bottom-0 left-0 right-0 p-7">

                  <div className="flex items-center gap-4">

                    <div className="bg-white/20 backdrop-blur-md p-3 rounded-xl">

                      <FileText size={28} />

                    </div>

                    <div>

                      <h3 className="text-xl font-bold">
                        Clear Billing Information
                      </h3>

                      <p className="text-teal-100 text-sm">
                        Support throughout the billing process.
                      </p>

                    </div>

                  </div>

                </div>

              </div>


              <motion.div
                className="absolute -bottom-6 -left-5 md:-left-8 bg-white text-slate-800 rounded-2xl shadow-xl p-4 md:p-5 flex items-center gap-4"
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >

                <div className="bg-teal-100 text-teal-700 p-3 rounded-xl">

                  <Receipt size={25} />

                </div>

                <div>

                  <p className="font-bold text-lg">
                    Billing Support
                  </p>

                  <p className="text-xs text-gray-500">
                    Helping patients stay informed
                  </p>

                </div>

              </motion.div>

            </motion.div>

          </div>

        </div>

      </section>



      {/* =====================================================
          INTRODUCTION
      ===================================================== */}

      <section className="max-w-7xl mx-auto px-6 py-20">

        <motion.div
          className="text-center max-w-3xl mx-auto mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
        >

          <span className="text-teal-700 font-bold text-sm uppercase tracking-[3px]">
            Financial Care Assistance
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4 mb-5">
            Making Hospital Billing Easier to Understand
          </h2>

          <p className="text-gray-500 leading-8">

            From insurance documentation to payment-related
            questions, our support services are designed to
            make hospital billing information more accessible
            and easier to understand.

          </p>

        </motion.div>



        {/* FEATURE CARDS */}

        <div className="grid md:grid-cols-3 gap-8">

          {insuranceFeatures.map((feature, index) => {

            const Icon = feature.icon;

            return (

              <motion.div
                key={feature.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{
                  duration: 0.5,
                  delay: index * 0.15,
                }}
                className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
              >

                <div className="w-16 h-16 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center mb-6">

                  <Icon size={30} />

                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-4">

                  {feature.title}

                </h3>

                <p className="text-gray-500 leading-7">

                  {feature.text}

                </p>

              </motion.div>

            );

          })}

        </div>

      </section>



      {/* =====================================================
          INSURANCE SUPPORT SECTION
      ===================================================== */}

      <section className="bg-white py-20">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid lg:grid-cols-2 gap-14 items-center">


            {/* IMAGE */}

            <motion.div
              className="relative"
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >

              <div className="rounded-3xl overflow-hidden shadow-xl">

                <img
                  src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=85"
                  alt="Insurance paperwork and financial documentation"
                  className="w-full h-[350px] md:h-[480px] object-cover"
                />

              </div>


              <div className="absolute -bottom-7 right-5 md:-right-7 bg-teal-800 text-white rounded-2xl p-6 shadow-xl">

                <div className="flex items-center gap-3">

                  <ShieldCheck size={28} />

                  <div>

                    <p className="font-bold text-lg">
                      Insurance Support
                    </p>

                    <p className="text-teal-100 text-sm">
                      Documentation assistance
                    </p>

                  </div>

                </div>

              </div>

            </motion.div>



            {/* CONTENT */}

            <motion.div
              initial={{ opacity: 0, x: 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >

              <span className="text-teal-700 font-bold text-sm uppercase tracking-[3px]">
                Insurance Assistance
              </span>


              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4 mb-6">

                Guidance Through Insurance Documentation

              </h2>


              <p className="text-gray-500 leading-8 mb-8">

                Insurance procedures may involve several
                documents and verification steps. Our team
                can help patients understand the documentation
                process and direct them to the appropriate
                billing support channel.

              </p>


              <div className="space-y-5 mb-9">

                {[
                  "Insurance policy information guidance",
                  "Claim-related documentation assistance",
                  "Support with billing and verification queries",
                  "Coordination for insurance-related questions",
                ].map((item) => (

                  <div
                    key={item}
                    className="flex items-center gap-3"
                  >

                    <div className="bg-teal-100 text-teal-700 rounded-full p-1">

                      <CheckCircle2 size={19} />

                    </div>

                    <span className="text-slate-700 font-medium">
                      {item}
                    </span>

                  </div>

                ))}

              </div>


              <a
                href="/contact-us"
                className="inline-flex items-center gap-3 bg-teal-700 hover:bg-teal-800 text-white px-8 py-4 rounded-xl font-bold shadow-lg transition-all duration-300 hover:-translate-y-1"
              >

                Contact Insurance Support

                <ArrowRight size={19} />

              </a>

            </motion.div>

          </div>

        </div>

      </section>



      {/* =====================================================
          BILLING SERVICES
      ===================================================== */}

      <section
        id="billing-services"
        className="bg-slate-100 py-20"
      >

        <div className="max-w-7xl mx-auto px-6">

          <motion.div
            className="text-center max-w-2xl mx-auto mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
          >

            <span className="text-teal-700 font-bold text-sm uppercase tracking-[3px]">
              Our Billing Services
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4 mb-4">
              Financial Support at Every Step
            </h2>

            <p className="text-gray-500 leading-7">
              Our billing support services help patients
              navigate common hospital payment and
              documentation requirements.
            </p>

          </motion.div>


          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {billingServices.map((item, index) => {

              const Icon = item.icon;

              return (

                <motion.div
                  key={item.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  className="bg-white rounded-2xl p-7 shadow-sm border border-slate-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >

                  <div className="bg-teal-50 text-teal-700 w-14 h-14 flex items-center justify-center rounded-xl mb-5">

                    <Icon size={27} />

                  </div>

                  <h3 className="font-bold text-lg text-slate-900 mb-3">
                    {item.title}
                  </h3>

                  <p className="text-gray-500 text-sm leading-6">
                    {item.text}
                  </p>

                </motion.div>

              );

            })}

          </div>

        </div>

      </section>



      {/* =====================================================
          INSURANCE PROCESS
      ===================================================== */}

      <section className="bg-white py-20">

        <div className="max-w-7xl mx-auto px-6">

          <motion.div
            className="text-center max-w-2xl mx-auto mb-14"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
          >

            <span className="text-teal-700 font-bold text-sm uppercase tracking-[3px]">
              How It Works
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4 mb-4">
              Understanding the Insurance Support Process
            </h2>

            <p className="text-gray-500 leading-7">
              A simple overview of how patients can work
              with the hospital billing team.
            </p>

          </motion.div>


          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {claimSteps.map((step, index) => (

              <motion.div
                key={step.number}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                }}
                className="relative bg-slate-50 border border-slate-100 rounded-2xl p-7 hover:shadow-lg transition-all duration-300"
              >

                <div className="text-4xl font-bold text-teal-100 mb-5">
                  {step.number}
                </div>

                <h3 className="text-lg font-bold text-slate-900 mb-3">
                  {step.title}
                </h3>

                <p className="text-gray-500 text-sm leading-7">
                  {step.text}
                </p>

              </motion.div>

            ))}

          </div>


          <p className="text-sm text-gray-400 text-center mt-8 leading-6">
            Insurance coverage, eligibility, claim approval, and
            settlement depend on the applicable policy and insurer.
          </p>

        </div>

      </section>



      {/* =====================================================
          PAYMENT SUPPORT SECTION
      ===================================================== */}

      <section className="bg-teal-50 py-20">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid lg:grid-cols-2 gap-12 items-center">


            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >

              <div className="bg-white text-teal-700 w-16 h-16 flex items-center justify-center rounded-2xl shadow-sm mb-7">

                <Landmark size={31} />

              </div>


              <span className="text-teal-700 font-bold text-sm uppercase tracking-[3px]">
                Payment Assistance
              </span>


              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4 mb-6">

                Clear Information for Better Payment Planning

              </h2>


              <p className="text-gray-600 leading-8 mb-8">

                Patients can contact our billing team for
                clarification about hospital charges,
                available payment methods, and payment-related
                questions.

              </p>


              <div className="space-y-5">

                {[
                  "Understand itemized billing information",
                  "Get assistance with payment-related questions",
                  "Clarify outstanding billing amounts",
                  "Contact the billing team for support",
                ].map((item) => (

                  <div
                    key={item}
                    className="flex items-center gap-3"
                  >

                    <div className="bg-white text-teal-700 rounded-full p-1">

                      <CheckCircle2 size={19} />

                    </div>

                    <span className="text-slate-700 font-medium">
                      {item}
                    </span>

                  </div>

                ))}

              </div>

            </motion.div>



            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >

              <div className="rounded-3xl overflow-hidden shadow-xl">

                <img
                  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=85"
                  alt="Secure payment and financial transaction"
                  className="w-full h-[350px] md:h-[450px] object-cover"
                />

              </div>


              <div className="absolute -bottom-6 -left-4 md:-left-7 bg-white rounded-2xl shadow-xl p-5 flex items-center gap-4">

                <div className="bg-blue-100 text-blue-700 p-3 rounded-xl">

                  <CreditCard size={27} />

                </div>

                <div>

                  <p className="font-bold text-slate-900">
                    Payment Support
                  </p>

                  <p className="text-sm text-gray-500">
                    Assistance with billing queries
                  </p>

                </div>

              </div>

            </motion.div>

          </div>

        </div>

      </section>



      {/* =====================================================
          FINAL CALL TO ACTION
      ===================================================== */}

      <section className="relative overflow-hidden bg-gradient-to-r from-[#073B42] to-teal-700 py-20 px-6">

        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full border border-white/10" />

        <div className="absolute -bottom-32 -left-20 w-96 h-96 rounded-full border border-white/10" />


        <motion.div
          className="relative max-w-4xl mx-auto text-center text-white"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >

          <div className="flex justify-center mb-6">

            <div className="bg-white/10 border border-white/20 p-5 rounded-2xl">

              <Headset size={38} />

            </div>

          </div>


          <span className="text-teal-200 font-bold text-sm uppercase tracking-[3px]">
            We're Here to Help
          </span>


          <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-6">

            Need Help With Insurance or Billing?

          </h2>


          <p className="text-teal-100 text-base md:text-lg leading-8 max-w-2xl mx-auto mb-9">

            Our support team can help you understand
            billing information and guide you through
            insurance-related questions.

          </p>


          <div className="flex flex-wrap justify-center gap-4">

            <a
              href="/contact-us"
              className="inline-flex items-center justify-center gap-3 bg-white text-teal-900 px-8 py-4 rounded-xl font-bold shadow-xl hover:bg-teal-50 hover:-translate-y-1 transition-all duration-300"
            >

              Contact Our Team

              <ArrowRight size={20} />

            </a>


            <a
              href="tel:+18005550200"
              className="inline-flex items-center justify-center gap-3 border border-white/40 text-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-all duration-300"
            >

              <Phone size={19} />

              Call Billing Support

            </a>

          </div>

        </motion.div>

      </section>

    </div>
  );
};


export default InsurancePage;
