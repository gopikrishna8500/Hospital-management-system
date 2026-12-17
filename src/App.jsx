
import React from "react";

import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  Link,
} from "react-router-dom";

// =========================================================
// GLOBAL COMPONENTS
// =========================================================

import Header from "./components/Header";
import Footer from "./components/Footer";

import ScrollToTop from "./ScrollToTop";
import ScrollToTopButton from "./components/ScrollToTopButton";

import EmergencyBanner from "./components/EmergencyBanner";
import FloatingEmergency from "./components/FloatingEmergency";

// =========================================================
// HOMEPAGE COMPONENTS
// =========================================================

import HeroSection from "./components/HeroSection";
import FeatureSection from "./components/FeatureSection";
import CallToActionSection from "./components/CallToActionSection";
import DepartmentsServicesSection from "./components/DepartmentsServicesSection";
import StatsSection from "./components/StatsSection";
import TestimonialsSection from "./components/TestimonialsSection";
import WhyChooseUsSection from "./components/WhyChooseUsSection";
import HowItWorksSection from "./components/HowItWorksSection";
import FAQSection from "./components/FAQSection";

// =========================================================
// LAYOUT
// =========================================================

import DashboardLayout from "./layout/DashboardLayout";

// =========================================================
// AUTHENTICATION
// =========================================================

import LoginPage from "./pages/LoginPage";

// =========================================================
// PUBLIC PAGES
// =========================================================

import AboutUsPage from "./pages/AboutUsPage";
import Doctors from "./pages/Doctors";
import DoctorProfile from "./components/DoctorProfile";
import Departments from "./pages/Departments";
import DepartmentDetails from "./pages/DepartmentDetails";

import Appointment from "./pages/Appointment";
import AppointmentForm from "./pages/AppointmentForm";
import AppointmentConfirmation from "./pages/AppointmentConfirmation";
import Appointments from "./pages/Appointments";

import ServicesPage from "./pages/ServicesPage";
import ContactUsPage from "./pages/ContactUsPage";

// =========================================================
// SERVICE PAGES
// =========================================================

import AmbulancePage from "./pages/services/AmbulancePage";
import PharmacyPage from "./pages/services/PharmacyPage";
import EmrPage from "./pages/services/EmrPage";
import LabTestsPage from "./pages/services/LabTestsPage";
import InsurancePage from "./pages/services/InsurancePage";
import SupportPage from "./pages/services/SupportPage";

// =========================================================
// DASHBOARD PAGES
// =========================================================

import AdminDashboard from "./pages/AdminDashboard";
import DoctorDashboard from "./pages/DoctorDashboard";
import StaffDashboard from "./pages/StaffDashboard";

import PatientRegistration from "./pages/PatientRegistration";
import PatientRecords from "./pages/PatientRecords";

import Admission from "./pages/Admission";
import AdmissionList from "./pages/AdmissionList";

import Discharge from "./pages/Discharge";
import DischargeForm from "./components/DischargeForm";
import DischargeList from "./pages/DischargeList";

import MedicalReports from "./pages/MedicalReports";

import BedManagement from "./pages/BedManagement";

import Billing from "./pages/Billing";
import BillingList from "./pages/BillingList";

import AdminDoctors from "./pages/AdminDoctors";
import AdminDepartments from "./pages/AdminDepartments";


// =========================================================
// PRIVACY POLICY PAGE
// =========================================================

const PrivacyPolicyPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-6 py-16">

      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-sm border border-slate-100 p-8 md:p-12">

        <div className="mb-8">

          <span className="inline-flex items-center px-4 py-2 rounded-full bg-teal-50 text-teal-700 text-sm font-semibold mb-5">
            MediTrack
          </span>

          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Privacy Policy
          </h1>

          <p className="text-slate-500 leading-relaxed">
            Your privacy is important to us. This page will explain
            how MediTrack collects, uses, stores, and protects
            information when you use our platform.
          </p>

        </div>

        <div className="border-t border-slate-100 pt-6">

          <p className="text-slate-600 leading-8">
            The complete privacy policy will be published here.
            Please contact the MediTrack team if you have questions
            about privacy or the handling of your information.
          </p>

        </div>

      </div>

    </div>
  );
};


// =========================================================
// UNAUTHORIZED PAGE
// =========================================================

const UnauthorizedPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-6 py-16">

      <div className="max-w-lg w-full bg-white rounded-3xl shadow-lg border border-slate-100 p-10 text-center">

        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-red-50 flex items-center justify-center">

          <span className="text-4xl font-bold text-red-500">
            !
          </span>

        </div>

        <h1 className="text-3xl font-bold text-slate-900 mb-4">
          Access Denied
        </h1>

        <p className="text-slate-500 leading-relaxed mb-8">
          You do not have permission to access this page.
          Please log in with an authorized account.
        </p>

        <Link
          to="/login"
          className="inline-flex items-center justify-center px-7 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold transition-all duration-300"
        >
          Go to Login
        </Link>

      </div>

    </div>
  );
};


// =========================================================
// PAGE NOT FOUND
// =========================================================

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-6 py-16">

      <div className="max-w-lg w-full bg-white rounded-3xl shadow-lg border border-slate-100 p-10 text-center">

        <h1 className="text-7xl font-extrabold text-teal-600 mb-5">
          404
        </h1>

        <h2 className="text-2xl font-bold text-slate-900 mb-4">
          Page Not Found
        </h2>

        <p className="text-slate-500 leading-relaxed mb-8">
          Sorry, the page you are looking for does not exist
          or may have been moved.
        </p>

        <Link
          to="/"
          className="inline-flex items-center justify-center px-7 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold transition-all duration-300"
        >
          Back to Home
        </Link>

      </div>

    </div>
  );
};


// =========================================================
// DASHBOARD ROUTE CONFIGURATION
// =========================================================

const dashboardRoutes = [
  "/admin-dashboard",
  "/doctor-dashboard",
  "/staff-dashboard",

  // Patient Management
  "/patient-registration",
  "/patient-records",

  // Admission Management
  "/admission",
  "/admission-list",

  // Discharge Management
  "/discharge-form",
  "/discharge-list",

  // Medical Reports
  "/reports",

  // Appointment Management
  "/appointments",

  // Bed Management
  "/beds",

  // Billing Management
  "/billing",
  "/billing-list",

  // Doctor and Department Management
  "/admin-doctors",
  "/admin-departments",
];


// =========================================================
// MAIN APP CONTENT
// =========================================================

function AppContent() {

  const location = useLocation();

  // Identify whether the current page belongs to dashboard.
  const isDashboard =
    dashboardRoutes.includes(location.pathname) ||
    location.pathname.startsWith("/discharge/");


  return (
    <>

      {/* =====================================================
          PUBLIC HEADER

          Hidden inside dashboard pages.
      ===================================================== */}

      {!isDashboard && <Header />}


      {/* =====================================================
          APPLICATION ROUTES
      ===================================================== */}

      <Routes>


        {/* =====================================================
            HOMEPAGE
        ===================================================== */}

        <Route
          path="/"
          element={
            <>

              <EmergencyBanner />

              <HeroSection />

              <WhyChooseUsSection />

              <FeatureSection />

              <DepartmentsServicesSection />

              <HowItWorksSection />

              <StatsSection />

              <TestimonialsSection />

              <CallToActionSection />

              <FAQSection />

            </>
          }
        />


        {/* =====================================================
            AUTHENTICATION
        ===================================================== */}

        <Route
          path="/login"
          element={<LoginPage />}
        />


        {/* =====================================================
            PUBLIC APPOINTMENT ROUTES
        ===================================================== */}

        <Route
          path="/appointment"
          element={<Appointment />}
        />

        <Route
          path="/appointments/form"
          element={<AppointmentForm />}
        />

        <Route
          path="/appointment-confirmation"
          element={<AppointmentConfirmation />}
        />

        <Route
          path="/appointments/book/:id"
          element={<Appointment />}
        />


        {/* =====================================================
            PUBLIC WEBSITE PAGES
        ===================================================== */}

        <Route
          path="/about"
          element={<AboutUsPage />}
        />

        <Route
          path="/doctors"
          element={<Doctors />}
        />

        <Route
          path="/doctors/:id"
          element={<DoctorProfile />}
        />

        <Route
          path="/departments"
          element={<Departments />}
        />

        <Route
          path="/departments/:departmentName"
          element={<DepartmentDetails />}
        />

        <Route
          path="/services"
          element={<ServicesPage />}
        />

        <Route
          path="/contact-us"
          element={<ContactUsPage />}
        />

        <Route
          path="/privacy-policy"
          element={<PrivacyPolicyPage />}
        />


        {/* =====================================================
            PUBLIC SERVICE PAGES
        ===================================================== */}

        <Route
          path="/services/ambulance"
          element={<AmbulancePage />}
        />

        <Route
          path="/services/pharmacy"
          element={<PharmacyPage />}
        />

        <Route
          path="/services/emr"
          element={<EmrPage />}
        />

        <Route
          path="/services/lab-tests"
          element={<LabTestsPage />}
        />

        <Route
          path="/services/insurance"
          element={<InsurancePage />}
        />

        <Route
          path="/services/support"
          element={<SupportPage />}
        />


        {/* =====================================================
            PUBLIC APPOINTMENT VIEW

            Kept separate from dashboard appointments.
        ===================================================== */}

        <Route
          path="/appointments-view"
          element={<Appointments />}
        />


        {/* =====================================================
            DASHBOARD LAYOUT

            All dashboard pages are nested inside this layout.

            DashboardLayout should contain:
            - Sidebar
            - Dashboard navigation
            - Outlet

            This keeps the sidebar visible when navigating
            between dashboard pages.
        ===================================================== */}

        <Route element={<DashboardLayout />}>


          {/* -------------------------------------------------
              ADMIN DASHBOARD
          ------------------------------------------------- */}

          <Route
            path="/admin-dashboard"
            element={<AdminDashboard />}
          />


          {/* -------------------------------------------------
              DOCTOR DASHBOARD
          ------------------------------------------------- */}

          <Route
            path="/doctor-dashboard"
            element={<DoctorDashboard />}
          />


          {/* -------------------------------------------------
              STAFF DASHBOARD
          ------------------------------------------------- */}

          <Route
            path="/staff-dashboard"
            element={<StaffDashboard />}
          />


          {/* -------------------------------------------------
              PATIENT MANAGEMENT
          ------------------------------------------------- */}

          <Route
            path="/patient-registration"
            element={<PatientRegistration />}
          />

          <Route
            path="/patient-records"
            element={<PatientRecords />}
          />


          {/* -------------------------------------------------
              ADMISSION MANAGEMENT
          ------------------------------------------------- */}

          <Route
            path="/admission"
            element={<Admission />}
          />

          <Route
            path="/admission-list"
            element={<AdmissionList />}
          />


          {/* -------------------------------------------------
              DISCHARGE MANAGEMENT
          ------------------------------------------------- */}

          <Route
            path="/discharge/:id"
            element={<Discharge />}
          />

          <Route
            path="/discharge-form"
            element={<DischargeForm />}
          />

          <Route
            path="/discharge-list"
            element={<DischargeList />}
          />


          {/* -------------------------------------------------
              MEDICAL REPORTS
          ------------------------------------------------- */}

          <Route
            path="/reports"
            element={<MedicalReports />}
          />


          {/* -------------------------------------------------
              APPOINTMENT MANAGEMENT
          ------------------------------------------------- */}

          <Route
            path="/appointments"
            element={<Appointments />}
          />


          {/* -------------------------------------------------
              BED MANAGEMENT
          ------------------------------------------------- */}

          <Route
            path="/beds"
            element={<BedManagement />}
          />


          {/* -------------------------------------------------
              BILLING MANAGEMENT
          ------------------------------------------------- */}

          <Route
            path="/billing"
            element={<Billing />}
          />

          <Route
            path="/billing-list"
            element={<BillingList />}
          />


          {/* -------------------------------------------------
              DOCTOR MANAGEMENT
          ------------------------------------------------- */}

          <Route
            path="/admin-doctors"
            element={<AdminDoctors />}
          />


          {/* -------------------------------------------------
              DEPARTMENT MANAGEMENT
          ------------------------------------------------- */}

          <Route
            path="/admin-departments"
            element={<AdminDepartments />}
          />

        </Route>


        {/* =====================================================
            UNAUTHORIZED PAGE
        ===================================================== */}

        <Route
          path="/unauthorized"
          element={<UnauthorizedPage />}
        />


        {/* =====================================================
            PAGE NOT FOUND

            Keep this route at the end.
        ===================================================== */}

        <Route
          path="*"
          element={<NotFoundPage />}
        />

      </Routes>


      {/* =====================================================
          PUBLIC FOOTER AND FLOATING COMPONENTS

          These components are hidden on dashboard pages.
      ===================================================== */}

      {!isDashboard && (
        <>

          <FloatingEmergency />

          <ScrollToTopButton />

          <Footer />

        </>
      )}

    </>
  );
}


// =========================================================
// MAIN APP
// =========================================================

function App() {

  return (

    <Router>

      {/* Scroll page to top whenever route changes */}
      <ScrollToTop />

      <AppContent />

    </Router>

  );
}

export default App;
