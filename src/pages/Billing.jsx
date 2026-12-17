// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   Receipt,
//   User,
//   IndianRupee,
//   FileText,
//   ArrowLeft,
//   Loader2,
//   CheckCircle,
//   AlertCircle,
// } from "lucide-react";
// import API from "../api";

// const Billing = () => {
//   const navigate = useNavigate();

//   // ================================
//   // STATES
//   // ================================
//   const [patients, setPatients] = useState([]);
//   const [selectedPatient, setSelectedPatient] = useState("");
//   const [amount, setAmount] = useState("");

//   const [loadingPatients, setLoadingPatients] = useState(true);
//   const [generating, setGenerating] = useState(false);

//   const [message, setMessage] = useState("");
//   const [error, setError] = useState("");

//   // ================================
//   // FETCH PATIENTS
//   // ================================
//   useEffect(() => {
//     fetchPatients();
//   }, []);

//   const fetchPatients = async () => {
//     try {
//       setLoadingPatients(true);
//       setError("");

//       const response = await API.get("/patients");

//       const patientData = response.data?.data || [];

//       setPatients(patientData);
//     } catch (err) {
//       console.error(
//         "Error fetching patients:",
//         err.response?.data || err.message
//       );

//       setError("Unable to load patients. Please try again.");
//     } finally {
//       setLoadingPatients(false);
//     }
//   };

//   // ================================
//   // SELECTED PATIENT
//   // ================================
//   const selectedPatientData = patients.find(
//     (patient) => patient.id === Number(selectedPatient)
//   );

//   // ================================
//   // FORMAT CURRENCY
//   // ================================
//   const formatCurrency = (value) => {
//     if (!value) return "₹0.00";

//     return `₹${Number(value).toLocaleString("en-IN", {
//       minimumFractionDigits: 2,
//       maximumFractionDigits: 2,
//     })}`;
//   };

//   // ================================
//   // GENERATE INVOICE
//   // ================================
//   const generateInvoice = async () => {
//     setMessage("");
//     setError("");

//     if (!selectedPatient) {
//       setError("Please select a patient.");
//       return;
//     }

//     if (!amount) {
//       setError("Please enter the billing amount.");
//       return;
//     }

//     if (Number(amount) <= 0) {
//       setError("Amount must be greater than ₹0.");
//       return;
//     }

//     if (!selectedPatientData) {
//       setError("Selected patient could not be found.");
//       return;
//     }

//     try {
//       setGenerating(true);

//       const patientName =
//         `${selectedPatientData.first_name || ""} ${selectedPatientData.last_name || ""
//           }`.trim();

//       const response = await API.post("/billing", {
//         patient_id: selectedPatientData.id,
//         patient_name: patientName,
//         amount: Number(amount),
//       });

//       console.log(
//         "Invoice Created:",
//         response.data
//       );

//       setMessage(
//         "Invoice generated successfully!"
//       );

//       setSelectedPatient("");
//       setAmount("");

//       // Go directly to invoice list
//       navigate("/billing-list");

//     } catch (err) {
//       console.error(
//         "Billing error:",
//         err.response?.data || err.message
//       );

//       setError(
//         err.response?.data?.message ||
//         "Failed to generate invoice. Please try again."
//       );

//     } finally {
//       setGenerating(false);
//     }
//   };

//   // ================================
//   // RESET FORM
//   // ================================
//   const resetForm = () => {
//     setSelectedPatient("");
//     setAmount("");
//     setMessage("");
//     setError("");
//   };

//   // ================================
//   // UI
//   // ================================
//   return (
//     <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8">

//       {/* =================================
//           PAGE HEADER
//       ================================== */}
//       <div className="max-w-6xl mx-auto mb-6">
//         <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

//           <div>
//             <div className="flex items-center gap-3">
//               <div className="bg-teal-600 p-3 rounded-xl shadow-sm">
//                 <Receipt className="w-6 h-6 text-white" />
//               </div>

//               <div>
//                 <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
//                   Billing
//                 </h1>

//                 <p className="text-gray-500 text-sm mt-1">
//                   Create and manage patient invoices
//                 </p>
//               </div>
//             </div>
//           </div>

//           <button
//             onClick={() => navigate("/billing-list")}
//             className="inline-flex items-center justify-center gap-2 bg-white border border-gray-200 text-gray-700 px-4 py-2.5 rounded-lg hover:bg-gray-50 transition shadow-sm"
//           >
//             <FileText className="w-4 h-4" />
//             View Invoices
//           </button>

//         </div>
//       </div>

//       {/* =================================
//           MAIN CONTENT
//       ================================== */}
//       <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">

//         {/* =================================
//             BILLING FORM
//         ================================== */}
//         <div className="lg:col-span-2">

//           <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

//             {/* Card Header */}
//             <div className="px-6 py-5 border-b border-gray-100">
//               <h2 className="text-lg font-semibold text-gray-800">
//                 Create New Invoice
//               </h2>

//               <p className="text-sm text-gray-500 mt-1">
//                 Select a patient and enter the billing amount.
//               </p>
//             </div>

//             {/* Form */}
//             <div className="p-6">

//               {/* SUCCESS MESSAGE */}
//               {message && (
//                 <div className="mb-5 flex items-center gap-3 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
//                   <CheckCircle className="w-5 h-5 shrink-0" />

//                   <span className="text-sm font-medium">
//                     {message}
//                   </span>
//                 </div>
//               )}

//               {/* ERROR MESSAGE */}
//               {error && (
//                 <div className="mb-5 flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
//                   <AlertCircle className="w-5 h-5 shrink-0" />

//                   <span className="text-sm font-medium">
//                     {error}
//                   </span>
//                 </div>
//               )}

//               {/* PATIENT SELECT */}
//               <div className="mb-6">

//                 <label className="block text-sm font-semibold text-gray-700 mb-2">
//                   Patient
//                 </label>

//                 <div className="relative">

//                   <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />

//                   <select
//                     value={selectedPatient}
//                     onChange={(e) => {
//                       setSelectedPatient(e.target.value);
//                       setError("");
//                       setMessage("");
//                     }}
//                     disabled={loadingPatients || generating}
//                     className="w-full appearance-none border border-gray-300 rounded-xl pl-11 pr-4 py-3 text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
//                   >
//                     <option value="">
//                       {loadingPatients
//                         ? "Loading patients..."
//                         : patients.length === 0
//                           ? "No patients available"
//                           : "Select a patient"}
//                     </option>

//                     {patients.map((patient) => (
//                       <option
//                         key={patient.id}
//                         value={patient.id}
//                       >
//                         {patient.first_name} {patient.last_name}
//                       </option>
//                     ))}
//                   </select>

//                 </div>

//                 {!loadingPatients && patients.length === 0 && (
//                   <button
//                     onClick={fetchPatients}
//                     className="text-sm text-teal-600 hover:text-teal-700 mt-2"
//                   >
//                     Try loading patients again
//                   </button>
//                 )}
//               </div>

//               {/* SELECTED PATIENT INFO */}
//               {selectedPatientData && (
//                 <div className="mb-6 bg-teal-50 border border-teal-100 rounded-xl p-4">

//                   <div className="flex items-center gap-3 mb-3">

//                     <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center">
//                       <User className="w-5 h-5 text-white" />
//                     </div>

//                     <div>
//                       <p className="font-semibold text-gray-800">
//                         {selectedPatientData.first_name}{" "}
//                         {selectedPatientData.last_name}
//                       </p>

//                       <p className="text-xs text-gray-500">
//                         Patient ID: #{selectedPatientData.id}
//                       </p>
//                     </div>

//                   </div>

//                   <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">

//                     {selectedPatientData.age && (
//                       <div>
//                         <p className="text-gray-500">
//                           Age
//                         </p>

//                         <p className="font-medium text-gray-800">
//                           {selectedPatientData.age}
//                         </p>
//                       </div>
//                     )}

//                     {selectedPatientData.gender && (
//                       <div>
//                         <p className="text-gray-500">
//                           Gender
//                         </p>

//                         <p className="font-medium text-gray-800">
//                           {selectedPatientData.gender}
//                         </p>
//                       </div>
//                     )}

//                     {selectedPatientData.department && (
//                       <div>
//                         <p className="text-gray-500">
//                           Department
//                         </p>

//                         <p className="font-medium text-gray-800">
//                           {selectedPatientData.department}
//                         </p>
//                       </div>
//                     )}

//                   </div>
//                 </div>
//               )}

//               {/* AMOUNT */}
//               <div className="mb-6">

//                 <label className="block text-sm font-semibold text-gray-700 mb-2">
//                   Billing Amount
//                 </label>

//                 <div className="relative">

//                   <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />

//                   <input
//                     type="number"
//                     min="0"
//                     step="0.01"
//                     placeholder="Enter amount"
//                     value={amount}
//                     onChange={(e) => {
//                       setAmount(e.target.value);
//                       setError("");
//                       setMessage("");
//                     }}
//                     disabled={generating}
//                     className="w-full border border-gray-300 rounded-xl pl-11 pr-4 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 disabled:bg-gray-100"
//                   />

//                 </div>

//                 <p className="text-xs text-gray-500 mt-2">
//                   Enter the total amount to be billed to the patient.
//                 </p>

//               </div>

//               {/* BUTTONS */}
//               <div className="flex flex-col sm:flex-row gap-3">

//                 <button
//                   onClick={generateInvoice}
//                   disabled={generating || loadingPatients}
//                   className="flex-1 flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 disabled:bg-gray-400 text-white font-semibold py-3 px-5 rounded-xl transition"
//                 >
//                   {generating ? (
//                     <>
//                       <Loader2 className="w-5 h-5 animate-spin" />
//                       Generating...
//                     </>
//                   ) : (
//                     <>
//                       <Receipt className="w-5 h-5" />
//                       Generate Invoice
//                     </>
//                   )}
//                 </button>

//                 <button
//                   onClick={resetForm}
//                   disabled={generating}
//                   className="sm:w-32 border border-gray-300 text-gray-700 font-semibold py-3 px-5 rounded-xl hover:bg-gray-50 transition disabled:opacity-50"
//                 >
//                   Reset
//                 </button>

//               </div>

//             </div>
//           </div>
//         </div>

//         {/* =================================
//             INVOICE PREVIEW
//         ================================== */}
//         <div>

//           <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

//             {/* Preview Header */}
//             <div className="bg-teal-600 px-6 py-5 text-white">

//               <div className="flex items-center gap-3">
//                 <Receipt className="w-6 h-6" />

//                 <div>
//                   <h2 className="font-semibold">
//                     Invoice Preview
//                   </h2>

//                   <p className="text-teal-100 text-xs mt-1">
//                     Review billing details
//                   </p>
//                 </div>
//               </div>

//             </div>

//             {/* Preview */}
//             <div className="p-6">

//               {/* Patient */}
//               <div className="mb-6">

//                 <p className="text-xs uppercase tracking-wide text-gray-400 mb-2">
//                   Patient
//                 </p>

//                 {selectedPatientData ? (
//                   <div>
//                     <p className="font-semibold text-gray-800">
//                       {selectedPatientData.first_name}{" "}
//                       {selectedPatientData.last_name}
//                     </p>

//                     <p className="text-sm text-gray-500">
//                       ID #{selectedPatientData.id}
//                     </p>
//                   </div>
//                 ) : (
//                   <p className="text-gray-400">
//                     No patient selected
//                   </p>
//                 )}

//               </div>

//               {/* Divider */}
//               <div className="border-t border-dashed border-gray-200 my-5" />

//               {/* Amount */}
//               <div className="mb-6">

//                 <p className="text-xs uppercase tracking-wide text-gray-400 mb-2">
//                   Total Amount
//                 </p>

//                 <p className="text-3xl font-bold text-gray-800">
//                   {formatCurrency(amount)}
//                 </p>

//               </div>

//               {/* Status */}
//               <div className="bg-gray-50 rounded-xl p-4">

//                 <div className="flex items-center justify-between">

//                   <span className="text-sm text-gray-500">
//                     Invoice Status
//                   </span>

//                   <span className="inline-flex items-center gap-1.5 bg-yellow-100 text-yellow-700 px-2.5 py-1 rounded-full text-xs font-semibold">
//                     <span className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
//                     Pending
//                   </span>

//                 </div>

//               </div>

//               {/* Info */}
//               <div className="mt-5 flex gap-3 text-xs text-gray-500">

//                 <AlertCircle className="w-4 h-4 shrink-0 text-gray-400" />

//                 <p>
//                   The invoice will be saved to the billing system
//                   after you click "Generate Invoice".
//                 </p>

//               </div>

//             </div>
//           </div>

//           {/* BACK BUTTON */}
//           <button
//             onClick={() => navigate(-1)}
//             className="mt-4 w-full flex items-center justify-center gap-2 text-gray-600 hover:text-gray-800 py-2 transition"
//           >
//             <ArrowLeft className="w-4 h-4" />
//             Back
//           </button>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default Billing;


import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Receipt,
  UserRound,
  IndianRupee,
  FileText,
  ArrowLeft,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Search,
  CreditCard,
  ShieldCheck,
  Building2,
  CalendarDays,
  RotateCcw,
  ArrowRight,
} from "lucide-react";
import API from "../api";

const Billing = () => {
  const navigate = useNavigate();

  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState("");
  const [amount, setAmount] = useState("");

  const [loadingPatients, setLoadingPatients] = useState(true);
  const [generating, setGenerating] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [patientSearch, setPatientSearch] = useState("");

  // Fetch patients
  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      setLoadingPatients(true);
      setError("");

      const response = await API.get("/patients");
      const patientData = response.data?.data || [];

      setPatients(Array.isArray(patientData) ? patientData : []);
    } catch (err) {
      console.error(
        "Error fetching patients:",
        err.response?.data || err.message
      );

      setError("Unable to load patients. Please try again.");
    } finally {
      setLoadingPatients(false);
    }
  };

  // Selected patient
  const selectedPatientData = patients.find(
    (patient) => String(patient.id) === String(selectedPatient)
  );

  const patientName = selectedPatientData
    ? `${selectedPatientData.first_name || ""} ${
        selectedPatientData.last_name || ""
      }`.trim()
    : "";

  // Patient search
  const filteredPatients = patients.filter((patient) => {
    const name = `${patient.first_name || ""} ${
      patient.last_name || ""
    }`.toLowerCase();

    return (
      name.includes(patientSearch.toLowerCase()) ||
      String(patient.id).includes(patientSearch)
    );
  });

  // Currency formatter
  const formatCurrency = (value) => {
    const numericValue = Number(value);

    return `₹${(Number.isFinite(numericValue) ? numericValue : 0).toLocaleString(
      "en-IN",
      {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }
    )}`;
  };

  // Generate invoice
  const generateInvoice = async () => {
    setMessage("");
    setError("");

    if (!selectedPatient) {
      setError("Please select a patient.");
      return;
    }

    if (!amount || amount.trim() === "") {
      setError("Please enter the billing amount.");
      return;
    }

    if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
      setError("Amount must be greater than ₹0.");
      return;
    }

    if (!selectedPatientData) {
      setError("Selected patient could not be found.");
      return;
    }

    try {
      setGenerating(true);

      const response = await API.post("/billing", {
        patient_id: selectedPatientData.id,
        patient_name: patientName,
        amount: Number(amount),
      });

      console.log("Invoice Created:", response.data);

      setMessage("Invoice generated successfully!");

      setSelectedPatient("");
      setAmount("");

      navigate("/billing-list");
    } catch (err) {
      console.error(
        "Billing error:",
        err.response?.data || err.message
      );

      setError(
        err.response?.data?.message ||
          "Failed to generate invoice. Please try again."
      );
    } finally {
      setGenerating(false);
    }
  };

  // Reset form
  const resetForm = () => {
    setSelectedPatient("");
    setAmount("");
    setPatientSearch("");
    setMessage("");
    setError("");
  };

  const today = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">

      {/* Page Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

          <div>
            <div className="flex items-center gap-2 text-teal-700 mb-2">
              <Receipt size={17} />
              <span className="text-xs font-bold uppercase tracking-[0.18em]">
                Financial Management
              </span>
            </div>

            <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800">
              Patient Billing
            </h1>

            <p className="text-slate-500 text-sm mt-2">
              Create, review and manage hospital patient invoices.
            </p>
          </div>

          <button
            onClick={() => navigate("/billing-list")}
            className="inline-flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-700 px-5 py-3 rounded-xl hover:bg-slate-50 transition shadow-sm font-semibold"
          >
            <FileText size={18} />
            View All Invoices
            <ArrowRight size={16} />
          </button>

        </div>
      </div>

      <div className="max-w-7xl mx-auto">

        {/* Top Information Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-7">

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm"
          >
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-slate-500 font-medium">
                  Registered Patients
                </p>
                <h3 className="text-2xl font-extrabold text-slate-800 mt-2">
                  {loadingPatients ? "—" : patients.length}
                </h3>
              </div>
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                <UserRound className="text-blue-700" size={23} />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm"
          >
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-slate-500 font-medium">
                  Current Invoice Amount
                </p>
                <h3 className="text-2xl font-extrabold text-slate-800 mt-2">
                  {formatCurrency(amount)}
                </h3>
              </div>
              <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center">
                <IndianRupee className="text-emerald-700" size={23} />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm"
          >
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-slate-500 font-medium">
                  Invoice Date
                </p>
                <h3 className="text-xl font-extrabold text-slate-800 mt-2">
                  {today}
                </h3>
              </div>
              <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center">
                <CalendarDays className="text-purple-700" size={23} />
              </div>
            </div>
          </motion.div>

        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Billing Form */}
          <div className="lg:col-span-2">

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

              {/* Form Header */}
              <div className="px-6 py-5 border-b border-slate-100 flex items-center gap-3">
                <div className="w-11 h-11 bg-teal-50 rounded-xl flex items-center justify-center">
                  <Receipt className="text-teal-700" size={23} />
                </div>

                <div>
                  <h2 className="text-lg font-bold text-slate-800">
                    Create New Invoice
                  </h2>
                  <p className="text-sm text-slate-500 mt-1">
                    Enter the patient and billing information.
                  </p>
                </div>
              </div>

              <div className="p-6">

                {/* Success Message */}
                <AnimatePresence>
                  {message && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mb-5 flex items-center gap-3 bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-4 rounded-xl"
                    >
                      <CheckCircle2 size={21} />
                      <span className="text-sm font-semibold">
                        {message}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Error Message */}
                <AnimatePresence>
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mb-5 flex items-start gap-3 bg-rose-50 border border-rose-200 text-rose-700 px-4 py-4 rounded-xl"
                    >
                      <AlertCircle size={20} className="shrink-0 mt-0.5" />
                      <span className="text-sm font-medium">{error}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Patient Selection */}
                <div className="mb-7">

                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Select Patient
                  </label>

                  <div className="relative mb-3">
                    <Search
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type="text"
                      value={patientSearch}
                      onChange={(e) => setPatientSearch(e.target.value)}
                      placeholder="Search by patient name or ID..."
                      disabled={loadingPatients || generating}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-sm"
                    />
                  </div>

                  <div className="relative">
                    <UserRound
                      size={19}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                    />

                    <select
                      value={selectedPatient}
                      onChange={(e) => {
                        setSelectedPatient(e.target.value);
                        setError("");
                        setMessage("");
                      }}
                      disabled={loadingPatients || generating}
                      className="w-full appearance-none border border-slate-200 rounded-xl pl-11 pr-4 py-3.5 text-slate-700 bg-white outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 disabled:bg-slate-100"
                    >
                      <option value="">
                        {loadingPatients
                          ? "Loading patients..."
                          : patients.length === 0
                          ? "No patients available"
                          : "Choose a registered patient"}
                      </option>

                      {filteredPatients.map((patient) => (
                        <option key={patient.id} value={patient.id}>
                          {patient.first_name} {patient.last_name} — ID #{patient.id}
                        </option>
                      ))}
                    </select>
                  </div>

                  {!loadingPatients && patients.length === 0 && (
                    <button
                      onClick={fetchPatients}
                      className="text-sm text-teal-700 hover:text-teal-800 font-semibold mt-3"
                    >
                      <RotateCcw size={14} className="inline mr-1" />
                      Reload Patients
                    </button>
                  )}
                </div>

                {/* Patient Information */}
                <AnimatePresence>
                  {selectedPatientData && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mb-7 overflow-hidden"
                    >
                      <div className="bg-linear-to-r from-teal-50 to-cyan-50 border border-teal-100 rounded-2xl p-5">

                        <div className="flex items-center gap-3 mb-5">
                          <div className="w-12 h-12 bg-teal-700 rounded-xl flex items-center justify-center text-white">
                            <UserRound size={23} />
                          </div>

                          <div>
                            <p className="font-bold text-slate-800">
                              {patientName}
                            </p>
                            <p className="text-xs text-slate-500 mt-1">
                              Patient ID: #{selectedPatientData.id}
                            </p>
                          </div>

                          <div className="ml-auto">
                            <span className="bg-white border border-teal-100 text-teal-700 text-xs font-bold px-3 py-1.5 rounded-full">
                              Selected
                            </span>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">

                          {selectedPatientData.age && (
                            <div>
                              <p className="text-xs text-slate-500 mb-1">Age</p>
                              <p className="font-semibold text-slate-800 text-sm">
                                {selectedPatientData.age}
                              </p>
                            </div>
                          )}

                          {selectedPatientData.gender && (
                            <div>
                              <p className="text-xs text-slate-500 mb-1">Gender</p>
                              <p className="font-semibold text-slate-800 text-sm">
                                {selectedPatientData.gender}
                              </p>
                            </div>
                          )}

                          {selectedPatientData.department && (
                            <div>
                              <p className="text-xs text-slate-500 mb-1">Department</p>
                              <p className="font-semibold text-slate-800 text-sm">
                                {selectedPatientData.department}
                              </p>
                            </div>
                          )}

                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Amount */}
                <div className="mb-7">

                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Billing Amount
                  </label>

                  <div className="relative">
                    <IndianRupee
                      size={20}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="Enter invoice amount"
                      value={amount}
                      onChange={(e) => {
                        setAmount(e.target.value);
                        setError("");
                        setMessage("");
                      }}
                      disabled={generating}
                      className="w-full border border-slate-200 rounded-xl pl-12 pr-4 py-4 text-lg font-semibold text-slate-800 outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 disabled:bg-slate-100"
                    />
                  </div>

                  <p className="text-xs text-slate-400 mt-2">
                    Enter the total amount payable by the patient in Indian Rupees.
                  </p>

                </div>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-3">

                  <button
                    onClick={generateInvoice}
                    disabled={generating || loadingPatients}
                    className="flex-1 flex items-center justify-center gap-2 bg-teal-700 hover:bg-teal-800 disabled:bg-slate-400 text-white font-bold py-4 px-5 rounded-xl transition-all shadow-lg shadow-teal-700/10"
                  >
                    {generating ? (
                      <>
                        <Loader2 size={20} className="animate-spin" />
                        Generating Invoice...
                      </>
                    ) : (
                      <>
                        <Receipt size={19} />
                        Generate Invoice
                      </>
                    )}
                  </button>

                  <button
                    onClick={resetForm}
                    disabled={generating}
                    className="sm:w-36 flex items-center justify-center gap-2 border border-slate-200 text-slate-600 font-semibold py-4 px-5 rounded-xl hover:bg-slate-50 transition disabled:opacity-50"
                  >
                    <RotateCcw size={17} />
                    Reset
                  </button>

                </div>

              </div>
            </div>
          </div>

          {/* Invoice Preview */}
          <div className="lg:col-span-1">

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden sticky top-6">

              {/* Preview Header */}
              <div className="bg-linear-to-r from-slate-900 to-teal-800 px-6 py-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-teal-200 text-xs font-bold uppercase tracking-wider">
                      MediTrack Hospital
                    </p>
                    <h2 className="text-xl font-bold mt-2">
                      Invoice Preview
                    </h2>
                    <p className="text-slate-300 text-xs mt-1">
                      Billing summary
                    </p>
                  </div>

                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                    <Receipt size={25} />
                  </div>
                </div>
              </div>

              <div className="p-6">

                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Invoice Date
                  </span>
                  <span className="text-sm font-semibold text-slate-700">
                    {today}
                  </span>
                </div>

                <div className="border-t border-dashed border-slate-200 pt-6 mb-6">

                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                    Bill To
                  </p>

                  {selectedPatientData ? (
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center">
                        <UserRound size={19} className="text-teal-700" />
                      </div>

                      <div>
                        <p className="font-bold text-slate-800">
                          {patientName}
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                          Patient ID: #{selectedPatientData.id}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-slate-400">
                      Select a patient to preview invoice.
                    </p>
                  )}
                </div>

                <div className="border-t border-dashed border-slate-200 pt-6 mb-6">

                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                    Billing Summary
                  </p>

                  <div className="flex items-center justify-between text-sm mb-4">
                    <span className="text-slate-500">
                      Consultation / Services
                    </span>
                    <span className="font-semibold text-slate-700">
                      {formatCurrency(amount)}
                    </span>
                  </div>

                  <div className="border-t border-slate-100 pt-4 flex items-center justify-between">
                    <span className="font-bold text-slate-800">
                      Total Amount
                    </span>
                    <span className="text-2xl font-extrabold text-teal-700">
                      {formatCurrency(amount)}
                    </span>
                  </div>
                </div>

                <div className="bg-amber-50 border border-amber-100 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertCircle size={17} className="text-amber-600" />
                    <span className="text-sm font-bold text-amber-800">
                      Invoice Status
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-2 bg-white text-amber-700 border border-amber-200 rounded-full px-3 py-1.5 text-xs font-bold">
                    <span className="w-2 h-2 bg-amber-500 rounded-full" />
                    Pending
                  </span>

                  <p className="text-xs text-amber-700 mt-3 leading-relaxed">
                    This is a preview. The invoice is created when you submit the billing form.
                  </p>
                </div>

                <div className="mt-6 flex items-start gap-3 text-slate-400">
                  <ShieldCheck size={19} className="shrink-0 text-teal-600" />
                  <p className="text-xs leading-relaxed">
                    Patient billing information is processed through your MediTrack hospital system.
                  </p>
                </div>

              </div>
            </div>

            <button
              onClick={() => navigate(-1)}
              className="mt-5 w-full flex items-center justify-center gap-2 text-slate-500 hover:text-teal-700 font-semibold py-3 transition"
            >
              <ArrowLeft size={17} />
              Go Back
            </button>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Billing;
