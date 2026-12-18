
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Lock,
  ShieldCheck,
  Eye,
  EyeOff,
  Stethoscope,
  HeartPulse,
  ArrowRight,
  Mail,
  Activity,
  Shield,
  Users,
  CalendarCheck,
  ClipboardList,
  Building2,
  UserRound,
  CheckCircle2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";

const LoginPage = () => {
  const navigate = useNavigate();

  const [role, setRole] = useState("admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Role-specific content
  const roleContent = {
    admin: {
      eyebrow: "Administration Portal",
      title: (
        <>
          Complete Control.
          <br />
          Smarter Management.
        </>
      ),
      description:
        "Manage your entire hospital from one centralized platform. Monitor operations, coordinate teams, manage departments, and make informed decisions.",
      features: [
        { icon: Building2, text: "Centralized hospital administration" },
        { icon: Users, text: "Manage doctors, staff and patients" },
        { icon: Activity, text: "Real-time operational overview" },
      ],
      icon: ShieldCheck,
      welcome: "Welcome, Administrator",
      subtitle: "Your hospital. Your control. One platform.",
    },
    doctor: {
      eyebrow: "Doctor Portal",
      title: (
        <>
          Better Decisions.
          <br />
          Better Patient Care.
        </>
      ),
      description:
        "Focus on what matters most: your patients. Access appointment schedules, manage consultations, review patient information, and streamline your clinical workflow.",
      features: [
        { icon: CalendarCheck, text: "Manage daily appointments" },
        { icon: ClipboardList, text: "Access patient information" },
        { icon: HeartPulse, text: "Focus on quality patient care" },
      ],
      icon: Stethoscope,
      welcome: "Welcome, Doctor",
      subtitle: "Your patients and practice, connected.",
    },
    staff: {
      eyebrow: "Hospital Staff Portal",
      title: (
        <>
          Organized Work.
          <br />
          Efficient Care.
        </>
      ),
      description:
        "Simplify your daily hospital responsibilities. Coordinate patient records, support appointment workflows, manage assigned operations, and keep everything organized.",
      features: [
        { icon: Users, text: "Support patient management" },
        { icon: CalendarCheck, text: "Coordinate appointments" },
        { icon: ClipboardList, text: "Manage daily hospital tasks" },
      ],
      icon: HeartPulse,
      welcome: "Welcome, Hospital Staff",
      subtitle: "Every task matters. Every patient counts.",
    },
  };

  const activeContent = roleContent[role];
  const ActiveIcon = activeContent.icon;

  const roleOptions = [
    { value: "admin", label: "Administrator", icon: ShieldCheck },
    { value: "doctor", label: "Doctor", icon: Stethoscope },
    { value: "staff", label: "Hospital Staff", icon: HeartPulse },
  ];

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (!email.trim() || !password) {
      setErrorMessage("Please enter your email address and password.");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        "https://hospital-management-system-3-ne6q.onrender.com/api/auth/login",
        {
          email: email.trim(),
          password,
          role,
        }
      );

      if (!res.data?.token || !res.data?.user) {
        setErrorMessage(
          "Invalid response from the server. Please try again."
        );
        return;
      }

      const loggedInUser = res.data.user;

      if (loggedInUser.role !== role) {
        setErrorMessage(
          "Your account role does not match the selected role."
        );
        return;
      }

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(loggedInUser));
      localStorage.setItem("role", loggedInUser.role);

      if (loggedInUser.role === "admin") {
        navigate("/admin-dashboard");
      } else if (loggedInUser.role === "doctor") {
        navigate("/doctor-dashboard");
      } else if (loggedInUser.role === "staff") {
        navigate("/staff-dashboard");
      } else {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("role");

        setErrorMessage(
          "This account does not have an authorized role."
        );
      }
    } catch (error) {
      console.error("Login error:", error);

      setErrorMessage(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Invalid email or password. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4 py-8 sm:py-12">

      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-linear-to-br from-slate-950 via-teal-950 to-slate-900" />

      <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl" />
      <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="absolute inset-0 opacity-[0.04]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "45px 45px",
          }}
        />
      </div>

      {/* MAIN CONTAINER */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 grid w-full max-w-6xl overflow-hidden rounded-3xl border border-white/10 bg-white shadow-2xl lg:grid-cols-2"
      >

        {/* DYNAMIC LEFT PANEL */}
        <div className="relative hidden min-h-175 flex-col justify-between overflow-hidden bg-linear-to-br from-teal-800 via-teal-900 to-slate-950 p-10 text-white lg:flex xl:p-12">

          {/* Decorative circles */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 60,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute -right-24 top-20 h-80 w-80 rounded-full border border-white/10"
          />

          <div className="absolute -right-12 top-32 h-56 w-56 rounded-full border border-white/10" />

          <div className="absolute bottom-20 left-10 h-48 w-48 rounded-full bg-cyan-400/10 blur-3xl" />

          {/* BRAND */}
          <div className="relative z-10">
            <div className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/10 p-3 backdrop-blur-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-teal-800">
                <HeartPulse size={30} />
              </div>

              <div>
                <h2 className="text-xl font-bold">MediTrack</h2>
                <p className="text-xs text-teal-100">
                  Hospital Management System
                </p>
              </div>
            </div>

            {/* ROLE CONTENT ANIMATION */}
            <AnimatePresence mode="wait">
              <motion.div
                key={role}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="mt-20"
              >
                {/* ROLE ICON */}
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 shadow-lg backdrop-blur-md">
                  <ActiveIcon
                    size={34}
                    className="text-teal-200"
                  />
                </div>

                {/* ROLE LABEL */}
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-300/20 bg-teal-300/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-teal-200">
                  <span className="h-2 w-2 rounded-full bg-teal-300" />
                  {activeContent.eyebrow}
                </div>

                {/* ROLE HEADING */}
                <h1 className="text-4xl font-bold leading-tight xl:text-5xl">
                  {activeContent.title}
                </h1>

                {/* DESCRIPTION */}
                <p className="mt-6 max-w-md text-base leading-8 text-teal-100/80">
                  {activeContent.description}
                </p>

                {/* ROLE FEATURES */}
                <div className="mt-9 space-y-5">
                  {activeContent.features.map((feature, index) => {
                    const FeatureIcon = feature.icon;

                    return (
                      <motion.div
                        key={feature.text}
                        initial={{ opacity: 0, x: -15 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.3,
                          delay: index * 0.1,
                        }}
                        className="flex items-center gap-3"
                      >
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-teal-200">
                          <FeatureIcon size={19} />
                        </div>

                        <span className="text-sm text-teal-100">
                          {feature.text}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* FOOTER */}
          <div className="relative z-10 mt-12">
            <div className="flex items-center gap-3 border-t border-white/10 pt-6">
              <ShieldCheck
                size={21}
                className="text-teal-300"
              />

              <span className="text-sm text-teal-100">
                Secure role-based access
              </span>
            </div>

            <div className="mt-5 text-xs text-teal-200/60">
              © {new Date().getFullYear()} MediTrack. All rights reserved.
            </div>
          </div>
        </div>

        {/* RIGHT LOGIN PANEL */}
        <div className="bg-white px-6 py-9 sm:px-12 sm:py-12">

          {/* MOBILE LOGO */}
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-700 text-white">
              <HeartPulse size={28} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900">
                MediTrack
              </h2>
              <p className="text-xs text-slate-500">
                Hospital Management System
              </p>
            </div>
          </div>

          {/* FORM HEADING */}
          <div className="mb-8">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-teal-700">
              <ShieldCheck size={15} />
              Secure Portal
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={role + "-heading"}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                  {activeContent.welcome}
                </h2>

                <p className="mt-3 text-sm leading-6 text-slate-500">
                  {activeContent.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* LOGIN FORM */}
          <form onSubmit={handleLogin} className="space-y-6">

            {/* ROLE SELECTION */}
            <div>
              <label className="mb-3 block text-sm font-bold text-slate-700">
                Select Your Role
              </label>

              <div className="grid grid-cols-3 gap-2">
                {roleOptions.map((option) => {
                  const Icon = option.icon;
                  const isSelected = role === option.value;

                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => {
                        setRole(option.value);
                        setErrorMessage("");
                      }}
                      className={`relative flex flex-col items-center justify-center gap-2 rounded-xl border px-2 py-4 text-center transition-all duration-300 ${
                        isSelected
                          ? "border-teal-600 bg-teal-50 text-teal-800 shadow-md shadow-teal-700/10"
                          : "border-slate-200 bg-white text-slate-500 hover:border-teal-300 hover:bg-slate-50"
                      }`}
                    >
                      {isSelected && (
                        <motion.div
                          layoutId="role-indicator"
                          className="absolute right-2 top-2 h-2 w-2 rounded-full bg-teal-600"
                        />
                      )}

                      <Icon
                        size={24}
                        className={
                          isSelected
                            ? "text-teal-700"
                            : "text-slate-400"
                        }
                      />

                      <span className="text-[11px] font-bold sm:text-xs">
                        {option.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* EMAIL */}
            <div>
              <label className="mb-2 block text-sm font-bold text-slate-700">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setErrorMessage("");
                  }}
                  required
                  autoComplete="username"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10"
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <label className="mb-2 block text-sm font-bold text-slate-700">
                Password
              </label>

              <div className="relative">
                <Lock
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setErrorMessage("");
                  }}
                  required
                  autoComplete="current-password"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-12 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-teal-700"
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {/* ERROR MESSAGE */}
            <AnimatePresence>
              {errorMessage && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                  {errorMessage}
                </motion.div>
              )}
            </AnimatePresence>

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="group flex w-full items-center justify-center gap-3 rounded-xl bg-linear-to-r from-teal-700 to-teal-600 py-4 font-bold text-white shadow-lg shadow-teal-700/20 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-teal-700/30 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign In to Dashboard
                  <ArrowRight
                    size={19}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </>
              )}
            </button>
          </form>

          {/* SECURITY FOOTER */}
          <div className="mt-9 border-t border-slate-100 pt-6">
            <div className="flex items-center justify-center gap-2 text-slate-400">
              <Shield size={16} />
              <p className="text-xs">
                Protected hospital access portal
              </p>
            </div>

            <p className="mt-3 text-center text-xs text-slate-400">
              Authorized hospital personnel only.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginPage;
