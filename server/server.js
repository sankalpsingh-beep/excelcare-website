import "dotenv/config";

import whatsappRoutes from "./whatsapp/whatsapp.routes.js";
import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { randomUUID, timingSafeEqual } from "crypto";

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const leadRateBuckets = new Map();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataDir = path.join(__dirname, "data");
const leadsFile = path.join(dataDir, "leads.json");

const allowedOrigins = new Set([
  "http://localhost:5173", "http://127.0.0.1:5173",
  "http://localhost:4173", "http://127.0.0.1:4173",
  "https://excelcare.in", "https://www.excelcare.in",
  ...(process.env.CORS_ALLOWED_ORIGINS || "").split(",").map((origin) => origin.trim()).filter(Boolean),
]);
app.use(cors({ origin(origin, callback) {
  if (!origin || allowedOrigins.has(origin)) return callback(null, true);
  return callback(null, false);
} }));
app.use("/api/whatsapp", express.json({ limit: "32kb" }));
app.use(express.json());
app.use("/api/whatsapp", whatsappRoutes);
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
  const temporaryFile = `${leadsFile}.${randomUUID()}.tmp`;
  fs.writeFileSync(temporaryFile, JSON.stringify(leads, null, 2), { mode: 0o600 });
  fs.renameSync(temporaryFile, leadsFile);
}

function requireLeadsAdmin(req, res, next) {
  const expected = process.env.LEADS_ADMIN_TOKEN || process.env.WHATSAPP_ADMIN_TOKEN;
  const auth = req.get("authorization") || "";
  const actual = req.get("x-admin-token") || (auth.startsWith("Bearer ") ? auth.slice(7) : "");
  if (!expected) return res.status(503).json({ error: "Lead administration is not configured" });
  const left = Buffer.from(expected);
  const right = Buffer.from(actual);
  if (!actual || left.length !== right.length || !timingSafeEqual(left, right)) {
    return res.status(401).json({ error: "Authentication required" });
  }
  next();
}

function escapeCSV(value) {
  const text = String(value || "");
  const safeText = /^[=+@\-\t\r]/.test(text) ? `'${text}` : text;
  return `"${safeText.replace(/"/g, '""')}"`;
}

function leadRateLimit(req, res, next) {
  const now = Date.now();
  const key = req.ip || req.socket.remoteAddress || "unknown";
  let bucket = leadRateBuckets.get(key);
  if (!bucket || now >= bucket.resetAt) {
    bucket = { count: 0, resetAt: now + 15 * 60 * 1000 };
    leadRateBuckets.set(key, bucket);
  }
  bucket.count += 1;
  if (leadRateBuckets.size > 2000) {
    for (const [ip, item] of leadRateBuckets) if (now >= item.resetAt) leadRateBuckets.delete(ip);
  }
  if (bucket.count > 20) return res.status(429).json({ error: "Too many submissions. Please try again later." });
  next();
}

function cleanText(value, maxLength, field, { required = false } = {}) {
  if (value === undefined || value === null || value === "") {
    if (required) throw Object.assign(new Error(`${field} is required`), { status: 400 });
    return "";
  }
  if (typeof value !== "string") throw Object.assign(new Error(`${field} must be text`), { status: 400 });
  const cleaned = value.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, maxLength);
  if (required && !cleaned) throw Object.assign(new Error(`${field} is required`), { status: 400 });
  return cleaned;
}

app.get("/", (req, res) => {
  res.send("Hospital Lead Tracking Backend is running");
});

app.get("/api/leads", requireLeadsAdmin, (req, res) => {
  const leads = readLeads();
  res.json(leads);
});

app.post("/api/leads", leadRateLimit, (req, res) => {
  if (req.get("content-length") && Number(req.get("content-length")) > 16_384) return res.status(413).json({ error: "Request body is too large" });
  if (!req.body || Array.isArray(req.body) || typeof req.body !== "object") return res.status(400).json({ error: "A JSON object is required" });
  const name = cleanText(req.body.name, 120, "name", { required: true });
  const phone = cleanText(req.body.phone, 32, "phone", { required: true });
  if (!/^\+?[0-9 ()-]{7,32}$/.test(phone) || phone.replace(/\D/g, "").length < 7) return res.status(400).json({ error: "A valid phone number is required" });
  const email = cleanText(req.body.email, 254, "email");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: "A valid email address is required" });
  const allowedFields = ["department", "preferredDate", "preferredTime", "message", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "landing_page_url"];
  const fields = Object.fromEntries(allowedFields.map((field) => [field, cleanText(req.body[field], field === "message" ? 2000 : 500, field)]));
  const leads = readLeads();

  const newLead = {
    id: `LEAD-${randomUUID()}`,
    name, phone, email, ...fields,
    utm_source: fields.utm_source || "Website Direct",
    utm_medium: fields.utm_medium || "direct",
    utm_campaign: fields.utm_campaign || "none",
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

app.patch("/api/leads/:id", requireLeadsAdmin, (req, res) => {
  if (!req.body || Array.isArray(req.body) || typeof req.body !== "object") return res.status(400).json({ error: "A JSON object is required" });
  const editable = {};
  if (req.body.status !== undefined) {
    editable.status = cleanText(req.body.status, 40, "status", { required: true });
    if (!["New", "New Lead", "Contacted", "Appointment Confirmed", "Visited", "Completed", "Rescheduled", "Cancelled", "Not Responding"].includes(editable.status)) return res.status(400).json({ error: "Invalid lead status" });
  }
  if (req.body.notes !== undefined) editable.notes = cleanText(req.body.notes, 2000, "notes");
  if (!Object.keys(editable).length) return res.status(400).json({ error: "No editable fields provided" });
  const leads = readLeads();

  const updatedLeads = leads.map((lead) =>
    lead.id === req.params.id ? { ...lead, ...editable } : lead
  );

  const updatedLead = updatedLeads.find((lead) => lead.id === req.params.id);

  if (!updatedLead) return res.status(404).json({ error: "Lead not found" });
  writeLeads(updatedLeads);
  res.json({
    message: "Lead updated successfully",
    lead: updatedLead,
  });
});

app.delete("/api/leads/:id", requireLeadsAdmin, (req, res) => {
  const leads = readLeads();

  const updatedLeads = leads.filter((lead) => lead.id !== req.params.id);

  if (updatedLeads.length === leads.length) return res.status(404).json({ error: "Lead not found" });
  writeLeads(updatedLeads);
  res.json({
    message: "Lead deleted successfully",
  });
});

app.get("/api/leads/export", requireLeadsAdmin, (req, res) => {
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

app.use((error, _req, res, next) => {
  if (res.headersSent) return next(error);
  const status = [400, 413].includes(error.status) ? error.status : 500;
  const code =
    status === 413
      ? "PAYLOAD_TOO_LARGE"
      : status === 400
        ? "INVALID_REQUEST"
        : "INTERNAL_ERROR";
  if (status === 500) {
    console.error("Unhandled API request error", { name: error.name });
  }
  res.status(status).json({
    success: false,
    error: {
      code,
      message: status === 500
        ? "The request could not be completed"
        : status === 413
          ? "Request body is too large"
          : "Request body is invalid",
    },
  });
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
