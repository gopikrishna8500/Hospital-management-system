
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Star,
  Phone,
  Mail,
  GraduationCap,
  BriefcaseMedical,
  Clock,
  CalendarDays,
  ArrowLeft,
  Stethoscope,
  ShieldCheck,
  UserRound,
  Building2,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

import API from "../api";
import profileImage from "../assets/profile.png";

// =========================================================
// IMAGE URL HELPER
// =========================================================

const getDoctorPhotoUrl = (doctor) => {
  const photo =
    doctor?.photo ||
    doctor?.photo_url ||
    doctor?.image_url ||
    doctor?.profile_photo ||
    "";

  if (!photo) return "";

  // Already an absolute image URL
  if (/^https?:\/\//i.test(photo)) {
    return photo;
  }

  // Base64 or browser-generated image
  if (/^(data:|blob:)/i.test(photo)) {
    return photo;
  }

  try {
    const baseURL = API.defaults?.baseURL || window.location.origin;
    const apiURL = new URL(baseURL, window.location.origin);

    // Handle paths such as /uploads/doctor.jpg
    const normalizedPath = photo.startsWith("/")
      ? photo
      : `/${photo}`;

    return new URL(normalizedPath, apiURL.origin).href;
  } catch (error) {
    console.error("Unable to resolve doctor photo URL:", error);
    return photo;
  }
};

// =========================================================
// DOCTOR PROFILE
// =========================================================

const DoctorProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [photoFailed, setPhotoFailed] = useState(false);

  // =======================================================
  // FETCH DOCTOR DETAILS
  // =======================================================

  useEffect(() => {
    let isMounted = true;

    const loadDoctor = async () => {
      try {
        setLoading(true);
        setError("");
        setDoctor(null);
        setPhotoFailed(false);

        const res = await API.get("/doctors");

        const responseData = res.data;

        // Support different API response formats
        const doctors = Array.isArray(responseData)
          ? responseData
          : Array.isArray(responseData?.data)
          ? responseData.data
          : Array.isArray(responseData?.doctors)
          ? responseData.doctors
          : [];

        const selectedDoctor = doctors.find(
          (item) => String(item.id) === String(id)
        );

        if (!isMounted) return;

        if (selectedDoctor) {
          setDoctor(selectedDoctor);
          setPhotoFailed(false);
        } else {
          setError(
            "We couldn't find the requested doctor profile."
          );
        }
      } catch (err) {
        console.error("Error loading doctor:", err);

        if (isMounted) {
          setError(
            err.response?.data?.message ||
              "Unable to load doctor information. Please try again."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadDoctor();

    return () => {
      isMounted = false;
    };
  }, [id]);

  // =======================================================
  // LOADING STATE
  // =======================================================

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-16 h-16 rounded-2xl bg-teal-50 flex items-center justify-center mb-5"
        >
          <Stethoscope
            size={32}
            className="text-teal-600 animate-pulse"
          />
        </motion.div>

        <h2 className="text-xl font-bold text-slate-800">
          Loading Doctor Profile
        </h2>

        <p className="text-gray-500 text-sm mt-2 text-center">
          Please wait while we retrieve the doctor information.
        </p>

        <div className="w-48 h-1.5 bg-gray-200 rounded-full mt-6 overflow-hidden">
          <div className="h-full w-1/2 bg-teal-500 rounded-full animate-pulse" />
        </div>
      </div>
    );
  }

  // =======================================================
  // ERROR / NOT FOUND STATE
  // =======================================================

  if (error || !doctor) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full bg-white rounded-3xl shadow-xl p-10 text-center border border-gray-100"
        >
          <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <AlertCircle size={32} className="text-red-500" />
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mb-3">
            Profile Unavailable
          </h2>

          <p className="text-gray-500 leading-relaxed mb-8">
            {error || "Doctor information is currently unavailable."}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => window.location.reload()}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-teal-600 text-white font-semibold hover:bg-teal-700 transition"
            >
              <RefreshCw size={17} />
              Try Again
            </button>

            <button
              onClick={() => navigate("/doctors")}
              className="px-6 py-3 rounded-xl border border-gray-200 text-slate-700 font-semibold hover:bg-gray-50 transition"
            >
              View Doctors
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // =======================================================
  // DOCTOR INFORMATION
  // =======================================================

  const doctorName =
    doctor.doctor_name || "Medical Professional";

  const specialization =
    doctor.specialization ||
    doctor.department_name ||
    "Specialist";

  const availability =
    doctor.availability || "Not specified";

  // Get the actual photo saved in the database
  const doctorPhoto = getDoctorPhotoUrl(doctor);

  // Show local placeholder if the database photo is missing
  // or the image URL cannot be loaded.
  const displayedPhoto =
    doctorPhoto && !photoFailed
      ? doctorPhoto
      : profileImage;

  const details = [
    {
      icon: GraduationCap,
      label: "Qualification",
      value: doctor.qualification || "Not provided",
    },
    {
      icon: BriefcaseMedical,
      label: "Experience",
      value: doctor.experience
        ? typeof doctor.experience === "number"
          ? `${doctor.experience} years`
          : doctor.experience
        : "Not provided",
    },
    {
      icon: Phone,
      label: "Phone Number",
      value: doctor.phone || "Not provided",
    },
    {
      icon: Mail,
      label: "Email Address",
      value: doctor.email || "Not provided",
    },
    {
      icon: Building2,
      label: "Specialization",
      value: specialization,
    },
    {
      icon: Clock,
      label: "Availability",
      value: availability,
    },
  ];

  const isAvailable =
    availability.toLowerCase().includes("available") &&
    !availability.toLowerCase().includes("not available");

  // =======================================================
  // MAIN PROFILE UI
  // =======================================================

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 via-white to-teal-50/40">

      {/* ===================================================
          HERO SECTION
      =================================================== */}

      <section className="relative overflow-hidden bg-linear-to-r from-slate-950 via-teal-900 to-cyan-900 pt-12 pb-40">

        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl" />

        <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal-400/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6">

          <button
            onClick={() => navigate("/doctors")}
            className="inline-flex items-center gap-2 text-teal-100 hover:text-white transition mb-10"
          >
            <ArrowLeft size={19} />
            Back to Doctors
          </button>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-cyan-100 px-4 py-2 rounded-full text-sm mb-6">
              <Stethoscope size={16} />
              MediTrack Medical Professional Profile
            </div>

            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-5">
              Meet Your Doctor
            </h1>

            <p className="text-teal-100 text-base md:text-lg leading-relaxed max-w-2xl">
              Explore professional information, qualifications,
              specialization, and appointment options.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===================================================
          MAIN PROFILE
      =================================================== */}

      <section className="relative max-w-7xl mx-auto px-6 -mt-28 pb-20">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="bg-white rounded-3xl shadow-2xl shadow-slate-200/70 border border-gray-100 overflow-hidden"
        >

          {/* PROFILE HEADER */}

          <div className="p-7 md:p-12">

            <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">

              {/* DOCTOR IMAGE */}

              <div className="relative shrink-0">

                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                  className="w-36 h-36 md:w-48 md:h-48 rounded-3xl overflow-hidden border-4 border-white shadow-xl bg-teal-50"
                >
                  <img
                    src={displayedPhoto}
                    alt={`${doctorName} - Doctor Profile`}
                    onError={() => {
                      if (!photoFailed) {
                        setPhotoFailed(true);
                      }
                    }}
                    className="w-full h-full object-cover object-center"
                  />
                </motion.div>

                <div className="absolute -bottom-3 -right-3 w-12 h-12 rounded-2xl bg-teal-600 border-4 border-white flex items-center justify-center shadow-lg">
                  <ShieldCheck
                    size={23}
                    className="text-white"
                  />
                </div>
              </div>

              {/* BASIC INFORMATION */}

              <div className="flex-1 text-center md:text-left pt-2">

                <div className="inline-flex items-center gap-2 bg-teal-50 text-teal-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                  <CheckCircle2 size={16} />
                  Doctor Profile
                </div>

                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
                  {doctorName}
                </h2>

                <p className="text-lg md:text-xl text-teal-600 font-semibold mb-5">
                  {specialization}
                </p>

                <div className="flex flex-wrap justify-center md:justify-start gap-3">

                  <span
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold ${
                      isAvailable
                        ? "bg-green-50 text-green-700"
                        : "bg-amber-50 text-amber-700"
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isAvailable
                          ? "bg-green-500"
                          : "bg-amber-500"
                      }`}
                    />

                    {availability}
                  </span>

                  {doctor.department_name && (
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold">
                      <Building2 size={15} />
                      {doctor.department_name}
                    </span>
                  )}

                </div>

                {/* RATING DISPLAY */}

                <div className="flex items-center justify-center md:justify-start gap-2 mt-6">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={19}
                        className="fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>

                  <span className="text-sm text-gray-500">
                    Rating display
                  </span>
                </div>

              </div>
            </div>
          </div>

          <div className="border-t border-gray-100" />

          {/* =================================================
              PROFESSIONAL INFORMATION
          ================================================= */}

          <div className="p-7 md:p-12">

            <div className="mb-8">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center">
                  <UserRound
                    size={21}
                    className="text-teal-600"
                  />
                </div>

                <h3 className="text-2xl font-bold text-slate-900">
                  Professional Information
                </h3>
              </div>

              <p className="text-gray-500 text-sm md:ml-13">
                Important details about the doctor's professional profile.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

              {details.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.08,
                    }}
                    className="group p-5 rounded-2xl bg-slate-50 border border-gray-100 hover:bg-white hover:border-teal-200 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-11 h-11 rounded-xl bg-white shadow-sm flex items-center justify-center group-hover:bg-teal-50 transition">
                        <Icon
                          size={21}
                          className="text-teal-600"
                        />
                      </div>

                      <p className="text-sm font-semibold text-gray-500">
                        {item.label}
                      </p>
                    </div>

                    <p className="text-base font-bold text-slate-800 wrap-break-word">
                      {item.value}
                    </p>
                  </motion.div>
                );
              })}

            </div>
          </div>

          {/* =================================================
              APPOINTMENT CTA
          ================================================= */}

          <div className="px-7 md:px-12 pb-10 md:pb-12">

            <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-slate-900 via-teal-900 to-cyan-900 p-8 md:p-10">

              <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-cyan-400/10 blur-3xl" />

              <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-7">

                <div className="text-center lg:text-left">
                  <div className="inline-flex items-center gap-2 text-cyan-200 text-sm font-semibold mb-3">
                    <CalendarDays size={18} />
                    Appointment Booking
                  </div>

                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                    Schedule Your Consultation
                  </h3>

                  <p className="text-teal-100 max-w-xl leading-relaxed">
                    Take the next step towards your healthcare needs.
                    Book an appointment with this doctor.
                  </p>
                </div>

                <button
                  onClick={() =>
                    navigate(`/appointments/book/${doctor.id}`)
                  }
                  className="shrink-0 inline-flex items-center justify-center gap-3 bg-white text-teal-800 px-8 py-4 rounded-xl font-bold shadow-lg hover:bg-cyan-50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <CalendarDays size={20} />
                  Book Appointment
                </button>

              </div>
            </div>
          </div>

        </motion.div>

        {/* ===================================================
            CONTACT INFORMATION
        =================================================== */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-8">

          {doctor.phone && (
            <a
              href={`tel:${doctor.phone}`}
              className="flex items-center gap-4 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-teal-200 transition"
            >
              <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center">
                <Phone
                  size={22}
                  className="text-teal-600"
                />
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-1">
                  Call the Doctor
                </p>

                <p className="font-bold text-slate-800">
                  {doctor.phone}
                </p>
              </div>
            </a>
          )}

          {doctor.email && (
            <a
              href={`mailto:${doctor.email}`}
              className="flex items-center gap-4 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-teal-200 transition"
            >
              <div className="w-12 h-12 rounded-xl bg-cyan-50 flex items-center justify-center">
                <Mail
                  size={22}
                  className="text-cyan-600"
                />
              </div>

              <div className="min-w-0">
                <p className="text-sm text-gray-500 mb-1">
                  Email Address
                </p>

                <p className="font-bold text-slate-800 break-all">
                  {doctor.email}
                </p>
              </div>
            </a>
          )}

        </div>

      </section>
    </div>
  );
};

export default DoctorProfile;
