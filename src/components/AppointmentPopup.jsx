
import React, { useEffect } from "react";
import {
  CalendarDays,
  Clock,
  ShieldCheck,
  ArrowRight,
  X,
  HeartPulse,
  Stethoscope,
  CheckCircle2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

const AppointmentPopup = ({ open, setOpen }) => {

  useEffect(() => {
    if (!open) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, setOpen]);

  return (
    <AnimatePresence>

      {open && (

        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/70 px-4 py-8 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={() => setOpen(false)}
        >

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="appointment-popup-title"
            className="relative my-auto w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            onClick={(event) => event.stopPropagation()}
          >

            {/* CLOSE BUTTON */}
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close appointment popup"
              className="absolute right-5 top-5 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:rotate-90 hover:bg-white/20"
            >
              <X size={21} />
            </button>

            {/* HEADER */}
            <div className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-teal-950 to-teal-700 px-7 pb-10 pt-10 text-white sm:px-10">

              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-teal-400/10 blur-3xl" />

              <div className="absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-cyan-400/10 blur-3xl" />

              <div className="relative">

                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-300/30 bg-white/10 px-4 py-2 text-sm font-medium text-teal-100 backdrop-blur-md">
                  <HeartPulse size={17} />
                  Your Health Matters
                </div>

                <div className="flex items-start gap-5">

                  <div className="hidden h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-teal-400/20 text-teal-200 sm:flex">
                    <CalendarDays size={34} />
                  </div>

                  <div>
                    <h2
                      id="appointment-popup-title"
                      className="text-3xl font-extrabold leading-tight sm:text-4xl"
                    >
                      Book Your
                      <span className="block text-teal-300">
                        Appointment
                      </span>
                    </h2>

                    <p className="mt-4 max-w-lg leading-7 text-slate-300">
                      Take the first step towards better health.
                      Schedule your consultation through our
                      convenient online appointment process.
                    </p>
                  </div>

                </div>

              </div>

            </div>

            {/* CONTENT */}
            <div className="px-7 py-8 sm:px-10">

              <h3 className="text-lg font-bold text-slate-900">
                A Simple Appointment Experience
              </h3>

              <p className="mt-2 leading-7 text-slate-500">
                Continue to our appointment booking page to enter
                your details and select your consultation preferences.
              </p>

              {/* FEATURES */}
              <div className="mt-7 grid gap-4 sm:grid-cols-3">

                <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5 text-center transition hover:border-teal-200 hover:bg-teal-50/50">

                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
                    <CalendarDays size={24} />
                  </div>

                  <h4 className="mt-4 font-bold text-slate-800">
                    Easy Booking
                  </h4>

                  <p className="mt-2 text-xs leading-5 text-slate-500">
                    Enter your appointment details online.
                  </p>

                </div>

                <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5 text-center transition hover:border-teal-200 hover:bg-teal-50/50">

                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                    <Stethoscope size={24} />
                  </div>

                  <h4 className="mt-4 font-bold text-slate-800">
                    Doctor Selection
                  </h4>

                  <p className="mt-2 text-xs leading-5 text-slate-500">
                    Choose from the available consultation options.
                  </p>

                </div>

                <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5 text-center transition hover:border-teal-200 hover:bg-teal-50/50">

                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                    <ShieldCheck size={24} />
                  </div>

                  <h4 className="mt-4 font-bold text-slate-800">
                    Secure Process
                  </h4>

                  <p className="mt-2 text-xs leading-5 text-slate-500">
                    Follow the available booking and payment steps.
                  </p>

                </div>

              </div>

              {/* BOOKING INFORMATION */}
              <div className="mt-7 rounded-2xl border border-teal-100 bg-teal-50/70 p-5">

                <div className="flex items-start gap-3">

                  <Clock
                    size={21}
                    className="mt-1 shrink-0 text-teal-700"
                  />

                  <div>
                    <h4 className="font-bold text-slate-900">
                      Before You Book
                    </h4>

                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      Keep your patient details and preferred
                      appointment information ready before continuing.
                    </p>
                  </div>

                </div>

              </div>

              {/* ACTION BUTTONS */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">

                <Link
                  to="/appointments/form"
                  onClick={() => setOpen(false)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-teal-700 px-6 py-4 font-bold text-white shadow-lg shadow-teal-900/20 transition duration-300 hover:-translate-y-1 hover:bg-teal-800"
                >
                  Continue Booking
                  <ArrowRight size={19} />
                </Link>

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-xl border border-slate-200 px-6 py-4 font-semibold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50"
                >
                  Maybe Later
                </button>

              </div>

              <div className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-slate-400">
                <CheckCircle2 size={15} className="text-teal-600" />
                Your appointment details will be entered on the booking page.
              </div>

            </div>

          </motion.div>

        </motion.div>

      )}

    </AnimatePresence>
  );
};

export default AppointmentPopup;
