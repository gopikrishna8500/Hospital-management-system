
import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  FileText,
  AlertTriangle,
  Activity,
  Search,
  RefreshCw,
  CalendarDays,
  Droplets,
  Stethoscope,
  UserRound,
  ExternalLink,
  Clock,
  ShieldCheck,
  HeartPulse,
  XCircle,
} from "lucide-react";

const API_URL =
  "https://hospital-management-system-3-ne6q.onrender.com/api/patients";

const DoctorDashboard = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [genderFilter, setGenderFilter] = useState("All");

  const fetchPatients = async () => {
    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("Your session has expired. Please log in again.");
      }

      const res = await axios.get(API_URL, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const responseData = res.data;

      const patientList = Array.isArray(responseData)
        ? responseData
        : Array.isArray(responseData?.data)
        ? responseData.data
        : Array.isArray(responseData?.patients)
        ? responseData.patients
        : [];

      setPatients(patientList);
    } catch (err) {
      console.error("Doctor dashboard error:", err);

      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to load patient records. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  const emergencyPatients = useMemo(
    () =>
      patients.filter(
        (patient) =>
          String(patient.case_type || "").toLowerCase() === "emergency" ||
          patient.emergency === true
      ),
    [patients]
  );

  const medicalReports = useMemo(
    () =>
      patients.filter(
        (patient) => patient.report || patient.medical_report
      ),
    [patients]
  );

  const todayPatients = useMemo(() => {
    const today = new Date().toDateString();

    return patients.filter((patient) => {
      if (!patient.created_at) return false;

      return new Date(patient.created_at).toDateString() === today;
    });
  }, [patients]);

  const filteredPatients = useMemo(() => {
    return patients.filter((patient) => {
      const fullName =
        `${patient.first_name || ""} ${patient.last_name || ""}`.toLowerCase();

      const searchMatch =
        fullName.includes(search.toLowerCase()) ||
        String(patient.id || "").includes(search) ||
        String(patient.department || "").toLowerCase().includes(search.toLowerCase());

      const genderMatch =
        genderFilter === "All" ||
        String(patient.gender || "").toLowerCase() === genderFilter.toLowerCase();

      return searchMatch && genderMatch;
    });
  }, [patients, search, genderFilter]);

  const formatDate = (date) => {
    if (!date) return "Not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Not available";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getPatientName = (patient) =>
    `${patient.first_name || ""} ${patient.last_name || ""}`.trim() ||
    "Unnamed Patient";

  const getReportLink = (patient) => {
    const report = patient.report || patient.medical_report;

    return typeof report === "string" ? report : null;
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50">
            <HeartPulse className="h-9 w-9 animate-pulse text-teal-600" />
          </div>

          <h2 className="mt-5 text-lg font-bold text-slate-800">
            Loading Doctor Dashboard
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Preparing your patient records...
          </p>

          <div className="mx-auto mt-5 h-1.5 w-48 overflow-hidden rounded-full bg-slate-200">
            <div className="h-full w-1/2 animate-pulse rounded-full bg-teal-600" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mb-8 overflow-hidden rounded-3xl bg-linear-to-br from-slate-950 via-slate-900 to-teal-900 p-7 text-white shadow-xl sm:p-9"
        >
          <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full border-35 border-white/5" />
          <div className="pointer-events-none absolute -bottom-28 right-40 h-64 w-64 rounded-full bg-teal-400/10 blur-3xl" />

          <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-300/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-teal-200">
                <ShieldCheck size={15} />
                MediTrack Clinical Portal
              </div>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Doctor Dashboard
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
                Monitor patient records, review medical reports and stay
                informed about emergency cases.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-slate-300">
                <span className="flex items-center gap-2">
                  <Activity size={15} className="text-teal-300" />
                  Clinical overview
                </span>
                <span className="flex items-center gap-2">
                  <Clock size={15} className="text-teal-300" />
                  {new Date().toLocaleDateString("en-IN", {
                    weekday: "long",
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 self-start rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm md:self-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-400/20">
                <Stethoscope size={27} className="text-teal-200" />
              </div>

              <div>
                <p className="text-xs text-slate-300">Welcome to</p>
                <p className="text-lg font-bold">MediTrack</p>
                <p className="text-xs text-teal-200">Doctor Workspace</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ERROR */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-6 flex flex-col justify-between gap-4 rounded-2xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-3">
                <XCircle className="mt-0.5 shrink-0 text-red-600" />
                <div>
                  <p className="font-semibold text-red-800">
                    Unable to load dashboard
                  </p>
                  <p className="mt-1 text-sm text-red-700">{error}</p>
                </div>
              </div>

              <button
                onClick={fetchPatients}
                className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Try Again
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* STATISTICS */}
        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            icon={Users}
            title="Total Patients"
            value={patients.length}
            description="Registered patient records"
            color="teal"
            delay={0}
          />

          <StatCard
            icon={FileText}
            title="Medical Reports"
            value={medicalReports.length}
            description="Patients with reports"
            color="blue"
            delay={0.08}
          />

          <StatCard
            icon={AlertTriangle}
            title="Emergency Cases"
            value={emergencyPatients.length}
            description="Marked emergency patients"
            color="red"
            delay={0.16}
          />

          <StatCard
            icon={CalendarDays}
            title="Registered Today"
            value={todayPatients.length}
            description="New records today"
            color="purple"
            delay={0.24}
          />
        </div>

        {/* PATIENT RECORDS */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:p-6 lg:flex-row lg:items-center">
            <div>
              <div className="flex items-center gap-2">
                <div className="rounded-lg bg-teal-50 p-2">
                  <Users size={19} className="text-teal-700" />
                </div>
                <h2 className="text-xl font-bold text-slate-900">
                  Registered Patients
                </h2>
              </div>

              <p className="mt-2 text-sm text-slate-500">
                Review and search patient information.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search patients..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100 sm:w-56"
                />
              </div>

              <select
                value={genderFilter}
                onChange={(e) => setGenderFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-700 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
              >
                <option value="All">All Genders</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>

              <button
                onClick={fetchPatients}
                className="flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700"
              >
                <RefreshCw size={16} />
                Refresh
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-187.5 text-left">
              <thead className="bg-slate-50">
                <tr className="text-xs uppercase tracking-wider text-slate-500">
                  <th className="px-6 py-4 font-semibold">Patient</th>
                  <th className="px-6 py-4 font-semibold">Gender</th>
                  <th className="px-6 py-4 font-semibold">Blood Group</th>
                  <th className="px-6 py-4 font-semibold">Department</th>
                  <th className="px-6 py-4 font-semibold">Registered Date</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredPatients.map((patient, index) => (
                  <motion.tr
                    key={patient.id || index}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: Math.min(index * 0.025, 0.3) }}
                    className="transition-colors hover:bg-teal-50/40"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-700">
                          <UserRound size={19} />
                        </div>

                        <div>
                          <p className="font-semibold text-slate-800">
                            {getPatientName(patient)}
                          </p>
                          <p className="text-xs text-slate-400">
                            ID: {patient.id ?? "N/A"}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-sm text-slate-600">
                      {patient.gender || "Not specified"}
                    </td>

                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-red-50 px-2.5 py-1.5 text-xs font-bold text-red-600">
                        <Droplets size={13} />
                        {patient.blood_group || "Unknown"}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-sm text-slate-600">
                      {patient.department || "General"}
                    </td>

                    <td className="px-6 py-4 text-sm text-slate-500">
                      {formatDate(patient.created_at)}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>

            {filteredPatients.length === 0 && (
              <div className="px-6 py-14 text-center">
                <Users size={38} className="mx-auto text-slate-300" />
                <h3 className="mt-3 font-semibold text-slate-700">
                  No patients found
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Try changing your search or gender filter.
                </p>
              </div>
            )}
          </div>

          <div className="border-t border-slate-100 bg-slate-50/70 px-6 py-3 text-xs text-slate-500">
            Showing {filteredPatients.length} of {patients.length} patient records
          </div>
        </motion.section>

        {/* EMERGENCY CASES */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8 overflow-hidden rounded-2xl border border-red-100 bg-white shadow-sm"
        >
          <div className="flex items-center justify-between border-b border-red-100 bg-linear-to-r from-red-50 to-white p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-red-100 p-2.5">
                <AlertTriangle className="text-red-600" size={21} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Emergency Cases
                </h2>
                <p className="text-xs text-slate-500">
                  Patients marked as emergency
                </p>
              </div>
            </div>

            <span className="rounded-full bg-red-100 px-3 py-1 text-sm font-bold text-red-700">
              {emergencyPatients.length} Cases
            </span>
          </div>

          <div className="space-y-3 p-5 sm:p-6">
            {emergencyPatients.length > 0 ? (
              emergencyPatients.map((patient, index) => (
                <div
                  key={patient.id || index}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-red-100 bg-red-50/60 p-4 transition hover:bg-red-50 sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-red-600 shadow-sm">
                      <HeartPulse size={21} />
                    </div>

                    <div>
                      <h3 className="font-bold text-slate-800">
                        {getPatientName(patient)}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">
                        Patient ID: {patient.id ?? "N/A"}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 text-sm text-slate-600 sm:justify-end">
                    <span>
                      Department:{" "}
                      <strong>{patient.department || "General"}</strong>
                    </span>
                    <span>
                      Blood Group:{" "}
                      <strong>{patient.blood_group || "Unknown"}</strong>
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-8 text-center">
                <ShieldCheck size={38} className="mx-auto text-emerald-500" />
                <p className="mt-3 font-semibold text-slate-700">
                  No emergency cases recorded
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Emergency records will appear here when available.
                </p>
              </div>
            )}
          </div>
        </motion.section>

        {/* MEDICAL REPORTS */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="flex items-center justify-between border-b border-slate-100 p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-blue-50 p-2.5">
                <FileText size={21} className="text-blue-600" />
              </div>

              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Medical Reports
                </h2>
                <p className="text-xs text-slate-500">
                  Patient reports and available documents
                </p>
              </div>
            </div>

            <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-bold text-blue-700">
              {medicalReports.length} Reports
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 lg:grid-cols-3 sm:p-6">
            {medicalReports.length > 0 ? (
              medicalReports.map((patient, index) => {
                const reportLink = getReportLink(patient);

                return (
                  <div
                    key={patient.id || index}
                    className="rounded-xl border border-slate-200 p-4 transition-all hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
                  >
                    <div className="flex items-start justify-between">
                      <div className="rounded-lg bg-blue-50 p-2.5">
                        <FileText className="text-blue-600" size={21} />
                      </div>

                      <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                        Available
                      </span>
                    </div>

                    <h3 className="mt-4 font-bold text-slate-800">
                      {getPatientName(patient)}
                    </h3>

                    <p className="mt-1 text-xs text-slate-500">
                      Patient ID: {patient.id ?? "N/A"}
                    </p>

                    <p className="mt-2 text-sm text-slate-500">
                      {patient.department || "General Department"}
                    </p>

                    {reportLink ? (
                      <a
                        href={reportLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 flex items-center justify-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
                      >
                        View Report
                        <ExternalLink size={15} />
                      </a>
                    ) : (
                      <div className="mt-4 rounded-lg bg-slate-50 px-3 py-2.5 text-center text-xs text-slate-500">
                        Report record available, but no direct link found.
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="col-span-full py-10 text-center">
                <FileText size={38} className="mx-auto text-slate-300" />
                <h3 className="mt-3 font-semibold text-slate-700">
                  No medical reports available
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Uploaded patient reports will appear here.
                </p>
              </div>
            )}
          </div>
        </motion.section>

        {/* FOOTER */}
        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-slate-200 py-5 text-center text-xs text-slate-400 sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} MediTrack Hospital Management System</p>
          <p className="flex items-center gap-1.5">
            <ShieldCheck size={14} className="text-teal-600" />
            Healthcare Management Portal
          </p>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({
  icon: Icon,
  title,
  value,
  description,
  color,
  delay,
}) => {
  const colors = {
    teal: "bg-teal-50 text-teal-700 ring-teal-100",
    blue: "bg-blue-50 text-blue-700 ring-blue-100",
    red: "bg-red-50 text-red-700 ring-red-100",
    purple: "bg-purple-50 text-purple-700 ring-purple-100",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -5 }}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-lg"
    >
      <div className="flex items-center justify-between">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl ring-1 ${colors[color]}`}
        >
          <Icon size={23} />
        </div>

        <Activity size={19} className="text-slate-300" />
      </div>

      <p className="mt-5 text-sm font-medium text-slate-500">{title}</p>

      <div className="mt-1 flex items-end justify-between gap-2">
        <h3 className="text-3xl font-bold tracking-tight text-slate-900">
          {value}
        </h3>
      </div>

      <p className="mt-2 text-xs text-slate-400">{description}</p>
    </motion.div>
  );
};

export default DoctorDashboard;
