
import React, { useState } from "react";
import {
  Phone,
  Mail,
  Clock,
  MapPin,
  Ambulance,
  CalendarDays,
  ArrowRight,
  ShieldCheck,
  Headset,
  Building2,
  CheckCircle2,
  HeartPulse,
  MessageSquare,
} from "lucide-react";
import { motion } from "framer-motion";

const ContactUsPage = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    department: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Appointment Request:", formData);

    setSubmitted(true);

    setFormData({
      fullName: "",
      phone: "",
      email: "",
      department: "",
      message: "",
    });
  };

  const contactCards = [
    {
      icon: Phone,
      title: "Call Our Reception",
      description: "Speak with our hospital support team.",
      detail: "+1 (800) 555-0100",
      color: "bg-teal-50 text-teal-700",
    },
    {
      icon: Mail,
      title: "Email Support",
      description: "Send us your questions and inquiries.",
      detail: "info@IdealPathSoftwareSolutionshospital.com",
      color: "bg-blue-50 text-blue-700",
    },
    {
      icon: MapPin,
      title: "Visit Our Hospital",
      description: "We are here to provide quality care.",
      detail: "1200 Healthcare Blvd, New York, NY 10001",
      color: "bg-indigo-50 text-indigo-700",
    },
  ];

  const departments = [
    "Cardiology",
    "Neurology",
    "Orthopedics",
    "Pediatrics",
    "Emergency",
    "Radiology",
  ];

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: 30,
    },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <div className="min-h-screen bg-slate-50">

      {/* =====================================================
          EMERGENCY BANNER
      ===================================================== */}

      <div className="bg-red-600 text-white py-3 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-3 text-sm md:text-base font-semibold">

          <Ambulance size={20} />

          <span>
            24/7 Emergency Services
          </span>

          <span className="hidden sm:block text-red-200">
            |
          </span>

          <a
            href="tel:+18009110000"
            className="hover:text-red-100 transition"
          >
            Call: +1 (800) 911-0000
          </a>

        </div>
      </div>


      {/* =====================================================
          HERO SECTION
      ===================================================== */}

      <section className="relative overflow-hidden bg-linear-to-br from-[#073B42] via-[#075B61] to-[#0D8580] text-white">

        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-24 -right-20 w-96 h-96 border border-white rounded-full" />
          <div className="absolute top-20 -right-10 w-72 h-72 border border-white rounded-full" />
          <div className="absolute -bottom-40 left-10 w-96 h-96 border border-white rounded-full" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-28">

          <div className="grid lg:grid-cols-2 gap-14 items-center">

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ duration: 0.7 }}
            >

              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-7">

                <HeartPulse
                  size={17}
                  className="text-teal-200"
                />

                <span className="text-sm font-medium text-teal-50">
                  We Are Here For You
                </span>

              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-7">

                Contact Us &
                <span className="block text-teal-200">
                  Patient Services
                </span>

              </h1>

              <p className="text-teal-50/90 text-base md:text-lg leading-8 max-w-xl mb-9">

                Your health and comfort are our priority. Connect with
                our care team for appointments, medical inquiries,
                insurance assistance, and patient support.

              </p>

              <div className="flex flex-wrap gap-4">

                <a
                  href="#appointment-form"
                  className="inline-flex items-center gap-2 bg-white text-teal-900 px-7 py-4 rounded-xl font-bold shadow-lg hover:bg-teal-50 hover:-translate-y-1 transition-all duration-300"
                >
                  Request Appointment

                  <ArrowRight size={19} />
                </a>

                <a
                  href="tel:+18005550100"
                  className="inline-flex items-center gap-2 border border-white/40 text-white px-7 py-4 rounded-xl font-semibold hover:bg-white/10 transition-all duration-300"
                >
                  <Phone size={18} />

                  Call Reception
                </a>

              </div>

              <div className="flex flex-wrap gap-6 mt-10">

                <div className="flex items-center gap-2 text-sm text-teal-100">
                  <ShieldCheck size={19} />
                  Patient-focused care
                </div>

                <div className="flex items-center gap-2 text-sm text-teal-100">
                  <Clock size={19} />
                  24/7 emergency support
                </div>

              </div>

            </motion.div>


            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.9, x: 30 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >

              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/20">

                <img
                  src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1200&q=85"
                  alt="Healthcare professional assisting a patient"
                  className="w-full h-82.5 md:h-107.5 object-cover"
                />

                <div className="absolute inset-0 bg-linear-to-t from-[#063C42]/90 via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-7">

                  <div className="flex items-center gap-3 mb-3">

                    <div className="bg-white/20 backdrop-blur-md p-3 rounded-xl">
                      <HeartPulse size={25} />
                    </div>

                    <div>
                      <h3 className="text-xl font-bold">
                        Your Health Matters
                      </h3>

                      <p className="text-teal-100 text-sm">
                        Compassionate care, every step of the way.
                      </p>
                    </div>

                  </div>

                </div>

              </div>


              <motion.div
                className="absolute -bottom-6 -left-5 md:-left-8 bg-white text-slate-800 rounded-2xl shadow-xl p-4 md:p-5 flex items-center gap-4"
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >

                <div className="bg-teal-100 text-teal-700 p-3 rounded-xl">
                  <Headset size={25} />
                </div>

                <div>
                  <p className="font-bold text-lg">
                    Patient Support
                  </p>

                  <p className="text-xs text-gray-500">
                    Always ready to assist
                  </p>
                </div>

              </motion.div>

            </motion.div>

          </div>

        </div>

      </section>


      {/* =====================================================
          CONTACT INFORMATION CARDS
      ===================================================== */}

      <section className="max-w-7xl mx-auto px-6 py-20">

        <motion.div
          className="text-center max-w-2xl mx-auto mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
        >

          <span className="text-teal-700 font-bold text-sm uppercase tracking-[3px]">
            Get In Touch
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4 mb-4">
            We're Always Ready to Help
          </h2>

          <p className="text-gray-500 leading-7">
            Reach out to our team through any of the following
            contact channels. We are happy to assist you.
          </p>

        </motion.div>


        <div className="grid md:grid-cols-3 gap-6">

          {contactCards.map((card, index) => {

            const Icon = card.icon;

            return (
              <motion.div
                key={card.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{
                  duration: 0.5,
                  delay: index * 0.15,
                }}
                className="bg-white rounded-2xl p-7 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
              >

                <div className={`${card.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-6`}>
                  <Icon size={26} />
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {card.title}
                </h3>

                <p className="text-gray-500 text-sm leading-6 mb-5">
                  {card.description}
                </p>

                <p className="text-teal-800 font-semibold text-sm wrap-break-word">
                  {card.detail}
                </p>

              </motion.div>
            );
          })}

        </div>

      </section>


      {/* =====================================================
          CONTACT DETAILS AND APPOINTMENT FORM
      ===================================================== */}

      <section className="bg-white py-20">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid lg:grid-cols-2 gap-14 items-start">


            {/* LEFT SIDE */}

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ duration: 0.6 }}
            >

              <span className="text-teal-700 font-bold text-sm uppercase tracking-[3px]">
                Hospital Information
              </span>

              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4 mb-6">
                Everything You Need to Know
              </h2>

              <p className="text-gray-500 leading-7 mb-10">
                Find important information about our hospital,
                visiting schedules, and billing assistance.
                Our team is committed to making your experience
                comfortable and convenient.
              </p>


              {/* GENERAL INFORMATION */}

              <div className="mb-10">

                <div className="flex items-center gap-3 mb-6">

                  <div className="bg-teal-100 p-3 rounded-xl text-teal-700">
                    <Building2 size={23} />
                  </div>

                  <h3 className="text-xl font-bold text-slate-900">
                    General Information
                  </h3>

                </div>

                <div className="space-y-5 pl-2">

                  <div className="flex gap-4 items-start">

                    <Phone className="text-teal-700 mt-1 shrink-0" size={20} />

                    <div>
                      <p className="font-semibold text-slate-800">
                        Main Reception
                      </p>

                      <a
                        href="tel:+18005550100"
                        className="text-gray-500 hover:text-teal-700 transition"
                      >
                        +1 (800) 555-0100
                      </a>
                    </div>

                  </div>


                  <div className="flex gap-4 items-start">

                    <Mail className="text-teal-700 mt-1 shrink-0" size={20} />

                    <div>
                      <p className="font-semibold text-slate-800">
                        Email Address
                      </p>

                      <p className="text-gray-500 break-all">
                        info@IdealPathSoftwareSolutionshospital.com
                      </p>
                    </div>

                  </div>


                  <div className="flex gap-4 items-start">

                    <MapPin className="text-teal-700 mt-1 shrink-0" size={20} />

                    <div>
                      <p className="font-semibold text-slate-800">
                        Hospital Address
                      </p>

                      <p className="text-gray-500 leading-6">
                        1200 Healthcare Blvd, New York, NY 10001
                      </p>
                    </div>

                  </div>

                </div>

              </div>


              {/* VISITING HOURS */}

              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-7 mb-8">

                <div className="flex items-center gap-3 mb-6">

                  <div className="bg-blue-100 text-blue-700 p-3 rounded-xl">
                    <Clock size={23} />
                  </div>

                  <h3 className="text-xl font-bold text-slate-900">
                    Visiting Hours
                  </h3>

                </div>

                <div className="space-y-4">

                  <div className="flex justify-between items-center gap-3 border-b border-gray-200 pb-3">

                    <span className="text-gray-600 font-medium">
                      Monday - Friday
                    </span>

                    <span className="font-semibold text-slate-800 text-sm">
                      8:00 AM – 8:00 PM
                    </span>

                  </div>

                  <div className="flex justify-between items-center gap-3 border-b border-gray-200 pb-3">

                    <span className="text-gray-600 font-medium">
                      Saturday
                    </span>

                    <span className="font-semibold text-slate-800 text-sm">
                      9:00 AM – 6:00 PM
                    </span>

                  </div>

                  <div className="flex justify-between items-center gap-3">

                    <span className="text-gray-600 font-medium">
                      Sunday
                    </span>

                    <span className="font-semibold text-red-600 text-sm">
                      Emergency Only
                    </span>

                  </div>

                </div>

              </div>


              {/* BILLING SUPPORT */}

              <div className="bg-teal-50 border border-teal-100 rounded-2xl p-7">

                <div className="flex items-center gap-3 mb-4">

                  <div className="bg-white text-teal-700 p-3 rounded-xl">
                    <MessageSquare size={22} />
                  </div>

                  <h3 className="text-xl font-bold text-slate-900">
                    Insurance & Billing Support
                  </h3>

                </div>

                <p className="text-gray-600 leading-7 mb-5">
                  For insurance verification, billing questions,
                  or payment assistance, please contact our
                  billing support team.
                </p>

                <div className="space-y-3">

                  <a
                    href="tel:+18005550200"
                    className="flex items-center gap-3 text-teal-800 font-semibold hover:text-teal-600 transition"
                  >
                    <Phone size={18} />
                    +1 (800) 555-0200
                  </a>

                  <div className="flex items-center gap-3 text-teal-800 font-semibold break-all">
                    <Mail size={18} className="shrink-0" />
                    billing@IdealPathSoftwareSolutionshospital.com
                  </div>

                </div>

              </div>

            </motion.div>


            {/* RIGHT SIDE APPOINTMENT FORM */}

            <motion.div
              id="appointment-form"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ duration: 0.7 }}
              className="bg-slate-50 border border-slate-200 rounded-3xl p-6 md:p-9 shadow-sm"
            >

              <div className="mb-8">

                <div className="bg-teal-100 text-teal-800 w-14 h-14 flex items-center justify-center rounded-2xl mb-5">
                  <CalendarDays size={27} />
                </div>

                <span className="text-teal-700 text-sm font-bold uppercase tracking-[2px]">
                  Appointment Request
                </span>

                <h2 className="text-3xl font-bold text-slate-900 mt-3 mb-3">
                  Let's Schedule Your Visit
                </h2>

                <p className="text-gray-500 leading-7">
                  Complete the form below and our team can
                  follow up with you regarding your request.
                </p>

              </div>


              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-start gap-3 bg-amber-50 border border-amber-200 text-amber-800 rounded-xl p-4 mb-6"
                >

                  <CheckCircle2 size={22} className="shrink-0 mt-0.5" />

                  <div>
                    <p className="font-bold">
                      Form submitted in this session
                    </p>

                    <p className="text-sm mt-1">
                      This form currently logs the request in the browser console.
                      It has not been sent to the hospital.
                    </p>
                  </div>

                </motion.div>
              )}


              <form
                onSubmit={handleSubmit}
                className="space-y-5"
              >

                {/* FULL NAME */}

                <div>

                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3.5 bg-white border border-slate-200 rounded-xl outline-none focus:border-teal-600 focus:ring-4 focus:ring-teal-100 transition-all"
                    required
                  />

                </div>


                {/* PHONE AND EMAIL */}

                <div className="grid sm:grid-cols-2 gap-5">

                  <div>

                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Phone Number
                    </label>

                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter phone number"
                      className="w-full px-4 py-3.5 bg-white border border-slate-200 rounded-xl outline-none focus:border-teal-600 focus:ring-4 focus:ring-teal-100 transition-all"
                      required
                    />

                  </div>


                  <div>

                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Email Address
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter email address"
                      className="w-full px-4 py-3.5 bg-white border border-slate-200 rounded-xl outline-none focus:border-teal-600 focus:ring-4 focus:ring-teal-100 transition-all"
                      required
                    />

                  </div>

                </div>


                {/* DEPARTMENT */}

                <div>

                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Select Department
                  </label>

                  <select
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 bg-white border border-slate-200 rounded-xl outline-none focus:border-teal-600 focus:ring-4 focus:ring-teal-100 transition-all text-gray-600"
                    required
                  >

                    <option value="">
                      Choose a department
                    </option>

                    {departments.map((department) => (
                      <option
                        key={department}
                        value={department}
                      >
                        {department}
                      </option>
                    ))}

                  </select>

                </div>


                {/* MESSAGE */}

                <div>

                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    How Can We Help You?
                  </label>

                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="5"
                    placeholder="Describe your medical concern or appointment requirements..."
                    className="w-full px-4 py-3.5 bg-white border border-slate-200 rounded-xl outline-none focus:border-teal-600 focus:ring-4 focus:ring-teal-100 transition-all resize-none"
                    required
                  />

                </div>


                {/* SUBMIT */}

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-3 bg-linear-to-r from-teal-800 to-teal-600 hover:from-teal-700 hover:to-teal-500 text-white py-4 rounded-xl font-bold shadow-lg shadow-teal-900/15 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >

                  Submit Appointment Request

                  <ArrowRight size={19} />

                </button>


                <p className="text-xs text-gray-400 text-center leading-5">
                  Please do not include sensitive medical information
                  in this general inquiry form.
                </p>

              </form>

            </motion.div>

          </div>

        </div>

      </section>


      {/* =====================================================
          HOSPITAL LOCATION
      ===================================================== */}

      <section className="py-20 bg-slate-100">

        <div className="max-w-7xl mx-auto px-6">

          <motion.div
            className="text-center mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
          >

            <span className="text-teal-700 font-bold text-sm uppercase tracking-[3px]">
              Find Us
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4 mb-4">
              Visit Our Hospital
            </h2>

            <p className="text-gray-500 max-w-2xl mx-auto leading-7">
              We look forward to welcoming you. Find our location
              and plan your visit with ease.
            </p>

          </motion.div>


          <motion.div
            className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-200"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-6 md:px-8">

              <div className="flex items-center gap-4">

                <div className="bg-teal-100 text-teal-700 p-3 rounded-xl">
                  <MapPin size={25} />
                </div>

                <div>

                  <h3 className="font-bold text-lg text-slate-900">
                    Hospital Location
                  </h3>

                  <p className="text-sm text-gray-500">
                    1200 Healthcare Blvd, New York, NY 10001
                  </p>

                </div>

              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=1200+Healthcare+Blvd+New+York+NY+10001"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-teal-700 hover:bg-teal-800 text-white px-5 py-3 rounded-xl font-semibold transition-all"
              >

                Get Directions

                <ArrowRight size={18} />

              </a>

            </div>


            <div className="h-87.5 md:h-112.5">

              <iframe
                title="Hospital Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3021.943860165385!2d-73.9905936845928!3d40.74881797932744!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259af18b0b6bb%3A0x7f33d0b5b29d4d5b!2sNew%20York!5e0!3m2!1sen!2sus!4v1616587890123!5m2!1sen!2sus"
                width="100%"
                height="100%"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="border-0"
              />

            </div>

          </motion.div>

        </div>

      </section>


      {/* =====================================================
          FINAL SUPPORT BANNER
      ===================================================== */}

      <section className="bg-linear-to-r from-[#073B42] to-teal-700 py-16 px-6">

        <motion.div
          className="max-w-5xl mx-auto text-center text-white"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >

          <div className="flex justify-center mb-5">
            <div className="bg-white/10 border border-white/20 p-4 rounded-2xl">
              <Headset size={32} />
            </div>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold mb-5">
            We're Here When You Need Us
          </h2>

          <p className="text-teal-100 max-w-2xl mx-auto leading-7 mb-8">
            Whether you need assistance with appointments,
            hospital services, or general inquiries, our team
            is ready to help.
          </p>

          <a
            href="tel:+18005550100"
            className="inline-flex items-center gap-3 bg-white text-teal-900 px-8 py-4 rounded-xl font-bold hover:bg-teal-50 hover:-translate-y-1 transition-all duration-300 shadow-xl"
          >

            <Phone size={19} />

            Contact Our Team

          </a>

        </motion.div>

      </section>

    </div>
  );
};

export default ContactUsPage;
