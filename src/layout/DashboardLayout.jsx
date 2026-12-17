
import React, { useState, useEffect } from "react";

import {
  Outlet,
  NavLink,
  useNavigate,
  useLocation,
} from "react-router-dom";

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
} from "lucide-react";

const DashboardLayout = () => {
  const [open, setOpen] = useState(false);

  const [patientMenuOpen, setPatientMenuOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  // =========================================================
  // GET LOGGED-IN USER ROLE
  // Supports both localStorage role and user JSON formats.
  // =========================================================

  const getUserRole = () => {
    const storedRole = localStorage.getItem("role");

    if (storedRole) {
      return storedRole.toLowerCase();
    }

    try {
      const storedUser = localStorage.getItem("user");

      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);

        return parsedUser?.role?.toLowerCase() || "";
      }
    } catch (error) {
      console.error("Unable to read user information:", error);
    }

    return "";
  };

  const role = getUserRole();

  // =========================================================
  // PATIENT MANAGEMENT ROUTES
  // =========================================================

  const patientManagementPaths = [
    "/patient-registration",
    "/patient-records",
    "/admission",
    "/admission-list",
    "/discharge-list",
    "/discharge-form",
  ];

  const isPatientManagementActive = patientManagementPaths.some(
    (path) =>
      location.pathname === path ||
      location.pathname.startsWith(`${path}/`)
  ) || location.pathname.startsWith("/discharge/");

  // Automatically expand the dropdown when visiting its pages.
  useEffect(() => {
    if (isPatientManagementActive) {
      setPatientMenuOpen(true);
    }
  }, [location.pathname]);

  // Close mobile sidebar whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Close sidebar using Escape key.
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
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
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setOpen(false);

    navigate("/login", { replace: true });
  };

  // =========================================================
  // ROLE-BASED MENU CONFIGURATION
  // =========================================================

  let menuItems = [];

  // =========================================================
  // ADMIN MENU
  // =========================================================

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

  // =========================================================
  // DOCTOR MENU
  // =========================================================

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

  // =========================================================
  // STAFF MENU
  // =========================================================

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

  // =========================================================
  // PATIENT MENU
  // =========================================================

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
  // NAVIGATION LINK STYLING
  // =========================================================

  const getNavLinkClass = ({ isActive }) => {
    return `
      group relative flex items-center gap-3
      rounded-xl px-3.5 py-3
      text-sm font-medium
      transition-all duration-200
      ${
        isActive
          ? "bg-teal-600 text-white shadow-lg shadow-teal-950/20"
          : "text-teal-100 hover:bg-teal-800/80 hover:text-white"
      }
    `;
  };

  // =========================================================
  // RENDER
  // =========================================================

  return (
    <div className="flex min-h-screen bg-slate-100 text-slate-900">

      {/* =====================================================
          MOBILE SIDEBAR OVERLAY
      ===================================================== */}

      {open && (
        <div
          className="fixed inset-0 z-30 bg-slate-950/60 backdrop-blur-sm md:hidden"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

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
          px-5 py-6 text-white
          shadow-2xl
          transition-transform duration-300 ease-in-out
          md:sticky md:top-0 md:translate-x-0
          ${
            open
              ? "translate-x-0"
              : "-translate-x-full"
          }
        `}
      >

        {/* =================================================
            BRAND HEADER
        ================================================= */}

        <div className="mb-7 flex items-center justify-between border-b border-teal-800/70 pb-6">

          <div className="flex items-center gap-3">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-400 to-cyan-500 shadow-lg shadow-teal-950/40">
              <Hospital size={27} className="text-white" />
            </div>

            <div>
              <h2 className="text-xl font-extrabold tracking-tight text-white">
                MediTrack
              </h2>

              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[2px] text-teal-300">
                Hospital Management
              </p>
            </div>

          </div>

          {/* Mobile close button */}

          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-lg p-2 text-teal-200 transition hover:bg-teal-800 hover:text-white md:hidden"
            aria-label="Close sidebar"
          >
            <X size={21} />
          </button>

        </div>


        {/* =================================================
            LOGGED-IN USER CARD
        ================================================= */}

        <div className="mb-7 rounded-2xl border border-teal-700/60 bg-teal-900/60 p-4">

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-700 text-white">
              <UserRound size={22} />
            </div>

            <div className="min-w-0 flex-1">

              <p className="text-xs font-medium text-teal-300">
                Logged in as
              </p>

              <p className="mt-1 truncate text-sm font-bold capitalize text-white">
                {role || "User"}
              </p>

            </div>

            <ShieldCheck
              size={20}
              className="shrink-0 text-teal-300"
            />

          </div>

        </div>


        {/* =================================================
            NAVIGATION HEADING
        ================================================= */}

        <div className="mb-3 px-3">

          <p className="text-[10px] font-bold uppercase tracking-[2px] text-teal-400">
            Main Navigation
          </p>

        </div>


        {/* =================================================
            NAVIGATION MENU
        ================================================= */}

        <nav className="flex-1 space-y-2">

          {menuItems.length > 0 ? (

            menuItems.map((item) => (

              <div key={item.name}>

                {/* =========================================
                    NORMAL MENU ITEM
                ========================================= */}

                {!item.children && (

                  <NavLink
                    to={item.path}
                    end
                    className={getNavLinkClass}
                    onClick={() => setOpen(false)}
                  >

                    {item.icon}

                    <span className="flex-1">
                      {item.name}
                    </span>

                  </NavLink>

                )}


                {/* =========================================
                    PATIENT MANAGEMENT DROPDOWN
                ========================================= */}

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
                        rounded-xl px-3.5 py-3
                        text-sm font-medium
                        transition-all duration-200
                        ${
                          isPatientManagementActive
                            ? "bg-teal-800 text-white"
                            : "text-teal-100 hover:bg-teal-800/80 hover:text-white"
                        }
                      `}
                    >

                      <span className="flex items-center gap-3">

                        {item.icon}

                        <span>
                          {item.name}
                        </span>

                      </span>

                      <ChevronDown
                        size={18}
                        className={`
                          transition-transform duration-300
                          ${
                            patientMenuOpen
                              ? "rotate-180"
                              : ""
                          }
                        `}
                      />

                    </button>


                    {/* =================================
                        SUBMENU
                    ================================= */}

                    <div
                      id="patient-management-submenu"
                      className={`
                        grid transition-all duration-300 ease-in-out
                        ${
                          patientMenuOpen
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                        }
                      `}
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
                                flex items-center gap-3
                                rounded-lg px-3 py-2.5
                                text-sm transition-all duration-200
                                ${
                                  isActive
                                    ? "bg-teal-600 font-semibold text-white shadow-md"
                                    : "text-teal-200 hover:bg-teal-800 hover:text-white"
                                }
                              `}
                            >

                              {child.icon}

                              <span>
                                {child.name}
                              </span>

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
                Your account role is missing or is not recognized.
                Please log in again.
              </p>

            </div>

          )}

        </nav>


        {/* =================================================
            SIDEBAR FOOTER
        ================================================= */}

        <div className="mt-7 border-t border-teal-800/70 pt-5">

          <button
            type="button"
            onClick={handleLogout}
            className="
              flex w-full items-center gap-3
              rounded-xl px-4 py-3
              text-sm font-semibold
              text-red-200
              transition-all duration-200
              hover:bg-red-600 hover:text-white
              hover:shadow-lg
            "
          >

            <LogOut size={19} />

            <span>
              Logout
            </span>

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
          MAIN CONTENT AREA
      ===================================================== */}

      <main className="min-w-0 flex-1">

        {/* ================================================
            MOBILE TOP NAVIGATION
        ================================================ */}

        <div className="
          sticky top-0 z-20
          flex items-center justify-between
          border-b border-slate-200
          bg-white/95 p-4
          shadow-sm backdrop-blur-md
          md:hidden
        ">

          <button
            type="button"
            onClick={() => setOpen((previous) => !previous)}
            className="rounded-xl p-2 text-teal-800 transition hover:bg-teal-50"
            aria-label={open ? "Close sidebar" : "Open sidebar"}
            aria-expanded={open}
          >

            {open ? (
              <X size={24} />
            ) : (
              <Menu size={24} />
            )}

          </button>


          <div className="text-center">

            <h1 className="text-lg font-extrabold tracking-tight text-teal-900">
              MediTrack
            </h1>

            <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
              Hospital Management
            </p>

          </div>


          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">

            <UserRound size={20} />

          </div>

        </div>


        {/* ================================================
            DASHBOARD PAGE CONTENT
        ================================================ */}

        <div className="min-h-[calc(100vh-65px)] p-4 sm:p-6 lg:p-8">

          <Outlet />

        </div>

      </main>

    </div>
  );
};

export default DashboardLayout;
