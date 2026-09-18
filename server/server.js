import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = 5000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataDir = path.join(__dirname, "data");
const leadsFile = path.join(dataDir, "leads.json");

app.use(cors());
app.use(express.json());

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir);
}

if (!fs.existsSync(leadsFile)) {
  fs.writeFileSync(leadsFile, JSON.stringify([]));
}

function readLeads() {
  const data = fs.readFileSync(leadsFile, "utf-8");
  return JSON.parse(data || "[]");
}

function writeLeads(leads) {
  fs.writeFileSync(leadsFile, JSON.stringify(leads, null, 2));
}

function escapeCSV(value) {
  return `"${String(value || "").replace(/"/g, '""')}"`;
}

app.get("/", (req, res) => {
  res.send("Hospital Lead Tracking Backend is running");
});

app.get("/api/leads", (req, res) => {
  const leads = readLeads();
  res.json(leads);
});

app.post("/api/leads", (req, res) => {
  const leads = readLeads();

  const newLead = {
    id: `LEAD-${Date.now()}`,
    name: req.body.name || "",
    phone: req.body.phone || "",
    department: req.body.department || "",
    preferredDate: req.body.preferredDate || "",
    preferredTime: req.body.preferredTime || "",
    message: req.body.message || "",
    utm_source: req.body.utm_source || "Website Direct",
    utm_medium: req.body.utm_medium || "direct",
    utm_campaign: req.body.utm_campaign || "none",
    utm_content: req.body.utm_content || "",
    utm_term: req.body.utm_term || "",
    landing_page_url: req.body.landing_page_url || "",
    status: "New",
    notes: "",
    submittedAt: new Date().toLocaleString("en-IN"),
  };

  leads.unshift(newLead);
  writeLeads(leads);

  res.status(201).json({
    message: "Lead created successfully",
    lead: newLead,
  });
});

app.patch("/api/leads/:id", (req, res) => {
  const leads = readLeads();

  const updatedLeads = leads.map((lead) =>
    lead.id === req.params.id ? { ...lead, ...req.body } : lead
  );

  writeLeads(updatedLeads);

  const updatedLead = updatedLeads.find((lead) => lead.id === req.params.id);

  res.json({
    message: "Lead updated successfully",
    lead: updatedLead,
  });
});

app.delete("/api/leads/:id", (req, res) => {
  const leads = readLeads();

  const updatedLeads = leads.filter((lead) => lead.id !== req.params.id);

  writeLeads(updatedLeads);

  res.json({
    message: "Lead deleted successfully",
  });
});

app.get("/api/leads/export", (req, res) => {
  const leads = readLeads();

  const headers = [
    "Lead ID",
    "Submitted Date",
    "Patient Name",
    "Phone",
    "Department",
    "Preferred Date",
    "Preferred Time",
    "Lead Source",
    "Medium",
    "Campaign",
    "Status",
    "Notes",
    "Landing Page URL",
  ];

  const rows = leads.map((lead) => [
    lead.id,
    lead.submittedAt,
    lead.name,
    lead.phone,
    lead.department,
    lead.preferredDate,
    lead.preferredTime,
    lead.utm_source,
    lead.utm_medium,
    lead.utm_campaign,
    lead.status,
    lead.notes,
    lead.landing_page_url,
  ]);

  const csv = [
    headers.map(escapeCSV).join(","),
    ...rows.map((row) => row.map(escapeCSV).join(",")),
  ].join("\n");

  res.setHeader("Content-Type", "text/csv");
  res.setHeader(
    "Content-Disposition",
    "attachment; filename=appointment-lead-report.csv"
  );

  res.send(csv);
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});