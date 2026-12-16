
import React from "react";
import { Link, useLocation, Navigate } from "react-router-dom";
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
} from "lucide-react";

const AppointmentConfirmation = () => {
  const location = useLocation();

  // Appointment information is passed after successful booking.
  const booking = location.state;

  // Prevent showing a false confirmation if someone opens this URL directly.
  if (!booking?.appointment) {
    return <Navigate to="/appointments/form" replace />;
  }

  const appointment = booking.appointment;

  const formatDate = (dateValue) => {
    if (!dateValue) return "Not available";

    // Avoid date shifting for YYYY-MM-DD values.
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

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="max-w-3xl mx-auto">

        {/* Success Header */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

          <div className="bg-linear-to-r from-teal-600 to-emerald-500 px-6 py-10 text-center text-white">
            <div className="flex justify-center mb-4">
              <div className="bg-white rounded-full p-3 shadow-md">
                <CheckCircle2
                  size={58}
                  className="text-emerald-600"
                />
              </div>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold mb-3">
              Appointment Confirmed!
            </h1>

            <p className="text-teal-50 text-base md:text-lg">
              Your payment was successful and your appointment
              has been booked successfully.
            </p>
          </div>

          <div className="p-6 md:p-8">

            {/* Confirmation Number */}
            <div className="text-center mb-8">
              <p className="text-gray-500 text-sm mb-1">
                Appointment Reference
              </p>

              <h2 className="text-2xl font-bold text-teal-700">
                #{appointmentId}
              </h2>

              <p className="text-gray-500 text-sm mt-2">
                Please keep this reference for future communication.
              </p>
            </div>

            {/* Appointment Details */}
            <div className="border border-gray-200 rounded-xl overflow-hidden">

              <div className="bg-gray-50 px-5 py-4 border-b">
                <h3 className="text-lg font-bold text-gray-800">
                  Appointment Details
                </h3>
              </div>

              <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-6">

                <div className="flex items-start gap-3">
                  <UserRound className="text-teal-600 mt-1" size={21} />
                  <div>
                    <p className="text-sm text-gray-500">Patient Name</p>
                    <p className="font-semibold text-gray-800">
                      {appointment.patient_name || "Not available"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Stethoscope className="text-teal-600 mt-1" size={21} />
                  <div>
                    <p className="text-sm text-gray-500">Doctor</p>
                    <p className="font-semibold text-gray-800">
                      {appointment.doctor_name || "Not available"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Building2 className="text-teal-600 mt-1" size={21} />
                  <div>
                    <p className="text-sm text-gray-500">Department</p>
                    <p className="font-semibold text-gray-800">
                      {appointment.department || "Not available"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CalendarDays className="text-teal-600 mt-1" size={21} />
                  <div>
                    <p className="text-sm text-gray-500">Appointment Date</p>
                    <p className="font-semibold text-gray-800">
                      {formatDate(appointment.appointment_date)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="text-teal-600 mt-1" size={21} />
                  <div>
                    <p className="text-sm text-gray-500">Appointment Time</p>
                    <p className="font-semibold text-gray-800">
                      {formatTime(appointment.appointment_time)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="text-teal-600 mt-1" size={21} />
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="font-semibold text-gray-800 break-all">
                      {appointment.email || "Not available"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="text-teal-600 mt-1" size={21} />
                  <div>
                    <p className="text-sm text-gray-500">Mobile Number</p>
                    <p className="font-semibold text-gray-800">
                      {appointment.mobile || "Not available"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CreditCard className="text-teal-600 mt-1" size={21} />
                  <div>
                    <p className="text-sm text-gray-500">Consultation Fee</p>
                    <p className="font-semibold text-gray-800">
                      ₹{booking.amount || 500}
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Payment Information */}
            <div className="mt-6 bg-emerald-50 border border-emerald-200 rounded-xl p-5">
              <div className="flex items-center justify-between flex-wrap gap-3 mb-3">
                <h3 className="font-bold text-gray-800">
                  Payment Information
                </h3>

                <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-semibold">
                  Payment Successful
                </span>
              </div>

              <p className="text-sm text-gray-600 break-all">
                <span className="font-semibold">Payment ID: </span>
                {booking.paymentId || "Not available"}
              </p>
            </div>

            {/* Important Note */}
            <div className="mt-6 bg-blue-50 border border-blue-100 rounded-xl p-5">
              <h3 className="font-bold text-blue-900 mb-2">
                Important Information
              </h3>

              <ul className="text-sm text-blue-800 space-y-2">
                <li>
                  • Please arrive at the hospital a little before
                  your scheduled appointment.
                </li>
                <li>
                  • Keep your appointment reference number with you.
                </li>
                <li>
                  • Contact the hospital if you need to change your
                  appointment.
                </li>
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">

              <Link
                to="/"
                className="flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3 px-5 rounded-lg transition"
              >
                <Home size={19} />
                Go to Home
              </Link>

              <Link
                to="/appointments/form"
                className="flex items-center justify-center gap-2 border border-teal-600 text-teal-700 hover:bg-teal-50 font-semibold py-3 px-5 rounded-lg transition"
              >
                Book Another Appointment
                <ArrowRight size={19} />
              </Link>

            </div>

            <p className="text-center text-gray-400 text-xs mt-8">
              Thank you for choosing MediTrack Hospital.
              We wish you good health!
            </p>

          </div>
        </div>
      </div>
    </div>
  );
};

export default AppointmentConfirmation;
