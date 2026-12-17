
import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

import {
  Users,
  CalendarCheck,
  BedDouble,
  CreditCard,
  Activity,
  RefreshCw,
  TrendingUp,
  HeartPulse,
  Stethoscope,
  ArrowUpRight,
  ShieldCheck,
  AlertCircle,
  UserPlus,
  FileText,
  ClipboardPlus,
  ClipboardList,
  LogOut,
} from "lucide-react";

const API_BASE_URL =
  "https://hospital-management-system-3-ne6q.onrender.com/api";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const AdminDashboard = () => {
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  const fetchData = async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    setError("");

    try {
      if (!token) {
        throw new Error("Authentication token not found. Please log in again.");
      }

      const [patientRes, appointmentRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/patients`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }),

        axios.get(`${API_BASE_URL}/appointments`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }),
      ]);

      const patientData = patientRes.data.data || [];
      const appointmentData =
        appointmentRes.data.data ||
        appointmentRes.data ||
        [];

      setPatients(Array.isArray(patientData) ? patientData : []);
      setAppointments(
        Array.isArray(appointmentData) ? appointmentData : []
      );
    } catch (err) {
      console.error("Dashboard error:", err);

      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to load dashboard information."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
    // Fetch dashboard data when the component loads.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const departmentChartData = useMemo(() => {
    const departmentCount = patients.reduce((acc, patient) => {
      const department = patient.department || "General";
      acc[department] = (acc[department] || 0) + 1;
      return acc;
    }, {});

    return Object.entries(departmentCount).map(([department, count]) => ({
      department,
      count,
    }));
  }, [patients]);

  const patientData = useMemo(() => {
    const monthlyData = patients.reduce((acc, patient) => {
      if (!patient.created_at) return acc;

      const date = new Date(patient.created_at);

      if (Number.isNaN(date.getTime())) return acc;

      const monthKey = `${date.getFullYear()}-${String(
        date.getMonth() + 1
      ).padStart(2, "0")}`;

      acc[monthKey] = (acc[monthKey] || 0) + 1;

      return acc;
    }, {});

    return Object.entries(monthlyData)
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-6)
      .map(([month, count]) => {
        const [year, monthNumber] = month.split("-");

        return {
          month: new Date(
            Number(year),
            Number(monthNumber) - 1
          ).toLocaleString("en-US", { month: "short" }),
          patients: count,
        };
      });
  }, [patients]);

  const stats = [
    {
      title: "Total Patients",
      value: patients.length.toLocaleString(),
      icon: Users,
      color: "bg-blue-50 text-blue-600",
      iconBg: "bg-blue-100",
      description: "Registered patients",
      accent: "from-blue-500 to-cyan-400",
    },
    {
      title: "Appointments",
      value: appointments.length.toLocaleString(),
      icon: CalendarCheck,
      color: "bg-teal-50 text-teal-600",
      iconBg: "bg-teal-100",
      description: "Total appointments",
      accent: "from-teal-500 to-emerald-400",
    },
    {
      title: "Bed Occupancy",
      value: "—",
      icon: BedDouble,
      color: "bg-purple-50 text-purple-600",
      iconBg: "bg-purple-100",
      description: "Connect bed statistics",
      accent: "from-purple-500 to-violet-400",
    },
    {
      title: "Monthly Revenue",
      value: "—",
      icon: CreditCard,
      color: "bg-orange-50 text-orange-600",
      iconBg: "bg-orange-100",
      description: "Connect payment statistics",
      accent: "from-orange-500 to-amber-400",
    },
  ];

  const patientManagementOptions = [
    {
      title: "Patient Registration",
      description: "Register new patients and enter their personal details.",
      link: "/patient-registration",
      icon: UserPlus,
      iconStyle: "bg-teal-50 text-teal-600 group-hover:bg-teal-600",
      hoverBorder: "hover:border-teal-200",
      hoverText: "group-hover:text-teal-600",
      action: "Open Registration",
    },
    {
      title: "Patient Records",
      description: "View and manage registered patient information.",
      link: "/patient-records",
      icon: FileText,
      iconStyle: "bg-blue-50 text-blue-600 group-hover:bg-blue-600",
      hoverBorder: "hover:border-blue-200",
      hoverText: "group-hover:text-blue-600",
      action: "View Records",
    },
    {
      title: "New Admission",
      description: "Admit patients and record their admission details.",
      link: "/admission",
      icon: ClipboardPlus,
      iconStyle: "bg-purple-50 text-purple-600 group-hover:bg-purple-600",
      hoverBorder: "hover:border-purple-200",
      hoverText: "group-hover:text-purple-600",
      action: "Admit Patient",
    },
    {
      title: "Admission List",
      description: "View and track all admitted patients.",
      link: "/admission-list",
      icon: ClipboardList,
      iconStyle: "bg-orange-50 text-orange-600 group-hover:bg-orange-600",
      hoverBorder: "hover:border-orange-200",
      hoverText: "group-hover:text-orange-600",
      action: "View Admissions",
    },
    {
      title: "Discharge List",
      description: "View and manage discharged patient records.",
      link: "/discharge-list",
      icon: LogOut,
      iconStyle: "bg-rose-50 text-rose-600 group-hover:bg-rose-600",
      hoverBorder: "hover:border-rose-200",
      hoverText: "group-hover:text-rose-600",
      action: "View Discharges",
    },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 p-5 md:p-8">
        <div className="mx-auto max-w-7xl space-y-6 animate-pulse">
          <div className="h-10 w-64 rounded-lg bg-slate-200" />
          <div className="h-52 rounded-3xl bg-slate-200" />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="h-36 rounded-2xl bg-slate-200" />
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="h-80 rounded-2xl bg-slate-200" />
            <div className="h-80 rounded-2xl bg-slate-200" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f8fc] p-4 sm:p-6 lg:p-8">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="mx-auto max-w-7xl space-y-7"
      >
        {/* Header */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
        >
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-teal-700">
              <Activity size={16} />
              HOSPITAL MANAGEMENT SYSTEM
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-slate-800 sm:text-3xl">
              Admin Dashboard
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Monitor your hospital activities and manage operations.
            </p>
          </div>

          <button
            onClick={() => fetchData(true)}
            disabled={refreshing}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-teal-300 hover:text-teal-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCw
              size={17}
              className={refreshing ? "animate-spin" : ""}
            />
            {refreshing ? "Refreshing..." : "Refresh Data"}
          </button>
        </motion.div>

        {/* Error message */}
        {error && (
          <motion.div
            variants={itemVariants}
            className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            <AlertCircle size={20} className="mt-0.5 shrink-0" />

            <div>
              <p className="font-bold">Dashboard data could not be loaded</p>
              <p className="mt-1">{error}</p>
            </div>
          </motion.div>
        )}

        {/* Hero Banner */}
        <motion.section
          variants={itemVariants}
          className="relative isolate min-h-57.5 overflow-hidden rounded-3xl bg-[#102b46] shadow-xl"
        >
          <img
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1800&q=85"
            alt="Modern healthcare professionals"
            loading="lazy"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-35"
          />

          <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#102b46] via-[#123b55]/95 to-teal-900/50" />

          <div className="relative flex min-h-57.5 flex-col justify-center gap-6 p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-teal-100 backdrop-blur-sm">
                <HeartPulse size={15} />
                YOUR HOSPITAL, ONE DASHBOARD
              </div>

              <h2 className="text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
                Better Healthcare.
                <br />
                Smarter Management.
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100 sm:text-base">
                Manage patient information, appointments, and hospital
                activities through one organized platform.
              </p>
            </div>

            <motion.div
              whileHover={{ scale: 1.05, rotate: 2 }}
              transition={{ duration: 0.3 }}
              className="hidden h-24 w-24 shrink-0 items-center justify-center rounded-3xl border border-white/20 bg-white/10 text-white shadow-2xl backdrop-blur-md lg:flex"
            >
              <Stethoscope size={48} strokeWidth={1.4} />
            </motion.div>
          </div>
        </motion.section>

        {/* Statistics Cards */}
        <motion.section
          variants={itemVariants}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4"
        >
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.title}
                variants={itemVariants}
                whileHover={{ y: -7, scale: 1.015 }}
                transition={{ duration: 0.25 }}
                className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-xl"
              >
                <div
                  className={`absolute left-0 top-0 h-1 w-full bg-linear-to-r ${stat.accent}`}
                />

                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      {stat.title}
                    </p>

                    <h3 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-800">
                      {stat.value}
                    </h3>

                    <p className="mt-2 text-xs text-slate-400">
                      {stat.description}
                    </p>
                  </div>

                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${stat.iconBg} ${stat.color}`}
                  >
                    <Icon size={23} />
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-1.5 text-xs font-medium text-slate-400">
                  <ArrowUpRight size={14} />
                  Live dashboard data
                </div>
              </motion.div>
            );
          })}
        </motion.section>

        {/* PATIENT MANAGEMENT QUICK ACCESS */}
        <motion.section
          variants={itemVariants}
          className="space-y-5"
        >
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-teal-700">
                <Users size={17} />
                PATIENT OPERATIONS
              </div>

              <h2 className="text-xl font-bold text-slate-800 sm:text-2xl">
                Patient Management
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Manage patient registration, records, admissions and
                discharges from one place.
              </p>
            </div>

            <div className="inline-flex w-fit items-center gap-2 rounded-full bg-teal-50 px-3 py-2 text-xs font-semibold text-teal-700">
              <ShieldCheck size={15} />
              Admin Operations
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-5">
            {patientManagementOptions.map((option, index) => {
              const Icon = option.icon;

              return (
                <motion.div
                  key={option.title}
                  variants={itemVariants}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.25 }}
                >
                  <Link
                    to={option.link}
                    className={`group flex h-full flex-col rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition duration-300 hover:shadow-xl ${option.hoverBorder}`}
                  >
                    <div
                      className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl transition duration-300 group-hover:text-white ${option.iconStyle}`}
                    >
                      <Icon size={23} />
                    </div>

                    <h3 className={`font-bold text-slate-800 transition ${option.hoverText}`}>
                      {option.title}
                    </h3>

                    <p className="mt-2 flex-1 text-xs leading-5 text-slate-500">
                      {option.description}
                    </p>

                    <div className="mt-5 flex items-center gap-1 text-xs font-semibold text-teal-600">
                      {option.action}
                      <ArrowUpRight
                        size={14}
                        className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* Charts */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Patient Growth */}
          <motion.section
            variants={itemVariants}
            className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6"
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  Patient Growth
                </h2>

                <p className="mt-1 text-xs text-slate-400">
                  Monthly patient registrations
                </p>
              </div>

              <div className="rounded-xl bg-teal-50 p-3 text-teal-600">
                <TrendingUp size={20} />
              </div>
            </div>

            {patientData.length > 0 ? (
              <ResponsiveContainer width="100%" height={280}>
                <LineChart
                  data={patientData}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <defs>
                    <linearGradient
                      id="patientGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#0d9488" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#0d9488" stopOpacity={0} />
                    </linearGradient>
                  </defs>

                  <CartesianGrid
                    strokeDasharray="4 4"
                    vertical={false}
                    stroke="#edf2f7"
                  />

                  <XAxis
                    dataKey="month"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#94a3b8", fontSize: 12 }}
                    dy={10}
                  />

                  <YAxis
                    allowDecimals={false}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#94a3b8", fontSize: 12 }}
                  />

                  <Tooltip
                    contentStyle={{
                      borderRadius: "12px",
                      border: "1px solid #e2e8f0",
                      boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
                    }}
                  />

                  <Line
                    type="monotone"
                    dataKey="patients"
                    name="Patients"
                    stroke="#0d9488"
                    strokeWidth={3}
                    dot={{
                      r: 4,
                      fill: "#0d9488",
                      strokeWidth: 2,
                      stroke: "#fff",
                    }}
                    activeDot={{ r: 7 }}
                    fill="url(#patientGradient)"
                    isAnimationActive
                    animationDuration={1400}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-70 flex-col items-center justify-center text-center">
                <TrendingUp size={35} className="mb-3 text-slate-300" />

                <p className="font-semibold text-slate-500">
                  No patient growth data
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  Patient registrations will appear here.
                </p>
              </div>
            )}
          </motion.section>

          {/* Department Distribution */}
          <motion.section
            variants={itemVariants}
            className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6"
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  Department Distribution
                </h2>

                <p className="mt-1 text-xs text-slate-400">
                  Patients grouped by department
                </p>
              </div>

              <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <Activity size={20} />
              </div>
            </div>

            {departmentChartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={280}>
                <BarChart
                  data={departmentChartData}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="4 4"
                    vertical={false}
                    stroke="#edf2f7"
                  />

                  <XAxis
                    dataKey="department"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#94a3b8", fontSize: 11 }}
                    dy={10}
                  />

                  <YAxis
                    allowDecimals={false}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#94a3b8", fontSize: 12 }}
                  />

                  <Tooltip
                    cursor={{ fill: "#f0fdfa" }}
                    contentStyle={{
                      borderRadius: "12px",
                      border: "1px solid #e2e8f0",
                      boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
                    }}
                  />

                  <Bar
                    dataKey="count"
                    name="Patients"
                    fill="#0d9488"
                    radius={[7, 7, 0, 0]}
                    maxBarSize={48}
                    isAnimationActive
                    animationDuration={1200}
                  />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-70 flex-col items-center justify-center text-center">
                <Activity size={35} className="mb-3 text-slate-300" />

                <p className="font-semibold text-slate-500">
                  No department data
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  Department statistics will appear here.
                </p>
              </div>
            )}
          </motion.section>
        </div>

        {/* Recent Patients */}
        <motion.section
          variants={itemVariants}
          className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm"
        >
          <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:p-6">
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Recent Patients
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                Latest registered patient records
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-full bg-teal-50 px-3 py-2 text-xs font-semibold text-teal-700">
              <ShieldCheck size={15} />
              Secure Patient Records
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-162.5 text-left">
              <thead className="bg-slate-50">
                <tr className="text-xs uppercase tracking-wider text-slate-500">
                  <th className="px-6 py-4 font-semibold">Patient Name</th>
                  <th className="px-6 py-4 font-semibold">Gender</th>
                  <th className="px-6 py-4 font-semibold">Blood Group</th>
                  <th className="px-6 py-4 font-semibold">Registered Date</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {patients.slice(0, 5).map((patient, index) => {
                  const fullName =
                    `${patient.first_name || ""} ${patient.last_name || ""}`.trim();

                  const initials = fullName
                    .split(" ")
                    .filter(Boolean)
                    .map((part) => part[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase();

                  return (
                    <motion.tr
                      key={patient.id}
                      initial={{ opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.08 }}
                      className="transition-colors hover:bg-teal-50/40"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-teal-500 to-blue-600 text-xs font-bold text-white">
                            {initials || "PT"}
                          </div>

                          <div>
                            <p className="text-sm font-semibold text-slate-800">
                              {fullName || "Unnamed Patient"}
                            </p>

                            <p className="text-xs text-slate-400">
                              Patient ID: {patient.id}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-600">
                        {patient.gender || "—"}
                      </td>

                      <td className="px-6 py-4">
                        <span className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-bold text-red-600">
                          {patient.blood_group || "—"}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-600">
                        {patient.created_at &&
                        !Number.isNaN(new Date(patient.created_at).getTime())
                          ? new Date(patient.created_at).toLocaleDateString(
                              "en-IN",
                              {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              }
                            )
                          : "—"}
                      </td>

                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          Registered
                        </span>
                      </td>
                    </motion.tr>
                  );
                })}

                {patients.length === 0 && (
                  <tr>
                    <td
                      colSpan="5"
                      className="px-6 py-12 text-center text-sm text-slate-400"
                    >
                      <Users size={32} className="mx-auto mb-3 text-slate-300" />
                      No patient records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {patients.length > 5 && (
            <div className="border-t border-slate-100 px-6 py-4 text-center text-xs text-slate-400">
              Showing 5 of {patients.length} registered patients.
            </div>
          )}
        </motion.section>

        {/* Footer Information */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col items-center justify-between gap-2 pb-2 text-center text-xs text-slate-400 sm:flex-row sm:text-left"
        >
          <p>MediTrack Hospital Management System</p>
          <p>Healthcare Management • Patient Care • Hospital Operations</p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AdminDashboard;
