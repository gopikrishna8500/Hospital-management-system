
import React from "react";
import {
  Ambulance,
  Clock,
  ShieldCheck,
  HeartPulse,
  Phone,
  Activity,
  Stethoscope,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Siren,
  Truck,
} from "lucide-react";

import ServiceCard from "../../components/ServiceCard";
import { motion } from "framer-motion";


const AmbulancePage = () => {

  const ambulanceFeatures = [
    {
      icon: Clock,
      title: "24/7 Emergency Availability",
      text: "Emergency ambulance assistance is available around the clock for urgent patient transportation.",
    },
    {
      icon: ShieldCheck,
      title: "Advanced Life Support",
      text: "Ambulance facilities designed to support patient care during emergency transportation.",
    },
    {
      icon: Ambulance,
      title: "Rapid Response",
      text: "A dedicated response team focused on reaching patients and coordinating emergency transport.",
    },
  ];


  const emergencyHighlights = [
    "Emergency transportation support",
    "Patient monitoring during transport",
    "Trained emergency response personnel",
    "Hospital transfer coordination",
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

      <section className="relative overflow-hidden bg-linear-to-br from-[#073B42] via-[#075B61] to-[#0D8580] text-white">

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

                <Siren
                  size={17}
                  className="text-red-300"
                />

                <span className="text-sm font-medium text-teal-50">
                  Emergency Medical Transportation
                </span>

              </div>


              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-7">

                Emergency
                <span className="block text-teal-200">
                  Ambulance Services
                </span>

              </h1>


              <p className="text-teal-50/90 text-base md:text-lg leading-8 max-w-xl mb-9">

                Every moment matters during a medical emergency.
                Our ambulance service is designed to support timely
                emergency transportation and coordinated patient care.

              </p>


              <div className="flex flex-wrap gap-4">

                <a
                  href="tel:+919876543210"
                  className="inline-flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white px-7 py-4 rounded-xl font-bold shadow-lg hover:-translate-y-1 transition-all duration-300"
                >

                  <Phone size={19} />

                  Call Ambulance

                </a>


                <a
                  href="#ambulance-features"
                  className="inline-flex items-center gap-2 border border-white/40 text-white px-7 py-4 rounded-xl font-semibold hover:bg-white/10 transition-all duration-300"
                >

                  Explore Services

                  <ArrowRight size={18} />

                </a>

              </div>


              <div className="flex flex-wrap gap-6 mt-10">

                <div className="flex items-center gap-2 text-sm text-teal-100">

                  <CheckCircle2 size={19} />

                  Emergency support

                </div>


                <div className="flex items-center gap-2 text-sm text-teal-100">

                  <Clock size={19} />

                  24/7 availability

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
                  src="https://images.unsplash.com/photo-1587745416684-47953f16f02f?auto=format&fit=crop&w=1200&q=85"
                  alt="Emergency ambulance service"
                  className="w-full h-82.5 md:h-107.5 object-cover"
                />

                <div className="absolute inset-0 bg-linear-to-t from-[#063C42]/80 via-transparent to-transparent" />


                <div className="absolute bottom-0 left-0 right-0 p-7">

                  <div className="flex items-center gap-4">

                    <div className="bg-white/20 backdrop-blur-md p-3 rounded-xl">

                      <Ambulance size={28} />

                    </div>

                    <div>

                      <h3 className="text-xl font-bold">
                        Emergency Care Support
                      </h3>

                      <p className="text-teal-100 text-sm">
                        Focused on patient safety and timely transport.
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

                <div className="bg-red-100 text-red-600 p-3 rounded-xl">

                  <HeartPulse size={25} />

                </div>

                <div>

                  <p className="font-bold text-lg">
                    Patient First
                  </p>

                  <p className="text-xs text-gray-500">
                    Safety-focused transportation
                  </p>

                </div>

              </motion.div>

            </motion.div>

          </div>

        </div>

      </section>



      {/* =====================================================
          EMERGENCY SERVICE HIGHLIGHTS
      ===================================================== */}

      <section className="max-w-7xl mx-auto px-6 py-20">

        <motion.div
          className="text-center max-w-2xl mx-auto mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
        >

          <span className="text-teal-700 font-bold text-sm uppercase tracking-[3px]">
            Our Ambulance Services
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4 mb-4">
            Emergency Care When It Matters Most
          </h2>

          <p className="text-gray-500 leading-7">
            Our ambulance service focuses on emergency response,
            safe patient transportation, and coordinated medical support.
          </p>

        </motion.div>


        <div
          id="ambulance-features"
          className="grid md:grid-cols-3 gap-8"
        >

          {ambulanceFeatures.map((feature, index) => {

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
              >

                <div className="h-full bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">

                  <div className="w-16 h-16 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center mb-6">

                    <Icon size={30} />

                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-4">

                    {feature.title}

                  </h3>

                  <p className="text-gray-500 leading-7">

                    {feature.text}

                  </p>

                </div>

              </motion.div>

            );

          })}

        </div>

      </section>



      {/* =====================================================
          EMERGENCY AMBULANCE SECTION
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
                  src="https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=1200&q=85"
                  alt="Medical emergency response and patient care"
                  className="w-full h-87.5 md:h-120 object-cover"
                />

              </div>


              <div className="absolute -bottom-7 right-5 md:-right-7 bg-teal-800 text-white rounded-2xl p-6 shadow-xl">

                <div className="flex items-center gap-3">

                  <Activity size={28} />

                  <div>

                    <p className="font-bold text-lg">
                      Patient Care
                    </p>

                    <p className="text-teal-100 text-sm">
                      During transportation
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

              <span className="text-red-600 font-bold text-sm uppercase tracking-[3px]">
                Emergency Assistance
              </span>


              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4 mb-6">

                Dedicated Support for Emergency Transportation

              </h2>


              <p className="text-gray-500 leading-8 mb-8">

                In an emergency, quick coordination and safe
                transportation are essential. Our ambulance
                service is intended to help patients access
                appropriate medical care when they need it.

              </p>


              <div className="space-y-5 mb-9">

                {emergencyHighlights.map((item) => (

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
                href="tel:+919876543210"
                className="inline-flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-bold shadow-lg transition-all duration-300 hover:-translate-y-1"
              >

                <Phone size={20} />

                Call Emergency Support

              </a>

            </motion.div>

          </div>

        </div>

      </section>



      {/* =====================================================
          AMBULANCE SUPPORT FEATURES
      ===================================================== */}

      <section className="bg-slate-100 py-20">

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
              Care & Coordination
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4 mb-4">
              Supporting Every Stage of Emergency Transport
            </h2>

            <p className="text-gray-500 leading-7">
              Our emergency transportation approach emphasizes
              coordination, appropriate support, and patient safety.
            </p>

          </motion.div>


          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {[
              {
                icon: Truck,
                title: "Patient Transport",
                text: "Support for emergency patient transfers.",
              },
              {
                icon: Stethoscope,
                title: "Medical Assistance",
                text: "Appropriate medical support during transport.",
              },
              {
                icon: MapPin,
                title: "Hospital Coordination",
                text: "Coordination with receiving care facilities.",
              },
              {
                icon: HeartPulse,
                title: "Patient Safety",
                text: "A focus on comfort and patient well-being.",
              },
            ].map((item, index) => {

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
                  className="bg-white rounded-2xl p-7 shadow-sm border border-slate-100 hover:shadow-lg transition-all duration-300"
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
          EMERGENCY CALL TO ACTION
      ===================================================== */}

      <section className="relative overflow-hidden bg-linear-to-r from-red-700 to-red-600 py-20 px-6">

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

            <div className="bg-white/15 border border-white/20 p-5 rounded-2xl">

              <Ambulance size={40} />

            </div>

          </div>


          <span className="text-red-100 font-bold text-sm uppercase tracking-[3px]">
            Emergency Assistance
          </span>


          <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-6">

            Need an Ambulance?

          </h2>


          <p className="text-red-100 text-base md:text-lg leading-8 max-w-2xl mx-auto mb-9">

            If you require emergency transportation, contact
            the ambulance service using the number below.
            In a life-threatening emergency, contact your
            local emergency services immediately.

          </p>


          <a
            href="tel:+919876543210"
            className="inline-flex items-center justify-center gap-3 bg-white text-red-700 px-9 py-4 rounded-xl font-bold text-lg shadow-xl hover:bg-red-50 hover:-translate-y-1 transition-all duration-300"
          >

            <Phone size={22} />

            +91 98765 43210

          </a>


          <p className="text-red-100 text-sm mt-6">
            Please verify the hospital's official emergency contact number before publishing.
          </p>

        </motion.div>

      </section>

    </div>
  );
};


export default AmbulancePage;
