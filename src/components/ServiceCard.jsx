
import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";

const ServiceCard = ({
  icon: Icon,
  title,
  text,
  category,
  link,
  onClick,
}) => {
  const isClickable = Boolean(link || onClick);

  const cardContent = (
    <>
      {/* Decorative Background */}
      <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-teal-50 opacity-0 transition-all duration-500 group-hover:scale-150 group-hover:opacity-100" />

      <div className="relative z-10">

        {/* Icon and Optional Category */}
        <div className="mb-7 flex items-start justify-between">

          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-50 to-cyan-50 text-teal-700 transition-all duration-500 group-hover:scale-110 group-hover:from-teal-600 group-hover:to-cyan-600 group-hover:text-white">
            {Icon && <Icon size={31} strokeWidth={1.8} />}
          </div>

          {category && (
            <span className="rounded-full border border-teal-100 bg-teal-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-teal-700">
              {category}
            </span>
          )}

        </div>

        {/* Title */}
        <h3 className="text-xl font-bold leading-snug text-slate-900 transition-colors duration-300 group-hover:text-teal-700">
          {title}
        </h3>

        {/* Description */}
        <p className="mt-3 text-sm leading-7 text-slate-500">
          {text}
        </p>

        {/* Optional Action */}
        {isClickable && (
          <div className="mt-6 flex items-center gap-2 border-t border-slate-100 pt-5 text-sm font-bold text-teal-700">

            <span>Explore More</span>

            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />

          </div>
        )}

        {!isClickable && (
          <div className="mt-6 flex items-center gap-2 border-t border-slate-100 pt-5 text-xs font-semibold text-slate-400">
            <Sparkles size={15} className="text-teal-600" />
            MediTrack Healthcare Services
          </div>
        )}

      </div>
    </>
  );

  const cardClass =
    "group relative h-full overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-7 shadow-[0_8px_30px_rgba(15,23,42,0.05)] transition-all duration-500 hover:-translate-y-2 hover:border-teal-200 hover:shadow-[0_20px_45px_rgba(15,23,42,0.10)]";

  if (link) {
    return (
      <motion.a
        href={link}
        whileHover={{ y: -5 }}
        whileTap={{ scale: 0.98 }}
        className={`${cardClass} block cursor-pointer`}
      >
        {cardContent}
      </motion.a>
    );
  }

  if (onClick) {
    return (
      <motion.button
        type="button"
        onClick={onClick}
        whileHover={{ y: -5 }}
        whileTap={{ scale: 0.98 }}
        className={`${cardClass} w-full cursor-pointer text-left`}
      >
        {cardContent}
      </motion.button>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={cardClass}
    >
      {cardContent}
    </motion.div>
  );
};

export default ServiceCard;
