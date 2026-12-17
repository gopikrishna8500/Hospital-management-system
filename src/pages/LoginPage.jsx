
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Lock,
  User,
  ShieldCheck,
  Eye,
  EyeOff,
  Stethoscope,
  HeartPulse,
  ArrowRight,
  Mail,
  Activity,
  Shield,
} from "lucide-react";
import { motion } from "framer-motion";
import axios from "axios";

const LoginPage = () => {
  const navigate = useNavigate();

  const [role, setRole] = useState("admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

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
        setErrorMessage("Invalid response from the server. Please try again.");
        return;
      }

      const loggedInUser = res.data.user;

      if (loggedInUser.role !== role) {
        setErrorMessage("Your account role does not match the selected role.");
        return;
      }

      // STORE TOKEN
      localStorage.setItem("token", res.data.token);

      // STORE USER
      localStorage.setItem(
        "user",
        JSON.stringify(loggedInUser)
      );

      // STORE ROLE
      localStorage.setItem(
        "role",
        loggedInUser.role
      );

      // ROLE-BASED NAVIGATION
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

        setErrorMessage("This account does not have an authorized role.");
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

  const roleOptions = [
    { value: "admin", label: "Administrator", icon: ShieldCheck },
    { value: "doctor", label: "Doctor", icon: Stethoscope },
    { value: "staff", label: "Hospital Staff", icon: HeartPulse },
  ];

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4 py-12">

      {/* BACKGROUND DECORATION */}
      <div className="absolute inset-0 bg-linear-to-br from-slate-950 via-teal-950 to-slate-900"></div>

      <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl"></div>

      <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl"></div>

      <div className="absolute inset-0 opacity-[0.04]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "45px 45px",
          }}
        ></div>
      </div>

      {/* LOGIN CONTENT */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 grid w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-white shadow-2xl lg:grid-cols-2"
      >

        {/* LEFT PANEL */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-linear-to-br from-teal-800 via-teal-900 to-slate-950 p-12 text-white lg:flex">

          <div className="absolute -right-20 top-20 h-72 w-72 rounded-full border border-white/10"></div>
          <div className="absolute -right-10 top-32 h-52 w-52 rounded-full border border-white/10"></div>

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

            <div className="mt-20">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
                <Activity size={30} className="text-teal-200" />
              </div>

              <h1 className="text-4xl font-bold leading-tight">
                Smarter Healthcare.
                <br />
                Better Patient Care.
              </h1>

              <p className="mt-6 max-w-md text-base leading-8 text-teal-100/80">
                A unified digital platform designed to simplify
                hospital operations, empower healthcare professionals
                and improve patient experiences.
              </p>
            </div>
          </div>

          <div className="relative z-10 mt-16 space-y-5">
            <div className="flex items-center gap-3">
              <ShieldCheck className="text-teal-300" size={21} />
              <span className="text-sm text-teal-100">
                Secure role-based access
              </span>
            </div>

            <div className="flex items-center gap-3">
              <HeartPulse className="text-teal-300" size={21} />
              <span className="text-sm text-teal-100">
                Integrated hospital management
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Activity className="text-teal-300" size={21} />
              <span className="text-sm text-teal-100">
                Simplified healthcare workflows
              </span>
            </div>

            <div className="border-t border-white/10 pt-6 text-xs text-teal-200/60">
              © {new Date().getFullYear()} MediTrack. All rights reserved.
            </div>
          </div>
        </div>

        {/* RIGHT LOGIN PANEL */}
        <div className="bg-white px-7 py-10 sm:px-12 sm:py-14">

          {/* MOBILE LOGO */}
          <div className="mb-9 flex items-center gap-3 lg:hidden">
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
          <div className="mb-9">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-teal-700">
              <ShieldCheck size={15} />
              Secure Portal
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
              Welcome Back
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Sign in to access your MediTrack dashboard.
            </p>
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
                      className={`flex flex-col items-center justify-center gap-2 rounded-xl border px-2 py-4 text-center transition duration-200 ${
                        isSelected
                          ? "border-teal-600 bg-teal-50 text-teal-800 shadow-sm"
                          : "border-slate-200 bg-white text-slate-500 hover:border-teal-300 hover:bg-slate-50"
                      }`}
                    >
                      <Icon size={23} />

                      <span className="text-xs font-bold">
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
              <div className="mb-2 flex items-center justify-between">
                <label className="text-sm font-bold text-slate-700">
                  Password
                </label>
              </div>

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
                  aria-label={showPassword ? "Hide password" : "Show password"}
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
            {errorMessage && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {errorMessage}
              </motion.div>
            )}

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="group flex w-full items-center justify-center gap-3 rounded-xl bg-linear-to-r from-teal-700 to-teal-600 py-4 font-bold text-white shadow-lg shadow-teal-700/20 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-teal-700/30 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white"></span>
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
