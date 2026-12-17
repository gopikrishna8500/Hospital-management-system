
import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  AlertCircle,
  BedDouble,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Search,
  ShieldCheck,
  Stethoscope,
  UserRound,
  UserRoundCheck,
} from "lucide-react";

const AdmissionList = () => {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const storedData = JSON.parse(
        localStorage.getItem("admissions") || "[]"
      );

      setPatients(Array.isArray(storedData) ? storedData : []);
    } catch {
      setError("Unable to read admission records from local storage.");
      setPatients([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const filteredPatients = useMemo(() => {
    const keyword = search.toLowerCase().trim();

    if (!keyword) return patients;

    return patients.filter((patient) =>
      [
        patient.patientName,
        patient.roomNumber,
        patient.doctor,
        patient.id,
      ]
        .filter(Boolean)
        .some((value) =>
          String(value).toLowerCase().includes(keyword)
        )
    );
  }, [patients, search]);

  const stats = [
    {
      title: "Total Admissions",
      value: patients.length,
      description: "Patients registered",
      icon: UserRoundCheck,
      style: "bg-blue-50 text-blue-600",
    },
    {
      title: "Occupied Rooms",
      value: new Set(
        patients.map((patient) => patient.roomNumber).filter(Boolean)
      ).size,
      description: "Rooms assigned in this list",
      icon: BedDouble,
      style: "bg-teal-50 text-teal-600",
    },
    {
      title: "Assigned Doctors",
      value: new Set(
        patients.map((patient) => patient.doctor).filter(Boolean)
      ).size,
      description: "Doctors represented in this list",
      icon: Stethoscope,
      style: "bg-violet-50 text-violet-600",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 text-slate-800 sm:px-6 lg:px-8 lg:py-8">
      <div className="mx-auto max-w-7xl space-y-8">

        {/* Hero */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-3xl bg-linear-to-r from-slate-950 via-slate-900 to-teal-900 p-6 text-white shadow-xl sm:p-9"
        >
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-teal-400/10 blur-3xl" />

          <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-200">
                <Activity size={15} />
                MEDITRACK ADMINISTRATION
              </div>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Admitted Patients
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
                Monitor registered hospital admissions, assigned rooms,
                and attending doctors from one organized workspace.
              </p>
            </div>

            <div className="hidden h-24 w-24 items-center justify-center rounded-3xl border border-white/15 bg-white/10 md:flex">
              <ClipboardList size={48} className="text-teal-300" />
            </div>
          </div>
        </motion.section>

        {/* Error */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700"
            >
              <AlertCircle size={19} />
              {error}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      {item.title}
                    </p>
                    <h2 className="mt-2 text-3xl font-bold text-slate-900">
                      {item.value}
                    </h2>
                  </div>

                  <div className={`rounded-2xl p-3 ${item.style}`}>
                    <Icon size={25} />
                  </div>
                </div>

                <p className="mt-4 text-xs text-slate-400">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Patient Records */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 px-5 py-5 sm:px-7 md:flex-row md:items-center">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Patient Admission Records
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                View patient, room, and doctor details.
              </p>
            </div>

            <div className="relative w-full md:max-w-xs">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search patient, room, doctor..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10"
              />
            </div>
          </div>

          {loading ? (
            <div className="space-y-4 p-6">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-16 animate-pulse rounded-xl bg-slate-100"
                />
              ))}
            </div>
          ) : filteredPatients.length === 0 ? (
            <div className="px-5 py-16 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
                <BedDouble size={30} />
              </div>

              <h3 className="text-lg font-bold text-slate-800">
                {search
                  ? "No matching patients found"
                  : "No admission records found"}
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
                {search
                  ? "Try another patient name, room number, or doctor."
                  : "Patient admission records will appear here after registration."}
              </p>
            </div>
          ) : (
            <>
              {/* Desktop Table */}
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full min-w-162.5 text-left">
                  <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-6 py-4 font-semibold">Patient</th>
                      <th className="px-6 py-4 font-semibold">Room</th>
                      <th className="px-6 py-4 font-semibold">Attending Doctor</th>
                      <th className="px-6 py-4 text-center font-semibold">Action</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    <AnimatePresence>
                      {filteredPatients.map((patient) => (
                        <motion.tr
                          layout
                          key={patient.id}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="transition hover:bg-teal-50/40"
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                                <UserRound size={20} />
                              </div>

                              <div>
                                <p className="font-semibold text-slate-800">
                                  {patient.patientName || "Unnamed Patient"}
                                </p>
                                <p className="mt-1 text-xs text-slate-400">
                                  ID: {patient.id}
                                </p>
                              </div>
                            </div>
                          </td>

                          <td className="px-6 py-4">
                            <span className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-700">
                              <BedDouble size={15} />
                              {patient.roomNumber || "Not assigned"}
                            </span>
                          </td>

                          <td className="px-6 py-4 text-sm text-slate-600">
                            <div className="flex items-center gap-2">
                              <Stethoscope size={16} className="text-teal-600" />
                              {patient.doctor || "Not assigned"}
                            </div>
                          </td>

                          <td className="px-6 py-4 text-center">
                            <Link
                              to={`/discharge/${patient.id}`}
                              className="inline-flex items-center gap-2 rounded-xl bg-rose-50 px-4 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-100"
                            >
                              Discharge
                            </Link>
                          </td>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards */}
              <div className="grid grid-cols-1 gap-4 p-4 md:hidden">
                {filteredPatients.map((patient) => (
                  <motion.article
                    key={patient.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-slate-200 p-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
                        <UserRound size={22} />
                      </div>

                      <div className="min-w-0">
                        <h3 className="truncate font-bold text-slate-900">
                          {patient.patientName || "Unnamed Patient"}
                        </h3>
                        <p className="mt-1 text-xs text-slate-400">
                          ID: {patient.id}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 space-y-3 border-t border-slate-100 pt-4 text-sm">
                      <div className="flex items-center gap-2 text-slate-600">
                        <BedDouble size={17} className="text-blue-600" />
                        Room: {patient.roomNumber || "Not assigned"}
                      </div>

                      <div className="flex items-center gap-2 text-slate-600">
                        <Stethoscope size={17} className="text-teal-600" />
                        Doctor: {patient.doctor || "Not assigned"}
                      </div>
                    </div>

                    <Link
                      to={`/discharge/${patient.id}`}
                      className="mt-5 flex w-full items-center justify-center rounded-xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-600 transition hover:bg-rose-100"
                    >
                      Discharge Patient
                    </Link>
                  </motion.article>
                ))}
              </div>
            </>
          )}

          {!loading && patients.length > 0 && (
            <div className="border-t border-slate-100 bg-slate-50 px-5 py-4 text-xs text-slate-500 sm:px-7">
              Showing {filteredPatients.length} of {patients.length} admission records
            </div>
          )}
        </motion.section>

        {/* Privacy Notice */}
        <div className="flex items-start gap-3 rounded-2xl border border-teal-100 bg-teal-50/70 p-4">
          <ShieldCheck size={20} className="mt-0.5 shrink-0 text-teal-700" />
          <p className="text-sm leading-6 text-teal-900">
            <strong>Patient privacy:</strong> Access and manage admission
            information only through authorized hospital workflows.
          </p>
        </div>

      </div>
    </div>
  );
};

export default AdmissionList;
