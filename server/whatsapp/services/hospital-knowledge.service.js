import { excelcareFlow } from "../excelcare.flow.js";
import knowledgeConfig from "../hospital.knowledge.json" with { type: "json" };

function now() {
  return new Date().toISOString();
}

function validHttpsUrl(value) {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

function validPhone(value) {
  return /^\+?[1-9]\d{6,14}$/.test(value);
}

function configuredRecords(category, names, configuration = {}) {
  const updatedAt = now();
  return names.map((name, index) => {
    const configured = configuration[name] || {};
    const status = ["CONFIGURED", "VERIFIED", "UNVERIFIED"].includes(configured.verificationStatus) ? configured.verificationStatus : "CONFIGURED";
    return {
      id: `${category}-${index + 1}`, category, name,
      description: typeof configured.description === "string" ? configured.description : null,
      url: validHttpsUrl(configured.url) ? configured.url : null,
      active: configured.active !== false,
      verificationStatus: status,
      lastVerifiedAt: status === "VERIFIED" ? configured.lastVerifiedAt || null : null,
      updatedAt,
    };
  });
}

function verifiedRecord({
  id,
  category,
  name,
  description = null,
  url = null,
}) {
  return {
    id,
    category,
    name,
    description,
    url,
    active: true,
    verificationStatus: "VERIFIED",
    lastVerifiedAt:
      process.env.EXCELCARE_KNOWLEDGE_LAST_VERIFIED_AT || null,
    updatedAt: now(),
  };
}

export function getHospitalKnowledge() {
  const records = [
    ...configuredRecords("speciality", excelcareFlow.specialities, knowledgeConfig.specialities),
    ...configuredRecords("service", excelcareFlow.hospitalServices, knowledgeConfig.services),
    ...configuredRecords("diagnostic", excelcareFlow.diagnostics, knowledgeConfig.diagnostics),
    ...configuredRecords("home_service", excelcareFlow.homeServices, knowledgeConfig.homeServices),
  ];

  for (const doctor of knowledgeConfig.doctors || []) {
    if (!doctor || typeof doctor.id !== "string" || typeof doctor.name !== "string") continue;
    records.push({ category: "doctor", description: null, url: null, active: true, lastVerifiedAt: null, updatedAt: now(), ...doctor });
  }
  for (const [speciality, doctorIds] of Object.entries(knowledgeConfig.specialityDoctorAssociations || {})) {
    if (!Array.isArray(doctorIds)) continue;
    for (const record of records) if (record.category === "doctor" && doctorIds.includes(record.id)) record.specialities = [...(record.specialities || []), speciality];
  }
  for (const [group, associations] of Object.entries({ services: knowledgeConfig.serviceTeamAssociations, diagnostics: knowledgeConfig.diagnosticTeamAssociations, homeServices: knowledgeConfig.homeServiceTeamAssociations })) {
    for (const [name, doctorIds] of Object.entries(associations || {})) {
      if (!Array.isArray(doctorIds)) continue;
      const property = group === "services" ? "services" : group === "diagnostics" ? "diagnostics" : "homeServices";
      for (const record of records) if (record.category === "doctor" && doctorIds.includes(record.id)) record[property] = [...(record[property] || []), name];
    }
  }

  // Public information confirmed on Excelcare's own site. Keep the source and
  // scope in the record so it is not mistaken for hospital-approved clinical
  // or operational guidance.
  records.push(
    verifiedRecord({
      id: "official-hospital-website",
      category: "link",
      name: "Excelcare Hospital website",
      url: "https://excelcare.in/",
    }),
    verifiedRecord({
      id: "official-cardiology-page",
      category: "link",
      name: "Cardiology department information",
      url: "https://excelcare.in/specialities/cardiology",
    }),
    verifiedRecord({
      id: "cardiology-contact",
      category: "contact",
      name: "Cardiology appointment and urgent cardiac contact shown on official website",
      description: "+918049058810",
      url: "https://excelcare.in/specialities/cardiology",
    }),
    verifiedRecord({
      id: "hospital-city",
      category: "location",
      name: "Hospital city",
      description: "Bengaluru, India",
      url: "https://excelcare.in/",
    })
  );

  if (process.env.EXCELCARE_VERIFIED_HOSPITAL_ADDRESS) records.push(verifiedRecord({
    id: "hospital-address", category: "location", name: "Hospital address",
    description: process.env.EXCELCARE_VERIFIED_HOSPITAL_ADDRESS,
  }));
  records.push(
    configuredLinkRecord({
      id: "appointment-url", category: "link", name: "Appointment booking",
      url: validHttpsUrl(process.env.EXCELCARE_APPOINTMENT_URL)
        ? process.env.EXCELCARE_APPOINTMENT_URL
        : knowledgeConfig.links["appointment-url"],
    }),
    configuredLinkRecord({
      id: "diagnostic-collection-url", category: "link", name: "Diagnostic collection enquiry",
      url: validHttpsUrl(process.env.EXCELCARE_DIAGNOSTIC_COLLECTION_URL)
        ? process.env.EXCELCARE_DIAGNOSTIC_COLLECTION_URL
        : knowledgeConfig.links["diagnostic-collection-url"],
    }),
    configuredLinkRecord({
      id: "home-sample-collection-url", category: "link", name: "Home sample collection enquiry",
      url: validHttpsUrl(process.env.EXCELCARE_HOME_SAMPLE_COLLECTION_URL)
        ? process.env.EXCELCARE_HOME_SAMPLE_COLLECTION_URL
        : knowledgeConfig.links["home-sample-collection-url"],
    }),
    configuredLinkRecord({
      id: "hospital-maps", category: "location", name: "Google Maps directions",
      url: validHttpsUrl(process.env.EXCELCARE_MAPS_URL)
        ? process.env.EXCELCARE_MAPS_URL
        : knowledgeConfig.links["hospital-maps"],
    })
  );
  const configuredSecondOpinionUrl = knowledgeConfig.links["second-opinion-url"];
  if (validHttpsUrl(process.env.EXCELCARE_SECOND_OPINION_URL || configuredSecondOpinionUrl)) {
    records.push(configuredLinkRecord({
      id: "second-opinion-url", category: "link", name: "Second opinion",
      url: process.env.EXCELCARE_SECOND_OPINION_URL || configuredSecondOpinionUrl,
    }));
  } else if (validHttpsUrl(process.env.EXCELCARE_VERIFIED_SECOND_OPINION_URL)) {
    records.push(verifiedRecord({ id: "second-opinion-url", category: "link", name: "Second opinion", url: process.env.EXCELCARE_VERIFIED_SECOND_OPINION_URL }));
  }
  if (validPhone(process.env.EXCELCARE_VERIFIED_RECEPTION_PHONE || "")) {
    records.push(
      verifiedRecord({
        id: "reception-phone",
        category: "contact",
        name: "Reception",
        description: process.env.EXCELCARE_VERIFIED_RECEPTION_PHONE,
      })
    );
  }
  if (validPhone(process.env.EXCELCARE_VERIFIED_EMERGENCY_NUMBER || "")) {
    records.push(
      verifiedRecord({
        id: "emergency-phone",
        category: "contact",
        name: "Emergency",
        description: process.env.EXCELCARE_VERIFIED_EMERGENCY_NUMBER,
      })
    );
  }
  if (validHttpsUrl(process.env.EXCELCARE_VERIFIED_EMERGENCY_DIRECTIONS_URL)) {
    records.push(
      verifiedRecord({
        id: "emergency-directions",
        category: "location",
        name: "Emergency directions",
        url: process.env.EXCELCARE_VERIFIED_EMERGENCY_DIRECTIONS_URL,
      })
    );
  }

  for (const [id, contact] of Object.entries(knowledgeConfig.contacts || {})) {
    if (records.some((record) => record.id === id) || !contact || !validPhone(contact.phone)) continue;
    const status = ["CONFIGURED", "VERIFIED", "UNVERIFIED"].includes(contact.verificationStatus) ? contact.verificationStatus : "CONFIGURED";
    records.push({
      id, category: "contact", name: contact.name || id,
      description: contact.phone, url: null, active: contact.active !== false,
      verificationStatus: status,
      lastVerifiedAt: status === "VERIFIED" ? contact.lastVerifiedAt || null : null,
      updatedAt: now(),
    });
  }

  return records;
}

function configuredLinkRecord({ id, category, name, url }) {
  return {
    id, category, name, description: null, url, active: true,
    verificationStatus: "CONFIGURED", lastVerifiedAt: null, updatedAt: now(),
  };
}

export function getVerifiedHospitalKnowledge(category = null) {
  return getHospitalKnowledge().filter(
    (record) =>
      record.verificationStatus === "VERIFIED" &&
      (!category || record.category === category)
  );
}

// Category menus are approved workflow choices, but are not verified service
// claims. Keep their verificationStatus explicit in the unchanged record shape.
export function getHospitalKnowledgeByCategory(category) {
  return getHospitalKnowledge().filter((record) => record.category === category);
}
