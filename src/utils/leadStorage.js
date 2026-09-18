const LEADS_KEY = "excelcare_appointment_leads";

export const LEAD_STATUSES = [
  "New Lead",
  "Contacted",
  "Appointment Confirmed",
  "Completed",
  "Rescheduled",
  "Not Responding",
  "Cancelled",
];

export const SPECIALITIES = [
  "Cardiology",
  "Pulmonology",
  "Nephrology",
  "Orthopaedics",
  "ESMI - Sports Medicine",
  "General Medicine",
  "General Surgery",
  "ENT",
  "Oncology",
  "Gastroenterology",
  "Neurology",
  "Neurosurgery",
  "Urology",
  "Geriatrics",
  "Dermatology",
  "Obstetrics & Gynecology",
  "Radiology",
  "Dialysis Unit",
  "Emergency Care",
];

export const DOCTORS_BY_SPECIALITY = {
  Cardiology: ["Dr. Suresh Krishnamurthy"],
  Pulmonology: ["To be assigned by front office"],
  Nephrology: ["Dr. Arun Gunavardhanan"],
Orthopaedics: [
  "Dr. Karthick Hunse",
  "Dr. Prashanth Jain K",
  "Dr. Barath Suresh",
],  "General Surgery": ["Dr. Shivakumar S", "Dr. Ashwini GT", "Dr. Sujay B R"],
  ENT: ["Dr. P Lakshmi", "Dr. Sridutt Shekar", "Dr. Nagamani YS", "Dr. Lakshmi Shantharam"],
  Radiology: ["Dr. Surya J"],
};

export function getTomorrowDate() {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date.toISOString().slice(0, 10);
}

export function getUTMParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    utmSource: params.get("utm_source") || "Website Direct",
    utmMedium: params.get("utm_medium") || "Website",
    utmCampaign: params.get("utm_campaign") || "Direct Visit",
    utmTerm: params.get("utm_term") || "",
    utmContent: params.get("utm_content") || "",
  };
}

export function makeLeadId() {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return `EC-${datePart}-${randomPart}`;
}

export function getLeads() {
  try {
    const raw = localStorage.getItem(LEADS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    console.error("Unable to read Excelcare leads", error);
    return [];
  }
}

export function saveLeads(leads) {
  localStorage.setItem(LEADS_KEY, JSON.stringify(leads));
}

export function addLead(payload) {
  const utm = getUTMParams();
  const lead = {
    id: makeLeadId(),
    status: "New Lead",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    sourcePage: window.location.pathname,
    notes: "",
    ...utm,
    ...payload,
  };

  const leads = getLeads();
  saveLeads([lead, ...leads]);
  return lead;
}

export function updateLead(id, patch) {
  const leads = getLeads();
  const updated = leads.map((lead) =>
    lead.id === id ? { ...lead, ...patch, updatedAt: new Date().toISOString() } : lead
  );
  saveLeads(updated);
  return updated.find((lead) => lead.id === id);
}

export function deleteLead(id) {
  const leads = getLeads().filter((lead) => lead.id !== id);
  saveLeads(leads);
  return leads;
}

export function exportLeadsToCSV(leads) {
  const headers = [
    "Lead ID",
    "Created At",
    "Patient Name",
    "Phone",
    "Email",
    "Speciality",
    "Doctor",
    "Preferred Date",
    "Preferred Time",
    "Message",
    "Status",
    "Notes",
    "Source Page",
    "UTM Source",
    "UTM Medium",
    "UTM Campaign",
  ];

  const rows = leads.map((lead) => [
    lead.id,
    lead.createdAt,
    lead.patientName,
    lead.phone,
    lead.email,
    lead.speciality,
    lead.doctor,
    lead.preferredDate,
    lead.preferredTime,
    lead.message,
    lead.status,
    lead.notes,
    lead.sourcePage,
    lead.utmSource,
    lead.utmMedium,
    lead.utmCampaign,
  ]);

  const csv = [headers, ...rows]
    .map((row) => row.map((cell) => `"${String(cell || "").replace(/"/g, '""')}"`).join(","))
    .join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `excelcare-leads-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
