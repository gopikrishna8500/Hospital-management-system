
import React from "react";
import { motion } from "framer-motion";
import {
  Quote,
  Star,
  MessageSquareQuote,
  HeartHandshake,
} from "lucide-react";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Dr. Arjun Mehta",
      role: "Chief Medical Officer",
      initials: "AM",
      message:
        "MediTrack has transformed our hospital workflow. Patient tracking and EMR integration have significantly improved efficiency and data security.",
    },
    {
      name: "Ananya Sharma",
      role: "Hospital Administrator",
      initials: "AS",
      message:
        "The billing, inventory, and reporting modules are seamless. It reduced manual errors and improved our operational transparency.",
    },
    {
      name: "Rahul Verma",
      role: "Senior Nurse",
      initials: "RV",
      message:
        "The patient management system is intuitive and easy to use. It helps us focus more on care and less on paperwork.",
    },
  ];

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 45,
    },
    visible: (index) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        delay: index * 0.18,
        ease: "easeOut",
      },
    }),
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-cyan-50/50 py-20 md:py-28">

      {/* Background Decorations */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-cyan-100/40 rounded-full blur-3xl -translate-x-1/2" />

      <div className="absolute bottom-0 right-0 w-80 h-80 bg-teal-100/40 rounded-full blur-3xl translate-x-1/3" />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-teal-50 border border-teal-100 text-teal-700 px-5 py-2 rounded-full mb-6">
            <MessageSquareQuote size={17} />
            <span className="text-sm font-semibold tracking-wide">
              Testimonials
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight mb-6">
            What Healthcare Professionals{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-cyan-500">
              Say About Us
            </span>
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            Discover how MediTrack helps healthcare teams organize
            hospital operations, manage patient information, and
            simplify everyday workflows.
          </p>
        </motion.div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -10 }}
              className="group relative bg-white border border-gray-100 rounded-3xl p-8 shadow-lg shadow-slate-200/50 hover:shadow-2xl hover:shadow-teal-900/10 transition-shadow duration-300 flex flex-col"
            >

              {/* Quote Icon */}
              <div className="absolute top-7 right-7 w-12 h-12 rounded-2xl bg-teal-50 flex items-center justify-center group-hover:bg-teal-600 transition-colors duration-300">
                <Quote
                  size={23}
                  className="text-teal-600 group-hover:text-white transition-colors duration-300"
                />
              </div>

              {/* Stars */}
              <div className="flex items-center gap-1 mb-7">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={17}
                    className="fill-amber-400 text-amber-400"
                  />
                ))}
              </div>

              {/* Testimonial Message */}
              <p className="text-gray-600 text-base leading-8 mb-9 flex-grow">
                "{testimonial.message}"
              </p>

              {/* Divider */}
              <div className="border-t border-gray-100 mb-6" />

              {/* Profile */}
              <div className="flex items-center gap-4">

                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center text-white text-lg font-bold shadow-md shadow-teal-200">
                  {testimonial.initials}
                </div>

                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    {testimonial.name}
                  </h3>

                  <p className="text-sm text-teal-600 font-medium mt-1">
                    {testimonial.role}
                  </p>
                </div>

              </div>

              {/* Bottom Accent */}
              <div className="absolute bottom-0 left-8 right-8 h-1 bg-gradient-to-r from-teal-500 to-cyan-400 rounded-t-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            </motion.div>
          ))}

        </div>

        {/* Bottom Trust Message */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16"
        >
          <div className="bg-gradient-to-r from-slate-900 via-teal-900 to-cyan-900 rounded-3xl px-8 py-10 md:px-12 md:py-12 text-center relative overflow-hidden">

            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-400/10 rounded-full blur-3xl" />

            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mx-auto mb-5">
                <HeartHandshake size={28} className="text-cyan-300" />
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Better Workflows. Better Healthcare Experiences.
              </h3>

              <p className="text-teal-100 max-w-2xl mx-auto leading-relaxed">
                Bring your hospital operations together with a
                management platform designed to support healthcare
                professionals and everyday patient workflows.
              </p>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default TestimonialsSection;
