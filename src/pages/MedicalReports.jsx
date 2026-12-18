import React, { useEffect, useRef, useState } from "react";
import API from "../api";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  UploadCloud,
  UserRound,
  Search,
  RefreshCw,
  Eye,
  Trash2,
  FileImage,
  FileCheck,
  ShieldCheck,
  Clock3,
  CheckCircle2,
  AlertCircle,
  Stethoscope,
  FolderOpen,
  X,
  Activity,
} from "lucide-react";

const MedicalReports = () => {
  const [patients, setPatients] = useState([]);
  const [reports, setReports] = useState([]);

  const [selectedPatient, setSelectedPatient] = useState("");
  const [file, setFile] = useState(null);

  const [loading, setLoading] = useState(false);
  const [loadingPatients, setLoadingPatients] = useState(false);
  const [loadingReports, setLoadingReports] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const [dragActive, setDragActive] = useState(false);
  const [uploadMessage, setUploadMessage] = useState("");

  // DELETE REPORT STATES
  const [reportToDelete, setReportToDelete] = useState(null);
  const [deletingReportId, setDeletingReportId] = useState(null);
  const [deleteMessage, setDeleteMessage] = useState("");

  const fileInputRef = useRef(null);

  // LOAD PATIENTS AND REPORTS
  useEffect(() => {
    fetchPatients();
    fetchReports();
  }, []);

  // FETCH PATIENTS
  const fetchPatients = async () => {
    try {
      setLoadingPatients(true);

      const res = await API.get("/patients");

      const patientData =
        res.data?.data || res.data || [];

      setPatients(
        Array.isArray(patientData) ? patientData : []
      );
    } catch (err) {
      console.error("PATIENT ERROR:", err);
      setPatients([]);
    } finally {
      setLoadingPatients(false);
    }
  };

  // FETCH ALL MEDICAL REPORTS
  const fetchReports = async () => {
    try {
      setLoadingReports(true);

      const res = await API.get("/reports");

      const reportData =
        res.data?.data || res.data || [];

      setReports(
        Array.isArray(reportData) ? reportData : []
      );
    } catch (err) {
      console.error("REPORT ERROR:", err);

      setReports([]);

      setUploadMessage(
        err.response?.data?.message ||
          "Unable to load medical reports."
      );
    } finally {
      setLoadingReports(false);
    }
  };

  // VALIDATE SELECTED FILE
  const validateFile = (selectedFile) => {
    if (!selectedFile) {
      return false;
    }

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
      "image/jpg",
    ];

    if (!allowedTypes.includes(selectedFile.type)) {
      setUploadMessage(
        "Only PDF, JPG, JPEG and PNG files are allowed."
      );

      return false;
    }

    const maxSize = 10 * 1024 * 1024;

    if (selectedFile.size > maxSize) {
      setUploadMessage(
        "File size must be less than 10 MB."
      );

      return false;
    }

    setUploadMessage("");
    setFile(selectedFile);

    return true;
  };

  // FILE INPUT CHANGE
  const handleFile = (e) => {
    const selectedFile = e.target.files?.[0];

    if (!selectedFile) {
      return;
    }

    validateFile(selectedFile);
  };

  // DRAG AND DROP
  const handleDragOver = (e) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);

    const droppedFile = e.dataTransfer.files?.[0];

    if (droppedFile) {
      validateFile(droppedFile);
    }
  };

  // REMOVE SELECTED FILE BEFORE UPLOAD
  const removeFile = () => {
    setFile(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // UPLOAD MEDICAL REPORT
  const handleUpload = async () => {
    if (!selectedPatient || !file) {
      setUploadMessage(
        "Please select a patient and a medical report."
      );

      return;
    }

    const formData = new FormData();

    formData.append("report", file);

    try {
      setLoading(true);
      setUploadMessage("");

      const res = await API.post(
        `/reports/${selectedPatient}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("UPLOAD SUCCESS:", res.data);

      setUploadMessage(
        "Medical report uploaded successfully."
      );

      setFile(null);
      setSelectedPatient("");

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      await fetchReports();
    } catch (err) {
      console.error(
        "UPLOAD ERROR:",
        err.response?.data || err
      );

      setUploadMessage(
        err.response?.data?.message ||
          err.message ||
          "Upload failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // OPEN REPORT
  const openReport = (report) => {
    if (!report.file_url) {
      alert("Report URL is not available.");
      console.error("Missing file_url:", report);
      return;
    }

    window.open(
      report.file_url,
      "_blank",
      "noopener,noreferrer"
    );
  };

  // OPEN DELETE CONFIRMATION
  const confirmDeleteReport = (report) => {
    setDeleteMessage("");
    setReportToDelete(report);
  };

  // DELETE REPORT FROM BACKEND
  const handleDeleteReport = async () => {
    if (!reportToDelete?.id) return;

    try {
      setDeletingReportId(reportToDelete.id);
      setDeleteMessage("");

      await API.delete(`/reports/${reportToDelete.id}`);

      setReports((currentReports) =>
        currentReports.filter(
          (item) => item.id !== reportToDelete.id
        )
      );

      setReportToDelete(null);
      setDeleteMessage(
        "Medical report deleted successfully."
      );
    } catch (err) {
      console.error(
        "DELETE REPORT ERROR:",
        err.response?.data || err
      );

      setDeleteMessage(
        err.response?.data?.message ||
          "Unable to delete this report. Please try again."
      );
    } finally {
      setDeletingReportId(null);
    }
  };

  // FORMAT FILE SIZE
  const formatFileSize = (size) => {
    if (!size) {
      return "";
    }

    return `${(size / (1024 * 1024)).toFixed(2)} MB`;
  };

  // GET FILE NAME
  const getFilename = (report) => {
    return (
      report.file_name ||
      report.file_path?.split(/[\\/]/).pop() ||
      "Medical Report"
    );
  };

  // GET PATIENT NAME
  const getPatientName = (report) => {
    return (
      `${report.first_name || ""} ${report.last_name || ""}`.trim() ||
      report.patient_name ||
      "Unknown Patient"
    );
  };

  // FILTER REPORTS
  const filteredReports = reports.filter((report) => {
    const patientName = getPatientName(report);
    const filename = getFilename(report);

    const searchValue = searchTerm.toLowerCase();

    return (
      patientName.toLowerCase().includes(searchValue) ||
      filename.toLowerCase().includes(searchValue)
    );
  });

  // SUMMARY DATA
  const totalReports = reports.length;

  const pdfReports = reports.filter((report) =>
    getFilename(report).toLowerCase().endsWith(".pdf")
  ).length;

  const imageReports = reports.filter((report) => {
    const filename = getFilename(report).toLowerCase();

    return (
      filename.endsWith(".jpg") ||
      filename.endsWith(".jpeg") ||
      filename.endsWith(".png")
    );
  }).length;

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-700 outline-none transition duration-300 focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10";

  return (
    <div className="min-h-screen space-y-7 bg-slate-50 p-4 sm:p-6 lg:p-8">

      {/* HERO SECTION */}
      <motion.section
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative isolate overflow-hidden rounded-3xl bg-slate-950 shadow-xl"
      >
        <img
          src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1800&q=85"
          alt="Medical professional reviewing patient reports"
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-30"
        />

        <div className="absolute inset-0 -z-10 bg-linear-to-r from-slate-950 via-slate-950/90 to-teal-950/70" />

        <div className="relative grid gap-8 p-7 sm:p-10 lg:grid-cols-[1fr_300px] lg:items-center">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-400/10 px-4 py-2 text-xs font-semibold tracking-wider text-teal-300">
              <Activity size={15} />
              PATIENT HEALTH RECORDS
            </div>

            <h1 className="max-w-2xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              Medical
              <span className="block text-teal-400">
                Reports Management
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
              Securely upload, organize and access patient
              medical reports in one centralized healthcare
              management workspace.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <span className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white backdrop-blur">
                <ShieldCheck size={17} className="text-teal-400" />
                Secure Records
              </span>

              <span className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white backdrop-blur">
                <FileCheck size={17} className="text-teal-400" />
                Easy Access
              </span>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="hidden rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-md lg:block"
          >
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-teal-400/15 p-3 text-teal-300">
                <FolderOpen size={26} />
              </div>

              <div>
                <p className="font-semibold text-white">
                  Digital Health Records
                </p>

                <p className="text-xs text-slate-300">
                  Organized patient documents
                </p>
              </div>
            </div>

            <div className="my-5 h-px bg-white/15" />

            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-300">
                Total Reports
              </span>

              <span className="text-3xl font-bold text-teal-300">
                {totalReports}
              </span>
            </div>

            <p className="mt-3 text-xs text-slate-400">
              Keep patient records organized and accessible.
            </p>
          </motion.div>
        </div>
      </motion.section>
            {/* SUMMARY CARDS */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">

        {/* TOTAL REPORTS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Total Reports
              </p>

              <h3 className="mt-2 text-3xl font-bold text-slate-900">
                {totalReports}
              </h3>

              <p className="mt-1 text-xs text-slate-400">
                All uploaded records
              </p>
            </div>

            <div className="rounded-2xl bg-teal-50 p-4 text-teal-600">
              <FileText size={25} />
            </div>
          </div>
        </motion.div>

        {/* PDF REPORTS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                PDF Documents
              </p>

              <h3 className="mt-2 text-3xl font-bold text-slate-900">
                {pdfReports}
              </h3>

              <p className="mt-1 text-xs text-slate-400">
                Laboratory and clinical files
              </p>
            </div>

            <div className="rounded-2xl bg-rose-50 p-4 text-rose-600">
              <FileText size={25} />
            </div>
          </div>
        </motion.div>

        {/* IMAGE REPORTS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:col-span-2 xl:col-span-1"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Image Reports
              </p>

              <h3 className="mt-2 text-3xl font-bold text-slate-900">
                {imageReports}
              </h3>

              <p className="mt-1 text-xs text-slate-400">
                JPG, JPEG and PNG files
              </p>
            </div>

            <div className="rounded-2xl bg-blue-50 p-4 text-blue-600">
              <FileImage size={25} />
            </div>
          </div>
        </motion.div>
      </div>

      {/* MAIN CONTENT */}
      <div className="grid items-start gap-7 xl:grid-cols-[390px_1fr]">

        {/* UPLOAD SECTION */}
        <motion.section
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm"
        >
          <div className="border-b border-slate-100 p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-teal-50 p-3 text-teal-600">
                <UploadCloud size={23} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Upload Medical Report
                </h2>

                <p className="mt-1 text-xs text-slate-500">
                  Add a report to a patient record.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6 p-6">

            {/* PATIENT SELECTION */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Select Patient
                <span className="text-rose-500"> *</span>
              </label>

              <div className="relative">
                <UserRound
                  size={18}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <select
                  value={selectedPatient}
                  onChange={(e) =>
                    setSelectedPatient(e.target.value)
                  }
                  className={`${inputClass} pl-11`}
                  disabled={loadingPatients}
                >
                  <option value="">
                    {loadingPatients
                      ? "Loading patients..."
                      : "Choose a patient"}
                  </option>

                  {patients.map((patient) => (
                    <option
                      key={patient.id}
                      value={patient.id}
                    >
                      {patient.first_name} {patient.last_name}
                      {" "}({patient.id})
                    </option>
                  ))}
                </select>
              </div>

              {!loadingPatients && patients.length === 0 && (
                <p className="mt-2 text-xs text-amber-600">
                  No patients found. Please check the patient records.
                </p>
              )}
            </div>

            {/* FILE UPLOAD AREA */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Medical Document
                <span className="text-rose-500"> *</span>
              </label>

              <motion.div
                animate={{
                  borderColor: dragActive ? "#0d9488" : "#cbd5e1",
                  backgroundColor: dragActive ? "#f0fdfa" : "#f8fafc",
                }}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className="cursor-pointer rounded-2xl border-2 border-dashed p-7 text-center transition"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
                  <UploadCloud size={28} />
                </div>

                <p className="mt-4 text-sm font-semibold text-slate-800">
                  Drop your report here
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  or click to browse files
                </p>

                <p className="mt-3 text-xs text-slate-400">
                  PDF, JPG, JPEG or PNG · Maximum 10 MB
                </p>

                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                  onChange={handleFile}
                  ref={fileInputRef}
                  className="hidden"
                />
              </motion.div>
            </div>

            {/* SELECTED FILE */}
            <AnimatePresence>
              {file && (
                <motion.div
                  initial={{ opacity: 0, height: 0, y: 10 }}
                  animate={{ opacity: 1, height: "auto", y: 0 }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="flex items-center gap-3 rounded-xl border border-teal-100 bg-teal-50 p-4">
                    <div className="rounded-xl bg-white p-2.5 text-teal-600">
                      <FileCheck size={22} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-slate-800">
                        {file.name}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        {formatFileSize(file.size)}
                      </p>
                    </div>

                    {/* REMOVE SELECTED FILE */}
                    <button
                      type="button"
                      onClick={removeFile}
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-white hover:text-rose-600"
                      aria-label="Remove selected file"
                    >
                      <X size={18} />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* UPLOAD FEEDBACK */}
            <AnimatePresence>
              {uploadMessage && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className={`flex items-start gap-2 rounded-xl p-3 text-sm ${
                    uploadMessage.toLowerCase().includes("successfully")
                      ? "border border-emerald-100 bg-emerald-50 text-emerald-700"
                      : "border border-amber-100 bg-amber-50 text-amber-700"
                  }`}
                >
                  {uploadMessage.toLowerCase().includes("successfully") ? (
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                  ) : (
                    <AlertCircle size={18} className="mt-0.5 shrink-0" />
                  )}

                  <p>{uploadMessage}</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* UPLOAD BUTTON */}
            <motion.button
              type="button"
              whileHover={!loading ? { scale: 1.01 } : {}}
              whileTap={!loading ? { scale: 0.98 } : {}}
              onClick={handleUpload}
              disabled={loading || !selectedPatient || !file}
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-linear-to-r from-teal-600 to-emerald-600 px-5 py-4 text-sm font-bold text-white shadow-lg shadow-teal-600/20 transition hover:from-teal-700 hover:to-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <>
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Uploading Report...
                </>
              ) : (
                <>
                  <UploadCloud size={19} />
                  Upload Medical Report
                </>
              )}
            </motion.button>

            <div className="flex items-start gap-2 text-xs leading-5 text-slate-400">
              <ShieldCheck size={16} className="mt-0.5 shrink-0 text-teal-600" />

              <p>
                Only upload authorized patient documents.
                Medical records should be handled securely
                and according to your hospital's privacy policy.
              </p>
            </div>
          </div>
        </motion.section>

        {/* REPORT LIST */}
        <motion.section
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.25 }}
          className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm"
        >
          <div className="flex flex-col gap-4 border-b border-slate-100 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-teal-50 p-3 text-teal-600">
                <FolderOpen size={23} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Medical Reports
                </h2>

                <p className="mt-1 text-xs text-slate-500">
                  View and access uploaded patient documents.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={fetchReports}
              disabled={loadingReports}
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-teal-200 hover:bg-teal-50 hover:text-teal-700 disabled:opacity-50"
            >
              <RefreshCw
                size={16}
                className={loadingReports ? "animate-spin" : ""}
              />
              Refresh
            </button>
          </div>

          {/* SEARCH */}
          <div className="border-b border-slate-100 p-5">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by patient name or file name..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-700 outline-none transition focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10"
              />
            </div>
          </div>

          {/* REPORT CONTENT */}
          {loadingReports ? (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="h-10 w-10 animate-spin rounded-full border-4 border-teal-100 border-t-teal-600" />

              <p className="mt-4 text-sm font-medium text-slate-500">
                Loading medical reports...
              </p>
            </div>
          ) : filteredReports.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-slate-100 text-slate-400">
                <FileText size={35} />
              </div>

              <h3 className="mt-5 text-lg font-bold text-slate-800">
                {searchTerm
                  ? "No matching reports found"
                  : "No medical reports yet"}
              </h3>

              <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                {searchTerm
                  ? "Try another patient name or file name."
                  : "Uploaded medical documents will appear here. Start by adding a patient report."}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-162.5 border-collapse text-left">
                <thead>
                  <tr className="bg-slate-50">
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                      Patient
                    </th>

                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                      Report Document
                    </th>

                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                      Uploaded Date
                    </th>

                    <th className="px-6 py-4 text-center text-xs font-bold uppercase tracking-wider text-slate-500">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {filteredReports.map((report, index) => {
                    const filename = getFilename(report);

                    const isPdf = filename
                      .toLowerCase()
                      .endsWith(".pdf");

                    return (
                      <motion.tr
                        key={report.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: Math.min(index * 0.04, 0.4),
                        }}
                        className="border-b border-slate-100 transition hover:bg-teal-50/40"
                      >
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                              <UserRound size={19} />
                            </div>

                            <div>
                              <p className="text-sm font-semibold text-slate-800">
                                {getPatientName(report)}
                              </p>

                              <p className="mt-1 text-xs text-slate-400">
                                Patient Record
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-6 py-5">
                          <div className="flex items-center gap-3">
                            <div
                              className={`rounded-xl p-2.5 ${
                                isPdf
                                  ? "bg-rose-50 text-rose-600"
                                  : "bg-blue-50 text-blue-600"
                              }`}
                            >
                              {isPdf ? (
                                <FileText size={20} />
                              ) : (
                                <FileImage size={20} />
                              )}
                            </div>

                            <div className="min-w-0">
                              <p className="max-w-55 truncate text-sm font-semibold text-slate-700">
                                {filename}
                              </p>

                              <p className="mt-1 text-xs text-slate-400">
                                {isPdf ? "PDF Document" : "Image Document"}
                              </p>
                            </div>
                          </div>
                        </td>
                                                <td className="px-6 py-5">
                          <div className="flex items-center gap-2 text-sm text-slate-500">
                            <Clock3 size={15} />

                            {report.uploaded_at
                              ? new Date(
                                  report.uploaded_at
                                ).toLocaleString()
                              : "-"}
                          </div>
                        </td>

                        {/* ACTION BUTTONS */}
                        <td className="px-6 py-5">
                          <div className="flex flex-wrap items-center justify-center gap-2">

                            {/* VIEW REPORT */}
                            <button
                              type="button"
                              onClick={() => openReport(report)}
                              className="inline-flex items-center gap-2 rounded-xl bg-teal-50 px-4 py-2.5 text-xs font-bold text-teal-700 transition hover:bg-teal-600 hover:text-white"
                            >
                              <Eye size={15} />
                              View
                            </button>

                            {/* DELETE REPORT */}
                            <button
                              type="button"
                              onClick={() => confirmDeleteReport(report)}
                              disabled={deletingReportId === report.id}
                              className="inline-flex items-center gap-2 rounded-xl bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-600 transition hover:bg-rose-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              <Trash2 size={15} />
                              Delete
                            </button>

                          </div>
                        </td>
                      </motion.tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* REPORT COUNT */}
          {!loadingReports && filteredReports.length > 0 && (
            <div className="border-t border-slate-100 bg-slate-50/70 px-6 py-4">
              <p className="text-xs font-medium text-slate-500">
                Showing {filteredReports.length} of {reports.length} medical reports
              </p>
            </div>
          )}
        </motion.section>
      </div>

      {/* DELETE CONFIRMATION MODAL */}
      <AnimatePresence>
        {reportToDelete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
            onClick={() => {
              if (deletingReportId === null) {
                setReportToDelete(null);
              }
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
                <Trash2 size={30} />
              </div>

              <h2 className="mt-5 text-center text-xl font-bold text-slate-900">
                Delete Medical Report?
              </h2>

              <p className="mt-3 text-center text-sm leading-6 text-slate-500">
                Are you sure you want to delete{" "}
                <span className="font-semibold text-slate-800">
                  {getFilename(reportToDelete)}
                </span>
                ? This action cannot be undone.
              </p>

              <div className="mt-7 flex gap-3">
                <button
                  type="button"
                  disabled={deletingReportId !== null}
                  onClick={() => setReportToDelete(null)}
                  className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleDeleteReport}
                  disabled={deletingReportId !== null}
                  className="flex-1 rounded-xl bg-rose-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {deletingReportId !== null
                    ? "Deleting..."
                    : "Yes, Delete"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* DELETE FEEDBACK */}
      <AnimatePresence>
        {deleteMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className={`fixed bottom-5 right-5 z-50 max-w-sm rounded-xl border p-4 text-sm font-medium shadow-lg ${
              deleteMessage.toLowerCase().includes("successfully")
                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                : "border-rose-200 bg-rose-50 text-rose-700"
            }`}
          >
            {deleteMessage}
          </motion.div>
        )}
      </AnimatePresence>

      {/* FOOTER */}
      <div className="flex flex-wrap items-center justify-center gap-2 py-3 text-xs text-slate-400">
        <ShieldCheck size={15} className="text-teal-600" />
        MediTrack Hospital Management System
        <span>•</span>
        Patient Medical Records
      </div>
    </div>
  );
};

export default MedicalReports;