
import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Users,
  CalendarDays,
  BedDouble,
  Stethoscope,
  FileText,
  RefreshCw,
  ArrowLeft,
  CheckCircle2,
  Download,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const DischargeList = () => {
  const [patients, setPatients] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  // LOAD DISCHARGED PATIENTS
  const fetchDischargedPatients = () => {
    setLoading(true);

    try {
      const data =
        JSON.parse(localStorage.getItem("dischargedPatients")) || [];

      setPatients(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error loading discharged patients:", error);
      setPatients([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDischargedPatients();
  }, []);

  // FORMAT PATIENT DETAILS
  const getPatientName = (patient) =>
    patient.patient_name ||
    patient.patientName ||
    patient.name ||
    "Not available";

  const getRoomNumber = (patient) =>
    patient.room_number ||
    patient.roomNumber ||
    patient.bed_number ||
    "Not assigned";

  const getDoctorName = (patient) =>
    patient.doctor_name ||
    patient.doctor ||
    "Not assigned";

  const getDepartment = (patient) =>
    patient.department ||
    patient.department_name ||
    "Not available";

  // SEARCH FILTER
  const filteredPatients = useMemo(() => {
    const search = searchTerm.toLowerCase().trim();

    return patients.filter((patient) => {
      return (
        getPatientName(patient).toLowerCase().includes(search) ||
        String(patient.id || "").toLowerCase().includes(search) ||
        getRoomNumber(patient).toLowerCase().includes(search) ||
        getDoctorName(patient).toLowerCase().includes(search) ||
        getDepartment(patient).toLowerCase().includes(search)
      );
    });
  }, [patients, searchTerm]);

  // SUMMARY
  const totalDischarged = patients.length;

  const today = new Date().toLocaleDateString("en-IN");

  const dischargedToday = patients.filter(
    (patient) => patient.dischargeDate === today
  ).length;

  const uniqueDoctors = new Set(
    patients.map((patient) => getDoctorName(patient))
      .filter((doctor) => doctor !== "Not assigned")
  ).size;

  // EXPORT CSV
  const exportCSV = () => {
    if (filteredPatients.length === 0) {
      alert("No patient records available to export.");
      return;
    }

    const headers = [
      "Patient ID",
      "Patient Name",
      "Room Number",
      "Doctor",
      "Department",
      "Discharge Date",
    ];

    const rows = filteredPatients.map((patient) => [
      patient.id || "",
      getPatientName(patient),
      getRoomNumber(patient),
      getDoctorName(patient),
      getDepartment(patient),
      patient.dischargeDate || "",
    ]);

    const csvContent = [
      headers,
      ...rows,
    ]
      .map((row) =>
        row
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "MediTrack_Discharged_Patients.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-12">

      {/* HERO SECTION */}
      <div className="relative overflow-hidden bg-linear-to-r from-slate-950 via-slate-900 to-teal-950">
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-teal-500/10 blur-3xl"></div>
        <div className="absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl"></div>

        <div className="relative mx-auto max-w-7xl px-6 py-12 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <button
              type="button"
              onClick={() => navigate("/admission-list")}
              className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-teal-200 transition hover:text-white"
            >
              <ArrowLeft size={17} />
              Back to Admission List
            </button>

            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-medium text-teal-200">
                  <CheckCircle2 size={16} />
                  Patient Records Management
                </div>

                <h1 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
                  Discharged Patients
                </h1>

                <p className="mt-3 max-w-xl text-sm leading-7 text-slate-300 md:text-base">
                  View, search and manage the records of patients
                  who have completed their hospital admission.
                </p>
              </div>

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-teal-300 shadow-lg">
                <FileText size={30} />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="mx-auto -mt-5 max-w-7xl px-6 lg:px-10">

        {/* STATISTICS */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-slate-100 bg-white p-6 shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Total Discharged
                </p>
                <h3 className="mt-3 text-3xl font-bold text-slate-900">
                  {totalDischarged}
                </h3>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <Users size={25} />
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-400">
              All recorded discharge entries
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-2xl border border-slate-100 bg-white p-6 shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Discharged Today
                </p>
                <h3 className="mt-3 text-3xl font-bold text-slate-900">
                  {dischargedToday}
                </h3>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <CalendarDays size={25} />
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-400">
              Records matching today's date
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-2xl border border-slate-100 bg-white p-6 shadow-lg sm:col-span-2 lg:col-span-1"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Doctors Involved
                </p>
                <h3 className="mt-3 text-3xl font-bold text-slate-900">
                  {uniqueDoctors}
                </h3>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
                <Stethoscope size={25} />
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-400">
              Unique doctors in discharge records
            </p>
          </motion.div>

        </div>

        {/* TABLE SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="mt-8 overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-xl"
        >
          {/* TABLE HEADER */}
          <div className="flex flex-col justify-between gap-5 border-b border-slate-100 px-6 py-6 lg:flex-row lg:items-center">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Discharge Records
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {filteredPatients.length} record(s) found
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative">
                <Search
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  placeholder="Search patients..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10 sm:w-64"
                />
              </div>

              <button
                type="button"
                onClick={fetchDischargedPatients}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                <RefreshCw size={17} />
                Refresh
              </button>

              <button
                type="button"
                onClick={exportCSV}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-teal-800"
              >
                <Download size={17} />
                Export CSV
              </button>
            </div>
          </div>

          {/* TABLE */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-212.5 text-left">
              <thead>
                <tr className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                  <th className="px-6 py-5 font-bold">Patient</th>
                  <th className="px-6 py-5 font-bold">Room / Bed</th>
                  <th className="px-6 py-5 font-bold">Doctor</th>
                  <th className="px-6 py-5 font-bold">Department</th>
                  <th className="px-6 py-5 font-bold">Discharge Date</th>
                  <th className="px-6 py-5 font-bold">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">

                {loading ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-16 text-center">
                      <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-teal-100 border-t-teal-600"></div>
                      <p className="mt-4 text-sm text-slate-500">
                        Loading discharge records...
                      </p>
                    </td>
                  </tr>
                ) : filteredPatients.length > 0 ? (
                  filteredPatients.map((patient, index) => (
                    <motion.tr
                      key={`${patient.id}-${index}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: Math.min(index * 0.04, 0.3) }}
                      className="transition hover:bg-teal-50/40"
                    >
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 font-bold text-teal-700">
                            {getPatientName(patient).charAt(0).toUpperCase()}
                          </div>

                          <div>
                            <p className="font-semibold text-slate-800">
                              {getPatientName(patient)}
                            </p>
                            <p className="mt-1 text-xs text-slate-400">
                              ID: #{patient.id}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-5">
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <BedDouble size={16} className="text-teal-600" />
                          {getRoomNumber(patient)}
                        </div>
                      </td>

                      <td className="px-6 py-5 text-sm text-slate-600">
                        {getDoctorName(patient)}
                      </td>

                      <td className="px-6 py-5 text-sm text-slate-600">
                        {getDepartment(patient)}
                      </td>

                      <td className="px-6 py-5 text-sm text-slate-600">
                        {patient.dischargeDate || "Not available"}
                      </td>

                      <td className="px-6 py-5">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1.5 text-xs font-bold text-teal-700">
                          <CheckCircle2 size={14} />
                          Discharged
                        </span>
                      </td>
                    </motion.tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="px-6 py-16 text-center">
                      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                        <FileText size={30} />
                      </div>

                      <h3 className="mt-5 text-lg font-bold text-slate-800">
                        No Discharge Records Found
                      </h3>

                      <p className="mt-2 text-sm text-slate-500">
                        {searchTerm
                          ? "Try searching with a different patient name or ID."
                          : "Discharged patients will appear here."}
                      </p>
                    </td>
                  </tr>
                )}

              </tbody>
            </table>
          </div>

          {/* FOOTER */}
          <div className="flex flex-col justify-between gap-3 border-t border-slate-100 bg-slate-50/70 px-6 py-5 sm:flex-row sm:items-center">
            <p className="text-sm text-slate-500">
              Showing {filteredPatients.length} of {patients.length} records
            </p>

            <button
              type="button"
              onClick={() => navigate("/admission-list")}
              className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-teal-700 transition hover:text-teal-900"
            >
              <ArrowLeft size={17} />
              Return to Admissions
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default DischargeList;
