
import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";

import {
  Users,
  BedDouble,
  CreditCard,
  ClipboardList,
  Search,
  RefreshCw,
  Activity,
  HeartPulse,
  CalendarDays,
  UserRound,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  Clock3,
  ArrowUpRight,
  Stethoscope,
} from "lucide-react";

import { motion } from "framer-motion";

const API_URL =
  "https://hospital-management-system-3-ne6q.onrender.com/api";

const StaffDashboard = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const token = localStorage.getItem("token");

  const fetchPatients = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await axios.get(
        `${API_URL}/patients`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setPatients(
        Array.isArray(res.data.data)
          ? res.data.data
          : []
      );

    } catch (error) {
      console.error("Staff dashboard error:", error);

      setError(
        error.response?.data?.message ||
        "Unable to load patient records. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, [token]);

  // Admissions
  const admissions = useMemo(() => {
    return patients.filter(
      (patient) =>
        patient.admission_status === "Admitted" ||
        patient.isAdmitted === true
    );
  }, [patients]);

  // Billing Support
  const billingPatients = useMemo(() => {
    return patients.filter(
      (patient) =>
        patient.billing_status ||
        patient.payment_status
    );
  }, [patients]);

  // Search Patients
  const filteredPatients = useMemo(() => {
    const search = searchTerm.toLowerCase().trim();

    if (!search) {
      return patients;
    }

    return patients.filter((patient) => {
      const fullName =
        `${patient.first_name || ""} ${patient.last_name || ""}`
          .toLowerCase();

      const department =
        (patient.department || "").toLowerCase();

      const bloodGroup =
        (patient.blood_group || "").toLowerCase();

      return (
        fullName.includes(search) ||
        department.includes(search) ||
        bloodGroup.includes(search)
      );
    });
  }, [patients, searchTerm]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f4f7fb] flex items-center justify-center p-6">

        <div className="text-center">

          <div className="w-16 h-16 border-4 border-teal-100 border-t-teal-600 rounded-full animate-spin mx-auto mb-5" />

          <h2 className="text-xl font-bold text-[#102b48]">
            Loading Staff Dashboard
          </h2>

          <p className="text-gray-500 mt-2">
            Please wait while we retrieve hospital records.
          </p>

        </div>

      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f4f7fb]">

      {/* ==========================================
          DASHBOARD HEADER
      ========================================== */}

      <div className="bg-linear-to-r from-[#071b35] via-[#103a58] to-[#087e85] relative overflow-hidden">

        <div className="absolute -top-32 -right-20 w-96 h-96 bg-teal-400/20 rounded-full blur-[100px]" />

        <div className="absolute -bottom-32 left-1/3 w-80 h-80 bg-blue-400/20 rounded-full blur-[100px]" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-12 lg:py-16">

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >

              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-teal-200 px-4 py-2 rounded-full text-sm font-semibold mb-5">
                <ShieldCheck size={16} />
                Hospital Staff Portal
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
                Staff Dashboard
              </h1>

              <p className="text-blue-100/80 mt-4 text-base sm:text-lg max-w-2xl leading-8">
                Manage patient records, monitor admissions and
                coordinate billing support through your hospital
                management workspace.
              </p>

              <div className="flex flex-wrap items-center gap-5 mt-7">

                <div className="flex items-center gap-2 text-sm text-blue-100">
                  <Activity size={17} className="text-teal-300" />
                  Hospital Operations
                </div>

                <div className="flex items-center gap-2 text-sm text-blue-100">
                  <HeartPulse size={17} className="text-teal-300" />
                  Patient Care Support
                </div>

              </div>

            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="hidden md:flex items-center justify-center"
            >

              <div className="w-36 h-36 lg:w-44 lg:h-44 rounded-full bg-white/10 border border-white/20 backdrop-blur-md flex items-center justify-center shadow-2xl">

                <div className="w-28 h-28 lg:w-32 lg:h-32 rounded-full bg-linear-to-br from-teal-400 to-cyan-600 flex items-center justify-center shadow-xl">
                  <Stethoscope
                    size={65}
                    className="text-white"
                    strokeWidth={1.4}
                  />
                </div>

              </div>

            </motion.div>

          </div>

        </div>

      </div>


      {/* ==========================================
          MAIN DASHBOARD CONTENT
      ========================================== */}

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10">


        {/* REFRESH AND DATE */}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">

          <div>
            <h2 className="text-xl font-bold text-[#102b48]">
              Hospital Overview
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Current patient and service information.
            </p>
          </div>

          <button
            onClick={fetchPatients}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white border border-gray-200 text-[#102b48] font-semibold text-sm hover:border-teal-400 hover:text-teal-700 transition-all shadow-sm"
          >
            <RefreshCw size={17} />
            Refresh Records
          </button>

        </div>


        {/* ERROR MESSAGE */}

        {error && (
          <div className="mb-8 bg-red-50 border border-red-200 rounded-2xl p-5 flex items-start gap-3">

            <AlertCircle
              size={22}
              className="text-red-600 shrink-0 mt-0.5"
            />

            <div>
              <h3 className="font-bold text-red-700">
                Unable to load records
              </h3>

              <p className="text-sm text-red-600 mt-1">
                {error}
              </p>

              <button
                onClick={fetchPatients}
                className="text-sm font-bold text-red-700 underline mt-3"
              >
                Try Again
              </button>
            </div>

          </div>
        )}


        {/* ==========================================
            STATISTICS CARDS
        ========================================== */}

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-10">

          <StatCard
            icon={<Users size={25} />}
            title="Patient Records"
            value={patients.length}
            subtitle="Total registered patients"
            iconBg="bg-blue-50"
            iconColor="text-blue-600"
            delay={0.1}
          />

          <StatCard
            icon={<BedDouble size={25} />}
            title="Admissions"
            value={admissions.length}
            subtitle="Currently marked admitted"
            iconBg="bg-teal-50"
            iconColor="text-teal-600"
            delay={0.2}
          />

          <StatCard
            icon={<CreditCard size={25} />}
            title="Billing Support"
            value={billingPatients.length}
            subtitle="Patients with billing details"
            iconBg="bg-purple-50"
            iconColor="text-purple-600"
            delay={0.3}
          />

          <StatCard
            icon={<ClipboardList size={25} />}
            title="Total Services"
            value={patients.length}
            subtitle="Patient records available"
            iconBg="bg-orange-50"
            iconColor="text-orange-600"
            delay={0.4}
          />

        </div>


        {/* ==========================================
            PATIENT RECORDS
        ========================================== */}

        <motion.section
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden mb-10"
        >

          <div className="p-6 sm:p-8 border-b border-gray-100">

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">

              <div>

                <div className="flex items-center gap-3">

                  <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center">
                    <Users className="text-blue-600" size={23} />
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-[#102b48]">
                      Patient Records
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                      View registered patient information.
                    </p>
                  </div>

                </div>

              </div>

              <div className="relative w-full lg:w-80">

                <Search
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  placeholder="Search patients..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-100 outline-none transition-all text-sm"
                />

              </div>

            </div>

          </div>


          <div className="overflow-x-auto">

            <table className="w-full text-left min-w-187.5">

              <thead>
                <tr className="bg-[#f8fafc] border-b border-gray-100">

                  <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Patient
                  </th>

                  <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Department
                  </th>

                  <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Gender
                  </th>

                  <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Blood Group
                  </th>

                  <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Registration Date
                  </th>

                </tr>
              </thead>

              <tbody>

                {filteredPatients.map((patient) => (

                  <tr
                    key={patient.id}
                    className="border-b border-gray-50 hover:bg-teal-50/30 transition-colors"
                  >

                    <td className="px-6 py-4">

                      <div className="flex items-center gap-3">

                        <div className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center shrink-0">
                          <UserRound
                            size={19}
                            className="text-teal-700"
                          />
                        </div>

                        <div>
                          <p className="font-semibold text-[#102b48]">
                            {patient.first_name} {patient.last_name}
                          </p>

                          <p className="text-xs text-gray-400 mt-1">
                            Patient ID: {patient.id}
                          </p>
                        </div>

                      </div>

                    </td>

                    <td className="px-6 py-4 text-sm text-gray-600">
                      {patient.department || "General"}
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-600">
                      {patient.gender || "Not specified"}
                    </td>

                    <td className="px-6 py-4">

                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-red-50 text-red-700 text-xs font-bold">
                        {patient.blood_group || "N/A"}
                      </span>

                    </td>

                    <td className="px-6 py-4 text-sm text-gray-500">

                      <div className="flex items-center gap-2">

                        <CalendarDays
                          size={15}
                          className="text-gray-400"
                        />

                        {patient.created_at
                          ? new Date(
                              patient.created_at
                            ).toLocaleDateString()
                          : "N/A"}

                      </div>

                    </td>

                  </tr>

                ))}

                {filteredPatients.length === 0 && (

                  <tr>
                    <td
                      colSpan="5"
                      className="text-center py-14"
                    >

                      <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                        <Search
                          size={24}
                          className="text-gray-400"
                        />
                      </div>

                      <p className="font-semibold text-gray-600">
                        No patient records found
                      </p>

                      <p className="text-sm text-gray-400 mt-1">
                        Try another search term.
                      </p>

                    </td>
                  </tr>

                )}

              </tbody>

            </table>

          </div>


          <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">

            <p className="text-sm text-gray-500">
              Showing{" "}
              <span className="font-bold text-[#102b48]">
                {filteredPatients.length}
              </span>{" "}
              of{" "}
              <span className="font-bold text-[#102b48]">
                {patients.length}
              </span>{" "}
              patient records
            </p>

          </div>

        </motion.section>


        {/* ==========================================
            ADMISSIONS AND BILLING
        ========================================== */}

        <div className="grid lg:grid-cols-2 gap-7">


          {/* ADMISSIONS */}

          <motion.section
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden"
          >

            <div className="p-6 border-b border-gray-100 flex items-center justify-between">

              <div className="flex items-center gap-3">

                <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center">
                  <BedDouble
                    size={23}
                    className="text-blue-600"
                  />
                </div>

                <div>
                  <h2 className="text-lg font-bold text-[#102b48]">
                    Admissions
                  </h2>

                  <p className="text-xs text-gray-500 mt-1">
                    Patient admission overview
                  </p>
                </div>

              </div>

              <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-sm font-bold">
                {admissions.length}
              </span>

            </div>


            <div className="p-6">

              {admissions.length > 0 ? (

                <div className="space-y-4">

                  {admissions.map((patient) => (

                    <div
                      key={patient.id}
                      className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-blue-50/60 border border-blue-100 hover:border-blue-200 transition-colors"
                    >

                      <div className="flex items-center gap-3 min-w-0">

                        <div className="w-11 h-11 shrink-0 rounded-full bg-white flex items-center justify-center">
                          <UserRound
                            size={20}
                            className="text-blue-600"
                          />
                        </div>

                        <div className="min-w-0">

                          <h3 className="font-bold text-[#102b48] truncate">
                            {patient.first_name} {patient.last_name}
                          </h3>

                          <p className="text-xs text-gray-500 mt-1">
                            {patient.department || "General Department"}
                          </p>

                        </div>

                      </div>

                      <span className="shrink-0 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-bold">
                        <CheckCircle2 size={13} />
                        Admitted
                      </span>

                    </div>

                  ))}

                </div>

              ) : (

                <EmptyState
                  icon={<BedDouble size={25} />}
                  title="No Admissions Found"
                  description="No patients are currently marked as admitted."
                />

              )}

            </div>

          </motion.section>


          {/* BILLING SUPPORT */}

          <motion.section
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden"
          >

            <div className="p-6 border-b border-gray-100 flex items-center justify-between">

              <div className="flex items-center gap-3">

                <div className="w-11 h-11 rounded-xl bg-purple-50 flex items-center justify-center">
                  <CreditCard
                    size={23}
                    className="text-purple-600"
                  />
                </div>

                <div>
                  <h2 className="text-lg font-bold text-[#102b48]">
                    Billing Support
                  </h2>

                  <p className="text-xs text-gray-500 mt-1">
                    Patient billing information
                  </p>
                </div>

              </div>

              <span className="px-3 py-1 rounded-full bg-purple-50 text-purple-700 text-sm font-bold">
                {billingPatients.length}
              </span>

            </div>


            <div className="p-6">

              {billingPatients.length > 0 ? (

                <div className="space-y-4">

                  {billingPatients.map((patient) => (

                    <div
                      key={patient.id}
                      className="p-4 rounded-2xl bg-purple-50/50 border border-purple-100 hover:border-purple-200 transition-colors"
                    >

                      <div className="flex items-center justify-between gap-3">

                        <div className="flex items-center gap-3 min-w-0">

                          <div className="w-11 h-11 shrink-0 rounded-full bg-white flex items-center justify-center">
                            <CreditCard
                              size={20}
                              className="text-purple-600"
                            />
                          </div>

                          <div className="min-w-0">
                            <h3 className="font-bold text-[#102b48] truncate">
                              {patient.first_name} {patient.last_name}
                            </h3>

                            <p className="text-xs text-gray-500 mt-1">
                              Patient ID: {patient.id}
                            </p>
                          </div>

                        </div>

                        <span className="shrink-0 text-xs font-bold text-purple-700 bg-purple-100 px-3 py-1 rounded-full">
                          Billing
                        </span>

                      </div>


                      <div className="grid grid-cols-2 gap-3 mt-5">

                        <div className="bg-white rounded-xl p-3">

                          <p className="text-xs text-gray-400 mb-1">
                            Payment Status
                          </p>

                          <p className="text-sm font-bold text-[#102b48]">
                            {patient.payment_status || "Pending"}
                          </p>

                        </div>

                        <div className="bg-white rounded-xl p-3">

                          <p className="text-xs text-gray-400 mb-1">
                            Billing Status
                          </p>

                          <p className="text-sm font-bold text-[#102b48]">
                            {patient.billing_status || "In Progress"}
                          </p>

                        </div>

                      </div>

                    </div>

                  ))}

                </div>

              ) : (

                <EmptyState
                  icon={<CreditCard size={25} />}
                  title="No Billing Records"
                  description="No patient billing information is currently available."
                />

              )}

            </div>

          </motion.section>

        </div>


        {/* ==========================================
            BOTTOM INFORMATION
        ========================================== */}

        <div className="mt-10 bg-linear-to-r from-[#0b2948] to-[#087e85] rounded-3xl p-6 sm:p-8 relative overflow-hidden">

          <div className="absolute -right-16 -top-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />

          <div className="relative flex flex-col sm:flex-row items-center justify-between gap-5">

            <div className="flex items-center gap-4">

              <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center">
                <HeartPulse
                  size={26}
                  className="text-teal-200"
                />
              </div>

              <div>
                <h3 className="text-white font-bold text-lg">
                  MediTrack Hospital Management
                </h3>

                <p className="text-blue-100/80 text-sm mt-1">
                  Supporting coordinated and organized patient care.
                </p>
              </div>

            </div>

            <div className="flex items-center gap-2 text-teal-200 text-sm font-semibold">
              <ShieldCheck size={18} />
              Staff Workspace
              <ArrowUpRight size={17} />
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};


// ==========================================
// STATISTICS CARD COMPONENT
// ==========================================

const StatCard = ({
  icon,
  title,
  value,
  subtitle,
  iconBg,
  iconColor,
  delay,
}) => (

  <motion.div
    initial={{ opacity: 0, y: 25 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay }}
    whileHover={{ y: -6 }}
    className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300"
  >

    <div className="flex items-center justify-between">

      <div className={`w-12 h-12 rounded-xl ${iconBg} ${iconColor} flex items-center justify-center`}>
        {icon}
      </div>

      <ArrowUpRight
        size={19}
        className="text-gray-300"
      />

    </div>

    <div className="mt-5">

      <p className="text-sm text-gray-500 font-medium">
        {title}
      </p>

      <h3 className="text-3xl font-bold text-[#102b48] mt-2">
        {value}
      </h3>

      <p className="text-xs text-gray-400 mt-2">
        {subtitle}
      </p>

    </div>

  </motion.div>

);


// ==========================================
// EMPTY STATE COMPONENT
// ==========================================

const EmptyState = ({
  icon,
  title,
  description,
}) => (

  <div className="text-center py-10">

    <div className="w-16 h-16 rounded-2xl bg-gray-100 text-gray-400 flex items-center justify-center mx-auto mb-4">
      {icon}
    </div>

    <h3 className="font-bold text-[#102b48]">
      {title}
    </h3>

    <p className="text-sm text-gray-400 mt-2 max-w-xs mx-auto">
      {description}
    </p>

  </div>

);

export default StaffDashboard;
