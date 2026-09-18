// src/components/home/HealthPackagesSection.jsx

import React, { useState } from "react";
import { createPortal } from "react-dom";
import { NavLink } from "react-router-dom";

/* =========================================================
   BRAND
   Warmed the neutral from flat white/grey to a soft ivory so
   the teal + gold combination reads as a considered clinical
   "ledger" palette rather than a stock corporate one.
========================================================= */

const BRAND = {
  teal: "#0D8182",
  tealDark: "#086C6D",
  tealDeep: "#075F60",
  tealExtraDark: "#054544",

  gold: "#D7B56D",
  goldDark: "#9B762F",
  goldLight: "#EEDFB4",

  ivory: "#FBF9F4",
  ivoryDeep: "#F3EFE5",

  text: "#12302D",
  muted: "#5C7875",

  white: "#FFFFFF",
};

/* =========================================================
   EXACT PACKAGE INFORMATION
========================================================= */

const packages = [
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

const coreHealthScreening = [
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
];

const packageExtras = {
    "master-health-check": {
      label: "Includes Basic Health Screening +",
      items: [
        "Stool Analysis",
        "Ultrasound Abdomen & Pelvis",
        "Dental Consultation",
      ],
    },
    "executive-health-check": {
      label: "Includes Basic Health Screening +",
      items: [
        "Vitamin B12 & Vitamin D",
        "Pulmonary Function Test",
        "Ultrasound Abdomen & Pelvis",
        "Gender-specific Screening",
      ],
    },
    "platinum-health-check": {
      label: "Comprehensive screening with additional advanced investigations:",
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
      label: "Includes Common Diabetes Screening +",
      items: ["TSH"],
    },
    "master-diabetic": {
      label: "Includes Common Diabetes Screening + Advanced Tests",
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
      label: "Includes Common Diabetes Screening + Comprehensive Tests",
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
      label: "Basic Cancer Screening Includes",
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
      label: "Includes Basic Cancer Screening +",
      items: [
        "CEA",
        "CA-125",
        "CA 19-9",
        "Low Dose CT for High-Risk Smokers",
        "Dietitian Consultation",
      ],
    },

    "heart-health-check": {
      label: "Heart Screening Includes",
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
      label: "Kidney Profile Includes",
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
      label: "Pre-Employment Screening Includes",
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

/* =========================================================
   MOBILE PACKAGE LIST
   EXACT NAMES + PRICES
========================================================= */

const mobilePackages = packages.map((pkg) => ({
  id: pkg.id,
  category: pkg.category,
  title: pkg.title,
  price: pkg.price,
  count: pkg.items.length,
}));

const mobileCategoryOrder = [
  "General Health",
  "Heart Care",
  "Diabetes",
  "Kidney Care",
  "Cancer Screening",
  "Pre-Employment",
];

const mobilePackageGroups = mobileCategoryOrder
  .map((category) => ({
    category,
    packages: mobilePackages.filter((pkg) => pkg.category === category),
  }))
  .filter((group) => group.packages.length > 0);

const desktopGeneralHealthPackages = packages.filter(
  (pkg) => pkg.category === "General Health"
);

const desktopOtherHealthPackages = packages.filter(
  (pkg) => pkg.category !== "General Health"
);

const desktopOtherPackageGroups = [
  "Heart Care",
  "Diabetes",
  "Kidney Care",
  "Cancer Screening",
  "Pre-Employment",
]
  .map((category) => ({
    category,
    packages: desktopOtherHealthPackages.filter((pkg) => pkg.category === category),
  }))
  .filter((group) => group.packages.length > 0);

/* =========================================================
   ICONS
========================================================= */

function ArrowIcon({ size = 17 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12h14M14 7l5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12.5l4 4L19 7"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* Small category monogram — a quiet clinical mark rather than a
   decorative badge, so it actually tells you what the package is for. */
function CategoryMark({ category, size = 17 }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": true,
  };

  if (category === "Heart Care") {
    return (
      <svg {...common}>
        <path
          d="M12 20s-7.2-4.6-9.6-9.3C.8 7.1 3 3.6 6.6 3.6c2 0 3.6 1.1 4.4 2.7.8-1.6 2.4-2.7 4.4-2.7 3.6 0 5.8 3.5 4.2 7.1C19.2 15.4 12 20 12 20Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M4.5 11h3l1.6-2.6L11 13l1.7-3.4L14 11h5.2"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (category === "Diabetes") {
    return (
      <svg {...common}>
        <path
          d="M12 3.4c2.6 3.4 6 8 6 11.2a6 6 0 1 1-12 0c0-3.2 3.4-7.8 6-11.2Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M9.6 15.4a2.6 2.6 0 0 0 2.6 2.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }

  /* General Health — a caduceus-adjacent cross-and-pulse mark */
  return (
    <svg {...common}>
      <circle cx="12" cy="12" r="8.4" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M6.5 12h3l1.4-3 2 6 1.4-3h3.2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AccordionArrowIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6 9l6 6 6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* =========================================================
   DESKTOP PACKAGE CARD
========================================================= */

function PackageCard({
  pkg,
  index,
  active,
  onActivate,
  selected,
  onCompare,
  compareDisabled,
}) {
  const grouped = packageExtras[pkg.id];

  return (
    <article
      className={`hp-card${active ? " is-active" : ""}`}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      tabIndex={-1}
    >
      <div className="hp-card-seal" aria-hidden="true">
        <svg viewBox="0 0 100 100" className="hp-card-seal-ring">
          <circle cx="50" cy="50" r="46" />
          <circle cx="50" cy="50" r="40" strokeDasharray="1 5.2" />
        </svg>
        <span className="hp-card-seal-price">{pkg.price.split(" ")[0]}</span>
        <span className="hp-card-seal-label">Starts&nbsp;at</span>
      </div>

      <div className="hp-card-top">
        <span className="hp-card-mark">
          <CategoryMark category={pkg.category} />
        </span>
        <span className="hp-card-eyebrow">{pkg.category}</span>
      </div>

      <div className="hp-card-rule" />
      <h3 className="hp-card-title">{pkg.title}</h3>
      {pkg.price.includes(" ") && (
        <div className="hp-card-price-full">{pkg.price}</div>
      )}
      <div className="hp-card-rule hp-card-rule--tight" />

      <div className="hp-package-group-label">
        {grouped?.label || "Package highlights"}
      </div>

      <div className="hp-card-items">
        {(grouped?.items || pkg.items.slice(0, 8)).map((item, itemIndex) => (
          <div className="hp-card-item" key={`${pkg.id}-${itemIndex}`}>
            <span className="hp-card-check">
              <CheckIcon />
            </span>
            <span className="hp-card-item-text">{item}</span>
          </div>
        ))}
      </div>

      <div className="hp-card-actions">
        <button
          type="button"
          className={`hp-compare-toggle${selected ? " is-selected" : ""}`}
          onClick={onCompare}
          disabled={compareDisabled}
          aria-pressed={selected}
        >
          <span className="hp-compare-box" aria-hidden="true">
            {selected ? "✓" : "+"}
          </span>
          {selected ? "Comparing" : compareDisabled ? "Max 3 selected" : "Compare"}
        </button>

        <NavLink to="/health-packages" className="hp-card-link">
          View Complete Test List <ArrowIcon size={15} />
        </NavLink>
      </div>
    </article>
  );
}

/* =========================================================
   MOBILE PACKAGE ACCORDION ROW
========================================================= */

function MobileCategoryGroup({
  group,
  open,
  onToggle,
  compareIds,
  onCompare,
}) {
  const compareLimitReached = compareIds.length >= 3;

  return (
    <div className={`hp-m-group${open ? " is-open" : ""}`}>
      <button
        type="button"
        className="hp-m-group-head"
        onClick={onToggle}
        aria-expanded={open}
      >
        <span className="hp-m-group-mark">
          <CategoryMark category={group.category} size={17} />
        </span>

        <span className="hp-m-group-copy">
          <strong>{group.category}</strong>
          <small>
            {group.packages.length} {group.packages.length === 1 ? "package" : "packages"}
          </small>
        </span>

        <span className="hp-m-group-toggle" aria-hidden="true">
          <AccordionArrowIcon />
        </span>
      </button>

      <div className="hp-m-group-body">
        <div className="hp-m-group-body-inner">
          <div className="hp-m-group-packages">
            {group.packages.map((pkg) => {
              const selected = compareIds.includes(pkg.id);
              const compareDisabled = compareLimitReached && !selected;

              return (
                <div className="hp-m-package-compact" key={pkg.id}>
                  <div className="hp-m-package-main">
                    <div className="hp-m-package-copy">
                      <strong>{pkg.title}</strong>
                      <span>{pkg.price}</span>
                    </div>

                    <span className="hp-m-package-count">
                      {pkg.count} tests
                    </span>
                  </div>

                  <div className="hp-m-package-actions">
                    <button
                      type="button"
                      className={`hp-m-compare${selected ? " is-selected" : ""}`}
                      onClick={() => onCompare(pkg.id)}
                      disabled={compareDisabled}
                      aria-pressed={selected}
                    >
                      {selected ? "✓ Comparing" : compareDisabled ? "Max 3" : "+ Compare"}
                    </button>

                    <NavLink to="/health-packages" className="hp-m-package-view">
                      View
                      <ArrowIcon size={12} />
                    </NavLink>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   MAIN SECTION
========================================================= */

export default function HealthPackagesSection() {
  const [activePackage, setActivePackage] = useState(0);
  const [openMobileCategory, setOpenMobileCategory] = useState(null);
  const [compareIds, setCompareIds] = useState([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const selectedPackages = packages.filter((pkg) => compareIds.includes(pkg.id));

  const toggleCompare = (id) => {
    // Remove an already-selected package.
    if (compareIds.includes(id)) {
      const next = compareIds.filter((item) => item !== id);
      setCompareIds(next);

      // If fewer than 2 remain, close the comparison automatically.
      if (next.length < 2) {
        setCompareOpen(false);
      }
      return;
    }

    // Maximum 3 packages can be compared.
    if (compareIds.length >= 3) return;

    const next = [...compareIds, id];
    setCompareIds(next);

    // IMPORTANT UX:
    // As soon as the user selects the second package,
    // immediately open the comparison. No extra hidden step.
    if (next.length >= 2) {
      setCompareOpen(true);
    }
  };

  const clearCompare = () => {
    setCompareIds([]);
    setCompareOpen(false);
  };

  const getCompareHighlights = (pkg) =>
    (packageExtras[pkg.id]?.items || pkg.items).slice(0, 4);

  return (
    <section className="hp-home-section">
      <div className="hp-inner">
        {/* =============================================
            HEADING
        ============================================= */}

        <div className="hp-section-heading">
          <div className="hp-heading-copy">
            <div className="hp-eyebrow-row">
              <span className="hp-eyebrow-line" />
              <span className="hp-eyebrow-text">Preventive Healthcare</span>
            </div>

            <h2 className="hp-title">Health Packages</h2>

            <p className="hp-desc">
              Explore our important preventive health, cardiac, diabetic, kidney,
              cancer-screening and pre-employment packages — all in one place.
            </p>
          </div>

          <NavLink to="/health-packages" className="hp-desktop-explore">
            Explore all packages
            <span className="hp-desktop-explore-icon">
              <ArrowIcon />
            </span>
          </NavLink>
        </div>

        {/* =============================================
            DESKTOP CARDS
        ============================================= */}

        <div className="hp-core-panel">
          <div className="hp-core-heading">
            <span>Health Package Overview</span>
            <h3>Basic Health Screening</h3>
            <p>Common basic investigations shown once:</p>
          </div>
          <div className="hp-core-list">
            {coreHealthScreening.map((item) => (
              <div key={item} className="hp-core-item">
                <span className="hp-core-dot" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hp-home-grid">
          {desktopGeneralHealthPackages.map((pkg, index) => (
            <PackageCard
              key={pkg.id}
              pkg={pkg}
              index={index}
              active={activePackage === index}
              onActivate={() => setActivePackage(index)}
              selected={compareIds.includes(pkg.id)}
              onCompare={() => toggleCompare(pkg.id)}
              compareDisabled={
                compareIds.length >= 3 && !compareIds.includes(pkg.id)
              }
            />
          ))}
        </div>

        <div className="hp-other-packages">
          <div className="hp-other-packages-head">
            <div>
              <span className="hp-other-kicker">Other Health Checks Available</span>
              <h3>More focused health checks are also available.</h3>
              <p>
                View the complete health-check page for full test inclusions,
                eligibility details and package information.
              </p>
            </div>

            <NavLink to="/health-packages" className="hp-other-open-link">
              Open Health Packages
              <ArrowIcon size={14} />
            </NavLink>
          </div>

          <div className="hp-other-directory">
            {desktopOtherPackageGroups.map((group) => (
              <section className="hp-other-directory-row" key={group.category}>
                <div className="hp-other-directory-category">
                  <span className="hp-other-directory-icon">
                    <CategoryMark category={group.category} size={16} />
                  </span>

                  <div>
                    <strong>{group.category}</strong>
                    <small>
                      {group.packages.length} {group.packages.length === 1 ? "option" : "options"}
                    </small>
                  </div>
                </div>

                <div className="hp-other-directory-packages">
                  {group.packages.map((pkg) => (
                    <div
                      className={`hp-other-directory-package${
                        compareIds.includes(pkg.id) ? " is-selected" : ""
                      }`}
                      key={pkg.id}
                    >
                      <NavLink
                        to="/health-packages"
                        className="hp-other-directory-main"
                      >
                        <span>{pkg.title}</span>
                        <strong>{pkg.price}</strong>
                        <span className="hp-other-directory-arrow">→</span>
                      </NavLink>

                      <button
                        type="button"
                        className="hp-other-directory-compare"
                        onClick={() => toggleCompare(pkg.id)}
                        disabled={
                          compareIds.length >= 3 && !compareIds.includes(pkg.id)
                        }
                        aria-pressed={compareIds.includes(pkg.id)}
                      >
                        {compareIds.includes(pkg.id) ? "✓ Compare" : "+ Compare"}
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>

        {/* =============================================
            MOBILE ACCORDION LIST
        ============================================= */}

        <div className="hp-mobile-list">
          <div className="hp-m-list-inner">
            {mobilePackageGroups.map((group) => (
              <MobileCategoryGroup
                key={group.category}
                group={group}
                open={openMobileCategory === group.category}
                onToggle={() =>
                  setOpenMobileCategory(
                    openMobileCategory === group.category ? null : group.category
                  )
                }
                compareIds={compareIds}
                onCompare={toggleCompare}
              />
            ))}
          </div>

          <NavLink to="/health-packages" className="hp-mobile-explore-btn">
            Explore All Health Packages
            <ArrowIcon size={15} />
          </NavLink>
        </div>

        {/* =============================================
            BOTTOM CTA (desktop)
        ============================================= */}

        <div className="hp-bottom-cta">
          <div className="hp-bottom-cta-glow" aria-hidden="true" />

          <div className="hp-bottom-cta-copy">
            <span className="hp-bottom-cta-eyebrow">Excelcare Hospital</span>

            <h3 className="hp-bottom-cta-title">
              Explore our complete range of health packages
            </h3>

            <p className="hp-bottom-cta-desc">
              Preventive health, cardiac, diabetic, renal, cancer-screening
              and pre-employment packages — all in one place.
            </p>
          </div>

          <div className="hp-cta-actions">
            <NavLink to="/health-packages" className="hp-cta-primary">
              View All Packages
              <ArrowIcon size={14} />
            </NavLink>

            <a href="tel:08049058888" className="hp-cta-secondary">
              Call 080 4905 8888
            </a>
          </div>
        </div>
      </div>

      {compareIds.length > 0 && (
        <div className="hp-compare-bar" role="region" aria-label="Package comparison">
          <div className="hp-compare-bar-copy">
            <strong>
              {compareIds.length === 1
                ? "1 package selected"
                : `${compareIds.length} packages selected`}
            </strong>
            <span>
              {compareIds.length < 2
                ? "Choose one more package to compare"
                : "Comparison ready"}
            </span>
          </div>

          <div className="hp-compare-bar-actions">
            <button
              type="button"
              className="hp-compare-clear"
              onClick={clearCompare}
            >
              Clear
            </button>

            <button
              type="button"
              className="hp-compare-open"
              onClick={() => setCompareOpen(true)}
              disabled={compareIds.length < 2}
            >
              Compare {compareIds.length > 1 ? compareIds.length : ""}
            </button>
          </div>
        </div>
      )}

      {compareOpen &&
        selectedPackages.length >= 2 &&
        typeof document !== "undefined" &&
        createPortal(
        <div
          className="hp-compare-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="hp-compare-title"
          onClick={() => setCompareOpen(false)}
        >
          <div
            className="hp-compare-panel"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="hp-compare-head">
              <div>
                <span>Package comparison</span>
                <h3 id="hp-compare-title">Compare Health Packages</h3>
              </div>

              <button
                type="button"
                className="hp-compare-close"
                onClick={() => setCompareOpen(false)}
                aria-label="Close comparison"
              >
                ×
              </button>
            </div>

            <div
              className="hp-compare-grid"
              style={{
                gridTemplateColumns: `repeat(${selectedPackages.length}, minmax(0, 1fr))`,
              }}
            >
              {selectedPackages.map((pkg) => (
                <article className="hp-compare-package" key={pkg.id}>
                  <span className="hp-compare-category">{pkg.category}</span>
                  <h4>{pkg.title}</h4>
                  <strong className="hp-compare-price">{pkg.price}</strong>

                  <div className="hp-compare-stat">
                    <span>Tests</span>
                    <b>{pkg.items.length}</b>
                  </div>

                  <div className="hp-compare-highlights">
                    <span>Key inclusions</span>
                    <ul>
                      {getCompareHighlights(pkg).map((item) => (
                        <li key={`${pkg.id}-${item}`}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <NavLink to="/health-packages" className="hp-compare-details">
                    View full package
                    <ArrowIcon size={13} />
                  </NavLink>
                </article>
              ))}
            </div>

            <p className="hp-compare-note">
              Comparison shows key differences only. Open the full package page
              for the complete test list.
            </p>
          </div>
        </div>,
        document.body
      )}

      {/* =============================================
          STYLES
      ============================================= */}

      <style>{`
        .hp-home-section, .hp-home-section * {
          box-sizing: border-box;
        }

        .hp-home-section {
          position: relative;
          width: 100%;
          overflow: hidden;
          padding: 88px clamp(24px, 4vw, 56px) 96px;
          border-top: 1px solid rgba(13,129,130,0.14);
          background:
            radial-gradient(560px 420px at 2% 10%, rgba(13,129,130,0.06), transparent 68%),
            radial-gradient(520px 440px at 100% 92%, rgba(215,181,109,0.12), transparent 68%),
            linear-gradient(180deg, ${BRAND.ivory} 0%, ${BRAND.ivoryDeep} 100%);
          font-family: "DM Sans", Inter, Arial, sans-serif;
        }

        .hp-home-section::before {
          content: "";
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: min(1240px, calc(100% - 48px));
          height: 3px;
          background: linear-gradient(90deg, transparent, ${BRAND.gold} 18%, ${BRAND.goldLight} 50%, ${BRAND.gold} 82%, transparent);
        }

        .hp-inner {
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
        }

        /* ============ HEADING ============ */

        .hp-section-heading {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 50px;
          margin-bottom: 46px;
          padding-bottom: 30px;
          border-bottom: 1px solid rgba(13,129,130,0.14);
        }

        .hp-heading-copy {
          max-width: 660px;
        }

        .hp-eyebrow-row {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 13px;
        }

        .hp-eyebrow-line {
          width: 34px;
          height: 1px;
          background: ${BRAND.gold};
        }

        .hp-eyebrow-text {
          color: ${BRAND.tealDeep};
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .hp-title {
          margin: 0;
          color: ${BRAND.teal};
          font-family: "DM Serif Display", Georgia, serif;
          font-size: clamp(36px, 3.6vw, 50px);
          font-weight: 400;
          line-height: 1.06;
          letter-spacing: -0.5px;
        }

        .hp-desc {
          max-width: 600px;
          margin: 16px 0 0;
          color: ${BRAND.muted};
          font-size: 15px;
          line-height: 1.75;
        }

        .hp-desktop-explore {
          display: inline-flex;
          align-items: center;
          gap: 13px;
          flex-shrink: 0;
          padding-bottom: 4px;
          color: ${BRAND.tealDeep};
          font-size: 13px;
          font-weight: 800;
          text-decoration: none;
          border-bottom: 1px solid transparent;
          transition: border-color 200ms ease, color 200ms ease;
        }

        .hp-desktop-explore:hover {
          border-color: ${BRAND.gold};
          color: ${BRAND.tealExtraDark};
        }

        .hp-desktop-explore-icon {
          width: 38px;
          height: 38px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: rgba(13,129,130,0.09);
          transition: background 200ms ease, transform 200ms ease;
        }

        .hp-desktop-explore:hover .hp-desktop-explore-icon {
          background: ${BRAND.gold};
          color: ${BRAND.tealExtraDark};
          transform: translateX(3px);
        }

        /* ============ DESKTOP GRID / CARDS ============ */

        .hp-home-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
          align-items: stretch;
        }

        .hp-card {
          position: relative;
          min-width: 0;
          display: flex;
          flex-direction: column;
          min-height: 448px;
          padding: 32px 30px 30px;
          overflow: hidden;
          border-radius: 20px;
          border: 1px solid rgba(13,129,130,0.14);
          background: ${BRAND.white};
          box-shadow: 0 10px 30px rgba(7,81,82,0.06);
          transform: translateY(0);
          transition: transform 320ms cubic-bezier(.2,.8,.2,1), border-color 320ms ease,
            background 320ms ease, box-shadow 320ms ease;
        }

        .hp-card::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: 20px;
          padding: 1px;
          background: linear-gradient(160deg, rgba(215,181,109,0.55), transparent 40%);
          -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          opacity: 0;
          transition: opacity 320ms ease;
          pointer-events: none;
        }

        .hp-card.is-active {
          border-color: rgba(215,181,109,0.4);
          background: linear-gradient(155deg, ${BRAND.teal} 0%, ${BRAND.tealDark} 55%, ${BRAND.tealExtraDark} 100%);
          box-shadow: 0 28px 60px rgba(6,60,61,0.24);
          transform: translateY(-6px);
        }

        .hp-card.is-active::before {
          opacity: 1;
        }

        .hp-card-seal {
          position: absolute;
          top: 22px;
          right: 22px;
          width: 68px;
          height: 68px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
        }

        .hp-card-seal-ring {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          fill: none;
          stroke: ${BRAND.gold};
          stroke-width: 1.1;
          opacity: 0.55;
          transition: opacity 320ms ease, stroke 320ms ease, transform 600ms ease;
        }

        .hp-card.is-active .hp-card-seal-ring {
          opacity: 0.85;
          stroke: ${BRAND.goldLight};
          transform: rotate(14deg);
        }

        .hp-card-seal-price {
          position: relative;
          z-index: 1;
          color: ${BRAND.goldDark};
          font-family: "DM Serif Display", serif;
          font-size: 15px;
          line-height: 1.1;
        }

        .hp-card.is-active .hp-card-seal-price {
          color: ${BRAND.goldLight};
        }

        .hp-card-seal-label {
          position: relative;
          z-index: 1;
          margin-top: 1px;
          color: ${BRAND.muted};
          font-size: 7px;
          font-weight: 800;
          letter-spacing: 0.6px;
          text-transform: uppercase;
        }

        .hp-card.is-active .hp-card-seal-label {
          color: rgba(255,255,255,0.55);
        }

        .hp-card-top {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          gap: 10px;
          padding-right: 78px;
        }

        .hp-card-mark {
          width: 30px;
          height: 30px;
          flex: 0 0 30px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 9px;
          color: ${BRAND.teal};
          background: rgba(13,129,130,0.09);
          transition: color 320ms ease, background 320ms ease;
        }

        .hp-card.is-active .hp-card-mark {
          color: ${BRAND.goldLight};
          background: rgba(255,255,255,0.10);
        }

        .hp-card-eyebrow {
          color: #547576;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.6px;
          text-transform: uppercase;
          transition: color 320ms ease;
        }

        .hp-card.is-active .hp-card-eyebrow {
          color: rgba(255,255,255,0.65);
        }

        .hp-card-rule {
          width: 100%;
          height: 1px;
          margin-top: 18px;
          background: rgba(13,129,130,0.10);
          transition: background 320ms ease;
        }

        .hp-card-rule--tight {
          margin: 21px 0 18px;
        }

        .hp-card.is-active .hp-card-rule {
          background: rgba(255,255,255,0.14);
        }

        .hp-card-title {
          margin: 22px 0 0;
          color: ${BRAND.tealDeep};
          font-family: "DM Serif Display", serif;
          font-size: clamp(24px, 2vw, 28px);
          font-weight: 400;
          line-height: 1.15;
          transition: color 320ms ease;
        }

        .hp-card.is-active .hp-card-title {
          color: #FFFFFF;
        }

        .hp-card-price-full {
          margin-top: 8px;
          color: ${BRAND.goldDark};
          font-size: 13px;
          font-weight: 800;
          transition: color 320ms ease;
        }

        .hp-card.is-active .hp-card-price-full {
          color: ${BRAND.gold};
        }

        .hp-card-count {
          margin-top: 9px;
          color: #557475;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.45px;
          text-transform: uppercase;
          transition: color 320ms ease;
        }

        .hp-card.is-active .hp-card-count {
          color: rgba(255,255,255,0.58);
        }

        .hp-card-items {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .hp-card-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
        }

        .hp-card-check {
          width: 20px;
          height: 20px;
          flex: 0 0 20px;
          margin-top: 1px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          color: ${BRAND.teal};
          background: rgba(13,129,130,0.08);
          transition: color 320ms ease, background 320ms ease;
        }

        .hp-card.is-active .hp-card-check {
          color: ${BRAND.gold};
          background: rgba(215,181,109,0.14);
        }

        .hp-card-item-text {
          color: #55706D;
          font-size: 12.5px;
          line-height: 1.5;
          transition: color 320ms ease;
        }

        .hp-card.is-active .hp-card-item-text {
          color: rgba(255,255,255,0.80);
        }

        .hp-card-more {
          margin-top: 2px;
          padding-left: 30px;
          color: ${BRAND.goldDark};
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.3px;
          transition: color 320ms ease;
        }

        .hp-card.is-active .hp-card-more {
          color: ${BRAND.goldLight};
        }

        .hp-card-link {
          width: fit-content;
          display: inline-flex;
          align-items: center;
          gap: 9px;
          margin-top: auto;
          padding-top: 26px;
          color: ${BRAND.teal};
          font-size: 11px;
          font-weight: 900;
          letter-spacing: 1.1px;
          text-transform: uppercase;
          text-decoration: none;
          transition: color 320ms ease, gap 200ms ease;
        }

        .hp-card-link:hover {
          gap: 13px;
        }

        .hp-card.is-active .hp-card-link {
          color: ${BRAND.gold};
        }


        /* ============ OTHER HEALTH CHECKS — DESKTOP COMPACT LIST ============ */

        .hp-other-packages {
          margin-top: 28px;
          padding: 26px 28px;
          border: 1px solid rgba(13,129,130,0.14);
          border-radius: 20px;
          background: rgba(255,255,255,0.78);
          box-shadow: 0 10px 30px rgba(7,81,82,0.05);
        }

        .hp-other-packages-head {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 32px;
          padding-bottom: 18px;
          margin-bottom: 8px;
          border-bottom: 1px solid rgba(13,129,130,0.12);
        }

        .hp-other-packages-head > div {
          max-width: 720px;
        }

        .hp-other-kicker {
          display: block;
          margin-bottom: 8px;
          color: ${BRAND.goldDark};
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 1.4px;
          text-transform: uppercase;
        }

        .hp-other-packages h3 {
          margin: 0;
          color: ${BRAND.tealDeep};
          font-family: "DM Serif Display", Georgia, serif;
          font-size: 28px;
          font-weight: 400;
          line-height: 1.15;
        }

        .hp-other-packages-head p {
          margin: 9px 0 0;
          max-width: 680px;
          color: ${BRAND.muted};
          font-size: 14px;
          line-height: 1.65;
        }

        .hp-other-open-link {
          min-height: 42px;
          padding: 0 17px;
          flex: 0 0 auto;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          border-radius: 999px;
          background: ${BRAND.teal};
          color: #FFFFFF;
          font-size: 12px;
          font-weight: 900;
          text-decoration: none;
          white-space: nowrap;
          transition: transform 180ms ease, background 180ms ease;
        }

        .hp-other-open-link:hover {
          transform: translateY(-1px);
          background: ${BRAND.tealDeep};
        }

        .hp-other-directory {
          margin-top: 18px;
          border-top: 1px solid rgba(13,129,130,0.10);
        }

        .hp-other-directory-row {
          display: grid;
          grid-template-columns: 190px minmax(0, 1fr);
          gap: 22px;
          align-items: center;
          padding: 15px 0;
          border-bottom: 1px solid rgba(13,129,130,0.10);
        }

        .hp-other-directory-category {
          min-width: 0;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .hp-other-directory-icon {
          width: 34px;
          height: 34px;
          flex: 0 0 34px;
          display: grid;
          place-items: center;
          border-radius: 10px;
          background: rgba(13,129,130,0.08);
          color: ${BRAND.teal};
        }

        .hp-other-directory-category > div {
          min-width: 0;
          display: grid;
          gap: 2px;
        }

        .hp-other-directory-category strong {
          color: ${BRAND.tealDeep};
          font-size: 13.5px;
          font-weight: 900;
          line-height: 1.25;
        }

        .hp-other-directory-category small {
          color: ${BRAND.muted};
          font-size: 9.5px;
          font-weight: 700;
          line-height: 1.25;
        }

        .hp-other-directory-packages {
          min-width: 0;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 9px;
        }

        .hp-other-directory-package {
          min-width: 0;
          border: 1px solid rgba(13,129,130,0.12);
          border-radius: 12px;
          background: #FFFFFF;
          overflow: hidden;
          transition: border-color 180ms ease, transform 180ms ease, box-shadow 180ms ease;
        }

        .hp-other-directory-package:hover {
          border-color: rgba(13,129,130,0.28);
          transform: translateY(-1px);
          box-shadow: 0 8px 18px rgba(7,81,82,0.06);
        }

        .hp-other-directory-package.is-selected {
          border-color: ${BRAND.gold};
          box-shadow: 0 0 0 2px rgba(215,181,109,0.14);
        }

        .hp-other-directory-main {
          min-width: 0;
          min-height: 54px;
          padding: 10px 11px 8px;
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto auto;
          align-items: center;
          gap: 8px;
          color: inherit;
          text-decoration: none;
        }

        .hp-other-directory-main > span:first-child {
          min-width: 0;
          color: ${BRAND.tealDeep};
          font-size: 12.5px;
          font-weight: 800;
          line-height: 1.35;
        }

        .hp-other-directory-main strong {
          color: ${BRAND.goldDark};
          font-size: 12.5px;
          font-weight: 900;
          white-space: nowrap;
        }

        .hp-other-directory-arrow {
          color: ${BRAND.teal};
          font-size: 14px;
          line-height: 1;
        }

        .hp-other-directory-compare {
          width: 100%;
          min-height: 30px;
          padding: 0 10px;
          border: 0;
          border-top: 1px solid rgba(13,129,130,0.09);
          background: rgba(13,129,130,0.045);
          color: ${BRAND.tealDeep};
          font-family: inherit;
          font-size: 10.5px;
          font-weight: 900;
          cursor: pointer;
          text-align: left;
        }

        .hp-other-directory-compare:hover {
          background: rgba(13,129,130,0.09);
        }

        .hp-other-directory-package.is-selected .hp-other-directory-compare {
          background: rgba(215,181,109,0.18);
          color: ${BRAND.goldDark};
        }

        .hp-other-directory-compare:disabled {
          opacity: .42;
          cursor: not-allowed;
        }

        @media (max-width: 1180px) {
          .hp-other-directory-packages {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 980px) {
          .hp-other-directory-row {
            grid-template-columns: 160px minmax(0, 1fr);
          }
        }

        /* ============ SMART MOBILE CATEGORY GROUPS ============ */

        .hp-mobile-list {
          display: none;
        }

        .hp-m-list-inner {
          border-radius: 18px;
          overflow: hidden;
          border: 1px solid rgba(13,129,130,0.14);
          background: #FFFFFF;
          box-shadow: 0 10px 28px rgba(7,81,82,0.05);
        }

        .hp-m-group {
          border-bottom: 1px solid rgba(13,129,130,0.10);
          background: #FFFFFF;
        }

        .hp-m-group:last-child {
          border-bottom: 0;
        }

        .hp-m-group-head {
          width: 100%;
          min-height: 62px;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 14px;
          border: 0;
          background: transparent;
          text-align: left;
          cursor: pointer;
          -webkit-tap-highlight-color: transparent;
        }

        .hp-m-group.is-open .hp-m-group-head {
          background: linear-gradient(90deg, rgba(13,129,130,.07), rgba(215,181,109,.07));
        }

        .hp-m-group-mark {
          width: 36px;
          height: 36px;
          flex: 0 0 36px;
          display: grid;
          place-items: center;
          border-radius: 11px;
          color: ${BRAND.teal};
          background: rgba(13,129,130,.09);
        }

        .hp-m-group.is-open .hp-m-group-mark {
          color: ${BRAND.goldDark};
          background: rgba(215,181,109,.16);
        }

        .hp-m-group-copy {
          min-width: 0;
          flex: 1;
          display: grid;
          gap: 2px;
        }

        .hp-m-group-copy strong {
          color: ${BRAND.tealDeep};
          font-family: "DM Serif Display", Georgia, serif;
          font-size: 17px;
          font-weight: 400;
          line-height: 1.1;
        }

        .hp-m-group-copy small {
          color: ${BRAND.muted};
          font-size: 10px;
          font-weight: 700;
          line-height: 1.2;
        }

        .hp-m-group-toggle {
          width: 28px;
          height: 28px;
          flex: 0 0 28px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          color: ${BRAND.teal};
          background: rgba(13,129,130,.09);
          transition: transform 220ms ease, background 220ms ease, color 220ms ease;
        }

        .hp-m-group.is-open .hp-m-group-toggle {
          transform: rotate(180deg);
          color: #FFFFFF;
          background: ${BRAND.teal};
        }

        .hp-m-group-body {
          display: grid;
          grid-template-rows: 0fr;
          transition: grid-template-rows 260ms ease;
        }

        .hp-m-group.is-open .hp-m-group-body {
          grid-template-rows: 1fr;
        }

        .hp-m-group-body-inner {
          min-height: 0;
          overflow: hidden;
        }

        .hp-m-group-packages {
          display: grid;
          gap: 7px;
          padding: 0 10px 10px;
        }

        .hp-m-package-compact {
          padding: 10px 10px 9px;
          border: 1px solid rgba(13,129,130,.12);
          border-radius: 13px;
          background: linear-gradient(180deg, #FFFFFF 0%, #F8FBFA 100%);
        }

        .hp-m-package-main {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 10px;
        }

        .hp-m-package-copy {
          min-width: 0;
          display: grid;
          gap: 3px;
        }

        .hp-m-package-copy strong {
          color: ${BRAND.tealDeep};
          font-family: "DM Serif Display", Georgia, serif;
          font-size: 14.5px;
          font-weight: 400;
          line-height: 1.15;
        }

        .hp-m-package-copy span {
          color: ${BRAND.goldDark};
          font-size: 11.5px;
          font-weight: 800;
          line-height: 1.3;
        }

        .hp-m-package-count {
          flex: 0 0 auto;
          padding: 4px 7px;
          border-radius: 999px;
          background: rgba(13,129,130,.08);
          color: ${BRAND.muted};
          font-size: 9px;
          font-weight: 800;
          white-space: nowrap;
        }

        .hp-m-package-actions {
          margin-top: 8px;
          display: flex;
          align-items: center;
          gap: 7px;
        }

        .hp-m-compare,
        .hp-m-package-view {
          min-height: 32px;
          padding: 0 10px;
          border-radius: 999px;
          font-size: 10px;
          font-weight: 900;
        }

        .hp-m-compare {
          border: 1px solid rgba(13,129,130,.20);
          background: rgba(13,129,130,.07);
          color: ${BRAND.tealDeep};
          font-family: inherit;
          cursor: pointer;
        }

        .hp-m-compare.is-selected {
          border-color: ${BRAND.gold};
          background: ${BRAND.gold};
          color: ${BRAND.tealExtraDark};
        }

        .hp-m-compare:disabled {
          opacity: .45;
          cursor: not-allowed;
        }

        .hp-m-package-view {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          background: ${BRAND.teal};
          color: #FFFFFF;
          text-decoration: none;
        }

        .hp-mobile-explore-btn {
          width: 100%;
          min-height: 48px;
          margin-top: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          border-radius: 999px;
          background: linear-gradient(120deg, ${BRAND.tealDeep}, ${BRAND.teal});
          color: #FFFFFF;
          font-size: 12px;
          font-weight: 800;
          text-decoration: none;
          box-shadow: 0 12px 26px rgba(13,129,130,0.20);
        }

        /* ============ BOTTOM CTA ============ */

        .hp-bottom-cta {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 40px;
          margin-top: 32px;
          padding: 32px 36px;
          overflow: hidden;
          border-radius: 22px;
          border: 1px solid rgba(215,181,109,0.24);
          background: linear-gradient(112deg, #064746 0%, ${BRAND.tealDark} 54%, ${BRAND.teal} 100%);
          box-shadow: 0 20px 50px rgba(6,60,61,0.2);
        }

        .hp-bottom-cta-glow {
          position: absolute;
          top: -80px;
          right: -60px;
          width: 260px;
          height: 260px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(215,181,109,0.22), transparent 70%);
          pointer-events: none;
        }

        .hp-bottom-cta-copy {
          position: relative;
          z-index: 1;
        }

        .hp-bottom-cta-eyebrow {
          color: ${BRAND.gold};
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 1.6px;
          text-transform: uppercase;
        }

        .hp-bottom-cta-title {
          margin: 8px 0 0;
          color: #FFFFFF;
          font-family: "DM Serif Display", serif;
          font-size: clamp(22px, 2vw, 28px);
          font-weight: 400;
          line-height: 1.18;
          max-width: 480px;
        }

        .hp-bottom-cta-desc {
          max-width: 640px;
          margin: 9px 0 0;
          color: rgba(255,255,255,0.72);
          font-size: 13px;
          line-height: 1.65;
        }

        .hp-cta-actions {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          gap: 11px;
          flex-shrink: 0;
        }

        .hp-cta-primary {
          min-height: 47px;
          padding: 0 23px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          border-radius: 999px;
          background: ${BRAND.gold};
          color: ${BRAND.tealExtraDark};
          font-size: 12px;
          font-weight: 900;
          text-decoration: none;
          white-space: nowrap;
          transition: transform 200ms ease, box-shadow 200ms ease;
        }

        .hp-cta-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 24px rgba(215,181,109,0.35);
        }

        .hp-cta-secondary {
          min-height: 47px;
          padding: 0 23px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(255,255,255,0.28);
          border-radius: 999px;
          background: rgba(255,255,255,0.06);
          color: #FFFFFF;
          font-size: 12px;
          font-weight: 800;
          text-decoration: none;
          white-space: nowrap;
          transition: background 200ms ease, border-color 200ms ease;
        }

        .hp-cta-secondary:hover {
          background: rgba(255,255,255,0.12);
          border-color: rgba(255,255,255,0.42);
        }

        /* =================================================
           TABLET
        ================================================= */

        @media (max-width: 1050px) {
          .hp-home-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .hp-card:nth-child(3) {
            grid-column: span 2;
          }

          .hp-bottom-cta {
            flex-direction: column;
            align-items: flex-start;
          }
        }

        @media (max-width: 850px) {
          .hp-section-heading {
            flex-direction: column;
            align-items: flex-start;
            gap: 20px;
          }
        }

        /* =================================================
           MOBILE
        ================================================= */

        @media (max-width: 720px) {
          .hp-home-section {
            padding: 54px 20px 60px;
          }

          .hp-section-heading {
            margin-bottom: 26px;
            padding-bottom: 22px;
          }

          .hp-title {
            font-size: 33px;
          }

          .hp-desc {
            margin-top: 12px;
            font-size: 13.5px;
            line-height: 1.7;
          }

          .hp-desktop-explore {
            display: none;
          }

          .hp-home-grid {
            display: none;
          }

          .hp-bottom-cta {
            display: none;
          }

          .hp-mobile-list {
            display: block;
          }
        }

        @media (max-width: 420px) {
          .hp-home-section {
            padding: 46px 16px 52px;
          }

          .hp-title {
            font-size: 30px;
          }

          .hp-m-title {
            font-size: 15.5px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hp-card, .hp-card *, .hp-m-group-body, .hp-m-group-toggle,
          .hp-desktop-explore-icon, .hp-cta-primary {
            transition: none !important;
          }
        }

        /* =====================================================
           FINAL TYPOGRAPHY MATCH WITH PREVIOUS SECTION
           Match "Why Choose Us" heading style and improve readability.
        ===================================================== */

        .hp-eyebrow-text {
          font-family: "DM Sans", Inter, Arial, sans-serif !important;
          font-size: 11px !important;
          font-weight: 700 !important;
          letter-spacing: 0.16em !important;
        }

        .hp-title {
          font-family:
            "DM Serif Display",
            "Playfair Display",
            Georgia,
            serif !important;
          font-size: clamp(42px, 5vw, 62px) !important;
          font-weight: 400 !important;
          line-height: 1.04 !important;
          letter-spacing: -0.035em !important;
        }

        .hp-desc {
          font-family: "DM Sans", Inter, Arial, sans-serif !important;
          font-size: 16px !important;
          line-height: 1.8 !important;
        }

        .hp-desktop-explore {
          font-size: 14px !important;
        }

        .hp-card-eyebrow {
          font-size: 11px !important;
        }

        .hp-card-title {
          font-family:
            "DM Serif Display",
            "Playfair Display",
            Georgia,
            serif !important;
          font-size: clamp(26px, 2.15vw, 30px) !important;
          line-height: 1.16 !important;
        }

        .hp-card-price-full {
          font-size: 14px !important;
        }

        .hp-card-count {
          font-size: 11px !important;
        }

        .hp-card-item-text {
          font-size: 14px !important;
          line-height: 1.55 !important;
        }

        .hp-card-more {
          font-size: 12px !important;
        }

        .hp-card-link {
          font-size: 12px !important;
        }

        .hp-card-seal-price {
          font-size: 17px !important;
        }

        .hp-card-seal-label {
          font-size: 8px !important;
        }

        .hp-bottom-cta-eyebrow {
          font-size: 11px !important;
        }

        .hp-bottom-cta-title {
          font-family:
            "DM Serif Display",
            "Playfair Display",
            Georgia,
            serif !important;
          font-size: clamp(28px, 3vw, 38px) !important;
        }

        .hp-bottom-cta-desc {
          font-size: 14px !important;
          line-height: 1.65 !important;
        }

        .hp-cta-primary,
        .hp-cta-secondary {
          font-size: 13px !important;
        }

        @media (max-width: 760px) {
          .hp-title {
            font-size: 40px !important;
          }

          .hp-desc {
            font-size: 15px !important;
          }

          .hp-m-eyebrow {
            font-size: 11px !important;
          }

          .hp-m-title {
            font-family:
              "DM Serif Display",
              "Playfair Display",
              Georgia,
              serif !important;
            font-size: 20px !important;
            line-height: 1.2 !important;
          }

          .hp-m-price {
            font-size: 18px !important;
          }

          .hp-m-tests,
          .hp-mobile-explore-btn {
            font-size: 13px !important;
          }

          .hp-m-cta {
            font-size: 12px !important;
          }
        }

        @media (max-width: 480px) {
          .hp-title {
            font-size: 35px !important;
          }

          .hp-desc {
            font-size: 14px !important;
          }

          .hp-m-title {
            font-size: 19px !important;
          }
        }

        .hp-core-panel{
          display:grid;
          grid-template-columns:280px minmax(0,1fr);
          gap:30px;
          margin-bottom:22px;
          padding:24px 26px;
          border:1px solid rgba(13,129,130,.16);
          border-radius:18px;
          background:#fff;
          box-shadow:0 10px 28px rgba(7,81,82,.06);
        }
        .hp-core-heading>span{
          display:block;margin-bottom:8px;color:${BRAND.goldDark};
          font-size:10px;font-weight:900;letter-spacing:.12em;text-transform:uppercase;
        }
        .hp-core-heading h3{
          margin:0;color:${BRAND.teal};font-family:"DM Serif Display",Georgia,serif;
          font-size:28px;font-weight:400;line-height:1.08;
        }
        .hp-core-heading p{margin:9px 0 0;color:${BRAND.muted};font-size:12px;line-height:1.5;}
        .hp-core-list{
          display:grid;grid-template-columns:repeat(2,minmax(0,1fr));
          gap:8px 18px;align-content:start;
        }
        .hp-core-item{display:flex;gap:8px;align-items:flex-start;color:${BRAND.text};font-size:12.5px;font-weight:700;line-height:1.45;}
        .hp-core-dot{width:6px;height:6px;flex:0 0 6px;margin-top:6px;border-radius:50%;background:${BRAND.gold};}
        .hp-package-group-label{margin-bottom:14px;color:${BRAND.tealDeep};font-size:11px;font-weight:900;line-height:1.45;}
        .hp-card.is-active .hp-package-group-label{color:${BRAND.goldLight};}
        .hp-card{min-height:390px!important;}
        @media(max-width:1050px){.hp-core-panel{grid-template-columns:1fr;gap:16px;}}
        @media(max-width:720px){
          .hp-core-panel{display:none!important;}
        }

        /* =========================================================
           COMPACT PACKAGE COMPARE
           ========================================================= */

        .hp-card-actions {
          margin-top: auto;
          display: grid;
          gap: 9px;
        }

        .hp-compare-toggle {
          width: fit-content;
          min-height: 34px;
          padding: 0 12px 0 8px;
          border: 1px solid rgba(13,129,130,0.22);
          border-radius: 999px;
          background: rgba(13,129,130,0.07);
          color: #075F60;
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font: inherit;
          font-size: 11px;
          font-weight: 900;
          cursor: pointer;
          transition: background 180ms ease, border-color 180ms ease, color 180ms ease;
        }

        .hp-compare-toggle:hover {
          background: rgba(13,129,130,0.12);
          border-color: rgba(13,129,130,0.38);
        }

        .hp-compare-toggle.is-selected {
          background: #D7B56D;
          border-color: #D7B56D;
          color: #075F60;
        }

        .hp-compare-toggle:disabled {
          opacity: .48;
          cursor: not-allowed;
        }

        .hp-compare-box {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: #0D8182;
          color: #fff;
          font-size: 12px;
          line-height: 1;
        }

        .hp-compare-toggle.is-selected .hp-compare-box {
          background: #075F60;
        }

        .hp-card.is-active .hp-compare-toggle:not(.is-selected) {
          border-color: rgba(255,255,255,.28);
          background: rgba(255,255,255,.10);
          color: #fff;
        }

        .hp-m-actions {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          flex-wrap: wrap;
        }

        .hp-m-compare {
          min-height: 34px;
          padding: 0 11px;
          border: 1px solid rgba(13,129,130,.22);
          border-radius: 999px;
          background: rgba(13,129,130,.07);
          color: #075F60;
          font: inherit;
          font-size: 11px;
          font-weight: 900;
          cursor: pointer;
        }

        .hp-m-compare.is-selected {
          border-color: #D7B56D;
          background: #D7B56D;
          color: #075F60;
        }

        .hp-m-compare:disabled {
          opacity: .45;
          cursor: not-allowed;
        }

        .hp-compare-bar {
          position: fixed;
          z-index: 9998;
          left: 50%;
          bottom: 18px;
          transform: translateX(-50%);
          width: min(560px, calc(100% - 28px));
          min-height: 66px;
          padding: 10px 12px 10px 16px;
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 18px;
          background: #075F60;
          box-shadow: 0 18px 48px rgba(3,56,61,.30);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          color: #fff;
        }

        .hp-compare-bar-copy {
          min-width: 0;
          display: grid;
          gap: 2px;
        }

        .hp-compare-bar-copy strong {
          color: #fff;
          font-size: 13px;
          font-weight: 900;
        }

        .hp-compare-bar-copy span {
          color: rgba(255,255,255,.72);
          font-size: 10.5px;
          line-height: 1.3;
        }

        .hp-compare-bar-actions {
          display: flex;
          align-items: center;
          gap: 7px;
          flex-shrink: 0;
        }

        .hp-compare-clear,
        .hp-compare-open {
          min-height: 38px;
          padding: 0 13px;
          border-radius: 999px;
          font: inherit;
          font-size: 11px;
          font-weight: 900;
          cursor: pointer;
        }

        .hp-compare-clear {
          border: 0;
          background: transparent;
          color: rgba(255,255,255,.78);
        }

        .hp-compare-open {
          border: 1px solid #D7B56D;
          background: #D7B56D;
          color: #075F60;
          box-shadow: 0 8px 18px rgba(0,0,0,.14);
        }

        .hp-compare-open:disabled {
          opacity: .45;
          cursor: not-allowed;
        }

        .hp-compare-overlay {
          position: fixed;
          z-index: 9999;
          inset: 0;
          padding: 24px;
          background: rgba(3,56,61,.48);
          backdrop-filter: blur(5px);
          -webkit-backdrop-filter: blur(5px);
          display: grid;
          place-items: center;
          font-family: "DM Sans", Inter, Arial, sans-serif;
        }

        .hp-compare-overlay,
        .hp-compare-overlay * {
          box-sizing: border-box;
        }

        .hp-compare-panel {
          width: min(900px, 100%);
          max-height: min(82vh, 760px);
          overflow: auto;
          border: 1px solid rgba(13,129,130,.18);
          border-radius: 24px;
          background: #fff;
          box-shadow: 0 30px 80px rgba(3,56,61,.28);
          padding: 22px;
        }

        .hp-compare-head {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 18px;
          margin-bottom: 16px;
          padding-bottom: 14px;
          border-bottom: 1px solid rgba(13,129,130,.14);
        }

        .hp-compare-head > div {
          display: grid;
          gap: 4px;
        }

        .hp-compare-head span {
          color: #0D8182;
          font-size: 9px;
          font-weight: 900;
          letter-spacing: .14em;
          text-transform: uppercase;
        }

        .hp-compare-head h3 {
          margin: 0;
          color: #075F60;
          font-family: "DM Serif Display", Georgia, serif;
          font-size: 27px;
          font-weight: 400;
          line-height: 1.08;
        }

        .hp-compare-close {
          width: 36px;
          height: 36px;
          border: 1px solid rgba(13,129,130,.16);
          border-radius: 50%;
          background: #F3F8F7;
          color: #075F60;
          font-size: 24px;
          line-height: 1;
          cursor: pointer;
          flex: 0 0 36px;
        }

        .hp-compare-grid {
          display: grid;
          gap: 10px;
        }

        .hp-compare-package {
          min-width: 0;
          padding: 16px;
          border: 1px solid rgba(13,129,130,.15);
          border-radius: 18px;
          background: linear-gradient(180deg, #fff 0%, #F8FBFA 100%);
          display: flex;
          flex-direction: column;
        }

        .hp-compare-category {
          color: #0D8182;
          font-size: 8.5px;
          font-weight: 900;
          letter-spacing: .1em;
          text-transform: uppercase;
        }

        .hp-compare-package h4 {
          margin: 6px 0 8px;
          color: #12302D;
          font-family: "DM Serif Display", Georgia, serif;
          font-size: 19px;
          font-weight: 400;
          line-height: 1.12;
        }

        .hp-compare-price {
          color: #0D8182;
          font-size: 14px;
          font-weight: 900;
        }

        .hp-compare-stat {
          margin-top: 13px;
          padding: 9px 10px;
          border-radius: 11px;
          background: rgba(13,129,130,.07);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }

        .hp-compare-stat span {
          color: #5C7875;
          font-size: 10px;
          font-weight: 800;
        }

        .hp-compare-stat b {
          color: #075F60;
          font-size: 14px;
        }

        .hp-compare-highlights {
          margin-top: 13px;
          flex: 1;
        }

        .hp-compare-highlights > span {
          display: block;
          margin-bottom: 7px;
          color: #5C7875;
          font-size: 9px;
          font-weight: 900;
          letter-spacing: .08em;
          text-transform: uppercase;
        }

        .hp-compare-highlights ul {
          margin: 0;
          padding: 0;
          list-style: none;
          display: grid;
          gap: 6px;
        }

        .hp-compare-highlights li {
          position: relative;
          padding-left: 13px;
          color: #385B58;
          font-size: 10.5px;
          line-height: 1.4;
        }

        .hp-compare-highlights li::before {
          content: "";
          position: absolute;
          left: 0;
          top: .55em;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #D7B56D;
        }

        .hp-compare-details {
          margin-top: 14px;
          min-height: 36px;
          padding: 0 11px;
          border-radius: 999px;
          background: #0D8182;
          color: #fff;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          text-decoration: none;
          font-size: 10.5px;
          font-weight: 900;
        }

        .hp-compare-note {
          margin: 14px 0 0;
          color: #6A817F;
          font-size: 10px;
          line-height: 1.5;
          text-align: center;
        }

        @media (max-width: 700px) {
          .hp-other-packages {
            display: none !important;
          }

          .hp-compare-bar {
            bottom: 10px;
            min-height: 58px;
            padding: 8px 9px 8px 12px;
            border-radius: 15px;
          }

          .hp-compare-clear,
          .hp-compare-open {
            min-height: 35px;
            padding: 0 10px;
            font-size: 10.5px;
          }

          .hp-compare-overlay {
            padding:
              calc(18px + env(safe-area-inset-top))
              0
              calc(10px + env(safe-area-inset-bottom));
            place-items: start center;
            overflow: hidden;
            touch-action: pan-y;
          }

          .hp-compare-panel {
            width: calc(100dvw - 32px);
            max-width: 590px;
            height: auto;
            max-height: calc(
              100dvh - 28px -
              env(safe-area-inset-top) -
              env(safe-area-inset-bottom)
            );
            margin: 0;
            border-radius: 22px;
            padding: 16px 10px calc(18px + env(safe-area-inset-bottom));
            overflow-x: hidden;
            overflow-y: auto;
            -webkit-overflow-scrolling: touch;
            overscroll-behavior-y: contain;
            touch-action: pan-y;
          }

          .hp-compare-head {
            position: sticky;
            top: 0;
            z-index: 5;
            margin: -4px -2px 10px;
            padding: 4px 4px 11px;
            align-items: center;
            background: rgba(255,255,255,.97);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
          }

          .hp-compare-head > div {
            min-width: 0;
          }

          .hp-compare-head span {
            font-size: 8.5px;
            letter-spacing: .12em;
          }

          .hp-compare-head h3 {
            font-size: 22px;
            line-height: 1.08;
            white-space: normal;
            overflow-wrap: anywhere;
          }

          .hp-compare-close {
            width: 34px;
            height: 34px;
            flex-basis: 34px;
            font-size: 21px;
          }

          /* Mobile comparison: two equal columns with no horizontal scroll */
          .hp-compare-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            grid-auto-flow: row;
            grid-auto-columns: auto;
            gap: 8px;
            width: 100%;
            overflow-x: hidden;
            overflow-y: visible;
            padding: 1px 0 9px;
            touch-action: pan-y;
          }

          .hp-compare-grid::-webkit-scrollbar {
            display: none;
          }

          .hp-compare-package {
            width: 100%;
            min-width: 0;
            height: auto;
            align-self: start;
            overflow: hidden;
            padding: 12px 10px 11px;
            border-radius: 15px;
          }

          .hp-compare-category {
            font-size: 8px;
          }

          .hp-compare-package h4 {
            margin: 5px 0 6px;
            font-size: 15.5px;
            line-height: 1.08;
            overflow-wrap: anywhere;
          }

          .hp-compare-price {
            display: block;
            max-width: 100%;
            font-size: 11.5px;
            line-height: 1.3;
            white-space: normal;
            overflow-wrap: anywhere;
          }

          .hp-compare-stat {
            margin-top: 10px;
            padding: 8px 9px;
          }

          .hp-compare-stat span {
            font-size: 9.5px;
          }

          .hp-compare-stat b {
            font-size: 13px;
          }

          .hp-compare-highlights {
            margin-top: 10px;
          }

          .hp-compare-highlights > span {
            margin-bottom: 6px;
            font-size: 8.5px;
          }

          .hp-compare-highlights ul {
            gap: 5px;
          }

          .hp-compare-highlights li {
            padding-left: 11px;
            font-size: 9px;
            line-height: 1.3;
            overflow-wrap: anywhere;
          }

          .hp-compare-details {
            min-height: 32px;
            margin-top: 10px;
            padding: 0 8px;
            font-size: 9px;
            white-space: nowrap;
          }

          .hp-compare-note {
            margin: 10px 0 8px;
            padding: 0 4px;
            font-size: 9.5px;
          }

          .hp-compare-panel::after {
            content: "";
            display: block;
            height: 8px;
          }

          .hp-m-actions {
            margin-top: 2px;
          }
        }

        @media (max-width: 390px) {
          .hp-compare-panel {
            padding-left: 10px;
            padding-right: 10px;
          }

          .hp-compare-grid {
            gap: 7px;
            padding-right: 0;
          }

          .hp-compare-head h3 {
            font-size: 20px;
          }

          .hp-compare-package {
            padding: 11px 9px 10px;
          }

          .hp-compare-package h4 {
            font-size: 14.5px;
          }
        }

        /* =========================================================
           ACCESSIBLE TEXT SIZING
           Larger supporting copy for senior and low-vision users.
        ========================================================= */

        .hp-eyebrow-text,
        .hp-card-eyebrow,
        .hp-other-kicker,
        .hp-bottom-cta-eyebrow,
        .hp-core-heading > span {
          font-size: 14px !important;
          line-height: 1.45 !important;
        }

        .hp-desktop-explore,
        .hp-card-price-full,
        .hp-other-open-link,
        .hp-other-directory-category small,
        .hp-other-directory-compare,
        .hp-card-more,
        .hp-card-link,
        .hp-package-group-label,
        .hp-compare-toggle,
        .hp-m-compare {
          font-size: 14px !important;
          line-height: 1.45 !important;
        }

        .hp-card-count,
        .hp-card-seal-label {
          font-size: 12px !important;
          line-height: 1.35 !important;
        }

        .hp-card-item-text,
        .hp-other-packages-head p,
        .hp-other-directory-category strong,
        .hp-other-directory-main > span:first-child,
        .hp-other-directory-main strong,
        .hp-core-heading p,
        .hp-core-item,
        .hp-bottom-cta-desc {
          font-size: 16px !important;
          line-height: 1.6 !important;
        }

        .hp-cta-primary,
        .hp-cta-secondary,
        .hp-mobile-explore-btn {
          font-size: 15px !important;
        }

        .hp-compare-bar-copy strong {
          font-size: 16px !important;
        }

        .hp-compare-bar-copy span,
        .hp-compare-clear,
        .hp-compare-open,
        .hp-compare-head span,
        .hp-compare-category,
        .hp-compare-stat span,
        .hp-compare-highlights > span,
        .hp-compare-note {
          font-size: 13px !important;
          line-height: 1.45 !important;
        }

        .hp-compare-package h4 {
          font-size: 20px !important;
          line-height: 1.2 !important;
        }

        .hp-compare-price,
        .hp-compare-stat b {
          font-size: 16px !important;
        }

        .hp-compare-highlights li,
        .hp-compare-details {
          font-size: 14px !important;
          line-height: 1.5 !important;
        }

        @media (max-width: 720px) {
          .hp-desc {
            font-size: 16px !important;
            line-height: 1.75 !important;
          }

          .hp-m-group-copy strong {
            font-size: 20px !important;
            line-height: 1.25 !important;
          }

          .hp-m-group-copy small,
          .hp-m-package-count {
            font-size: 13px !important;
            line-height: 1.4 !important;
          }

          .hp-m-package-copy strong {
            font-size: 18px !important;
            line-height: 1.3 !important;
          }

          .hp-m-package-copy span {
            font-size: 15px !important;
          }

          .hp-m-compare,
          .hp-m-package-view,
          .hp-mobile-explore-btn {
            min-height: 42px;
            font-size: 14px !important;
          }

          .hp-compare-head span,
          .hp-compare-category,
          .hp-compare-stat span,
          .hp-compare-highlights > span,
          .hp-compare-note {
            font-size: 12px !important;
          }

          .hp-compare-package h4 {
            font-size: 17px !important;
            line-height: 1.22 !important;
          }

          .hp-compare-price,
          .hp-compare-stat b {
            font-size: 15px !important;
          }

          .hp-compare-highlights li,
          .hp-compare-details,
          .hp-compare-clear,
          .hp-compare-open {
            font-size: 13px !important;
            line-height: 1.45 !important;
          }

          .hp-compare-details {
            min-height: 38px;
            width: 100%;
            padding-left: 6px;
            padding-right: 6px;
            gap: 4px;
            white-space: normal;
            text-align: center;
          }
        }

        /* Final compare layout lock: always two columns, never horizontal scroll */
        .hp-compare-grid {
          display: grid !important;
          grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          grid-auto-flow: row !important;
          grid-auto-columns: auto !important;
          width: 100% !important;
          max-width: 100% !important;
          overflow-x: hidden !important;
        }

        .hp-compare-package {
          width: auto !important;
          min-width: 0 !important;
          max-width: 100% !important;
        }

      `}</style>
    </section>
  );
}
