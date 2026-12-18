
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

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setMobileDeptOpen(false);
    setMobileServicesOpen(false);
  };

  // SCROLL EFFECT
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // CLOSE MOBILE MENU WHEN ROUTE CHANGES
  useEffect(() => {
    closeMobileMenu();
  }, [location.pathname]);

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

  const navLinkClass = (path) =>
    location.pathname === path
      ? "text-teal-600"
      : "text-gray-700 transition-colors hover:text-teal-600";

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("auth");
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userName");

    closeMobileMenu();

    navigate("/", { replace: true });
  };

  // OPEN DASHBOARD
  const handleDashboard = () => {
    if (dashboardPath) {
      closeMobileMenu();
      navigate(dashboardPath);
    }
  };

  return (
    <>
      {/* TOP BAR */}
      <div className="hidden items-center justify-between bg-teal-950 px-10 py-2 text-sm text-gray-200 lg:flex">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <Phone size={16} />
            <span>+91 98765 43210</span>
          </div>

          <div className="flex items-center space-x-2">
            <Mail size={16} />
            <span>info@hms.com</span>
          </div>
        </div>

        <div className="font-semibold text-red-400">
          24/7 Emergency Care Available
        </div>
      </div>

      {/* MAIN HEADER */}
      <header
        className={`sticky top-0 z-50 border-b border-slate-100 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 shadow-lg backdrop-blur-md"
            : "bg-white"
        }`}
      >
        <div className="container mx-auto px-6">
          <div className="flex h-20 items-center justify-between">

            {/* LOGO */}
            <Link to="/" onClick={closeMobileMenu}>
              <img
                src={hospitalmanagementsystemLogo}
                alt="MediTrack Logo"
                className="h-12 w-auto object-contain"
              />
            </Link>

            {/* DESKTOP NAVIGATION */}
            <nav className="hidden items-center space-x-7 font-semibold lg:flex">

              <Link to="/" className={navLinkClass("/")}>
                Home
              </Link>

              <Link to="/about" className={navLinkClass("/about")}>
                About Us
              </Link>

              <Link to="/doctors" className={navLinkClass("/doctors")}>
                Doctors
              </Link>

              {/* DEPARTMENTS */}
              <div
                className="relative"
                onMouseEnter={() => setIsDepartmentsOpen(true)}
                onMouseLeave={() => setIsDepartmentsOpen(false)}
              >
                <Link
                  to="/departments"
                  className="flex items-center gap-1 hover:text-teal-600"
                >
                  Departments

                  <ChevronDown
                    size={16}
                    className={`transition-transform ${
                      isDepartmentsOpen ? "rotate-180" : ""
                    }`}
                  />
                </Link>

                <AnimatePresence>
                  {isDepartmentsOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute left-0 mt-4 w-64 rounded-xl border border-slate-100 bg-white py-2 shadow-xl"
                    >
                      {departments.map((dept) => (
                        <Link
                          key={dept}
                          to={`/departments/${dept
                            .toLowerCase()
                            .replace(/\s+/g, "-")}`}
                          className="block px-5 py-3 text-gray-700 transition hover:bg-teal-50 hover:text-teal-700"
                          onClick={() => setIsDepartmentsOpen(false)}
                        >
                          {dept}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* SERVICES */}
              <div
                className="relative"
                onMouseEnter={() => setIsServicesOpen(true)}
                onMouseLeave={() => setIsServicesOpen(false)}
              >
                <Link
                  to="/services"
                  className="flex items-center gap-1 hover:text-teal-600"
                >
                  Services

                  <ChevronDown
                    size={16}
                    className={`transition-transform ${
                      isServicesOpen ? "rotate-180" : ""
                    }`}
                  />
                </Link>

                <AnimatePresence>
                  {isServicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute left-0 mt-4 w-64 rounded-xl border border-slate-100 bg-white py-2 shadow-xl"
                    >
                      <Link to="/services/ambulance" className="block px-5 py-3 hover:bg-teal-50">
                        Emergency Ambulance
                      </Link>

                      <Link to="/services/pharmacy" className="block px-5 py-3 hover:bg-teal-50">
                        Pharmacy & Medicine Supply
                      </Link>

                      <Link to="/services/emr" className="block px-5 py-3 hover:bg-teal-50">
                        Digital Medical Records
                      </Link>

                      <Link to="/services/lab-tests" className="block px-5 py-3 hover:bg-teal-50">
                        Lab Test & Reports
                      </Link>

                      <Link to="/services/insurance" className="block px-5 py-3 hover:bg-teal-50">
                        Insurance & Billing
                      </Link>

                      <Link to="/services/support" className="block px-5 py-3 hover:bg-teal-50">
                        24/7 Patient Support
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link to="/contact-us" className={navLinkClass("/contact-us")}>
                Contact Us
              </Link>

              {!isLoggedIn ? (
                <Link to="/login" className={navLinkClass("/login")}>
                  Login
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="text-gray-700 transition hover:text-red-500"
                >
                  Logout
                </button>
              )}
            </nav>

            {/* DESKTOP ACTION BUTTONS */}
            <div className="hidden items-center space-x-3 lg:flex">

              {/* ROLE-BASED DASHBOARD BUTTON */}
              {isLoggedIn && dashboardPath && (
                <button
                  type="button"
                  onClick={handleDashboard}
                  className="inline-flex items-center gap-2 rounded-lg border border-teal-600 bg-white px-4 py-3 font-bold text-teal-700 transition duration-300 hover:bg-teal-50"
                >
                  <LayoutDashboard size={18} />
                  Dashboard
                </button>
              )}

              {/* BOOK APPOINTMENT */}
              <Link
                to="/appointment"
                className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-5 py-3 font-bold text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-teal-800 hover:shadow-lg"
              >
                <CalendarDays size={18} />
                Book Appointment
              </Link>
            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              type="button"
              className="rounded-lg p-2 text-gray-700 transition hover:bg-teal-50 lg:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="absolute left-0 top-full z-50 max-h-[80vh] w-full overflow-y-auto border-t border-slate-100 bg-white px-6 py-6 shadow-xl lg:hidden"
            >
              <nav className="flex flex-col space-y-4 font-semibold text-gray-800">

                <Link to="/" onClick={closeMobileMenu}>
                  Home
                </Link>

                <Link to="/about" onClick={closeMobileMenu}>
                  About Us
                </Link>

                <Link to="/doctors" onClick={closeMobileMenu}>
                  Doctors
                </Link>

                {/* MOBILE DEPARTMENTS */}
                <button
                  type="button"
                  onClick={() => setMobileDeptOpen(!mobileDeptOpen)}
                  className="flex items-center justify-between"
                >
                  Departments

                  <ChevronDown
                    size={17}
                    className={mobileDeptOpen ? "rotate-180" : ""}
                  />
                </button>

                <AnimatePresence>
                  {mobileDeptOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex flex-col space-y-3 overflow-hidden pl-4 text-gray-600"
                    >
                      {departments.map((dept) => (
                        <Link
                          key={dept}
                          to={`/departments/${dept.toLowerCase().replace(/\s+/g, "-")}`}
                          onClick={closeMobileMenu}
                        >
                          {dept}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* MOBILE SERVICES */}
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  className="flex items-center justify-between"
                >
                  Services

                  <ChevronDown
                    size={17}
                    className={mobileServicesOpen ? "rotate-180" : ""}
                  />
                </button>

                <AnimatePresence>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex flex-col space-y-3 overflow-hidden pl-4 text-gray-600"
                    >
                      <Link to="/services/ambulance" onClick={closeMobileMenu}>
                        Emergency Ambulance
                      </Link>

                      <Link to="/services/pharmacy" onClick={closeMobileMenu}>
                        Pharmacy & Medicine Supply
                      </Link>

                      <Link to="/services/emr" onClick={closeMobileMenu}>
                        Digital Medical Records
                      </Link>

                      <Link to="/services/lab-tests" onClick={closeMobileMenu}>
                        Lab Test & Reports
                      </Link>

                      <Link to="/services/insurance" onClick={closeMobileMenu}>
                        Insurance & Billing
                      </Link>

                      <Link to="/services/support" onClick={closeMobileMenu}>
                        24/7 Patient Support
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>

                <Link to="/contact-us" onClick={closeMobileMenu}>
                  Contact Us
                </Link>

                {/* MOBILE DASHBOARD BUTTON */}
                {isLoggedIn && dashboardPath && (
                  <button
                    type="button"
                    onClick={handleDashboard}
                    className="flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-3 text-left font-bold text-white transition hover:bg-teal-800"
                  >
                    <LayoutDashboard size={19} />
                    Go to Dashboard
                  </button>
                )}

                {!isLoggedIn ? (
                  <Link to="/login" onClick={closeMobileMenu}>
                    Login
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="text-left text-red-600"
                  >
                    Logout
                  </button>
                )}

                {/* MOBILE BOOK APPOINTMENT */}
                <Link
                  to="/appointment"
                  onClick={closeMobileMenu}
                  className="mt-2 rounded-xl bg-teal-700 py-3 text-center font-bold text-white shadow-md transition hover:bg-teal-800"
                >
                  <span className="inline-flex items-center gap-2">
                    <CalendarDays size={18} />
                    Book Appointment
                  </span>
                </Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export default Header;
