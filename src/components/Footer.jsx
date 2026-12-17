
import React from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  MapPin,
  HeartPulse,
  ArrowUpRight,
  Clock,
  Send,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Hospital", path: "/about" },
    { name: "Our Doctors", path: "/doctors" },
    { name: "Departments", path: "/departments" },
    { name: "Book Appointment", path: "/appointments/form" },
  ];

  const services = [
    "Patient Registration",
    "Electronic Medical Records",
    "Appointment Management",
    "Billing Management",
    "Pharmacy & Inventory",
    "Laboratory Integration",
  ];

  const socialLinks = [
    {
      name: "Facebook",
      icon: Facebook,
      color: "hover:bg-blue-600",
    },
    {
      name: "Twitter",
      icon: Twitter,
      color: "hover:bg-sky-500",
    },
    {
      name: "Instagram",
      icon: Instagram,
      color: "hover:bg-pink-600",
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      color: "hover:bg-blue-700",
    },
  ];

  return (
    <footer className="relative bg-gradient-to-br from-slate-950 via-teal-950 to-slate-900 text-gray-300 overflow-hidden">

      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl" />

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />

      {/* Main Footer */}
      <div className="relative max-w-7xl mx-auto px-6 pt-20 pb-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10">

          {/* About MediTrack */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Link to="/" className="inline-flex items-center gap-3 mb-7 group">

              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center shadow-lg shadow-teal-900/40 group-hover:scale-110 transition-transform duration-300">
                <HeartPulse size={27} className="text-white" />
              </div>

              <div>
                <h3 className="text-2xl font-extrabold text-white tracking-tight">
                  MediTrack
                </h3>
                <p className="text-xs text-teal-300 font-medium tracking-widest uppercase">
                  Hospital Management
                </p>
              </div>

            </Link>

            <p className="text-sm leading-7 text-gray-400 mb-7">
              MediTrack is designed to help healthcare organizations
              manage patient information, appointments, medical records,
              billing, and essential hospital workflows through one
              organized digital platform.
            </p>

            {/* Trust Highlight */}
            <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl p-4">
              <div className="w-10 h-10 rounded-xl bg-teal-500/15 flex items-center justify-center shrink-0">
                <ShieldCheck size={22} className="text-teal-400" />
              </div>

              <div>
                <h4 className="text-sm font-semibold text-white">
                  Healthcare-Focused Platform
                </h4>
                <p className="text-xs text-gray-400 mt-1">
                  Designed for organized hospital workflows
                </p>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-lg font-bold text-white mb-7">
              Quick Links
            </h3>

            <div className="w-12 h-1 bg-gradient-to-r from-teal-400 to-cyan-400 rounded-full mb-7" />

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="group flex items-center justify-between text-sm text-gray-400 hover:text-teal-300 transition-colors duration-300"
                  >
                    <span className="flex items-center gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-500 group-hover:scale-150 transition-transform" />
                      {link.name}
                    </span>

                    <ArrowUpRight
                      size={15}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Our Services */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-lg font-bold text-white mb-7">
              Our Services
            </h3>

            <div className="w-12 h-1 bg-gradient-to-r from-teal-400 to-cyan-400 rounded-full mb-7" />

            <ul className="space-y-4">
              {services.map((service) => (
                <li
                  key={service}
                  className="flex items-start gap-3 text-sm text-gray-400 hover:text-teal-300 transition-colors duration-300"
                >
                  <HeartPulse
                    size={16}
                    className="text-teal-500 mt-0.5 shrink-0"
                  />

                  <span>{service}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-lg font-bold text-white mb-7">
              Get In Touch
            </h3>

            <div className="w-12 h-1 bg-gradient-to-r from-teal-400 to-cyan-400 rounded-full mb-7" />

            <div className="space-y-5">

              {/* Replace with actual hospital address */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <MapPin size={19} className="text-teal-400" />
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-white mb-1">
                    Our Location
                  </h4>

                  <p className="text-sm text-gray-400 leading-6">
                    Add your hospital address here
                  </p>
                </div>
              </div>

              {/* Replace with verified hospital phone number */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Phone size={19} className="text-teal-400" />
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-white mb-1">
                    Phone Number
                  </h4>

                  <p className="text-sm text-gray-400 leading-6">
                    Add your hospital phone number
                  </p>
                </div>
              </div>

              {/* Replace with verified hospital email */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Mail size={19} className="text-teal-400" />
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-white mb-1">
                    Email Address
                  </h4>

                  <p className="text-sm text-gray-400 leading-6 break-all">
                    Add your hospital email address
                  </p>
                </div>
              </div>

            </div>

            {/* Contact Button */}
            <Link
              to="/contact-us"
              className="inline-flex items-center justify-center gap-2 mt-7 px-6 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-white text-sm font-semibold shadow-lg shadow-teal-950/30 hover:shadow-teal-500/20 transition-all duration-300 hover:-translate-y-1"
            >
              Contact Our Team
              <ArrowUpRight size={17} />
            </Link>

          </motion.div>

        </div>

        {/* Newsletter / Updates Banner */}
        <div className="mt-16 bg-white/5 border border-white/10 rounded-3xl p-7 md:p-9">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-teal-500/15 flex items-center justify-center shrink-0">
                <Send size={25} className="text-teal-400" />
              </div>

              <div>
                <h3 className="text-lg md:text-xl font-bold text-white mb-1">
                  Need Assistance?
                </h3>

                <p className="text-sm text-gray-400">
                  Have questions about MediTrack? Our team is ready to help.
                </p>
              </div>
            </div>

            <Link
              to="/contact-us"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white text-teal-900 rounded-xl font-bold text-sm hover:bg-teal-50 transition-all duration-300 hover:-translate-y-1 shrink-0"
            >
              Get In Touch
              <ArrowUpRight size={17} />
            </Link>

          </div>
        </div>

        {/* Social Media */}
        <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-6">

          <div className="text-center md:text-left">
            <h4 className="text-sm font-semibold text-white mb-2">
              Stay Connected
            </h4>

            <p className="text-xs text-gray-500">
              Follow MediTrack on social media.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <div
                  key={social.name}
                  title={`${social.name} link can be configured here`}
                  className={`w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 ${social.color} hover:text-white hover:border-transparent transition-all duration-300 hover:-translate-y-1`}
                >
                  <Icon size={19} />
                </div>
              );
            })}
          </div>

        </div>

      </div>

      {/* Bottom Footer */}
      <div className="relative border-t border-white/10 bg-black/20">
        <div className="max-w-7xl mx-auto px-6 py-7">

          <div className="flex flex-col lg:flex-row justify-between items-center gap-5">

            {/* Copyright */}
            <p className="text-sm text-gray-500 text-center lg:text-left">
              © {new Date().getFullYear()}{" "}
              <span className="text-teal-400 font-semibold">
                MediTrack
              </span>
              . All Rights Reserved.
              <span className="block sm:inline sm:ml-2">
                Developed by Ideal Path Software Solutions.
              </span>
            </p>

            {/* Legal Links */}
            <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-3 text-sm">

              <Link
                to="/privacy-policy"
                className="text-gray-500 hover:text-teal-300 transition-colors"
              >
                Privacy Policy
              </Link>

              <Link
                to="/terms"
                className="text-gray-500 hover:text-teal-300 transition-colors"
              >
                Terms & Conditions
              </Link>

              <Link
                to="/contact-us"
                className="text-gray-500 hover:text-teal-300 transition-colors"
              >
                Contact
              </Link>

            </div>

          </div>

        </div>
      </div>

    </footer>
  );
};

export default Footer;
