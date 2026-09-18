// Add these imports in App.jsx
import BookAppointment from "./pages/BookAppointment";
import LeadDashboard from "./pages/LeadDashboard";

// Add these routes inside your <Routes>
<Route path="/book-appointment" element={<BookAppointment />} />
<Route path="/admin/leads" element={<LeadDashboard />} />
