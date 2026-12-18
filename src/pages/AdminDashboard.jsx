
import React, { useCallback, useEffect, useMemo, useState } from "react";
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
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const cardHover = {
  y: -5,
  transition: { duration: 0.25 },
};

const formatDate = (dateValue) => {
  if (!dateValue) return "—";

  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const AdminDashboard = () => {
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const fetchData = useCallback(async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    setError("");

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("Authentication token not found. Please log in again.");
      }

      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      const [patientRes, appointmentRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/patients`, config),
        axios.get(`${API_BASE_URL}/appointments`, config),
      ]);

      const patientData =
        patientRes.data?.data ??
        patientRes.data?.patients ??
        patientRes.data ??
        [];

      const appointmentData =
        appointmentRes.data?.data ??
        appointmentRes.data?.appointments ??
        appointmentRes.data ??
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
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Department-wise patient distribution.
  const departmentChartData = useMemo(() => {
    const departmentCount = patients.reduce((acc, patient) => {
      const department = patient.department || "General";

      acc[department] = (acc[department] || 0) + 1;

      return acc;
    }, {});

    return Object.entries(departmentCount)
      .map(([department, count]) => ({
        department,
        count,
      }))
      .sort((a, b) => b.count - a.count);
  }, [patients]);

  // Monthly patient registration data.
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
          ).toLocaleString("en-IN", {
            month: "short",
          }),
          patients: count,
        };
      });
  }, [patients]);

  const stats = [
    {
      title: "Total Patients",
      value: patients.length.toLocaleString("en-IN"),
      icon: Users,
      iconBg: "bg-blue-50 text-blue-600",
      description: "Registered patients",
      accent: "from-blue-500 to-cyan-400",
    },
    {
      title: "Appointments",
      value: appointments.length.toLocaleString("en-IN"),
      icon: CalendarCheck,
      iconBg: "bg-teal-50 text-teal-600",
      description: "Total appointments",
      accent: "from-teal-500 to-emerald-400",
    },
    {
      title: "Bed Occupancy",
      value: "—",
      icon: BedDouble,
      iconBg: "bg-purple-50 text-purple-600",
      description: "Bed statistics not connected",
      accent: "from-purple-500 to-violet-400",
    },
    {
      title: "Monthly Revenue",
      value: "—",
      icon: CreditCard,
      iconBg: "bg-orange-50 text-orange-600",
      description: "Payment statistics not connected",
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

  // Initial loading screen.
  if (loading) {
    return (
      <div className="min-h-screen bg-[#f5f8fc] p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-7xl animate-pulse space-y-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-3">
              <div className="h-4 w-52 rounded-lg bg-slate-200" />
              <div className="h-9 w-64 max-w-full rounded-lg bg-slate-200" />
              <div className="h-4 w-72 max-w-full rounded-lg bg-slate-200" />
            </div>
            <div className="h-12 w-36 rounded-xl bg-slate-200" />
          </div>

          <div className="h-64 rounded-3xl bg-slate-200 sm:h-60" />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-36 rounded-2xl bg-slate-200"
              />
            ))}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-48 rounded-2xl bg-slate-200"
              />
            ))}
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div className="h-80 rounded-2xl bg-slate-200" />
            <div className="h-80 rounded-2xl bg-slate-200" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-[#f5f8fc] p-3 sm:p-5 md:p-6 lg:p-8">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="mx-auto max-w-7xl space-y-6 sm:space-y-7"
      >
        {/* Dashboard Header */}
        <motion.header
          variants={itemVariants}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
        >
          <div className="min-w-0">
            <div className="mb-2 flex items-center gap-2 text-xs font-bold tracking-wider text-teal-700 sm:text-sm">
              <Activity size={16} />
              HOSPITAL MANAGEMENT SYSTEM
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-slate-800 sm:text-3xl lg:text-4xl">
              Admin Dashboard
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
              Monitor hospital activities, manage patient information and
              oversee daily operations.
            </p>
          </div>

          <button
            type="button"
            onClick={() => fetchData(true)}
            disabled={refreshing}
            className="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition duration-200 hover:border-teal-300 hover:bg-teal-50 hover:text-teal-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-100 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            <RefreshCw
              size={17}
              className={refreshing ? "animate-spin" : ""}
            />
            {refreshing ? "Refreshing..." : "Refresh Data"}
          </button>
        </motion.header>

        {/* Error Message */}
        {error && (
          <motion.div
            variants={itemVariants}
            role="alert"
            className="flex flex-col gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-start"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-600">
              <AlertCircle size={21} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="font-bold text-red-800">
                Dashboard data could not be loaded
              </p>
              <p className="mt-1 wrap-break-word text-sm leading-6 text-red-700">
                {error}
              </p>
            </div>

            <button
              type="button"
              onClick={() => fetchData(true)}
              disabled={refreshing}
              className="inline-flex min-h-10 items-center justify-center gap-2 self-start rounded-lg bg-red-100 px-4 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-200 disabled:opacity-60 sm:self-center"
            >
              <RefreshCw
                size={15}
                className={refreshing ? "animate-spin" : ""}
              />
              Retry
            </button>
          </motion.div>
        )}

        {/* Hero Banner */}
        <motion.section
          variants={itemVariants}
          className="relative isolate overflow-hidden rounded-2xl bg-[#102b46] shadow-lg shadow-slate-200/70 sm:rounded-3xl"
        >
          <img
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1800&q=85"
            alt="Healthcare professionals working in a modern hospital"
            loading="lazy"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-30"
          />

          <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#102b46] via-[#123b55]/95 to-teal-900/60" />

          <div className="relative flex min-h-65 flex-col justify-center gap-7 p-5 sm:min-h-70 sm:p-8 md:p-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold tracking-wider text-teal-100 backdrop-blur-sm sm:text-xs">
                <HeartPulse size={15} />
                YOUR HOSPITAL, ONE DASHBOARD
              </div>

              <h2 className="text-2xl font-extrabold leading-tight text-white sm:text-3xl md:text-4xl lg:text-[42px]">
                Better Healthcare.
                <br />
                Smarter Management.
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100 sm:text-base">
                Manage patient information, appointments and hospital
                activities through one organized platform.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-medium text-teal-100 sm:text-sm">
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck size={16} />
                  Secure management
                </span>
                <span className="hidden h-4 w-px bg-white/30 sm:block" />
                <span className="inline-flex items-center gap-2">
                  <Activity size={16} />
                  Organized operations
                </span>
              </div>
            </div>

            <motion.div
              whileHover={{ scale: 1.05, rotate: 3 }}
              transition={{ duration: 0.3 }}
              className="hidden h-24 w-24 shrink-0 items-center justify-center rounded-3xl border border-white/20 bg-white/10 text-white shadow-2xl backdrop-blur-md lg:flex"
            >
              <Stethoscope size={48} strokeWidth={1.4} />
            </motion.div>
          </div>
        </motion.section>

        {/* Statistics */}
        <motion.section
          variants={itemVariants}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.title}
                variants={itemVariants}
                whileHover={cardHover}
                className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-xl sm:p-6"
              >
                <div
                  className={`absolute left-0 top-0 h-1 w-full bg-linear-to-r ${stat.accent}`}
                />

                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-500">
                      {stat.title}
                    </p>

                    <h3 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-800 sm:text-4xl">
                      {stat.value}
                    </h3>

                    <p className="mt-2 text-xs leading-5 text-slate-400">
                      {stat.description}
                    </p>
                  </div>

                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${stat.iconBg}`}
                  >
                    <Icon size={23} />
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-1.5 text-xs font-medium text-slate-400">
                  <ArrowUpRight size={14} />
                  {stat.value === "—" ? "Awaiting backend integration" : "Dashboard data"}
                </div>
              </motion.div>
            );
          })}
        </motion.section>

        {/* Patient Management */}
        <motion.section
          variants={itemVariants}
          className="space-y-5"
        >
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 flex items-center gap-2 text-xs font-bold tracking-wider text-teal-700 sm:text-sm">
                <Users size={17} />
                PATIENT OPERATIONS
              </div>

              <h2 className="text-xl font-extrabold text-slate-800 sm:text-2xl">
                Patient Management
              </h2>

              <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-500">
                Manage patient registration, records, admissions and
                discharges from one place.
              </p>
            </div>

            <div className="inline-flex w-fit items-center gap-2 rounded-full bg-teal-50 px-3 py-2 text-xs font-semibold text-teal-700">
              <ShieldCheck size={15} />
              Admin Operations
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
            {patientManagementOptions.map((option) => {
              const Icon = option.icon;

              return (
                <motion.div
                  key={option.title}
                  variants={itemVariants}
                  whileHover={cardHover}
                  className="h-full"
                >
                  <Link
                    to={option.link}
                    className={`group flex h-full min-h-51.25 flex-col rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition duration-300 hover:shadow-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-100 ${option.hoverBorder}`}
                  >
                    <div
                      className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl transition duration-300 group-hover:text-white ${option.iconStyle}`}
                    >
                      <Icon size={23} />
                    </div>

                    <h3
                      className={`font-bold text-slate-800 transition ${option.hoverText}`}
                    >
                      {option.title}
                    </h3>

                    <p className="mt-2 flex-1 text-xs leading-5 text-slate-500">
                      {option.description}
                    </p>

                    <div className="mt-5 flex items-center gap-1 text-xs font-bold text-teal-600">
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

        {/* Analytics Charts */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
          {/* Patient Growth */}
          <motion.section
            variants={itemVariants}
            className="min-w-0 overflow-hidden rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:p-6"
          >
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-extrabold text-slate-800 sm:text-lg">
                  Patient Growth
                </h2>

                <p className="mt-1 text-xs text-slate-400">
                  Monthly patient registrations
                </p>
              </div>

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                <TrendingUp size={20} />
              </div>
            </div>

            {patientData.length > 0 ? (
              <div className="h-65 w-full min-w-0 sm:h-70">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={patientData}
                    margin={{ top: 10, right: 8, left: -22, bottom: 0 }}
                  >
                    <CartesianGrid
                      strokeDasharray="4 4"
                      vertical={false}
                      stroke="#edf2f7"
                    />

                    <XAxis
                      dataKey="month"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#94a3b8", fontSize: 11 }}
                      dy={10}
                    />

                    <YAxis
                      allowDecimals={false}
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#94a3b8", fontSize: 11 }}
                      width={35}
                    />

                    <Tooltip
                      contentStyle={{
                        borderRadius: "12px",
                        border: "1px solid #e2e8f0",
                        boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
                        fontSize: "12px",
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
                      isAnimationActive
                      animationDuration={1200}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="flex h-65 flex-col items-center justify-center text-center">
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-300">
                  <TrendingUp size={30} />
                </div>

                <p className="font-semibold text-slate-600">
                  No patient growth data
                </p>

                <p className="mt-1 max-w-xs text-xs leading-5 text-slate-400">
                  Patient registrations will appear here once registration
                  records are available.
                </p>
              </div>
            )}
          </motion.section>

          {/* Department Distribution */}
          <motion.section
            variants={itemVariants}
            className="min-w-0 overflow-hidden rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:p-6"
          >
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-extrabold text-slate-800 sm:text-lg">
                  Department Distribution
                </h2>

                <p className="mt-1 text-xs text-slate-400">
                  Patients grouped by department
                </p>
              </div>

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Activity size={20} />
              </div>
            </div>

            {departmentChartData.length > 0 ? (
              <div className="h-65 w-full min-w-0 sm:h-70">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={departmentChartData}
                    margin={{ top: 10, right: 8, left: -22, bottom: 0 }}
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
                      tick={{ fill: "#94a3b8", fontSize: 10 }}
                      dy={10}
                      interval={0}
                    />

                    <YAxis
                      allowDecimals={false}
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#94a3b8", fontSize: 11 }}
                      width={35}
                    />

                    <Tooltip
                      cursor={{ fill: "#f0fdfa" }}
                      contentStyle={{
                        borderRadius: "12px",
                        border: "1px solid #e2e8f0",
                        boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
                        fontSize: "12px",
                      }}
                    />

                    <Bar
                      dataKey="count"
                      name="Patients"
                      fill="#0d9488"
                      radius={[7, 7, 0, 0]}
                      maxBarSize={48}
                      isAnimationActive
                      animationDuration={1100}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="flex h-65 flex-col items-center justify-center text-center">
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-300">
                  <Activity size={30} />
                </div>

                <p className="font-semibold text-slate-600">
                  No department data
                </p>

                <p className="mt-1 max-w-xs text-xs leading-5 text-slate-400">
                  Department statistics will appear here when patient
                  department information is available.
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
          <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:p-6">
            <div>
              <h2 className="text-lg font-extrabold text-slate-800">
                Recent Patients
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                Latest registered patient records
              </p>
            </div>

            <div className="flex w-fit items-center gap-2 rounded-full bg-teal-50 px-3 py-2 text-xs font-semibold text-teal-700">
              <ShieldCheck size={15} />
              Secure Patient Records
            </div>
          </div>

          {/* Mobile Patient Cards */}
          <div className="divide-y divide-slate-100 md:hidden">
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
                <motion.div
                  key={patient.id ?? index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06 }}
                  className="p-4 transition-colors hover:bg-teal-50/30"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-teal-500 to-blue-600 text-xs font-bold text-white">
                      {initials || "PT"}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="wrap-break-word text-sm font-bold text-slate-800">
                          {fullName || "Unnamed Patient"}
                        </p>

                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          Registered
                        </span>
                      </div>

                      <p className="mt-1 text-xs text-slate-400">
                        Patient ID: {patient.id ?? "—"}
                      </p>

                      <div className="mt-3 grid grid-cols-2 gap-3">
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                            Gender
                          </p>
                          <p className="mt-1 text-xs font-medium text-slate-600">
                            {patient.gender || "—"}
                          </p>
                        </div>

                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                            Blood Group
                          </p>
                          <p className="mt-1 text-xs font-bold text-red-600">
                            {patient.blood_group || "—"}
                          </p>
                        </div>

                        <div className="col-span-2">
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                            Registered Date
                          </p>
                          <p className="mt-1 text-xs font-medium text-slate-600">
                            {formatDate(patient.created_at)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {patients.length === 0 && (
              <div className="px-5 py-12 text-center">
                <Users
                  size={34}
                  className="mx-auto mb-3 text-slate-300"
                />
                <p className="text-sm font-semibold text-slate-500">
                  No patient records found
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Registered patients will appear here.
                </p>
              </div>
            )}
          </div>

          {/* Desktop and Tablet Patient Table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-162.5 text-left">
              <thead className="bg-slate-50">
                <tr className="text-[11px] uppercase tracking-wider text-slate-500">
                  <th className="px-5 py-4 font-bold lg:px-6">
                    Patient Name
                  </th>
                  <th className="px-5 py-4 font-bold lg:px-6">Gender</th>
                  <th className="px-5 py-4 font-bold lg:px-6">
                    Blood Group
                  </th>
                  <th className="px-5 py-4 font-bold lg:px-6">
                    Registered Date
                  </th>
                  <th className="px-5 py-4 font-bold lg:px-6">Status</th>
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
                      key={patient.id ?? index}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.06 }}
                      className="transition-colors hover:bg-teal-50/40"
                    >
                      <td className="px-5 py-4 lg:px-6">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-teal-500 to-blue-600 text-xs font-bold text-white">
                            {initials || "PT"}
                          </div>

                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-slate-800">
                              {fullName || "Unnamed Patient"}
                            </p>

                            <p className="mt-0.5 text-xs text-slate-400">
                              Patient ID: {patient.id ?? "—"}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-600 lg:px-6">
                        {patient.gender || "—"}
                      </td>

                      <td className="px-5 py-4 lg:px-6">
                        <span className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-bold text-red-600">
                          {patient.blood_group || "—"}
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-600 lg:px-6">
                        {formatDate(patient.created_at)}
                      </td>

                      <td className="px-5 py-4 lg:px-6">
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
                      colSpan={5}
                      className="px-6 py-12 text-center"
                    >
                      <Users
                        size={34}
                        className="mx-auto mb-3 text-slate-300"
                      />
                      <p className="text-sm font-semibold text-slate-500">
                        No patient records found
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        Registered patients will appear here.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {patients.length > 5 && (
            <div className="border-t border-slate-100 px-4 py-4 text-center text-xs text-slate-400 sm:px-6">
              Showing 5 of {patients.length.toLocaleString("en-IN")} registered
              patients.
            </div>
          )}
        </motion.section>

        {/* Footer */}
        <motion.footer
          variants={itemVariants}
          className="flex flex-col items-center justify-between gap-2 border-t border-slate-200/70 pt-5 pb-2 text-center text-[11px] text-slate-400 sm:flex-row sm:text-left sm:text-xs"
        >
          <p className="font-semibold text-slate-500">
            MediTrack Hospital Management System
          </p>

          <p>
            Healthcare Management <span className="mx-1">•</span> Patient Care
            <span className="mx-1">•</span> Hospital Operations
          </p>
        </motion.footer>
      </motion.div>
    </div>
  );
};

export default AdminDashboard;
