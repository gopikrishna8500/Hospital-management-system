
import React, { useEffect, useMemo, useState } from "react";
import DoctorCard from "../pages/DoctorCard";
import { motion, AnimatePresence } from "framer-motion";
import {
  Stethoscope,
  Search,
  Users,
  ShieldCheck,
  HeartPulse,
  GraduationCap,
  Clock,
  Activity,
  RefreshCw,
  AlertCircle,
  X,
  ArrowRight,
} from "lucide-react";
import API from "../api";

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch doctors from backend
  const loadDoctors = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await API.get("/doctors");

      console.log("Doctors from database:", res.data);

      // Support different common API response formats
      const records = Array.isArray(res.data)
        ? res.data
        : Array.isArray(res.data?.data)
          ? res.data.data
          : Array.isArray(res.data?.doctors)
            ? res.data.doctors
            : [];

      setDoctors(records);
    } catch (err) {
      console.error(
        "Failed to load doctors:",
        err.response?.data || err.message
      );

      setError(
        err.response?.data?.message ||
        "Unable to load doctors. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDoctors();
  }, []);

  // Specializations
  const specializations = useMemo(() => {
    return [
      ...new Set(
        doctors
          .map((doc) => doc.specialization)
          .filter(Boolean)
      ),
    ].sort((a, b) => a.localeCompare(b));
  }, [doctors]);

  // Search and filter
  const filteredDoctors = useMemo(() => {
    const query = search.trim().toLowerCase();

    return doctors.filter((doc) => {
      const doctorName = String(doc.doctor_name || "").toLowerCase();
      const specialization = String(doc.specialization || "").toLowerCase();
      const department = String(doc.department_name || "").toLowerCase();
      const qualification = String(doc.qualification || "").toLowerCase();

      const matchesSearch =
        !query ||
        doctorName.includes(query) ||
        specialization.includes(query) ||
        department.includes(query) ||
        qualification.includes(query);

      const matchesFilter =
        !filter || doc.specialization === filter;

      return matchesSearch && matchesFilter;
    });
  }, [doctors, search, filter]);

  // Dashboard statistics
  const availableDoctors = doctors.filter(
    (doc) =>
      String(doc.availability || "").toLowerCase() === "available"
  ).length;

  const departmentsCount = new Set(
    doctors
      .map((doc) => doc.department_name)
      .filter(Boolean)
  ).size;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45 },
    },
  };

  return (
    <div className="min-h-screen bg-[#f5f8fc]">

      {/* =========================================
          HERO SECTION
      ========================================= */}

      <section className="relative overflow-hidden bg-linear-to-br from-[#102d46] via-[#12465b] to-[#078b89]">

        <div className="absolute -top-32 -right-20 w-96 h-96 bg-teal-300/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 left-0 w-96 h-96 bg-blue-300/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20">

          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Hero Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-teal-100 text-xs font-bold tracking-wider mb-6">
                <HeartPulse className="w-4 h-4" />
                MEET OUR MEDICAL TEAM
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight">
                Experienced
                <span className="block text-teal-300">
                  Medical Experts
                </span>
              </h1>

              <p className="mt-6 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
                Meet our dedicated doctors and healthcare professionals.
                Find the right specialist and take the next step
                towards better healthcare.
              </p>

              <div className="flex flex-wrap gap-4 mt-8">

                <button
                  onClick={() =>
                    document.getElementById("doctor-directory")?.scrollIntoView({
                      behavior: "smooth",
                    })
                  }
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-white font-bold text-sm shadow-lg transition"
                >
                  Find a Doctor
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => window.location.href = "/appointment"}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm transition"
                >
                  Book Appointment
                </button>

              </div>

              {/* Statistics */}
              <div className="grid grid-cols-3 gap-4 mt-10 max-w-lg">

                <div className="border-l-2 border-teal-300 pl-3">
                  <p className="text-2xl sm:text-3xl font-extrabold text-white">
                    {doctors.length}
                  </p>
                  <p className="text-xs text-slate-300 mt-1">
                    Doctors
                  </p>
                </div>

                <div className="border-l-2 border-teal-300 pl-3">
                  <p className="text-2xl sm:text-3xl font-extrabold text-white">
                    {availableDoctors}
                  </p>
                  <p className="text-xs text-slate-300 mt-1">
                    Available
                  </p>
                </div>

                <div className="border-l-2 border-teal-300 pl-3">
                  <p className="text-2xl sm:text-3xl font-extrabold text-white">
                    {departmentsCount}
                  </p>
                  <p className="text-xs text-slate-300 mt-1">
                    Departments
                  </p>
                </div>

              </div>

            </motion.div>

            {/* Hero Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, x: 25 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative hidden lg:block"
            >

              <div className="absolute -inset-4 bg-teal-300/10 rounded-4xl blur-xl" />

              <div className="relative rounded-4xl overflow-hidden border border-white/20 shadow-2xl">

                <img
                  src="https://plus.unsplash.com/premium_photo-1681842883882-b5c1c9f37869?auto=format&fit=crop&w=1200&q=90"
                  alt="A diverse team of doctors and healthcare professionals standing together in a modern hospital"
                  className="w-full h-110 object-cover object-center"
                />

                <div className="absolute inset-0 bg-linear-to-t from-[#102d46]/90 via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-7">

                  <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-white/15 backdrop-blur-md text-white text-xs font-semibold mb-3">
                    <ShieldCheck className="w-4 h-4 text-teal-300" />
                    Dedicated Healthcare Professionals
                  </div>

                  <h3 className="text-2xl font-bold text-white">
                    Your Health. Our Priority.
                  </h3>

                  <p className="text-sm text-slate-200 mt-2">
                    Compassionate care backed by medical expertise.
                  </p>

                </div>
              </div>

              {/* Floating card */}
              <div className="absolute -bottom-6 -left-8 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">

                <div className="w-11 h-11 rounded-xl bg-teal-50 flex items-center justify-center">
                  <Stethoscope className="w-6 h-6 text-teal-600" />
                </div>

                <div>
                  <p className="text-sm font-bold text-slate-800">
                    Medical Specialists
                  </p>
                  <p className="text-xs text-slate-500">
                    Quality healthcare
                  </p>
                </div>

              </div>

            </motion.div>

          </div>
        </div>
      </section>

      {/* =========================================
          DOCTOR DIRECTORY
      ========================================= */}

      <section
        id="doctor-directory"
        className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16"
      >

        {/* Section Heading */}
        <div className="mb-8">

          <div className="flex items-center gap-2 text-teal-700 text-sm font-bold mb-3">
            <Stethoscope className="w-4 h-4" />
            OUR MEDICAL TEAM
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 tracking-tight">
            Find Your Doctor
          </h2>

          <p className="text-slate-500 text-sm sm:text-base mt-3 max-w-2xl">
            Search our doctor directory by name, specialization,
            department or qualification.
          </p>

        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 sm:p-5 mb-8">

          <div className="grid grid-cols-1 md:grid-cols-[1fr_300px] gap-4">

            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />

              <input
                type="text"
                placeholder="Search by doctor name, speciality or qualification..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-11 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-teal-100 focus:border-teal-500 transition"
              />

              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-teal-100 focus:border-teal-500 transition"
            >
              <option value="">All Specializations</option>

              {specializations.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 mt-4">

            <p className="text-xs text-slate-500">
              Showing{" "}
              <span className="font-bold text-slate-800">
                {filteredDoctors.length}
              </span>{" "}
              of{" "}
              <span className="font-bold text-slate-800">
                {doctors.length}
              </span>{" "}
              doctors
            </p>

            {(search || filter) && (
              <button
                onClick={() => {
                  setSearch("");
                  setFilter("");
                }}
                className="text-xs font-bold text-teal-700 hover:text-teal-900"
              >
                Clear all filters
              </button>
            )}

          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="bg-white rounded-2xl p-16 text-center border border-slate-100 shadow-sm">

            <div className="w-16 h-16 mx-auto rounded-2xl bg-teal-50 flex items-center justify-center">
              <RefreshCw className="w-8 h-8 text-teal-600 animate-spin" />
            </div>

            <h3 className="mt-5 text-lg font-bold text-slate-800">
              Loading our doctors
            </h3>

            <p className="text-sm text-slate-500 mt-2">
              Please wait while we retrieve the medical team.
            </p>

          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center gap-4">

            <AlertCircle className="w-7 h-7 text-red-500 shrink-0" />

            <div className="flex-1">
              <h3 className="font-bold text-red-800">
                Unable to load doctors
              </h3>
              <p className="text-sm text-red-600 mt-1">
                {error}
              </p>
            </div>

            <button
              onClick={loadDoctors}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white border border-red-200 text-red-700 font-semibold text-sm hover:bg-red-100 transition"
            >
              <RefreshCw className="w-4 h-4" />
              Retry
            </button>

          </div>
        )}

        {/* Doctor Cards */}
        {!loading && !error && filteredDoctors.length > 0 && (

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
          >

            <AnimatePresence>
              {filteredDoctors.map((doctor) => (

                <motion.div
                  key={doctor.id}
                  variants={itemVariants}
                  layout
                  className="min-w-0"
                >

                  <DoctorCard

                    doctor={{
                      id: doctor.id,
                      name: doctor.doctor_name,
                      specialization: doctor.specialization,
                      department: doctor.department_name,
                      availability: doctor.availability,
                      experience: doctor.experience,
                      qualification: doctor.qualification,
                      phone: doctor.phone,
                      email: doctor.email,
                      consultationFee: doctor.consultation_fee,
                      workingDays: doctor.working_days,
                      workingHours: doctor.working_hours,

                      // Support different backend image field names
                      photo:
                        doctor.photo ||
                        doctor.photo_url ||
                        doctor.image_url ||
                        doctor.profile_photo ||
                        "",
                    }}

                  />

                </motion.div>

              ))}
            </AnimatePresence>

          </motion.div>

        )}

        {/* Empty State */}
        {!loading && !error && filteredDoctors.length === 0 && (

          <div className="bg-white rounded-2xl border border-slate-100 p-12 sm:p-16 text-center shadow-sm">

            <div className="w-20 h-20 mx-auto rounded-3xl bg-teal-50 flex items-center justify-center">
              <Stethoscope className="w-9 h-9 text-teal-500" />
            </div>

            <h3 className="text-xl font-bold text-slate-800 mt-5">
              {doctors.length === 0
                ? "No doctors available"
                : "No matching doctors"}
            </h3>

            <p className="text-sm text-slate-500 mt-2 max-w-md mx-auto">
              {doctors.length === 0
                ? "Doctor information will appear here once it is added to the hospital system."
                : "We couldn't find a doctor matching your search. Try a different name or specialization."}
            </p>

            {(search || filter) && (
              <button
                onClick={() => {
                  setSearch("");
                  setFilter("");
                }}
                className="mt-5 px-5 py-3 rounded-xl bg-teal-600 text-white text-sm font-bold hover:bg-teal-700 transition"
              >
                Clear Filters
              </button>
            )}

          </div>
        )}

      </section>

      {/* =========================================
          BOTTOM CTA
      ========================================= */}

      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-14">

        <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-[#12334d] to-[#087f83] p-8 sm:p-12">

          <div className="absolute -right-20 -top-28 w-80 h-80 rounded-full border border-white/10" />
          <div className="absolute -right-10 -top-16 w-60 h-60 rounded-full border border-white/10" />

          <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-7">

            <div className="max-w-2xl">

              <div className="flex items-center gap-2 text-teal-200 text-sm font-bold mb-3">
                <HeartPulse className="w-5 h-5" />
                TAKE THE NEXT STEP
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Your journey towards better health starts here.
              </h2>

              <p className="text-sm sm:text-base text-slate-200 mt-3 leading-relaxed">
                Connect with our medical team and schedule your
                consultation through our online appointment service.
              </p>

            </div>

            <button
              onClick={() => window.location.href = "/appointment"}
              className="shrink-0 inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-white text-teal-800 font-bold text-sm hover:bg-teal-50 transition shadow-xl"
            >
              Book an Appointment
              <ArrowRight className="w-4 h-4" />
            </button>

          </div>
        </div>

      </section>

      {/* Footer Note */}
      <div className="text-center pb-7 text-xs text-slate-400">
        <div className="flex items-center justify-center gap-2">
          <ShieldCheck className="w-4 h-4 text-teal-600" />
          MediTrack Hospital Management System
        </div>
      </div>

    </div>
  );
};

export default Doctors;
