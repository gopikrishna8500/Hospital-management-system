
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Stethoscope,
  Users,
  Building2,
  ArrowRight,
  UserRound,
  ShieldCheck,
  Activity,
  HeartPulse,
  Loader2,
  AlertCircle,
  RefreshCw,
  X,
} from "lucide-react";
import API from "../api";

// Department-specific medical images
const departmentImages = [
  {
    keywords: ["cardiology", "cardiac", "heart"],
    image:
      "https://images.unsplash.com/photo-1628348070889-cb656235b4eb?auto=format&fit=crop&w=900&q=85",
  },
  {
    keywords: ["neurology", "neuro", "brain"],
    image:
      "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=900&q=85",
  },
  {
    keywords: ["pediatric", "child"],
    image:
      "https://images.unsplash.com/photo-1632053002928-1916c7c4e8e7?auto=format&fit=crop&w=900&q=85",
  },
  {
    keywords: ["orthopedic", "bone"],
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=85",
  },
  {
    keywords: ["gynecology", "gynaecology", "women"],
    image:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=85",
  },
  {
    keywords: ["dermatology", "skin"],
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=900&q=85",
  },
  {
    keywords: ["dental", "dentistry"],
    image:
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=900&q=85",
  },
  {
    keywords: ["radiology", "imaging"],
    image:
      "https://images.unsplash.com/photo-1511174511562-5f7f18b874f8?auto=format&fit=crop&w=900&q=85",
  },
  {
    keywords: ["oncology", "cancer"],
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=85",
  },
  {
    keywords: ["surgery", "surgical"],
    image:
      "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=900&q=85",
  },
];

const fallbackImage =
  "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=85";

const getDepartmentImage = (name = "") => {
  const normalizedName = name.toLowerCase();

  const match = departmentImages.find((item) =>
    item.keywords.some((keyword) => normalizedName.includes(keyword))
  );

  return match?.image || fallbackImage;
};

const Departments = () => {
  const navigate = useNavigate();

  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  // Load departments from backend
  const loadDepartments = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/departments");

      const records = Array.isArray(response.data?.data)
        ? response.data.data
        : Array.isArray(response.data)
        ? response.data
        : [];

      setDepartments(records);
    } catch (err) {
      console.error(
        "Department loading error:",
        err.response?.data || err.message
      );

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

  // Search departments
  const filteredDepartments = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return departments;

    return departments.filter((dept) => {
      return (
        String(dept.department_name || "").toLowerCase().includes(query) ||
        String(dept.department_head || "").toLowerCase().includes(query) ||
        String(dept.description || "").toLowerCase().includes(query)
      );
    });
  }, [departments, search]);

  const activeDepartments = departments.filter(
    (dept) => String(dept.status || "").toLowerCase() === "active"
  ).length;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45 },
    },
  };

  return (
    <div className="min-h-screen bg-[#f5f8fc]">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-linear-to-br from-[#102d46] via-[#12465b] to-[#078b89]">

        {/* Decorative elements */}
        <div className="absolute -top-32 -right-20 w-96 h-96 bg-teal-300/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 left-0 w-96 h-96 bg-blue-300/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">

          <div className="grid lg:grid-cols-2 items-center gap-12">

            {/* Hero Text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-teal-100 text-xs font-bold tracking-wider mb-6">
                <HeartPulse className="w-4 h-4" />
                EXCELLENCE IN HEALTHCARE
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight">
                Our Medical
                <span className="block text-teal-300">
                  Departments
                </span>
              </h1>

              <p className="mt-6 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
                Discover specialized medical services, experienced
                healthcare professionals and patient-focused care
                across our hospital departments.
              </p>

              <div className="flex flex-wrap gap-4 mt-8">
                <button
                  onClick={() =>
                    document.getElementById("department-list")?.scrollIntoView({
                      behavior: "smooth",
                    })
                  }
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-white font-bold text-sm shadow-lg shadow-teal-950/20 transition"
                >
                  Explore Departments
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => navigate("/appointment")}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm transition"
                >
                  Book Appointment
                </button>
              </div>

              {/* Hero statistics */}
              <div className="grid grid-cols-2 gap-4 mt-10 max-w-md">

                <div className="border-l-2 border-teal-300 pl-4">
                  <p className="text-3xl font-extrabold text-white">
                    {departments.length}
                  </p>
                  <p className="text-xs text-slate-300 mt-1">
                    Medical Departments
                  </p>
                </div>

                <div className="border-l-2 border-teal-300 pl-4">
                  <p className="text-3xl font-extrabold text-white">
                    {activeDepartments}
                  </p>
                  <p className="text-xs text-slate-300 mt-1">
                    Active Departments
                  </p>
                </div>

              </div>
            </motion.div>

            {/* Hero Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, x: 25 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative hidden lg:block"
            >
              <div className="absolute -inset-4 bg-teal-300/10 rounded-4xl blur-xl" />

              <div className="relative rounded-4xl overflow-hidden border border-white/20 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=1200&q=90"
                  alt="Medical healthcare professionals"
                  className="w-full h-110 object-cover"
                />

                <div className="absolute inset-0 bg-linear-to-t from-[#102d46]/90 via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-7">
                  <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-white/15 backdrop-blur-md text-white text-xs font-semibold mb-3">
                    <ShieldCheck className="w-4 h-4 text-teal-300" />
                    Patient-focused healthcare
                  </div>

                  <h3 className="text-2xl font-bold text-white">
                    Care that puts patients first.
                  </h3>

                  <p className="text-sm text-slate-200 mt-2">
                    Connecting patients with the right medical specialists.
                  </p>
                </div>
              </div>

              {/* Floating card */}
              <div className="absolute -bottom-6 -left-8 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-teal-50 flex items-center justify-center">
                  <Stethoscope className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">
                    Expert Medical Care
                  </p>
                  <p className="text-xs text-slate-500">
                    Across specialities
                  </p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* DEPARTMENT CONTENT */}
      <section
        id="department-list"
        className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16"
      >

        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-9">

          <div>
            <div className="flex items-center gap-2 text-teal-700 text-sm font-bold mb-3">
              <Building2 className="w-4 h-4" />
              HOSPITAL SPECIALITIES
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 tracking-tight">
              Explore Our Departments
            </h2>

            <p className="text-slate-500 text-sm sm:text-base mt-3 max-w-2xl">
              Find the right department for your healthcare needs
              and learn more about our medical specialists.
            </p>
          </div>

          {/* Search */}
          <div className="relative w-full md:w-80 shrink-0">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search departments..."
              className="w-full pl-11 pr-10 py-3.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 outline-none shadow-sm focus:ring-2 focus:ring-teal-100 focus:border-teal-500 transition"
            />

            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

        </div>

        {/* Error State */}
        {error && (
          <div className="mb-8 p-5 rounded-xl bg-red-50 border border-red-200 flex flex-col sm:flex-row sm:items-center gap-4">
            <AlertCircle className="w-6 h-6 text-red-500 shrink-0" />

            <div className="flex-1">
              <p className="font-semibold text-red-800">
                Unable to load departments
              </p>
              <p className="text-sm text-red-600 mt-1">{error}</p>
            </div>

            <button
              onClick={loadDepartments}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-red-200 rounded-lg text-red-700 text-sm font-semibold hover:bg-red-100 transition"
            >
              <RefreshCw className="w-4 h-4" />
              Try Again
            </button>
          </div>
        )}

        {/* Loading */}
        {loading ? (
          <div className="bg-white rounded-2xl p-16 text-center border border-slate-100 shadow-sm">
            <Loader2 className="w-10 h-10 text-teal-600 animate-spin mx-auto" />
            <h3 className="mt-5 font-bold text-slate-800">
              Loading departments
            </h3>
            <p className="text-sm text-slate-500 mt-2">
              Please wait while we retrieve department information.
            </p>
          </div>
        ) : !error && filteredDepartments.length > 0 ? (

          /* Department Cards */
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            <AnimatePresence>
              {filteredDepartments.map((dept) => {
                const departmentName = dept.department_name || "Department";

                const isActive =
                  String(dept.status || "").toLowerCase() === "active";

                return (
                  <motion.div
                    key={dept.id}
                    variants={cardVariants}
                    layout
                    whileHover={{ y: -7 }}
                    className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/70 transition-all duration-300"
                  >
                    {/* Department Image */}
                    <div className="relative h-52 overflow-hidden bg-slate-100">
                      <img
                        src={getDepartmentImage(departmentName)}
                        alt={`${departmentName} medical department`}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = fallbackImage;
                        }}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />

                      <div className="absolute inset-0 bg-linear-to-t from-slate-950/75 via-slate-950/10 to-transparent" />

                      <div className="absolute top-4 right-4">
                        <span
                          className={`px-3 py-1.5 rounded-full text-xs font-bold backdrop-blur-md border ${
                            isActive
                              ? "bg-emerald-500/90 text-white border-emerald-300/40"
                              : "bg-slate-800/75 text-white border-white/20"
                          }`}
                        >
                          {dept.status || "Status unavailable"}
                        </span>
                      </div>

                      <div className="absolute bottom-4 left-5 right-5">
                        <div className="flex items-center gap-2 text-white/80 text-xs font-semibold mb-2">
                          <Activity className="w-4 h-4 text-teal-300" />
                          MEDICAL SPECIALITY
                        </div>

                        <h3 className="text-2xl font-extrabold text-white capitalize">
                          {departmentName}
                        </h3>
                      </div>
                    </div>

                    {/* Department Information */}
                    <div className="p-6">

                      <p className="text-sm text-slate-500 leading-relaxed min-h-12 line-clamp-2">
                        {dept.description ||
                          `Explore specialist medical services and healthcare support in our ${departmentName} department.`}
                      </p>

                      {/* Department Head */}
                      <div className="flex items-center gap-3 mt-5 p-3.5 bg-slate-50 rounded-xl">
                        <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center shrink-0">
                          <UserRound className="w-5 h-5 text-teal-700" />
                        </div>

                        <div className="min-w-0">
                          <p className="text-xs text-slate-400 font-medium">
                            Department Head
                          </p>
                          <p className="text-sm font-bold text-slate-700 truncate">
                            {dept.department_head || "Not assigned"}
                          </p>
                        </div>
                      </div>

                      {/* View Details */}
                      <button
                        onClick={() =>
                          navigate(
                            `/departments/${encodeURIComponent(
                              departmentName.toLowerCase()
                            )}`
                          )
                        }
                        className="mt-5 w-full flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-linear-to-r from-teal-600 to-teal-700 text-white text-sm font-bold shadow-md shadow-teal-100 hover:from-teal-700 hover:to-teal-800 transition group/button"
                      >
                        View Department Details
                        <ArrowRight className="w-4 h-4 group-hover/button:translate-x-1 transition-transform" />
                      </button>

                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>

        ) : !error ? (

          /* Empty State */
          <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center shadow-sm">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-teal-50 flex items-center justify-center">
              <Stethoscope className="w-9 h-9 text-teal-500" />
            </div>

            <h3 className="text-xl font-bold text-slate-800 mt-5">
              {departments.length === 0
                ? "No departments available"
                : "No matching departments"}
            </h3>

            <p className="text-sm text-slate-500 mt-2">
              {departments.length === 0
                ? "Department information will appear here once it has been added."
                : "Try searching with another department name."}
            </p>

            {search && (
              <button
                onClick={() => setSearch("")}
                className="mt-5 text-sm font-bold text-teal-700 hover:text-teal-900"
              >
                Clear Search
              </button>
            )}
          </div>
        ) : null}

      </section>

      {/* Healthcare CTA */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-14">
        <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-[#12334d] to-[#087f83] p-8 sm:p-12">

          <div className="absolute -right-20 -top-28 w-80 h-80 rounded-full border border-white/10" />
          <div className="absolute -right-10 -top-16 w-60 h-60 rounded-full border border-white/10" />

          <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-7">

            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-teal-200 text-sm font-bold mb-3">
                <HeartPulse className="w-5 h-5" />
                YOUR HEALTH MATTERS
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Need help finding the right specialist?
              </h2>

              <p className="text-sm sm:text-base text-slate-200 mt-3 leading-relaxed">
                Explore our appointment services and connect with
                the appropriate medical professional for your needs.
              </p>
            </div>

            <button
              onClick={() => navigate("/appointment")}
              className="shrink-0 inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-white text-teal-800 font-bold text-sm hover:bg-teal-50 transition shadow-xl"
            >
              Book an Appointment
              <ArrowRight className="w-4 h-4" />
            </button>

          </div>
        </div>
      </section>

      {/* Footer note */}
      <div className="text-center pb-7 text-xs text-slate-400">
        <div className="flex items-center justify-center gap-2">
          <ShieldCheck className="w-4 h-4 text-teal-600" />
          MediTrack Hospital Management System
        </div>
      </div>

    </div>
  );
};

export default Departments;
