
import React, { useEffect, useState, useCallback, useMemo } from "react";
import API from "../api";
import {
  CalendarDays,
  Clock3,
  Users,
  Search,
  RefreshCw,
  Stethoscope,
  Mail,
  Phone,
  Building2,
  CalendarCheck,
  AlertCircle,
  UserRound,
  Filter,
  Activity,
  HeartPulse,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedDate, setSelectedDate] = useState("all");
  const [error, setError] = useState("");

  const fetchAppointments = useCallback(async (isRefresh = false) => {
    try {
      isRefresh ? setRefreshing(true) : setLoading(true);
      setError("");

      const res = await API.get("/appointments");
      setAppointments(res.data?.data || []);
    } catch (err) {
      console.error("Appointment loading error:", err);
      setError(
        err.response?.data?.message ||
          "Unable to load appointments. Please try again."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchAppointments();
  }, [fetchAppointments]);

  const today = new Date().toLocaleDateString("en-CA");

  const filteredAppointments = useMemo(() => {
    return appointments.filter((a) => {
      const query = search.toLowerCase().trim();

      const matchesSearch =
        !query ||
        [
          a.patient_name,
          a.mobile,
          a.email,
          a.doctor_name,
          a.department,
        ].some((value) =>
          String(value || "").toLowerCase().includes(query)
        );

      const date = String(a.appointment_date || "").slice(0, 10);

      const matchesDate =
        selectedDate === "all" ||
        (selectedDate === "today" && date === today) ||
        (selectedDate === "upcoming" && date > today);

      return matchesSearch && matchesDate;
    });
  }, [appointments, search, selectedDate, today]);

  const todayCount = appointments.filter(
    (a) => String(a.appointment_date || "").slice(0, 10) === today
  ).length;

  const upcomingCount = appointments.filter(
    (a) => String(a.appointment_date || "").slice(0, 10) > today
  ).length;

  const doctorCount = new Set(
    appointments.map((a) => a.doctor_name).filter(Boolean)
  ).size;

  const formatDate = (value) => {
    if (!value) return "—";

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return String(value);

    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatTime = (value) => {
    if (!value) return "—";

    const match = String(value).match(/^(\d{1,2}):(\d{2})/);
    if (!match) return value;

    const hour = Number(match[1]);
    return `${hour % 12 || 12}:${match[2]} ${hour >= 12 ? "PM" : "AM"}`;
  };

  const stats = [
    {
      title: "Total Appointments",
      value: appointments.length,
      subtitle: "All registered bookings",
      icon: CalendarCheck,
      color: "bg-blue-50 text-blue-600",
      gradient: "from-blue-500 to-indigo-500",
    },
    {
      title: "Today's Appointments",
      value: todayCount,
      subtitle: "Scheduled for today",
      icon: CalendarDays,
      color: "bg-teal-50 text-teal-600",
      gradient: "from-teal-500 to-emerald-500",
    },
    {
      title: "Upcoming Visits",
      value: upcomingCount,
      subtitle: "Future consultations",
      icon: Clock3,
      color: "bg-purple-50 text-purple-600",
      gradient: "from-purple-500 to-violet-500",
    },
    {
      title: "Active Doctors",
      value: doctorCount,
      subtitle: "Doctors with bookings",
      icon: Stethoscope,
      color: "bg-orange-50 text-orange-600",
      gradient: "from-orange-500 to-amber-500",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-7">

        {/* HERO SECTION */}
        <motion.section
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative isolate overflow-hidden rounded-3xl bg-slate-950 shadow-xl"
        >
          <img
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1800&q=85"
            alt="Healthcare professionals working in a hospital"
            className="absolute inset-0 -z-20 h-full w-full object-cover opacity-25"
          />

          <div className="absolute inset-0 -z-10 bg-linear-to-r from-slate-950 via-slate-950/95 to-teal-950/70" />

          <div className="relative grid gap-8 p-6 sm:p-9 lg:grid-cols-[1fr_300px] lg:items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-400/10 px-4 py-2 text-xs font-semibold tracking-wider text-teal-300">
                <Activity size={15} />
                MEDICAL OPERATIONS
              </div>

              <h1 className="max-w-2xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                Appointments
                <span className="block text-teal-400">
                  Management
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                Manage patient consultations, track doctor schedules, and
                monitor upcoming hospital appointments through one
                intelligent dashboard.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white backdrop-blur">
                  <HeartPulse size={17} className="text-teal-400" />
                  Patient Care
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white backdrop-blur">
                  <CalendarCheck size={17} className="text-teal-400" />
                  Smart Scheduling
                </div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="hidden rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-md lg:block"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm font-medium text-slate-200">
                  Booking Overview
                </span>
                <CalendarDays className="text-teal-300" size={22} />
              </div>

              <p className="text-4xl font-bold text-white">
                {loading ? "—" : appointments.length}
              </p>
              <p className="mt-1 text-sm text-slate-300">
                Total appointments
              </p>

              <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1.2 }}
                  className="h-full rounded-full bg-linear-to-r from-teal-400 to-cyan-300"
                />
              </div>

              <p className="mt-3 text-xs text-teal-200">
                Your hospital appointment overview
              </p>
            </motion.div>
          </div>
        </motion.section>

        {/* STATISTICS */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className="relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-xl"
              >
                <div
                  className={`absolute left-0 top-0 h-1 w-full bg-linear-to-r ${stat.gradient}`}
                />

                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      {stat.title}
                    </p>
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="mt-3 text-3xl font-bold text-slate-900"
                    >
                      {loading ? "—" : stat.value}
                    </motion.p>
                    <p className="mt-2 text-xs text-slate-400">
                      {stat.subtitle}
                    </p>
                  </div>

                  <div className={`rounded-2xl p-3 ${stat.color}`}>
                    <Icon size={23} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* MAIN TABLE */}
        <motion.section
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm"
        >
          <div className="border-b border-slate-100 p-5 sm:p-6">
            <div className="flex flex-col justify-between gap-5 xl:flex-row xl:items-center">
              <div>
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-teal-50 p-3 text-teal-600">
                    <CalendarCheck size={21} />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">
                      Appointment Records
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      Patient booking and consultation details
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative">
                  <Search
                    size={18}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search appointments..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10 sm:w-64"
                  />
                </div>

                <div className="relative">
                  <Filter
                    size={16}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <select
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-9 text-sm outline-none transition focus:border-teal-500 sm:w-44"
                  >
                    <option value="all">All dates</option>
                    <option value="today">Today</option>
                    <option value="upcoming">Upcoming</option>
                  </select>
                </div>

                <button
                  onClick={() => fetchAppointments(true)}
                  disabled={refreshing || loading}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-teal-700 disabled:opacity-50"
                >
                  <RefreshCw
                    size={17}
                    className={refreshing ? "animate-spin" : ""}
                  />
                  Refresh
                </button>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between text-xs text-slate-500">
              <span>
                Showing{" "}
                <strong className="text-slate-800">
                  {filteredAppointments.length}
                </strong>{" "}
                of{" "}
                <strong className="text-slate-800">
                  {appointments.length}
                </strong>{" "}
                appointments
              </span>

              {(search || selectedDate !== "all") && (
                <button
                  onClick={() => {
                    setSearch("");
                    setSelectedDate("all");
                  }}
                  className="font-semibold text-teal-600 hover:text-teal-800"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>

          {error && (
            <div className="m-5 flex items-center gap-3 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">
              <AlertCircle size={19} />
              <span className="flex-1">{error}</span>
              <button
                onClick={() => fetchAppointments()}
                className="font-semibold underline"
              >
                Retry
              </button>
            </div>
          )}

          {loading ? (
            <div className="space-y-4 p-6">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="h-16 animate-pulse rounded-xl bg-slate-100"
                />
              ))}
            </div>
          ) : (
            <>
              {/* DESKTOP TABLE */}
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full min-w-262.5 text-left">
                  <thead>
                    <tr className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                      <th className="px-6 py-4">Patient</th>
                      <th className="px-6 py-4">Contact Details</th>
                      <th className="px-6 py-4">Doctor</th>
                      <th className="px-6 py-4">Department</th>
                      <th className="px-6 py-4">Date</th>
                      <th className="px-6 py-4">Time</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    <AnimatePresence>
                      {filteredAppointments.map((a, index) => (
                        <motion.tr
                          key={a.id}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: Math.min(index * 0.04, 0.3) }}
                          className="transition hover:bg-teal-50/40"
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                                <UserRound size={20} />
                              </div>
                              <div>
                                <p className="font-semibold text-slate-800">
                                  {a.patient_name || "Unknown"}
                                </p>
                                <p className="text-xs text-slate-400">
                                  ID: {a.id ?? "—"}
                                </p>
                              </div>
                            </div>
                          </td>

                          <td className="px-6 py-4">
                            <div className="space-y-2">
                              <p className="flex items-center gap-2 text-sm text-slate-700">
                                <Phone size={14} className="text-slate-400" />
                                {a.mobile || "—"}
                              </p>
                              <p className="flex items-center gap-2 text-xs text-slate-500">
                                <Mail size={14} className="text-slate-400" />
                                {a.email || "—"}
                              </p>
                            </div>
                          </td>

                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                              <Stethoscope size={16} className="text-teal-600" />
                              {a.doctor_name || "—"}
                            </div>
                          </td>

                          <td className="px-6 py-4">
                            <span className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700">
                              <Building2 size={14} />
                              {a.department || "—"}
                            </span>
                          </td>

                          <td className="px-6 py-4 text-sm font-medium text-slate-700">
                            {formatDate(a.appointment_date)}
                          </td>

                          <td className="px-6 py-4">
                            <span className="inline-flex items-center gap-2 rounded-lg bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-700">
                              <Clock3 size={14} />
                              {formatTime(a.appointment_time)}
                            </span>
                          </td>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>

              {/* MOBILE CARDS */}
              <div className="grid grid-cols-1 gap-4 p-4 md:hidden">
                {filteredAppointments.map((a, index) => (
                  <motion.div
                    key={a.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
                        <UserRound size={20} />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-800">
                          {a.patient_name || "Unknown"}
                        </h3>
                        <p className="text-xs text-slate-400">
                          Appointment #{a.id ?? "—"}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-4 border-t border-slate-100 pt-4">
                      <div>
                        <p className="text-xs text-slate-400">Doctor</p>
                        <p className="mt-1 text-sm font-semibold text-slate-700">
                          {a.doctor_name || "—"}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-400">Department</p>
                        <p className="mt-1 text-sm font-semibold text-slate-700">
                          {a.department || "—"}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-400">Date</p>
                        <p className="mt-1 text-sm font-semibold text-slate-700">
                          {formatDate(a.appointment_date)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-400">Time</p>
                        <p className="mt-1 text-sm font-semibold text-slate-700">
                          {formatTime(a.appointment_time)}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 space-y-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
                      <p className="flex items-center gap-2">
                        <Phone size={14} />
                        {a.mobile || "—"}
                      </p>
                      <p className="flex items-center gap-2 break-all">
                        <Mail size={14} />
                        {a.email || "—"}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* EMPTY STATE */}
              {filteredAppointments.length === 0 && (
                <div className="px-5 py-16 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                    <CalendarDays size={30} />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-slate-800">
                    No appointments found
                  </h3>
                  <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">
                    {search || selectedDate !== "all"
                      ? "Try changing your search or date filter."
                      : "New patient bookings will appear here."}
                  </p>
                </div>
              )}
            </>
          )}
        </motion.section>

        {/* FOOTER */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex items-center gap-4 rounded-2xl border border-teal-100 bg-teal-50/70 p-5"
        >
          <div className="rounded-xl bg-white p-3 text-teal-600 shadow-sm">
            <Users size={21} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-800">
              Better appointment coordination
            </h3>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Keep track of patient bookings and consultation schedules
              with your MediTrack appointment dashboard.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Appointments;
