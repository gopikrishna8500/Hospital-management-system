
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import DoctorCard from "../pages/DoctorCard";
import { motion, AnimatePresence } from "framer-motion";
import {
  Stethoscope,
  Search,
  ShieldCheck,
  HeartPulse,
  RefreshCw,
  AlertCircle,
  X,
  ArrowRight,
  Users,
  CalendarCheck,
  Activity,
  Building2,
  GraduationCap,
} from "lucide-react";
import API from "../api";

const Doctors = () => {
  const navigate = useNavigate();

  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch doctors from backend
  const loadDoctors = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const res = await API.get("/doctors");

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
  }, []);

  useEffect(() => {
    loadDoctors();
  }, [loadDoctors]);

  // Specializations
  const specializations = useMemo(() => {
    return [
      ...new Set(
        doctors
          .map((doc) => doc.specialization)
          .filter(
            (item) =>
              typeof item === "string" && item.trim().length > 0
          )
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
  const availableDoctors = useMemo(
    () =>
      doctors.filter(
        (doc) =>
          String(doc.availability || "").toLowerCase() === "available"
      ).length,
    [doctors]
  );

  const departmentsCount = useMemo(
    () =>
      new Set(
        doctors
          .map((doc) => doc.department_name)
          .filter(Boolean)
      ).size,
    [doctors]
  );

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 22,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
  };

  const scrollToDirectory = () => {
    document.getElementById("doctor-directory")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const clearFilters = () => {
    setSearch("");
    setFilter("");
  };

  return (
    <main className="min-h-screen overflow-x-clip bg-[#f5f8fc]">

      {/* =========================================
          HERO SECTION
      ========================================= */}

      <section className="relative isolate overflow-hidden bg-linear-to-br from-[#102d46] via-[#12465b] to-[#078b89]">

        {/* Background decorations */}
        <div className="pointer-events-none absolute -right-24 -top-28 h-64 w-64 rounded-full bg-teal-300/10 blur-3xl sm:h-96 sm:w-96" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-blue-300/10 blur-3xl sm:h-96 sm:w-96" />

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">

            {/* Hero Content */}
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65 }}
              className="min-w-0"
            >

              <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-2 text-[10px] font-bold tracking-[0.12em] text-teal-100 backdrop-blur-sm sm:mb-6 sm:px-4 sm:text-xs">
                <HeartPulse className="h-4 w-4 shrink-0" />
                MEET OUR MEDICAL TEAM
              </div>

              <h1 className="text-3xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl">
                Experienced
                <span className="mt-1 block text-teal-300">
                  Medical Experts
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-200 sm:mt-6 sm:text-base sm:leading-8 lg:text-lg">
                Meet our dedicated doctors and healthcare professionals.
                Find the right specialist and take the next step towards
                better healthcare.
              </p>

              {/* Hero Buttons */}
              <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row sm:mt-8">

                <button
                  type="button"
                  onClick={scrollToDirectory}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-teal-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-teal-950/20 transition duration-300 hover:-translate-y-0.5 hover:bg-teal-400 focus:outline-none focus:ring-4 focus:ring-teal-300/30 min-[420px]:w-auto"
                >
                  Find a Doctor
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => navigate("/appointment")}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-white/20 focus:outline-none focus:ring-4 focus:ring-white/20 min-[420px]:w-auto"
                >
                  <CalendarCheck className="h-4 w-4" />
                  Book Appointment
                </button>

              </div>

              {/* Statistics */}
              <div className="mt-9 grid max-w-lg grid-cols-3 gap-2 sm:mt-11 sm:gap-4">

                <div className="min-w-0 border-l-2 border-teal-300 pl-2.5 sm:pl-4">
                  <div className="flex items-center gap-1.5 text-teal-200">
                    <Users className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    <span className="text-[10px] font-semibold sm:text-xs">
                      Doctors
                    </span>
                  </div>
                  <p className="mt-1 text-2xl font-extrabold tabular-nums text-white sm:text-3xl">
                    {doctors.length}
                  </p>
                  <p className="mt-0.5 text-[10px] text-slate-300 sm:text-xs">
                    Our medical team
                  </p>
                </div>

                <div className="min-w-0 border-l-2 border-teal-300 pl-2.5 sm:pl-4">
                  <div className="flex items-center gap-1.5 text-teal-200">
                    <Activity className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    <span className="text-[10px] font-semibold sm:text-xs">
                      Available
                    </span>
                  </div>
                  <p className="mt-1 text-2xl font-extrabold tabular-nums text-white sm:text-3xl">
                    {availableDoctors}
                  </p>
                  <p className="mt-0.5 text-[10px] text-slate-300 sm:text-xs">
                    Available doctors
                  </p>
                </div>

                <div className="min-w-0 border-l-2 border-teal-300 pl-2.5 sm:pl-4">
                  <div className="flex items-center gap-1.5 text-teal-200">
                    <Building2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    <span className="text-[10px] font-semibold sm:text-xs">
                      Departments
                    </span>
                  </div>
                  <p className="mt-1 text-2xl font-extrabold tabular-nums text-white sm:text-3xl">
                    {departmentsCount}
                  </p>
                  <p className="mt-0.5 text-[10px] text-slate-300 sm:text-xs">
                    Medical specialties
                  </p>
                </div>

              </div>

            </motion.div>

            {/* Hero Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.75 }}
              className="relative mx-auto w-full min-w-0 max-w-2xl lg:mt-0"
            >

              <div className="absolute -inset-3 rounded-3xl bg-teal-300/10 blur-xl sm:-inset-4 sm:rounded-4xl" />

              <div className="relative overflow-hidden rounded-2xl border border-white/20 shadow-2xl shadow-slate-950/20 sm:rounded-3xl">

                <img
                  src="https://plus.unsplash.com/premium_photo-1681842883882-b5c1c9f37869?auto=format&fit=crop&w=1200&q=90"
                  alt="Healthcare professionals in a modern hospital"
                  loading="eager"
                  fetchPriority="high"
                  className="h-62.5 w-full object-cover object-center sm:h-87.5 md:h-105 lg:h-107.5 xl:h-117.5"
                />

                <div className="absolute inset-0 bg-linear-to-t from-[#102d46]/95 via-[#102d46]/10 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 lg:p-7">

                  <div className="mb-3 inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-white/15 px-3 py-2 text-[10px] font-semibold text-white backdrop-blur-md sm:text-xs">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-teal-300" />
                    Dedicated Healthcare Professionals
                  </div>

                  <h3 className="text-xl font-bold text-white sm:text-2xl">
                    Your Health. Our Priority.
                  </h3>

                  <p className="mt-1.5 max-w-md text-xs leading-6 text-slate-200 sm:text-sm">
                    Compassionate care backed by medical expertise.
                  </p>

                </div>
              </div>

              {/* Floating Card */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65, duration: 0.5 }}
                className="relative mx-3 -mt-5 flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3.5 shadow-xl sm:absolute sm:-bottom-6 sm:left-5 sm:mx-0 sm:mt-0 sm:p-4 lg:-left-7"
              >

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 sm:h-12 sm:w-12">
                  <Stethoscope className="h-6 w-6 text-teal-600" />
                </div>

                <div className="min-w-0">
                  <p className="text-sm font-bold text-slate-800">
                    Medical Specialists
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Quality healthcare for everyone
                  </p>
                </div>

                <ShieldCheck className="ml-auto h-5 w-5 shrink-0 text-teal-600" />

              </motion.div>

            </motion.div>

          </div>
        </div>
      </section>

      {/* =========================================
          DOCTOR DIRECTORY
      ========================================= */}

      <section
        id="doctor-directory"
        className="scroll-mt-24 mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
      >

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-7 sm:mb-9"
        >

          <div className="mb-3 flex items-center gap-2 text-sm font-bold text-teal-700">
            <Stethoscope className="h-4 w-4" />
            OUR MEDICAL TEAM
          </div>

          <h2 className="text-2xl font-extrabold tracking-tight text-slate-800 sm:text-3xl md:text-4xl">
            Find Your Doctor
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
            Search our doctor directory by name, specialization, department
            or qualification to find the right healthcare professional.
          </p>

        </motion.div>

        {/* Search and Filter */}
        <div className="mb-7 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:mb-8 sm:p-5 lg:p-6">

          <div className="grid grid-cols-1 gap-3 md:grid-cols-[minmax(0,1fr)_minmax(220px,300px)] md:gap-4">

            {/* Search Input */}
            <div className="relative min-w-0">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

              <input
                type="search"
                placeholder="Search by doctor name, specialty or qualification..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search doctors"
                className="min-h-12 w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-11 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-200 hover:text-slate-700"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Specialization Filter */}
            <div className="relative min-w-0">
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                aria-label="Filter by specialization"
                className="min-h-12 w-full cursor-pointer appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 pr-10 text-sm text-slate-700 outline-none transition focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10"
              >
                <option value="">All Specializations</option>

                {specializations.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

              <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.22 7.47a.75.75 0 0 1 1.06 0L10 11.19l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 8.53a.75.75 0 0 1 0-1.06Z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            </div>

          </div>

          {/* Result Count */}
          <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 min-[420px]:flex-row min-[420px]:items-center min-[420px]:justify-between">

            <p className="text-xs text-slate-500 sm:text-sm">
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
                type="button"
                onClick={clearFilters}
                className="inline-flex min-h-9 items-center gap-1.5 self-start text-xs font-bold text-teal-700 transition hover:text-teal-900 min-[420px]:self-auto sm:text-sm"
              >
                <X className="h-3.5 w-3.5" />
                Clear all filters
              </button>
            )}

          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div
            className="rounded-2xl border border-slate-100 bg-white px-5 py-14 text-center shadow-sm sm:py-16"
            role="status"
            aria-live="polite"
          >

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50">
              <RefreshCw className="h-8 w-8 animate-spin text-teal-600" />
            </div>

            <h3 className="mt-5 text-lg font-bold text-slate-800">
              Loading our doctors
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Please wait while we retrieve the medical team.
            </p>

          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-4 rounded-2xl border border-red-200 bg-red-50 p-5 sm:flex-row sm:items-center sm:p-6"
            role="alert"
          >

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-100">
              <AlertCircle className="h-6 w-6 text-red-600" />
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="font-bold text-red-800">
                Unable to load doctors
              </h3>
              <p className="mt-1 wrap-break-word text-sm leading-6 text-red-600">
                {error}
              </p>
            </div>

            <button
              type="button"
              onClick={loadDoctors}
              className="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-5 py-3 text-sm font-semibold text-red-700 transition hover:bg-red-100 focus:outline-none focus:ring-4 focus:ring-red-200 sm:w-auto"
            >
              <RefreshCw className="h-4 w-4" />
              Try Again
            </button>

          </motion.div>
        )}

        {/* Doctor Cards */}
        {!loading && !error && filteredDoctors.length > 0 && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7"
          >

            <AnimatePresence mode="popLayout">
              {filteredDoctors.map((doctor) => (
                <motion.div
                  key={doctor.id}
                  variants={itemVariants}
                  layout
                  initial="hidden"
                  animate="visible"
                  exit={{
                    opacity: 0,
                    scale: 0.96,
                    transition: { duration: 0.2 },
                  }}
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
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-slate-100 bg-white px-5 py-12 text-center shadow-sm sm:px-10 sm:py-16"
          >

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-teal-50">
              <Stethoscope className="h-9 w-9 text-teal-500" />
            </div>

            <h3 className="mt-5 text-xl font-bold text-slate-800">
              {doctors.length === 0
                ? "No doctors available"
                : "No matching doctors"}
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-slate-500">
              {doctors.length === 0
                ? "Doctor information will appear here once it is added to the hospital system."
                : "We couldn't find a doctor matching your search. Try a different name or specialization."}
            </p>

            {(search || filter) && (
              <button
                type="button"
                onClick={clearFilters}
                className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-teal-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-teal-700 focus:outline-none focus:ring-4 focus:ring-teal-500/20"
              >
                <RefreshCw className="h-4 w-4" />
                Clear Filters
              </button>
            )}

          </motion.div>
        )}

      </section>

      {/* =========================================
          BOTTOM CTA
      ========================================= */}

      <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 sm:pb-14 lg:px-8">

        <div className="relative isolate overflow-hidden rounded-2xl bg-linear-to-r from-[#12334d] to-[#087f83] p-6 shadow-xl shadow-slate-900/10 sm:rounded-3xl sm:p-9 md:p-12">

          {/* Decorative circles */}
          <div className="pointer-events-none absolute -right-24 -top-28 h-64 w-64 rounded-full border border-white/10 sm:h-80 sm:w-80" />
          <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full border border-white/10 sm:h-60 sm:w-60" />
          <div className="pointer-events-none absolute -bottom-28 -left-20 h-56 w-56 rounded-full bg-teal-300/10 blur-3xl" />

          <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">

            <div className="max-w-2xl">

              <div className="mb-3 flex items-center gap-2 text-sm font-bold text-teal-200">
                <HeartPulse className="h-5 w-5" />
                TAKE THE NEXT STEP
              </div>

              <h2 className="text-2xl font-extrabold leading-tight text-white sm:text-3xl md:text-4xl">
                Your journey towards better health starts here.
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-200 sm:text-base">
                Connect with our medical team and schedule your
                consultation through our online appointment service.
              </p>

            </div>

            <button
              type="button"
              onClick={() => navigate("/appointment")}
              className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-3 rounded-xl bg-white px-6 py-4 text-sm font-bold text-teal-800 shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-teal-50 focus:outline-none focus:ring-4 focus:ring-white/30 sm:w-auto sm:px-7"
            >
              Book an Appointment
              <ArrowRight className="h-4 w-4" />
            </button>

          </div>
        </div>

      </section>

      {/* Footer Note */}
      <footer className="px-4 pb-7 pt-1 text-center text-xs text-slate-400">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <ShieldCheck className="h-4 w-4 text-teal-600" />
          MediTrack Hospital Management System
        </div>
      </footer>

    </main>
  );
};

export default Doctors;
