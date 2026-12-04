import assert from "node:assert/strict";
import test from "node:test";
import { getHospitalKnowledgeByCategory } from "../services/hospital-knowledge.service.js";
import { excelcareFlow } from "../excelcare.flow.js";

test("workflow option knowledge is returned with CONFIGURED status", () => {
  for (const [category, expected] of [
    ["speciality", excelcareFlow.specialities],
    ["service", excelcareFlow.hospitalServices],
    ["diagnostic", excelcareFlow.diagnostics],
    ["home_service", excelcareFlow.homeServices],
  ]) {
    const records = getHospitalKnowledgeByCategory(category);
    assert.deepEqual(records.map((record) => record.name), expected);
    assert.ok(records.every((record) => record.verificationStatus === "CONFIGURED"));
    assert.ok(records.every((record) => record.description === null && record.url === null));
  }
});

test("location and link endpoints have no unverified placeholder records", () => {
  for (const category of ["location", "link"]) {
    const records = getHospitalKnowledgeByCategory(category);
    assert.ok(records.length > 0);
    assert.ok(records.every((record) => ["VERIFIED", "CONFIGURED"].includes(record.verificationStatus)));
    assert.ok(records.every((record) => !record.url || record.url.startsWith("https://")));
  }
  const records = [...getHospitalKnowledgeByCategory("location"), ...getHospitalKnowledgeByCategory("link")];
  assert.ok(records.some((record) => record.id === "appointment-url" && record.url === "https://excelcare.in/book-appointment"));
  assert.ok(records.some((record) => record.id === "hospital-maps" && record.url.includes("cid=8905923705680600566")));
  assert.ok(!records.some((record) => record.id === "hospital-address"));
  assert.ok(records.some((record) => record.id === "hospital-maps" && record.verificationStatus === "CONFIGURED"));
  assert.ok(records.some((record) => record.id === "appointment-url" && record.verificationStatus === "CONFIGURED"));
  assert.equal(records.find((record) => record.id === "appointment-url").verificationStatus, "CONFIGURED");
  assert.equal(records.find((record) => record.id === "hospital-maps").verificationStatus, "CONFIGURED");
});

test("doctor associations reference configured verified doctors only", () => {
  const doctors = getHospitalKnowledgeByCategory("doctor");
  const doctorIds = new Set(doctors.map((doctor) => doctor.id));
  assert.equal(doctors.length, 26);
  assert.ok(doctors.every((doctor) => doctor.verificationStatus === "VERIFIED"));
  for (const doctor of doctors) {
    assert.ok(Array.isArray(doctor.specialities) && doctor.specialities.length > 0, doctor.name);
    assert.ok(doctor.qualifications);
  }
  assert.ok(!doctors.some((doctor) => doctor.specialities.includes("Other")));
  assert.ok(doctors.some((doctor) => doctor.name === "Dr Sandeep Dixit" && doctor.specialities.includes("Sports Medicine")));
  for (const doctor of doctors) assert.ok(doctorIds.has(doctor.id));
});

test("Reception phone is available as configured contact information", () => {
  const contact = getHospitalKnowledgeByCategory("contact").find((record) => record.id === "reception-phone");
  assert.ok(contact);
  assert.equal(contact.description, "+919180129834");
  assert.equal(contact.verificationStatus, "CONFIGURED");
});
