
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  UserRound,
  CalendarDays,
  BedDouble,
  Stethoscope,
  ClipboardCheck,
  CheckCircle2,
  AlertCircle,
  Building2,
  RefreshCw,
} from "lucide-react";
import API from "../api";

const INITIAL_FORM = {
  patientName: "",
  age: "",
  gender: "",
  department: "",
  doctor: "",
  roomNumber: "",
  admissionDate: "",
  symptoms: "",
};

const AdmissionForm = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState(INITIAL_FORM);

  const [departments, setDepartments] = useState([]);
  const [doctors, setDoctors] = useState([]);

  const [loadingOptions, setLoadingOptions] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  // Load departments and doctors from backend
  useEffect(() => {
    const loadOptions = async () => {
      setLoadingOptions(true);
      setError("");

      try {
        const [departmentResponse, doctorResponse] =
          await Promise.all([
            API.get("/departments"),
            API.get("/doctors"),
          ]);

        const departmentData = Array.isArray(departmentResponse.data)
          ? departmentResponse.data
          : departmentResponse.data?.data || [];

        const doctorData = Array.isArray(doctorResponse.data)
          ? doctorResponse.data
          : doctorResponse.data?.data || [];

        setDepartments(
          Array.isArray(departmentData)
            ? departmentData.filter(
                (department) => department.status === "Active"
              )
            : []
        );

        setDoctors(
          Array.isArray(doctorData) ? doctorData : []
        );
      } catch (err) {
        console.error("Admission dropdown loading error:", err);

        setError(
          err.response?.data?.message ||
            "Unable to load departments and doctors. Please refresh and try again."
        );
      } finally {
        setLoadingOptions(false);
      }
    };

    loadOptions();
  }, []);

  // Filter available doctors according to selected department
  const availableDoctors = useMemo(() => {
    if (!formData.department) {
      return [];
    }

    const selectedDepartment = departments.find(
      (department) =>
        String(department.id) === String(formData.department)
    );

    if (!selectedDepartment) {
      return [];
    }

    return doctors.filter((doctor) => {
      const isAvailable =
        doctor.availability === "Available";

      const sameDepartment =
        String(doctor.department_id) ===
          String(selectedDepartment.id) ||
        String(doctor.department_name || "").toLowerCase() ===
          String(selectedDepartment.department_name || "").toLowerCase();

      return isAvailable && sameDepartment;
    });
  }, [doctors, departments, formData.department]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setError("");
  };

  // Handle department selection
  const handleDepartmentChange = (e) => {
    const departmentId = e.target.value;

    setFormData((previousData) => ({
      ...previousData,
      department: departmentId,
      doctor: "",
    }));

    setError("");
  };

  // Save admission
  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setSuccess(false);

    try {
      if (loadingOptions) {
        setError("Please wait until departments and doctors finish loading.");
        return;
      }

      const selectedDepartment = departments.find(
        (department) =>
          String(department.id) === String(formData.department)
      );

      const selectedDoctor = availableDoctors.find(
        (doctor) =>
          String(doctor.id) === String(formData.doctor)
      );

      if (!selectedDepartment) {
        setError("Please select a valid department.");
        return;
      }

      if (!selectedDoctor) {
        setError("Please select an available doctor for this department.");
        return;
      }

      const existingAdmissions = JSON.parse(
        localStorage.getItem("admissions") || "[]"
      );

      if (!Array.isArray(existingAdmissions)) {
        throw new Error("Invalid admission records.");
      }

      const newAdmission = {
        id: Date.now(),
        ...formData,

        age: Number(formData.age),

        department: selectedDepartment.department_name,
        department_id: selectedDepartment.id,

        doctor: selectedDoctor.doctor_name,
        doctor_id: selectedDoctor.id,

        status: "Admitted",
        createdAt: new Date().toISOString(),
      };

      const updatedAdmissions = [
        ...existingAdmissions,
        newAdmission,
      ];

      localStorage.setItem(
        "admissions",
        JSON.stringify(updatedAdmissions)
      );

      setSuccess(true);
      setFormData(INITIAL_FORM);

    } catch (err) {
      console.error("Admission saving error:", err);

      setError(
        "Unable to save admission details. Please try again."
      );
    }
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10";

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Error Message */}
      {error && (
        <div className="mb-6 flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          <AlertCircle size={20} className="mt-0.5 shrink-0" />
          {error}
        </div>
      )}

      {/* Success Message */}
      {success && (
        <div className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
          <div className="flex items-center gap-3">
            <CheckCircle2
              size={25}
              className="text-emerald-600"
            />

            <div>
              <h3 className="font-bold text-emerald-800">
                Patient Admitted Successfully!
              </h3>

              <p className="mt-1 text-sm text-emerald-700">
                The patient admission record has been saved.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate("/admission-list")}
            className="mt-4 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            View Admission List
          </button>
        </div>
      )}

      {/* Dropdown Loading Status */}
      {loadingOptions && (
        <div className="mb-6 flex items-center gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm text-blue-700">
          <RefreshCw size={19} className="animate-spin" />
          Loading hospital departments and available doctors...
        </div>
      )}

      {/* Admission Form */}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-6 md:grid-cols-2"
      >
        {/* Patient Name */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Patient Name *
          </label>

          <div className="relative">
            <UserRound
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              name="patientName"
              value={formData.patientName}
              onChange={handleChange}
              placeholder="Enter patient name"
              required
              className={`${inputClass} pl-10`}
            />
          </div>
        </div>

        {/* Age */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Age *
          </label>

          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            placeholder="Enter patient age"
            min="0"
            max="120"
            required
            className={inputClass}
          />
        </div>

        {/* Gender */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Gender *
          </label>

          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            required
            className={inputClass}
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* Department Dropdown */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Department *
          </label>

          <div className="relative">
            <Building2
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <select
              name="department"
              value={formData.department}
              onChange={handleDepartmentChange}
              required
              disabled={loadingOptions || departments.length === 0}
              className={`${inputClass} pl-10 disabled:cursor-not-allowed disabled:opacity-60`}
            >
              <option value="">
                {loadingOptions
                  ? "Loading departments..."
                  : departments.length === 0
                    ? "No active departments available"
                    : "Select Department"}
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
        </div>

        {/* Doctor Dropdown */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Available Doctor *
          </label>

          <div className="relative">
            <Stethoscope
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <select
              name="doctor"
              value={formData.doctor}
              onChange={handleChange}
              required
              disabled={
                loadingOptions ||
                !formData.department ||
                availableDoctors.length === 0
              }
              className={`${inputClass} pl-10 disabled:cursor-not-allowed disabled:opacity-60`}
            >
              <option value="">
                {!formData.department
                  ? "Select department first"
                  : availableDoctors.length === 0
                    ? "No available doctors in this department"
                    : "Select Doctor"}
              </option>

              {availableDoctors.map((doctor) => (
                <option
                  key={doctor.id}
                  value={doctor.id}
                >
                  {doctor.doctor_name}
                  {doctor.specialization
                    ? ` - ${doctor.specialization}`
                    : ""}
                </option>
              ))}
            </select>
          </div>

          {formData.department && (
            <p className="mt-2 text-xs text-slate-400">
              {availableDoctors.length} available doctor(s) in the selected department.
            </p>
          )}
        </div>

        {/* Room Number */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Room Number
          </label>

          <div className="relative">
            <BedDouble
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              name="roomNumber"
              value={formData.roomNumber}
              onChange={handleChange}
              placeholder="Enter room number"
              className={`${inputClass} pl-10`}
            />
          </div>
        </div>

        {/* Admission Date */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Admission Date
          </label>

          <div className="relative">
            <CalendarDays
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="date"
              name="admissionDate"
              value={formData.admissionDate}
              onChange={handleChange}
              className={`${inputClass} pl-10`}
            />
          </div>
        </div>

        {/* Symptoms */}
        <div className="md:col-span-2">
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Symptoms / Medical Condition
          </label>

          <textarea
            name="symptoms"
            value={formData.symptoms}
            onChange={handleChange}
            placeholder="Describe the patient's symptoms or medical condition..."
            rows="4"
            className={`${inputClass} resize-y`}
          />
        </div>

        {/* Submit Buttons */}
        <div className="flex flex-col gap-3 border-t border-slate-100 pt-6 sm:flex-row md:col-span-2">
          <button
            type="submit"
            disabled={loadingOptions}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-linear-to-r from-teal-600 to-teal-700 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-teal-600/20 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ClipboardCheck size={19} />
            Admit Patient
          </button>

          <button
            type="button"
            onClick={() => {
              setFormData(INITIAL_FORM);
              setError("");
              setSuccess(false);
            }}
            className="rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            Clear Form
          </button>
        </div>
      </form>
    </motion.div>
  );
};

export default AdmissionForm;
