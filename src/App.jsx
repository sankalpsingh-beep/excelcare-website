import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { supabase } from "./lib/supabaseClient";
import AnnouncementsPage from "./pages/AnnouncementsPage";
import MainLayout from "./layouts/MainLayout";
import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home";
import About from "./pages/About";
import Doctors from "./pages/Doctors";
import Contact from "./pages/Contact";
import Careers from "./pages/Careers";
import CareerApplication from "./pages/CareerApplication";
import Library from "./pages/Library";
import OrthopaedicsPage from "./pages/Specialities/OrthopaedicsPage";
import Specialities from "./pages/Specialities";
import PulmonologyPage from "./pages/Specialities/PulmonologyPage";
import CardiologyPage from "./pages/Specialities/Cardiologypage";
import ESMIPage from "./pages/Specialities/ESMI";

import BookAppointment from "./pages/BookAppointment";
import LeadDashboard from "./pages/LeadDashboard";
import AdminLogin from "./pages/AdminLogin";

import InsuranceCashless from "./pages/InsuranceCashless";
import AdmissionDischarge from "./pages/AdmissionDischarge";
import VisitorInformation from "./pages/VisitorInformation";
import EECPPage from "./pages/Specialities/Eecppage";

import GeneralSurgeryPage from "./pages/Specialities/GeneralSurgeryPage";

import DrKarthickHunseProfile from "./pages/DoctorsProfile/DrKarthickHunseProfile";
import DrSuryaJProfile from "./pages/DoctorsProfile/DrSuryaJProfile";
import DrAbhijitJoshiProfile from "./pages/DoctorsProfile/DrAbhijitJoshiProfile";
import DrTusharaJaiprakashProfile from "./pages/DoctorsProfile/DrTusharaJaiprakashProfile";
import DrSharatDHegdeProfile from "./pages/DoctorsProfile/DrSharatDHegdeProfile";
import DrSridharGProfile from "./pages/DoctorsProfile/DrSridharGProfile";
import DrShivakumarSProfile from "./pages/DoctorsProfile/DrShivakumarSProfile";
import DrPLakshmiProfile from "./pages/DoctorsProfile/DrPLakshmiProfile";
import DrSriduttShekarProfile from "./pages/DoctorsProfile/DrSriduttShekarProfile";
import DrNagamaniYSProfile from "./pages/DoctorsProfile/DrNagamaniYSProfile";
import DrPrashanthJainKProfile from "./pages/DoctorsProfile/DrPrashanthJainKProfile";
import DrAshwiniGTProfile from "./pages/DoctorsProfile/DrAshwiniGTProfile";
import DrSujayBRProfile from "./pages/DoctorsProfile/DrSujayBRProfile";
import DrGurunathreddyBProfile from "./pages/DoctorsProfile/DrGurunathreddyBProfile";
import DrLakshmiShantharamProfile from "./pages/DoctorsProfile/DrLakshmiShantharamProfile";
import ArunGunavardhananProfile from "./pages/DoctorsProfile/ArunGunavardhananProfile";
import DrRameshRanganathanProfile from "./pages/DoctorsProfile/DrRameshRanganathanProfile";
import DrBarathSureshProfile from "./pages/DoctorsProfile/DrBarathSureshProfile";
import DrSumaPrasannaKumarProfile from "./pages/DoctorsProfile/DrSumaPrasannaKumarProfile";
import DrRoopaSureshProfile from "./pages/DoctorsProfile/DrRoopaSureshProfile";
import DrSangeethaGBProfile from "./pages/DoctorsProfile/DrSangeethaGBProfile";
import DrSureshKrishnamurthyProfile from "./pages/DoctorsProfile/DrSureshKrishnamurthyProfile";

import GeneralMedicine from "./pages/Specialities/GeneralMedicine";
import NephrologyPage from "./pages/Specialities/NephrologyPage";

import HealthPackages from "./pages/HealthPackages";

import ServicesIndexPage from "./pages/services/ServicesIndexPage";
import EmergencyAndTraumaPage from "./pages/services/EmergencyAndTraumaPage";
import ICUCriticalCarePage from "./pages/services/ICUCriticalCarePage";
import OperationTheatresPage from "./pages/services/OperationTheatresPage";
import HomecareServicesPage from "./pages/services/HomecareServicesPage";
import LaboratoryServicesPage from "./pages/services/LaboratoryServicesPage";
import PharmacyPage from "./pages/services/PharmacyPage";
import RadiologyAndImagingPage from "./pages/services/RadiologyAndImagingPage";
import DialysisUnitPage from "./pages/services/DialysisUnitPage";
import WhatsAppChat from "./pages/WhatsAppChat";

function ProtectedRoute({ children }) {
  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState(null);

  useEffect(() => {
    let mounted = true;

    supabase.auth.getSession().then(({ data, error }) => {
      if (!mounted) return;

      if (error) {
        console.error("Session check error:", error);
      }

      setSession(data?.session ?? null);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          fontFamily: "DM Sans, system-ui, sans-serif",
          color: "#03383d",
          background: "#f7fbfb",
        }}
      >
        Checking access...
      </div>
    );
  }

  if (!session) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        <Route path="/whatsapp" element={<WhatsAppChat />} />
        <Route path="/whatsapp-demo" element={<WhatsAppChat />} />
        <Route path="/admin/login" element={<AdminLogin />} />

        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />

          <Route path="/specialities" element={<Specialities />} />
          <Route path="/specialities/pulmonology" element={<PulmonologyPage />} />
          <Route path="/specialities/cardiology" element={<CardiologyPage />} />
          <Route path="/specialities/esmi" element={<ESMIPage />} />
          <Route path="/specialities/esmi-sports-medicine" element={<ESMIPage />} />
          <Route path="/specialities/natural-bypass-eecp" element={<EECPPage />} />
          <Route path="/specialities/orthopaedics" element={<OrthopaedicsPage />} />
          <Route path="/specialities/ortho" element={<OrthopaedicsPage />} />
          <Route path="/specialities/nephrology" element={<NephrologyPage />} />
          <Route path="/specialities/general-surgery" element={<GeneralSurgeryPage />} />
          <Route path="/specialities/general-medicine" element={<GeneralMedicine />} />

          <Route path="/doctors" element={<Doctors />} />
          <Route path="/doctors/dr-karthick-hunse" element={<DrKarthickHunseProfile />} />
          <Route path="/doctors/dr-surya-j" element={<DrSuryaJProfile />} />
          <Route path="/doctors/dr-abhijit-joshi" element={<DrAbhijitJoshiProfile />} />
          <Route path="/doctors/dr-tushara-jaiprakash" element={<DrTusharaJaiprakashProfile />} />
          <Route path="/doctors/dr-sharat-d-hegde" element={<DrSharatDHegdeProfile />} />
          <Route path="/doctors/dr-sridhar-g" element={<DrSridharGProfile />} />
          <Route path="/doctors/dr-shivakumar-s" element={<DrShivakumarSProfile />} />
          <Route path="/doctors/p-lakshmi" element={<DrPLakshmiProfile />} />
          <Route path="/doctors/dr-sridutt-shekar" element={<DrSriduttShekarProfile />} />
          <Route path="/doctors/dr-nagamani-ys" element={<DrNagamaniYSProfile />} />
          <Route path="/doctors/dr-prashanth-jain-k" element={<DrPrashanthJainKProfile />} />
          <Route path="/doctors/dr-ashwini-gt" element={<DrAshwiniGTProfile />} />
          <Route path="/doctors/dr-sujay-b-r" element={<DrSujayBRProfile />} />
          <Route path="/doctors/dr-gurunathreddy-b" element={<DrGurunathreddyBProfile />} />
          <Route path="/doctors/dr-lakshmi-shantharam" element={<DrLakshmiShantharamProfile />} />
          <Route path="/doctors/arun-gunavardhanan" element={<ArunGunavardhananProfile />} />
          <Route path="/doctors/dr-ramesh-ranganathan" element={<DrRameshRanganathanProfile />} />
          <Route path="/doctors/dr-barath-suresh" element={<DrBarathSureshProfile />} />
          <Route path="/doctors/dr-suma-prasanna-kumar" element={<DrSumaPrasannaKumarProfile />} />
          <Route path="/doctors/dr-roopa-suresh" element={<DrRoopaSureshProfile />} />
          <Route path="/doctors/dr-sangeetha-g-b" element={<DrSangeethaGBProfile />} />
          <Route path="/doctors/dr-suresh-krishnamurthy" element={<DrSureshKrishnamurthyProfile />} />

          <Route path="/contact" element={<Contact />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/careers/apply" element={<CareerApplication />} />
          <Route path="/library" element={<Library />} />

          <Route path="/book-appointment" element={<BookAppointment />} />

          <Route path="/resources/insurance-and-tpa" element={<InsuranceCashless />} />
          <Route path="/insurance-tpa" element={<InsuranceCashless />} />
          <Route path="/admission-discharge" element={<AdmissionDischarge />} />
          <Route path="/visitor-information" element={<VisitorInformation />} />
          <Route path="/announcements" element={<AnnouncementsPage />} />
          <Route path="/resources/visitor-information" element={<VisitorInformation />} />

          <Route path="/services" element={<ServicesIndexPage />} />
          <Route path="/services/emergency-and-trauma" element={<EmergencyAndTraumaPage />} />
          <Route path="/services/icu-and-critical-care" element={<ICUCriticalCarePage />} />
          <Route path="/services/operation-theatres" element={<OperationTheatresPage />} />
          <Route path="/services/homecare-services" element={<HomecareServicesPage />} />
          <Route path="/services/laboratory-services" element={<LaboratoryServicesPage />} />
          <Route path="/services/pharmacy" element={<PharmacyPage />} />
          <Route path="/services/radiology-and-imaging" element={<RadiologyAndImagingPage />} />
          <Route path="/services/dialysis-unit" element={<DialysisUnitPage />} />
<Route path="/specialities/eecp" element={<EECPPage />} />
          <Route path="/health-packages" element={<HealthPackages />} />

          <Route
            path="/admin/leads"
            element={
              <ProtectedRoute>
                <LeadDashboard />
              </ProtectedRoute>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
