
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import { motion } from "framer-motion";
import {
  UserRound,
  Mail,
  Phone,
  Stethoscope,
  Building2,
  CalendarDays,
  Clock3,
  CreditCard,
  ShieldCheck,
  HeartPulse,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  LockKeyhole,
  CalendarCheck,
  Activity,
} from "lucide-react";

const AppointmentForm = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    patient_id: "",
    patient_name: "",
    email: "",
    mobile: "",
    doctor_name: "",
    department: "",
    appointment_date: "",
    appointment_time: "",
  });

  const [doctors, setDoctors] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [selectedDoctorId, setSelectedDoctorId] = useState("");
  const [doctorsLoading, setDoctorsLoading] = useState(true);

  const [loading, setLoading] = useState(false);
  const [razorpayLoaded, setRazorpayLoaded] = useState(
    Boolean(window.Razorpay)
  );

  const CONSULTATION_FEE = 500;

  // LOAD DOCTORS AND DEPARTMENTS FROM BACKEND
  useEffect(() => {
    const fetchDoctorsAndDepartments = async () => {
      try {
        setDoctorsLoading(true);

        const [doctorsResponse, departmentsResponse] =
          await Promise.all([
            API.get("/doctors"),
            API.get("/departments"),
          ]);

        const doctorsData =
          doctorsResponse.data?.data || doctorsResponse.data || [];

        const departmentsData =
          departmentsResponse.data?.data ||
          departmentsResponse.data ||
          [];

        setDoctors(
          Array.isArray(doctorsData) ? doctorsData : []
        );

        setDepartments(
          Array.isArray(departmentsData)
            ? departmentsData
            : []
        );
      } catch (error) {
        console.error(
          "Unable to load doctors and departments:",
          error.response?.data || error
        );

        alert(
          "Unable to load doctors and departments. Please refresh the page."
        );
      } finally {
        setDoctorsLoading(false);
      }
    };

    fetchDoctorsAndDepartments();
  }, []);

  // LOAD RAZORPAY SCRIPT
  useEffect(() => {
    if (window.Razorpay) {
      setRazorpayLoaded(true);
      return;
    }

    const existingScript = document.querySelector(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
    );

    const script = existingScript || document.createElement("script");

    const handleLoad = () => setRazorpayLoaded(true);

    const handleError = () => {
      setRazorpayLoaded(false);
      alert("Unable to load Razorpay. Please refresh the page.");
    };

    script.addEventListener("load", handleLoad);
    script.addEventListener("error", handleError);

    if (!existingScript) {
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      document.body.appendChild(script);
    }

    return () => {
      script.removeEventListener("load", handleLoad);
      script.removeEventListener("error", handleError);
    };
  }, []);

  const handleChange = (e) => {
    setForm((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  // GET THE CORRECT DEPARTMENT FOR A DOCTOR
  const getDoctorDepartment = (doctor) => {
    if (!doctor) {
      return "";
    }

    // FIRST: Match using department_id
    // This is the most reliable relationship.
    const matchingDepartment = departments.find(
      (department) =>
        String(department.id) === String(doctor.department_id)
    );

    if (matchingDepartment) {
      return matchingDepartment.department_name;
    }

    // SECOND: Use department_name only if department_id
    // is not available or cannot be matched.
    if (doctor.department_name) {
      const nameMatch = departments.find(
        (department) =>
          department.department_name?.trim().toLowerCase() ===
          doctor.department_name.trim().toLowerCase()
      );

      if (nameMatch) {
        return nameMatch.department_name;
      }
    }

    // Do not use specialization as a department fallback.
    return "";
  };

  // SHOW ONLY AVAILABLE DOCTORS
  const availableDoctors = doctors.filter(
    (doctor) =>
      String(doctor.availability || "").toLowerCase() ===
      "available"
  );

  // HANDLE DOCTOR SELECTION USING DOCTOR ID
  const handleDoctorChange = (e) => {
    const doctorId = e.target.value;

    setSelectedDoctorId(doctorId);

    const selectedDoctor = doctors.find(
      (doctor) => String(doctor.id) === String(doctorId)
    );

    if (!selectedDoctor) {
      setForm((previous) => ({
        ...previous,
        doctor_name: "",
        department: "",
      }));

      return;
    }

    const correctDepartment =
      getDoctorDepartment(selectedDoctor);

    setForm((previous) => ({
      ...previous,
      doctor_name: selectedDoctor.doctor_name || "",
      department: correctDepartment,
    }));
  };

  const handleSubmit = async () => {
    if (
      !form.patient_name.trim() ||
      !form.email.trim() ||
      !form.mobile.trim() ||
      !form.doctor_name ||
      !form.department ||
      !form.appointment_date ||
      !form.appointment_time
    ) {
      alert("Please fill all required fields");
      return;
    }

    if (!razorpayLoaded || !window.Razorpay) {
      alert("Payment gateway is still loading. Please try again.");
      return;
    }

    setLoading(true);

    try {
      const orderResponse = await API.post("/payment/create-order", {
        amount: CONSULTATION_FEE,
      });

      const { order } = orderResponse.data;

      if (!order || !order.id) {
        throw new Error("Unable to create payment order");
      }

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: "MediTrack Hospital",
        description: "Hospital Consultation",
        order_id: order.id,

        prefill: {
          name: form.patient_name,
          email: form.email,
          contact: form.mobile,
        },

        theme: {
          color: "#0d9488",
        },

        handler: async function (response) {
          try {
            const bookingResponse = await API.post("/appointments", {
              ...form,
              payment_id: response.razorpay_payment_id,
              order_id: response.razorpay_order_id,
              payment_status: "PAID",
            });

            const appointment = bookingResponse.data?.data;

            if (
              bookingResponse.data?.success !== true ||
              !appointment
            ) {
              throw new Error(
                bookingResponse.data?.message ||
                  "Appointment could not be saved"
              );
            }

            navigate("/appointment-confirmation", {
              replace: true,
              state: {
                appointment,
                paymentId: response.razorpay_payment_id,
                amount: CONSULTATION_FEE,
              },
            });
          } catch (error) {
            console.error(
              "Appointment saving error:",
              error.response?.data || error
            );

            alert(
              "Your payment was successful, but we could not confirm your appointment. Please contact the hospital with your Payment ID: " +
                response.razorpay_payment_id
            );

            setLoading(false);
          }
        },

        modal: {
          ondismiss: function () {
            setLoading(false);
          },
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", function (response) {
        console.error("Razorpay payment failed:", response.error);

        alert(
          response.error?.description ||
            "Payment failed. Please try again."
        );

        setLoading(false);
      });

      razorpay.open();
    } catch (error) {
      console.error(
        "Payment error:",
        error.response?.data || error
      );

      alert(
        error.response?.data?.message ||
          error.message ||
          "Unable to start payment. Please try again."
      );

      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50/80 py-3.5 pl-11 pr-4 text-sm text-slate-800 outline-none transition duration-300 placeholder:text-slate-400 hover:border-slate-300 focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10";

  const labelClass =
    "mb-2 block text-sm font-semibold text-slate-700";

  const FieldIcon = ({ icon: Icon }) => (
    <Icon
      size={18}
      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
    />
  );

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-7">

        {/* HERO BANNER */}
        <motion.section
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative isolate overflow-hidden rounded-3xl bg-slate-950 shadow-xl"
        >
          <img
            src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1800&q=85"
            alt="Doctor providing patient consultation"
            className="absolute inset-0 -z-20 h-full w-full object-cover opacity-30"
          />

          <div className="absolute inset-0 -z-10 bg-linear-to-r from-slate-950 via-slate-950/90 to-teal-950/60" />

          <div className="relative grid gap-8 p-7 sm:p-10 lg:grid-cols-[1fr_300px] lg:items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-400/10 px-4 py-2 text-xs font-semibold tracking-wider text-teal-300">
                <Sparkles size={15} />
                YOUR HEALTH MATTERS
              </div>

              <h1 className="max-w-2xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                Book Your
                <span className="block text-teal-400">
                  Appointment
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                Schedule your consultation with our experienced
                medical professionals. Your journey towards better
                health starts here.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <span className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white backdrop-blur">
                  <ShieldCheck size={17} className="text-teal-400" />
                  Secure Booking
                </span>

                <span className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white backdrop-blur">
                  <HeartPulse size={17} className="text-teal-400" />
                  Expert Doctors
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
                  <Stethoscope size={25} />
                </div>

                <div>
                  <p className="font-semibold text-white">
                    Quality Healthcare
                  </p>

                  <p className="text-xs text-slate-300">
                    Care you can trust
                  </p>
                </div>
              </div>

              <div className="my-5 h-px bg-white/15" />

              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-300">
                  Consultation Fee
                </span>

                <span className="text-2xl font-bold text-teal-300">
                  ₹{CONSULTATION_FEE}
                </span>
              </div>

              <p className="mt-3 text-xs text-slate-400">
                Secure online payment powered by Razorpay.
              </p>
            </motion.div>
          </div>
        </motion.section>

        {/* MAIN CONTENT */}
        <div className="grid items-start gap-7 lg:grid-cols-[1fr_350px]">

          {/* BOOKING FORM */}
          <motion.section
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm"
          >
            <div className="border-b border-slate-100 p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-teal-50 p-3 text-teal-600">
                  <CalendarCheck size={23} />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    Appointment Details
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Enter your information to schedule a consultation.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-7 p-6 sm:p-8">

              {/* PATIENT INFORMATION */}
              <div>
                <div className="mb-5 flex items-center gap-2">
                  <UserRound size={19} className="text-teal-600" />

                  <h3 className="font-bold text-slate-800">
                    Patient Information
                  </h3>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">

                  <div className="sm:col-span-2">
                    <label className={labelClass}>
                      Patient ID
                      <span className="ml-2 text-xs font-normal text-slate-400">
                        Optional
                      </span>
                    </label>

                    <div className="relative">
                      <FieldIcon icon={UserRound} />

                      <input
                        name="patient_id"
                        placeholder="Enter patient ID if available"
                        value={form.patient_id}
                        onChange={handleChange}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>
                      Patient Name *
                    </label>

                    <div className="relative">
                      <FieldIcon icon={UserRound} />

                      <input
                        name="patient_name"
                        placeholder="Enter full name"
                        value={form.patient_name}
                        onChange={handleChange}
                        className={inputClass}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>
                      Mobile Number *
                    </label>

                    <div className="relative">
                      <FieldIcon icon={Phone} />

                      <input
                        type="tel"
                        name="mobile"
                        placeholder="Enter mobile number"
                        value={form.mobile}
                        onChange={handleChange}
                        className={inputClass}
                        required
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label className={labelClass}>
                      Email Address *
                    </label>

                    <div className="relative">
                      <FieldIcon icon={Mail} />

                      <input
                        type="email"
                        name="email"
                        placeholder="Enter your email address"
                        value={form.email}
                        onChange={handleChange}
                        className={inputClass}
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="h-px bg-slate-100" />

              {/* DOCTOR INFORMATION */}
              <div>
                <div className="mb-5 flex items-center gap-2">
                  <Stethoscope size={19} className="text-teal-600" />

                  <h3 className="font-bold text-slate-800">
                    Doctor & Department
                  </h3>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">

                  <div className="sm:col-span-2">
                    <label className={labelClass}>
                      Select Doctor *
                    </label>

                    <div className="relative">
                      <FieldIcon icon={Stethoscope} />

                      <select
                        value={selectedDoctorId}
                        onChange={handleDoctorChange}
                        className={`${inputClass} appearance-none`}
                        required
                        disabled={doctorsLoading}
                      >
                        <option value="">
                          {doctorsLoading
                            ? "Loading doctors..."
                            : "Choose an available doctor"}
                        </option>

                        {availableDoctors.map((doctor) => {
                          const departmentName =
                            getDoctorDepartment(doctor);

                          return (
                            <option
                              key={doctor.id}
                              value={doctor.id}
                              disabled={!departmentName}
                            >
                              {doctor.doctor_name}
                              {" ("}
                              {departmentName || "Department not linked"}
                              {")"}
                            </option>
                          );
                        })}
                      </select>
                    </div>

                    <p className="mt-2 text-xs text-slate-400">
                      Doctors are loaded from your hospital database.
                      Only available doctors with a linked department
                      can be selected.
                    </p>

                    {!doctorsLoading &&
                      availableDoctors.length === 0 && (
                        <p className="mt-2 text-xs font-medium text-amber-600">
                          No available doctors found. Please check
                          doctor availability in the admin panel.
                        </p>
                      )}
                  </div>

                  <div className="sm:col-span-2">
                    <label className={labelClass}>
                      Department
                    </label>

                    <div className="relative">
                      <FieldIcon icon={Building2} />

                      <input
                        name="department"
                        value={form.department}
                        placeholder="Automatically selected from doctor"
                        readOnly
                        className={`${inputClass} cursor-not-allowed bg-slate-100 text-slate-500`}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="h-px bg-slate-100" />

              {/* SCHEDULE */}
              <div>
                <div className="mb-5 flex items-center gap-2">
                  <CalendarDays size={19} className="text-teal-600" />

                  <h3 className="font-bold text-slate-800">
                    Appointment Schedule
                  </h3>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">

                  <div>
                    <label className={labelClass}>
                      Appointment Date *
                    </label>

                    <div className="relative">
                      <FieldIcon icon={CalendarDays} />

                      <input
                        type="date"
                        name="appointment_date"
                        value={form.appointment_date}
                        onChange={handleChange}
                        min={new Date().toLocaleDateString("en-CA")}
                        className={inputClass}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>
                      Appointment Time *
                    </label>

                    <div className="relative">
                      <FieldIcon icon={Clock3} />

                      <input
                        type="time"
                        name="appointment_time"
                        value={form.appointment_time}
                        onChange={handleChange}
                        className={inputClass}
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* PAYMENT */}
              <motion.div
                whileHover={{ scale: 1.01 }}
                className="rounded-2xl border border-teal-100 bg-linear-to-br from-teal-50 to-cyan-50 p-5 sm:p-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                      <CreditCard size={18} className="text-teal-700" />
                      Consultation Fee
                    </div>

                    <p className="mt-1 text-xs text-slate-500">
                      One-time consultation payment
                    </p>
                  </div>

                  <span className="text-3xl font-bold text-teal-700">
                    ₹{CONSULTATION_FEE}
                  </span>
                </div>
              </motion.div>

              {/* SUBMIT BUTTON */}
              <motion.button
                type="button"
                whileHover={
                  !loading && razorpayLoaded ? { scale: 1.01 } : {}
                }
                whileTap={
                  !loading && razorpayLoaded ? { scale: 0.98 } : {}
                }
                onClick={handleSubmit}
                disabled={loading || !razorpayLoaded}
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-linear-to-r from-teal-600 to-emerald-600 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-teal-600/20 transition hover:from-teal-700 hover:to-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Processing Payment...
                  </>
                ) : !razorpayLoaded ? (
                  "Loading Payment Gateway..."
                ) : (
                  <>
                    <LockKeyhole size={18} />
                    Pay ₹{CONSULTATION_FEE} & Book Appointment
                    <ArrowRight size={18} />
                  </>
                )}
              </motion.button>

              <p className="flex items-center justify-center gap-2 text-center text-xs text-slate-400">
                <ShieldCheck size={15} className="text-teal-600" />
                Secure payment powered by Razorpay.
              </p>
            </div>
          </motion.section>

          {/* SIDE PANEL */}
          <motion.aside
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35 }}
            className="space-y-5"
          >
            <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&q=85"
                alt="Medical doctor"
                className="h-52 w-full object-cover"
              />

              <div className="p-6">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-700">
                  <Activity size={14} />
                  MEDICAL CARE
                </div>

                <h3 className="text-lg font-bold text-slate-900">
                  Your Health, Our Priority
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Connect with qualified healthcare professionals
                  and take the next step towards better health.
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
              <h3 className="font-bold text-slate-900">
                Booking Process
              </h3>

              <div className="mt-5 space-y-5">
                {[
                  {
                    title: "Enter Patient Details",
                    description: "Provide your contact information.",
                  },
                  {
                    title: "Choose Your Doctor",
                    description: "Select an available medical professional.",
                  },
                  {
                    title: "Select Date & Time",
                    description: "Choose your preferred consultation slot.",
                  },
                  {
                    title: "Complete Payment",
                    description: "Pay securely through Razorpay.",
                  },
                ].map((step, index) => (
                  <div key={step.title} className="flex gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-50 text-sm font-bold text-teal-700">
                      {index + 1}
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        {step.title}
                      </p>

                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
              <div className="flex items-center gap-2 text-emerald-700">
                <CheckCircle2 size={19} />

                <p className="text-sm font-bold">
                  Secure Appointment Booking
                </p>
              </div>

              <p className="mt-2 text-xs leading-5 text-emerald-800/75">
                Your booking is submitted after successful payment.
                Keep your payment confirmation for reference.
              </p>
            </div>
          </motion.aside>
        </div>

        {/* FOOTER */}
        <div className="flex flex-wrap items-center justify-center gap-2 py-3 text-xs text-slate-400">
          <ShieldCheck size={15} />
          MediTrack Hospital Management System
          <span>•</span>
          Secure Patient Booking
        </div>
      </div>
    </div>
  );
};

export default AppointmentForm;
