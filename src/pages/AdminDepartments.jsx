
import React, { useEffect, useState } from "react";
import API from "../api";
import { motion, AnimatePresence } from "framer-motion";

import {
  Building2,
  Plus,
  Stethoscope,
  UserRound,
  FileText,
  Trash2,
  RefreshCw,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  Search,
  HeartPulse,
  AlertCircle,
  Pencil,
  Save,
  X,
} from "lucide-react";

const emptyForm = {
  department_name: "",
  department_head: "",
  description: "",
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45 },
  },
};

const departmentImages = [
  "photo-1551076805-e1869033e561",
  "photo-1579684385127-1ef15d508118",
  "photo-1584982751601-97dcc096659c",
  "photo-1559757175-0eb30cd8c063",
];

const AdminDepartments = () => {
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState({ ...emptyForm });

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const [editingDepartment, setEditingDepartment] = useState(null);

  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // LOAD DEPARTMENTS
  const loadDepartments = async (showLoader = false) => {
    if (showLoader) setLoading(true);

    setError("");

    try {
      const res = await API.get("/departments");

      const data = Array.isArray(res.data)
        ? res.data
        : Array.isArray(res.data?.data)
        ? res.data.data
        : Array.isArray(res.data?.departments)
        ? res.data.departments
        : [];

      setDepartments(data);
    } catch (err) {
      console.error("Department loading error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load departments. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  // SUCCESS MESSAGE
  const showSuccess = (message) => {
    setSuccess(message);

    window.setTimeout(() => {
      setSuccess("");
    }, 3500);
  };

  // INPUT HANDLER
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // RESET FORM
  const resetForm = () => {
    setForm({ ...emptyForm });
    setEditingDepartment(null);
    setError("");
  };

  // EDIT DEPARTMENT
  const editDepartment = (dept) => {
    setEditingDepartment(dept);

    setForm({
      department_name: dept.department_name || "",
      department_head: dept.department_head || "",
      description: dept.description || "",
    });

    setError("");
    setSuccess("");

    window.setTimeout(() => {
      document.getElementById("department-form")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  // ADD / UPDATE DEPARTMENT
  const saveDepartment = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (
      !form.department_name.trim() ||
      !form.department_head.trim() ||
      !form.description.trim()
    ) {
      setError("Please fill in all department details.");
      return;
    }

    setSubmitting(true);

    const departmentData = {
      department_name: form.department_name.trim(),
      department_head: form.department_head.trim(),
      description: form.description.trim(),
    };

    try {
      if (editingDepartment) {
        await API.put(
          `/departments/${editingDepartment.id}`,
          departmentData
        );

        showSuccess("Department updated successfully!");
      } else {
        await API.post("/departments", departmentData);

        showSuccess("Department added successfully!");
      }

      setForm({ ...emptyForm });
      setEditingDepartment(null);

      await loadDepartments();
    } catch (err) {
      console.error("Department save error:", err);

      setError(
        err.response?.data?.message ||
          `Unable to ${editingDepartment ? "update" : "add"} department. Please try again.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  // CHANGE DEPARTMENT STATUS
  const changeStatus = async (dept) => {
    const status = dept.status === "Active" ? "Inactive" : "Active";

    setUpdatingId(dept.id);
    setError("");
    setSuccess("");

    try {
      await API.put(`/departments/${dept.id}`, { status });

      setDepartments((prev) =>
        prev.map((item) =>
          String(item.id) === String(dept.id)
            ? { ...item, status }
            : item
        )
      );

      showSuccess(`${dept.department_name} is now ${status}.`);
    } catch (err) {
      console.error("Status update error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to update department status."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  // DELETE DEPARTMENT
  const deleteDepartment = async (dept) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${dept.department_name}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    setDeletingId(dept.id);
    setError("");
    setSuccess("");

    try {
      await API.delete(`/departments/${dept.id}`);

      setDepartments((prev) =>
        prev.filter(
          (item) => String(item.id) !== String(dept.id)
        )
      );

      if (
        editingDepartment &&
        String(editingDepartment.id) === String(dept.id)
      ) {
        resetForm();
      }

      showSuccess("Department deleted successfully.");
    } catch (err) {
      console.error("Delete department error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to delete department. Please try again."
      );
    } finally {
      setDeletingId(null);
    }
  };

  // SEARCH FILTER
  const filteredDepartments = departments.filter((dept) => {
    const searchText = search.toLowerCase().trim();

    return (
      dept.department_name?.toLowerCase().includes(searchText) ||
      dept.department_head?.toLowerCase().includes(searchText) ||
      dept.description?.toLowerCase().includes(searchText)
    );
  });

  // STATISTICS
  const activeCount = departments.filter(
    (dept) => dept.status === "Active"
  ).length;

  const inactiveCount = departments.length - activeCount;

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 placeholder:text-slate-400";

  const labelClass =
    "mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700";

  return (
    <div className="min-h-screen bg-[#f5f8fc] p-4 sm:p-6 lg:p-8">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="mx-auto max-w-7xl space-y-7"
      >
        {/* PAGE HEADER */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
        >
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-teal-700">
              <Building2 size={17} />
              HOSPITAL ADMINISTRATION
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-slate-800 sm:text-3xl">
              Department Management
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Create, organize and manage your hospital departments.
            </p>
          </div>

          <button
            onClick={() => loadDepartments(true)}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-teal-300 hover:text-teal-700 disabled:opacity-50"
          >
            <RefreshCw
              size={17}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </motion.div>

        {/* HERO BANNER */}
        <motion.section
          variants={itemVariants}
          className="relative isolate overflow-hidden rounded-3xl bg-[#102b46] shadow-xl"
        >
          <img
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=85"
            alt="Healthcare team in a modern hospital"
            loading="lazy"
            className="absolute inset-0 -z-20 h-full w-full object-cover opacity-30"
          />

          <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#102b46] via-[#123b55]/95 to-teal-900/50" />

          <div className="flex flex-col gap-5 p-7 sm:p-9 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-teal-100 backdrop-blur-sm">
                <HeartPulse size={15} />
                ORGANIZED HEALTHCARE
              </div>

              <h2 className="text-2xl font-bold leading-tight text-white sm:text-3xl">
                Every Department.
                <br />
                One Connected Hospital.
              </h2>

              <p className="mt-3 text-sm leading-6 text-blue-100">
                Manage medical departments, department heads and operational
                status from one centralized workspace.
              </p>
            </div>

            <motion.div
              whileHover={{ scale: 1.07, rotate: -5 }}
              className="hidden h-24 w-24 shrink-0 items-center justify-center rounded-3xl border border-white/20 bg-white/10 text-white backdrop-blur-md md:flex"
            >
              <Stethoscope size={46} strokeWidth={1.5} />
            </motion.div>
          </div>
        </motion.section>

        {/* ALERTS */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              <AlertCircle size={19} className="shrink-0" />
              <span className="flex-1">{error}</span>

              <button
                onClick={() => setError("")}
                aria-label="Dismiss error"
                className="font-bold"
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
              <CheckCircle2 size={19} className="shrink-0" />
              {success}
            </motion.div>
          )}
        </AnimatePresence>

        {/* SUMMARY CARDS */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 gap-5 sm:grid-cols-3"
        >
          <SummaryCard
            title="Total Departments"
            value={departments.length}
            icon={Building2}
            color="blue"
          />

          <SummaryCard
            title="Active Departments"
            value={activeCount}
            icon={CheckCircle2}
            color="teal"
          />

          <SummaryCard
            title="Inactive Departments"
            value={inactiveCount}
            icon={XCircle}
            color="orange"
          />
        </motion.div>

        {/* ADD / EDIT DEPARTMENT FORM */}
        <motion.section
          id="department-form"
          variants={itemVariants}
          className={`scroll-mt-6 overflow-hidden rounded-2xl border bg-white shadow-sm ${
            editingDepartment
              ? "border-blue-200 ring-2 ring-blue-500/10"
              : "border-slate-100"
          }`}
        >
          <div className="flex items-center gap-3 border-b border-slate-100 p-5 sm:p-6">
            <div
              className={`rounded-xl p-3 ${
                editingDepartment
                  ? "bg-blue-50 text-blue-700"
                  : "bg-teal-50 text-teal-600"
              }`}
            >
              {editingDepartment ? (
                <Pencil size={21} />
              ) : (
                <Plus size={21} />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <h2 className="text-lg font-bold text-slate-800">
                {editingDepartment
                  ? "Edit Department Details"
                  : "Add New Department"}
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                {editingDepartment
                  ? `Updating ${editingDepartment.department_name}`
                  : "Enter the details to register a new hospital department."}
              </p>
            </div>

            {editingDepartment && (
              <span className="hidden rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 sm:inline-flex">
                Editing Mode
              </span>
            )}
          </div>

          <form onSubmit={saveDepartment} className="space-y-5 p-5 sm:p-6">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label className={labelClass}>
                  <Building2 size={16} className="text-teal-600" />
                  Department Name
                </label>

                <input
                  className={inputClass}
                  placeholder="e.g. Cardiology"
                  name="department_name"
                  value={form.department_name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>
                  <UserRound size={16} className="text-teal-600" />
                  Department Head
                </label>

                <input
                  className={inputClass}
                  placeholder="Enter department head name"
                  name="department_head"
                  value={form.department_head}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label className={labelClass}>
                  <FileText size={16} className="text-teal-600" />
                  Department Description
                </label>

                <textarea
                  className={`${inputClass} min-h-28 resize-y`}
                  placeholder="Describe the department and its medical services..."
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  required
                  rows={4}
                />
              </div>
            </div>

            <div className="flex flex-col justify-end gap-3 border-t border-slate-100 pt-5 sm:flex-row">
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                {editingDepartment ? (
                  <>
                    <X size={17} />
                    Cancel Editing
                  </>
                ) : (
                  "Clear Form"
                )}
              </button>

              <motion.button
                whileHover={{ scale: submitting ? 1 : 1.025 }}
                whileTap={{ scale: submitting ? 1 : 0.97 }}
                type="submit"
                disabled={submitting}
                className={`inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3 text-sm font-bold text-white shadow-lg transition disabled:cursor-not-allowed disabled:opacity-60 ${
                  editingDepartment
                    ? "bg-linear-to-r from-blue-600 to-blue-700 shadow-blue-600/20"
                    : "bg-linear-to-r from-teal-600 to-emerald-600 shadow-teal-600/20"
                }`}
              >
                {submitting ? (
                  <RefreshCw size={18} className="animate-spin" />
                ) : editingDepartment ? (
                  <Save size={18} />
                ) : (
                  <Plus size={18} />
                )}

                {submitting
                  ? editingDepartment
                    ? "Updating Department..."
                    : "Adding Department..."
                  : editingDepartment
                  ? "Update Department"
                  : "Add Department"}
              </motion.button>
            </div>
          </form>
        </motion.section>

        {/* DEPARTMENT DIRECTORY */}
        <motion.section
          variants={itemVariants}
          className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:p-6 md:flex-row md:items-center">
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Department Directory
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                View and manage all registered departments.
              </p>
            </div>

            <div className="relative w-full md:max-w-xs">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="search"
                placeholder="Search departments..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10"
              />
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-48 animate-pulse rounded-xl bg-slate-100"
                />
              ))}
            </div>
          ) : filteredDepartments.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <Building2 size={30} />
              </div>

              <h3 className="font-bold text-slate-700">
                {search ? "No matching departments" : "No departments yet"}
              </h3>

              <p className="mt-2 text-sm text-slate-400">
                {search
                  ? "Try searching with another department name."
                  : "Add your first hospital department using the form above."}
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 lg:grid-cols-3 sm:p-6">
                <AnimatePresence mode="popLayout">
                  {filteredDepartments.map((dept, index) => {
                    const isActive = dept.status === "Active";
                    const isEditing =
                      editingDepartment &&
                      String(editingDepartment.id) === String(dept.id);

                    const imageId =
                      departmentImages[index % departmentImages.length];

                    return (
                      <motion.article
                        key={dept.id}
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.35 }}
                        whileHover={{ y: -5 }}
                        className={`group overflow-hidden rounded-2xl border bg-white shadow-sm transition-shadow hover:shadow-xl ${
                          isEditing
                            ? "border-blue-300 ring-2 ring-blue-500/10"
                            : "border-slate-100"
                        }`}
                      >
                        <div className="relative h-32 overflow-hidden bg-slate-100">
                          <img
                            src={`https://images.unsplash.com/${imageId}?auto=format&fit=crop&w=700&q=80`}
                            alt={`${dept.department_name} medical department`}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />

                          <div className="absolute inset-0 bg-linear-to-t from-[#102b46]/80 to-transparent" />

                          <div className="absolute bottom-3 left-4 flex items-center gap-2 text-white">
                            <div className="rounded-lg bg-white/20 p-2 backdrop-blur-md">
                              <Stethoscope size={18} />
                            </div>

                            <span className="text-sm font-bold">
                              {dept.department_name}
                            </span>
                          </div>

                          <span
                            className={`absolute right-3 top-3 rounded-full px-3 py-1 text-[10px] font-bold ${
                              isActive
                                ? "bg-emerald-100 text-emerald-700"
                                : "bg-red-100 text-red-700"
                            }`}
                          >
                            {dept.status || "Inactive"}
                          </span>
                        </div>

                        <div className="space-y-4 p-4">
                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                              Department Head
                            </p>

                            <div className="mt-2 flex items-center gap-2">
                              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-50 text-teal-600">
                                <UserRound size={16} />
                              </div>

                              <span className="text-sm font-semibold text-slate-700">
                                {dept.department_head || "Not assigned"}
                              </span>
                            </div>
                          </div>

                          <p className="min-h-10 text-xs leading-5 text-slate-500">
                            {dept.description || "No description available."}
                          </p>

                          {isEditing && (
                            <p className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700">
                              You are currently editing this department.
                            </p>
                          )}

                          <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
                            {/* EDIT BUTTON */}
                            <button
                              type="button"
                              onClick={() => editDepartment(dept)}
                              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2.5 text-xs font-bold text-blue-700 transition hover:bg-blue-100"
                            >
                              <Pencil size={14} />
                              Edit
                            </button>

                            {/* STATUS BUTTON */}
                            <button
                              type="button"
                              onClick={() => changeStatus(dept)}
                              disabled={updatingId === dept.id}
                              className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2.5 text-xs font-bold transition disabled:opacity-50 ${
                                isActive
                                  ? "bg-orange-50 text-orange-700 hover:bg-orange-100"
                                  : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                              }`}
                            >
                              {updatingId === dept.id ? (
                                <RefreshCw
                                  size={14}
                                  className="animate-spin"
                                />
                              ) : isActive ? (
                                <XCircle size={14} />
                              ) : (
                                <CheckCircle2 size={14} />
                              )}

                              {updatingId === dept.id
                                ? "Updating..."
                                : isActive
                                ? "Deactivate"
                                : "Activate"}
                            </button>

                            {/* DELETE BUTTON */}
                            <button
                              type="button"
                              onClick={() => deleteDepartment(dept)}
                              disabled={deletingId === dept.id}
                              aria-label={`Delete ${dept.department_name}`}
                              className="flex h-9 w-10 items-center justify-center rounded-lg bg-red-50 text-red-600 transition hover:bg-red-100 disabled:opacity-50"
                            >
                              {deletingId === dept.id ? (
                                <RefreshCw
                                  size={15}
                                  className="animate-spin"
                                />
                              ) : (
                                <Trash2 size={15} />
                              )}
                            </button>
                          </div>
                        </div>
                      </motion.article>
                    );
                  })}
                </AnimatePresence>
              </div>

              <div className="border-t border-slate-100 px-6 py-4 text-xs text-slate-400">
                Showing {filteredDepartments.length} of {departments.length} departments
              </div>
            </>
          )}
        </motion.section>

        {/* FOOTER */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col items-center justify-between gap-2 pb-2 text-center text-xs text-slate-400 sm:flex-row"
        >
          <p>MediTrack Hospital Management System</p>

          <p className="flex items-center gap-1.5">
            <ShieldCheck size={14} />
            Department Administration
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

// SUMMARY CARD
const SummaryCard = ({ title, value, icon: Icon, color }) => {
  const styles = {
    blue: "bg-blue-50 text-blue-600",
    teal: "bg-teal-50 text-teal-600",
    orange: "bg-orange-50 text-orange-600",
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:shadow-lg"
    >
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>

        <p className="mt-2 text-3xl font-extrabold text-slate-800">
          {value}
        </p>

        <p className="mt-1 text-xs text-slate-400">Current records</p>
      </div>

      <div className={`rounded-2xl p-4 ${styles[color]}`}>
        <Icon size={25} />
      </div>
    </motion.div>
  );
};

export default AdminDepartments;
