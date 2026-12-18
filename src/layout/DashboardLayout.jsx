
import React, { useEffect, useMemo, useState } from "react";
import {
  Outlet,
  NavLink,
  useNavigate,
  useLocation,
} from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import {
  LayoutDashboard,
  Users,
  UserPlus,
  CalendarCheck,
  LogOut,
  Menu,
  X,
  FileText,
  Bed,
  Receipt,
  UserRound,
  Building2,
  ChevronDown,
  ClipboardPlus,
  ClipboardList,
  Hospital,
  ShieldCheck,
  Bell,
  Settings,
  Clock,
  ChevronRight,
  Home,
} from "lucide-react";

const DashboardLayout = () => {
  const [open, setOpen] = useState(false);
  const [patientMenuOpen, setPatientMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  // =========================================================
  // GET LOGGED-IN USER
  // =========================================================

  const getStoredUser = () => {
    try {
      const storedUser = localStorage.getItem("user");
      return storedUser ? JSON.parse(storedUser) : {};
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

  const userName =
    user?.name ||
    user?.full_name ||
    user?.fullName ||
    user?.username ||
    user?.first_name ||
    localStorage.getItem("userName") ||
    localStorage.getItem("userEmail")?.split("@")[0] ||
    "User";

  const userEmail =
    user?.email ||
    user?.email_address ||
    localStorage.getItem("userEmail") ||
    "";

  const displayRole = role
    ? role.charAt(0).toUpperCase() + role.slice(1)
    : "User";

  const initials = userName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("") || "U";

  // =========================================================
  // ROLE-BASED MENU CONFIGURATION
  // =========================================================

  let menuItems = [];

  if (role === "admin") {
    menuItems = [
      {
        name: "Dashboard",
        icon: <LayoutDashboard size={19} />,
        path: "/admin-dashboard",
      },
      {
        name: "Patient Management",
        icon: <Users size={19} />,
        children: [
          {
            name: "Patient Registration",
            icon: <UserPlus size={17} />,
            path: "/patient-registration",
          },
          {
            name: "Patient Records",
            icon: <Users size={17} />,
            path: "/patient-records",
          },
          {
            name: "New Admission",
            icon: <ClipboardPlus size={17} />,
            path: "/admission",
          },
          {
            name: "Admission List",
            icon: <ClipboardList size={17} />,
            path: "/admission-list",
          },
          {
            name: "Discharge List",
            icon: <LogOut size={17} />,
            path: "/discharge-list",
          },
        ],
      },
      {
        name: "Medical Reports",
        icon: <FileText size={19} />,
        path: "/reports",
      },
      {
        name: "Doctors",
        icon: <UserRound size={19} />,
        path: "/admin-doctors",
      },
      {
        name: "Departments",
        icon: <Building2 size={19} />,
        path: "/admin-departments",
      },
      {
        name: "Bed Management",
        icon: <Bed size={19} />,
        path: "/beds",
      },
      {
        name: "Appointments",
        icon: <CalendarCheck size={19} />,
        path: "/appointments",
      },
      {
        name: "Billing",
        icon: <Receipt size={19} />,
        path: "/billing",
      },
    ];
  }

  if (role === "doctor") {
    menuItems = [
      {
        name: "Dashboard",
        icon: <LayoutDashboard size={19} />,
        path: "/doctor-dashboard",
      },
      {
        name: "Patient Records",
        icon: <Users size={19} />,
        path: "/patient-records",
      },
      {
        name: "Medical Reports",
        icon: <FileText size={19} />,
        path: "/reports",
      },
      {
        name: "Appointments",
        icon: <CalendarCheck size={19} />,
        path: "/appointments",
      },
    ];
  }

  if (role === "staff") {
    menuItems = [
      {
        name: "Dashboard",
        icon: <LayoutDashboard size={19} />,
        path: "/staff-dashboard",
      },
      {
        name: "Register Patient",
        icon: <UserPlus size={19} />,
        path: "/patient-registration",
      },
      {
        name: "Patient Records",
        icon: <Users size={19} />,
        path: "/patient-records",
      },
      {
        name: "Appointments",
        icon: <CalendarCheck size={19} />,
        path: "/appointments",
      },
    ];
  }

  if (role === "patient") {
    menuItems = [
      {
        name: "Appointments",
        icon: <CalendarCheck size={19} />,
        path: "/appointments",
      },
    ];
  }

  // =========================================================
  // CURRENT PAGE TITLE
  // =========================================================

  const currentPage = useMemo(() => {
    for (const item of menuItems) {
      if (item.path && location.pathname === item.path) {
        return item.name;
      }

      if (item.children) {
        const child = item.children.find(
          (entry) => location.pathname === entry.path ||
            location.pathname.startsWith(`${entry.path}/`)
        );

        if (child) return child.name;
      }
    }

    if (location.pathname.startsWith("/discharge/")) {
      return "Discharge Form";
    }

    return "Dashboard";
  }, [menuItems, location.pathname]);

  // =========================================================
  // PATIENT MANAGEMENT DROPDOWN
  // =========================================================

  const patientManagementPaths = [
    "/patient-registration",
    "/patient-records",
    "/admission",
    "/admission-list",
    "/discharge-list",
    "/discharge-form",
  ];

  const isPatientManagementActive =
    patientManagementPaths.some(
      (path) =>
        location.pathname === path ||
        location.pathname.startsWith(`${path}/`)
    ) || location.pathname.startsWith("/discharge/");

  useEffect(() => {
    if (isPatientManagementActive) {
      setPatientMenuOpen(true);
    }
  }, [isPatientManagementActive]);

  // =========================================================
  // CLOSE MENUS ON ROUTE CHANGE
  // =========================================================

  useEffect(() => {
    setOpen(false);
    setProfileOpen(false);
    setNotificationsOpen(false);
  }, [location.pathname]);

  // =========================================================
  // ESCAPE KEY
  // =========================================================

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        setProfileOpen(false);
        setNotificationsOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // =========================================================
  // LOGOUT
  // =========================================================

  const handleLogout = () => {
    localStorage.removeItem("auth");
    localStorage.removeItem("role");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userName");
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setOpen(false);
    setProfileOpen(false);

    navigate("/login", { replace: true });
  };

  // =========================================================
  // NAVIGATION LINK STYLING
  // =========================================================

  const getNavLinkClass = ({ isActive }) => `
    group relative flex items-center gap-3
    rounded-xl px-3.5 py-3
    text-sm font-medium
    transition-all duration-200
    ${isActive
      ? "bg-teal-600 text-white shadow-lg shadow-teal-950/20"
      : "text-teal-100 hover:bg-teal-800/80 hover:text-white"
    }
  `;

  // =========================================================
  // DATE
  // =========================================================

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  // =========================================================
  // RENDER
  // =========================================================

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">

      {/* MOBILE OVERLAY */}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 bg-slate-950/60 backdrop-blur-sm md:hidden"
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* =====================================================
          SIDEBAR
      ===================================================== */}

      <aside
        className={`
          fixed inset-y-0 left-0 z-40
          flex h-screen w-72 flex-col
          overflow-y-auto
          border-r border-teal-800/40
          bg-gradient-to-b from-teal-950 via-teal-950 to-slate-950
          px-5 py-6 text-white shadow-2xl
          transition-transform duration-300 ease-in-out
          md:sticky md:top-0 md:translate-x-0
          ${open ? "translate-x-0" : "-translate-x-full"}
        `}
      >

        {/* BRAND */}

        <div className="mb-7 flex items-center justify-between border-b border-teal-800/70 pb-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-400 to-cyan-500 shadow-lg">
              <Hospital size={27} className="text-white" />
            </div>

            <div>
              <h2 className="text-xl font-extrabold tracking-tight">
                MediTrack
              </h2>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[2px] text-teal-300">
                Hospital Management
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-lg p-2 text-teal-200 hover:bg-teal-800 md:hidden"
            aria-label="Close sidebar"
          >
            <X size={21} />
          </button>
        </div>

        {/* USER CARD */}

        <div className="mb-7 rounded-2xl border border-teal-700/60 bg-teal-900/60 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-700 font-bold text-white">
              {initials}
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-teal-300">
                Logged in as
              </p>
              <p className="mt-1 truncate text-sm font-bold text-white">
                {userName}
              </p>
              <p className="text-xs capitalize text-teal-300">
                {displayRole}
              </p>
            </div>

            <ShieldCheck size={20} className="shrink-0 text-teal-300" />
          </div>
        </div>

        {/* NAVIGATION */}

        <div className="mb-3 px-3">
          <p className="text-[10px] font-bold uppercase tracking-[2px] text-teal-400">
            Main Navigation
          </p>
        </div>

        <nav className="flex-1 space-y-2">
          {menuItems.length > 0 ? (
            menuItems.map((item) => (
              <div key={item.name}>

                {!item.children && (
                  <NavLink
                    to={item.path}
                    end
                    className={getNavLinkClass}
                    onClick={() => setOpen(false)}
                  >
                    {item.icon}
                    <span className="flex-1">{item.name}</span>
                    <ChevronRight
                      size={15}
                      className="opacity-0 transition group-hover:opacity-70"
                    />
                  </NavLink>
                )}

                {item.children && (
                  <div>
                    <button
                      type="button"
                      onClick={() =>
                        setPatientMenuOpen((previous) => !previous)
                      }
                      aria-expanded={patientMenuOpen}
                      aria-controls="patient-management-submenu"
                      className={`
                        flex w-full items-center justify-between
                        rounded-xl px-3.5 py-3 text-sm font-medium
                        transition-all duration-200
                        ${isPatientManagementActive
                          ? "bg-teal-800 text-white"
                          : "text-teal-100 hover:bg-teal-800/80 hover:text-white"
                        }
                      `}
                    >
                      <span className="flex items-center gap-3">
                        {item.icon}
                        {item.name}
                      </span>

                      <ChevronDown
                        size={18}
                        className={`transition-transform duration-300 ${patientMenuOpen ? "rotate-180" : ""
                          }`}
                      />
                    </button>

                    <div
                      id="patient-management-submenu"
                      className={`grid transition-all duration-300 ${patientMenuOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                        }`}
                    >
                      <div className="overflow-hidden">
                        <div className="ml-4 mt-2 space-y-1 border-l border-teal-700/80 pl-3">
                          {item.children.map((child) => (
                            <NavLink
                              key={child.name}
                              to={child.path}
                              end
                              onClick={() => setOpen(false)}
                              className={({ isActive }) => `
                                flex items-center gap-3 rounded-lg
                                px-3 py-2.5 text-sm transition-all
                                ${isActive
                                  ? "bg-teal-600 font-semibold text-white shadow-md"
                                  : "text-teal-200 hover:bg-teal-800 hover:text-white"
                                }
                              `}
                            >
                              {child.icon}
                              {child.name}
                            </NavLink>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="rounded-xl border border-amber-700/40 bg-amber-950/30 p-4">
              <p className="text-sm font-semibold text-amber-200">
                No menu available
              </p>
              <p className="mt-1 text-xs leading-relaxed text-amber-100/70">
                Your account role is missing or not recognized. Please log in
                again.
              </p>
            </div>
          )}
        </nav>

        {/* SIDEBAR FOOTER */}

        <div className="mt-7 border-t border-teal-800/70 pt-5">
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-200 transition-all hover:bg-red-600 hover:text-white"
          >
            <LogOut size={19} />
            Logout
          </button>

          <div className="mt-5 text-center">
            <p className="text-xs font-semibold text-teal-300">
              MediTrack
            </p>
            <p className="mt-1 text-[10px] text-teal-500">
              Powered by Ideal Path Software Solutions
            </p>
            <p className="mt-2 text-[10px] text-teal-600">
              © {new Date().getFullYear()} All rights reserved.
            </p>
          </div>
        </div>
      </aside>

      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <main className="min-w-0 flex-1">

        {/* =================================================
            TOP NAVIGATION BAR
        ================================================= */}

        <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-xl">

          <div className="flex min-h-[76px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">

            {/* LEFT SECTION */}

            <div className="flex min-w-0 items-center gap-3">

              <button
                type="button"
                onClick={() => setOpen((previous) => !previous)}
                className="rounded-xl border border-slate-200 p-2.5 text-teal-800 transition hover:border-teal-200 hover:bg-teal-50 md:hidden"
                aria-label="Toggle sidebar"
              >
                <Menu size={21} />
              </button>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="hidden text-xs font-semibold uppercase tracking-wider text-teal-600 sm:block">
                    MediTrack
                  </span>
                  <span className="hidden text-slate-300 sm:block">/</span>
                  <h1 className="truncate text-lg font-bold text-slate-900 sm:text-xl">
                    {currentPage}
                  </h1>
                </div>

                <div className="mt-1 hidden items-center gap-1.5 text-xs text-slate-500 sm:flex">
                  <Clock size={13} className="text-teal-600" />
                  {today}
                </div>
              </div>
            </div>

            {/* RIGHT SECTION */}

            <div className="flex shrink-0 items-center gap-2 sm:gap-4">

              {/* ROLE BADGE */}

              <div className="hidden items-center gap-2 rounded-full border border-teal-100 bg-teal-50 px-3 py-2 sm:flex">
                {/* HOME BUTTON */}

                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    setProfileOpen(false);
                    setNotificationsOpen(false);
                    navigate("/");
                  }}
                  className="flex h-10 items-center gap-2 rounded-xl border border-teal-200 bg-teal-50 px-3 text-sm font-semibold text-teal-800 transition-all duration-200 hover:bg-teal-100 hover:text-teal-900"
                >
                  <Home size={18} />
                  <span>Home</span>
                </button>
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span className="text-xs font-semibold capitalize text-teal-800">
                  {displayRole} Portal
                </span>
              </div>

              {/* NOTIFICATIONS */}

              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setNotificationsOpen((previous) => !previous);
                    setProfileOpen(false);
                  }}
                  className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-teal-200 hover:bg-teal-50 hover:text-teal-700"
                  aria-label="Notifications"
                  aria-expanded={notificationsOpen}
                >
                  <Bell size={19} />
                </button>

                <AnimatePresence>
                  {notificationsOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.97 }}
                      className="absolute right-0 top-14 z-50 w-[min(320px,calc(100vw-32px))] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
                    >
                      <div className="border-b border-slate-100 p-4">
                        <h3 className="font-bold text-slate-900">
                          Notifications
                        </h3>
                        <p className="mt-1 text-xs text-slate-500">
                          Your notification center
                        </p>
                      </div>

                      <div className="px-5 py-9 text-center">
                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-teal-50">
                          <Bell size={21} className="text-teal-600" />
                        </div>
                        <p className="mt-3 text-sm font-semibold text-slate-700">
                          No notifications yet
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          New alerts will appear here when notifications are
                          connected.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* PROFILE DROPDOWN */}

              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen((previous) => !previous);
                    setNotificationsOpen(false);
                  }}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-1.5 pr-2.5 transition hover:border-teal-200 hover:bg-teal-50/50 sm:gap-3 sm:pr-3"
                  aria-expanded={profileOpen}
                  aria-label="Open user profile menu"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 text-sm font-bold text-white shadow-sm">
                    {initials}
                  </div>

                  <div className="hidden text-left sm:block">
                    <p className="max-w-31.25 truncate text-xs font-bold text-slate-800">
                      {userName}
                    </p>
                    <p className="text-[10px] capitalize text-slate-500">
                      {displayRole}
                    </p>
                  </div>

                  <ChevronDown
                    size={15}
                    className={`hidden text-slate-400 transition-transform sm:block ${profileOpen ? "rotate-180" : ""
                      }`}
                  />
                </button>

                <AnimatePresence>
                  {profileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.97 }}
                      className="absolute right-0 top-14 z-50 w-[min(280px,calc(100vw-32px))] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
                    >
                      <div className="border-b border-slate-100 bg-gradient-to-br from-teal-50 to-white p-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 font-bold text-white">
                            {initials}
                          </div>

                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-slate-900">
                              {userName}
                            </p>
                            <p className="truncate text-xs text-slate-500">
                              {userEmail || displayRole}
                            </p>
                          </div>
                        </div>

                        <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-teal-100 px-2.5 py-1 text-[11px] font-semibold capitalize text-teal-800">
                          <ShieldCheck size={13} />
                          {displayRole} Account
                        </div>
                      </div>

                      <div className="p-2">
                        <div className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-600">
                          <UserRound size={17} className="text-teal-600" />
                          <span>{userName}</span>
                        </div>

                        <div className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-600">
                          <Settings size={17} className="text-teal-600" />
                          <span>Account information</span>
                        </div>

                        <div className="my-2 border-t border-slate-100" />

                        <button
                          type="button"
                          onClick={handleLogout}
                          className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                        >
                          <LogOut size={17} />
                          Sign out
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </header>

        {/* =================================================
            PAGE CONTENT
        ================================================= */}

        <div className="min-h-[calc(100vh-76px)] p-4 sm:p-6 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
