
import React from "react";
import { Link, useLocation, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  CalendarDays,
  Clock,
  UserRound,
  Stethoscope,
  Building2,
  CreditCard,
  Home,
  ArrowRight,
  Mail,
  Phone,
  ShieldCheck,
  HeartPulse,
  Download,
} from "lucide-react";

const AppointmentConfirmation = () => {
  const location = useLocation();
  const booking = location.state;

  if (!booking?.appointment) {
    return <Navigate to="/appointments/form" replace />;
  }

  const appointment = booking.appointment;

  const formatDate = (dateValue) => {
    if (!dateValue) return "Not available";

    const dateString = String(dateValue).slice(0, 10);
    const parts = dateString.split("-");

    if (parts.length === 3) {
      const [year, month, day] = parts;
      const date = new Date(Number(year), Number(month) - 1, Number(day));

      return date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      });
    }

    return dateString;
  };

  const formatTime = (timeValue) => {
    if (!timeValue) return "Not available";

    const [hours, minutes] = String(timeValue).split(":");
    const date = new Date();

    date.setHours(Number(hours), Number(minutes || 0), 0, 0);

    return date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const appointmentId =
    appointment.id || appointment.appointment_id || "Confirmed";

  const details = [
    {
      icon: UserRound,
      label: "Patient Name",
      value: appointment.patient_name,
    },
    {
      icon: Stethoscope,
      label: "Doctor",
      value: appointment.doctor_name,
    },
    {
      icon: Building2,
      label: "Department",
      value: appointment.department,
    },
    {
      icon: CalendarDays,
      label: "Appointment Date",
      value: formatDate(appointment.appointment_date),
    },
    {
      icon: Clock,
      label: "Appointment Time",
      value: formatTime(appointment.appointment_time),
    },
    {
      icon: Mail,
      label: "Email Address",
      value: appointment.email,
    },
    {
      icon: Phone,
      label: "Mobile Number",
      value: appointment.mobile,
    },
    {
      icon: CreditCard,
      label: "Consultation Fee",
      value: `₹${booking.amount || 500}`,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45 },
    },
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-white to-teal-50/50 px-4 py-12">
      <div className="max-w-4xl mx-auto">

        {/* Confirmation Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-100 overflow-hidden"
        >

          {/* Success Header */}
          <div className="relative overflow-hidden bg-linear-to-r from-teal-700 via-teal-600 to-emerald-500 px-6 py-12 md:py-14 text-center text-white">

            <div className="absolute -top-20 -right-16 w-64 h-64 bg-white/10 rounded-full" />
            <div className="absolute -bottom-24 -left-12 w-64 h-64 bg-white/10 rounded-full" />

            <div className="relative z-10">
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 160, delay: 0.2 }}
                className="w-24 h-24 mx-auto mb-6 rounded-full bg-white shadow-xl flex items-center justify-center"
              >
                <CheckCircle2
                  size={58}
                  className="text-emerald-500"
                  strokeWidth={1.8}
                />
              </motion.div>

              <p className="text-teal-100 text-sm font-semibold uppercase tracking-[0.2em] mb-3">
                Booking Successful
              </p>

              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                Appointment Confirmed!
              </h1>

              <p className="text-teal-50 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
                Your payment was successful and your appointment
                has been booked successfully.
              </p>

              <div className="mt-7 inline-flex items-center gap-2 bg-white/15 border border-white/25 rounded-full px-5 py-2 text-sm font-medium">
                <ShieldCheck size={17} />
                Secure Booking Confirmation
              </div>
            </div>
          </div>

          <div className="p-5 md:p-9">

            {/* Reference Number */}
            <div className="text-center mb-9">
              <p className="text-slate-500 text-sm font-medium mb-2">
                Appointment Reference Number
              </p>

              <h2 className="text-3xl md:text-4xl font-extrabold text-teal-700 tracking-wide">
                #{appointmentId}
              </h2>

              <p className="text-slate-400 text-sm mt-3">
                Please keep this reference number for future communication.
              </p>
            </div>

            {/* Appointment Details */}
            <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-sm">

              <div className="bg-slate-50 px-5 md:px-6 py-5 border-b border-slate-200 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-teal-100 flex items-center justify-center">
                  <CalendarDays className="text-teal-700" size={21} />
                </div>

                <div>
                  <h3 className="font-bold text-slate-800 text-lg">
                    Appointment Details
                  </h3>
                  <p className="text-slate-500 text-xs mt-0.5">
                    Your scheduled consultation information
                  </p>
                </div>
              </div>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="p-5 md:p-6 grid grid-cols-1 sm:grid-cols-2 gap-6"
              >
                {details.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      variants={itemVariants}
                      key={index}
                      className="flex items-start gap-3 min-w-0"
                    >
                      <div className="w-10 h-10 shrink-0 rounded-xl bg-teal-50 flex items-center justify-center">
                        <Icon size={19} className="text-teal-700" />
                      </div>

                      <div className="min-w-0">
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400 mb-1">
                          {item.label}
                        </p>

                        <p className="font-semibold text-slate-800 wrap-break-word">
                          {item.value || "Not available"}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>

            {/* Payment Information */}
            <div className="mt-6 bg-emerald-50/70 border border-emerald-200 rounded-2xl p-5 md:p-6">

              <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
                    <CreditCard className="text-emerald-700" size={20} />
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-800">
                      Payment Information
                    </h3>
                    <p className="text-xs text-slate-500">
                      Transaction details
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-700 px-3 py-2 rounded-full text-xs font-bold">
                  <CheckCircle2 size={15} />
                  Payment Successful
                </span>
              </div>

              <div className="bg-white/80 rounded-xl p-4 border border-emerald-100">
                <p className="text-xs text-slate-500 font-medium mb-1">
                  Razorpay Payment ID
                </p>

                <p className="text-sm font-semibold text-slate-800 break-all">
                  {booking.paymentId || "Not available"}
                </p>
              </div>

              <div className="mt-4 flex justify-between items-center gap-3">
                <span className="text-sm text-slate-600">
                  Amount Paid
                </span>

                <span className="text-xl font-extrabold text-emerald-700">
                  ₹{booking.amount || 500}
                </span>
              </div>
            </div>

            {/* Important Information */}
            <div className="mt-6 bg-blue-50/70 border border-blue-100 rounded-2xl p-5 md:p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 rounded-xl bg-blue-100 flex items-center justify-center">
                  <HeartPulse size={19} className="text-blue-700" />
                </div>

                <h3 className="font-bold text-blue-950">
                  Important Information
                </h3>
              </div>

              <ul className="text-sm text-blue-900/80 space-y-3">
                <li className="flex gap-2">
                  <CheckCircle2 size={17} className="shrink-0 mt-0.5 text-blue-600" />
                  Please arrive at the hospital a little before your scheduled appointment.
                </li>

                <li className="flex gap-2">
                  <CheckCircle2 size={17} className="shrink-0 mt-0.5 text-blue-600" />
                  Keep your appointment reference number with you.
                </li>

                <li className="flex gap-2">
                  <CheckCircle2 size={17} className="shrink-0 mt-0.5 text-blue-600" />
                  Contact the hospital if you need to change your appointment.
                </li>
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 gap-4">

              <Link
                to="/"
                className="flex items-center justify-center gap-2 bg-teal-700 hover:bg-teal-800 text-white font-semibold py-4 px-5 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-teal-700/20"
              >
                <Home size={19} />
                Go to Home
              </Link>

              <Link
                to="/appointment"
                className="flex items-center justify-center gap-2 border border-teal-200 bg-teal-50 hover:bg-teal-100 text-teal-800 font-semibold py-4 px-5 rounded-xl transition-all duration-300"
              >
                Book Another Appointment
                <ArrowRight size={19} />
              </Link>

            </div>

            <div className="text-center mt-9 pt-6 border-t border-slate-100">
              <div className="flex justify-center items-center gap-2 text-teal-700 mb-2">
                <HeartPulse size={18} />
                <span className="font-bold tracking-wide">MediTrack Hospital</span>
              </div>

              <p className="text-slate-400 text-xs">
                Thank you for choosing MediTrack Hospital. We wish you good health!
              </p>
            </div>

          </div>
        </motion.div>

        <p className="text-center text-slate-400 text-xs mt-6">
          Your appointment details are displayed above for your reference.
        </p>
      </div>
    </div>
  );
};

export default AppointmentConfirmation;
