
import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Users,
  Stethoscope,
  BedDouble,
  CalendarCheck,
  TrendingUp,
  Sparkles,
} from "lucide-react";

/* =================================
   ANIMATED COUNTER COMPONENT
================================= */

const Counter = ({ target, suffix = "+" }) => {
  const [count, setCount] = useState(0);
  const counterRef = useRef(null);

  const isInView = useInView(counterRef, {
    once: true,
    amount: 0.5,
  });

  useEffect(() => {
    if (!isInView) return;

    const end = Number(target);

    if (!Number.isFinite(end) || end <= 0) {
      setCount(0);
      return;
    }

    const duration = 2000;
    const startTime = performance.now();

    let animationFrame;

    const animateCounter = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Smooth ease-out animation
      const easedProgress = 1 - Math.pow(1 - progress, 4);

      setCount(Math.floor(easedProgress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animateCounter);
      } else {
        setCount(end);
      }
    };

    animationFrame = requestAnimationFrame(animateCounter);

    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, [isInView, target]);

  return (
    <span ref={counterRef} className="tabular-nums">
      {count.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
};

/* =================================
   MAIN STATS SECTION
================================= */

const StatsSection = () => {
  const stats = [
    {
      value: 25000,
      label: "Patients Managed",
      description: "Patient information and records",
      icon: Users,
    },
    {
      value: 120,
      label: "Medical Staff",
      description: "Doctors and healthcare teams",
      icon: Stethoscope,
    },
    {
      value: 350,
      label: "Beds & Wards",
      description: "Hospital accommodation records",
      icon: BedDouble,
    },
    {
      value: 10000,
      label: "Appointments Monthly",
      description: "Patient appointment records",
      icon: CalendarCheck,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-white py-20 md:py-28">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-teal-50 blur-3xl" />

      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-cyan-50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-100 bg-teal-50 px-5 py-2">
            <TrendingUp size={16} className="text-teal-700" />

            <span className="text-xs font-bold uppercase tracking-[0.18em] text-teal-700">
              MediTrack at a Glance
            </span>
          </div>

          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
            Healthcare Management

            <span className="mt-2 block bg-gradient-to-r from-teal-600 to-cyan-500 bg-clip-text text-transparent">
              Made More Organized
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-500 sm:text-lg">
            Bring important hospital activities together with
            a centralized platform designed to support patient
            management and healthcare administration.
          </p>

          <div className="mx-auto mt-7 h-1 w-24 rounded-full bg-gradient-to-r from-teal-500 to-cyan-400" />

        </motion.div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                whileHover={{ y: -7 }}
                className="group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-8 text-center shadow-[0_8px_30px_rgba(15,23,42,0.04)] transition-all duration-500 hover:border-teal-200 hover:shadow-[0_20px_45px_rgba(15,23,42,0.09)]"
              >

                {/* Background Decoration */}
                <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-teal-50 opacity-0 transition-all duration-500 group-hover:scale-150 group-hover:opacity-100" />

                <div className="relative z-10">

                  {/* Icon */}
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-50 to-cyan-50 text-teal-700 transition-all duration-500 group-hover:scale-110 group-hover:from-teal-600 group-hover:to-cyan-600 group-hover:text-white">
                    <Icon size={30} strokeWidth={1.8} />
                  </div>

                  {/* Number */}
                  <h3 className="mt-7 text-4xl font-extrabold tracking-tight text-slate-900 transition-colors duration-300 group-hover:text-teal-700 sm:text-5xl">
                    <Counter target={stat.value} />
                  </h3>

                  {/* Label */}
                  <h4 className="mt-3 text-base font-bold text-slate-800">
                    {stat.label}
                  </h4>

                  {/* Description */}
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {stat.description}
                  </p>

                  {/* Bottom Accent */}
                  <div className="mx-auto mt-6 h-1 w-12 rounded-full bg-gradient-to-r from-teal-500 to-cyan-400 transition-all duration-500 group-hover:w-24" />

                </div>

              </motion.div>
            );
          })}

        </div>

        {/* Bottom Information Banner */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-12 flex flex-col items-center justify-center gap-4 rounded-2xl border border-teal-100 bg-gradient-to-r from-teal-50 via-white to-cyan-50 p-6 text-center sm:flex-row sm:text-left"
        >

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-white shadow-lg shadow-teal-600/20">
            <Sparkles size={23} />
          </div>

          <div>
            <h4 className="text-base font-bold text-slate-900">
              One Platform. Essential Hospital Workflows.
            </h4>

            <p className="mt-1 text-sm leading-6 text-slate-500">
              Organize patient records, appointments, staff
              information, and hospital administration with MediTrack.
            </p>
          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default StatsSection;
