
import React, { useEffect, useMemo, useState } from "react";
import API from "../api";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Users,
  UserRound,
  Phone,
  Mail,
  MapPin,
  CalendarDays,
  Droplet,
  Trash2,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  UserX,
  ClipboardList,
  AlertCircle,
  ShieldCheck,
  Activity,
  HeartPulse,
  ArrowUpRight,
  X,
  Filter,
  Sparkles,
  Stethoscope,
} from "lucide-react";

const ITEMS_PER_PAGE = 6;

const PatientRecords = () => {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");

  /* =========================
     Fetch Patients From Backend
  ============================*/
  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await API.get("/patients");
      const patientData = res.data.data || res.data || [];

      setPatients(Array.isArray(patientData) ? patientData : []);
    } catch (error) {
      console.error("Fetch error:", error);

      setError(
        error.response?.data?.message ||
        "We couldn't retrieve patient records. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  /* =========================
     Search And Filter
  ============================*/
  const filtered = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    if (!searchValue) return patients;

    return patients.filter((patient) => {
      const fullName = `${patient.first_name || ""} ${
        patient.last_name || ""
      }`.toLowerCase();

      return (
        fullName.includes(searchValue) ||
        String(patient.phone || "").includes(searchValue) ||
        String(patient.email || "").toLowerCase().includes(searchValue) ||
        String(patient.blood_group || "").toLowerCase().includes(searchValue)
      );
    });
  }, [patients, search]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);

  const paginated = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const startRecord =
    filtered.length === 0 ? 0 : (currentPage - 1) * ITEMS_PER_PAGE + 1;

  const endRecord = Math.min(
    currentPage * ITEMS_PER_PAGE,
    filtered.length
  );

  /* =========================
     Delete Patient
  ============================*/
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to permanently delete this patient record?"
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(id);

      await API.delete(`/patients/${id}`);

      setPatients((previous) =>
        previous.filter((patient) => patient.id !== id)
      );

      setCurrentPage((previousPage) => {
        const remainingCount = filtered.length - 1;
        const remainingPages = Math.ceil(
          Math.max(remainingCount, 0) / ITEMS_PER_PAGE
        );

        return Math.min(previousPage, Math.max(remainingPages, 1));
      });
    } catch (error) {
      console.error("Delete error:", error);

      window.alert(
        error.response?.data?.message ||
        "Unable to delete this patient. Please try again."
      );
    } finally {
      setDeletingId(null);
    }
  };

  /* =========================
     Format Date
  ============================*/
  const formatDate = (date) => {
    if (!date) return "Not provided";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Not provided";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  /* =========================
     Pagination
  ============================*/
  const changePage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  /* =========================
     Patient Avatar Initials
  ============================*/
  const getInitials = (patient) => {
    const first = patient.first_name?.charAt(0) || "";
    const last = patient.last_name?.charAt(0) || "";

    return `${first}${last}`.toUpperCase() || "P";
  };

  const getAvatarColor = (id) => {
    const colors = [
      "from-teal-500 to-cyan-600",
      "from-blue-500 to-indigo-600",
      "from-violet-500 to-purple-600",
      "from-emerald-500 to-teal-600",
      "from-sky-500 to-blue-600",
    ];

    return colors[Math.abs(Number(id) || 0) % colors.length];
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 22 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-[#f3f7fb] p-4 sm:p-6 lg:p-8">

      {/* =========================
          PREMIUM HERO SECTION
      ============================*/}
      <motion.section
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65 }}
        className="relative mb-8 overflow-hidden rounded-[28px] bg-[#102b43] shadow-2xl shadow-slate-300/40"
      >
        <div className="absolute inset-0 bg-linear-to-br from-[#153f58] via-[#102b43] to-[#071b30]" />

        <div className="absolute -right-20 -top-36 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute -right-8 -top-24 h-72 w-72 rounded-full border border-white/10" />
        <div className="absolute -bottom-40 right-52 h-80 w-80 rounded-full bg-teal-400/10 blur-3xl" />

        <div className="relative z-10 grid items-center gap-8 p-7 sm:p-10 lg:grid-cols-[1.5fr_0.8fr] lg:p-12">

          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-300/20 bg-teal-300/10 px-4 py-2 text-xs font-semibold tracking-wider text-teal-200">
              <Sparkles size={14} />
              MEDICAL RECORDS MANAGEMENT
            </div>

            <h1 className="max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Patient Records
              <span className="block bg-linear-to-r from-teal-300 to-cyan-200 bg-clip-text text-transparent">
                Made Simple.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
              A centralized workspace to manage patient information,
              access important details and maintain an organized
              healthcare experience.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">

              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm font-medium text-white backdrop-blur-md">
                <ShieldCheck size={17} className="text-teal-300" />
                Secure Patient Records
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm font-medium text-white backdrop-blur-md">
                <Activity size={17} className="text-cyan-300" />
                Live Record Management
              </div>

            </div>
          </div>

          <div className="hidden justify-center lg:flex">
            <div className="relative flex h-64 w-64 items-center justify-center">

              <div className="absolute inset-0 rounded-full border border-teal-300/20" />
              <div className="absolute inset-5 rounded-full border border-cyan-300/20" />
              <div className="absolute inset-10 rounded-full bg-teal-300/10 blur-xl" />

              <div className="relative flex h-40 w-40 items-center justify-center rounded-[38px] border border-white/20 bg-white/10 shadow-2xl backdrop-blur-xl">
                <HeartPulse
                  size={88}
                  strokeWidth={1.3}
                  className="text-teal-200"
                />
              </div>

              <div className="absolute right-2 top-8 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-teal-200 shadow-lg backdrop-blur-lg">
                <Stethoscope size={23} />
              </div>

              <div className="absolute bottom-8 left-0 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-cyan-200 shadow-lg backdrop-blur-lg">
                <ShieldCheck size={23} />
              </div>

              <div className="absolute bottom-2 right-8 flex h-10 w-10 items-center justify-center rounded-xl bg-teal-400 text-[#102b43] shadow-lg">
                <Users size={19} />
              </div>

            </div>
          </div>

        </div>
      </motion.section>

      {/* =========================
          STATISTICS
      ============================*/}
      <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2">

        <motion.div
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.5 }}
          whileHover={{ y: -5 }}
          className="group relative overflow-hidden rounded-3xl border border-white bg-white p-6 shadow-[0_8px_35px_rgba(15,45,70,0.05)] transition-shadow hover:shadow-xl"
        >
          <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-teal-50 transition-transform duration-500 group-hover:scale-150" />

          <div className="relative flex items-center justify-between">

            <div>
              <p className="text-sm font-semibold text-slate-500">
                Total Registered Patients
              </p>

              <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[#17364e]">
                {patients.length.toLocaleString("en-IN")}
              </h2>

              <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-teal-600">
                <ArrowUpRight size={15} />
                Patient database overview
              </p>
            </div>

            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-teal-400 to-cyan-600 text-white shadow-lg shadow-teal-200">
              <Users size={29} />
            </div>

          </div>
        </motion.div>

        <motion.div
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.5, delay: 0.1 }}
          whileHover={{ y: -5 }}
          className="group relative overflow-hidden rounded-3xl border border-white bg-white p-6 shadow-[0_8px_35px_rgba(15,45,70,0.05)] transition-shadow hover:shadow-xl"
        >
          <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-blue-50 transition-transform duration-500 group-hover:scale-150" />

          <div className="relative flex items-center justify-between">

            <div>
              <p className="text-sm font-semibold text-slate-500">
                Matching Records
              </p>

              <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[#17364e]">
                {filtered.length.toLocaleString("en-IN")}
              </h2>

              <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-blue-600">
                <Filter size={14} />
                Based on current search
              </p>
            </div>

            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-200">
              <ClipboardList size={29} />
            </div>

          </div>
        </motion.div>

      </div>

      {/* =========================
          PATIENT RECORDS PANEL
      ============================*/}
      <motion.section
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.15 }}
        className="overflow-hidden rounded-[26px] border border-slate-200/80 bg-white shadow-[0_12px_45px_rgba(15,45,70,0.06)]"
      >

        {/* Panel Heading */}
        <div className="border-b border-slate-100 p-5 sm:p-7">

          <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">

            <div className="flex items-center gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#e8f7f5] text-teal-700">
                <ClipboardList size={24} />
              </div>

              <div>
                <h2 className="text-xl font-extrabold tracking-tight text-[#17364e]">
                  Patient Directory
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  View and manage your registered patients
                </p>
              </div>

            </div>

            <div className="flex flex-col gap-3 sm:flex-row">

              <div className="relative flex-1 sm:min-w-75">

                <Search
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  placeholder="Search patient, phone, email..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-[#f8fafc] py-3.5 pl-11 pr-10 text-sm font-medium text-slate-700 outline-none transition-all placeholder:font-normal placeholder:text-slate-400 focus:border-teal-400 focus:bg-white focus:ring-4 focus:ring-teal-50"
                />

                {search && (
                  <button
                    onClick={() => {
                      setSearch("");
                      setCurrentPage(1);
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 transition hover:bg-slate-200 hover:text-slate-700"
                    title="Clear search"
                  >
                    <X size={16} />
                  </button>
                )}

              </div>

              <button
                onClick={fetchPatients}
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123b53] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#123b53]/15 transition-all hover:-translate-y-0.5 hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <RefreshCw
                  size={17}
                  className={loading ? "animate-spin" : ""}
                />
                Refresh
              </button>

            </div>

          </div>

        </div>

        {/* Error State */}
        {error && (
          <div className="m-5 flex items-start gap-3 rounded-2xl border border-red-100 bg-red-50 p-5 text-sm text-red-700">
            <AlertCircle size={21} className="mt-0.5 shrink-0" />

            <div className="flex-1">
              <p className="font-bold">Something went wrong</p>
              <p className="mt-1">{error}</p>

              <button
                onClick={fetchPatients}
                className="mt-3 font-bold underline underline-offset-4"
              >
                Retry loading records
              </button>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading ? (

          <div className="space-y-4 p-6">

            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="flex animate-pulse items-center gap-4 rounded-2xl border border-slate-100 p-5"
              >
                <div className="h-12 w-12 rounded-2xl bg-slate-100" />

                <div className="flex-1 space-y-3">
                  <div className="h-3 w-1/3 rounded-full bg-slate-100" />
                  <div className="h-3 w-1/2 rounded-full bg-slate-100" />
                </div>

                <div className="hidden h-8 w-20 rounded-lg bg-slate-100 sm:block" />
              </div>
            ))}

            <p className="py-2 text-center text-sm font-medium text-slate-400">
              Preparing your patient directory...
            </p>

          </div>

        ) : (

          <>

            {/* Desktop Table */}
            <div className="hidden overflow-x-auto lg:block">

              <table className="w-full min-w-275 text-left">

                <thead>
                  <tr className="bg-[#f7fafc] text-[11px] font-extrabold uppercase tracking-[0.12em] text-slate-500">
                    <th className="px-6 py-5">Patient Information</th>
                    <th className="px-5 py-5">Gender</th>
                    <th className="px-5 py-5">Date of Birth</th>
                    <th className="px-5 py-5">Contact Details</th>
                    <th className="px-5 py-5">Address</th>
                    <th className="px-5 py-5">Blood Group</th>
                    <th className="px-5 py-5 text-center">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">

                  <AnimatePresence mode="popLayout">

                    {paginated.map((patient, index) => (

                      <motion.tr
                        key={patient.id}
                        layout
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 12 }}
                        transition={{
                          duration: 0.25,
                          delay: index * 0.035,
                        }}
                        className="group transition-colors hover:bg-[#f5fbfa]"
                      >

                        {/* Patient Information */}
                        <td className="px-6 py-5">

                          <div className="flex items-center gap-3">

                            <div
                              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br ${getAvatarColor(
                                patient.id
                              )} text-sm font-extrabold text-white shadow-md`}
                            >
                              {getInitials(patient)}
                            </div>

                            <div>
                              <p className="whitespace-nowrap text-sm font-extrabold text-[#17364e]">
                                {patient.first_name} {patient.last_name}
                              </p>

                              <p className="mt-1 text-xs font-medium text-slate-400">
                                ID: #{patient.id}
                              </p>
                            </div>

                          </div>

                        </td>

                        {/* Gender */}
                        <td className="px-5 py-5">
                          <span className="inline-flex rounded-lg border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-bold capitalize text-blue-700">
                            {patient.gender || "Not provided"}
                          </span>
                        </td>

                        {/* DOB */}
                        <td className="px-5 py-5">
                          <div className="flex items-center gap-2 whitespace-nowrap text-sm font-medium text-slate-600">
                            <CalendarDays size={15} className="text-teal-600" />
                            {formatDate(patient.date_of_birth)}
                          </div>
                        </td>

                        {/* Contact */}
                        <td className="px-5 py-5">
                          <div className="space-y-2">

                            <div className="flex items-center gap-2 whitespace-nowrap text-xs font-semibold text-slate-600">
                              <Phone size={14} className="text-teal-600" />
                              {patient.phone || "Not provided"}
                            </div>

                            <div className="flex max-w-47.5 items-center gap-2 text-xs text-slate-500">
                              <Mail size={14} className="shrink-0 text-blue-500" />
                              <span className="truncate">
                                {patient.email || "Not provided"}
                              </span>
                            </div>

                          </div>
                        </td>

                        {/* Address */}
                        <td className="px-5 py-5">
                          <div className="flex max-w-40 items-center gap-2 text-xs leading-5 text-slate-600">
                            <MapPin size={15} className="shrink-0 text-teal-600" />
                            <span className="line-clamp-2">
                              {patient.address || "Not provided"}
                            </span>
                          </div>
                        </td>

                        {/* Blood Group */}
                        <td className="px-5 py-5">
                          <span className="inline-flex items-center gap-1.5 rounded-lg border border-rose-100 bg-rose-50 px-3 py-2 text-xs font-extrabold text-rose-600">
                            <Droplet size={14} fill="currentColor" />
                            {patient.blood_group || "N/A"}
                          </span>
                        </td>

                        {/* Delete */}
                        <td className="px-5 py-5 text-center">
                          <button
                            onClick={() => handleDelete(patient.id)}
                            disabled={deletingId === patient.id}
                            title="Delete patient"
                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-100 bg-white px-3 py-2.5 text-xs font-bold text-red-500 transition-all hover:border-red-200 hover:bg-red-50 disabled:opacity-50"
                          >
                            {deletingId === patient.id ? (
                              <RefreshCw size={15} className="animate-spin" />
                            ) : (
                              <Trash2 size={15} />
                            )}

                            {deletingId === patient.id
                              ? "Deleting"
                              : "Delete"}
                          </button>
                        </td>

                      </motion.tr>

                    ))}

                  </AnimatePresence>

                </tbody>

              </table>

            </div>

            {/* Mobile And Tablet Patient Cards */}
            <div className="grid grid-cols-1 gap-4 p-4 sm:p-6 lg:hidden">

              <AnimatePresence mode="popLayout">

                {paginated.map((patient, index) => (

                  <motion.div
                    key={patient.id}
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3, delay: index * 0.04 }}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:shadow-lg"
                  >

                    <div className="flex items-center justify-between gap-3 border-b border-slate-100 bg-[#f8fbfc] p-4">

                      <div className="flex min-w-0 items-center gap-3">

                        <div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br ${getAvatarColor(
                            patient.id
                          )} text-sm font-extrabold text-white`}
                        >
                          {getInitials(patient)}
                        </div>

                        <div className="min-w-0">
                          <h3 className="truncate text-sm font-extrabold text-[#17364e]">
                            {patient.first_name} {patient.last_name}
                          </h3>

                          <p className="mt-1 text-xs text-slate-400">
                            Patient ID: #{patient.id}
                          </p>
                        </div>

                      </div>

                      <span className="shrink-0 rounded-lg bg-rose-50 px-2.5 py-1.5 text-xs font-extrabold text-rose-600">
                        {patient.blood_group || "N/A"}
                      </span>

                    </div>

                    <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2">

                      <div className="flex items-start gap-3">
                        <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                          <UserRound size={16} />
                        </div>

                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                            Gender
                          </p>
                          <p className="mt-1 text-sm font-semibold capitalize text-slate-700">
                            {patient.gender || "Not provided"}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <div className="rounded-lg bg-teal-50 p-2 text-teal-600">
                          <CalendarDays size={16} />
                        </div>

                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                            Date of Birth
                          </p>
                          <p className="mt-1 text-sm font-semibold text-slate-700">
                            {formatDate(patient.date_of_birth)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <div className="rounded-lg bg-emerald-50 p-2 text-emerald-600">
                          <Phone size={16} />
                        </div>

                        <div className="min-w-0">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                            Phone
                          </p>
                          <p className="mt-1 break-all text-sm font-semibold text-slate-700">
                            {patient.phone || "Not provided"}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600">
                          <Mail size={16} />
                        </div>

                        <div className="min-w-0">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                            Email
                          </p>
                          <p className="mt-1 break-all text-sm font-semibold text-slate-700">
                            {patient.email || "Not provided"}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 sm:col-span-2">
                        <div className="rounded-lg bg-orange-50 p-2 text-orange-600">
                          <MapPin size={16} />
                        </div>

                        <div className="min-w-0">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                            Address
                          </p>
                          <p className="mt-1 text-sm font-semibold text-slate-700">
                            {patient.address || "Not provided"}
                          </p>
                        </div>
                      </div>

                    </div>

                    <div className="flex justify-end border-t border-slate-100 bg-slate-50/70 p-3">

                      <button
                        onClick={() => handleDelete(patient.id)}
                        disabled={deletingId === patient.id}
                        className="inline-flex items-center gap-2 rounded-xl border border-red-100 bg-white px-4 py-2.5 text-xs font-bold text-red-500 transition hover:bg-red-50 disabled:opacity-50"
                      >
                        {deletingId === patient.id ? (
                          <RefreshCw size={15} className="animate-spin" />
                        ) : (
                          <Trash2 size={15} />
                        )}

                        {deletingId === patient.id
                          ? "Deleting..."
                          : "Delete Patient"}
                      </button>

                    </div>

                  </motion.div>

                ))}

              </AnimatePresence>

            </div>

            {/* Empty State */}
            {filtered.length === 0 && (

              <div className="px-5 py-16 text-center">

                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[26px] bg-slate-100 text-slate-400">
                  {search ? (
                    <Search size={32} />
                  ) : (
                    <UserX size={32} />
                  )}
                </div>

                <h3 className="mt-5 text-lg font-extrabold text-[#17364e]">
                  {search
                    ? "No matching patients found"
                    : "Your patient directory is empty"}
                </h3>

                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                  {search
                    ? "We couldn't find a patient matching your search. Try a different name, phone number, email or blood group."
                    : "Once patients are registered, their information will appear here."}
                </p>

                {search && (
                  <button
                    onClick={() => {
                      setSearch("");
                      setCurrentPage(1);
                    }}
                    className="mt-5 rounded-xl bg-teal-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-teal-100 transition hover:bg-teal-700"
                  >
                    Clear Search
                  </button>
                )}

              </div>

            )}

            {/* =========================
                PREMIUM PAGINATION
            ============================*/}
            {filtered.length > 0 && (

              <div className="flex flex-col gap-4 border-t border-slate-100 bg-[#fbfdfe] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">

                <div>
                  <p className="text-sm font-medium text-slate-500">
                    Showing{" "}
                    <span className="font-extrabold text-[#17364e]">
                      {startRecord}–{endRecord}
                    </span>{" "}
                    of{" "}
                    <span className="font-extrabold text-[#17364e]">
                      {filtered.length}
                    </span>{" "}
                    patients
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    Patient directory overview
                  </p>
                </div>

                {totalPages > 1 && (

                  <div className="flex flex-wrap items-center gap-2">

                    <button
                      onClick={() => changePage(currentPage - 1)}
                      disabled={currentPage === 1}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-teal-300 hover:bg-teal-50 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ChevronLeft size={18} />
                    </button>

                    {Array.from(
                      { length: totalPages },
                      (_, index) => index + 1
                    ).map((page) => (

                      <button
                        key={page}
                        onClick={() => changePage(page)}
                        className={`h-10 min-w-10 rounded-xl px-3 text-sm font-bold transition-all ${
                          currentPage === page
                            ? "bg-linear-to-r from-teal-600 to-cyan-600 text-white shadow-lg shadow-teal-200"
                            : "border border-slate-200 bg-white text-slate-600 hover:border-teal-300 hover:bg-teal-50"
                        }`}
                      >
                        {page}
                      </button>

                    ))}

                    <button
                      onClick={() => changePage(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-teal-300 hover:bg-teal-50 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ChevronRight size={18} />
                    </button>

                  </div>

                )}

              </div>

            )}

          </>

        )}

      </motion.section>

      {/* =========================
          SECURITY FOOTER
      ============================*/}
      <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-slate-200/70 bg-white/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">

        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
            <ShieldCheck size={19} />
          </div>

          <div>
            <p className="text-xs font-bold text-slate-700">
              MediTrack Healthcare Management
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400">
              Patient information management workspace
            </p>
          </div>
        </div>

        <p className="text-xs font-medium text-slate-400">
          Patient records are loaded from your hospital database.
        </p>

      </div>

    </div>
  );
};

export default PatientRecords;
