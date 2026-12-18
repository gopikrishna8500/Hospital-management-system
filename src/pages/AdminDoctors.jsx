
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  Clock,
  DollarSign,
  Mail,
  Phone,
  Plus,
  Search,
  ShieldCheck,
  Stethoscope,
  Trash2,
  UserRound,
  Users,
  X,
  Pencil,
  Save,
  RefreshCw,
  Image as ImageIcon,
  Building2,
} from "lucide-react";

import API from "../api";

// =========================================================
// INITIAL FORM
// =========================================================

const INITIAL_FORM = {
  doctor_name: "",
  specialization: "",
  department_id: "",
  qualification: "",
  experience: "",
  phone: "",
  email: "",
  consultation_fee: "",
  availability: "Available",
  working_days: "",
  working_hours: "",
  photo: "",
};

// =========================================================
// AVAILABILITY OPTIONS
// =========================================================

const AVAILABILITY_OPTIONS = [
  "Available",
  "Busy",
  "On Leave",
  "Not Available",
];

// =========================================================
// FALLBACK DOCTOR IMAGES
// =========================================================

const doctorImages = [
  "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=500&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=500&auto=format&fit=crop&q=85",
];

// =========================================================
// IMAGE URL HELPER
// =========================================================

const getDoctorImage = (photo) => {
  if (!photo) return "";

  if (/^(https?:\/\/|data:|blob:)/i.test(photo)) {
    return photo;
  }

  try {
    const baseURL = API.defaults?.baseURL || window.location.origin;
    const apiURL = new URL(baseURL, window.location.origin);

    return new URL(
      photo.startsWith("/") ? photo : `/${photo}`,
      apiURL.origin
    ).href;
  } catch {
    return photo;
  }
};

// =========================================================
// AVAILABILITY STYLE
// =========================================================

const getAvailabilityStyle = (availability) => {
  switch (availability) {
    case "Available":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";

    case "Busy":
      return "bg-amber-50 text-amber-700 border-amber-200";

    case "On Leave":
      return "bg-blue-50 text-blue-700 border-blue-200";

    default:
      return "bg-rose-50 text-rose-700 border-rose-200";
  }
};

// =========================================================
// MAIN COMPONENT
// =========================================================

const AdminDoctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [departments, setDepartments] = useState([]);

  const [form, setForm] = useState(INITIAL_FORM);

  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [deletingId, setDeletingId] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  const [statusDoctor, setStatusDoctor] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState("Available");

  // Edit mode state
  const [editingDoctor, setEditingDoctor] = useState(null);

  // Image preview state
  const [previewImage, setPreviewImage] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // =======================================================
  // LOAD DOCTORS
  // =======================================================

  const loadDoctors = useCallback(async () => {
    try {
      const res = await API.get("/doctors");

      const data = Array.isArray(res.data)
        ? res.data
        : Array.isArray(res.data?.data)
        ? res.data.data
        : Array.isArray(res.data?.doctors)
        ? res.data.doctors
        : [];

      setDoctors(data);

      return true;
    } catch (err) {
      console.error("Error loading doctors:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load doctors. Please try again."
      );

      return false;
    }
  }, []);

  // =======================================================
  // LOAD DEPARTMENTS
  // =======================================================

  const loadDepartments = useCallback(async () => {
    try {
      const res = await API.get("/departments");

      const data = Array.isArray(res.data?.data)
        ? res.data.data
        : Array.isArray(res.data)
        ? res.data
        : [];

      setDepartments(data);
    } catch (err) {
      console.error("Error loading departments:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load departments."
      );
    }
  }, []);

  // =======================================================
  // REFRESH DATA
  // =======================================================

  const refreshData = useCallback(async () => {
    setLoading(true);
    setError("");

    await Promise.all([
      loadDoctors(),
      loadDepartments(),
    ]);

    setLoading(false);
  }, [loadDoctors, loadDepartments]);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  // =======================================================
  // SUCCESS MESSAGE
  // =======================================================

  const showSuccess = (message) => {
    setSuccess(message);

    window.setTimeout(() => {
      setSuccess("");
    }, 3500);
  };

  // =======================================================
  // FORM INPUT HANDLER
  // =======================================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (name === "photo") {
      setPreviewImage(value);
    }
  };

  // =======================================================
  // RESET FORM
  // =======================================================

  const resetForm = () => {
    setForm({ ...INITIAL_FORM });
    setEditingDoctor(null);
    setPreviewImage("");
    setError("");
  };

  // =======================================================
  // EDIT EXISTING DOCTOR
  // =======================================================

  const editDoctor = (doctor) => {
    setEditingDoctor(doctor);

    const photo =
      doctor.photo ||
      doctor.photo_url ||
      doctor.image_url ||
      doctor.profile_photo ||
      "";

    setForm({
      doctor_name: doctor.doctor_name || "",
      specialization: doctor.specialization || "",
      department_id: String(doctor.department_id || ""),
      qualification: doctor.qualification || "",
      experience: doctor.experience ?? "",
      phone: doctor.phone || "",
      email: doctor.email || "",
      consultation_fee: doctor.consultation_fee ?? "",
      availability: doctor.availability || "Available",
      working_days: doctor.working_days || "",
      working_hours: doctor.working_hours || "",
      photo,
    });

    setPreviewImage(photo);

    setError("");
    setSuccess("");

    // Scroll to form
    window.setTimeout(() => {
      document.getElementById("doctor-form")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  // =======================================================
  // ADD / UPDATE DOCTOR
  // =======================================================

  const addDoctor = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (
      !form.doctor_name.trim() ||
      !form.specialization.trim() ||
      !form.department_id ||
      !form.phone.trim()
    ) {
      setError(
        "Please enter the doctor's name, specialization, department, and phone number."
      );

      return;
    }

    try {
      setSaving(true);

      if (editingDoctor) {
        await API.put(
          `/doctors/${editingDoctor.id}`,
          form
        );

        showSuccess("Doctor details updated successfully!");
      } else {
        await API.post("/doctors", form);

        showSuccess("Doctor added successfully!");
      }

      resetForm();

      await loadDoctors();
    } catch (err) {
      console.error("Error saving doctor:", err);

      setError(
        err.response?.data?.message ||
          `Unable to ${editingDoctor ? "update" : "add"} doctor. Please try again.`
      );
    } finally {
      setSaving(false);
    }
  };

  // =======================================================
  // DELETE DOCTOR
  // =======================================================

  const deleteDoctor = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this doctor? This action cannot be undone."
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);
      setError("");

      await API.delete(`/doctors/${id}`);

      setDoctors((previous) =>
        previous.filter(
          (doctor) => String(doctor.id) !== String(id)
        )
      );

      if (
        editingDoctor &&
        String(editingDoctor.id) === String(id)
      ) {
        resetForm();
      }

      showSuccess("Doctor deleted successfully.");
    } catch (err) {
      console.error("Error deleting doctor:", err);

      setError(
        err.response?.data?.message ||
          "Unable to delete doctor."
      );
    } finally {
      setDeletingId(null);
    }
  };

  // =======================================================
  // OPEN AVAILABILITY EDITOR
  // =======================================================

  const openStatusEditor = (doctor) => {
    setStatusDoctor(doctor);

    setSelectedStatus(
      doctor.availability || "Available"
    );
  };

  // =======================================================
  // UPDATE AVAILABILITY
  // =======================================================

  const changeAvailability = async () => {
    if (!statusDoctor) return;

    try {
      setUpdatingId(statusDoctor.id);
      setError("");

      await API.put(
        `/doctors/${statusDoctor.id}`,
        {
          ...statusDoctor,
          availability: selectedStatus,
        }
      );

      setDoctors((previous) =>
        previous.map((doctor) =>
          String(doctor.id) === String(statusDoctor.id)
            ? {
                ...doctor,
                availability: selectedStatus,
              }
            : doctor
        )
      );

      setStatusDoctor(null);

      showSuccess(
        "Doctor availability updated successfully."
      );
    } catch (err) {
      console.error("Error updating availability:", err);

      setError(
        err.response?.data?.message ||
          "Unable to update availability."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  // =======================================================
  // SEARCH FILTER
  // =======================================================

  const filteredDoctors = useMemo(() => {
    const keyword = search.toLowerCase().trim();

    if (!keyword) return doctors;

    return doctors.filter((doctor) =>
      [
        doctor.doctor_name,
        doctor.specialization,
        doctor.department_name,
        doctor.qualification,
        doctor.email,
        doctor.phone,
      ]
        .filter(Boolean)
        .some((value) =>
          String(value).toLowerCase().includes(keyword)
        )
    );
  }, [doctors, search]);

  // =======================================================
  // STATISTICS
  // =======================================================

  const availableCount = doctors.filter(
    (doctor) => doctor.availability === "Available"
  ).length;

  const busyCount = doctors.filter(
    (doctor) => doctor.availability === "Busy"
  ).length;

  const otherCount =
    doctors.length - availableCount - busyCount;

  // =======================================================
  // STYLES
  // =======================================================

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10";

  const labelClass =
    "mb-2 block text-sm font-semibold text-slate-700";

  // =======================================================
  // STAT CARDS
  // =======================================================

  const statCards = [
    {
      title: "Total Doctors",
      value: doctors.length,
      icon: Users,
      color: "bg-blue-50 text-blue-600",
      description: "Registered medical professionals",
    },
    {
      title: "Available",
      value: availableCount,
      icon: CheckCircle2,
      color: "bg-emerald-50 text-emerald-600",
      description: "Ready for appointments",
    },
    {
      title: "Busy",
      value: busyCount,
      icon: Activity,
      color: "bg-amber-50 text-amber-600",
      description: "Currently occupied",
    },
    {
      title: "Other Status",
      value: otherCount,
      icon: Clock,
      color: "bg-violet-50 text-violet-600",
      description: "Leave or unavailable",
    },
  ];

  // =======================================================
  // MAIN UI
  // =======================================================

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 text-slate-800 sm:px-6 lg:px-8 lg:py-8">

      <div className="mx-auto max-w-7xl space-y-8">

        {/* =================================================
            HEADER
        ================================================= */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-3xl bg-linear-to-r from-slate-950 via-slate-900 to-teal-900 p-6 text-white shadow-xl sm:p-9"
        >
          <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full bg-teal-400/10 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-24 right-1/3 h-56 w-56 rounded-full bg-blue-400/10 blur-3xl" />

          <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">

            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-200">
                <ShieldCheck size={15} />
                MediTrack Administration
              </div>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Doctor Management
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
                Manage your hospital's medical professionals,
                departments, consultation details, and availability.
              </p>
            </div>

            <div className="hidden h-28 w-28 items-center justify-center rounded-3xl border border-white/15 bg-white/10 md:flex">
              <Stethoscope
                size={55}
                className="text-teal-300"
              />
            </div>

          </div>
        </motion.div>

        {/* =================================================
            ALERTS
        ================================================= */}

        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700"
            >
              <AlertCircle
                size={19}
                className="mt-0.5 shrink-0"
              />

              <span className="flex-1">
                {error}
              </span>

              <button
                onClick={() => setError("")}
                aria-label="Dismiss error"
              >
                <X size={18} />
              </button>
            </motion.div>
          )}

          {success && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700"
            >
              <CheckCircle2 size={19} />
              {success}
            </motion.div>
          )}
        </AnimatePresence>

        {/* =================================================
            STATISTICS
        ================================================= */}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          {statCards.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -5 }}
                className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-lg"
              >
                <div className="flex items-center justify-between">

                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      {item.title}
                    </p>

                    <h3 className="mt-2 text-3xl font-bold text-slate-900">
                      {item.value}
                    </h3>
                  </div>

                  <div className={`rounded-2xl p-3 ${item.color}`}>
                    <Icon size={24} />
                  </div>

                </div>

                <p className="mt-4 text-xs text-slate-400">
                  {item.description}
                </p>
              </motion.div>
            );
          })}

        </div>

        {/* =================================================
            ADD / EDIT DOCTOR FORM
        ================================================= */}

        <motion.section
          id="doctor-form"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`scroll-mt-6 overflow-hidden rounded-2xl border bg-white shadow-sm ${
            editingDoctor
              ? "border-blue-200 ring-2 ring-blue-500/10"
              : "border-slate-100"
          }`}
        >

          {/* FORM HEADER */}

          <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-5 sm:px-7">

            <div
              className={`rounded-xl p-3 ${
                editingDoctor
                  ? "bg-blue-50 text-blue-700"
                  : "bg-teal-50 text-teal-700"
              }`}
            >
              {editingDoctor ? (
                <Pencil size={22} />
              ) : (
                <Plus size={22} />
              )}
            </div>

            <div className="flex-1">
              <h2 className="text-lg font-bold text-slate-900">
                {editingDoctor
                  ? "Edit Doctor Details"
                  : "Add New Doctor"}
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                {editingDoctor
                  ? `Updating information for ${editingDoctor.doctor_name}`
                  : "Enter the doctor's professional and contact information."}
              </p>
            </div>

            {editingDoctor && (
              <span className="hidden rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 sm:inline-flex">
                Editing Mode
              </span>
            )}

          </div>

          <form
            onSubmit={addDoctor}
            className="p-5 sm:p-7"
          >

            {/* PROFESSIONAL INFORMATION */}

            <div className="mb-6">

              <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-teal-700">
                Professional Information
              </h3>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">

                <div>
                  <label className={labelClass}>
                    Doctor Name *
                  </label>

                  <input
                    className={inputClass}
                    placeholder="Enter doctor name"
                    name="doctor_name"
                    value={form.doctor_name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Specialization *
                  </label>

                  <input
                    className={inputClass}
                    placeholder="e.g. Cardiologist"
                    name="specialization"
                    value={form.specialization}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Department *
                  </label>

                  <select
                    className={inputClass}
                    name="department_id"
                    value={form.department_id}
                    onChange={handleChange}
                    required
                  >
                    <option value="">
                      Select Department
                    </option>

                    {departments.map((department) => (
                      <option
                        key={department.id}
                        value={department.id}
                      >
                        {department.department_name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={labelClass}>
                    Qualification
                  </label>

                  <input
                    className={inputClass}
                    placeholder="e.g. MBBS, MD"
                    name="qualification"
                    value={form.qualification}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Experience
                  </label>

                  <input
                    className={inputClass}
                    placeholder="e.g. 8 years"
                    name="experience"
                    value={form.experience}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Consultation Fee (₹)
                  </label>

                  <input
                    className={inputClass}
                    type="number"
                    min="0"
                    placeholder="Enter consultation fee"
                    name="consultation_fee"
                    value={form.consultation_fee}
                    onChange={handleChange}
                  />
                </div>

              </div>
            </div>

            {/* CONTACT INFORMATION */}

            <div className="mb-6 border-t border-slate-100 pt-6">

              <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-teal-700">
                Contact Information
              </h3>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">

                <div>
                  <label className={labelClass}>
                    Phone Number *
                  </label>

                  <input
                    className={inputClass}
                    type="tel"
                    placeholder="Enter phone number"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Email Address
                  </label>

                  <input
                    className={inputClass}
                    type="email"
                    placeholder="doctor@example.com"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Profile Photo URL
                  </label>

                  <div className="relative">
                    <ImageIcon
                      size={17}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      className={`${inputClass} pl-10`}
                      type="url"
                      placeholder="https://example.com/photo.jpg"
                      name="photo"
                      value={form.photo}
                      onChange={handleChange}
                    />
                  </div>
                </div>

              </div>

              {/* PHOTO PREVIEW */}

              {previewImage && (
                <div className="mt-5 flex items-center gap-4 rounded-xl border border-slate-100 bg-slate-50 p-4">

                  <img
                    src={getDoctorImage(previewImage)}
                    alt="Doctor preview"
                    className="h-20 w-20 rounded-xl border border-slate-200 bg-white object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />

                  <div>
                    <p className="text-sm font-semibold text-slate-700">
                      Profile Photo Preview
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      This image will be used in the doctor's profile.
                    </p>
                  </div>

                </div>
              )}

            </div>

            {/* SCHEDULE AND AVAILABILITY */}

            <div className="border-t border-slate-100 pt-6">

              <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-teal-700">
                Schedule & Availability
              </h3>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">

                <div>
                  <label className={labelClass}>
                    Working Days
                  </label>

                  <input
                    className={inputClass}
                    placeholder="e.g. Monday - Saturday"
                    name="working_days"
                    value={form.working_days}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Working Hours
                  </label>

                  <input
                    className={inputClass}
                    placeholder="e.g. 09:00 AM - 05:00 PM"
                    name="working_hours"
                    value={form.working_hours}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Availability
                  </label>

                  <select
                    className={inputClass}
                    name="availability"
                    value={form.availability}
                    onChange={handleChange}
                  >
                    {AVAILABILITY_OPTIONS.map((status) => (
                      <option
                        key={status}
                        value={status}
                      >
                        {status}
                      </option>
                    ))}
                  </select>
                </div>

              </div>
            </div>

            {/* FORM BUTTONS */}

            <div className="mt-7 flex flex-col justify-end gap-3 border-t border-slate-100 pt-6 sm:flex-row">

              <button
                type="button"
                onClick={resetForm}
                className="rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                {editingDoctor
                  ? "Cancel Editing"
                  : "Clear Form"}
              </button>

              <motion.button
                whileHover={{
                  scale: saving ? 1 : 1.02,
                }}
                whileTap={{
                  scale: saving ? 1 : 0.98,
                }}
                type="submit"
                disabled={saving}
                className={`inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3 text-sm font-semibold text-white shadow-lg transition disabled:cursor-not-allowed disabled:opacity-60 ${
                  editingDoctor
                    ? "bg-linear-to-r from-blue-600 to-blue-700 shadow-blue-600/20 hover:from-blue-700 hover:to-blue-800"
                    : "bg-linear-to-r from-teal-600 to-teal-700 shadow-teal-600/20 hover:from-teal-700 hover:to-teal-800"
                }`}
              >
                {saving ? (
                  <RefreshCw
                    size={18}
                    className="animate-spin"
                  />
                ) : editingDoctor ? (
                  <Save size={18} />
                ) : (
                  <Plus size={18} />
                )}

                {saving
                  ? editingDoctor
                    ? "Updating Doctor..."
                    : "Adding Doctor..."
                  : editingDoctor
                  ? "Update Doctor"
                  : "Add Doctor"}
              </motion.button>

            </div>

          </form>
        </motion.section>

        {/* =================================================
            DOCTORS LIST
        ================================================= */}

        <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">

          {/* LIST HEADER */}

          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 px-5 py-5 sm:px-7 md:flex-row md:items-center">

            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Medical Professionals
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                View and manage registered doctors.
              </p>
            </div>

            <div className="relative w-full md:max-w-xs">

              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10"
                placeholder="Search doctors..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

            </div>

          </div>

          {/* LOADING */}

          {loading ? (
            <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-2 xl:grid-cols-3">

              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="animate-pulse rounded-2xl border border-slate-100 p-5"
                >
                  <div className="flex gap-4">

                    <div className="h-16 w-16 rounded-2xl bg-slate-200" />

                    <div className="flex-1 space-y-3 py-2">
                      <div className="h-4 w-3/4 rounded bg-slate-200" />
                      <div className="h-3 w-1/2 rounded bg-slate-100" />
                    </div>

                  </div>

                  <div className="mt-6 h-3 rounded bg-slate-100" />
                  <div className="mt-3 h-3 w-2/3 rounded bg-slate-100" />

                </div>
              ))}

            </div>
          ) : filteredDoctors.length === 0 ? (

            /* EMPTY STATE */

            <div className="px-5 py-16 text-center">

              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
                <Stethoscope size={30} />
              </div>

              <h3 className="text-lg font-bold text-slate-800">
                {search
                  ? "No matching doctors found"
                  : "No doctors registered yet"}
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                {search
                  ? "Try searching with another name or specialization."
                  : "Add your first doctor using the form above."}
              </p>

            </div>

          ) : (

            /* DOCTOR CARDS */

            <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-2 xl:grid-cols-3 sm:p-7">

              <AnimatePresence mode="popLayout">

                {filteredDoctors.map((doctor, index) => {

                  const photo =
                    doctor.photo ||
                    doctor.photo_url ||
                    doctor.image_url ||
                    doctor.profile_photo ||
                    "";

                  const image =
                    getDoctorImage(photo) ||
                    doctorImages[index % doctorImages.length];

                  return (
                    <motion.article
                      layout
                      key={doctor.id}
                      initial={{
                        opacity: 0,
                        y: 20,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      exit={{
                        opacity: 0,
                        scale: 0.95,
                      }}
                      transition={{
                        duration: 0.25,
                      }}
                      whileHover={{
                        y: -4,
                      }}
                      className={`overflow-hidden rounded-2xl border bg-white shadow-sm transition-shadow hover:shadow-xl ${
                        editingDoctor &&
                        String(editingDoctor.id) === String(doctor.id)
                          ? "border-blue-300 ring-2 ring-blue-500/10"
                          : "border-slate-200"
                      }`}
                    >

                      <div className="h-2 bg-linear-to-r from-teal-500 via-cyan-500 to-blue-500" />

                      <div className="p-5">

                        {/* DOCTOR BASIC INFO */}

                        <div className="flex items-start gap-4">

                          <img
                            src={image}
                            alt={doctor.doctor_name || "Doctor"}
                            className="h-16 w-16 shrink-0 rounded-2xl object-cover ring-4 ring-teal-50"
                            loading="lazy"
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src = doctorImages[0];
                            }}
                          />

                          <div className="min-w-0 flex-1">

                            <h3 className="truncate text-base font-bold text-slate-900">
                              {doctor.doctor_name}
                            </h3>

                            <p className="mt-1 text-sm font-medium text-teal-700">
                              {doctor.specialization ||
                                "Medical Professional"}
                            </p>

                            <p className="mt-1 text-xs text-slate-500">
                              {doctor.qualification ||
                                "Qualification not provided"}
                            </p>

                          </div>

                        </div>

                        {/* DOCTOR DETAILS */}

                        <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">

                          <div className="flex items-center gap-3 text-sm text-slate-600">

                            <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                              <Building2 size={15} />
                            </div>

                            <span className="truncate">
                              {doctor.department_name ||
                                "Department not assigned"}
                            </span>

                          </div>

                          <div className="flex items-center gap-3 text-sm text-slate-600">

                            <div className="rounded-lg bg-emerald-50 p-2 text-emerald-600">
                              <Phone size={15} />
                            </div>

                            <span>
                              {doctor.phone ||
                                "Phone not provided"}
                            </span>

                          </div>

                          <div className="flex items-center gap-3 text-sm text-slate-600">

                            <div className="rounded-lg bg-violet-50 p-2 text-violet-600">
                              <Mail size={15} />
                            </div>

                            <span className="truncate">
                              {doctor.email ||
                                "Email not provided"}
                            </span>

                          </div>

                          <div className="flex items-center gap-3 text-sm text-slate-600">

                            <div className="rounded-lg bg-amber-50 p-2 text-amber-600">
                              <DollarSign size={15} />
                            </div>

                            <span>
                              {doctor.consultation_fee !== undefined &&
                              doctor.consultation_fee !== null &&
                              doctor.consultation_fee !== ""
                                ? `₹${doctor.consultation_fee}`
                                : "Fee not specified"}
                            </span>

                          </div>

                          {(doctor.working_days ||
                            doctor.working_hours) && (
                            <div className="flex items-start gap-3 text-sm text-slate-600">

                              <div className="rounded-lg bg-cyan-50 p-2 text-cyan-600">
                                <CalendarDays size={15} />
                              </div>

                              <div className="min-w-0">

                                {doctor.working_days && (
                                  <p>
                                    {doctor.working_days}
                                  </p>
                                )}

                                {doctor.working_hours && (
                                  <p className="mt-1 text-xs text-slate-400">
                                    {doctor.working_hours}
                                  </p>
                                )}

                              </div>

                            </div>
                          )}

                        </div>

                        {/* STATUS AND ACTIONS */}

                        <div className="mt-5 flex flex-col gap-4 border-t border-slate-100 pt-4">

                          <div className="flex items-center justify-between gap-2">

                            <span
                              className={`inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-semibold ${getAvailabilityStyle(
                                doctor.availability
                              )}`}
                            >
                              <span className="mr-2 h-1.5 w-1.5 rounded-full bg-current" />

                              {doctor.availability ||
                                "Not Available"}
                            </span>

                            {editingDoctor &&
                              String(editingDoctor.id) ===
                                String(doctor.id) && (
                                <span className="text-xs font-semibold text-blue-600">
                                  Currently Editing
                                </span>
                              )}

                          </div>

                          <div className="flex flex-wrap items-center gap-2">

                            {/* EDIT */}

                            <button
                              type="button"
                              onClick={() => editDoctor(doctor)}
                              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
                            >
                              <Pencil size={14} />
                              Edit
                            </button>

                            {/* STATUS */}

                            <button
                              type="button"
                              onClick={() =>
                                openStatusEditor(doctor)
                              }
                              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 px-3 py-2.5 text-xs font-semibold text-teal-700 transition hover:bg-teal-100"
                            >
                              <Activity size={14} />
                              Status
                            </button>

                            {/* DELETE */}

                            <button
                              type="button"
                              onClick={() =>
                                deleteDoctor(doctor.id)
                              }
                              disabled={
                                deletingId === doctor.id
                              }
                              aria-label={`Delete ${doctor.doctor_name}`}
                              className="inline-flex items-center justify-center rounded-lg border border-rose-200 bg-rose-50 p-2.5 text-rose-600 transition hover:bg-rose-100 disabled:opacity-50"
                            >
                              {deletingId === doctor.id ? (
                                <RefreshCw
                                  size={16}
                                  className="animate-spin"
                                />
                              ) : (
                                <Trash2 size={16} />
                              )}
                            </button>

                          </div>

                        </div>

                      </div>
                    </motion.article>
                  );
                })}

              </AnimatePresence>

            </div>
          )}

          {/* LIST FOOTER */}

          {!loading && doctors.length > 0 && (
            <div className="border-t border-slate-100 bg-slate-50 px-5 py-4 text-xs text-slate-500 sm:px-7">
              Showing {filteredDoctors.length} of{" "}
              {doctors.length} registered doctors
            </div>
          )}

        </section>

        {/* =================================================
            AVAILABILITY MODAL
        ================================================= */}

        <AnimatePresence>
          {statusDoctor && (

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
              onClick={() => setStatusDoctor(null)}
            >

              <motion.div
                initial={{
                  opacity: 0,
                  y: 20,
                  scale: 0.96,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  y: 20,
                  scale: 0.96,
                }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
              >

                <div className="mb-5 flex items-center justify-between">

                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      Update Availability
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      {statusDoctor.doctor_name}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStatusDoctor(null)}
                    className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                    aria-label="Close"
                  >
                    <X size={20} />
                  </button>

                </div>

                <label className={labelClass}>
                  Select Availability
                </label>

                <select
                  className={inputClass}
                  value={selectedStatus}
                  onChange={(e) =>
                    setSelectedStatus(e.target.value)
                  }
                >
                  {AVAILABILITY_OPTIONS.map((status) => (
                    <option
                      key={status}
                      value={status}
                    >
                      {status}
                    </option>
                  ))}
                </select>

                <div className="mt-6 flex justify-end gap-3">

                  <button
                    type="button"
                    onClick={() => setStatusDoctor(null)}
                    className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    onClick={changeAvailability}
                    disabled={
                      updatingId === statusDoctor.id
                    }
                    className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700 disabled:opacity-60"
                  >
                    {updatingId === statusDoctor.id && (
                      <RefreshCw
                        size={15}
                        className="animate-spin"
                      />
                    )}

                    {updatingId === statusDoctor.id
                      ? "Updating..."
                      : "Save Changes"}
                  </button>

                </div>

              </motion.div>

            </motion.div>

          )}
        </AnimatePresence>

      </div>
    </div>
  );
};

export default AdminDoctors;
