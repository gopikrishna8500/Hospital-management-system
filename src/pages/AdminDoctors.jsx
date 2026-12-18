
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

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
  const [refreshing, setRefreshing] = useState(false);
  const [saving, setSaving] = useState(false);

  const [deletingId, setDeletingId] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  const [statusDoctor, setStatusDoctor] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState("Available");

  const [editingDoctor, setEditingDoctor] = useState(null);
  const [previewImage, setPreviewImage] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const successTimer = useRef(null);

  // =======================================================
  // CLEANUP
  // =======================================================

  useEffect(() => {
    return () => {
      if (successTimer.current) {
        window.clearTimeout(successTimer.current);
      }
    };
  }, []);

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
        : Array.isArray(res.data?.departments)
        ? res.data.departments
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

  const refreshData = useCallback(async (manual = false) => {
    if (manual) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    setError("");

    try {
      await Promise.all([
        loadDoctors(),
        loadDepartments(),
      ]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [loadDoctors, loadDepartments]);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  // =======================================================
  // SUCCESS MESSAGE
  // =======================================================

  const showSuccess = (message) => {
    if (successTimer.current) {
      window.clearTimeout(successTimer.current);
    }

    setSuccess(message);

    successTimer.current = window.setTimeout(() => {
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
    "min-h-12 w-full min-w-0 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10";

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
    <div className="min-h-screen overflow-x-hidden bg-[#f5f8fc] px-3 py-5 text-slate-800 sm:px-5 sm:py-7 lg:px-8 lg:py-8">

      <div className="mx-auto w-full max-w-7xl space-y-6 sm:space-y-8">

        {/* HEADER */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative isolate overflow-hidden rounded-2xl bg-linear-to-r from-slate-950 via-slate-900 to-teal-900 p-5 text-white shadow-xl sm:rounded-3xl sm:p-8 lg:p-9"
        >
          <div className="pointer-events-none absolute -right-10 -top-20 -z-10 h-64 w-64 rounded-full bg-teal-400/10 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-24 right-1/3 -z-10 h-56 w-56 rounded-full bg-blue-400/10 blur-3xl" />

          <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">

            <div className="min-w-0">
              <div className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-200">
                <ShieldCheck size={15} className="shrink-0" />
                MediTrack Administration
              </div>

              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
                Doctor Management
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
                Manage your hospital's medical professionals,
                departments, consultation details, and availability.
              </p>
            </div>

            <div className="hidden h-28 w-28 shrink-0 items-center justify-center rounded-3xl border border-white/15 bg-white/10 md:flex">
              <Stethoscope
                size={55}
                className="text-teal-300"
              />
            </div>

          </div>
        </motion.div>

        {/* ALERTS */}

        <AnimatePresence mode="wait">

          {error && (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              role="alert"
              className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700"
            >
              <AlertCircle
                size={19}
                className="mt-0.5 shrink-0"
              />

              <span className="min-w-0 flex-1 wrap-break-word">
                {error}
              </span>

              <button
                type="button"
                onClick={() => setError("")}
                aria-label="Dismiss error"
                className="shrink-0 rounded-lg p-1 transition hover:bg-rose-100"
              >
                <X size={18} />
              </button>
            </motion.div>
          )}

          {success && (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              role="status"
              className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700"
            >
              <CheckCircle2 size={19} className="shrink-0" />
              <span className="min-w-0 wrap-break-word">{success}</span>
            </motion.div>
          )}

        </AnimatePresence>

        {/* STATISTICS */}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          {statCards.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.07 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-lg"
              >
                <div className="flex items-center justify-between gap-3">

                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-500">
                      {item.title}
                    </p>

                    <h3 className="mt-2 text-3xl font-bold tabular-nums text-slate-900">
                      {item.value}
                    </h3>
                  </div>

                  <div className={`shrink-0 rounded-2xl p-3 ${item.color}`}>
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

        {/* ADD / EDIT DOCTOR FORM */}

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

          <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-5 sm:px-7">

            <div
              className={`shrink-0 rounded-xl p-3 ${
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

            <div className="min-w-0 flex-1">
              <h2 className="text-base font-bold text-slate-900 sm:text-lg">
                {editingDoctor
                  ? "Edit Doctor Details"
                  : "Add New Doctor"}
              </h2>

              <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">
                {editingDoctor
                  ? `Updating information for ${editingDoctor.doctor_name}`
                  : "Enter the doctor's professional and contact information."}
              </p>
            </div>

            {editingDoctor && (
              <span className="hidden shrink-0 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 sm:inline-flex">
                Editing Mode
              </span>
            )}

          </div>

          <form
            onSubmit={addDoctor}
            className="p-4 sm:p-6 lg:p-7"
          >

            {/* PROFESSIONAL INFORMATION */}

            <div className="mb-6">

              <h3 className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-700 sm:text-sm">
                <Stethoscope size={17} />
                Professional Information
              </h3>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">

                <div>
                  <label className={labelClass} htmlFor="doctor_name">
                    Doctor Name *
                  </label>

                  <input
                    id="doctor_name"
                    className={inputClass}
                    placeholder="Enter doctor name"
                    name="doctor_name"
                    value={form.doctor_name}
                    onChange={handleChange}
                    autoComplete="name"
                    required
                  />
                </div>

                <div>
                  <label className={labelClass} htmlFor="specialization">
                    Specialization *
                  </label>

                  <input
                    id="specialization"
                    className={inputClass}
                    placeholder="e.g. Cardiologist"
                    name="specialization"
                    value={form.specialization}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label className={labelClass} htmlFor="department_id">
                    Department *
                  </label>

                  <select
                    id="department_id"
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
                  <label className={labelClass} htmlFor="qualification">
                    Qualification
                  </label>

                  <input
                    id="qualification"
                    className={inputClass}
                    placeholder="e.g. MBBS, MD"
                    name="qualification"
                    value={form.qualification}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label className={labelClass} htmlFor="experience">
                    Experience
                  </label>

                  <input
                    id="experience"
                    className={inputClass}
                    placeholder="e.g. 8 years"
                    name="experience"
                    value={form.experience}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label className={labelClass} htmlFor="consultation_fee">
                    Consultation Fee (₹)
                  </label>

                  <input
                    id="consultation_fee"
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

              <h3 className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-700 sm:text-sm">
                <Phone size={17} />
                Contact Information
              </h3>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">

                <div>
                  <label className={labelClass} htmlFor="phone">
                    Phone Number *
                  </label>

                  <input
                    id="phone"
                    className={inputClass}
                    type="tel"
                    placeholder="Enter phone number"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    autoComplete="tel"
                    required
                  />
                </div>

                <div>
                  <label className={labelClass} htmlFor="email">
                    Email Address
                  </label>

                  <input
                    id="email"
                    className={inputClass}
                    type="email"
                    placeholder="doctor@example.com"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                  />
                </div>

                <div>
                  <label className={labelClass} htmlFor="photo">
                    Profile Photo URL
                  </label>

                  <div className="relative">
                    <ImageIcon
                      size={17}
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      id="photo"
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
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-5 flex flex-col items-start gap-4 rounded-xl border border-slate-100 bg-slate-50 p-4 sm:flex-row sm:items-center"
                >
                  <img
                    src={getDoctorImage(previewImage)}
                    alt="Doctor profile preview"
                    className="h-20 w-20 shrink-0 rounded-xl border border-slate-200 bg-white object-cover"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = doctorImages[0];
                    }}
                  />

                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-700">
                      Profile Photo Preview
                    </p>

                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      This image will be used in the doctor's profile.
                    </p>
                  </div>
                </motion.div>
              )}

            </div>

            {/* SCHEDULE AND AVAILABILITY */}

            <div className="border-t border-slate-100 pt-6">

              <h3 className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-700 sm:text-sm">
                <CalendarDays size={17} />
                Schedule & Availability
              </h3>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">

                <div>
                  <label className={labelClass} htmlFor="working_days">
                    Working Days
                  </label>

                  <input
                    id="working_days"
                    className={inputClass}
                    placeholder="e.g. Monday - Saturday"
                    name="working_days"
                    value={form.working_days}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label className={labelClass} htmlFor="working_hours">
                    Working Hours
                  </label>

                  <input
                    id="working_hours"
                    className={inputClass}
                    placeholder="e.g. 09:00 AM - 05:00 PM"
                    name="working_hours"
                    value={form.working_hours}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label className={labelClass} htmlFor="availability">
                    Availability
                  </label>

                  <select
                    id="availability"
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

            <div className="mt-7 flex flex-col-reverse justify-end gap-3 border-t border-slate-100 pt-6 sm:flex-row">

              <button
                type="button"
                onClick={resetForm}
                disabled={saving}
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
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
                className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-7 py-3 text-sm font-semibold text-white shadow-lg transition disabled:cursor-not-allowed disabled:opacity-60 ${
                  editingDoctor
                    ? "bg-linear-to-r from-blue-600 to-blue-700 shadow-blue-600/20 hover:from-blue-700 hover:to-blue-800"
                    : "bg-linear-to-r from-teal-600 to-teal-700 shadow-teal-600/20 hover:from-teal-700 hover:to-teal-800"
                }`}
              >
                {saving ? (
                  <RefreshCw size={18} className="animate-spin" />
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

        {/* DOCTORS LIST */}

        <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">

          {/* LIST HEADER */}

          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 px-4 py-5 sm:px-7 md:flex-row md:items-center">

            <div className="min-w-0">
              <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
                Medical Professionals
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                View and manage registered doctors.
              </p>
            </div>

            <div className="flex w-full flex-col gap-2 sm:flex-row md:w-auto">

              <div className="relative min-w-0 flex-1 md:w-64">
                <Search
                  size={18}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  aria-label="Search doctors"
                  className="min-h-12 w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10"
                  placeholder="Search doctors..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <button
                type="button"
                onClick={() => refreshData(true)}
                disabled={refreshing}
                className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-600 transition hover:border-teal-200 hover:bg-teal-50 hover:text-teal-700 disabled:opacity-60"
              >
                <RefreshCw
                  size={16}
                  className={refreshing ? "animate-spin" : ""}
                />
                Refresh
              </button>

            </div>

          </div>

          {/* LOADING */}

          {loading ? (

            <div className="grid grid-cols-1 gap-5 p-4 sm:grid-cols-2 sm:p-7 xl:grid-cols-3">

              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="animate-pulse rounded-2xl border border-slate-100 p-5"
                >
                  <div className="flex gap-4">
                    <div className="h-16 w-16 shrink-0 rounded-2xl bg-slate-200" />

                    <div className="min-w-0 flex-1 space-y-3 py-2">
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
                {search ? (
                  <Search size={30} />
                ) : (
                  <Stethoscope size={30} />
                )}
              </div>

              <h3 className="text-lg font-bold text-slate-800">
                {search
                  ? "No matching doctors found"
                  : "No doctors registered yet"}
              </h3>

              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                {search
                  ? "Try searching with another name or specialization."
                  : "Add your first doctor using the form above."}
              </p>

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="mt-4 text-sm font-semibold text-teal-700 hover:text-teal-800"
                >
                  Clear Search
                </button>
              )}

            </div>

          ) : (

            /* DOCTOR CARDS */

            <div className="grid grid-cols-1 gap-5 p-4 sm:grid-cols-2 sm:p-7 xl:grid-cols-3">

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
                      className={`flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition-shadow hover:shadow-xl ${
                        editingDoctor &&
                        String(editingDoctor.id) === String(doctor.id)
                          ? "border-blue-300 ring-2 ring-blue-500/10"
                          : "border-slate-200"
                      }`}
                    >

                      <div className="h-1.5 shrink-0 bg-linear-to-r from-teal-500 via-cyan-500 to-blue-500" />

                      <div className="flex flex-1 flex-col p-4 sm:p-5">

                        {/* DOCTOR BASIC INFO */}

                        <div className="flex min-w-0 items-start gap-3 sm:gap-4">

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
                            <h3 className="wrap-break-word text-base font-bold text-slate-900">
                              {doctor.doctor_name || "Unnamed Doctor"}
                            </h3>

                            <p className="mt-1 wrap-break-word text-sm font-medium text-teal-700">
                              {doctor.specialization ||
                                "Medical Professional"}
                            </p>

                            <p className="mt-1 wrap-break-word text-xs text-slate-500">
                              {doctor.qualification ||
                                "Qualification not provided"}
                            </p>

                          </div>

                        </div>

                        {/* DOCTOR DETAILS */}

                        <div className="mt-5 flex-1 space-y-3 border-t border-slate-100 pt-4">

                          <div className="flex min-w-0 items-center gap-3 text-sm text-slate-600">
                            <div className="shrink-0 rounded-lg bg-blue-50 p-2 text-blue-600">
                              <Building2 size={15} />
                            </div>

                            <span className="min-w-0 wrap-break-word">
                              {doctor.department_name ||
                                "Department not assigned"}
                            </span>
                          </div>

                          <div className="flex min-w-0 items-center gap-3 text-sm text-slate-600">
                            <div className="shrink-0 rounded-lg bg-emerald-50 p-2 text-emerald-600">
                              <Phone size={15} />
                            </div>

                            <span className="min-w-0 break-all">
                              {doctor.phone ||
                                "Phone not provided"}
                            </span>
                          </div>

                          <div className="flex min-w-0 items-center gap-3 text-sm text-slate-600">
                            <div className="shrink-0 rounded-lg bg-violet-50 p-2 text-violet-600">
                              <Mail size={15} />
                            </div>

                            <span className="min-w-0 break-all">
                              {doctor.email ||
                                "Email not provided"}
                            </span>
                          </div>

                          <div className="flex min-w-0 items-center gap-3 text-sm text-slate-600">
                            <div className="shrink-0 rounded-lg bg-amber-50 p-2 text-amber-600">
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
                            <div className="flex min-w-0 items-start gap-3 text-sm text-slate-600">
                              <div className="shrink-0 rounded-lg bg-cyan-50 p-2 text-cyan-600">
                                <CalendarDays size={15} />
                              </div>

                              <div className="min-w-0 wrap-break-word">
                                {doctor.working_days && (
                                  <p>{doctor.working_days}</p>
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

                        {/* STATUS */}

                        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">

                          <span
                            className={`inline-flex max-w-full items-center rounded-full border px-3 py-1.5 text-xs font-semibold ${getAvailabilityStyle(
                              doctor.availability
                            )}`}
                          >
                            <span className="mr-2 h-1.5 w-1.5 shrink-0 rounded-full bg-current" />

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

                        {/* ACTIONS */}

                        <div className="mt-4 grid grid-cols-[1fr_1fr_auto] gap-2">

                          <button
                            type="button"
                            onClick={() => editDoctor(doctor)}
                            className="inline-flex min-w-0 min-h-10 items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-2 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-100 sm:px-3"
                          >
                            <Pencil size={14} />
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() => openStatusEditor(doctor)}
                            className="inline-flex min-w-0 min-h-10 items-center justify-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 px-2 py-2 text-xs font-semibold text-teal-700 transition hover:bg-teal-100 sm:px-3"
                          >
                            <Activity size={14} />
                            Status
                          </button>

                          <button
                            type="button"
                            onClick={() => deleteDoctor(doctor.id)}
                            disabled={deletingId === doctor.id}
                            aria-label={`Delete ${doctor.doctor_name}`}
                            title="Delete doctor"
                            className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-rose-200 bg-rose-50 p-2 text-rose-600 transition hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-50"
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
                    </motion.article>
                  );
                })}

              </AnimatePresence>

            </div>
          )}

          {/* LIST FOOTER */}

          {!loading && doctors.length > 0 && (
            <div className="flex flex-col gap-1 border-t border-slate-100 bg-slate-50 px-4 py-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-7">
              <span>
                Showing {filteredDoctors.length} of{" "}
                {doctors.length} registered doctors
              </span>

              {search && (
                <span>
                  Search: "{search}"
                </span>
              )}
            </div>
          )}

        </section>

        {/* AVAILABILITY MODAL */}

        <AnimatePresence>
          {statusDoctor && (

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-3 backdrop-blur-sm sm:p-4"
              onClick={() => {
                if (updatingId !== statusDoctor.id) {
                  setStatusDoctor(null);
                }
              }}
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
                role="dialog"
                aria-modal="true"
                aria-labelledby="availability-title"
                className="my-auto w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl sm:p-6"
              >

                <div className="mb-5 flex items-start justify-between gap-3">

                  <div className="min-w-0">
                    <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                      <Activity size={22} />
                    </div>

                    <h3
                      id="availability-title"
                      className="text-lg font-bold text-slate-900"
                    >
                      Update Availability
                    </h3>

                    <p className="mt-1 wrap-break-word text-sm text-slate-500">
                      {statusDoctor.doctor_name}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStatusDoctor(null)}
                    disabled={updatingId === statusDoctor.id}
                    className="shrink-0 rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
                    aria-label="Close availability editor"
                  >
                    <X size={20} />
                  </button>

                </div>

                <label
                  className={labelClass}
                  htmlFor="availability-modal"
                >
                  Select Availability
                </label>

                <select
                  id="availability-modal"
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

                <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

                  <button
                    type="button"
                    onClick={() => setStatusDoctor(null)}
                    disabled={updatingId === statusDoctor.id}
                    className="min-h-11 rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    onClick={changeAvailability}
                    disabled={updatingId === statusDoctor.id}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-60"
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
