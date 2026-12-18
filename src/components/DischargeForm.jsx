
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  IndianRupee,
  UserRound,
  ClipboardCheck,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  ArrowLeft,
  Hospital,
  Receipt,
  X,
  BedDouble,
  Stethoscope,
  Building2,
} from "lucide-react";

const DischargeForm = ({ patientId: suppliedPatientId }) => {
  const { id: routePatientId } = useParams();
  const navigate = useNavigate();

  const patientId = routePatientId || suppliedPatientId;

  const [summary, setSummary] = useState("");
  const [billAmount, setBillAmount] = useState("");
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [errors, setErrors] = useState({});

  const formatCurrency = (amount) => {
    if (amount === "" || amount === null || amount === undefined) {
      return "₹0.00";
    }

    return Number(amount).toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 2,
    });
  };

  // FIND THE ADMITTED PATIENT
  const getAdmissions = () => {
    try {
      const data = JSON.parse(
        localStorage.getItem("admissions") || "[]"
      );

      return Array.isArray(data) ? data : [];
    } catch (error) {
      console.error("Unable to read admissions:", error);
      return [];
    }
  };

  const admittedPatient = getAdmissions().find(
    (patient) => String(patient.id) === String(patientId)
  );

  // VALIDATION
  const validateForm = () => {
    const newErrors = {};

    if (!patientId) {
      newErrors.patientId = "Patient ID is required.";
    }

    if (!admittedPatient) {
      newErrors.patientId =
        "Admission record not found. Please return to the Admission List.";
    }

    if (!summary.trim()) {
      newErrors.summary = "Please enter the discharge summary.";
    } else if (summary.trim().length < 10) {
      newErrors.summary =
        "Please provide a more detailed discharge summary.";
    }

    if (billAmount === "") {
      newErrors.billAmount =
        "Please enter the final bill amount.";
    } else if (
      !Number.isFinite(Number(billAmount)) ||
      Number(billAmount) < 0
    ) {
      newErrors.billAmount =
        "Please enter a valid non-negative amount.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // OPEN CONFIRMATION
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setShowConfirmation(true);
  };

  // SAVE DISCHARGE INFORMATION
  const confirmDischarge = () => {
    try {
      const admissions = getAdmissions();

      const patient = admissions.find(
        (item) => String(item.id) === String(patientId)
      );

      if (!patient) {
        setShowConfirmation(false);
        setErrors((prev) => ({
          ...prev,
          patientId: "Patient admission record could not be found.",
        }));
        return;
      }

      const now = new Date();

      const dischargeInfo = {
        id: patient.id,
        patientId: patient.id,

        patientName:
          patient.patientName ||
          patient.patient_name ||
          patient.name ||
          "Not available",

        roomNumber:
          patient.roomNumber ||
          patient.room_number ||
          patient.bed_number ||
          "Not assigned",

        doctor:
          patient.doctor ||
          patient.doctor_name ||
          "Not assigned",

        department:
          patient.department ||
          patient.department_name ||
          "Not available",

        summary: summary.trim(),
        billAmount: Number(billAmount),

        dischargeDate: now.toLocaleDateString("en-IN"),
        dischargeDateISO: now.toISOString(),

        status: "Discharged",
      };

      // GET EXISTING DISCHARGE RECORDS
      let existingDischarges = [];

      try {
        const storedDischarges = JSON.parse(
          localStorage.getItem("dischargedPatients") || "[]"
        );

        existingDischarges = Array.isArray(storedDischarges)
          ? storedDischarges
          : [];
      } catch {
        existingDischarges = [];
      }

      // AVOID DUPLICATE DISCHARGE RECORDS
      const updatedDischarges = [
        dischargeInfo,
        ...existingDischarges.filter(
          (item) =>
            String(item.id ?? item.patientId) !==
            String(patientId)
        ),
      ];

      // SAVE DISCHARGED PATIENT
      localStorage.setItem(
        "dischargedPatients",
        JSON.stringify(updatedDischarges)
      );

      // REMOVE PATIENT FROM ACTIVE ADMISSIONS
      const updatedAdmissions = admissions.filter(
        (item) => String(item.id) !== String(patientId)
      );

      localStorage.setItem(
        "admissions",
        JSON.stringify(updatedAdmissions)
      );

      setShowConfirmation(false);

      // OPEN DISCHARGE LIST
      navigate("/discharge-list", { replace: true });
    } catch (error) {
      console.error("Discharge saving error:", error);

      setShowConfirmation(false);

      setErrors((prev) => ({
        ...prev,
        save: "Unable to save discharge details. Please try again.",
      }));
    }
  };

  return (
    <>
      <div className="min-h-screen bg-linear-to-br from-slate-50 via-white to-teal-50/50 px-4 py-10 sm:px-6">
        <div className="mx-auto max-w-5xl">

          {/* PAGE HEADING */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-100">
                <Hospital size={25} className="text-teal-700" />
              </div>

              <div>
                <p className="text-sm font-semibold tracking-wide text-teal-600">
                  MEDICAL RECORDS
                </p>

                <h1 className="text-2xl font-bold text-slate-900 md:text-3xl">
                  Patient Discharge
                </h1>
              </div>
            </div>

            <p className="max-w-2xl leading-relaxed text-gray-500">
              Complete the discharge summary and review the final
              billing amount before confirming the patient's discharge.
            </p>
          </motion.div>

          {/* ERROR MESSAGE */}
          <AnimatePresence>
            {(errors.save || errors.patientId) && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mb-6 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
              >
                <AlertCircle size={20} />
                {errors.save || errors.patientId}
              </motion.div>
            )}
          </AnimatePresence>

          {/* MAIN FORM */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-xl shadow-slate-200/60"
          >

            {/* CARD HEADER */}
            <div className="relative overflow-hidden bg-linear-to-r from-slate-900 via-teal-900 to-cyan-900 px-7 py-8 md:px-10">
              <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />

              <div className="relative z-10 flex items-center justify-between gap-4">
                <div>
                  <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-cyan-200">
                    <ClipboardCheck size={18} />
                    Discharge Documentation
                  </div>

                  <h2 className="text-2xl font-bold text-white md:text-3xl">
                    Discharge Details
                  </h2>

                  <p className="mt-2 text-sm text-teal-100">
                    Complete all required information carefully.
                  </p>
                </div>

                <div className="hidden h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 sm:flex">
                  <FileText size={32} className="text-cyan-200" />
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-6 md:p-10">

              {/* PATIENT INFORMATION */}
              <div className="mb-10">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50">
                    <UserRound size={21} className="text-teal-600" />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      Patient Information
                    </h3>

                    <p className="text-sm text-gray-500">
                      Verify the patient identification.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Patient ID
                    </label>

                    <input
                      type="text"
                      value={patientId || ""}
                      disabled
                      className="w-full cursor-not-allowed rounded-xl border border-gray-200 bg-slate-50 px-4 py-3.5 font-semibold text-slate-700 outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Patient Name
                    </label>

                    <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-slate-50 px-4 py-3.5">
                      <UserRound size={18} className="text-teal-600" />

                      <span className="font-semibold text-slate-700">
                        {admittedPatient?.patientName ||
                          admittedPatient?.patient_name ||
                          admittedPatient?.name ||
                          "Not available"}
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Room / Bed Number
                    </label>

                    <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-slate-50 px-4 py-3.5">
                      <BedDouble size={18} className="text-blue-600" />

                      <span className="font-semibold text-slate-700">
                        {admittedPatient?.roomNumber ||
                          admittedPatient?.room_number ||
                          admittedPatient?.bed_number ||
                          "Not assigned"}
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Attending Doctor
                    </label>

                    <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-slate-50 px-4 py-3.5">
                      <Stethoscope size={18} className="text-teal-600" />

                      <span className="font-semibold text-slate-700">
                        {admittedPatient?.doctor ||
                          admittedPatient?.doctor_name ||
                          "Not assigned"}
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Department
                    </label>

                    <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-slate-50 px-4 py-3.5">
                      <Building2 size={18} className="text-violet-600" />

                      <span className="font-semibold text-slate-700">
                        {admittedPatient?.department ||
                          admittedPatient?.department_name ||
                          "Not available"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-10 border-t border-gray-100" />

              {/* DISCHARGE SUMMARY */}
              <div className="mb-10">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50">
                    <FileText size={21} className="text-blue-600" />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      Discharge Summary
                    </h3>

                    <p className="text-sm text-gray-500">
                      Enter the relevant clinical discharge notes.
                    </p>
                  </div>
                </div>

                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Summary and Instructions
                  <span className="ml-1 text-red-500">*</span>
                </label>

                <textarea
                  value={summary}
                  onChange={(e) => {
                    setSummary(e.target.value);

                    setErrors((prev) => ({
                      ...prev,
                      summary: "",
                      save: "",
                    }));
                  }}
                  rows={7}
                  maxLength={5000}
                  placeholder="Enter diagnosis, treatment provided, patient's condition at discharge, medications, follow-up instructions, and other relevant clinical notes..."
                  className={`w-full resize-y rounded-xl border px-5 py-4 leading-relaxed text-slate-700 outline-none transition focus:ring-4 ${
                    errors.summary
                      ? "border-red-400 focus:ring-red-100"
                      : "border-gray-200 focus:border-teal-500 focus:ring-teal-100"
                  }`}
                  required
                />

                <div className="mt-2 flex items-center justify-between">
                  {errors.summary ? (
                    <p className="text-sm text-red-500">
                      {errors.summary}
                    </p>
                  ) : (
                    <p className="text-xs text-gray-400">
                      Provide accurate and complete discharge documentation.
                    </p>
                  )}

                  <span className="text-xs text-gray-400">
                    {summary.length}/5000
                  </span>
                </div>
              </div>

              <div className="mb-10 border-t border-gray-100" />

              {/* BILLING DETAILS */}
              <div className="mb-10">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50">
                    <Receipt size={21} className="text-emerald-600" />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      Final Billing Details
                    </h3>

                    <p className="text-sm text-gray-500">
                      Enter the final amount for the patient's stay.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 items-end gap-6 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Final Bill Amount (INR)
                      <span className="ml-1 text-red-500">*</span>
                    </label>

                    <div className="relative">
                      <IndianRupee
                        size={19}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={billAmount}
                        onChange={(e) => {
                          setBillAmount(e.target.value);

                          setErrors((prev) => ({
                            ...prev,
                            billAmount: "",
                            save: "",
                          }));
                        }}
                        placeholder="Enter final bill amount"
                        className={`w-full rounded-xl border py-3.5 pl-12 pr-4 text-slate-700 outline-none transition focus:ring-4 ${
                          errors.billAmount
                            ? "border-red-400 focus:ring-red-100"
                            : "border-gray-200 focus:border-teal-500 focus:ring-teal-100"
                        }`}
                        required
                      />
                    </div>

                    {errors.billAmount && (
                      <p className="mt-2 text-sm text-red-500">
                        {errors.billAmount}
                      </p>
                    )}
                  </div>

                  <div className="rounded-xl border border-teal-100 bg-linear-to-r from-teal-50 to-cyan-50 p-5">
                    <p className="mb-2 text-sm text-gray-500">
                      Amount to be recorded
                    </p>

                    <p className="text-2xl font-bold text-teal-800">
                      {formatCurrency(billAmount)}
                    </p>
                  </div>
                </div>
              </div>

              {/* IMPORTANT NOTICE */}
              <div className="mb-8 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
                <AlertCircle
                  size={21}
                  className="mt-0.5 shrink-0 text-amber-600"
                />

                <p className="text-sm leading-relaxed text-amber-800">
                  Please verify the patient ID, clinical summary,
                  and final bill amount before confirming. Confirming
                  will move this patient from the active admission list
                  to the discharge list in this browser.
                </p>
              </div>

              {/* ACTION BUTTONS */}
              <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
                <button
                  type="button"
                  onClick={() => navigate("/admission-list")}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 px-6 py-3.5 font-semibold text-slate-700 transition hover:bg-gray-50 sm:w-auto"
                >
                  <ArrowLeft size={18} />
                  Back to Admissions
                </button>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-linear-to-r from-red-600 to-rose-600 px-8 py-3.5 font-bold text-white shadow-lg shadow-red-200 transition-all duration-300 hover:-translate-y-1 hover:from-red-700 hover:to-rose-700 sm:w-auto"
                >
                  <ClipboardCheck size={19} />
                  Review Discharge
                </button>
              </div>
            </form>
          </motion.div>

          {/* SECURITY FOOTER */}
          <div className="mt-7 flex items-center justify-center gap-2 text-xs text-gray-400">
            <ShieldCheck size={16} />
            <span>
              Verify all discharge information before final submission.
            </span>
          </div>
        </div>
      </div>

      {/* CONFIRMATION MODAL */}
      <AnimatePresence>
        {showConfirmation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
            onClick={() => setShowConfirmation(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl"
            >
              <div className="mb-6 flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50">
                  <AlertCircle size={28} className="text-red-600" />
                </div>

                <button
                  type="button"
                  onClick={() => setShowConfirmation(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100"
                  aria-label="Close confirmation"
                >
                  <X size={20} />
                </button>
              </div>

              <h3 className="mb-3 text-2xl font-bold text-slate-900">
                Confirm Patient Discharge
              </h3>

              <p className="mb-6 leading-relaxed text-gray-500">
                Are you sure you want to discharge patient{" "}
                <strong className="text-slate-800">
                  {patientId}
                </strong>
                ?
              </p>

              <div className="mb-6 space-y-3 rounded-xl bg-slate-50 p-4">
                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-gray-500">Patient Name</span>
                  <span className="font-semibold text-slate-800">
                    {admittedPatient?.patientName ||
                      admittedPatient?.patient_name ||
                      admittedPatient?.name ||
                      "Not available"}
                  </span>
                </div>

                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-gray-500">Patient ID</span>
                  <span className="font-semibold text-slate-800">
                    {patientId}
                  </span>
                </div>

                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-gray-500">Final Bill</span>
                  <span className="font-bold text-teal-700">
                    {formatCurrency(billAmount)}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setShowConfirmation(false)}
                  className="flex-1 rounded-xl border border-gray-200 px-5 py-3 font-semibold text-slate-700 transition hover:bg-gray-50"
                >
                  Review Again
                </button>

                <button
                  type="button"
                  onClick={confirmDischarge}
                  className="flex-1 rounded-xl bg-red-600 px-5 py-3 font-bold text-white transition hover:bg-red-700"
                >
                  Confirm Discharge
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default DischargeForm;
