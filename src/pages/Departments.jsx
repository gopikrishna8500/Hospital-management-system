
import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import {
  Search,
  Stethoscope,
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
  CalendarCheck,
} from "lucide-react";

import API from "../api";

// ==========================================
// DEPARTMENT-SPECIFIC MEDICAL IMAGES
// ==========================================

const departmentImages = [
  {
    keywords: ["cardiology", "cardiac", "heart"],
    image:
      "https://images.unsplash.com/photo-1628348070889-cb656235b4eb?auto=format&fit=crop&w=900&q=85",
  },
  {
    keywords: ["neurology", "neurological", "neuro", "brain"],
    image:
      "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=900&q=85",
  },
  {
    keywords: ["pediatric", "paediatric", "child", "children"],
    image:
      "https://images.unsplash.com/photo-1632053002928-1916c7c4e8e7?auto=format&fit=crop&w=900&q=85",
  },
  {
    keywords: ["orthopedic", "orthopaedic", "bone", "joint"],
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=85",
  },
  {
    keywords: [
      "gynecology",
      "gynaecology",
      "women",
      "obstetric",
      "maternity",
    ],
    image:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=85",
  },
  {
    keywords: ["dermatology", "skin"],
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=900&q=85",
  },
  {
    keywords: ["dental", "dentistry", "tooth", "teeth"],
    image:
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=900&q=85",
  },
  {
    keywords: ["radiology", "imaging", "x-ray", "xray", "mri", "ct scan"],
    image:
      "https://images.unsplash.com/photo-1511174511562-5f7f18b874f8?auto=format&fit=crop&w=900&q=85",
  },
  {
    keywords: ["oncology", "cancer"],
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=85",
  },
  {
    keywords: ["surgery", "surgical", "surgeon"],
    image:
      "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=900&q=85",
  },
  {
    keywords: ["ophthalmology", "ophthalmic", "eye", "vision"],
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=85",
  },
  {
    keywords: ["ent", "otolaryngology", "ear", "nose", "throat"],
    image:
      "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=900&q=85",
  },
  {
    keywords: ["urology", "urinary"],
    image:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=85",
  },
  {
    keywords: ["nephrology", "kidney", "renal"],
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=85",
  },
  {
    keywords: ["pulmonology", "respiratory", "lung", "chest"],
    image:
      "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=900&q=85",
  },
  {
    keywords: ["gastroenterology", "gastro", "digestive"],
    image:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=85",
  },
  {
    keywords: ["psychiatry", "psychology", "mental health"],
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=85",
  },
  {
    keywords: ["physiotherapy", "physical therapy", "rehabilitation"],
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=85",
  },
  {
    keywords: [
      "general medicine",
      "general physician",
      "internal medicine",
    ],
    image:
      "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=900&q=85",
  },
];

// ==========================================
// DEPARTMENT IMAGE HELPERS
// ==========================================

const normalizeDepartmentName = (name = "") =>
  String(name)
    .toLowerCase()
    .replace(/[-_]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const getDepartmentImage = (name = "") => {
  const normalizedName = normalizeDepartmentName(name);

  const match = departmentImages.find((item) =>
    item.keywords.some((keyword) => {
      const normalizedKeyword = normalizeDepartmentName(keyword);

      return (
        normalizedName === normalizedKeyword ||
        normalizedName.includes(normalizedKeyword)
      );
    })
  );

  return match?.image || null;
};

// ==========================================
// DEPARTMENTS COMPONENT
// ==========================================

const Departments = () => {
  const navigate = useNavigate();

  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  // Load departments from backend
  const loadDepartments = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/departments");

      const records = Array.isArray(response.data?.data)
        ? response.data.data
        : Array.isArray(response.data?.departments)
          ? response.data.departments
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
  }, []);

  useEffect(() => {
    loadDepartments();
  }, [loadDepartments]);

  // Search departments
  const filteredDepartments = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return departments;

    return departments.filter((dept) => {
      return (
        String(dept.department_name || "")
          .toLowerCase()
          .includes(query) ||
        String(dept.department_head || "")
          .toLowerCase()
          .includes(query) ||
        String(dept.description || "")
          .toLowerCase()
          .includes(query)
      );
    });
  }, [departments, search]);

  // Count active departments
  const activeDepartments = useMemo(
    () =>
      departments.filter(
        (dept) =>
          String(dept.status || "").toLowerCase() === "active"
      ).length,
    [departments]
  );

  // Animations
  const containerVariants = {
    hidden: {
      opacity: 0,
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 24,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.45,
        ease: "easeOut",
      },
    },
    exit: {
      opacity: 0,
      y: 12,
      transition: {
        duration: 0.2,
      },
    },
  };

  const scrollToDepartments = () => {
    document.getElementById("department-list")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <main className="min-h-screen overflow-x-clip bg-[#f5f8fc]">

      {/* =====================================
          HERO SECTION
      ====================================== */}

      <section className="relative isolate overflow-hidden bg-linear-to-br from-[#102d46] via-[#12465b] to-[#078b89]">

        {/* Background decorations */}
        <div className="pointer-events-none absolute -right-24 -top-28 h-64 w-64 rounded-full bg-teal-300/10 blur-3xl sm:h-96 sm:w-96" />

        <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-blue-300/10 blur-3xl sm:h-96 sm:w-96" />

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">

            {/* Hero Text */}
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65 }}
              className="min-w-0"
            >

              <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-2 text-[10px] font-bold tracking-[0.12em] text-teal-100 backdrop-blur-sm sm:mb-6 sm:px-4 sm:text-xs">
                <HeartPulse className="h-4 w-4 shrink-0" />
                EXCELLENCE IN HEALTHCARE
              </div>

              <h1 className="text-3xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl">
                Our Medical
                <span className="mt-1 block text-teal-300">
                  Departments
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-200 sm:mt-6 sm:text-base sm:leading-8 lg:text-lg">
                Discover specialized medical services, experienced
                healthcare professionals and patient-focused care
                across our hospital departments.
              </p>

              {/* Hero Buttons */}
              <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row sm:mt-8">

                <button
                  type="button"
                  onClick={scrollToDepartments}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-teal-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-teal-950/20 transition duration-300 hover:-translate-y-0.5 hover:bg-teal-400 focus:outline-none focus:ring-4 focus:ring-teal-300/30 min-[420px]:w-auto"
                >
                  Explore Departments
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => navigate("/appointment")}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-white/20 focus:outline-none focus:ring-4 focus:ring-white/20 min-[420px]:w-auto"
                >
                  <CalendarCheck className="h-4 w-4" />
                  Book Appointment
                </button>

              </div>

              {/* Statistics */}
              <div className="mt-9 grid max-w-md grid-cols-2 gap-5 sm:mt-11 sm:gap-8">

                <div className="border-l-2 border-teal-300 pl-3 sm:pl-4">
                  <div className="flex items-center gap-2 text-teal-200">
                    <Building2 className="h-4 w-4" />
                    <span className="text-xs font-semibold sm:text-sm">
                      Departments
                    </span>
                  </div>

                  <p className="mt-1 text-2xl font-extrabold tabular-nums text-white sm:text-3xl">
                    {departments.length}
                  </p>

                  <p className="mt-1 text-[11px] text-slate-300 sm:text-xs">
                    Medical departments
                  </p>
                </div>

                <div className="border-l-2 border-teal-300 pl-3 sm:pl-4">
                  <div className="flex items-center gap-2 text-teal-200">
                    <Activity className="h-4 w-4" />
                    <span className="text-xs font-semibold sm:text-sm">
                      Active
                    </span>
                  </div>

                  <p className="mt-1 text-2xl font-extrabold tabular-nums text-white sm:text-3xl">
                    {activeDepartments}
                  </p>

                  <p className="mt-1 text-[11px] text-slate-300 sm:text-xs">
                    Active departments
                  </p>
                </div>

              </div>

            </motion.div>

            {/* Hero Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.75 }}
              className="relative mx-auto w-full min-w-0 max-w-2xl"
            >

              <div className="absolute -inset-3 rounded-3xl bg-teal-300/10 blur-xl sm:-inset-4 sm:rounded-4xl" />

              <div className="relative overflow-hidden rounded-2xl border border-white/20 shadow-2xl shadow-slate-950/20 sm:rounded-3xl">

                <img
                  src="https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=1200&q=90"
                  alt="Medical healthcare professionals"
                  loading="eager"
                  fetchPriority="high"
                  className="h-62.5 w-full object-cover object-center sm:h-87.5 md:h-105 lg:h-107.5 xl:h-117.5"
                />

                <div className="absolute inset-0 bg-linear-to-t from-[#102d46]/95 via-[#102d46]/10 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 lg:p-7">

                  <div className="mb-3 inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-white/15 px-3 py-2 text-[10px] font-semibold text-white backdrop-blur-md sm:text-xs">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-teal-300" />
                    Patient-focused healthcare
                  </div>

                  <h3 className="text-xl font-bold text-white sm:text-2xl">
                    Care that puts patients first.
                  </h3>

                  <p className="mt-1.5 max-w-md text-xs leading-6 text-slate-200 sm:text-sm">
                    Connecting patients with the right medical specialists.
                  </p>

                </div>
              </div>

              {/* Floating Card */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="relative mx-3 -mt-5 flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3.5 shadow-xl sm:absolute sm:-bottom-6 sm:left-5 sm:mx-0 sm:mt-0 sm:p-4 lg:-left-7"
              >

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 sm:h-12 sm:w-12">
                  <Stethoscope className="h-6 w-6 text-teal-600" />
                </div>

                <div className="min-w-0">
                  <p className="text-sm font-bold text-slate-800">
                    Expert Medical Care
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Across specialities
                  </p>
                </div>

                <ShieldCheck className="ml-auto h-5 w-5 shrink-0 text-teal-600" />

              </motion.div>

            </motion.div>

          </div>
        </div>
      </section>

      {/* =====================================
          DEPARTMENT CONTENT
      ====================================== */}

      <section
        id="department-list"
        className="scroll-mt-24 mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
      >

        {/* Section Heading and Search */}
        <div className="mb-8 flex flex-col gap-6 md:mb-9 md:flex-row md:items-end md:justify-between">

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="min-w-0"
          >

            <div className="mb-3 flex items-center gap-2 text-sm font-bold text-teal-700">
              <Building2 className="h-4 w-4" />
              HOSPITAL SPECIALITIES
            </div>

            <h2 className="text-2xl font-extrabold tracking-tight text-slate-800 sm:text-3xl md:text-4xl">
              Explore Our Departments
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
              Find the right department for your healthcare needs
              and learn more about our medical specialists.
            </p>

          </motion.div>

          {/* Search */}
          <div className="relative w-full shrink-0 md:w-80">

            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search departments..."
              aria-label="Search departments"
              className="min-h-12 w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-11 text-sm text-slate-700 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}

          </div>

        </div>

        {/* Search Result Count */}
        {!loading && !error && departments.length > 0 && (
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

            <p className="text-xs text-slate-500 sm:text-sm">
              Showing{" "}
              <span className="font-bold text-slate-800">
                {filteredDepartments.length}
              </span>{" "}
              of{" "}
              <span className="font-bold text-slate-800">
                {departments.length}
              </span>{" "}
              departments
            </p>

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="inline-flex min-h-9 items-center gap-1.5 text-xs font-bold text-teal-700 transition hover:text-teal-900 sm:text-sm"
              >
                <X className="h-3.5 w-3.5" />
                Clear search
              </button>
            )}

          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 flex flex-col gap-4 rounded-2xl border border-red-200 bg-red-50 p-5 sm:flex-row sm:items-center sm:p-6"
            role="alert"
          >

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-100">
              <AlertCircle className="h-6 w-6 text-red-600" />
            </div>

            <div className="min-w-0 flex-1">
              <p className="font-bold text-red-800">
                Unable to load departments
              </p>

              <p className="mt-1 wrap-break-word text-sm leading-6 text-red-600">
                {error}
              </p>
            </div>

            <button
              type="button"
              onClick={loadDepartments}
              className="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-5 py-3 text-sm font-semibold text-red-700 transition hover:bg-red-100 focus:outline-none focus:ring-4 focus:ring-red-200 sm:w-auto"
            >
              <RefreshCw className="h-4 w-4" />
              Try Again
            </button>

          </motion.div>
        )}

        {/* Loading State */}
        {loading && (
          <div
            className="rounded-2xl border border-slate-100 bg-white px-5 py-14 text-center shadow-sm sm:py-16"
            role="status"
            aria-live="polite"
          >

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50">
              <Loader2 className="h-9 w-9 animate-spin text-teal-600" />
            </div>

            <h3 className="mt-5 font-bold text-slate-800">
              Loading departments
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Please wait while we retrieve department information.
            </p>

          </div>
        )}

        {/* Department Cards */}
        {!loading && !error && filteredDepartments.length > 0 && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7"
          >

            <AnimatePresence mode="popLayout">
              {filteredDepartments.map((dept) => {
                const departmentName =
                  dept.department_name || "Department";

                const isActive =
                  String(dept.status || "").toLowerCase() === "active";

                const departmentImage =
                  getDepartmentImage(departmentName);

                return (
                  <motion.article
                    key={dept.id}
                    variants={cardVariants}
                    layout
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    whileHover={{
                      y: -5,
                      transition: { duration: 0.25 },
                    }}
                    className="group min-w-0 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-slate-200/70"
                  >

                    {/* Department Image */}
                    <div className="relative h-48 overflow-hidden bg-linear-to-br from-teal-100 via-blue-50 to-slate-100 sm:h-52">

                      {departmentImage ? (
                        <img
                          src={departmentImage}
                          alt={`${departmentName} medical department`}
                          loading="lazy"
                          decoding="async"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center text-teal-700">
                          <Stethoscope className="mb-3 h-14 w-14 opacity-60" />

                          <span className="px-4 text-center text-sm font-semibold">
                            {departmentName}
                          </span>

                          <span className="mt-1 text-xs text-slate-500">
                            Department image coming soon
                          </span>
                        </div>
                      )}

                      {/* Image Overlay */}
                      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-slate-950/80 via-slate-950/10 to-transparent" />

                      {/* Status */}
                      <div className="absolute right-3 top-3 sm:right-4 sm:top-4">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-bold capitalize backdrop-blur-md sm:text-xs ${
                            isActive
                              ? "border-emerald-300/40 bg-emerald-500/90 text-white"
                              : "border-white/20 bg-slate-800/80 text-white"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              isActive ? "bg-white" : "bg-slate-300"
                            }`}
                          />
                          {dept.status || "Status unavailable"}
                        </span>
                      </div>

                      {/* Image Title */}
                      <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">

                        <div className="mb-2 flex items-center gap-2 text-[10px] font-bold tracking-wider text-white/80 sm:text-xs">
                          <Activity className="h-4 w-4 text-teal-300" />
                          MEDICAL SPECIALITY
                        </div>

                        <h3 className="wrap-break-word text-xl font-extrabold capitalize leading-tight text-white sm:text-2xl">
                          {departmentName}
                        </h3>

                      </div>

                    </div>

                    {/* Department Information */}
                    <div className="p-4 sm:p-5 lg:p-6">

                      <p className="line-clamp-2 min-h-12 text-sm leading-6 text-slate-500">
                        {dept.description ||
                          `Explore specialist medical services and healthcare support in our ${departmentName} department.`}
                      </p>

                      {/* Department Head */}
                      <div className="mt-5 flex min-w-0 items-center gap-3 rounded-xl bg-slate-50 p-3 sm:p-3.5">

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50">
                          <UserRound className="h-5 w-5 text-teal-700" />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-medium text-slate-400">
                            Department Head
                          </p>

                          <p className="mt-0.5 truncate text-sm font-bold text-slate-700">
                            {dept.department_head || "Not assigned"}
                          </p>
                        </div>

                      </div>

                      {/* View Details */}
                      <button
                        type="button"
                        onClick={() =>
                          navigate(
                            `/departments/${encodeURIComponent(
                              departmentName.toLowerCase()
                            )}`
                          )
                        }
                        className="group/button mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-teal-600 to-teal-700 px-4 py-3 text-center text-xs font-bold text-white shadow-md shadow-teal-100 transition duration-300 hover:-translate-y-0.5 hover:from-teal-700 hover:to-teal-800 focus:outline-none focus:ring-4 focus:ring-teal-500/20 sm:text-sm"
                      >
                        View Department Details

                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/button:translate-x-1" />
                      </button>

                    </div>

                  </motion.article>
                );
              })}
            </AnimatePresence>

          </motion.div>
        )}

        {/* Empty State */}
        {!loading &&
          !error &&
          filteredDepartments.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-slate-100 bg-white px-5 py-12 text-center shadow-sm sm:px-10 sm:py-16"
            >

              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-teal-50">
                <Stethoscope className="h-9 w-9 text-teal-500" />
              </div>

              <h3 className="mt-5 text-xl font-bold text-slate-800">
                {departments.length === 0
                  ? "No departments available"
                  : "No matching departments"}
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-slate-500">
                {departments.length === 0
                  ? "Department information will appear here once it has been added."
                  : "We couldn't find a department matching your search. Try another department name."}
              </p>

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-teal-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-teal-700 focus:outline-none focus:ring-4 focus:ring-teal-500/20"
                >
                  <X className="h-4 w-4" />
                  Clear Search
                </button>
              )}

            </motion.div>
          )}

      </section>

      {/* =====================================
          HEALTHCARE CTA
      ====================================== */}

      <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 sm:pb-14 lg:px-8">

        <div className="relative isolate overflow-hidden rounded-2xl bg-linear-to-r from-[#12334d] to-[#087f83] p-6 shadow-xl shadow-slate-900/10 sm:rounded-3xl sm:p-9 md:p-12">

          {/* Decorative circles */}
          <div className="pointer-events-none absolute -right-24 -top-28 h-64 w-64 rounded-full border border-white/10 sm:h-80 sm:w-80" />

          <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full border border-white/10 sm:h-60 sm:w-60" />

          <div className="pointer-events-none absolute -bottom-28 -left-20 h-56 w-56 rounded-full bg-teal-300/10 blur-3xl" />

          <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">

            <div className="max-w-2xl">

              <div className="mb-3 flex items-center gap-2 text-sm font-bold text-teal-200">
                <HeartPulse className="h-5 w-5" />
                YOUR HEALTH MATTERS
              </div>

              <h2 className="text-2xl font-extrabold leading-tight text-white sm:text-3xl md:text-4xl">
                Need help finding the right specialist?
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-200 sm:text-base">
                Explore our appointment services and connect with
                the appropriate medical professional for your needs.
              </p>

            </div>

            <button
              type="button"
              onClick={() => navigate("/appointment")}
              className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-3 rounded-xl bg-white px-6 py-4 text-sm font-bold text-teal-800 shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-teal-50 focus:outline-none focus:ring-4 focus:ring-white/30 sm:w-auto sm:px-7"
            >
              Book an Appointment
              <ArrowRight className="h-4 w-4" />
            </button>

          </div>
        </div>

      </section>

      {/* Footer */}
      <footer className="px-4 pb-7 pt-1 text-center text-xs text-slate-400">

        <div className="flex flex-wrap items-center justify-center gap-2">
          <ShieldCheck className="h-4 w-4 text-teal-600" />
          MediTrack Hospital Management System
        </div>

      </footer>

    </main>
  );
};

export default Departments;
