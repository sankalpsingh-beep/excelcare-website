import { useEffect, useMemo, useRef, useState } from "react";
import ContactFooter from "../components/home/ContactFooter";
const categories = [
  "All Packages",
  "General Health",
  "Heart Care",
  "Diabetes",
  "Kidney Care",
  "Cancer Screening",
  "Pre-Employment",
];

const packages = [
  {
    id: "platinum-health-check",
    category: "General Health",
    title: "Platinum Health Check",
    price: "₹8,000",
    items: [
      "Haemogram (Hb, TC, DC, ESR, MCV, MCH, RBC Count, PCV, Platelet Count)",
      "Peripheral Blood Smear",
      "Blood Grouping & Rh Typing",
      "Fasting Blood Sugar",
      "Post Prandial Blood Sugar",
      "Glycosylated Haemoglobin (HbA1c) - HPLC Method",
      "Fasting Lipid Profile",
      "Liver Function Test",
      "Renal Function Test",
      "TSH",
      "Vitamin B12",
      "Vitamin D3",
      "Urine Analysis",
      "Digital X-Ray Chest",
      "Pulmonary Function Test",
      "ECG",
      "ECHO / TMT",
      "Ultrasound Abdomen & Pelvis",
      "Dexa Scan",
      "Mammography",
      "Pap Smear (Women over 25 years)",
      "PSA (Men)",
      "Specialist Doctor Consultation",
    ],
  },
  {
    id: "renal-kidney-profile",
    category: "Kidney Care",
    title: "Renal / Kidney Profile",
    price: "₹1,100",
    items: [
      "Haemogram (Hb, TC, DC, ESR, MCV, MCH, MCHC, RBC count, PCV, Platelets)",
      "Peripheral Blood Smear",
      "Random Blood Sugar",
      "Blood Urea, Serum Creatinine, Serum Uric Acid",
      "Serum Electrolytes (Sodium, Potassium, Chloride, Bicarbonate)",
      "Serum Magnesium, Serum Calcium, Serum Phosphorus",
      "Serum Alkaline Phosphatase",
      "Urine Analysis",
      "Doctor Consultation",
    ],
  },
  {
    id: "basic-diabetic",
    category: "Diabetes",
    title: "Basic Diabetic Package",
    price: "₹2,500",
    items: [
      "CBC (Hb, TC, DC, ESR, MCV, MCH, MCHC, RBC Count, PCV Platelets)",
      "Glucose - Fasting",
      "Glucose - Post Prandial (PPBS)",
      "Fasting Lipid Profile (T. Chol, HDL, LDL, VLDL, TG, CHOL/HDL Ratio)",
      "Blood Urea, Serum Creatinine",
      "Glycosylated Hemoglobin (HbA1C) HPLC Method",
      "TSH (Thyroid Stimulating Hormone)",
      "Urine Complete Analysis",
      "ECG",
      "Eye Test, Foot Test",
      "Doctor Consultation",
    ],
  },
  {
    id: "master-diabetic",
    category: "Diabetes",
    title: "Master Diabetic Package",
    price: "₹4,000",
    items: [
      "CBC (Hb, TC, DC, ESR, MCV, MCH, MCHC, RBC Count, PCV Platelets)",
      "Glucose - Fasting",
      "Glucose - Post Prandial (PPBS)",
      "Fasting Lipid Profile (T. Chol, HDL, LDL, VLDL, TG, CHOL/HDL Ratio)",
      "Blood Urea, Serum Creatinine, Serum Uric Acid",
      "Glycosylated Hemoglobin (HbA1C) HPLC Method",
      "Liver Function Test (Total Protein, Albumin, Globulin, Total Bilirubin, Direct Bilirubin, SGOT/AST, SGPT/ALT, Alkaline Phosphatase)",
      "Serum Electrolytes (Sodium, Potassium, Chloride, Measured Bicarbonate)",
      "Vitamin D3, Thyroid Profile",
      "Urine Complete Analysis",
      "Urine Micro Albumin / Creatinine Ratio",
      "ECG",
      "Eye Test, Foot Test",
      "Doctor Consultation",
    ],
  },
  {
    id: "executive-diabetic",
    category: "Diabetes",
    title: "Executive Diabetic Package",
    price: "₹5,900",
    items: [
      "CBC (Hb, TC, DC, ESR, MCV, MCH, MCHC, RBC Count, PCV Platelets)",
      "Glucose - Fasting",
      "Glucose - Post Prandial (PPBS)",
      "Fasting Lipid Profile (T. Chol, HDL, LDL, VLDL, TG, CHOL/HDL Ratio)",
      "Blood Urea, Serum Creatinine",
      "Glycosylated Hemoglobin (HbA1C) HPLC Method",
      "Liver Function Test (Total Protein, Albumin, Globulin, Total Bilirubin, Direct Bilirubin, SGOT/AST, SGPT/ALT, Alkaline Phosphatase)",
      "Serum Electrolytes (Sodium, Potassium, Chloride, Measured Bicarbonate)",
      "Vitamin D3, Thyroid Profile",
      "Urine Complete Analysis",
      "Urine Micro Albumin / Creatinine Ratio",
      "PFT (Pulmonary Function Test)",
      "USG Abdomen and Pelvis",
      "ECHO / TMT",
      "ECG",
      "Eye Test, Foot Test",
      "Doctor Consultation",
    ],
  },
  {
    id: "executive-health-check",
    category: "General Health",
    title: "Executive Health Check",
    price: "₹4,500 Men · ₹4,800 Women",
    items: [
      "Haemogram (Hb, TC, DC, ESR, MCV, MCH, MCHC, RBC Count, PCV Platelet Count)",
      "Peripheral Blood Smear",
      "Blood Grouping & RH Type",
      "Fasting Blood Sugar",
      "Post Prandial Blood Sugar",
      "Glycosylated Hemoglobin (HbA1C) HPLC Method",
      "Fasting Lipid Profile (T. Chol, HDL, LDL, VLDL, TG, CHOL/HDL Ratio)",
      "Liver Function Test (Total Protein, Albumin, Globulin, Total Bilirubin, Direct Bilirubin, SGOT/AST, SGPT/ALT, Alkaline Phosphatase)",
      "Renal Function Test (Blood Urea, Creatinine, Sodium, Potassium, Chloride, Serum Calcium, Serum Phosphorus, Serum Uric Acid)",
      "TSH",
      "Vitamin B12",
      "Vitamin D",
      "Urine Analysis",
      "Digital X-Ray Chest",
      "Pulmonary (Lung) Function Test",
      "ECG",
      "Ultrasound Abdomen & Pelvis",
      "Pap Smear (for women over 25 yrs)*",
      "PSA (Men)",
      "Specialist Doctor Consultation",
    ],
  },
  {
    id: "master-health-check",
    category: "General Health",
    title: "Master Health Check",
    price: "₹2,750",
    items: [
      "Haemogram (Hb, TC, DC, ESR, MCV, MCH, MCHC, RBC Count, PCV Platelet Count)",
      "Blood Group & RH Type",
      "Fasting Blood Sugar",
      "Post Prandial Blood Sugar",
      "Glycosylated Hemoglobin (HbA1C) HPLC Method",
      "Fasting Lipid Profile (T. Chol, HDL, LDL, VLDL, TG, CHOL/HDL Ratio)",
      "Liver Function Test (Total Protein, Albumin, Globulin, Total Bilirubin, Direct Bilirubin, SGOT/AST, SGPT/ALT, Alkaline Phosphatase)",
      "Blood Urea",
      "Serum Creatinine",
      "TSH",
      "Urine Analysis",
      "Stool Analysis",
      "Ultrasound Abdomen & Pelvis",
      "Digital X-Ray Chest",
      "ECG",
      "Dental Consultation",
      "Doctor Consultation",
    ],
  },
  {
    id: "heart-health-check",
    category: "Heart Care",
    title: "Heart Health Check",
    price: "₹4,000",
    items: [
      "Haemogram (Hb, TC, DC, ESR, MCV, MCH, MCHC, RBC Count, PCV Platelet Count)",
      "Fasting Blood Sugar",
      "Post Prandial Blood Sugar",
      "Fasting Lipid Profile (T. Chol, HDL, LDL, VLDL, TG, CHOL/HDL Ratio)",
      "Liver Function Test (Total Protein, Albumin, Globulin, Total Bilirubin, Direct Bilirubin, SGOT/AST, SGPT/ALT, Alkaline Phosphatase)",
      "Blood Urea",
      "Serum Creatinine",
      "Serum Electrolytes (Sodium, Potassium, Chloride)",
      "NT pro BNP",
      "Urine Analysis",
      "ECG",
      "Echocardiogram",
      "Treadmill Test",
      "Dental Consultation",
      "Doctor Consultation",
    ],
  },
  {
    id: "basic-cancer-screening",
    category: "Cancer Screening",
    title: "Basic Cancer Screening",
    price: "₹2,999",
    items: [
      "CBC",
      "ESR",
      "Chest X-Ray",
      "Ultrasound Abdomen & Pelvis",
      "Stool Occult Blood",
      "Pap Smear (Women)",
      "PSA (Men)",
      "Breast Examination",
      "Doctor Consultation",
    ],
  },
  {
    id: "advanced-cancer-screening",
    category: "Cancer Screening",
    title: "Advanced Cancer Screening",
    price: "₹6,999",
    items: [
      "CBC",
      "ESR",
      "Chest X-Ray",
      "Ultrasound Abdomen & Pelvis",
      "Stool Occult Blood",
      "Pap Smear (Women)",
      "PSA (Men)",
      "Breast Examination",
      "CEA",
      "CA-125",
      "CA 19-9",
      "Low Dose CT (for high-risk smokers)",
      "Dietitian Consultation",
      "Doctor Consultation",
    ],
  },
  {
    id: "general-pre-employment-check",
    category: "Pre-Employment",
    title: "General / Pre Employment Check",
    price: "₹1,000",
    items: [
      "Hb",
      "RBS",
      "Serum Creatinine",
      "TSH",
      "Digital X-Ray Chest",
      "Urine Analysis",
      "Doctor Consultation",
    ],
  },
];

const packageHierarchy = {
  "master-health-check": {
    heading: "Includes Core Health Screening +",
    items: [
      "Stool Analysis",
      "Ultrasound Abdomen & Pelvis",
      "Dental Consultation",
    ],
  },
  "executive-health-check": {
    heading: "Includes Core Health Screening +",
    items: [
      "Vitamin B12 & Vitamin D",
      "Pulmonary Function Test",
      "Ultrasound Abdomen & Pelvis",
      "Gender-specific Screening",
    ],
  },
  "platinum-health-check": {
    heading: "Comprehensive screening with additional advanced investigations:",
    items: [
      "Vitamin B12 & Vitamin D3",
      "Pulmonary Function Test",
      "ECHO / TMT",
      "Ultrasound Abdomen & Pelvis",
      "DEXA Scan",
      "Mammography",
      "Pap Smear / PSA",
      "Specialist Consultation",
    ],
  },

  "basic-diabetic": {
    heading: "Includes Common Diabetes Screening +",
    items: ["TSH"],
  },
  "master-diabetic": {
    heading: "Includes Common Diabetes Screening + Advanced Tests",
    items: [
      "Uric Acid",
      "Liver Function Test",
      "Serum Electrolytes",
      "Vitamin D3",
      "Thyroid Profile",
      "Urine Microalbumin / Creatinine Ratio",
    ],
  },
  "executive-diabetic": {
    heading: "Includes Common Diabetes Screening + Comprehensive Tests",
    items: [
      "Liver Function Test",
      "Serum Electrolytes",
      "Vitamin D3",
      "Thyroid Profile",
      "Urine Microalbumin / Creatinine Ratio",
      "Pulmonary Function Test",
      "Ultrasound Abdomen & Pelvis",
      "ECHO / TMT",
    ],
  },

  "basic-cancer-screening": {
    heading: "Basic Cancer Screening Includes",
    items: [
      "CBC",
      "ESR",
      "Chest X-Ray",
      "Ultrasound Abdomen & Pelvis",
      "Stool Occult Blood",
      "Pap Smear - Women",
      "PSA - Men",
      "Breast Examination",
      "Doctor Consultation",
    ],
  },
  "advanced-cancer-screening": {
    heading: "Includes Basic Cancer Screening +",
    items: [
      "CEA",
      "CA-125",
      "CA 19-9",
      "Low Dose CT for High-Risk Smokers",
      "Dietitian Consultation",
    ],
  },

  "heart-health-check": {
    heading: "Heart Screening Includes",
    items: [
      "Blood Profile & Blood Sugar",
      "Lipid Profile",
      "Liver & Kidney Function",
      "Serum Electrolytes",
      "NT-proBNP",
      "Urine Analysis",
      "ECG",
      "Echocardiogram",
      "Treadmill Test",
      "Dental & Doctor Consultation",
    ],
  },

  "renal-kidney-profile": {
    heading: "Kidney Profile Includes",
    items: [
      "Complete Blood Profile",
      "Random Blood Sugar",
      "Kidney Function Tests",
      "Serum Electrolytes",
      "Mineral Profile",
      "Serum Alkaline Phosphatase",
      "Urine Analysis",
      "Doctor Consultation",
    ],
  },

  "general-pre-employment-check": {
    heading: "Pre-Employment Screening Includes",
    items: [
      "Haemoglobin",
      "Random Blood Sugar",
      "Serum Creatinine",
      "TSH",
      "Digital Chest X-Ray",
      "Urine Analysis",
      "Doctor Consultation",
    ],
  },
};

const commonGroups = {
  "General Health": {
    title: "Core Health Screening",
    subtitle: "Common investigations shown once:",
    items: [
      "Complete Blood Profile",
      "Blood Sugar & HbA1c",
      "Lipid Profile",
      "Liver Function",
      "Kidney Function",
      "Thyroid Screening",
      "Urine Analysis",
      "Chest X-Ray",
      "ECG",
      "Doctor Consultation",
    ],
  },
  Diabetes: {
    title: "Common Diabetes Screening",
    subtitle: "Common investigations shown once:",
    items: [
      "CBC",
      "Fasting Blood Sugar",
      "Post Prandial Blood Sugar",
      "HbA1c",
      "Lipid Profile",
      "Kidney Function",
      "Urine Analysis",
      "ECG",
      "Eye & Foot Test",
      "Doctor Consultation",
    ],
  },
};

function CategoryDirectoryIcon({ category }) {
  switch (category) {
    case "General Health":
      return <IconMedicalCross />;
    case "Heart Care":
      return <IconHeartPulse />;
    case "Diabetes":
      return <IconBloodDrop />;
    case "Kidney Care":
      return <IconKidneyCare />;
    case "Cancer Screening":
      return <IconAwarenessRibbon />;
    case "Pre-Employment":
      return <IconClipboardCheck />;
    default:
      return <IconMedicalCross />;
  }
}

/* =====================================
   ICONS
   Small inline SVGs replace plain text glyphs
   (‹ › × ⌄ + −) for a crisper, consistent look.
   ===================================== */


function IconMedicalCross() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4.5" y="4.5" width="15" height="15" rx="5" stroke="currentColor" strokeWidth="1.7" />
      <path d="M12 8v8M8 12h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function IconHeartPulse() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 20.2s-6.8-4.6-8.8-8.2C1.9 9.8 3 6.8 5.8 5.8c2.1-.8 4.2 0 5.4 1.8 1.2-1.8 3.4-2.6 5.4-1.8 2.8 1 4 4 2.6 6.2-2 3.5-8.8 8.2-8.8 8.2Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M7 12h2.2l1.4-2.5 2.3 5 1.3-2.5H17"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconBloodDrop() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3.5c2.6 3 5.8 6.8 5.8 10.3A5.8 5.8 0 1 1 6.2 13.8C6.2 10.3 9.4 6.5 12 3.5Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M9.2 14.4c.6 1.3 1.7 2 3.2 2.1" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function IconKidneyCare() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M10.4 5.2c-3.1 0-5.4 2.6-5.4 6.2 0 3.5 2.2 6.4 5.2 6.4 2.3 0 3.8-1.8 3.8-4.4V9.6c0-2.5-1.4-4.4-3.6-4.4Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M13.6 5.2c3.1 0 5.4 2.6 5.4 6.2 0 3.5-2.2 6.4-5.2 6.4-2.3 0-3.8-1.8-3.8-4.4V9.6c0-2.5 1.4-4.4 3.6-4.4Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconAwarenessRibbon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M14.8 4.6c1.7 1.1 2.9 2.8 2.9 5 0 3.6-2.6 5.8-5.7 8.4-3.1-2.6-5.7-4.8-5.7-8.4 0-2.1 1.1-3.9 2.8-5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M9.8 11.8 7.9 20.2M14.2 11.8l1.9 8.4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M9.5 6.2c.7-.7 1.5-1.1 2.5-1.1 1 0 1.9.4 2.6 1.1" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function IconClipboardCheck() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="6" y="5.5" width="12" height="14.5" rx="2.4" stroke="currentColor" strokeWidth="1.7" />
      <path d="M9.2 5.7h5.6a1.7 1.7 0 0 0-1.7-1.7h-2.2a1.7 1.7 0 0 0-1.7 1.7Z" stroke="currentColor" strokeWidth="1.7" />
      <path d="m9.3 13 1.7 1.8 3.8-4.2" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}


function IconChevronDown({ className }) {
  return (
    <svg className={className} width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconChevronLeft() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconChevronRight() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconPlus() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

function IconCheck() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconClose({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

function IconSearch() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function IconCheckBadge() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2.5l2.2 1.5 2.6-.4 1.1 2.4 2.4 1.1-.4 2.6L21.4 12l-1.5 2.2.4 2.6-2.4 1.1-1.1 2.4-2.6-.4L12 21.5l-2.2-1.5-2.6.4-1.1-2.4-2.4-1.1.4-2.6L2.5 12l1.5-2.2-.4-2.6 2.4-1.1L7.1 3.7l2.6.4L12 2.5z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M8.5 12.2l2.4 2.4 4.6-4.9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PackageDirectoryRow({
  pkg,
  selectedForCompare,
  onCompare,
  compareDisabled,
  isExpanded,
  onToggleExpand,
}) {
  return (
    <div className={`health-directory-package ${isExpanded ? "is-expanded" : ""}`}>
      <div className="health-directory-package-main">
        <div className="health-directory-package-copy">
          <strong>{pkg.title}</strong>
          <span className="health-directory-package-price">{pkg.price}</span>
          <span className="health-directory-package-count">
            {pkg.items.length} tests included
          </span>
        </div>

        <div className="health-directory-package-actions">
          <button
            type="button"
            className={`health-directory-compare ${selectedForCompare ? "is-selected" : ""}`}
            onClick={() => onCompare(pkg.id)}
            disabled={compareDisabled}
            aria-pressed={selectedForCompare}
          >
            {selectedForCompare ? <IconCheck /> : <IconPlus />}
            {selectedForCompare ? "Comparing" : compareDisabled ? "Max 3" : "Compare"}
          </button>

          <button
            type="button"
            className="health-directory-view"
            onClick={() => onToggleExpand(pkg.id)}
            aria-expanded={isExpanded}
          >
            <span>{isExpanded ? "Hide details" : "View details"}</span>
            <b className={isExpanded ? "is-open" : ""}>
              <IconChevronDown />
            </b>
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="health-directory-package-details health-fade-in">
          <div className="health-directory-package-details-head">
            <span className="health-directory-package-details-icon">
              <IconCheckBadge />
            </span>
            <div>
              <div className="health-directory-package-details-title">Complete Test List</div>
              <div className="health-directory-package-details-sub">
                {pkg.items.length} tests included
              </div>
            </div>
          </div>

          <ul>
            {pkg.items.map((item, index) => (
              <li key={`${pkg.id}-directory-${index}`}>
                <span className="health-check-dot">
                  <IconCheck />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default function HealthPackages() {
  const [selectedCategory, setSelectedCategory] = useState("All Packages");
  const [searchTerm, setSearchTerm] = useState("");
  const [compareIds, setCompareIds] = useState([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [openCategory, setOpenCategory] = useState(null);
  const [expandedPackageId, setExpandedPackageId] = useState(null);
  const searchInputRef = useRef(null);

  const selectedComparePackages = packages.filter((pkg) =>
    compareIds.includes(pkg.id)
  );

  const toggleCompare = (id) => {
    if (compareIds.includes(id)) {
      const next = compareIds.filter((item) => item !== id);
      setCompareIds(next);

      if (next.length < 2) {
        setCompareOpen(false);
      }
      return;
    }

    if (compareIds.length >= 3) return;

    const next = [...compareIds, id];
    setCompareIds(next);

    // Open comparison automatically as soon as 2 packages are selected.
    if (next.length >= 2) {
      setCompareOpen(true);
    }
  };

  const clearComparison = () => {
    setCompareIds([]);
    setCompareOpen(false);
  };

  const getCompareHighlights = (pkg) =>
    (packageHierarchy[pkg.id]?.items || pkg.items).slice(0, 5);

  // How many packages live in each category, used for the filter pill counts.
  const categoryCounts = useMemo(() => {
    const counts = { "All Packages": packages.length };
    categories.forEach((category) => {
      if (category === "All Packages") return;
      counts[category] = packages.filter((pkg) => pkg.category === category).length;
    });
    return counts;
  }, []);

  const filteredPackages = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return packages.filter((pkg) => {
      const categoryMatch =
        selectedCategory === "All Packages" || pkg.category === selectedCategory;

      const searchMatch =
        !query ||
        pkg.title.toLowerCase().includes(query) ||
        pkg.category.toLowerCase().includes(query) ||
        pkg.items.some((item) => item.toLowerCase().includes(query));

      return categoryMatch && searchMatch;
    });
  }, [selectedCategory, searchTerm]);

  const directoryGroups = useMemo(
    () =>
      categories
        .filter((category) => category !== "All Packages")
        .map((category) => ({
          category,
          packages: filteredPackages.filter((pkg) => pkg.category === category),
        }))
        .filter((group) => group.packages.length > 0),
    [filteredPackages]
  );

  // Picking a specific category opens it right away and auto-closes whatever
  // else was open, so only one section is ever expanded at a time.
  useEffect(() => {
    if (selectedCategory !== "All Packages") {
      setOpenCategory(selectedCategory);
      setExpandedPackageId(null);
    }
  }, [selectedCategory]);

  // While searching, auto-open the best matching category so results are
  // visible immediately, closing any category that no longer applies.
  useEffect(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return;

    const matches = categories.filter((category) => {
      if (category === "All Packages") return false;
      if (selectedCategory !== "All Packages" && category !== selectedCategory) return false;

      return packages.some(
        (pkg) =>
          pkg.category === category &&
          (pkg.title.toLowerCase().includes(query) ||
            pkg.category.toLowerCase().includes(query) ||
            pkg.items.some((item) => item.toLowerCase().includes(query)))
      );
    });

    if (matches.length === 0) return;

    setOpenCategory((prev) => (prev && matches.includes(prev) ? prev : matches[0]));
  }, [searchTerm, selectedCategory]);

  // Opening a category auto-closes whichever one was open before it.
  const toggleDirectoryCategory = (category) => {
    setOpenCategory((prev) => (prev === category ? null : category));
    setExpandedPackageId(null);
  };

  // Opening a package's test list auto-closes any other one left open.
  const toggleExpandedPackage = (id) => {
    setExpandedPackageId((prev) => (prev === id ? null : id));
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("All Packages");
  };

  return (
    <>
      <main className="health-packages-page">
        <section className="health-packages-hero">
          <div className="health-packages-container health-packages-hero-grid">
            <div>
              <span className="health-packages-eyebrow">
                Preventive Care · Diagnostics · Health Screening
              </span>

              <h1>
                Health Packages
                <em> at Excelcare Hospital</em>
              </h1>

              <p>
                Explore preventive health, cardiac, diabetic, renal,
                cancer-screening and pre-employment packages.
              </p>

              <div className="health-packages-hero-actions">
                <a href="#packages" className="health-packages-primary-btn">
                  Explore Packages
                </a>

                <a href="tel:08049058888" className="health-packages-outline-btn">
                  Call 080 4905 8888
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="health-packages-list-section" id="packages">
          <div className="health-packages-container">
            <div className="health-packages-toolbar">
              <div className="health-packages-search">
                <span className="health-packages-search-icon">
                  <IconSearch />
                </span>

                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search packages, tests or services"
                  aria-label="Search health packages"
                />

                {searchTerm && (
                  <button
                    type="button"
                    className="health-packages-search-clear"
                    onClick={() => {
                      setSearchTerm("");
                      searchInputRef.current?.focus();
                    }}
                    aria-label="Clear search"
                  >
                    <IconClose size={13} />
                  </button>
                )}
              </div>

              <div className="health-packages-category-select-wrap">
                <label htmlFor="health-package-category-select">
                  Filter by category
                </label>

                <div className="health-packages-category-select-shell">
                  <select
                    id="health-package-category-select"
                    value={selectedCategory}
                    onChange={(event) => setSelectedCategory(event.target.value)}
                    aria-label="Filter health packages by category"
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category} ({categoryCounts[category]})
                      </option>
                    ))}
                  </select>

                  <span className="health-packages-category-select-icon" aria-hidden="true">
                    <IconChevronDown />
                  </span>
                </div>
              </div>
            </div>

            <div className="health-directory-heading">
              <div>
                <span>Available Packages</span>
                <h2>Health Packages</h2>
                <p>
                  Browse packages by category. Open a category to view the
                  available packages and complete test details.
                </p>
              </div>

              <strong>{filteredPackages.length}</strong>
            </div>

            <p className="health-visually-hidden" role="status" aria-live="polite">
              {filteredPackages.length} package{filteredPackages.length === 1 ? "" : "s"} found
            </p>

            {directoryGroups.length > 0 ? (
              <div className="health-directory-list">
                {directoryGroups.map((group) => {
                  const isOpen = openCategory === group.category;

                  return (
                    <section
                      className={`health-directory-group ${isOpen ? "is-open" : ""}`}
                      key={group.category}
                    >
                      <button
                        type="button"
                        className="health-directory-group-head"
                        onClick={() => toggleDirectoryCategory(group.category)}
                        aria-expanded={isOpen}
                      >
                        <span className="health-directory-icon" aria-hidden="true">
                          <CategoryDirectoryIcon category={group.category} />
                        </span>

                        <span className="health-directory-group-copy">
                          <strong>{group.category}</strong>
                          <small>
                            {group.packages.length}{" "}
                            {group.packages.length === 1 ? "package" : "packages"}
                          </small>
                        </span>

                        <span className={`health-directory-chevron ${isOpen ? "is-open" : ""}`}>
                          <IconChevronDown />
                        </span>
                      </button>

                      {isOpen && (
                        <div className="health-directory-group-body health-fade-in">
                          {group.packages.map((pkg) => (
                            <PackageDirectoryRow
                              key={pkg.id}
                              pkg={pkg}
                              selectedForCompare={compareIds.includes(pkg.id)}
                              onCompare={toggleCompare}
                              compareDisabled={
                                compareIds.length >= 3 && !compareIds.includes(pkg.id)
                              }
                              isExpanded={expandedPackageId === pkg.id}
                              onToggleExpand={toggleExpandedPackage}
                            />
                          ))}
                        </div>
                      )}
                    </section>
                  );
                })}
              </div>
            ) : (
              <div className="health-packages-empty">
                <h3>No matching package found</h3>
                <p>Try another search term or choose a different category.</p>
                <button type="button" onClick={clearFilters}>
                  Clear Filters
                </button>
              </div>
            )}

            <div className="health-packages-price-note">
              Prices are indicative and subject to change. Please contact Excelcare Hospital for current package pricing and inclusions.
            </div>
          </div>
        </section>
      </main>

      {compareIds.length > 0 && (
        <div
          className="health-compare-bar"
          role="region"
          aria-label="Selected health packages for comparison"
        >
          <div className="health-compare-bar-copy">
            <strong>
              {compareIds.length === 1
                ? "1 package selected"
                : `${compareIds.length} packages selected`}
            </strong>
            <span>
              {compareIds.length < 2
                ? "Select one more package to compare"
                : "Comparison ready"}
            </span>
          </div>

          <div className="health-compare-bar-actions">
            <button type="button" className="health-compare-clear" onClick={clearComparison}>
              Clear
            </button>

            <button
              type="button"
              className="health-compare-open"
              onClick={() => setCompareOpen(true)}
              disabled={compareIds.length < 2}
            >
              Compare {compareIds.length > 1 ? compareIds.length : ""}
            </button>
          </div>
        </div>
      )}

      {compareOpen && selectedComparePackages.length >= 2 && (
        <div
          className="health-compare-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="health-compare-title"
          onClick={() => setCompareOpen(false)}
        >
          <div className="health-compare-modal" onClick={(event) => event.stopPropagation()}>
            <div className="health-compare-modal-head">
              <div>
                <span>Side-by-side</span>
                <h2 id="health-compare-title">Compare Health Packages</h2>
              </div>

              <button
                type="button"
                className="health-compare-close"
                onClick={() => setCompareOpen(false)}
                aria-label="Close comparison"
              >
                <IconClose size={18} />
              </button>
            </div>

            <div
              className="health-compare-grid"
              style={{
                gridTemplateColumns: `repeat(${selectedComparePackages.length}, minmax(0, 1fr))`,
              }}
            >
              {selectedComparePackages.map((pkg) => (
                <article className="health-compare-card" key={pkg.id}>
                  <span className="health-compare-category">{pkg.category}</span>

                  <h3>{pkg.title}</h3>
                  <strong className="health-compare-price">{pkg.price}</strong>

                  <div className="health-compare-stat">
                    <span>Total tests</span>
                    <b>{pkg.items.length}</b>
                  </div>

                  <div className="health-compare-inclusions">
                    <span>Key inclusions</span>
                    <ul>
                      {getCompareHighlights(pkg).map((item) => (
                        <li key={`${pkg.id}-${item}`}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    className="health-compare-remove"
                    onClick={() => toggleCompare(pkg.id)}
                  >
                    Remove
                  </button>
                </article>
              ))}
            </div>

            <p className="health-compare-note">
              This comparison shows key differences only. Use “View details” on
              each package for the full inclusions.
            </p>
          </div>
        </div>
      )}

      <style>{`
        .health-packages-page{
          --hp-teal:#0D8182;
          --hp-teal-dark:#086C6D;
          --hp-teal-deep:#075F60;
          --hp-teal-extra:#054544;
          --hp-gold:#D7B56D;
          --hp-gold-dark:#9B762F;
          --hp-gold-light:#EEDFB4;
          --hp-ivory:#FBF9F4;
          --hp-ivory-deep:#F3EFE5;
          --hp-text:#12302D;
          --hp-muted:#5C7875;
          --hp-border:rgba(13,129,130,.15);

          background:#ffffff;
          color:#0D8182;
          font-family:"DM Sans", sans-serif;
        }

        .health-packages-page *,
        .health-packages-page *::before,
        .health-packages-page *::after{
          box-sizing:border-box;
        }

        .health-packages-container{
          width:min(100% - 48px, 1240px);
          margin:0 auto;
        }

        .health-visually-hidden{
          position:absolute;
          width:1px;
          height:1px;
          padding:0;
          margin:-1px;
          overflow:hidden;
          clip:rect(0,0,0,0);
          white-space:nowrap;
          border:0;
        }

        .health-packages-page a:focus-visible,
        .health-packages-page button:focus-visible,
        .health-packages-page input:focus-visible{
          outline:2px solid var(--hp-gold-dark);
          outline-offset:2px;
        }

        @keyframes health-fade-in{
          from{ opacity:0; transform:translateY(-4px); }
          to{ opacity:1; transform:translateY(0); }
        }

        .health-fade-in{
          animation:health-fade-in .22s ease;
        }

        @media (prefers-reduced-motion:reduce){
          .health-packages-page *{
            animation-duration:.001s !important;
            transition-duration:.001s !important;
          }
        }

        /* =====================================
           HERO
           ===================================== */

        .health-packages-hero{
          position:relative;
          overflow:hidden;
          background:
            radial-gradient(560px 360px at 88% 8%, rgba(255,255,255,.12), transparent 68%),
            radial-gradient(520px 320px at 8% 100%, rgba(215,181,109,.18), transparent 70%),
            linear-gradient(125deg, var(--hp-teal-extra) 0%, var(--hp-teal-dark) 58%, var(--hp-teal) 100%);
          color:#ffffff;
        }

        .health-packages-hero::after{
          content:"";
          position:absolute;
          left:50%;
          bottom:0;
          width:min(1240px, calc(100% - 48px));
          height:3px;
          transform:translateX(-50%);
          background:linear-gradient(90deg, transparent, var(--hp-gold) 18%, var(--hp-gold-light) 50%, var(--hp-gold) 82%, transparent);
        }

        .health-packages-hero-grid{
          min-height:310px;
          padding:56px 0 60px;
          display:grid;
          grid-template-columns:minmax(0,1fr);
          align-items:center;
        }

        .health-packages-eyebrow{
          position:relative;
          display:inline-flex;
          padding-left:44px;
          color:var(--hp-gold-light);
          font-size:10px;
          font-weight:900;
          letter-spacing:1.6px;
          text-transform:uppercase;
        }

        .health-packages-eyebrow::before{
          content:"";
          position:absolute;
          left:0;
          top:50%;
          width:32px;
          height:1px;
          background:var(--hp-gold);
        }

        .health-packages-hero h1{
          max-width:800px;
          margin:17px 0 20px;
          font-family:"DM Serif Display", serif;
          font-size:clamp(38px, 4.4vw, 58px);
          line-height:1.04;
          font-weight:400;
        }

        .health-packages-hero h1 em{
          display:block;
          margin-top:6px;
          color:var(--hp-gold);
          font-weight:400;
        }

        .health-packages-hero p{
          max-width:660px;
          margin:0;
          color:rgba(255,255,255,.82);
          font-size:16px;
          line-height:1.75;
        }

        .health-packages-hero-actions{
          margin-top:28px;
          display:flex;
          gap:13px;
          flex-wrap:wrap;
        }

        .health-packages-primary-btn,
        .health-packages-outline-btn{
          min-height:52px;
          padding:0 23px;
          border-radius:999px;
          display:inline-flex;
          align-items:center;
          justify-content:center;
          text-decoration:none;
          font-size:13px;
          font-weight:900;
          transition:transform .2s ease, box-shadow .2s ease, background .2s ease;
        }

        .health-packages-primary-btn{
          background:var(--hp-gold);
          color:var(--hp-teal-extra);
          box-shadow:0 12px 28px rgba(0,0,0,.14);
        }

        .health-packages-primary-btn:hover{
          transform:translateY(-2px);
        }

        .health-packages-outline-btn{
          border:1px solid rgba(255,255,255,.32);
          background:rgba(255,255,255,.08);
          color:#ffffff;
        }

        .health-packages-outline-btn:hover{
          background:rgba(255,255,255,.15);
        }

        /* =====================================
           PAGE BODY
           ===================================== */

        .health-packages-list-section{
          padding:72px 0 96px;
          background:
            radial-gradient(560px 420px at 2% 10%, rgba(13,129,130,.05), transparent 68%),
            radial-gradient(520px 440px at 100% 92%, rgba(215,181,109,.10), transparent 68%),
            linear-gradient(180deg, var(--hp-ivory) 0%, var(--hp-ivory-deep) 100%);
        }

        /* =====================================
           SEARCH + FILTER
           ===================================== */

        .health-packages-toolbar{
          margin-bottom:36px;
          padding:20px;
          border:1px solid var(--hp-border);
          border-radius:20px;
          background:rgba(255,255,255,.9);
          box-shadow:0 10px 30px rgba(7,81,82,.055);
        }

        .health-packages-search{
          position:relative;
          height:54px;
          padding:0 46px 0 44px;
          border:1px solid rgba(13,129,130,.20);
          border-radius:14px;
          display:flex;
          align-items:center;
          background:#ffffff;
          color:#0D8182;
          transition:border-color .18s ease, box-shadow .18s ease;
        }

        .health-packages-search:focus-within{
          border-color:#0D8182;
          box-shadow:0 0 0 4px rgba(13,129,130,.08);
        }

        .health-packages-search-icon{
          position:absolute;
          left:15px;
          display:flex;
          color:var(--hp-muted);
        }

        .health-packages-search input{
          width:100%;
          border:0;
          outline:0;
          background:transparent;
          color:#0b4f50;
          font:inherit;
          font-size:14px;
        }

        .health-packages-search input::-webkit-search-cancel-button{
          display:none;
        }

        .health-packages-search-clear{
          position:absolute;
          right:10px;
          width:26px;
          height:26px;
          display:grid;
          place-items:center;
          border:0;
          border-radius:50%;
          background:rgba(13,129,130,.08);
          color:#0D8182;
          cursor:pointer;
        }

        .health-packages-search-clear:hover{
          background:rgba(13,129,130,.16);
        }

        .health-packages-filter-nav{
          position:relative;
          display:grid;
          grid-template-columns:40px minmax(0,1fr) 40px;
          align-items:center;
          gap:8px;
          margin-top:14px;
        }

        .health-packages-filter-row{
          display:flex;
          gap:9px;
          overflow-x:auto;
          scroll-behavior:smooth;
          scrollbar-width:none;
          padding-bottom:2px;
        }

        .health-packages-filter-row::-webkit-scrollbar{
          display:none;
        }

        .health-packages-filter-row button{
          flex:0 0 auto;
          min-height:40px;
          padding:0 15px;
          border:1px solid rgba(13,129,130,.18);
          border-radius:999px;
          background:rgba(13,129,130,.05);
          color:#4b7378;
          font:inherit;
          font-size:12px;
          font-weight:800;
          cursor:pointer;
          display:inline-flex;
          align-items:center;
          gap:7px;
          transition:background .2s ease, border-color .2s ease, color .2s ease, transform .2s ease;
        }

        .health-packages-filter-row button:hover{
          transform:translateY(-1px);
          background:rgba(13,129,130,.10);
          border-color:rgba(13,129,130,.30);
          color:#0D8182;
        }

        .health-packages-filter-row button.active{
          background:#0D8182;
          border-color:#0D8182;
          color:#ffffff;
          box-shadow:0 9px 22px rgba(13,129,130,.18);
        }

        .health-packages-filter-count{
          min-width:20px;
          height:20px;
          padding:0 5px;
          display:inline-grid;
          place-items:center;
          border-radius:999px;
          background:rgba(13,129,130,.10);
          color:#4b7378;
          font-size:10px;
          font-weight:900;
        }

        .health-packages-filter-row button.active .health-packages-filter-count{
          background:rgba(255,255,255,.22);
          color:#ffffff;
        }

        .health-packages-filter-arrow{
          width:40px;
          height:40px;
          display:grid;
          place-items:center;
          flex:0 0 40px;
          border:1px solid rgba(13,129,130,.20);
          border-radius:50%;
          background:#ffffff;
          color:#0D8182;
          cursor:pointer;
          box-shadow:0 7px 18px rgba(13,129,130,.08);
          transition:background .2s ease, color .2s ease, transform .2s ease, border-color .2s ease;
        }

        .health-packages-filter-arrow:hover{
          transform:translateY(-1px);
          background:#0D8182;
          border-color:#0D8182;
          color:#ffffff;
        }

        /* =====================================
           DIRECTORY HEADING
           ===================================== */

        .health-directory-heading{
          display:flex;
          align-items:flex-end;
          justify-content:space-between;
          gap:24px;
          margin:0 0 22px;
          padding:0 0 18px;
          border-bottom:1px solid var(--hp-border);
        }

        .health-directory-heading > div{
          max-width:720px;
        }

        .health-directory-heading > div > span{
          position:relative;
          display:inline-flex;
          padding-left:42px;
          color:var(--hp-teal-deep);
          font-size:10px;
          font-weight:900;
          letter-spacing:1.5px;
          text-transform:uppercase;
        }

        .health-directory-heading > div > span::before{
          content:"";
          position:absolute;
          left:0;
          top:50%;
          width:30px;
          height:1px;
          background:var(--hp-gold);
        }

        .health-directory-heading h2{
          margin:8px 0 7px;
          color:#0D8182;
          font-family:"DM Serif Display", serif;
          font-size:clamp(30px, 3vw, 42px);
          line-height:1.08;
          font-weight:400;
        }

        .health-directory-heading p{
          margin:0;
          color:var(--hp-muted);
          font-size:14px;
          line-height:1.6;
        }

        .health-directory-heading > strong{
          width:54px;
          height:54px;
          flex:0 0 54px;
          display:grid;
          place-items:center;
          border-radius:50%;
          background:#ffffff;
          border:1px solid rgba(215,181,109,.55);
          color:var(--hp-gold-dark);
          font-family:"DM Serif Display", serif;
          font-size:20px;
          box-shadow:0 8px 20px rgba(7,81,82,.06);
        }

        /* =====================================
           DIRECTORY LIST / ACCORDION
           ===================================== */

        .health-directory-list{
          overflow:hidden;
          border:1px solid var(--hp-border);
          border-radius:20px;
          background:#ffffff;
          box-shadow:0 12px 34px rgba(7,81,82,.07);
        }

        .health-directory-group + .health-directory-group{
          border-top:1px solid rgba(13,129,130,.10);
        }

        .health-directory-group-head{
          width:100%;
          min-height:76px;
          display:grid;
          grid-template-columns:44px minmax(0,1fr) 34px;
          align-items:center;
          gap:14px;
          padding:14px 20px;
          border:0;
          background:#ffffff;
          color:var(--hp-text);
          text-align:left;
          cursor:pointer;
          transition:background .18s ease;
        }

        .health-directory-group-head:hover,
        .health-directory-group.is-open > .health-directory-group-head{
          background:#FBFDFC;
        }

        .health-directory-icon{
          width:38px;
          height:38px;
          display:grid;
          place-items:center;
          border-radius:11px;
          background:#E8F5F3;
          color:#0D8182;
          font-size:17px;
          font-weight:700;
          box-shadow:inset 0 0 0 1px rgba(13,129,130,.07);
        }

        .health-directory-icon svg{
          width:19px;
          height:19px;
          display:block;
        }

        .health-directory-group-copy{
          min-width:0;
        }

        .health-directory-group-copy strong{
          display:block;
          color:var(--hp-teal-deep);
          font-family:"DM Serif Display", serif;
          font-size:21px;
          line-height:1.16;
          font-weight:400;
        }

        .health-directory-group-copy small{
          display:block;
          margin-top:3px;
          color:var(--hp-muted);
          font-size:12.5px;
          font-weight:700;
        }

        .health-directory-chevron{
          width:30px;
          height:30px;
          display:grid;
          place-items:center;
          border-radius:50%;
          background:#E8F5F3;
          color:#0D8182;
          transition:transform .22s ease;
        }

        .health-directory-chevron.is-open{
          transform:rotate(180deg);
        }

        .health-directory-group-body{
          padding:4px 18px 16px 66px;
          background:linear-gradient(180deg, #FBFDFC, #F7FBFA);
        }

        .health-directory-package{
          border-top:1px solid rgba(13,129,130,.10);
        }

        .health-directory-package:first-child{
          border-top:0;
        }

        .health-directory-package-main{
          min-height:70px;
          display:flex;
          align-items:center;
          justify-content:space-between;
          gap:18px;
          padding:14px 0;
        }

        .health-directory-package-copy{
          min-width:0;
          display:flex;
          flex-wrap:wrap;
          align-items:baseline;
          gap:3px 12px;
        }

        .health-directory-package-copy strong{
          color:var(--hp-text);
          font-size:16px;
          line-height:1.35;
          font-weight:800;
        }

        .health-directory-package-price{
          color:var(--hp-gold-dark);
          font-size:14px;
          font-weight:800;
        }

        .health-directory-package-count{
          width:100%;
          color:var(--hp-muted);
          font-size:11.5px;
          font-weight:700;
        }

        .health-directory-package-actions{
          display:flex;
          align-items:center;
          gap:8px;
          flex:0 0 auto;
        }

        .health-directory-compare,
        .health-directory-view{
          min-height:36px;
          display:inline-flex;
          align-items:center;
          justify-content:center;
          gap:7px;
          padding:0 12px;
          border-radius:999px;
          border:1px solid rgba(13,129,130,.16);
          background:#ffffff;
          color:var(--hp-teal-deep);
          font:800 12px "DM Sans", sans-serif;
          cursor:pointer;
          transition:background .18s ease, border-color .18s ease, transform .18s ease;
        }

        .health-directory-compare{
          background:#E8F5F3;
        }

        .health-directory-compare:hover:not(:disabled),
        .health-directory-view:hover{
          transform:translateY(-1px);
        }

        .health-directory-compare.is-selected{
          border-color:var(--hp-gold);
          background:var(--hp-gold);
          color:var(--hp-teal-extra);
        }

        .health-directory-compare:disabled{
          opacity:.5;
          cursor:not-allowed;
          transform:none;
        }

        .health-directory-view b{
          width:20px;
          height:20px;
          display:grid;
          place-items:center;
          border-radius:50%;
          background:#E8F5F3;
          color:#0D8182;
          transition:transform .2s ease;
        }

        .health-directory-view b.is-open{
          transform:rotate(180deg);
        }

        /* ---------- Complete Test List ---------- */

        .health-directory-package-details{
          padding:4px 0 20px;
        }

        .health-directory-package-details-head{
          display:flex;
          align-items:center;
          gap:11px;
          margin-bottom:14px;
          padding-bottom:14px;
          border-bottom:1px solid rgba(13,129,130,.14);
        }

        .health-directory-package-details-icon{
          width:36px;
          height:36px;
          flex:0 0 36px;
          display:grid;
          place-items:center;
          border-radius:50%;
          background:linear-gradient(145deg, var(--hp-teal), var(--hp-teal-dark));
          color:#ffffff;
        }

        .health-directory-package-details-title{
          color:#0D8182;
          font-size:12.5px;
          font-weight:900;
          letter-spacing:.5px;
          text-transform:uppercase;
        }

        .health-directory-package-details-sub{
          margin-top:2px;
          color:var(--hp-muted);
          font-size:11.5px;
          font-weight:700;
        }

        .health-directory-package-details ul{
          margin:0;
          padding:0;
          list-style:none;
          display:grid;
          grid-template-columns:repeat(2, minmax(0,1fr));
          gap:2px 24px;
        }

        .health-directory-package-details li{
          display:flex;
          align-items:flex-start;
          gap:10px;
          padding:9px 6px;
          border-radius:10px;
          color:#3C5B57;
          font-size:13px;
          line-height:1.5;
          transition:background .15s ease;
        }

        .health-directory-package-details li:hover{
          background:rgba(13,129,130,.06);
        }

        .health-check-dot{
          width:18px;
          height:18px;
          flex:0 0 18px;
          margin-top:1px;
          display:grid;
          place-items:center;
          border-radius:50%;
          background:rgba(13,129,130,.12);
          color:#0D8182;
        }

        /* =====================================
           EMPTY STATE
           ===================================== */

        .health-packages-empty{
          padding:60px 24px;
          border:1px dashed rgba(13,129,130,.28);
          border-radius:20px;
          background:#ffffff;
          text-align:center;
          color:#4b7378;
        }

        .health-packages-empty h3{
          margin:0 0 8px;
          color:#0D8182;
          font-family:"DM Serif Display", serif;
          font-size:26px;
          font-weight:400;
        }

        .health-packages-empty p{
          margin:0;
        }

        .health-packages-empty button{
          min-height:43px;
          margin-top:18px;
          padding:0 18px;
          border:0;
          border-radius:999px;
          background:#0D8182;
          color:#ffffff;
          font:inherit;
          font-size:12px;
          font-weight:900;
          cursor:pointer;
        }

        /* =====================================
           COMPARISON BAR + MODAL
           ===================================== */

        .health-compare-bar{
          position:fixed;
          z-index:9998;
          left:50%;
          bottom:18px;
          transform:translateX(-50%);
          width:min(600px, calc(100% - 30px));
          min-height:66px;
          padding:10px 12px 10px 16px;
          border:1px solid rgba(215,181,109,.24);
          border-radius:18px;
          background:linear-gradient(112deg, var(--hp-teal-extra), var(--hp-teal-dark) 54%, var(--hp-teal));
          box-shadow:0 18px 50px rgba(3,56,61,.30);
          display:flex;
          align-items:center;
          justify-content:space-between;
          gap:14px;
          color:#ffffff;
        }

        .health-compare-bar-copy{
          min-width:0;
          display:grid;
          gap:2px;
        }

        .health-compare-bar-copy strong{
          color:#ffffff;
          font-size:13px;
          font-weight:900;
        }

        .health-compare-bar-copy span{
          color:rgba(255,255,255,.72);
          font-size:10.5px;
          line-height:1.3;
        }

        .health-compare-bar-actions{
          display:flex;
          align-items:center;
          gap:8px;
          flex:0 0 auto;
        }

        .health-compare-clear,
        .health-compare-open{
          min-height:38px;
          padding:0 14px;
          border-radius:999px;
          font:inherit;
          font-size:11px;
          font-weight:900;
          cursor:pointer;
        }

        .health-compare-clear{
          border:0;
          background:transparent;
          color:rgba(255,255,255,.80);
        }

        .health-compare-open{
          border:1px solid var(--hp-gold);
          background:var(--hp-gold);
          color:var(--hp-teal-extra);
        }

        .health-compare-open:disabled{
          opacity:.45;
          cursor:not-allowed;
        }

        .health-compare-overlay{
          position:fixed;
          z-index:9999;
          inset:0;
          padding:24px;
          background:rgba(3,56,61,.52);
          backdrop-filter:blur(6px);
          -webkit-backdrop-filter:blur(6px);
          display:grid;
          place-items:center;
        }

        .health-compare-modal{
          width:min(940px, 100%);
          max-height:84vh;
          overflow-y:auto;
          overflow-x:hidden;
          padding:22px;
          border:1px solid var(--hp-border);
          border-radius:24px;
          background:var(--hp-ivory);
          box-shadow:0 30px 90px rgba(3,56,61,.28);
        }

        .health-compare-modal-head{
          display:flex;
          align-items:center;
          justify-content:space-between;
          gap:18px;
          padding-bottom:15px;
          margin-bottom:16px;
          border-bottom:1px solid rgba(13,129,130,.12);
        }

        .health-compare-modal-head > div{
          min-width:0;
        }

        .health-compare-modal-head span{
          display:block;
          margin-bottom:4px;
          color:#0D8182;
          font-size:9px;
          font-weight:900;
          letter-spacing:1.4px;
          text-transform:uppercase;
        }

        .health-compare-modal-head h2{
          margin:0;
          color:#075f60;
          font-family:"DM Serif Display", serif;
          font-size:30px;
          line-height:1.1;
          font-weight:400;
        }

        .health-compare-close{
          width:38px;
          height:38px;
          flex:0 0 38px;
          display:grid;
          place-items:center;
          border:1px solid rgba(13,129,130,.16);
          border-radius:50%;
          background:#f2f8f7;
          color:#075f60;
          cursor:pointer;
        }

        .health-compare-grid{
          display:grid;
          gap:14px;
          padding:2px 4px;
        }

        .health-compare-card{
          min-width:0;
          padding:19px;
          border:1px solid rgba(13,129,130,.14);
          border-radius:18px;
          background:linear-gradient(180deg, #fff 0%, #f8fbfa 100%);
          box-shadow:0 10px 26px rgba(7,81,82,.05);
          display:flex;
          flex-direction:column;
        }

        .health-compare-category{
          color:#0D8182;
          font-size:11px;
          font-weight:900;
          letter-spacing:1px;
          text-transform:uppercase;
        }

        .health-compare-card h3{
          margin:7px 0 9px;
          color:#075f60;
          font-family:"DM Serif Display", serif;
          font-size:24px;
          line-height:1.14;
          font-weight:400;
        }

        .health-compare-price{
          color:#9b762f;
          font-size:17px;
          line-height:1.35;
          font-weight:900;
        }

        .health-compare-stat{
          margin-top:14px;
          padding:10px 12px;
          border-radius:12px;
          background:rgba(13,129,130,.07);
          display:flex;
          align-items:center;
          justify-content:space-between;
          gap:8px;
        }

        .health-compare-stat span{
          color:#5c7875;
          font-size:12px;
          font-weight:800;
        }

        .health-compare-stat b{
          color:#075f60;
          font-size:17px;
        }

        .health-compare-inclusions{
          margin-top:14px;
          flex:1;
        }

        .health-compare-inclusions > span{
          display:block;
          margin-bottom:8px;
          color:#5c7875;
          font-size:11px;
          font-weight:900;
          letter-spacing:.8px;
          text-transform:uppercase;
        }

        .health-compare-inclusions ul{
          margin:0;
          padding:0;
          list-style:none;
          display:grid;
          gap:7px;
        }

        .health-compare-inclusions li{
          position:relative;
          padding-left:15px;
          color:#385b58;
          font-size:13.5px;
          line-height:1.45;
        }

        .health-compare-inclusions li::before{
          content:"";
          position:absolute;
          left:0;
          top:.6em;
          width:5px;
          height:5px;
          border-radius:50%;
          background:var(--hp-gold);
        }

        .health-compare-remove{
          margin-top:15px;
          min-height:36px;
          border:1px solid rgba(13,129,130,.14);
          border-radius:999px;
          background:transparent;
          color:#075f60;
          font:inherit;
          font-size:12px;
          font-weight:900;
          cursor:pointer;
        }

        .health-compare-note{
          margin:14px 0 0;
          color:#5c7875;
          font-size:12px;
          line-height:1.55;
          text-align:center;
        }

        /* =====================================
           TABLET
           ===================================== */

        @media (max-width:900px){
          .health-packages-hero-grid{
            grid-template-columns:1fr;
          }
        }

        /* =====================================
           MOBILE
           ===================================== */

        @media (max-width:760px){
          .health-packages-hero{
            display:none;
          }

          .health-packages-list-section{
            padding:24px 0 72px;
          }

          .health-packages-container{
            width:min(100% - 34px, 1240px);
          }

          .health-packages-toolbar{
            margin-bottom:24px;
            padding:14px;
            border-radius:16px;
          }

          .health-packages-search{
            height:50px;
          }

          .health-packages-search input{
            font-size:16px;
          }

          .health-packages-filter-nav{
            grid-template-columns:34px minmax(0,1fr) 34px;
            gap:6px;
          }

          .health-packages-filter-arrow{
            width:34px;
            height:34px;
          }

          .health-packages-filter-row button{
            min-height:38px;
            padding:0 13px;
            font-size:12px;
          }

          .health-directory-heading{
            display:block;
            margin-bottom:18px;
          }

          .health-directory-heading h2{
            font-size:30px;
          }

          .health-directory-heading > strong{
            display:none;
          }

          .health-directory-list{
            border-radius:18px;
          }

          .health-directory-group-head{
            min-height:66px;
            grid-template-columns:36px minmax(0,1fr) 28px;
            gap:11px;
            padding:12px 14px;
          }

          .health-directory-icon{
            width:34px;
            height:34px;
            border-radius:10px;
            font-size:15px;
          }

          .health-directory-icon svg{
            width:17px;
            height:17px;
          }

          .health-directory-group-copy strong{
            font-size:18px;
          }

          .health-directory-group-body{
            padding:2px 14px 12px 50px;
          }

          .health-directory-package-main{
            min-height:0;
            display:block;
            padding:13px 0;
          }

          .health-directory-package-copy strong{
            font-size:16px;
          }

          .health-directory-package-actions{
            margin-top:10px;
            display:grid;
            grid-template-columns:1fr 1fr;
            gap:7px;
          }

          .health-directory-compare,
          .health-directory-view{
            width:100%;
            min-height:42px;
            padding:0 10px;
            font-size:13px;
          }

          .health-directory-package-details ul{
            grid-template-columns:1fr;
            gap:2px;
          }

          .health-directory-package-details li{
            font-size:14px;
          }

          .health-compare-bar{
            bottom:10px;
            min-height:58px;
            padding:8px 9px 8px 12px;
            border-radius:15px;
          }

          .health-compare-overlay{
            padding:8px;
          }

          .health-compare-modal{
            width:min(calc(100vw - 16px), 590px);
            max-height:82dvh;
            padding:15px 12px 18px;
            border-radius:22px;
          }

          .health-compare-modal-head{
            position:sticky;
            top:0;
            z-index:4;
            margin:-3px -2px 10px;
            padding:3px 4px 11px;
            background:rgba(255,255,255,.97);
            backdrop-filter:blur(10px);
            -webkit-backdrop-filter:blur(10px);
          }

          .health-compare-modal-head h2{
            font-size:22px;
          }

          .health-compare-close{
            width:34px;
            height:34px;
            flex-basis:34px;
          }

          /* Fixed: symmetric padding + single-axis overflow so card corners
             and shadows never get clipped mid-scroll on mobile. */
          .health-compare-grid{
            grid-template-columns:none !important;
            grid-auto-flow:column;
            grid-auto-columns:calc((100vw - 66px) / 2);
            gap:10px;
            overflow-x:auto;
            overflow-y:visible;
            padding:6px 6px 10px;
            margin:0 -2px;
            scroll-padding-inline:6px;
            scroll-snap-type:x proximity;
            -webkit-overflow-scrolling:touch;
            overscroll-behavior-x:contain;
            scrollbar-width:none;
          }

          .health-compare-grid::-webkit-scrollbar{
            display:none;
          }

          .health-compare-card{
            scroll-snap-align:start;
            padding:14px 12px 12px;
            border-radius:16px;
          }

          .health-compare-card h3{
            font-size:18px;
            line-height:1.15;
          }

          .health-compare-price{
            font-size:14px;
            overflow-wrap:anywhere;
          }

          .health-compare-stat{
            margin-top:11px;
            padding:8px 10px;
          }

          .health-compare-inclusions{
            margin-top:11px;
          }

          .health-compare-inclusions li{
            font-size:12px;
          }

          .health-compare-remove{
            min-height:34px;
            margin-top:12px;
            font-size:11px;
          }

          .health-compare-note{
            margin-top:11px;
            font-size:11px;
          }
        }

        /* =========================================================
           FINAL MOBILE COMPARISON READABILITY
           Keep test names on one line WITHOUT reducing text size.
           Cards become wider and the comparison scrolls horizontally.
           ========================================================= */
        @media (max-width:760px){

          .health-compare-modal{
            width:min(96vw, 720px)!important;
            max-width:96vw!important;
            overflow:hidden!important;
          }

          .health-compare-grid{
            display:grid!important;
            grid-template-columns:none!important;
            grid-auto-flow:column!important;
            grid-auto-columns:280px!important;
            gap:12px!important;
            overflow-x:auto!important;
            overflow-y:hidden!important;
            padding:2px 4px 10px!important;
            scroll-snap-type:x mandatory!important;
            -webkit-overflow-scrolling:touch!important;
            scrollbar-width:thin!important;
          }

          .health-compare-card{
            min-width:280px!important;
            width:280px!important;
            scroll-snap-align:start!important;
          }

          .health-compare-inclusions ul{
            gap:8px!important;
          }

          .health-compare-inclusions li{
            white-space:nowrap!important;
            overflow:visible!important;
            text-overflow:clip!important;
            font-size:13.5px!important;
            line-height:1.45!important;
          }
        }

        @media (max-width:390px){
          .health-compare-grid{
            grid-auto-columns:270px!important;
          }

          .health-compare-card{
            min-width:270px!important;
            width:270px!important;
          }

          .health-compare-inclusions li{
            font-size:13.5px!important;
          }
        }


        /* =========================================================
           FINAL MOBILE COMPARISON — TWO CARDS IN ONE GLANCE
           No horizontal scroll. Keep text size unchanged.
           ========================================================= */
        @media (max-width:760px){

          .health-compare-modal{
            width:96vw!important;
            max-width:96vw!important;
            padding-left:10px!important;
            padding-right:10px!important;
          }

          .health-compare-grid{
            display:grid!important;
            grid-template-columns:repeat(2,minmax(0,1fr))!important;
            grid-auto-flow:row!important;
            grid-auto-columns:auto!important;
            gap:8px!important;
            overflow:visible!important;
            padding:0!important;
            scroll-snap-type:none!important;
          }

          .health-compare-card{
            width:auto!important;
            min-width:0!important;
            max-width:none!important;
            padding:12px 10px 10px!important;
            scroll-snap-align:none!important;
          }

          .health-compare-category{
            font-size:12px!important;
            line-height:1.35!important;
          }

          .health-compare-card h3{
            font-size:17px!important;
            line-height:1.15!important;
            margin-bottom:5px!important;
          }

          .health-compare-price{
            font-size:15px!important;
            line-height:1.25!important;
          }

          .health-compare-stat{
            margin-top:8px!important;
            padding:7px 8px!important;
          }

          .health-compare-stat span{
            font-size:12px!important;
          }

          .health-compare-stat b{
            font-size:15px!important;
          }

          .health-compare-inclusions{
            margin-top:9px!important;
          }

          .health-compare-inclusions > span{
            margin-bottom:5px!important;
            font-size:12px!important;
            line-height:1.35!important;
          }

          .health-compare-inclusions ul{
            gap:5px!important;
          }

          .health-compare-inclusions li{
            white-space:nowrap!important;
            overflow:visible!important;
            text-overflow:clip!important;
            font-size:13.5px!important;
            line-height:1.35!important;
            letter-spacing:-.15px!important;
          }

          .health-compare-remove{
            min-height:34px!important;
            margin-top:9px!important;
            font-size:12px!important;
          }

          .health-compare-note{
            margin-top:8px!important;
            font-size:11.5px!important;
            line-height:1.4!important;
          }
        }

        @media (max-width:390px){
          .health-compare-modal{
            width:98vw!important;
            max-width:98vw!important;
            padding-left:6px!important;
            padding-right:6px!important;
          }

          .health-compare-grid{
            gap:6px!important;
          }

          .health-compare-card{
            padding:10px 8px 9px!important;
          }

          .health-compare-card h3{
            font-size:16px!important;
          }

          .health-compare-inclusions li{
            font-size:13.5px!important;
            letter-spacing:-.25px!important;
          }
        }


        /* =========================================================
           FINAL MOBILE COMPARE FIX — TWO CARDS, NO CUT-OFF
           Keep both packages visible in one screen.
           Text stays readable; long test names wrap safely inside each card.
           ========================================================= */
        @media (max-width:760px){

          .health-compare-overlay{
            padding:8px!important;
            overflow-y:auto!important;
          }

          .health-compare-modal{
            width:100%!important;
            max-width:100%!important;
            margin:0!important;
            padding:10px!important;
            overflow:visible!important;
            border-radius:16px!important;
          }

          .health-compare-modal-head{
            gap:8px!important;
            margin-bottom:8px!important;
          }

          .health-compare-modal-head h2{
            font-size:20px!important;
            line-height:1.1!important;
          }

          .health-compare-grid{
            display:grid!important;
            grid-template-columns:repeat(2,minmax(0,1fr))!important;
            gap:8px!important;
            width:100%!important;
            min-width:0!important;
            overflow:visible!important;
          }

          .health-compare-card{
            width:100%!important;
            min-width:0!important;
            max-width:none!important;
            overflow:hidden!important;
            padding:11px 9px 10px!important;
            border-radius:14px!important;
          }

          .health-compare-card h3{
            margin:4px 0 5px!important;
            font-size:16px!important;
            line-height:1.15!important;
            overflow-wrap:anywhere!important;
          }

          .health-compare-category{
            display:block!important;
            font-size:11px!important;
            line-height:1.25!important;
            letter-spacing:.7px!important;
            overflow-wrap:anywhere!important;
          }

          .health-compare-price{
            display:block!important;
            max-width:100%!important;
            font-size:14px!important;
            line-height:1.22!important;
            white-space:normal!important;
            overflow-wrap:anywhere!important;
          }

          .health-compare-stat{
            margin-top:7px!important;
            padding:7px 8px!important;
            border-radius:10px!important;
          }

          .health-compare-stat span{
            font-size:11px!important;
          }

          .health-compare-stat b{
            font-size:14px!important;
          }

          .health-compare-inclusions{
            min-width:0!important;
            margin-top:8px!important;
          }

          .health-compare-inclusions > span{
            display:block!important;
            margin-bottom:5px!important;
            font-size:11px!important;
            line-height:1.3!important;
          }

          .health-compare-inclusions ul{
            display:grid!important;
            gap:4px!important;
            margin:0!important;
            padding-left:14px!important;
            min-width:0!important;
          }

          .health-compare-inclusions li{
            min-width:0!important;
            max-width:100%!important;
            white-space:normal!important;
            overflow-wrap:anywhere!important;
            word-break:normal!important;
            font-size:13.5px!important;
            line-height:1.32!important;
            letter-spacing:-.1px!important;
          }

          .health-compare-remove{
            width:100%!important;
            min-height:34px!important;
            margin-top:8px!important;
            padding:0 8px!important;
            font-size:12px!important;
          }

          .health-compare-note{
            max-width:100%!important;
            margin:8px 2px 0!important;
            font-size:11px!important;
            line-height:1.35!important;
            text-align:center!important;
          }
        }

        @media (max-width:390px){
          .health-compare-overlay{
            padding:4px!important;
          }

          .health-compare-modal{
            padding:7px!important;
          }

          .health-compare-grid{
            gap:6px!important;
          }

          .health-compare-card{
            padding:9px 7px 8px!important;
          }

          .health-compare-card h3{
            font-size:15px!important;
          }

          .health-compare-price{
            font-size:13.5px!important;
          }

          .health-compare-inclusions li{
            font-size:13px!important;
            line-height:1.3!important;
          }
        }


        /* =========================================================
           FINAL POLISH — MOBILE COMPARISON CARDS
           Cleaner hierarchy, aligned spacing, premium look.
           Keeps both cards visible side-by-side.
           ========================================================= */
        @media (max-width:760px){

          .health-compare-overlay{
            padding:10px!important;
            background:rgba(4,57,59,.76)!important;
            backdrop-filter:blur(5px)!important;
          }

          .health-compare-modal{
            width:100%!important;
            max-width:100%!important;
            padding:12px!important;
            border-radius:18px!important;
            background:linear-gradient(180deg,#F8FCFB 0%,#EEF7F5 100%)!important;
            border:1px solid rgba(255,255,255,.48)!important;
            box-shadow:0 24px 60px rgba(2,45,47,.28)!important;
          }

          .health-compare-modal-head{
            margin-bottom:10px!important;
            padding:0 2px 8px!important;
            border-bottom:1px solid rgba(13,129,130,.12)!important;
          }

          .health-compare-grid{
            grid-template-columns:repeat(2,minmax(0,1fr))!important;
            gap:8px!important;
            align-items:stretch!important;
          }

          .health-compare-card{
            position:relative!important;
            display:flex!important;
            flex-direction:column!important;
            min-width:0!important;
            padding:12px 10px 11px!important;
            border:1px solid rgba(13,129,130,.15)!important;
            border-top:3px solid #D7B56D!important;
            border-radius:15px!important;
            background:#fff!important;
            box-shadow:0 8px 22px rgba(7,81,82,.08)!important;
            overflow:hidden!important;
          }

          .health-compare-card::after{
            content:"";
            position:absolute;
            top:0;
            right:0;
            width:48px;
            height:48px;
            background:radial-gradient(circle at top right,rgba(13,129,130,.07),transparent 68%);
            pointer-events:none;
          }

          .health-compare-category{
            min-height:28px!important;
            display:flex!important;
            align-items:flex-start!important;
            margin:0 0 5px!important;
            color:#0D8182!important;
            font-size:11px!important;
            line-height:1.2!important;
            font-weight:900!important;
            letter-spacing:.75px!important;
            text-transform:uppercase!important;
          }

          .health-compare-card h3{
            min-height:38px!important;
            margin:0 0 6px!important;
            color:#075F60!important;
            font-family:"DM Serif Display",Georgia,serif!important;
            font-size:16px!important;
            line-height:1.12!important;
            font-weight:400!important;
          }

          .health-compare-price{
            min-height:36px!important;
            display:flex!important;
            align-items:flex-start!important;
            margin:0!important;
            color:#9B762F!important;
            font-size:14px!important;
            line-height:1.18!important;
            font-weight:900!important;
          }

          .health-compare-stat{
            min-height:44px!important;
            margin:7px 0 0!important;
            padding:8px 9px!important;
            display:flex!important;
            align-items:center!important;
            justify-content:space-between!important;
            gap:8px!important;
            border:1px solid rgba(13,129,130,.08)!important;
            border-radius:11px!important;
            background:#EEF7F5!important;
          }

          .health-compare-stat span{
            color:#5C7875!important;
            font-size:11px!important;
            font-weight:800!important;
          }

          .health-compare-stat b{
            color:#075F60!important;
            font-size:15px!important;
            line-height:1!important;
          }

          .health-compare-inclusions{
            flex:1 1 auto!important;
            margin-top:9px!important;
            padding-top:8px!important;
            border-top:1px solid rgba(13,129,130,.10)!important;
          }

          .health-compare-inclusions > span{
            display:block!important;
            margin-bottom:7px!important;
            color:#5C7875!important;
            font-size:11px!important;
            line-height:1.2!important;
            font-weight:900!important;
            letter-spacing:.55px!important;
            text-transform:uppercase!important;
          }

          .health-compare-inclusions ul{
            display:grid!important;
            gap:5px!important;
            margin:0!important;
            padding:0!important;
            list-style:none!important;
          }

          .health-compare-inclusions li{
            position:relative!important;
            min-width:0!important;
            padding-left:12px!important;
            color:#4C6966!important;
            font-size:13.5px!important;
            line-height:1.3!important;
            font-weight:500!important;
            white-space:normal!important;
            overflow-wrap:anywhere!important;
          }

          .health-compare-inclusions li::before{
            content:"";
            position:absolute;
            left:0;
            top:.52em;
            width:5px;
            height:5px;
            border-radius:50%;
            background:#D7B56D;
            box-shadow:0 0 0 2px rgba(215,181,109,.14);
          }

          .health-compare-remove{
            width:100%!important;
            min-height:34px!important;
            margin-top:10px!important;
            border-radius:999px!important;
            border:1px solid rgba(13,129,130,.18)!important;
            background:#fff!important;
            color:#075F60!important;
            font-size:12px!important;
            font-weight:800!important;
          }

          .health-compare-remove:hover{
            background:#E8F5F3!important;
          }

          .health-compare-note{
            margin:9px 2px 0!important;
            padding-top:8px!important;
            border-top:1px solid rgba(13,129,130,.10)!important;
            color:#67817D!important;
            font-size:11px!important;
            line-height:1.4!important;
            text-align:center!important;
          }
        }

        @media (max-width:390px){
          .health-compare-overlay{
            padding:6px!important;
          }

          .health-compare-modal{
            padding:8px!important;
          }

          .health-compare-grid{
            gap:6px!important;
          }

          .health-compare-card{
            padding:10px 8px 9px!important;
            border-radius:13px!important;
          }

          .health-compare-category{
            min-height:26px!important;
            font-size:10.5px!important;
          }

          .health-compare-card h3{
            min-height:36px!important;
            font-size:15px!important;
          }

          .health-compare-price{
            min-height:34px!important;
            font-size:13.5px!important;
          }

          .health-compare-inclusions li{
            font-size:13px!important;
          }
        }


        .health-packages-price-note{
          max-width:980px;
          margin:28px auto 0;
          padding:12px 16px 0;
          border-top:1px solid rgba(13,129,130,.14);
          color:#6B817E;
          font-size:13px;
          line-height:1.55;
          text-align:center;
        }

        @media(max-width:760px){
          .health-packages-price-note{
            margin-top:22px;
            padding:11px 8px 0;
            font-size:12.5px;
            line-height:1.5;
          }
        }


        /* =========================================================
           CATEGORY FILTER — DROPDOWN
           Replaces horizontal scrolling category pills.
           ========================================================= */
        .health-packages-category-select-wrap{
          margin-top:14px;
        }

        .health-packages-category-select-wrap label{
          display:block;
          margin-bottom:7px;
          color:var(--hp-teal-deep);
          font-size:13px;
          line-height:1.4;
          font-weight:800;
        }

        .health-packages-category-select-shell{
          position:relative;
        }

        .health-packages-category-select-shell select{
          width:100%;
          min-height:48px;
          padding:0 44px 0 15px;
          border:1px solid rgba(13,129,130,.20);
          border-radius:13px;
          background:#ffffff;
          color:var(--hp-teal-deep);
          font-family:"DM Sans",sans-serif;
          font-size:15px;
          line-height:1.4;
          font-weight:700;
          appearance:none;
          -webkit-appearance:none;
          cursor:pointer;
          outline:none;
          transition:border-color .18s ease, box-shadow .18s ease;
        }

        .health-packages-category-select-shell select:focus{
          border-color:#0D8182;
          box-shadow:0 0 0 4px rgba(13,129,130,.08);
        }

        .health-packages-category-select-icon{
          position:absolute;
          top:50%;
          right:14px;
          width:28px;
          height:28px;
          transform:translateY(-50%);
          display:grid;
          place-items:center;
          border-radius:50%;
          background:#E8F5F3;
          color:#0D8182;
          pointer-events:none;
        }

        @media(max-width:760px){
          .health-packages-category-select-wrap{
            margin-top:12px;
          }

          .health-packages-category-select-wrap label{
            font-size:13px;
          }

          .health-packages-category-select-shell select{
            min-height:46px;
            font-size:15px;
            border-radius:12px;
          }
        }


        /* =========================================================
           FINAL READABILITY PASS — INCREASE SMALL TEXT SIZES
           Keeps major headings/titles unchanged.
           ========================================================= */

        /* Hero eyebrow + buttons */
        .health-packages-eyebrow{
          font-size:13px !important;
          line-height:1.4 !important;
        }

        .health-packages-primary-btn,
        .health-packages-outline-btn{
          font-size:15px !important;
        }

        /* Search / filter */
        .health-packages-search input{
          font-size:16px !important;
        }

        .health-packages-category-select-wrap label{
          font-size:14px !important;
          line-height:1.45 !important;
        }

        .health-packages-category-select-shell select{
          font-size:16px !important;
        }

        /* Directory heading supporting copy */
        .health-directory-heading > div > span{
          font-size:13px !important;
          line-height:1.4 !important;
        }

        .health-directory-heading p{
          font-size:16px !important;
          line-height:1.65 !important;
        }

        /* Category listing supporting text */
        .health-directory-group-copy small{
          font-size:14px !important;
          line-height:1.45 !important;
        }

        /* Package row supporting text */
        .health-directory-package-copy strong{
          font-size:17px !important;
          line-height:1.4 !important;
        }

        .health-directory-package-price{
          font-size:16px !important;
          line-height:1.4 !important;
        }

        .health-directory-package-count{
          font-size:13.5px !important;
          line-height:1.45 !important;
        }

        .health-directory-compare,
        .health-directory-view{
          font-size:14px !important;
          line-height:1.4 !important;
        }

        /* Expanded test details */
        .health-directory-package-details-title{
          font-size:15px !important;
          line-height:1.45 !important;
        }

        .health-directory-package-details-sub{
          font-size:13.5px !important;
          line-height:1.45 !important;
        }

        .health-directory-package-details li{
          font-size:15.5px !important;
          line-height:1.6 !important;
        }

        /* Empty state */
        .health-packages-empty p{
          font-size:16px !important;
          line-height:1.6 !important;
        }

        .health-packages-empty button{
          font-size:14px !important;
        }

        /* Price disclaimer */
        .health-packages-price-note{
          font-size:14px !important;
          line-height:1.6 !important;
        }

        /* Comparison bar */
        .health-compare-bar-copy strong{
          font-size:16px !important;
          line-height:1.4 !important;
        }

        .health-compare-bar-copy span,
        .health-compare-clear,
        .health-compare-open{
          font-size:14px !important;
          line-height:1.4 !important;
        }

        /* Comparison modal labels / supporting copy */
        .health-compare-modal-head > div > span,
        .health-compare-category,
        .health-compare-stat span,
        .health-compare-inclusions > span{
          font-size:13px !important;
          line-height:1.4 !important;
        }

        .health-compare-price,
        .health-compare-stat b{
          font-size:16px !important;
        }

        .health-compare-inclusions li{
          font-size:14px !important;
          line-height:1.5 !important;
        }

        .health-compare-remove{
          font-size:13.5px !important;
        }

        .health-compare-note{
          font-size:13px !important;
          line-height:1.5 !important;
        }

        @media(max-width:760px){
          .health-packages-eyebrow{
            font-size:12px !important;
          }

          .health-packages-primary-btn,
          .health-packages-outline-btn{
            font-size:14px !important;
          }

          .health-packages-search input,
          .health-packages-category-select-shell select{
            font-size:16px !important;
          }

          .health-packages-category-select-wrap label{
            font-size:14px !important;
          }

          .health-directory-heading > div > span{
            font-size:12px !important;
          }

          .health-directory-heading p{
            font-size:16px !important;
          }

          .health-directory-group-copy small{
            font-size:14px !important;
          }

          .health-directory-package-copy strong{
            font-size:17px !important;
          }

          .health-directory-package-price{
            font-size:15.5px !important;
          }

          .health-directory-package-count{
            font-size:13.5px !important;
          }

          .health-directory-compare,
          .health-directory-view{
            font-size:13.5px !important;
          }

          .health-directory-package-details-title{
            font-size:15px !important;
          }

          .health-directory-package-details-sub{
            font-size:13.5px !important;
          }

          .health-directory-package-details li{
            font-size:15px !important;
            line-height:1.55 !important;
          }

          .health-packages-price-note{
            font-size:13.5px !important;
          }

          .health-compare-bar-copy strong{
            font-size:15px !important;
          }

          .health-compare-bar-copy span,
          .health-compare-clear,
          .health-compare-open{
            font-size:13.5px !important;
          }

          .health-compare-modal-head > div > span,
          .health-compare-category,
          .health-compare-stat span,
          .health-compare-inclusions > span{
            font-size:12px !important;
          }

          .health-compare-inclusions li{
            font-size:13.5px !important;
          }

          .health-compare-note{
            font-size:12.5px !important;
          }
        }

      `}</style>

      <ContactFooter />
    </>
  );
}
