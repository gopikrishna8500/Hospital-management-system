
import React from "react";
import { PhoneCall, HeartPulse } from "lucide-react";
import { motion } from "framer-motion";

const FloatingEmergency = () => {
  return (
    <motion.a
      href="tel:+919876543210"
      aria-label="Call hospital emergency team"
      title="Emergency Call"
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.93 }}
      transition={{
        duration: 0.3,
        ease: "easeOut",
      }}
      className="group fixed bottom-24 right-5 z-50 flex items-center justify-center sm:bottom-8 sm:right-8"
    >

      {/* Outer Pulse Ring */}
      <span className="absolute h-16 w-16 animate-ping rounded-full bg-red-500/30" />

      {/* Main Emergency Button */}
      <span className="relative flex h-16 w-16 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-red-500 to-red-700 text-white shadow-[0_8px_30px_rgba(220,38,38,0.4)] transition-all duration-300 group-hover:from-red-600 group-hover:to-red-800">

        <PhoneCall
          size={27}
          strokeWidth={2.2}
          className="transition-transform duration-300 group-hover:rotate-12"
        />

      </span>

      {/* Hover Tooltip */}
      <span className="pointer-events-none absolute right-full mr-4 hidden whitespace-nowrap rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white opacity-0 shadow-xl transition-all duration-300 group-hover:opacity-100 sm:block">
        <span className="flex items-center gap-2">
          <HeartPulse size={16} className="text-red-400" />
          Emergency Call
        </span>

        <span className="mt-1 block text-xs font-normal text-slate-300">
          Contact hospital assistance
        </span>
      </span>

    </motion.a>
  );
};

export default FloatingEmergency;
