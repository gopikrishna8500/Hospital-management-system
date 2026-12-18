
import React, { useCallback, useEffect, useMemo, useState } from "react";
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
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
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
  const [refreshing, setRefreshing] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const [editingDepartment, setEditingDepartment] = useState(null);

  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadDepartments = useCallback(async (showLoader = false) => {
    if (showLoader) {
      setRefreshing(true);
    }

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
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadDepartments();
  }, [loadDepartments]);

  const showSuccess = (message) => {
    setSuccess(message);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setForm({ ...emptyForm });
    setEditingDepartment(null);
    setError("");
    setSuccess("");
  };

  const editDepartment = (dept) => {
    setEditingDepartment(dept);

    setForm({
      department_name: dept.department_name || "",
      department_head: dept.department_head || "",
      description: dept.description || "",
    });

    setError("");
    setSuccess("");

    document.getElementById("department-form")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    window.setTimeout(() => {
      document.getElementById("department-name")?.focus();
    }, 350);
  };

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

    const isEditing = Boolean(editingDepartment);

    setSubmitting(true);

    const departmentData = {
      department_name: form.department_name.trim(),
      department_head: form.department_head.trim(),
      description: form.description.trim(),
    };

    try {
      if (isEditing) {
        await API.put(
          `/departments/${editingDepartment.id}`,
          departmentData
        );
      } else {
        await API.post("/departments", departmentData);
      }

      setForm({ ...emptyForm });
      setEditingDepartment(null);

      await loadDepartments();

      showSuccess(
        isEditing
          ? "Department updated successfully!"
          : "Department added successfully!"
      );
    } catch (err) {
      console.error("Department save error:", err);

      setError(
        err.response?.data?.message ||
          `Unable to ${isEditing ? "update" : "add"} department. Please try again.`
      );
    } finally {
      setSubmitting(false);
    }
  };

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
        prev.filter((item) => String(item.id) !== String(dept.id))
      );

      if (
        editingDepartment &&
        String(editingDepartment.id) === String(dept.id)
      ) {
        setForm({ ...emptyForm });
        setEditingDepartment(null);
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

  const filteredDepartments = useMemo(() => {
    const searchText = search.toLowerCase().trim();

    if (!searchText) return departments;

    return departments.filter((dept) => {
      return (
        dept.department_name?.toLowerCase().includes(searchText) ||
        dept.department_head?.toLowerCase().includes(searchText) ||
        dept.description?.toLowerCase().includes(searchText) ||
        dept.status?.toLowerCase().includes(searchText)
      );
    });
  }, [departments, search]);

  const activeCount = departments.filter(
    (dept) => dept.status === "Active"
  ).length;

  const inactiveCount = departments.length - activeCount;

  const inputClass =
    "w-full min-h-12 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10";

  const labelClass =
    "mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700";

  return (
    <div className="min-h-screen overflow-x-clip bg-[#f5f8fc] p-3 sm:p-5 md:p-6 lg:p-8">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="mx-auto max-w-7xl space-y-6 sm:space-y-7"
      >
        {/* PAGE HEADER */}
        <motion.header
          variants={itemVariants}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
        >
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-bold tracking-wider text-teal-700 sm:text-sm">
              <Building2 size={17} />
              HOSPITAL ADMINISTRATION
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-slate-800 sm:text-3xl lg:text-4xl">
              Department Management
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
              Create, organize and manage your hospital departments from one
              centralized workspace.
            </p>
          </div>

          <button
            type="button"
            onClick={() => loadDepartments(true)}
            disabled={refreshing || loading}
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-teal-300 hover:bg-teal-50 hover:text-teal-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-100 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            <RefreshCw
              size={17}
              className={refreshing ? "animate-spin" : ""}
            />
            {refreshing ? "Refreshing..." : "Refresh"}
          </button>
        </motion.header>

        {/* HERO BANNER */}
        <motion.section
          variants={itemVariants}
          className="relative isolate overflow-hidden rounded-2xl bg-[#102b46] shadow-lg shadow-slate-200/70 sm:rounded-3xl"
        >
          <img
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=85"
            alt="Healthcare team in a modern hospital"
            loading="lazy"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-30"
          />

          <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#102b46] via-[#123b55]/95 to-teal-900/60" />

          <div className="flex min-h-61.25 flex-col justify-center gap-6 p-5 sm:min-h-65 sm:p-8 md:flex-row md:items-center md:justify-between md:p-10">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold tracking-wider text-teal-100 backdrop-blur-sm sm:text-xs">
                <HeartPulse size={15} />
                ORGANIZED HEALTHCARE
              </div>

              <h2 className="text-2xl font-extrabold leading-tight text-white sm:text-3xl md:text-4xl">
                Every Department.
                <br />
                One Connected Hospital.
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100 sm:text-base">
                Manage medical departments, department heads and operational
                status from one centralized workspace.
              </p>
            </div>

            <motion.div
              whileHover={{ scale: 1.07, rotate: -5 }}
              transition={{ duration: 0.3 }}
              className="hidden h-24 w-24 shrink-0 items-center justify-center rounded-3xl border border-white/20 bg-white/10 text-white shadow-xl backdrop-blur-md md:flex"
            >
              <Stethoscope size={46} strokeWidth={1.5} />
            </motion.div>
          </div>
        </motion.section>

        {/* ALERT MESSAGES */}
        <AnimatePresence mode="wait">
          {error && (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              role="alert"
              className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              <AlertCircle size={19} className="mt-0.5 shrink-0" />

              <span className="min-w-0 flex-1 wrap-break-word leading-6">
                {error}
              </span>

              <button
                type="button"
                onClick={() => setError("")}
                aria-label="Dismiss error"
                className="shrink-0 rounded-lg p-1 transition hover:bg-red-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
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
              aria-live="polite"
              className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-700"
            >
              <CheckCircle2 size={19} className="shrink-0" />
              <span className="flex-1">{success}</span>

              <button
                type="button"
                onClick={() => setSuccess("")}
                aria-label="Dismiss success message"
                className="rounded-lg p-1 transition hover:bg-emerald-100"
              >
                <X size={17} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* SUMMARY CARDS */}
        <motion.section
          variants={itemVariants}
          className="grid grid-cols-1 gap-4 sm:grid-cols-3"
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
        </motion.section>

        {/* ADD / EDIT DEPARTMENT FORM */}
        <motion.section
          id="department-form"
          variants={itemVariants}
          className={`scroll-mt-6 overflow-hidden rounded-2xl border bg-white shadow-sm transition ${
            editingDepartment
              ? "border-blue-200 ring-2 ring-blue-500/10"
              : "border-slate-100"
          }`}
        >
          <div className="flex items-center gap-3 border-b border-slate-100 p-4 sm:p-6">
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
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
              <h2 className="text-base font-bold text-slate-800 sm:text-lg">
                {editingDepartment
                  ? "Edit Department Details"
                  : "Add New Department"}
              </h2>

              <p className="mt-1 text-xs leading-5 text-slate-400">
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

          <form onSubmit={saveDepartment} className="space-y-5 p-4 sm:p-6">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label htmlFor="department-name" className={labelClass}>
                  <Building2 size={16} className="text-teal-600" />
                  Department Name
                </label>

                <input
                  id="department-name"
                  className={inputClass}
                  placeholder="e.g. Cardiology"
                  name="department_name"
                  value={form.department_name}
                  onChange={handleChange}
                  autoComplete="off"
                  maxLength={100}
                  required
                />
              </div>

              <div>
                <label htmlFor="department-head" className={labelClass}>
                  <UserRound size={16} className="text-teal-600" />
                  Department Head
                </label>

                <input
                  id="department-head"
                  className={inputClass}
                  placeholder="Enter department head name"
                  name="department_head"
                  value={form.department_head}
                  onChange={handleChange}
                  autoComplete="name"
                  maxLength={100}
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label htmlFor="department-description" className={labelClass}>
                  <FileText size={16} className="text-teal-600" />
                  Department Description
                </label>

                <textarea
                  id="department-description"
                  className={`${inputClass} min-h-28 resize-y`}
                  placeholder="Describe the department and its medical services..."
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows={4}
                  maxLength={1000}
                  required
                />

                <p className="mt-1 text-right text-[11px] text-slate-400">
                  {form.description.length}/1000 characters
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-end gap-3 border-t border-slate-100 pt-5 sm:flex-row">
              <button
                type="button"
                onClick={resetForm}
                disabled={submitting}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-slate-100 disabled:opacity-50"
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
                whileHover={{ scale: submitting ? 1 : 1.02 }}
                whileTap={{ scale: submitting ? 1 : 0.98 }}
                type="submit"
                disabled={submitting}
                className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-7 py-3 text-sm font-bold text-white shadow-lg transition focus:outline-none focus-visible:ring-4 disabled:cursor-not-allowed disabled:opacity-60 ${
                  editingDepartment
                    ? "bg-linear-to-r from-blue-600 to-blue-700 shadow-blue-600/20 focus-visible:ring-blue-100"
                    : "bg-linear-to-r from-teal-600 to-emerald-600 shadow-teal-600/20 focus-visible:ring-teal-100"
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
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-4 sm:p-6 md:flex-row md:items-center">
            <div>
              <h2 className="text-lg font-extrabold text-slate-800">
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
                aria-label="Search departments"
                placeholder="Search departments..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="min-h-11 w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-10 text-sm outline-none transition focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition hover:bg-slate-200 hover:text-slate-700"
                >
                  <X size={15} />
                </button>
              )}
            </div>
          </div>

          {/* LOADING STATE */}
          {loading ? (
            <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 lg:grid-cols-3 sm:p-6">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="overflow-hidden rounded-2xl border border-slate-100"
                >
                  <div className="h-32 animate-pulse bg-slate-200" />
                  <div className="space-y-4 p-4">
                    <div className="h-4 w-1/2 animate-pulse rounded bg-slate-200" />
                    <div className="h-3 w-3/4 animate-pulse rounded bg-slate-100" />
                    <div className="h-10 animate-pulse rounded-lg bg-slate-100" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredDepartments.length === 0 ? (
            <div className="px-5 py-16 text-center sm:px-6">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                {search ? <Search size={30} /> : <Building2 size={30} />}
              </div>

              <h3 className="font-bold text-slate-700">
                {search ? "No matching departments" : "No departments yet"}
              </h3>

              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-400">
                {search
                  ? "Try another department name, department head or status."
                  : "Add your first hospital department using the form above."}
              </p>

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="mt-4 text-sm font-bold text-teal-600 hover:text-teal-700"
                >
                  Clear Search
                </button>
              )}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 sm:gap-5 sm:p-6 lg:grid-cols-3">
                <AnimatePresence mode="popLayout">
                  {filteredDepartments.map((dept, index) => {
                    const isActive = dept.status === "Active";

                    const isEditing =
                      editingDepartment &&
                      String(editingDepartment.id) === String(dept.id);

                    const imageId =
                      departmentImages[index % departmentImages.length];

                    const isUpdating =
                      String(updatingId) === String(dept.id);

                    const isDeleting =
                      String(deletingId) === String(dept.id);

                    return (
                      <motion.article
                        key={dept.id}
                        layout
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        whileHover={{ y: -4 }}
                        className={`group flex h-full flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition-shadow hover:shadow-xl ${
                          isEditing
                            ? "border-blue-300 ring-2 ring-blue-500/10"
                            : "border-slate-100"
                        }`}
                      >
                        <div className="relative h-32 shrink-0 overflow-hidden bg-slate-100 sm:h-36">
                          <img
                            src={`https://images.unsplash.com/${imageId}?auto=format&fit=crop&w=700&q=80`}
                            alt={`${dept.department_name} medical department`}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />

                          <div className="absolute inset-0 bg-linear-to-t from-[#102b46]/85 via-[#102b46]/10 to-transparent" />

                          <div className="absolute bottom-3 left-4 right-3 flex items-center gap-2 text-white">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/20 bg-white/20 backdrop-blur-md">
                              <Stethoscope size={18} />
                            </div>

                            <span className="min-w-0 wrap-break-word text-sm font-bold">
                              {dept.department_name}
                            </span>
                          </div>

                          <span
                            className={`absolute right-3 top-3 rounded-full px-3 py-1 text-[10px] font-bold shadow-sm ${
                              isActive
                                ? "bg-emerald-100 text-emerald-700"
                                : "bg-red-100 text-red-700"
                            }`}
                          >
                            {dept.status || "Inactive"}
                          </span>
                        </div>

                        <div className="flex flex-1 flex-col space-y-4 p-4">
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                              Department Head
                            </p>

                            <div className="mt-2 flex items-center gap-2">
                              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-600">
                                <UserRound size={16} />
                              </div>

                              <span className="wrap-break-word text-sm font-semibold text-slate-700">
                                {dept.department_head || "Not assigned"}
                              </span>
                            </div>
                          </div>

                          <div className="flex-1">
                            <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                              About Department
                            </p>

                            <p className="line-clamp-3 text-xs leading-5 text-slate-500">
                              {dept.description || "No description available."}
                            </p>
                          </div>

                          {isEditing && (
                            <p className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700">
                              You are currently editing this department.
                            </p>
                          )}

                          <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
                            <button
                              type="button"
                              onClick={() => editDepartment(dept)}
                              disabled={isDeleting}
                              className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700 transition hover:bg-blue-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 disabled:opacity-50"
                            >
                              <Pencil size={14} />
                              Edit
                            </button>

                            <button
                              type="button"
                              onClick={() => changeStatus(dept)}
                              disabled={Boolean(updatingId) || Boolean(deletingId)}
                              className={`inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition focus:outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                                isActive
                                  ? "bg-orange-50 text-orange-700 hover:bg-orange-100 focus-visible:ring-orange-300"
                                  : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100 focus-visible:ring-emerald-300"
                              }`}
                            >
                              {isUpdating ? (
                                <RefreshCw
                                  size={14}
                                  className="animate-spin"
                                />
                              ) : isActive ? (
                                <XCircle size={14} />
                              ) : (
                                <CheckCircle2 size={14} />
                              )}

                              {isUpdating
                                ? "Updating..."
                                : isActive
                                ? "Deactivate"
                                : "Activate"}
                            </button>

                            <button
                              type="button"
                              onClick={() => deleteDepartment(dept)}
                              disabled={Boolean(deletingId) || Boolean(updatingId)}
                              aria-label={`Delete ${dept.department_name}`}
                              title="Delete department"
                              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600 transition hover:bg-red-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-300 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              {isDeleting ? (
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

              <div className="border-t border-slate-100 px-4 py-4 text-center text-xs text-slate-400 sm:px-6">
                Showing {filteredDepartments.length} of {departments.length} departments
              </div>
            </>
          )}
        </motion.section>

        {/* FOOTER */}
        <motion.footer
          variants={itemVariants}
          className="flex flex-col items-center justify-between gap-2 border-t border-slate-200/70 pt-5 pb-2 text-center text-[11px] text-slate-400 sm:flex-row sm:text-left sm:text-xs"
        >
          <p className="font-semibold text-slate-500">
            MediTrack Hospital Management System
          </p>

          <p className="flex items-center gap-1.5">
            <ShieldCheck size={14} />
            Department Administration
          </p>
        </motion.footer>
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
      whileHover={{ y: -4 }}
      className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:shadow-lg"
    >
      <div className="min-w-0">
        <p className="text-sm font-semibold text-slate-500">{title}</p>

        <p className="mt-2 text-3xl font-extrabold tracking-tight text-slate-800">
          {value.toLocaleString("en-IN")}
        </p>

        <p className="mt-1 text-xs text-slate-400">Current records</p>
      </div>

      <div
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl sm:h-14 sm:w-14 ${styles[color]}`}
      >
        <Icon size={25} />
      </div>
    </motion.div>
  );
};

export default AdminDepartments;
