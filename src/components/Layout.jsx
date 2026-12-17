
import React, { useState, useEffect } from "react";
import { Outlet, NavLink, Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  HeartPulse,
  Home,
  Stethoscope,
  CalendarDays,
  Phone,
  ArrowRight,
  Activity,
} from "lucide-react";
import Footer from "./Footer";

const Layout = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu whenever the route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navigation = [
    {
      name: "Home",
      path: "/",
      icon: Home,
    },
    {
      name: "Doctors",
      path: "/doctors",
      icon: Stethoscope,
    },
    {
      name: "Appointments",
      path: "/appointments/form",
      icon: CalendarDays,
    },
    {
      name: "Contact",
      path: "/contact-us",
      icon: Phone,
    },
  ];

  const navLinkClass = ({ isActive }) =>
    `relative flex items-center gap-2 py-2 text-sm font-semibold transition-colors duration-300 ${
      isActive
        ? "text-teal-700"
        : "text-slate-600 hover:text-teal-700"
    }`;

  return (
    <div className="min-h-screen bg-white">

      {/* =================================
          PREMIUM NAVBAR
      ================================= */}

      <header className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white/95 shadow-sm backdrop-blur-xl">

        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8 lg:px-10">

          {/* BRAND LOGO */}
          <Link
            to="/"
            className="group flex items-center gap-3"
            aria-label="MediTrack Home"
          >

            <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-teal-500 to-teal-800 text-white shadow-lg shadow-teal-700/20 transition-transform duration-300 group-hover:scale-105">

              <HeartPulse size={27} strokeWidth={2.2} />

              <div className="absolute -right-1 -top-1 h-5 w-5 rounded-full border-2 border-white bg-cyan-400" />

            </div>

            <div>
              <h1 className="text-xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-2xl">
                Medi<span className="text-teal-600">Track</span>
              </h1>

              <p className="mt-0.5 text-[9px] font-bold uppercase tracking-[0.19em] text-slate-400 sm:text-[10px]">
                Hospital Management
              </p>
            </div>

          </Link>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden items-center gap-7 lg:flex xl:gap-9">

            {navigation.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/"}
                className={navLinkClass}
              >
                {({ isActive }) => (
                  <>
                    <span>{item.name}</span>

                    <span
                      className={`absolute -bottom-1 left-0 h-0.5 rounded-full bg-teal-600 transition-all duration-300 ${
                        isActive ? "w-full" : "w-0"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}

          </div>

          {/* DESKTOP CTA */}
          <div className="hidden lg:block">

            <Link
              to="/appointments/form"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-teal-700 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-teal-700/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-teal-500 hover:to-cyan-600 hover:shadow-teal-500/30"
            >
              Book Appointment

              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition-all duration-300 hover:border-teal-200 hover:bg-teal-50 hover:text-teal-700 lg:hidden"
            aria-label={
              isMobileMenuOpen ? "Close menu" : "Open menu"
            }
            aria-expanded={isMobileMenuOpen}
          >
            <AnimatePresence mode="wait" initial={false}>
              {isMobileMenuOpen ? (
                <motion.span
                  key="close"
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                >
                  <X size={25} />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ opacity: 0, rotate: 90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: -90 }}
                >
                  <Menu size={25} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>

        </nav>

        {/* =================================
            MOBILE NAVIGATION
        ================================= */}

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden border-t border-slate-100 bg-white lg:hidden"
            >

              <div className="space-y-2 px-5 py-5 sm:px-8">

                {navigation.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: index * 0.06,
                        duration: 0.25,
                      }}
                    >
                      <NavLink
                        to={item.path}
                        end={item.path === "/"}
                        className={({ isActive }) =>
                          `flex items-center gap-4 rounded-xl px-4 py-3.5 text-sm font-semibold transition-all duration-300 ${
                            isActive
                              ? "bg-teal-50 text-teal-700"
                              : "text-slate-600 hover:bg-slate-50 hover:text-teal-700"
                          }`
                        }
                      >
                        <Icon size={20} />

                        {item.name}

                        <ArrowRight
                          size={16}
                          className="ml-auto opacity-50"
                        />
                      </NavLink>
                    </motion.div>
                  );
                })}

                {/* Mobile Appointment CTA */}
                <div className="pt-3">

                  <Link
                    to="/appointments/form"
                    className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-teal-600 to-teal-700 px-5 py-4 text-sm font-bold text-white shadow-lg shadow-teal-700/20 transition-all hover:from-teal-500 hover:to-cyan-600"
                  >
                    <CalendarDays size={19} />

                    Book Appointment

                    <ArrowRight size={17} />
                  </Link>

                </div>

                {/* Mobile Brand Footer */}
                <div className="mt-5 flex items-center justify-center gap-2 border-t border-slate-100 pt-5 text-xs font-medium text-slate-400">
                  <Activity size={15} className="text-teal-600" />

                  Healthcare Management with MediTrack
                </div>

              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </header>

      {/* =================================
          MAIN PAGE CONTENT
      ================================= */}

      <main className="min-h-[60vh]">
        <Outlet />
      </main>

      {/* =================================
          FOOTER
      ================================= */}

      <Footer />

    </div>
  );
};

export default Layout;
