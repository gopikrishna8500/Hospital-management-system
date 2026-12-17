
import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  MessageCircle,
  HeartPulse,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const CallToActionSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-teal-950 to-teal-900 py-24 text-white md:py-32">

      {/* Background Decorations */}
      <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl" />

      <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl" />

      <div className="absolute inset-0 opacity-[0.06]">
        <div className="h-full w-full bg-[radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:30px_30px]" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-4xl text-center"
        >

          {/* Top Badge */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-teal-300/20 bg-white/10 px-5 py-2.5 backdrop-blur-md">
            <Sparkles size={16} className="text-teal-300" />

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal-100">
              Your Healthcare Journey Starts Here
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
            Ready to Transform Your{" "}
            <span className="bg-gradient-to-r from-teal-300 via-cyan-200 to-white bg-clip-text text-transparent">
              Hospital Management?
            </span>
          </h2>

          {/* Description */}
          <p className="mx-auto mt-7 max-w-3xl text-base leading-8 text-teal-50/80 sm:text-lg md:text-xl">
            Experience a connected healthcare platform designed to
            simplify patient management, electronic medical records,
            appointments, billing, and everyday hospital workflows.
            Bring your hospital operations together with MediTrack.
          </p>

          {/* Action Buttons */}
          <div className="mt-10 flex flex-col items-center justify-center gap-5 sm:flex-row">

            <motion.button
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate("/appointments/form")}
              className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-teal-500 px-8 py-4 text-base font-bold text-white shadow-[0_10px_30px_rgba(20,184,166,0.25)] transition-all duration-300 hover:bg-teal-400 sm:w-auto"
            >
              <CalendarDays size={20} />

              Book Appointment

              <ArrowRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate("/contact-us")}
              className="group inline-flex w-full items-center justify-center gap-3 rounded-xl border border-white/30 bg-white/10 px-8 py-4 text-base font-bold text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:border-white hover:bg-white hover:text-teal-900 sm:w-auto"
            >
              <MessageCircle size={20} />

              Request a Demo

              <ArrowRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </motion.button>

          </div>

          {/* Trust Indicators */}
          <div className="mt-14 flex flex-col items-center justify-center gap-6 border-t border-white/15 pt-9 sm:flex-row sm:gap-12">

            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-400/15">
                <ShieldCheck size={21} className="text-teal-300" />
              </div>

              <div className="text-left">
                <p className="text-sm font-bold text-white">
                  Connected Platform
                </p>

                <p className="mt-1 text-xs text-teal-100/70">
                  Unified hospital workflows
                </p>
              </div>
            </div>

            <div className="hidden h-10 w-px bg-white/15 sm:block" />

            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-400/15">
                <HeartPulse size={21} className="text-teal-300" />
              </div>

              <div className="text-left">
                <p className="text-sm font-bold text-white">
                  Patient Focused
                </p>

                <p className="mt-1 text-xs text-teal-100/70">
                  Designed around better care
                </p>
              </div>
            </div>

            <div className="hidden h-10 w-px bg-white/15 sm:block" />

            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-400/15">
                <Sparkles size={21} className="text-teal-300" />
              </div>

              <div className="text-left">
                <p className="text-sm font-bold text-white">
                  Smart Management
                </p>

                <p className="mt-1 text-xs text-teal-100/70">
                  Streamlined daily operations
                </p>
              </div>
            </div>

          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default CallToActionSection;
