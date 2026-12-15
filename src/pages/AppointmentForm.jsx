import React, { useState, useEffect } from "react";
import API from "../api";
import { doctorsData } from "../data/doctorsData";
const AppointmentForm = () => {
  /* =========================
     STATE
  ========================= */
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
  const [loading, setLoading] = useState(false);
  const CONSULTATION_FEE = 500;
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  /* =========================
     HANDLE INPUT CHANGE
  ========================= */
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  /* =========================
     HANDLE DOCTOR SELECT
  ========================= */
  const handleDoctorChange = (e) => {
    const selectedDoctor = doctorsData.find(
      (doc) => doc.name === e.target.value
    );

    setForm({
      ...form,
      doctor_name: selectedDoctor.name,
      department: selectedDoctor.specialization,
    });
  };

  /* =========================
     HANDLE SUBMIT
  ========================= */
  const handleSubmit = async () => {
    if (
      !form.patient_name ||
      !form.email ||
      !form.mobile ||
      !form.doctor_name ||
      !form.department ||
      !form.appointment_date ||
      !form.appointment_time
    ) {
      alert("Please fill all required fields");
      return;
    }

    setLoading(true);

    try {
      // 1. Create Razorpay order
      const orderResponse = await API.post("/payment/create-order", {
        amount: CONSULTATION_FEE,
      });

      const { order } = orderResponse.data;

      // 2. Razorpay Checkout
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: "MediTrack",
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
            // 3. Save appointment after successful payment
            await API.post("/appointments", {
              ...form,
              payment_id: response.razorpay_payment_id,
              order_id: response.razorpay_order_id,
              payment_status: "PAID",
            });

            alert("Payment successful & Appointment booked ✅");

            setForm({
              patient_id: "",
              patient_name: "",
              email: "",
              mobile: "",
              doctor_name: "",
              department: "",
              appointment_date: "",
              appointment_time: "",
            });
          } catch (error) {
            console.error(error);
            alert("Payment successful, but appointment booking failed ❌");
          }

          setLoading(false);
        },

        modal: {
          ondismiss: function () {
            setLoading(false);
          },
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      console.error("Payment error:", error);
      alert("Unable to start payment ❌");
      setLoading(false);
    }
  };

  /* =========================
     UI
  ========================= */
  return (
    <div className="bg-white p-6 rounded-xl shadow-md max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-center">
        Book Appointment
      </h2>

      {/* Patient ID */}
      <input
        name="patient_id"
        placeholder="Patient ID (optional)"
        value={form.patient_id}
        onChange={handleChange}
        className="border p-2 w-full mb-2 rounded"
      />

      {/* Patient Name */}
      <input
        name="patient_name"
        placeholder="Patient Name"
        value={form.patient_name}
        onChange={handleChange}
        className="border p-2 w-full mb-2 rounded"
      />

      {/* Email */}
      <input
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        className="border p-2 w-full mb-2 rounded"
      />
      <input
        type="tel"
        name="mobile"
        placeholder="Mobile Number"
        value={form.mobile}
        onChange={handleChange}
        className="border p-2 w-full mb-2 rounded"
        required
      />

      {/* ✅ DOCTOR DROPDOWN */}
      <select
        value={form.doctor_name}
        onChange={handleDoctorChange}
        className="border p-2 w-full mb-2 rounded"
      >
        <option value="">Select Doctor</option>
        {doctorsData
          .filter((doc) => doc.availability === "Available")
          .map((doc) => (
            <option key={doc.id} value={doc.name}>
              {doc.name} ({doc.specialization})
            </option>
          ))}
      </select>

      {/* ✅ AUTO-FILLED DEPARTMENT */}
      <input
        name="department"
        value={form.department}
        readOnly
        className="border p-2 w-full mb-2 rounded bg-gray-100"
      />

      {/* Date */}
      <input
        type="date"
        name="appointment_date"
        value={form.appointment_date}
        onChange={handleChange}
        className="border p-2 w-full mb-2 rounded"
      />

      {/* Time */}
      <input
        type="time"
        name="appointment_time"
        value={form.appointment_time}
        onChange={handleChange}
        className="border p-2 w-full mb-2 rounded"
      />

      {/* Submit */}
      <button
        onClick={handleSubmit}
        disabled={loading}
        className="bg-teal-600 text-white w-full py-2 mt-4 rounded-md hover:bg-teal-500 transition disabled:opacity-50"
      >
        {loading ? "Processing..." : `Pay ₹${CONSULTATION_FEE} & Book Appointment`}      </button>
    </div>
  );
};

export default AppointmentForm;

