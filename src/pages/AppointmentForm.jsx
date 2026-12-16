
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import { doctorsData } from "../data/doctorsData";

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

  const [loading, setLoading] = useState(false);
  const [razorpayLoaded, setRazorpayLoaded] = useState(
    Boolean(window.Razorpay)
  );

  const CONSULTATION_FEE = 500;

  // Load Razorpay checkout script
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

  const handleDoctorChange = (e) => {
    const selectedDoctor = doctorsData.find(
      (doc) => doc.name === e.target.value
    );

    setForm((previous) => ({
      ...previous,
      doctor_name: selectedDoctor ? selectedDoctor.name : "",
      department: selectedDoctor
        ? selectedDoctor.specialization
        : "",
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
      // 1. Create Razorpay order
      const orderResponse = await API.post("/payment/create-order", {
        amount: CONSULTATION_FEE,
      });

      const { order } = orderResponse.data;

      if (!order || !order.id) {
        throw new Error("Unable to create payment order");
      }

      // 2. Open Razorpay Checkout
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
            // 3. Save appointment after payment success
            const bookingResponse = await API.post("/appointments", {
              ...form,
              payment_id: response.razorpay_payment_id,
              order_id: response.razorpay_order_id,
              payment_status: "PAID",
            });

            const appointment =
              bookingResponse.data?.data;

            if (
              bookingResponse.data?.success !== true ||
              !appointment
            ) {
              throw new Error(
                bookingResponse.data?.message ||
                  "Appointment could not be saved"
              );
            }

            // 4. Navigate to professional confirmation page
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

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="bg-white p-6 rounded-xl shadow-md max-w-lg mx-auto">

        <h2 className="text-2xl font-bold mb-2 text-center text-gray-800">
          Book Appointment
        </h2>

        <p className="text-center text-gray-500 text-sm mb-6">
          Complete your details to schedule a hospital consultation.
        </p>

        <input
          name="patient_id"
          placeholder="Patient ID (optional)"
          value={form.patient_id}
          onChange={handleChange}
          className="border p-3 w-full mb-3 rounded-lg"
        />

        <input
          name="patient_name"
          placeholder="Patient Name"
          value={form.patient_name}
          onChange={handleChange}
          className="border p-3 w-full mb-3 rounded-lg"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
          className="border p-3 w-full mb-3 rounded-lg"
          required
        />

        <input
          type="tel"
          name="mobile"
          placeholder="Mobile Number"
          value={form.mobile}
          onChange={handleChange}
          className="border p-3 w-full mb-3 rounded-lg"
          required
        />

        <select
          value={form.doctor_name}
          onChange={handleDoctorChange}
          className="border p-3 w-full mb-3 rounded-lg"
          required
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

        <input
          name="department"
          value={form.department}
          placeholder="Department"
          readOnly
          className="border p-3 w-full mb-3 rounded-lg bg-gray-100"
        />

        <label className="block text-sm font-medium text-gray-700 mb-1">
          Appointment Date
        </label>

        <input
          type="date"
          name="appointment_date"
          value={form.appointment_date}
          onChange={handleChange}
          min={new Date().toLocaleDateString("en-CA")}
          className="border p-3 w-full mb-3 rounded-lg"
          required
        />

        <label className="block text-sm font-medium text-gray-700 mb-1">
          Appointment Time
        </label>

        <input
          type="time"
          name="appointment_time"
          value={form.appointment_time}
          onChange={handleChange}
          className="border p-3 w-full mb-3 rounded-lg"
          required
        />

        <div className="bg-teal-50 border border-teal-100 rounded-lg p-4 mt-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-700 font-medium">
              Consultation Fee
            </span>

            <span className="text-2xl font-bold text-teal-700">
              ₹{CONSULTATION_FEE}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          disabled={loading || !razorpayLoaded}
          className="bg-teal-600 text-white w-full py-3 mt-5 rounded-lg font-semibold hover:bg-teal-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading
            ? "Processing..."
            : !razorpayLoaded
              ? "Loading Payment Gateway..."
              : `Pay ₹${CONSULTATION_FEE} & Book Appointment`}
        </button>

        <p className="text-center text-xs text-gray-400 mt-4">
          Secure payment powered by Razorpay.
        </p>

      </div>
    </div>
  );
};

export default AppointmentForm;
