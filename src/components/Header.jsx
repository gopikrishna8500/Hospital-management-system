
import React, { useState, useEffect } from "react";
import hospitalmanagementsystemLogo from "../assets/hospitalmanagementsystemLogo.jpg";

import {
  Phone,
  Mail,
  ChevronDown,
  Menu,
  X,
  CalendarDays,
  LayoutDashboard,
  HeartPulse,
  ArrowRight,
} from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDepartmentsOpen, setIsDepartmentsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  const [mobileDeptOpen, setMobileDeptOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const [isScrolled, setIsScrolled] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  // GET LOGGED-IN USER
  const getStoredUser = () => {
    try {
      return JSON.parse(localStorage.getItem("user") || "{}");
    } catch (error) {
      console.error("Unable to read user information:", error);
      return {};
    }
  };

  const user = getStoredUser();

  const role = (
    localStorage.getItem("role") ||
    user?.role ||
    ""
  ).toLowerCase();

  const isLoggedIn = Boolean(
    localStorage.getItem("token") ||
    localStorage.getItem("auth")
  );

  // ROLE-BASED DASHBOARD ROUTES
  const dashboardRoutes = {
    admin: "/admin-dashboard",
    doctor: "/doctor-dashboard",
    staff: "/staff-dashboard",
  };

  const dashboardPath = dashboardRoutes[role];

  // DEPARTMENTS
  const departments = [
    "General Medicine",
    "Cardiology",
    "Neurology",
    "Orthopedics",
    "Pediatrics",
    "Gynecology",
    "Oncology",
    "Emergency",
    "Radiology",
    "Pathology",
    "Pharmacy",
    "ICU",
  ];

  // SERVICES
  const services = [
    {
      label: "Emergency Ambulance",
      path: "/services/ambulance",
    },
    {
      label: "Pharmacy & Medicine Supply",
      path: "/services/pharmacy",
    },
    {
      label: "Digital Medical Records",
      path: "/services/emr",
    },
    {
      label: "Lab Test & Reports",
      path: "/services/lab-tests",
    },
    {
      label: "Insurance & Billing",
      path: "/services/insurance",
    },
    {
      label: "24/7 Patient Support",
      path: "/services/support",
    },
  ];

  // CLOSE ALL MOBILE MENUS
  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setMobileDeptOpen(false);
    setMobileServicesOpen(false);
  };

  // CLOSE DESKTOP DROPDOWNS
  const closeDesktopDropdowns = () => {
    setIsDepartmentsOpen(false);
    setIsServicesOpen(false);
  };

  // CHECK ACTIVE ROUTE
  const isRouteActive = (path) => {
    if (path === "/") {
      return location.pathname === "/";
    }

    return (
      location.pathname === path ||
      location.pathname.startsWith(`${path}/`)
    );
  };

  // NAVIGATION LINK STYLE
  const navLinkClass = (path) =>
    `relative whitespace-nowrap py-2 text-sm font-semibold transition-colors duration-200
    ${
      isRouteActive(path)
        ? "text-teal-700"
        : "text-slate-700 hover:text-teal-700"
    }
    after:absolute after:bottom-0 after:left-0 after:h-0.5 after:rounded-full
    after:bg-teal-600 after:transition-all after:duration-300
    ${
      isRouteActive(path)
        ? "after:w-full"
        : "after:w-0 hover:after:w-full"
    }`;

  // SCROLL EFFECT
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // CLOSE MENUS WHEN ROUTE CHANGES
  useEffect(() => {
    closeMobileMenu();
    closeDesktopDropdowns();
  }, [location.pathname]);

  // PREVENT BACKGROUND SCROLL WHEN MOBILE MENU IS OPEN
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("auth");
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userName");

    closeMobileMenu();
    closeDesktopDropdowns();

    navigate("/", { replace: true });
  };

  // OPEN DASHBOARD
  const handleDashboard = () => {
    if (dashboardPath) {
      closeMobileMenu();
      closeDesktopDropdowns();
      navigate(dashboardPath);
    }
  };

  // MOBILE LINK STYLE
  const mobileLinkClass = (path) =>
    `flex min-h-11 items-center rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-200
    ${
      isRouteActive(path)
        ? "bg-teal-50 text-teal-800"
        : "text-slate-700 hover:bg-slate-50 hover:text-teal-700"
    }`;

  // DROPDOWN ANIMATION
  const dropdownVariants = {
    hidden: {
      opacity: 0,
      y: 10,
      scale: 0.98,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.2,
      },
    },
    exit: {
      opacity: 0,
      y: 8,
      scale: 0.98,
      transition: {
        duration: 0.15,
      },
    },
  };

  return (
    <>
      {/* TOP CONTACT BAR */}
      <div className="hidden items-center justify-between gap-4 bg-teal-950 px-5 py-2.5 text-xs text-slate-200 lg:flex xl:px-10">
        <div className="flex items-center gap-6">
          <a
            href="tel:+91XXXXXXXXXX"
            className="flex items-center gap-2 transition hover:text-white"
          >
            <Phone size={14} className="text-teal-300" />
            <span>+91XXXXXXXXXX</span>
          </a>

          <a
            href="mailto:hospitalmanagement.meditrack@gmail.com"
            className="flex items-center gap-2 transition hover:text-white"
          >
            <Mail size={14} className="text-teal-300" />
            <span>hospitalmanagement.meditrack@gmail.com</span>
          </a>
        </div>

        <div className="flex items-center gap-2 font-semibold text-red-300">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-red-400" />
          </span>
          24/7 Emergency Care Available
        </div>
      </div>

      {/* MAIN HEADER */}
      <header
        className={`sticky top-0 z-50 w-full border-b border-slate-100 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 shadow-md backdrop-blur-xl"
            : "bg-white"
        }`}
      >
        <div className="mx-auto w-full max-w-400 px-4 sm:px-6 xl:px-8 2xl:px-12">
          <div className="flex min-h-18 items-center justify-between gap-3 sm:min-h-19.5 xl:min-h-21.5">

            {/* LOGO */}
            <Link
              to="/"
              onClick={() => {
                closeMobileMenu();
                closeDesktopDropdowns();
              }}
              aria-label="MediTrack Home"
              className="flex shrink-0 items-center"
            >
              <img
                src={hospitalmanagementsystemLogo}
                alt="MediTrack Logo"
                className="h-10 w-auto max-w-41.25 object-contain transition-all duration-300 sm:h-12 sm:max-w-50 xl:h-13.5 xl:max-w-55"
              />
            </Link>

            {/* DESKTOP NAVIGATION */}
            <nav className="hidden items-center gap-5 xl:flex 2xl:gap-7">

              <Link to="/" className={navLinkClass("/")}>
                Home
              </Link>

              <Link to="/about" className={navLinkClass("/about")}>
                About Us
              </Link>

              <Link to="/doctors" className={navLinkClass("/doctors")}>
                Doctors
              </Link>

              {/* DEPARTMENTS DROPDOWN */}
              <div
                className="relative"
                onMouseEnter={() => setIsDepartmentsOpen(true)}
                onMouseLeave={() => setIsDepartmentsOpen(false)}
              >
                <Link
                  to="/departments"
                  onFocus={() => setIsDepartmentsOpen(true)}
                  className={`${navLinkClass("/departments")} flex items-center gap-1.5`}
                  aria-haspopup="true"
                  aria-expanded={isDepartmentsOpen}
                >
                  Departments

                  <ChevronDown
                    size={15}
                    className={`transition-transform duration-200 ${
                      isDepartmentsOpen ? "rotate-180" : ""
                    }`}
                  />
                </Link>

                <AnimatePresence>
                  {isDepartmentsOpen && (
                    <motion.div
                      variants={dropdownVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      className="absolute left-0 top-full z-50 mt-3 w-64 overflow-hidden rounded-2xl border border-slate-100 bg-white py-2 shadow-2xl shadow-slate-900/10"
                    >
                      <div className="border-b border-slate-100 px-5 py-3">
                        <p className="text-xs font-bold uppercase tracking-wider text-teal-700">
                          Our Departments
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          Explore our medical specialties
                        </p>
                      </div>

                      <div className="max-h-[65vh] overflow-y-auto py-1">
                        {departments.map((dept) => {
                          const path = `/departments/${dept
                            .toLowerCase()
                            .replace(/\s+/g, "-")}`;

                          return (
                            <Link
                              key={dept}
                              to={path}
                              onClick={closeDesktopDropdowns}
                              className={`flex items-center justify-between px-5 py-2.5 text-sm transition-colors ${
                                isRouteActive(path)
                                  ? "bg-teal-50 font-semibold text-teal-800"
                                  : "text-slate-600 hover:bg-teal-50 hover:text-teal-700"
                              }`}
                            >
                              {dept}
                              <ArrowRight
                                size={14}
                                className="opacity-0 transition-all group-hover:opacity-100"
                              />
                            </Link>
                          );
                        })}
                      </div>

                      <div className="border-t border-slate-100 px-5 py-3">
                        <Link
                          to="/departments"
                          onClick={closeDesktopDropdowns}
                          className="text-xs font-bold text-teal-700 hover:text-teal-900"
                        >
                          View All Departments →
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* SERVICES DROPDOWN */}
              <div
                className="relative"
                onMouseEnter={() => setIsServicesOpen(true)}
                onMouseLeave={() => setIsServicesOpen(false)}
              >
                <Link
                  to="/services"
                  onFocus={() => setIsServicesOpen(true)}
                  className={`${navLinkClass("/services")} flex items-center gap-1.5`}
                  aria-haspopup="true"
                  aria-expanded={isServicesOpen}
                >
                  Services

                  <ChevronDown
                    size={15}
                    className={`transition-transform duration-200 ${
                      isServicesOpen ? "rotate-180" : ""
                    }`}
                  />
                </Link>

                <AnimatePresence>
                  {isServicesOpen && (
                    <motion.div
                      variants={dropdownVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      className="absolute left-0 top-full z-50 mt-3 w-72 overflow-hidden rounded-2xl border border-slate-100 bg-white py-2 shadow-2xl shadow-slate-900/10"
                    >
                      <div className="border-b border-slate-100 px-5 py-3">
                        <p className="text-xs font-bold uppercase tracking-wider text-teal-700">
                          Our Services
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          Care and support for every patient
                        </p>
                      </div>

                      <div className="py-1">
                        {services.map((service) => (
                          <Link
                            key={service.path}
                            to={service.path}
                            onClick={closeDesktopDropdowns}
                            className="block px-5 py-3 text-sm text-slate-600 transition-colors hover:bg-teal-50 hover:text-teal-700"
                          >
                            {service.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link to="/contact-us" className={navLinkClass("/contact-us")}>
                Contact Us
              </Link>

              {/* LOGIN / LOGOUT */}
              {!isLoggedIn ? (
                <Link
                  to="/login"
                  className={`relative inline-flex min-h-10 items-center justify-center overflow-hidden rounded-xl px-5 text-sm font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg ${
                    isRouteActive("/login")
                      ? "bg-teal-900 ring-2 ring-teal-200"
                      : "bg-linear-to-r from-teal-600 to-teal-800 hover:from-teal-700 hover:to-teal-900"
                  }`}
                >
                  Login
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-red-50 hover:text-red-600"
                >
                  Logout
                </button>
              )}
            </nav>

            {/* DESKTOP ACTION BUTTONS */}
            <div className="hidden shrink-0 items-center gap-2 2xl:gap-3 xl:flex">

              {isLoggedIn && dashboardPath && (
                <button
                  type="button"
                  onClick={handleDashboard}
                  className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-xl border border-teal-200 bg-white px-3 py-2 text-sm font-bold text-teal-800 transition-all duration-300 hover:border-teal-600 hover:bg-teal-50"
                >
                  <LayoutDashboard size={17} />
                  Dashboard
                </button>
              )}

              <Link
                to="/appointment"
                className="inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-linear-to-r from-teal-600 to-teal-800 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-teal-900/15 transition-all duration-300 hover:-translate-y-0.5 hover:from-teal-700 hover:to-teal-900 hover:shadow-lg 2xl:px-5"
              >
                <CalendarDays size={17} />
                Book Appointment
              </Link>
            </div>

            {/* TABLET AND MOBILE MENU BUTTON */}
            <button
              type="button"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition-all duration-200 hover:border-teal-200 hover:bg-teal-50 hover:text-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 xl:hidden"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label={
                isMobileMenuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isMobileMenuOpen ? "close" : "open"}
                  initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                  transition={{ duration: 0.15 }}
                  className="flex"
                >
                  {isMobileMenuOpen ? (
                    <X size={23} />
                  ) : (
                    <Menu size={23} />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* MOBILE BACKDROP */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMobileMenu}
              className="fixed inset-0 z-40 cursor-default bg-slate-950/35 xl:hidden"
            />
          )}
        </AnimatePresence>

        {/* TABLET AND MOBILE NAVIGATION */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              id="mobile-navigation"
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{
                opacity: 1,
                y: 0,
                height: "auto",
                transition: {
                  height: {
                    duration: 0.3,
                  },
                  opacity: {
                    duration: 0.2,
                  },
                },
              }}
              exit={{
                opacity: 0,
                y: -8,
                height: 0,
                transition: {
                  duration: 0.2,
                },
              }}
              className="absolute left-0 top-full z-50 w-full overflow-hidden border-t border-slate-100 bg-white shadow-2xl shadow-slate-900/10 xl:hidden"
            >
              <div className="max-h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain px-4 py-5 sm:px-6">

                {/* MOBILE MENU HEADER */}
                <div className="mb-5 flex items-center justify-between rounded-2xl bg-linear-to-r from-teal-50 to-cyan-50 p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-teal-700 shadow-sm">
                      <HeartPulse size={23} />
                    </div>

                    <div>
                      <p className="font-bold text-slate-800">
                        MediTrack
                      </p>
                      <p className="text-xs text-slate-500">
                        Your Health, Our Priority
                      </p>
                    </div>
                  </div>

                  <span className="rounded-full bg-teal-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-teal-800">
                    Healthcare
                  </span>
                </div>

                <nav className="flex flex-col gap-1">

                  {/* HOME */}
                  <Link
                    to="/"
                    onClick={closeMobileMenu}
                    className={mobileLinkClass("/")}
                  >
                    Home
                  </Link>

                  {/* ABOUT */}
                  <Link
                    to="/about"
                    onClick={closeMobileMenu}
                    className={mobileLinkClass("/about")}
                  >
                    About Us
                  </Link>

                  {/* DOCTORS */}
                  <Link
                    to="/doctors"
                    onClick={closeMobileMenu}
                    className={mobileLinkClass("/doctors")}
                  >
                    Doctors
                  </Link>

                  {/* DEPARTMENTS */}
                  <div className="overflow-hidden rounded-xl">
                    <button
                      type="button"
                      onClick={() => {
                        setMobileDeptOpen((prev) => !prev);
                        setMobileServicesOpen(false);
                      }}
                      aria-expanded={mobileDeptOpen}
                      className={`flex min-h-11 w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition ${
                        mobileDeptOpen ||
                        isRouteActive("/departments")
                          ? "bg-teal-50 text-teal-800"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      Departments

                      <ChevronDown
                        size={18}
                        className={`transition-transform duration-300 ${
                          mobileDeptOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {mobileDeptOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="ml-3 mt-2 max-h-64 space-y-1 overflow-y-auto border-l-2 border-teal-100 py-1 pl-3">
                            <Link
                              to="/departments"
                              onClick={closeMobileMenu}
                              className="block rounded-lg px-3 py-2.5 text-sm font-bold text-teal-800 hover:bg-teal-50"
                            >
                              View All Departments →
                            </Link>

                            {departments.map((dept) => {
                              const path = `/departments/${dept
                                .toLowerCase()
                                .replace(/\s+/g, "-")}`;

                              return (
                                <Link
                                  key={dept}
                                  to={path}
                                  onClick={closeMobileMenu}
                                  className="block rounded-lg px-3 py-2.5 text-sm text-slate-600 transition hover:bg-teal-50 hover:text-teal-800"
                                >
                                  {dept}
                                </Link>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* SERVICES */}
                  <div className="overflow-hidden rounded-xl">
                    <button
                      type="button"
                      onClick={() => {
                        setMobileServicesOpen((prev) => !prev);
                        setMobileDeptOpen(false);
                      }}
                      aria-expanded={mobileServicesOpen}
                      className={`flex min-h-11 w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition ${
                        mobileServicesOpen ||
                        isRouteActive("/services")
                          ? "bg-teal-50 text-teal-800"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      Services

                      <ChevronDown
                        size={18}
                        className={`transition-transform duration-300 ${
                          mobileServicesOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {mobileServicesOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="ml-3 mt-2 space-y-1 border-l-2 border-teal-100 py-1 pl-3">
                            <Link
                              to="/services"
                              onClick={closeMobileMenu}
                              className="block rounded-lg px-3 py-2.5 text-sm font-bold text-teal-800 hover:bg-teal-50"
                            >
                              View All Services →
                            </Link>

                            {services.map((service) => (
                              <Link
                                key={service.path}
                                to={service.path}
                                onClick={closeMobileMenu}
                                className="block rounded-lg px-3 py-2.5 text-sm text-slate-600 transition hover:bg-teal-50 hover:text-teal-800"
                              >
                                {service.label}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* CONTACT */}
                  <Link
                    to="/contact-us"
                    onClick={closeMobileMenu}
                    className={mobileLinkClass("/contact-us")}
                  >
                    Contact Us
                  </Link>

                  {/* DIVIDER */}
                  <div className="my-3 border-t border-slate-100" />

                  {/* DASHBOARD */}
                  {isLoggedIn && dashboardPath && (
                    <button
                      type="button"
                      onClick={handleDashboard}
                      className="flex min-h-12 items-center gap-3 rounded-xl border border-teal-100 bg-teal-50 px-4 py-3 text-left text-sm font-bold text-teal-800 transition hover:bg-teal-100"
                    >
                      <LayoutDashboard size={19} />
                      Go to Dashboard
                    </button>
                  )}

                  {/* LOGIN / LOGOUT */}
                  {!isLoggedIn ? (
                    <Link
                      to="/login"
                      onClick={closeMobileMenu}
                      className="mt-2 flex min-h-12 items-center justify-center rounded-xl bg-linear-to-r from-teal-600 to-teal-800 px-5 py-3 text-sm font-bold text-white shadow-md transition hover:from-teal-700 hover:to-teal-900"
                    >
                      Login to MediTrack
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="mt-2 flex min-h-11 items-center rounded-xl px-3 py-2.5 text-left text-sm font-bold text-red-600 transition hover:bg-red-50"
                    >
                      Logout
                    </button>
                  )}

                  {/* BOOK APPOINTMENT */}
                  <Link
                    to="/appointment"
                    onClick={closeMobileMenu}
                    className="mt-3 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-linear-to-r from-teal-600 to-teal-800 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-teal-900/15 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
                  >
                    <CalendarDays size={19} />
                    Book Appointment
                  </Link>
                </nav>

                {/* MOBILE CONTACT INFORMATION */}
                <div className="mt-5 rounded-2xl border border-slate-100 bg-slate-50 p-4">
                  <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Need Assistance?
                  </p>

                  <a
                    href="mailto:hospitalmanagement.meditrack@gmail.com"
                    className="flex items-center gap-2 break-all text-xs font-medium text-slate-600 transition hover:text-teal-700"
                  >
                    <Mail size={15} className="shrink-0 text-teal-600" />
                    hospitalmanagement.meditrack@gmail.com
                  </a>

                  <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-red-600">
                    <span className="h-2 w-2 rounded-full bg-red-500" />
                    24/7 Emergency Care Available
                  </div>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export default Header;
