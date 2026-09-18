import { supabase } from "../lib/supabaseClient";
const APPOINTMENT_MAIL_WEBHOOK =
  "https://script.google.com/macros/s/AKfycbzReAbAhXSp8RzQpLwJTViGAkOxiJbXnxTaYmReSE6ebaEvsqy3YR445y4esO4YlEKw_w/exec";

async function sendAppointmentMailNotification(leadData) {
  if (!APPOINTMENT_MAIL_WEBHOOK) {
    console.warn("Appointment mail webhook is not configured.");
    return;
  }

  try {
    console.log("Sending appointment mail notification:", leadData);

    await fetch(APPOINTMENT_MAIL_WEBHOOK, {
      method: "POST",
      mode: "no-cors",
      body: JSON.stringify(leadData),
    });

    console.log("Appointment mail notification request sent.");
  } catch (error) {
    console.warn("Appointment email notification failed:", error);
  }
}
export const LEAD_STATUSES = [
  "New Lead",
  "Contacted",
  "Appointment Confirmed",
  "Visited",
  "Cancelled",
  "Not Responding",
];

export const SPECIALITIES = [
  "Cardiology",
  "Orthopedics",
  "Radiology",
  "General & Laparoscopic Surgery",
  "ENT (Otorhinolaryngology)",
  "Oral and Maxillofacial Surgery",
  "Vascular Surgery",
  "Nephrology",
  "Neurosurgery",
  "Pulmonology",
  "General Medicine",
  "Geriatrics",
  "Oncology",
  "Gastroenterology",
  "Urology",
  "Dermatology",
  "Psychiatry / Psychology",
  "Other / Not sure",
];

export function getTomorrowDate() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().slice(0, 10);
}

function mapLeadFromSupabase(row) {
  return {
    id: row.id,

    patientName: row.patient_name,
    phone: row.phone,
    email: row.email || "",

    speciality: row.speciality,
    doctor: row.doctor || "",

    preferredDate: row.preferred_date,
    preferredTime: row.preferred_time || "",
    message: row.message || "",

    status: row.status || "New Lead",
    notes: row.notes || "",

    // New source fields
    leadSource: row.lead_source || "",
    referralName: row.referral_name || "",
    otherSource: row.other_source || "",

    // Tracking fields
    sourcePage: row.source_page || "",
    pageUrl: row.page_url || "",
    referrer: row.referrer || "",
    utmSource: row.utm_source || "",
    utmMedium: row.utm_medium || "",
    utmCampaign: row.utm_campaign || "",
    utmTerm: row.utm_term || "",
    utmContent: row.utm_content || "",

    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapLeadToSupabase(lead) {
  return {
    patient_name: lead.patientName,
    phone: lead.phone,
    email: lead.email || null,

    speciality: lead.speciality,
    doctor: lead.doctor || null,

    preferred_date: lead.preferredDate,
    preferred_time: lead.preferredTime || null,
    message: lead.message || null,

    status: lead.status || "New Lead",
    notes: lead.notes || null,

    // New source fields
    lead_source: lead.leadSource || null,
    referral_name: lead.referralName || null,
    other_source: lead.otherSource || null,

    // Tracking fields
    source_page: lead.sourcePage || null,
    page_url: lead.pageUrl || null,
    referrer: lead.referrer || null,
    utm_source: lead.utmSource || null,
    utm_medium: lead.utmMedium || null,
    utm_campaign: lead.utmCampaign || null,
    utm_term: lead.utmTerm || null,
    utm_content: lead.utmContent || null,
  };
}

export async function addLead(lead) {
  const fullLead = {
    ...lead,
    status: "New Lead",
  };

  const payload = mapLeadToSupabase(fullLead);

  console.log("Submitting appointment lead payload:", payload);

  const { data, error } = await supabase
    .from("appointment_leads")
    .insert([payload])
    .select("*")
    .single();

  if (error) {
    console.error("Supabase insert error details:", {
      message: error.message,
      details: error.details,
      hint: error.hint,
      code: error.code,
      payload,
    });

    throw new Error(
      error.message || "Unable to submit appointment request. Please try again."
    );
  }

  await sendAppointmentMailNotification(fullLead);

  return mapLeadFromSupabase(data);
}

export async function getLeads() {
  const { data, error } = await supabase
    .from("appointment_leads")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Supabase fetch error:", error);
    throw new Error("Unable to fetch appointment leads.");
  }

  return data.map(mapLeadFromSupabase);
}

export async function updateLead(id, updates) {
  const payload = {};

  if (updates.status !== undefined) payload.status = updates.status;
  if (updates.notes !== undefined) payload.notes = updates.notes;

  const { data, error } = await supabase
    .from("appointment_leads")
    .update(payload)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error("Supabase update error:", error);
    throw new Error("Unable to update lead.");
  }

  return mapLeadFromSupabase(data);
}

export async function deleteLead(id) {
  const { error } = await supabase
    .from("appointment_leads")
    .delete()
    .eq("id", id);

  if (error) {
    console.error("Supabase delete error:", error);
    throw new Error("Unable to delete lead.");
  }

  return true;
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

    // New source columns
    "Source",
    "Referral Name",
    "Other Source",

    "Source Page",
    "Page URL",
    "Referrer",
    "UTM Source",
    "UTM Medium",
    "UTM Campaign",
    "UTM Term",
    "UTM Content",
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

    // New source values
    lead.leadSource,
    lead.referralName,
    lead.otherSource,

    lead.sourcePage,
    lead.pageUrl,
    lead.referrer,
    lead.utmSource,
    lead.utmMedium,
    lead.utmCampaign,
    lead.utmTerm,
    lead.utmContent,
  ]);

  const csv = [headers, ...rows]
    .map((row) =>
      row
        .map((cell) => `"${String(cell || "").replaceAll('"', '""')}"`)
        .join(",")
    )
    .join("\n");

  const blob = new Blob([csv], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = `excelcare-appointment-leads-${new Date()
    .toISOString()
    .slice(0, 10)}.csv`;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}