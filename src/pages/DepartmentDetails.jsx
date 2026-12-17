
import React, { useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Search,
  Stethoscope,
  CalendarDays,
  Clock,
  UserRound,
  ShieldCheck,
  ArrowRight,
  Users,
  Activity,
  X,
} from "lucide-react";

import { doctorsData } from "../data/doctorsData";
import profileImage from "../assets/profile.png";

const DepartmentDetails = () => {
  const navigate = useNavigate();
  const { departmentName } = useParams();

  const [search, setSearch] = useState("");

  const formattedDepartment = decodeURIComponent(
    departmentName || ""
  ).replace(/-/g, " ");

  // Get doctors belonging to this department
  const departmentDoctors = doctorsData.filter((doc) => {
    const specialization = String(doc.specialization || "")
      .trim()
      .toLowerCase();

    return (
      specialization === formattedDepartment.trim().toLowerCase()
    );
  });

  // Search doctors
  const filteredDoctors = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return departmentDoctors;

    return departmentDoctors.filter((doctor) =>
      String(doctor.name || "").toLowerCase().includes(query)
    );
  }, [departmentDoctors, search]);

  const availableDoctors = departmentDoctors.filter(
    (doctor) => doctor.availability === "Available"
  ).length;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45 },
    },
  };

  return (
    <div className="min-h-screen bg-[#f5f8fc]">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-linear-to-br from-[#102d46] via-[#123f58] to-[#087f83] text-white">
        <div className="absolute -top-24 -right-20 w-80 h-80 bg-teal-400/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-12 sm:py-16">

          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-sm text-teal-100 hover:text-white transition mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 px-4 py-2 rounded-full text-xs font-semibold text-teal-100 mb-5">
              <Activity className="w-4 h-4" />
              MEDICAL SPECIALITY
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight capitalize">
              {formattedDepartment} Department
            </h1>

            <p className="mt-4 text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
              Meet our experienced medical professionals and explore
              specialist care available in the{" "}
              {formattedDepartment} department.
            </p>

            <div className="flex flex-wrap gap-3 mt-8">
              <div className="flex items-center gap-3 bg-white/10 border border-white/10 rounded-xl px-4 py-3">
                <Users className="w-5 h-5 text-teal-300" />
                <div>
                  <p className="text-xl font-bold">
                    {departmentDoctors.length}
                  </p>
                  <p className="text-xs text-slate-300">
                    Total Doctors
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-white/10 border border-white/10 rounded-xl px-4 py-3">
                <ShieldCheck className="w-5 h-5 text-emerald-300" />
                <div>
                  <p className="text-xl font-bold">
                    {availableDoctors}
                  </p>
                  <p className="text-xs text-slate-300">
                    Available Doctors
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Doctors Section */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-10 sm:py-14">

        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-8">

          <div>
            <div className="flex items-center gap-2 text-teal-700 text-sm font-semibold mb-2">
              <Stethoscope className="w-4 h-4" />
              OUR MEDICAL TEAM
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800">
              Meet Our Specialists
            </h2>

            <p className="text-sm text-slate-500 mt-2">
              Choose a doctor and schedule your consultation.
            </p>
          </div>

          {/* Search */}
          {departmentDoctors.length > 0 && (
            <div className="relative w-full md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search doctor by name..."
                className="w-full pl-11 pr-10 py-3.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-700 outline-none focus:ring-2 focus:ring-teal-100 focus:border-teal-500 shadow-sm transition"
              />

              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          )}
        </div>

        {/* Doctor Cards */}
        {filteredDoctors.length > 0 ? (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredDoctors.map((doctor) => {
              const isAvailable =
                doctor.availability === "Available";

              return (
                <motion.div
                  key={doctor.id}
                  variants={cardVariants}
                  whileHover={{ y: -6 }}
                  className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/60 transition-all duration-300 overflow-hidden"
                >
                  {/* Card Top */}
                  <div className="h-24 bg-linear-to-r from-[#123b53] to-[#087f83] relative">
                    <div className="absolute inset-0 opacity-10">
                      <div className="w-36 h-36 border border-white rounded-full absolute -right-5 -top-16" />
                      <div className="w-24 h-24 border border-white rounded-full absolute right-24 -bottom-12" />
                    </div>

                    <div className="absolute top-4 right-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${
                          isAvailable
                            ? "bg-emerald-400/20 text-white border border-emerald-200/30"
                            : "bg-white/15 text-white border border-white/20"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isAvailable
                              ? "bg-emerald-300"
                              : "bg-amber-300"
                          }`}
                        />
                        {doctor.availability || "Status unavailable"}
                      </span>
                    </div>
                  </div>

                  {/* Doctor Profile */}
                  <div className="px-6 pb-6">

                    <div className="-mt-12 mb-4 relative">
                      <img
                        src={profileImage}
                        alt={doctor.name || "Doctor"}
                        className="w-24 h-24 rounded-2xl object-cover border-4 border-white shadow-md bg-slate-100"
                      />
                    </div>

                    <h3 className="text-lg font-bold text-slate-800 group-hover:text-teal-700 transition">
                      {doctor.name}
                    </h3>

                    <p className="text-sm text-teal-700 font-medium mt-1 capitalize">
                      {doctor.specialization}
                    </p>

                    <div className="mt-5 space-y-3">

                      <div className="flex items-center gap-3 text-sm text-slate-600">
                        <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center">
                          <Clock className="w-4 h-4 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-xs text-slate-400">
                            Experience
                          </p>
                          <p className="font-semibold text-slate-700">
                            {doctor.experience || "Not specified"}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-sm text-slate-600">
                        <div className="w-9 h-9 rounded-lg bg-teal-50 flex items-center justify-center">
                          <UserRound className="w-4 h-4 text-teal-600" />
                        </div>
                        <div>
                          <p className="text-xs text-slate-400">
                            Department
                          </p>
                          <p className="font-semibold text-slate-700 capitalize">
                            {formattedDepartment}
                          </p>
                        </div>
                      </div>

                    </div>

                    {/* Booking Button */}
                    <button
                      onClick={() =>
                        navigate(`/appointments/book/${doctor.id}`)
                      }
                      className="mt-6 w-full flex items-center justify-center gap-2 bg-linear-to-r from-teal-600 to-teal-700 text-white py-3 rounded-xl font-semibold text-sm shadow-md shadow-teal-100 hover:from-teal-700 hover:to-teal-800 transition group/button"
                    >
                      <CalendarDays className="w-4 h-4" />
                      Book Appointment
                      <ArrowRight className="w-4 h-4 ml-auto group-hover/button:translate-x-1 transition-transform" />
                    </button>

                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-100 p-10 sm:p-16 text-center shadow-sm">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-slate-50 flex items-center justify-center">
              <Stethoscope className="w-9 h-9 text-slate-300" />
            </div>

            <h3 className="text-xl font-bold text-slate-800 mt-5">
              {departmentDoctors.length === 0
                ? "No doctors found"
                : "No matching doctors"}
            </h3>

            <p className="text-sm text-slate-500 mt-2 max-w-md mx-auto">
              {departmentDoctors.length === 0
                ? `There are currently no doctors listed under the ${formattedDepartment} department.`
                : "We couldn't find a doctor matching your search. Try another name."}
            </p>

            {search && (
              <button
                onClick={() => setSearch("")}
                className="mt-5 text-sm font-semibold text-teal-700 hover:text-teal-800"
              >
                Clear Search
              </button>
            )}
          </div>
        )}

        {/* Bottom Information */}
        <div className="mt-10 p-5 sm:p-6 rounded-2xl bg-linear-to-r from-teal-50 to-blue-50 border border-teal-100 flex flex-col sm:flex-row items-center gap-4">
          <div className="w-12 h-12 shrink-0 rounded-xl bg-white flex items-center justify-center shadow-sm">
            <ShieldCheck className="w-6 h-6 text-teal-600" />
          </div>

          <div className="text-center sm:text-left flex-1">
            <h3 className="font-bold text-slate-800">
              Professional Medical Care
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Our medical team is committed to providing quality
              healthcare and patient-focused services.
            </p>
          </div>

          <button
            onClick={() => navigate("/appointment")}
            className="shrink-0 inline-flex items-center gap-2 text-sm font-bold text-teal-700 hover:text-teal-900 transition"
          >
            Explore Appointments
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </section>
    </div>
  );
};

export default DepartmentDetails;
