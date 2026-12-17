
import React, { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  UserRound,
  Users,
  CalendarDays,
  Phone,
  Mail,
  MapPin,
  Droplet,
  ShieldCheck,
  HeartPulse,
  ClipboardCheck,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  ArrowRight,
  RotateCcw,
  Stethoscope,
  Fingerprint,
} from "lucide-react";

const PatientRegistration = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    gender: "",
    date_of_birth: "",
    phone: "",
    email: "",
    address: "",
    blood_group: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  /* ================================
     HANDLE INPUT
  =================================*/
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  /* ================================
     RESET FORM
  =================================*/
  const resetForm = () => {
    setForm({
      first_name: "",
      last_name: "",
      gender: "",
      date_of_birth: "",
      phone: "",
      email: "",
      address: "",
      blood_group: "",
    });

    setError("");
    setSuccess("");
  };

  /* ================================
     FORM COMPLETION
  =================================*/
  const completedFields = Object.values(form).filter(
    (value) => String(value).trim() !== ""
  ).length;

  const completionPercentage = Math.round(
    (completedFields / 8) * 100
  );

  /* ================================
     SUBMIT FORM
  =================================*/
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    /* CHECK TOKEN */
    const token = localStorage.getItem("token");

    if (!token) {
      setError("Your session has expired. Please login again.");
      return;
    }

    /* VALIDATION */
    if (
      !form.first_name.trim() ||
      !form.last_name.trim() ||
      !form.gender ||
      !form.date_of_birth ||
      !form.phone.trim() ||
      !form.email.trim() ||
      !form.address.trim() ||
      !form.blood_group
    ) {
      setError("Please complete all required patient information.");
      return;
    }

    /* PHONE VALIDATION */
    const phoneRegex = /^[0-9]{10}$/;

    if (!phoneRegex.test(form.phone.trim())) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    /* EMAIL VALIDATION */
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(form.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    /* DATE VALIDATION */
    const selectedDate = new Date(`${form.date_of_birth}T00:00:00`);

    if (
      Number.isNaN(selectedDate.getTime()) ||
      selectedDate > new Date()
    ) {
      setError("Please select a valid date of birth.");
      return;
    }

    try {
      setLoading(true);

      const response = await API.post("/patients", {
        first_name: form.first_name.trim(),
        last_name: form.last_name.trim(),
        gender: form.gender,
        date_of_birth: form.date_of_birth,
        phone: form.phone.trim(),
        email: form.email.trim(),
        address: form.address.trim(),
        blood_group: form.blood_group,
      });

      console.log("Patient registered:", response.data);

      setSuccess("Patient registered successfully!");

      resetForm();

      setSuccess("Patient registered successfully!");

      setTimeout(() => {
        navigate("/patient-records");
      }, 1500);

    } catch (error) {
      console.error(
        "Error registering patient:",
        error.response?.data || error
      );

      if (error.response?.status === 401) {
        setError(
          "Your login session is invalid or expired. Please login again."
        );

        localStorage.removeItem("token");
        return;
      }

      if (error.response?.status === 400) {
        setError(
          error.response?.data?.message ||
          "Invalid patient information. Please check your details."
        );

        return;
      }

      if (error.response?.status === 409) {
        setError(
          error.response?.data?.message ||
          "A patient with this information already exists."
        );

        return;
      }

      setError(
        error.response?.data?.message ||
        "Failed to register patient. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  /* ================================
     INPUT STYLING
  =================================*/
  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-[#f8fafc] py-3.5 pl-11 pr-4 text-sm font-medium text-slate-700 outline-none transition-all placeholder:font-normal placeholder:text-slate-400 hover:border-slate-300 focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-50 disabled:cursor-not-allowed disabled:opacity-60";

  const selectClass =
    "w-full appearance-none rounded-xl border border-slate-200 bg-[#f8fafc] py-3.5 pl-11 pr-10 text-sm font-medium text-slate-700 outline-none transition-all hover:border-slate-300 focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-50 disabled:cursor-not-allowed disabled:opacity-60";

  /* ================================
     REUSABLE FIELD LABEL
  =================================*/
  const FieldLabel = ({ children }) => (
    <label className="mb-2 block text-sm font-bold text-slate-700">
      {children}
      <span className="ml-1 text-rose-500">*</span>
    </label>
  );

  /* ================================
     SECTION HEADING
  =================================*/
  const SectionHeading = ({ icon: Icon, title, subtitle }) => (
    <div className="mb-6 flex items-center gap-3">

      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
        <Icon size={21} />
      </div>

      <div>
        <h3 className="text-base font-extrabold text-[#17364e]">
          {title}
        </h3>

        <p className="mt-1 text-xs text-slate-400">
          {subtitle}
        </p>
      </div>

    </div>
  );

  return (
    <div className="min-h-screen bg-[#f3f7fb] p-4 sm:p-6 lg:p-8">

      <div className="mx-auto max-w-7xl">

        {/* ================================
            PREMIUM HERO
        =================================*/}
        <motion.section
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative mb-8 overflow-hidden rounded-[28px] bg-[#102b43] shadow-2xl shadow-slate-300/40"
        >

          <div className="absolute inset-0 bg-linear-to-br from-[#16455b] via-[#102b43] to-[#081c30]" />

          <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute -right-8 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="absolute -bottom-36 right-48 h-72 w-72 rounded-full bg-teal-400/10 blur-3xl" />

          <div className="relative z-10 grid items-center gap-8 p-7 sm:p-10 lg:grid-cols-[1.5fr_0.8fr] lg:p-12">

            <div>

              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-300/20 bg-teal-300/10 px-4 py-2 text-xs font-bold tracking-wider text-teal-200">
                <Sparkles size={14} />
                PATIENT ONBOARDING
              </div>

              <h1 className="max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                Patient
                <span className="block bg-linear-to-r from-teal-300 to-cyan-200 bg-clip-text text-transparent">
                  Registration.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                Create a patient profile with accurate personal,
                contact and medical information. Keep your hospital
                records organized with MediTrack.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">

                <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm font-medium text-white backdrop-blur-md">
                  <ShieldCheck size={17} className="text-teal-300" />
                  Secure Registration
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm font-medium text-white backdrop-blur-md">
                  <HeartPulse size={17} className="text-cyan-300" />
                  Healthcare Records
                </div>

              </div>

            </div>

            <div className="hidden justify-center lg:flex">

              <div className="relative flex h-64 w-64 items-center justify-center">

                <div className="absolute inset-0 rounded-full border border-teal-300/20" />
                <div className="absolute inset-5 rounded-full border border-cyan-300/20" />
                <div className="absolute inset-10 rounded-full bg-teal-300/10 blur-2xl" />

                <div className="relative flex h-40 w-40 items-center justify-center rounded-[38px] border border-white/20 bg-white/10 text-teal-200 shadow-2xl backdrop-blur-xl">
                  <UserRound size={85} strokeWidth={1.3} />
                </div>

                <div className="absolute right-3 top-7 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-cyan-200 shadow-lg backdrop-blur-xl">
                  <Stethoscope size={23} />
                </div>

                <div className="absolute bottom-8 left-1 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-teal-200 shadow-lg backdrop-blur-xl">
                  <ShieldCheck size={23} />
                </div>

                <div className="absolute bottom-3 right-9 flex h-10 w-10 items-center justify-center rounded-xl bg-teal-400 text-[#102b43] shadow-lg">
                  <CheckCircle2 size={20} />
                </div>

              </div>

            </div>

          </div>
        </motion.section>

        {/* ================================
            FORM PROGRESS
        =================================*/}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-6 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6"
        >

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <ClipboardCheck size={22} />
              </div>

              <div>
                <h2 className="text-sm font-extrabold text-[#17364e]">
                  Registration Progress
                </h2>

                <p className="mt-1 text-xs text-slate-400">
                  Complete all 8 required fields
                </p>
              </div>

            </div>

            <div className="sm:min-w-57.5">

              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">
                  Form completion
                </span>

                <span className="text-sm font-extrabold text-teal-700">
                  {completionPercentage}%
                </span>
              </div>

              <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${completionPercentage}%` }}
                  transition={{ duration: 0.35 }}
                  className="h-full rounded-full bg-linear-to-r from-teal-500 to-cyan-500"
                />
              </div>

            </div>

          </div>

        </motion.div>

        {/* ================================
            MAIN FORM
        =================================*/}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="overflow-hidden rounded-[26px] border border-slate-200/80 bg-white shadow-[0_12px_45px_rgba(15,45,70,0.06)]"
        >

          {/* Form Header */}
          <div className="border-b border-slate-100 bg-linear-to-r from-white to-[#f8fcfc] p-6 sm:p-8">

            <div className="flex items-center gap-4">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-teal-500 to-cyan-600 text-white shadow-lg shadow-teal-200">
                <Fingerprint size={28} />
              </div>

              <div>
                <h2 className="text-xl font-extrabold tracking-tight text-[#17364e] sm:text-2xl">
                  Patient Information
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Enter the patient's details below.
                </p>
              </div>

            </div>

          </div>

          <form onSubmit={handleSubmit} className="p-6 sm:p-8 lg:p-10">

            {/* Success Alert */}
            <AnimatePresence>
              {success && (
                <motion.div
                  initial={{ opacity: 0, height: 0, y: -10 }}
                  animate={{ opacity: 1, height: "auto", y: 0 }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mb-6 flex items-center gap-3 overflow-hidden rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-700"
                >
                  <CheckCircle2 size={21} />
                  {success}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Error Alert */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, height: 0, y: -10 }}
                  animate={{ opacity: 1, height: "auto", y: 0 }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mb-6 flex items-start gap-3 overflow-hidden rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm font-semibold text-rose-700"
                >
                  <AlertCircle size={21} className="mt-0.5 shrink-0" />
                  <span>{error}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* ================================
                PERSONAL DETAILS
            =================================*/}
            <div className="mb-10">

              <SectionHeading
                icon={UserRound}
                title="Personal Information"
                subtitle="Basic information about the patient"
              />

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                {/* First Name */}
                <div>
                  <FieldLabel>First Name</FieldLabel>

                  <div className="relative">
                    <UserRound
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type="text"
                      name="first_name"
                      placeholder="Enter first name"
                      value={form.first_name}
                      onChange={handleChange}
                      disabled={loading}
                      maxLength={100}
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Last Name */}
                <div>
                  <FieldLabel>Last Name</FieldLabel>

                  <div className="relative">
                    <UserRound
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type="text"
                      name="last_name"
                      placeholder="Enter last name"
                      value={form.last_name}
                      onChange={handleChange}
                      disabled={loading}
                      maxLength={100}
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Gender */}
                <div>
                  <FieldLabel>Gender</FieldLabel>

                  <div className="relative">
                    <Users
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <select
                      name="gender"
                      value={form.gender}
                      onChange={handleChange}
                      disabled={loading}
                      className={selectClass}
                    >
                      <option value="">Select gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>

                    <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
                      ▾
                    </span>
                  </div>
                </div>

                {/* Date Of Birth */}
                <div>
                  <FieldLabel>Date of Birth</FieldLabel>

                  <div className="relative">
                    <CalendarDays
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type="date"
                      name="date_of_birth"
                      value={form.date_of_birth}
                      onChange={handleChange}
                      max={new Date().toISOString().split("T")[0]}
                      disabled={loading}
                      className={inputClass}
                    />
                  </div>
                </div>

              </div>
            </div>

            {/* Divider */}
            <div className="mb-10 border-t border-slate-100" />

            {/* ================================
                CONTACT DETAILS
            =================================*/}
            <div className="mb-10">

              <SectionHeading
                icon={Phone}
                title="Contact Information"
                subtitle="Contact details and residential address"
              />

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                {/* Phone */}
                <div>
                  <FieldLabel>Phone Number</FieldLabel>

                  <div className="relative">
                    <Phone
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type="tel"
                      name="phone"
                      placeholder="Enter 10-digit mobile number"
                      value={form.phone}
                      onChange={(e) => {
                        const value = e.target.value.replace(/\D/g, "");

                        setForm((prev) => ({
                          ...prev,
                          phone: value.slice(0, 10),
                        }));

                        setError("");
                        setSuccess("");
                      }}
                      maxLength={10}
                      disabled={loading}
                      className={inputClass}
                    />
                  </div>

                  <p className="mt-2 text-xs text-slate-400">
                    Enter a valid 10-digit mobile number.
                  </p>
                </div>

                {/* Email */}
                <div>
                  <FieldLabel>Email Address</FieldLabel>

                  <div className="relative">
                    <Mail
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type="email"
                      name="email"
                      placeholder="patient@example.com"
                      value={form.email}
                      onChange={handleChange}
                      disabled={loading}
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Address */}
                <div className="md:col-span-2">
                  <FieldLabel>Residential Address</FieldLabel>

                  <div className="relative">
                    <MapPin
                      size={18}
                      className="absolute left-4 top-4 text-slate-400"
                    />

                    <textarea
                      name="address"
                      placeholder="Enter complete residential address..."
                      value={form.address}
                      onChange={handleChange}
                      disabled={loading}
                      rows={4}
                      maxLength={1000}
                      className={`${inputClass} resize-none pl-11`}
                    />
                  </div>
                </div>

              </div>
            </div>

            {/* Divider */}
            <div className="mb-10 border-t border-slate-100" />

            {/* ================================
                MEDICAL INFORMATION
            =================================*/}
            <div className="mb-10">

              <SectionHeading
                icon={HeartPulse}
                title="Medical Information"
                subtitle="Basic blood group information for patient records"
              />

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                <div>
                  <FieldLabel>Blood Group</FieldLabel>

                  <div className="relative">
                    <Droplet
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-rose-500"
                    />

                    <select
                      name="blood_group"
                      value={form.blood_group}
                      onChange={handleChange}
                      disabled={loading}
                      className={selectClass}
                    >
                      <option value="">Select blood group</option>
                      <option value="A+">A Positive (A+)</option>
                      <option value="A-">A Negative (A-)</option>
                      <option value="B+">B Positive (B+)</option>
                      <option value="B-">B Negative (B-)</option>
                      <option value="O+">O Positive (O+)</option>
                      <option value="O-">O Negative (O-)</option>
                      <option value="AB+">AB Positive (AB+)</option>
                      <option value="AB-">AB Negative (AB-)</option>
                    </select>

                    <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
                      ▾
                    </span>
                  </div>

                  <p className="mt-2 text-xs text-slate-400">
                    Select the patient's known blood group.
                  </p>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-rose-100 bg-rose-50/60 p-5">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-rose-500 shadow-sm">
                    <Droplet size={24} />
                  </div>

                  <div>
                    <p className="text-sm font-extrabold text-slate-800">
                      Blood Group Details
                    </p>

                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      Please verify blood group information from
                      reliable medical records.
                    </p>
                  </div>

                </div>

              </div>
            </div>

            {/* ================================
                PRIVACY NOTICE
            =================================*/}
            <div className="mb-8 flex items-start gap-3 rounded-2xl border border-teal-100 bg-teal-50/70 p-5">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-teal-700 shadow-sm">
                <ShieldCheck size={21} />
              </div>

              <div>
                <h4 className="text-sm font-extrabold text-[#17364e]">
                  Patient Information Notice
                </h4>

                <p className="mt-1 text-xs leading-6 text-slate-500">
                  Please enter accurate patient information. Access
                  to patient records should be limited to authorized
                  hospital personnel in accordance with your
                  organization's privacy and security policies.
                </p>
              </div>

            </div>

            {/* ================================
                ACTION BUTTONS
            =================================*/}
            <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-7 sm:flex-row sm:justify-end">

              <button
                type="button"
                onClick={resetForm}
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-600 transition-all hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <RotateCcw size={17} />
                Reset Form
              </button>

              <button
                type="submit"
                disabled={loading}
                className="group inline-flex items-center justify-center gap-3 rounded-xl bg-linear-to-r from-teal-600 to-cyan-600 px-8 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-teal-200/70 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-teal-200 disabled:cursor-not-allowed disabled:opacity-60"
              >

                {loading ? (
                  <>
                    <RefreshCw size={18} className="animate-spin" />
                    Registering Patient...
                  </>
                ) : (
                  <>
                    <CheckCircle2 size={18} />
                    Register Patient
                    <ArrowRight
                      size={17}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </>
                )}

              </button>

            </div>

          </form>
        </motion.div>

        {/* ================================
            FOOTER
        =================================*/}
        <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-slate-200/70 bg-white/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">

          <div className="flex items-center gap-3">

            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
              <HeartPulse size={19} />
            </div>

            <div>
              <p className="text-xs font-extrabold text-slate-700">
                MediTrack Healthcare Management
              </p>

              <p className="mt-0.5 text-[11px] text-slate-400">
                Patient Registration Workspace
              </p>
            </div>

          </div>

          <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
            <ShieldCheck size={15} className="text-teal-600" />
            Secure healthcare workflow
          </div>

        </div>

      </div>
    </div>
  );
};

export default PatientRegistration;
