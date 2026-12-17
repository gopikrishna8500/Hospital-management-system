
import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Stethoscope,
  HeartPulse,
  Brain,
  Bone,
  Pill,
  Microscope,
  Users,
  Sparkles,
} from "lucide-react";

const DepartmentsServicesSection = () => {
  const navigate = useNavigate();

  const departments = [
    {
      name: "General Medicine",
      description:
        "Comprehensive medical care, routine health assessments, and personalized treatment.",
      image:
        "https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg",
      link: "/departments/general-medicine",
      icon: Stethoscope,
      doctors: [
        "Dr. Arjun Mehta",
        "Dr. Sara Singh",
        "Dr. Rohit Malhotra",
      ],
      category: "Medical Department",
    },
    {
      name: "Cardiology",
      description:
        "Dedicated heart care, cardiovascular assessments, and cardiac treatment services.",
      image:
        "https://images.pexels.com/photos/7089020/pexels-photo-7089020.jpeg",
      link: "/departments/cardiology",
      icon: HeartPulse,
      doctors: [
        "Dr. Nisha Patel",
        "Dr. Rahul Verma",
        "Dr. Kavita Iyer",
      ],
      category: "Medical Department",
    },
    {
      name: "Neurology",
      description:
        "Specialized neurological consultations and care for brain and nervous system conditions.",
      image:
        "https://images.pexels.com/photos/7088489/pexels-photo-7088489.jpeg",
      link: "/departments/neurology",
      icon: Brain,
      doctors: [
        "Dr. Priya Sharma",
        "Dr. Anil Kumar",
        "Dr. Meera Joshi",
      ],
      category: "Medical Department",
    },
    {
      name: "Orthopedics",
      description:
        "Bone, joint, and muscle care with a focus on mobility and recovery.",
      image:
        "https://images.pexels.com/photos/3845659/pexels-photo-3845659.jpeg",
      link: "/departments/orthopedics",
      icon: Bone,
      doctors: [
        "Dr. Vikram Singh",
        "Dr. Ritu Agarwal",
        "Dr. Aman Desai",
      ],
      category: "Medical Department",
    },
    {
      name: "Pharmacy & Inventory",
      description:
        "Organized pharmacy services and streamlined medicine inventory management.",
      image:
        "https://images.pexels.com/photos/593451/pexels-photo-593451.jpeg",
      link: "/services/pharmacy",
      icon: Pill,
      doctors: [],
      category: "Hospital Service",
    },
    {
      name: "Laboratory Integration",
      description:
        "Laboratory services and diagnostic workflows supporting informed healthcare decisions.",
      image:
        "https://images.pexels.com/photos/3825581/pexels-photo-3825581.jpeg",
      link: "/services/lab-tests",
      icon: Microscope,
      doctors: [],
      category: "Hospital Service",
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 45,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="relative overflow-hidden bg-slate-50 py-20 md:py-28">

      {/* Background Decorations */}
      <div className="absolute top-0 left-0 h-72 w-72 rounded-full bg-teal-100/40 blur-3xl" />

      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-blue-100/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-100 bg-white px-5 py-2 shadow-sm">
            <Sparkles size={16} className="text-teal-600" />

            <span className="text-xs font-bold uppercase tracking-[0.18em] text-teal-700">
              Healthcare Excellence
            </span>
          </div>

          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Explore Our{" "}
            <span className="bg-gradient-to-r from-teal-600 to-cyan-500 bg-clip-text text-transparent">
              Departments
            </span>{" "}
            & Services
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            Discover our medical departments and hospital services.
            MediTrack brings healthcare operations together to support
            a more organized and connected patient experience.
          </p>

          <div className="mx-auto mt-8 h-1 w-24 rounded-full bg-gradient-to-r from-teal-500 to-cyan-400" />
        </motion.div>

        {/* Department Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {departments.map((dept, index) => {
            const Icon = dept.icon;

            return (
              <motion.div
                key={dept.name}
                variants={cardVariants}
                onClick={() => navigate(dept.link)}
                onKeyDown={(event) => {
                  if (
                    event.key === "Enter" ||
                    event.key === " "
                  ) {
                    event.preventDefault();
                    navigate(dept.link);
                  }
                }}
                role="link"
                tabIndex={0}
                aria-label={`Explore ${dept.name}`}
                className="group relative cursor-pointer overflow-hidden rounded-3xl border border-slate-200/70 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.05)] transition-all duration-500 hover:-translate-y-2 hover:border-teal-200 hover:shadow-[0_20px_45px_rgba(15,23,42,0.12)] focus:outline-none focus:ring-2 focus:ring-teal-500"
              >

                {/* Image Section */}
                <div className="relative h-64 overflow-hidden">

                  <img
                    src={dept.image}
                    alt={dept.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Image Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/10 to-transparent" />

                  {/* Category Badge */}
                  <div className="absolute left-5 top-5">
                    <span className="rounded-full border border-white/30 bg-white/90 px-4 py-2 text-xs font-semibold text-slate-800 shadow-lg backdrop-blur-md">
                      {dept.category}
                    </span>
                  </div>

                  {/* Department Icon */}
                  <div className="absolute bottom-5 left-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/30 bg-white/20 text-white shadow-lg backdrop-blur-md transition-all duration-300 group-hover:bg-teal-600">
                    <Icon size={27} strokeWidth={1.8} />
                  </div>

                  {/* Arrow */}
                  <div className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full bg-white text-teal-700 shadow-lg transition-all duration-300 group-hover:rotate-45 group-hover:bg-teal-500 group-hover:text-white">
                    <ArrowUpRight size={22} />
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6">

                  <h3 className="text-xl font-bold text-slate-900 transition-colors duration-300 group-hover:text-teal-700">
                    {dept.name}
                  </h3>

                  <p className="mt-3 min-h-[72px] text-sm leading-7 text-slate-500">
                    {dept.description}
                  </p>

                  {/* Doctor Information */}
                  {dept.doctors.length > 0 ? (
                    <div className="mt-5 border-t border-slate-100 pt-5">

                      <div className="mb-3 flex items-center gap-2">
                        <Users size={16} className="text-teal-600" />

                        <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                          Featured Doctors
                        </span>
                      </div>

                      <div className="space-y-2">
                        {dept.doctors.map((doctor) => (
                          <div
                            key={doctor}
                            className="flex items-center gap-2 text-sm text-slate-500"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />

                            {doctor}
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="mt-5 flex min-h-[105px] items-center border-t border-slate-100 pt-5">
                      <div className="rounded-xl bg-teal-50 px-4 py-3">
                        <p className="text-sm font-medium text-teal-800">
                          Explore our hospital services
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Card Footer */}
                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                    <span className="text-sm font-semibold text-slate-700 transition-colors group-hover:text-teal-700">
                      Explore Department
                    </span>

                    <span className="flex items-center gap-1 text-sm font-bold text-teal-600 transition-all duration-300 group-hover:gap-3">
                      Discover
                      <ArrowUpRight size={17} />
                    </span>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom Information Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-teal-900 to-teal-700 p-8 shadow-xl md:p-12"
        >
          <div className="flex flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">

            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-teal-100">
                <HeartPulse size={15} />
                Connected Healthcare
              </div>

              <h3 className="text-2xl font-bold leading-tight text-white md:text-3xl">
                Better Healthcare Starts With Better Coordination
              </h3>

              <p className="mt-4 text-sm leading-7 text-teal-50/80 md:text-base">
                Explore our healthcare services and discover how
                MediTrack helps bring essential hospital operations
                into one connected experience.
              </p>
            </div>

            <button
              onClick={() => navigate("/services")}
              className="inline-flex shrink-0 items-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-teal-800 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-teal-50 hover:shadow-xl"
            >
              View All Services
              <ArrowUpRight size={19} />
            </button>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default DepartmentsServicesSection;
