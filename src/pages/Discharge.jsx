
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  UserRound,
  CalendarDays,
  FileText,
  ShieldCheck,
  AlertTriangle,
  ArrowLeft,
  LogOut,
  CheckCircle2,
} from "lucide-react";

const Discharge = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isDischarging, setIsDischarging] = useState(false);
  const [error, setError] = useState("");

  // LOAD PATIENT DETAILS
  useEffect(() => {
    try {
      const admissions =
        JSON.parse(localStorage.getItem("admissions")) || [];

      const foundPatient = admissions.find(
        (p) => p.id === Number(id)
      );

      if (!foundPatient) {
        setError("Patient not found in the admission records.");
        setPatient(null);
      } else {
        setPatient(foundPatient);
      }
    } catch (err) {
      console.error("Error loading patient:", err);
      setError("Unable to load patient information.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  // HANDLE PATIENT DISCHARGE
  const handleDischarge = () => {
    if (!patient) {
      alert("Patient not found");
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to discharge ${patient.patient_name || patient.name || "this patient"}?`
    );

    if (!confirmed) {
      return;
    }

    setIsDischarging(true);

    try {
      const admissions =
        JSON.parse(localStorage.getItem("admissions")) || [];

      const currentPatient = admissions.find(
        (p) => p.id === Number(id)
      );

      if (!currentPatient) {
        alert("Patient not found");
        setIsDischarging(false);
        return;
      }

      const discharged =
        JSON.parse(localStorage.getItem("dischargedPatients")) || [];

      const dischargedPatient = {
        ...currentPatient,
        dischargeDate: new Date().toLocaleDateString(),
      };

      discharged.push(dischargedPatient);

      localStorage.setItem(
        "dischargedPatients",
        JSON.stringify(discharged)
      );

      const remainingPatients = admissions.filter(
        (p) => p.id !== Number(id)
      );

      localStorage.setItem(
        "admissions",
        JSON.stringify(remainingPatients)
      );

      alert("Patient Discharged Successfully!");

      navigate("/discharge-list");
    } catch (err) {
      console.error("Discharge error:", err);
      alert("Something went wrong while discharging the patient.");
      setIsDischarging(false);
    }
  };

  // LOADING SCREEN
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-teal-100 border-t-teal-600"></div>
          <p className="mt-4 font-medium text-slate-600">
            Loading patient information...
          </p>
        </div>
      </div>
    );
  }

  // PATIENT NOT FOUND
  if (error || !patient) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-lg rounded-3xl border border-slate-100 bg-white p-10 text-center shadow-xl"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-600">
            <AlertTriangle size={32} />
          </div>

          <h2 className="mt-6 text-2xl font-bold text-slate-900">
            Patient Not Found
          </h2>

          <p className="mt-3 text-slate-500">
            {error || "The requested patient could not be found."}
          </p>

          <button
            type="button"
            onClick={() => navigate("/admission-list")}
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-teal-700 px-6 py-3 font-semibold text-white transition hover:bg-teal-800"
          >
            <ArrowLeft size={18} />
            Back to Admissions
          </button>
        </motion.div>
      </div>
    );
  }

  const patientName =
    patient.patient_name || patient.name || "Patient";

  return (
    <div className="min-h-screen bg-slate-50 pb-12">

      {/* PAGE HEADER */}
      <div className="relative overflow-hidden bg-linear-to-r from-slate-950 via-slate-900 to-teal-950">
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-teal-500/10 blur-3xl"></div>
        <div className="absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl"></div>

        <div className="relative mx-auto max-w-7xl px-6 py-12 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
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
                  <ShieldCheck size={16} />
                  Hospital Administration
                </div>

                <h1 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
                  Patient Discharge
                </h1>

                <p className="mt-3 max-w-xl text-sm leading-7 text-slate-300 md:text-base">
                  Review patient information and complete the hospital
                  discharge process.
                </p>
              </div>

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-teal-300 shadow-lg">
                <LogOut size={30} />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="mx-auto -mt-5 max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-3">

          {/* PATIENT INFORMATION */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-xl lg:col-span-2"
          >
            <div className="border-b border-slate-100 px-7 py-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <UserRound size={23} />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    Patient Information
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Verify the details before discharge.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-7">
              <div className="mb-7 flex flex-col gap-4 rounded-2xl bg-linear-to-r from-teal-50 to-cyan-50 p-6 sm:flex-row sm:items-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-teal-700 shadow-sm">
                  <UserRound size={32} />
                </div>

                <div>
                  <p className="text-sm font-medium text-teal-700">
                    Admitted Patient
                  </p>
                  <h3 className="mt-1 text-2xl font-bold text-slate-900">
                    {patientName}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Patient ID: #{patient.id}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Patient ID
                  </p>
                  <p className="mt-2 font-semibold text-slate-800">
                    #{patient.id}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Patient Name
                  </p>
                  <p className="mt-2 font-semibold text-slate-800">
                    {patientName}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Department
                  </p>
                  <p className="mt-2 font-semibold text-slate-800">
                    {patient.department || patient.department_name || "Not available"}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Assigned Doctor
                  </p>
                  <p className="mt-2 font-semibold text-slate-800">
                    {patient.doctor_name || patient.doctor || "Not available"}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Room / Bed Number
                  </p>
                  <p className="mt-2 font-semibold text-slate-800">
                    {patient.room_number || patient.bed_number || "Not available"}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Admission Date
                  </p>
                  <p className="mt-2 flex items-center gap-2 font-semibold text-slate-800">
                    <CalendarDays size={16} className="text-teal-600" />
                    {patient.admissionDate ||
                      patient.admission_date ||
                      "Not available"}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Mobile Number
                  </p>
                  <p className="mt-2 font-semibold text-slate-800">
                    {patient.mobile || patient.phone || "Not available"}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Email Address
                  </p>
                  <p className="mt-2 break-all font-semibold text-slate-800">
                    {patient.email || "Not available"}
                  </p>
                </div>

              </div>

              {patient.reason && (
                <div className="mt-7 rounded-2xl border border-slate-100 bg-slate-50 p-5">
                  <div className="flex items-center gap-2 text-slate-500">
                    <FileText size={17} />
                    <span className="text-xs font-semibold uppercase tracking-wider">
                      Admission Reason
                    </span>
                  </div>

                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    {patient.reason}
                  </p>
                </div>
              )}
            </div>
          </motion.div>

          {/* DISCHARGE ACTION */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="h-fit overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-xl"
          >
            <div className="border-b border-slate-100 px-6 py-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
                  <LogOut size={22} />
                </div>

                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Discharge Action
                  </h2>
                  <p className="text-sm text-slate-500">
                    Complete the process
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-5 p-6">
              <div className="rounded-2xl border border-amber-100 bg-amber-50 p-5">
                <div className="flex items-start gap-3">
                  <AlertTriangle
                    size={21}
                    className="mt-0.5 shrink-0 text-amber-600"
                  />

                  <div>
                    <h3 className="font-bold text-amber-900">
                      Important Notice
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-amber-800">
                      Please verify the patient information before
                      confirming discharge.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4">
                  <span className="text-sm text-slate-500">
                    Patient ID
                  </span>
                  <span className="font-bold text-slate-800">
                    #{patient.id}
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4">
                  <span className="text-sm text-slate-500">
                    Discharge Date
                  </span>
                  <span className="font-bold text-slate-800">
                    {new Date().toLocaleDateString("en-IN")}
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4">
                  <span className="text-sm text-slate-500">
                    Status
                  </span>
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-700">
                    Awaiting Discharge
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleDischarge}
                disabled={isDischarging}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-red-600 to-rose-600 px-5 py-4 font-bold text-white shadow-lg shadow-red-100 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isDischarging ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white"></span>
                    Processing...
                  </>
                ) : (
                  <>
                    <CheckCircle2 size={20} />
                    Confirm Discharge
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => navigate("/admission-list")}
                className="w-full rounded-xl border border-slate-200 px-5 py-3 font-semibold text-slate-600 transition hover:border-teal-300 hover:bg-teal-50 hover:text-teal-700"
              >
                Cancel
              </button>

              <p className="text-center text-xs leading-5 text-slate-400">
                The patient will be moved from active admissions to
                discharged patient records.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Discharge;
