
import React, { useEffect, useState } from "react";
import {
  Star,
  UserRound,
  CalendarDays,
  ArrowUpRight,
  BriefcaseMedical,
  GraduationCap,
  Clock,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import API from "../api";

const FALLBACK_IMAGES = [
  "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=500&auto=format&fit=crop&q=85",
];

const resolvePhotoUrl = (photo) => {
  if (!photo || typeof photo !== "string") return "";

  const value = photo.trim();

  if (!value) return "";

  // Already a complete URL or embedded image.
  if (
    value.startsWith("https://") ||
    value.startsWith("http://") ||
    value.startsWith("data:") ||
    value.startsWith("blob:")
  ) {
    return value;
  }

  // Convert a backend-relative upload path into an absolute URL.
  try {
    const baseURL = API.defaults?.baseURL;

    if (baseURL) {
      const backendOrigin = new URL(baseURL, window.location.origin).origin;
      return new URL(value, backendOrigin).href;
    }
  } catch (error) {
    console.error("Unable to resolve doctor image URL:", error);
  }

  return value.startsWith("/") ? value : `/${value}`;
};

const DoctorCard = ({ doctor }) => {
  const navigate = useNavigate();

  const [imageSrc, setImageSrc] = useState("");
  const [fallbackIndex, setFallbackIndex] = useState(0);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    const photo =
      doctor?.photo ||
      doctor?.photo_url ||
      doctor?.image_url ||
      doctor?.profile_photo ||
      "";

    setImageSrc(resolvePhotoUrl(photo));
    setFallbackIndex(0);
    setImageFailed(false);
  }, [
    doctor?.photo,
    doctor?.photo_url,
    doctor?.image_url,
    doctor?.profile_photo,
  ]);

  if (!doctor) return null;

  const isAvailable =
    String(doctor.availability || "").toLowerCase() === "available";

  const handleImageError = () => {
    if (fallbackIndex < FALLBACK_IMAGES.length) {
      setImageSrc(FALLBACK_IMAGES[fallbackIndex]);
      setFallbackIndex((previous) => previous + 1);
    } else {
      setImageFailed(true);
    }
  };

  const handleBooking = () => {
    if (!isAvailable) return;

    navigate("/appointments/form", {
      state: {
        doctor: {
          id: doctor.id,
          doctor_name: doctor.name,
          specialization: doctor.specialization,
          department_name: doctor.department,
        },
      },
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      whileHover={{ y: -7 }}
      transition={{ duration: 0.3 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-teal-900/10"
    >
      <div className="h-1.5 w-full bg-linear-to-r from-teal-500 via-cyan-500 to-blue-500" />

      <div className="flex flex-1 flex-col p-6">
        {/* Doctor profile */}
        <div className="flex flex-col items-center text-center">
          <div className="relative mb-4">
            <div className="h-28 w-28 overflow-hidden rounded-full border-4 border-white bg-slate-100 shadow-lg ring-2 ring-teal-100">
              {!imageFailed && imageSrc ? (
                <img
                  src={imageSrc}
                  alt={doctor.name || "Doctor"}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={handleImageError}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-teal-50">
                  <UserRound size={55} className="text-teal-500" />
                </div>
              )}
            </div>

            <span
              className={`absolute bottom-1 right-1 h-5 w-5 rounded-full border-4 border-white ${
                isAvailable ? "bg-emerald-500" : "bg-amber-500"
              }`}
              title={doctor.availability || "Status unknown"}
            />
          </div>

          <h3 className="text-xl font-bold tracking-tight text-slate-900">
            {doctor.name || "Doctor Name Not Available"}
          </h3>

          <p className="mt-1 text-sm font-semibold text-teal-700">
            {doctor.specialization || "Specialization Not Available"}
          </p>

          {doctor.department && (
            <span className="mt-3 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
              {doctor.department}
            </span>
          )}

          <div className="mt-3 flex items-center gap-1.5">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={15}
                  className="fill-amber-400 text-amber-400"
                />
              ))}
            </div>
            <span className="text-xs text-slate-500">
              Doctor profile
            </span>
          </div>
        </div>

        {/* Doctor details */}
        <div className="my-5 space-y-3 rounded-xl bg-slate-50 p-4">
          {doctor.qualification && (
            <div className="flex items-start gap-3">
              <GraduationCap
                size={17}
                className="mt-0.5 shrink-0 text-teal-600"
              />
              <div>
                <p className="text-xs text-slate-500">Qualification</p>
                <p className="text-sm font-medium text-slate-800">
                  {doctor.qualification}
                </p>
              </div>
            </div>
          )}

          <div className="flex items-start gap-3">
            <BriefcaseMedical
              size={17}
              className="mt-0.5 shrink-0 text-teal-600"
            />
            <div>
              <p className="text-xs text-slate-500">Experience</p>
              <p className="text-sm font-medium text-slate-800">
                {doctor.experience || "Not specified"}
              </p>
            </div>
          </div>

          {doctor.workingHours && (
            <div className="flex items-start gap-3">
              <Clock
                size={17}
                className="mt-0.5 shrink-0 text-teal-600"
              />
              <div>
                <p className="text-xs text-slate-500">Working Hours</p>
                <p className="text-sm font-medium text-slate-800">
                  {doctor.workingHours}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Availability */}
        <div className="mb-5 flex items-center justify-between">
          <span className="text-sm font-medium text-slate-600">
            Availability
          </span>

          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${
              isAvailable
                ? "bg-emerald-100 text-emerald-700"
                : doctor.availability === "Busy"
                  ? "bg-amber-100 text-amber-700"
                  : doctor.availability === "On Leave"
                    ? "bg-red-100 text-red-700"
                    : "bg-slate-200 text-slate-600"
            }`}
          >
            {doctor.availability || "Not Available"}
          </span>
        </div>

        {/* Actions */}
        <div className="mt-auto grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => navigate(`/doctors/${doctor.id}`)}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm font-semibold text-slate-700 transition-all hover:border-teal-600 hover:bg-teal-50 hover:text-teal-700"
          >
            View Profile
            <ArrowUpRight size={16} />
          </button>

          <button
            type="button"
            onClick={handleBooking}
            disabled={!isAvailable}
            className={`flex items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold transition-all ${
              isAvailable
                ? "bg-teal-600 text-white shadow-md shadow-teal-600/20 hover:bg-teal-700 hover:shadow-lg"
                : "cursor-not-allowed bg-slate-200 text-slate-400"
            }`}
          >
            <CalendarDays size={16} />
            {isAvailable ? "Book Now" : "Unavailable"}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default DoctorCard;
