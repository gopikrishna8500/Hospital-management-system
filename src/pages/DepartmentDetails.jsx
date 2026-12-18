
import React, { useEffect, useMemo, useState } from "react";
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
  RefreshCw,
  AlertCircle,
  GraduationCap,
} from "lucide-react";

import API from "../api";
import profileImage from "../assets/profile.png";

const normalizeDepartment = (value = "") =>
  String(value)
    .trim()
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/-/g, " ")
    .replace(/\s+/g, " ");

const formatDepartment = (value = "") =>
  String(value)
    .trim()
    .replace(/\s+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

const getDoctorName = (doctor) =>
  doctor?.doctor_name || doctor?.name || "Name not available";

const resolvePhotoUrl = (doctor) => {
  const photo =
    doctor?.photo ||
    doctor?.photo_url ||
    doctor?.image_url ||
    doctor?.profile_photo ||
    "";

  if (!photo || typeof photo !== "string") {
    return profileImage;
  }

  const value = photo.trim();

  if (!value) return profileImage;

  if (/^(https?:\/\/|data:|blob:)/i.test(value)) {
    return value;
  }

  try {
    const baseURL = API.defaults?.baseURL;

    if (baseURL) {
      const backendOrigin = new URL(
        baseURL,
        window.location.origin
      ).origin;

      return new URL(
        value.startsWith("/") ? value : `/${value}`,
        backendOrigin
      ).href;
    }
  } catch (error) {
    console.error("Unable to resolve doctor photo:", error);
  }

  return value.startsWith("/") ? value : `/${value}`;
};

const DepartmentDetails = () => {
  const navigate = useNavigate();
  const { departmentName } = useParams();

  const [search, setSearch] = useState("");
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const formattedDepartment = decodeURIComponent(
    departmentName || ""
  ).replace(/-/g, " ");

  const fetchDoctors = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/doctors");
      const responseData = response.data;

      const doctorList = Array.isArray(responseData)
        ? responseData
        : Array.isArray(responseData?.doctors)
          ? responseData.doctors
          : Array.isArray(responseData?.data)
            ? responseData.data
            : [];

      setDoctors(doctorList);
    } catch (err) {
      console.error("Unable to fetch doctors:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load doctors. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const departmentDoctors = useMemo(() => {
    const selectedDepartment = normalizeDepartment(
      formattedDepartment
    );

    return doctors.filter((doctor) => {
      const assignedDepartment =
        doctor.department_name ||
        (typeof doctor.department === "string"
          ? doctor.department
          : doctor.department?.department_name) ||
        "";

      return (
        normalizeDepartment(assignedDepartment) ===
        selectedDepartment
      );
    });
  }, [doctors, formattedDepartment]);

  const filteredDoctors = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return departmentDoctors;

    return departmentDoctors.filter((doctor) => {
      const name = getDoctorName(doctor).toLowerCase();

      const specialization = String(
        doctor.specialization || ""
      ).toLowerCase();

      return (
        name.includes(query) ||
        specialization.includes(query)
      );
    });
  }, [departmentDoctors, search]);

  const availableDoctors = departmentDoctors.filter(
    (doctor) =>
      String(doctor.availability || "")
        .trim()
        .toLowerCase() === "available"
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

  const handleBooking = (doctor) => {
    navigate("/appointment", {
      state: {
        doctor: {
          id: doctor.id,
          doctor_name: getDoctorName(doctor),
          specialization: doctor.specialization,
          department_name: doctor.department_name,
        },
      },
    });
  };

  return (
    <div className="min-h-screen bg-[#f5f8fc]">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-linear-to-br from-[#102d46] via-[#123f58] to-[#087f83] text-white">
        <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-teal-400/10 blur-3xl" />
        <div className="absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="mb-8 inline-flex items-center gap-2 text-sm text-teal-100 transition hover:text-white"
          >
            <ArrowLeft size={17} />
            Back
          </button>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-teal-100">
              <Activity size={16} />
              MEDICAL SPECIALITY
            </div>

            <h1 className="text-3xl font-extrabold capitalize tracking-tight sm:text-5xl">
              {formatDepartment(formattedDepartment)} Department
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
              Meet our experienced medical professionals and explore
              specialist care available in the{" "}
              {formatDepartment(formattedDepartment)} department.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/10 px-4 py-3">
                <Users size={21} className="text-teal-300" />
                <div>
                  <p className="text-xl font-bold">
                    {loading ? "..." : departmentDoctors.length}
                  </p>
                  <p className="text-xs text-slate-300">
                    Total Doctors
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/10 px-4 py-3">
                <ShieldCheck size={21} className="text-emerald-300" />
                <div>
                  <p className="text-xl font-bold">
                    {loading ? "..." : availableDoctors}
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

      {/* DOCTORS SECTION */}
      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-teal-700">
              <Stethoscope size={17} />
              OUR MEDICAL TEAM
            </div>

            <h2 className="text-2xl font-extrabold text-slate-800 sm:text-3xl">
              Meet Our Specialists
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Choose a doctor and schedule your consultation.
            </p>
          </div>

          {!loading && !error && departmentDoctors.length > 0 && (
            <div className="relative w-full md:w-80">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search doctor by name..."
                className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-10 text-sm text-slate-700 shadow-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  aria-label="Clear search"
                >
                  <X size={17} />
                </button>
              )}
            </div>
          )}
        </div>

        {/* LOADING */}
        {loading && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="animate-pulse overflow-hidden rounded-2xl border border-slate-100 bg-white"
              >
                <div className="h-24 bg-slate-200" />
                <div className="space-y-4 p-6">
                  <div className="h-20 w-20 rounded-2xl bg-slate-200" />
                  <div className="h-5 w-2/3 rounded bg-slate-200" />
                  <div className="h-4 w-1/2 rounded bg-slate-100" />
                  <div className="h-20 rounded-xl bg-slate-100" />
                  <div className="h-11 rounded-xl bg-slate-200" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-100 bg-white p-10 text-center shadow-sm">
            <AlertCircle size={42} className="mx-auto text-red-500" />

            <h3 className="mt-4 text-xl font-bold text-slate-800">
              Unable to Load Doctors
            </h3>

            <p className="mt-2 text-sm text-slate-500">{error}</p>

            <button
              type="button"
              onClick={fetchDoctors}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-800"
            >
              <RefreshCw size={16} />
              Try Again
            </button>
          </div>
        )}

        {/* DOCTOR CARDS */}
        {!loading && !error && filteredDoctors.length > 0 && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredDoctors.map((doctor) => {
              const isAvailable =
                String(doctor.availability || "")
                  .trim()
                  .toLowerCase() === "available";

              const doctorPhoto = resolvePhotoUrl(doctor);

              const doctorDepartment =
                doctor.department_name ||
                (typeof doctor.department === "string"
                  ? doctor.department
                  : doctor.department?.department_name) ||
                formattedDepartment;

              return (
                <motion.div
                  key={doctor.id}
                  variants={cardVariants}
                  whileHover={{ y: -6 }}
                  className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/60"
                >
                  <div className="relative h-24 bg-linear-to-r from-[#123b53] to-[#087f83]">
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute -right-5 -top-16 h-36 w-36 rounded-full border border-white" />
                      <div className="absolute -bottom-12 right-24 h-24 w-24 rounded-full border border-white" />
                    </div>

                    <div className="absolute right-4 top-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${
                          isAvailable
                            ? "border-emerald-200/30 bg-emerald-400/20 text-white"
                            : "border-white/20 bg-white/15 text-white"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isAvailable
                              ? "bg-emerald-300"
                              : "bg-amber-300"
                          }`}
                        />
                        {doctor.availability || "Status unavailable"}
                      </span>
                    </div>
                  </div>

                  <div className="px-6 pb-6">
                    <div className="relative -mt-12 mb-4">
                      <img
                        src={doctorPhoto}
                        alt={getDoctorName(doctor)}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = profileImage;
                        }}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-24 w-24 rounded-2xl border-4 border-white bg-slate-100 object-cover shadow-md transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <h3 className="text-lg font-bold text-slate-800 transition group-hover:text-teal-700">
                      {getDoctorName(doctor)}
                    </h3>

                    <p className="mt-1 text-sm font-medium capitalize text-teal-700">
                      {formatDepartment(doctor.specialization || "Medical Specialist")}
                    </p>

                    <div className="mt-5 space-y-3">
                      {doctor.qualification && (
                        <div className="flex items-center gap-3 text-sm text-slate-600">
                          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-50">
                            <GraduationCap size={17} className="text-purple-600" />
                          </div>
                          <div>
                            <p className="text-xs text-slate-400">
                              Qualification
                            </p>
                            <p className="font-semibold text-slate-700">
                              {doctor.qualification}
                            </p>
                          </div>
                        </div>
                      )}

                      <div className="flex items-center gap-3 text-sm text-slate-600">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50">
                          <Clock size={17} className="text-blue-600" />
                        </div>
                        <div>
                          <p className="text-xs text-slate-400">
                            Experience
                          </p>
                          <p className="font-semibold text-slate-700">
                            {doctor.experience !== null &&
                            doctor.experience !== undefined &&
                            doctor.experience !== ""
                              ? `${doctor.experience} years`
                              : "Not specified"}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-sm text-slate-600">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-50">
                          <UserRound size={17} className="text-teal-600" />
                        </div>
                        <div>
                          <p className="text-xs text-slate-400">
                            Department
                          </p>
                          <p className="font-semibold text-slate-700">
                            {formatDepartment(doctorDepartment)}
                          </p>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleBooking(doctor)}
                      disabled={!isAvailable}
                      className={`group/button mt-6 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold transition ${
                        isAvailable
                          ? "bg-linear-to-r from-teal-600 to-teal-700 text-white shadow-md shadow-teal-100 hover:from-teal-700 hover:to-teal-800"
                          : "cursor-not-allowed bg-slate-200 text-slate-400"
                      }`}
                    >
                      <CalendarDays size={17} />
                      {isAvailable ? "Book Appointment" : "Unavailable"}

                      {isAvailable && (
                        <ArrowRight
                          size={17}
                          className="ml-auto transition-transform group-hover/button:translate-x-1"
                        />
                      )}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}

        {/* EMPTY STATE */}
        {!loading && !error && filteredDoctors.length === 0 && (
          <div className="rounded-2xl border border-slate-100 bg-white p-10 text-center shadow-sm sm:p-16">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-slate-50">
              <Stethoscope size={38} className="text-slate-300" />
            </div>

            <h3 className="mt-5 text-xl font-bold text-slate-800">
              {departmentDoctors.length === 0
                ? "No doctors found"
                : "No matching doctors"}
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
              {departmentDoctors.length === 0
                ? `There are currently no doctors assigned to the ${formattedDepartment} department.`
                : "We couldn't find a doctor matching your search. Try another name."}
            </p>

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="mt-5 text-sm font-semibold text-teal-700 hover:text-teal-800"
              >
                Clear Search
              </button>
            )}
          </div>
        )}

        {/* BOTTOM INFORMATION */}
        <div className="mt-10 flex flex-col items-center gap-4 rounded-2xl border border-teal-100 bg-linear-to-r from-teal-50 to-blue-50 p-5 sm:flex-row sm:p-6">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm">
            <ShieldCheck size={25} className="text-teal-600" />
          </div>

          <div className="flex-1 text-center sm:text-left">
            <h3 className="font-bold text-slate-800">
              Professional Medical Care
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Our medical team is committed to providing quality
              healthcare and patient-focused services.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/appointment")}
            className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-teal-700 transition hover:text-teal-900"
          >
            Explore Appointments
            <ArrowRight size={17} />
          </button>
        </div>
      </section>
    </div>
  );
};

export default DepartmentDetails;
