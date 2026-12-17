
import React, { useState } from "react";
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
} from "lucide-react";

const DischargeForm = ({ patientId }) => {
  const [summary, setSummary] = useState("");
  const [billAmount, setBillAmount] = useState("");
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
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

  const validateForm = () => {
    const newErrors = {};

    if (!patientId) {
      newErrors.patientId = "Patient ID is required.";
    }

    if (!summary.trim()) {
      newErrors.summary = "Please enter the discharge summary.";
    } else if (summary.trim().length < 10) {
      newErrors.summary =
        "Please provide a more detailed discharge summary.";
    }

    if (billAmount === "") {
      newErrors.billAmount = "Please enter the final bill amount.";
    } else if (!Number.isFinite(Number(billAmount)) || Number(billAmount) < 0) {
      newErrors.billAmount = "Please enter a valid non-negative amount.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setShowConfirmation(true);
  };

  const confirmDischarge = () => {
    const dischargeInfo = {
      patientId,
      summary: summary.trim(),
      billAmount: Number(billAmount),
    };

    console.log("Discharge Info:", dischargeInfo);

    setShowConfirmation(false);
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setSummary("");
    setBillAmount("");
    setErrors({});
    setIsSubmitted(false);
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-teal-50/50 py-10 px-4 sm:px-6">

        <div className="max-w-5xl mx-auto">

          {/* Page Heading */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-teal-100 flex items-center justify-center">
                <Hospital size={25} className="text-teal-700" />
              </div>

              <div>
                <p className="text-sm font-semibold text-teal-600 tracking-wide">
                  MEDICAL RECORDS
                </p>

                <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
                  Patient Discharge
                </h1>
              </div>
            </div>

            <p className="text-gray-500 max-w-2xl leading-relaxed">
              Complete the discharge summary and review the final
              billing amount before confirming the patient's discharge.
            </p>
          </motion.div>

          {/* Success State */}
          <AnimatePresence>
            {isSubmitted && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                className="mb-6 bg-green-50 border border-green-200 rounded-2xl p-5 flex items-start gap-4"
              >
                <CheckCircle2
                  size={25}
                  className="text-green-600 shrink-0 mt-1"
                />

                <div className="flex-1">
                  <h3 className="font-bold text-green-800">
                    Form Submitted Successfully
                  </h3>

                  <p className="text-sm text-green-700 mt-1">
                    The discharge information was logged. Connect the
                    backend discharge API to update the patient's
                    actual discharge status.
                  </p>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-3 text-sm font-semibold text-green-800 underline underline-offset-4"
                  >
                    Enter Another Discharge
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Main Form Card */}
          {!isSubmitted && (
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="bg-white rounded-3xl shadow-xl shadow-slate-200/60 border border-gray-100 overflow-hidden"
            >

              {/* Card Header */}
              <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-teal-900 to-cyan-900 px-7 py-8 md:px-10">

                <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-400/10 rounded-full blur-3xl" />

                <div className="relative z-10 flex items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-cyan-200 text-sm font-semibold mb-3">
                      <ClipboardCheck size={18} />
                      Discharge Documentation
                    </div>

                    <h2 className="text-2xl md:text-3xl font-bold text-white">
                      Discharge Details
                    </h2>

                    <p className="text-teal-100 text-sm mt-2">
                      Complete all required information carefully.
                    </p>
                  </div>

                  <div className="hidden sm:flex w-16 h-16 rounded-2xl bg-white/10 border border-white/20 items-center justify-center">
                    <FileText size={32} className="text-cyan-200" />
                  </div>
                </div>
              </div>

              {/* Form Content */}
              <form onSubmit={handleSubmit} className="p-6 md:p-10">

                {/* Patient Information */}
                <div className="mb-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center">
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

                  <div className="max-w-xl">
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Patient ID
                      <span className="text-red-500 ml-1">*</span>
                    </label>

                    <div className="relative">
                      <UserRound
                        size={19}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <input
                        type="text"
                        value={patientId ?? ""}
                        disabled
                        placeholder="Patient ID unavailable"
                        className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 bg-slate-50 text-slate-700 font-semibold outline-none cursor-not-allowed"
                      />
                    </div>

                    {errors.patientId && (
                      <p className="text-red-500 text-sm mt-2">
                        {errors.patientId}
                      </p>
                    )}
                  </div>
                </div>

                <div className="border-t border-gray-100 mb-10" />

                {/* Discharge Summary */}
                <div className="mb-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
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

                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Summary and Instructions
                    <span className="text-red-500 ml-1">*</span>
                  </label>

                  <textarea
                    value={summary}
                    onChange={(e) => {
                      setSummary(e.target.value);

                      if (errors.summary) {
                        setErrors((prev) => ({
                          ...prev,
                          summary: "",
                        }));
                      }
                    }}
                    rows={7}
                    maxLength={5000}
                    placeholder="Enter diagnosis, treatment provided, patient's condition at discharge, medications, follow-up instructions, and other relevant clinical notes..."
                    className={`w-full px-5 py-4 rounded-xl border ${
                      errors.summary
                        ? "border-red-400 focus:ring-red-100"
                        : "border-gray-200 focus:border-teal-500 focus:ring-teal-100"
                    } focus:ring-4 outline-none transition resize-y text-slate-700 leading-relaxed`}
                    required
                  />

                  <div className="flex justify-between items-center mt-2">
                    {errors.summary ? (
                      <p className="text-red-500 text-sm">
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

                <div className="border-t border-gray-100 mb-10" />

                {/* Billing Details */}
                <div className="mb-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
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

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">

                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Final Bill Amount (INR)
                        <span className="text-red-500 ml-1">*</span>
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

                            if (errors.billAmount) {
                              setErrors((prev) => ({
                                ...prev,
                                billAmount: "",
                              }));
                            }
                          }}
                          placeholder="Enter final bill amount"
                          className={`w-full pl-12 pr-4 py-3.5 rounded-xl border ${
                            errors.billAmount
                              ? "border-red-400 focus:ring-red-100"
                              : "border-gray-200 focus:border-teal-500 focus:ring-teal-100"
                          } focus:ring-4 outline-none transition text-slate-700`}
                          required
                        />
                      </div>

                      {errors.billAmount && (
                        <p className="text-red-500 text-sm mt-2">
                          {errors.billAmount}
                        </p>
                      )}
                    </div>

                    <div className="bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-100 rounded-xl p-5">
                      <p className="text-sm text-gray-500 mb-2">
                        Amount to be recorded
                      </p>

                      <p className="text-2xl font-bold text-teal-800">
                        {formatCurrency(billAmount)}
                      </p>
                    </div>

                  </div>
                </div>

                {/* Important Notice */}
                <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-50 border border-amber-200 mb-8">
                  <AlertCircle
                    size={21}
                    className="text-amber-600 shrink-0 mt-0.5"
                  />

                  <p className="text-sm text-amber-800 leading-relaxed">
                    Please verify the patient ID, clinical summary,
                    and final bill amount before confirming. This
                    form currently logs the information locally in
                    the browser console; it does not update the
                    hospital database.
                  </p>
                </div>

                {/* Submit Actions */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">

                  <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-gray-200 text-slate-700 font-semibold hover:bg-gray-50 transition"
                  >
                    <ArrowLeft size={18} />
                    Go Back
                  </button>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 text-white font-bold shadow-lg shadow-red-200 hover:from-red-700 hover:to-rose-700 hover:-translate-y-1 transition-all duration-300"
                  >
                    <ClipboardCheck size={19} />
                    Review Discharge
                  </button>

                </div>

              </form>
            </motion.div>
          )}

          {/* Security Footer */}
          <div className="flex items-center justify-center gap-2 mt-7 text-gray-400 text-xs">
            <ShieldCheck size={16} />
            <span>
              Verify all discharge information before final submission.
            </span>
          </div>

        </div>
      </div>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {showConfirmation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setShowConfirmation(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-7"
            >
              <div className="flex justify-between items-center mb-6">
                <div className="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center">
                  <AlertCircle size={28} className="text-red-600" />
                </div>

                <button
                  type="button"
                  onClick={() => setShowConfirmation(false)}
                  className="w-9 h-9 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-500"
                  aria-label="Close confirmation"
                >
                  <X size={20} />
                </button>
              </div>

              <h3 className="text-2xl font-bold text-slate-900 mb-3">
                Review Discharge Details
              </h3>

              <p className="text-gray-500 leading-relaxed mb-6">
                Are you sure you want to submit the discharge
                information for patient{" "}
                <strong className="text-slate-800">{patientId}</strong>?
              </p>

              <div className="bg-slate-50 rounded-xl p-4 mb-6 space-y-3">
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

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => setShowConfirmation(false)}
                  className="flex-1 px-5 py-3 rounded-xl border border-gray-200 text-slate-700 font-semibold hover:bg-gray-50 transition"
                >
                  Review Again
                </button>

                <button
                  type="button"
                  onClick={confirmDischarge}
                  className="flex-1 px-5 py-3 rounded-xl bg-red-600 text-white font-bold hover:bg-red-700 transition"
                >
                  Confirm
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
