
import React from "react";
import { PhoneCall, Ambulance, ArrowRight, HeartPulse } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const EmergencyBanner = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-red-950 via-red-800 to-rose-700 py-12 md:py-14">

      {/* Background Decorations */}
      <div className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-red-400/10 blur-3xl" />

      <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-orange-300/10 blur-3xl" />

      <div className="absolute inset-0 opacity-[0.05]">
        <div className="h-full w-full bg-[radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:25px_25px]" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-5 text-center sm:px-6 md:flex-row md:text-left lg:px-8">

        {/* Left Content */}
        <div className="flex flex-col items-center gap-5 sm:flex-row sm:gap-6">

          {/* Animated Icon */}
          <motion.div
            animate={{
              y: [0, -5, 0],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white shadow-lg backdrop-blur-md"
          >
            <Ambulance size={42} strokeWidth={1.7} />
          </motion.div>

          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5">
              <span className="h-2 w-2 animate-pulse rounded-full bg-red-300" />

              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-red-100">
                Emergency Assistance
              </span>
            </div>

            <h2 className="text-2xl font-extrabold leading-tight text-white sm:text-3xl">
              Need Emergency Medical Assistance?
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-red-100/85 sm:text-base md:mx-0">
              For urgent medical assistance, contact the hospital
              emergency team using the verified contact number.
            </p>
          </div>

        </div>

        {/* Right Buttons */}
        <div className="flex w-full flex-col items-center gap-4 sm:w-auto sm:flex-row">

          {/* Call Button */}
          <motion.a
            href="tel:+919876543210"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-red-700 shadow-xl transition-all duration-300 hover:bg-red-50 sm:w-auto"
          >
            <PhoneCall size={19} />

            Call Emergency Team

            <ArrowRight size={17} />
          </motion.a>

          {/* Appointment Button */}
          <motion.div
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.96 }}
            className="w-full sm:w-auto"
          >
            <Link
              to="/appointments/form"
              className="inline-flex w-full items-center justify-center gap-3 rounded-xl border border-white/40 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20 sm:w-auto"
            >
              <HeartPulse size={19} />

              Book Appointment
            </Link>
          </motion.div>

        </div>

      </div>

      {/* Bottom Accent */}
      <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-red-400 via-orange-300 to-red-500" />

    </section>
  );
};

export default EmergencyBanner;
