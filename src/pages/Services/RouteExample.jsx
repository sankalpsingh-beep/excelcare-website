import { Route } from "react-router-dom";

import ServicesIndexPage from "./pages/services/ServicesIndexPage";
import EmergencyAndTraumaPage from "./pages/services/EmergencyAndTraumaPage";
import ICUCriticalCarePage from "./pages/services/ICUCriticalCarePage";
import OperationTheatresPage from "./pages/services/OperationTheatresPage";
import HomecareServicesPage from "./pages/services/HomecareServicesPage";
import LaboratoryServicesPage from "./pages/services/LaboratoryServicesPage";
import PharmacyPage from "./pages/services/PharmacyPage";
import RadiologyAndImagingPage from "./pages/services/RadiologyAndImagingPage";
import DialysisUnitPage from "./pages/services/DialysisUnitPage";

// Add these inside your <Routes>...</Routes>
export const serviceRoutes = (
  <>
    <Route path="/services" element={<ServicesIndexPage />} />
    <Route path="/services/emergency-and-trauma" element={<EmergencyAndTraumaPage />} />
    <Route path="/services/icu-and-critical-care" element={<ICUCriticalCarePage />} />
    <Route path="/services/operation-theatres" element={<OperationTheatresPage />} />
    <Route path="/services/homecare-services" element={<HomecareServicesPage />} />
    <Route path="/services/laboratory-services" element={<LaboratoryServicesPage />} />
    <Route path="/services/pharmacy" element={<PharmacyPage />} />
    <Route path="/services/radiology-and-imaging" element={<RadiologyAndImagingPage />} />
    <Route path="/services/dialysis-unit" element={<DialysisUnitPage />} />
  </>
);
