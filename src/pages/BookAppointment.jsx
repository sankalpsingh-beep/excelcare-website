import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  CheckCircle2,
  UserRound,
} from "lucide-react";

import ContactFooter from "../components/home/ContactFooter";
import {
  addLead,
  getTomorrowDate,
} from "../utils/supabaseLeadService";

/* =========================================================
   BRAND COLORS
   ========================================================= */

const C = {
  teal: "#0D8182",
  tealDark: "#0D8182",
  tealDeep: "#0D8182",
  tealMid: "#0D8182",
  tealGlow: "#0D8182",

  tealSoft: "rgba(13,129,130,0.14)",
  tealFaint: "rgba(13,129,130,0.08)",

  tealDeepSoft: "#eefafa",

  gold: "#D7B56D",
  goldLight: "#E4CA8A",

  white: "#ffffff",
  offWhite: "#eefafa",

  ink: "#0D8182",
  bodyDark: "#0b4f50",
  bodyMid: "#4b7378",

  border: "rgba(13,129,130,0.16)",
  error: "#0D8182",

  fD: '"DM Serif Display","Playfair Display",Georgia,serif',
  fB: '"DM Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif',
};

/* =========================================================
   SPECIALITIES
   ========================================================= */

const SPECIALITIES = [
  "Cardiology",
  "Orthopedics",
  "Radiology",
  "Neurology",
  "Gastroenterology",
  "Pediatrics",
  "Gynecology & Obstetrics",
  "General & Laparoscopic Surgery",
  "Dermatology",
  "Geriatric Medicine",
  "ENT (Otorhinolaryngology)",
  "Nephrology",
  "Pulmonology",
  "Urology",
  "Oncology",
  "Oral and Maxillofacial Surgery",
  "Dental & Maxillofacial",
  "Vascular Surgery",
  "Neurosurgery",
  "Anaesthesiology, Critical Care & Palliative Care",
  "Internal Medicine",
  "Surgical Gastroenterology",
  "Diabetology",
  "Psychology & Rehabilitation",
  "Psychiatry",
  "Yoga Therapy",
  "Other / Not sure",
];

/* =========================================================
   DOCTORS
   ========================================================= */

const NO_PREFERENCE = "No preference / Assign by front office";

const DOCTORS_BY_SPECIALITY = {
  Cardiology: [
    NO_PREFERENCE,
    "Dr Suresh Krishnamurthy",
    "Dr D Manjunath",
  ],

  Orthopedics: [
    NO_PREFERENCE,
    "Dr HPC Khincha",
    "Dr Sandeep Dixit",
    "Dr Karthick Hunse",
    "Dr Prashanth Jain K",
    "Dr Akshay Dhanda",
    "Dr Barath Suresh",
  ],

  Radiology: [
    NO_PREFERENCE,
    "Dr Surya J",
  ],

  Neurology: [
    NO_PREFERENCE,
  ],

  Gastroenterology: [
    NO_PREFERENCE,
    "Dr Aashik Y S",
  ],

  Pediatrics: [
    NO_PREFERENCE,
  ],

  "Gynecology & Obstetrics": [
    NO_PREFERENCE,
    "Dr Shobha Gudi",
  ],

  "General & Laparoscopic Surgery": [
    NO_PREFERENCE,
    "Dr Shivakumar S",
    "Dr Sujay B R",
    "Dr Ashwini GT",
    "Dr Ramesh S K",
    "Dr Ramesh T S",
  ],

  Dermatology: [
    NO_PREFERENCE,
    "Dr Govind Mittal",
    "Dr Rashmi Agarwal",
    "Dr Tushara Jaiprakash",
  ],

  "Geriatric Medicine": [
    NO_PREFERENCE,
    "Dr Roopa Suresh",
  ],

  "ENT (Otorhinolaryngology)": [
    NO_PREFERENCE,
    "Dr P Lakshmi",
    "Dr Lakshmi Shantharam",
    "Dr Nagamani YS",
    "Dr Sridutt Shekar",
  ],

  Nephrology: [
    NO_PREFERENCE,
    "Dr Arun Gunavardhanan",
  ],

  Pulmonology: [
    NO_PREFERENCE,
    "Dr Suma Prasanna Kumar",
    "Dr Darsana G",
    "Dr Preethu P",
  ],

  Urology: [
    NO_PREFERENCE,
    "Dr Venkatesh G K",
    "Dr Uday Bhaskar",
  ],

  Oncology: [
    NO_PREFERENCE,
    "Dr Gopinath K S",
    "Dr Lokanath D",
    "Dr Amarendra S",
    "Dr Shivananda Swamy",
  ],

  "Oral and Maxillofacial Surgery": [
    NO_PREFERENCE,
    "Dr Abhijit Joshi",
  ],

  "Dental & Maxillofacial": [
    NO_PREFERENCE,
  ],

  "Vascular Surgery": [
    NO_PREFERENCE,
    "Dr Gurunathreddy B",
  ],

  Neurosurgery: [
    NO_PREFERENCE,
    "Dr Ramesh Ranganathan",
    "Dr Sridhar G",
  ],

  "Anaesthesiology, Critical Care & Palliative Care": [
    NO_PREFERENCE,
    "Dr Srinivasa S",
  ],

  "Internal Medicine": [
    NO_PREFERENCE,
    "Dr Anupama Hegde",
    "Dr Sangeetha G B",
    "Dr Sharat D Hegde",
  ],

  "Surgical Gastroenterology": [
    NO_PREFERENCE,
    "Dr Adithya G K",
    "Dr Sanjana Gopal",
  ],

  Diabetology: [
    NO_PREFERENCE,
    "Dr Rashmi G R",
  ],

  "Psychology & Rehabilitation": [
    NO_PREFERENCE,
    "Dr Sandhya Thumsi L",
    "Dr Jigyasa Thakur",
  ],

  Psychiatry: [
    NO_PREFERENCE,
    "Dr Ajith Partha",
  ],

  "Yoga Therapy": [
    NO_PREFERENCE,
    "Nithya Iyer",
  ],

  "Other / Not sure": [
    NO_PREFERENCE,
  ],
};

/* =========================================================
   SOURCE OPTIONS
   ========================================================= */

const SOURCE_OPTIONS = [
  "Referral",
  "Instagram",
  "Facebook",
  "YouTube",
  "LinkedIn",
  "Google Search",
  "Google Ads",
  "Website Direct",
  "Walk-in",
  "Other",
];

/* =========================================================
   EMPTY FORM
   ========================================================= */

const createEmptyForm = () => ({
  patientName: "",
  phone: "",
  email: "",
  speciality: "",
  doctor: "",
  preferredDate: getTomorrowDate(),
  preferredTime: "10:00 AM - 12:00 PM",
  message: "",
  leadSource: "",
  referralName: "",
  otherSource: "",
  consent: false,

  // Honeypot spam field
  company: "",
});

/* =========================================================
   SEO
   ========================================================= */

function useAppointmentSEO() {
  useEffect(() => {
    const previousTitle = document.title;

    document.title =
      "Book Appointment | ExcelCare Hospital Bangalore";

    const description =
      "Book an appointment with ExcelCare Hospital specialists in Banashankari, Bangalore. Submit your preferred department, doctor, date and time for front-office confirmation.";

    const setMeta = (attr, key, content) => {
      let tag = document.querySelector(
        `meta[${attr}="${key}"]`
      );

      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attr, key);
        document.head.appendChild(tag);
      }

      tag.setAttribute("content", content);

      return tag;
    };

    const tags = [
      setMeta(
        "name",
        "description",
        description
      ),

      setMeta(
        "name",
        "robots",
        "index, follow"
      ),

      setMeta(
        "property",
        "og:title",
        "Book Appointment | ExcelCare Hospital"
      ),

      setMeta(
        "property",
        "og:description",
        description
      ),

      setMeta(
        "property",
        "og:type",
        "website"
      ),

      setMeta(
        "property",
        "og:site_name",
        "ExcelCare Hospital"
      ),

      setMeta(
        "name",
        "twitter:card",
        "summary"
      ),

      setMeta(
        "name",
        "twitter:title",
        "Book Appointment | ExcelCare Hospital"
      ),

      setMeta(
        "name",
        "twitter:description",
        description
      ),
    ];

    let canonical =
      document.querySelector(
        'link[rel="canonical"]'
      );

    const createdCanonical = !canonical;

    if (!canonical) {
      canonical =
        document.createElement("link");

      canonical.setAttribute(
        "rel",
        "canonical"
      );

      document.head.appendChild(
        canonical
      );
    }

    canonical.setAttribute(
      "href",
      "https://www.excelcare.in/book-appointment"
    );

    const schema = {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",

      name:
        "Book Appointment - ExcelCare Hospital",

      url:
        "https://www.excelcare.in/book-appointment",

      description,

      about: {
        "@type": "Hospital",

        name:
          "ExcelCare Hospital",

        telephone:
          "+91-80-4905-8888",

        address: {
          "@type": "PostalAddress",
          addressLocality: "Bangalore",
          addressRegion: "Karnataka",
          addressCountry: "IN",
        },
      },
    };

    let script =
      document.getElementById(
        "book-appointment-schema"
      );

    const createdScript = !script;

    if (!script) {
      script =
        document.createElement("script");

      script.type =
        "application/ld+json";

      script.id =
        "book-appointment-schema";

      document.head.appendChild(
        script
      );
    }

    script.textContent =
      JSON.stringify(schema);

    return () => {
      document.title =
        previousTitle;

      tags.forEach((tag) => {
        if (tag?.parentNode) {
          tag.parentNode.removeChild(tag);
        }
      });

      if (
        createdCanonical &&
        canonical?.parentNode
      ) {
        canonical.parentNode.removeChild(
          canonical
        );
      }

      if (
        createdScript &&
        script?.parentNode
      ) {
        script.parentNode.removeChild(
          script
        );
      }
    };
  }, []);
}

/* =========================================================
   TRACKING
   ========================================================= */

function getTrackingData() {
  const params =
    new URLSearchParams(
      window.location.search
    );

  return {
    sourcePage:
      window.location.pathname,

    pageUrl:
      window.location.href,

    referrer:
      document.referrer || "Direct",

    utmSource:
      params.get("utm_source") ||
      "Website Direct",

    utmMedium:
      params.get("utm_medium") ||
      "Website",

    utmCampaign:
      params.get("utm_campaign") ||
      "Direct Visit",

    utmTerm:
      params.get("utm_term") || "",

    utmContent:
      params.get("utm_content") || "",
  };
}

/* =========================================================
   SUBMIT TO SUPABASE
   ========================================================= */

async function submitAppointmentLead(
  payload
) {
  const leadPayload = {
    ...payload,
    ...getTrackingData(),
  };

  return addLead(leadPayload);
}

/* =========================================================
   COMPONENT
   ========================================================= */

export default function BookAppointment() {
  useAppointmentSEO();

  const [form, setForm] =
    useState(() => createEmptyForm());

  const [errors, setErrors] =
    useState({});

  const [
    submittedName,
    setSubmittedName,
  ] = useState("");

  const [
    submitError,
    setSubmitError,
  ] = useState("");

  const [
    isSubmitting,
    setIsSubmitting,
  ] = useState(false);

  /* ---------------------------------------------------------
     Doctors according to selected speciality
     --------------------------------------------------------- */

  const doctors = useMemo(() => {
    return (
      DOCTORS_BY_SPECIALITY[
        form.speciality
      ] || [NO_PREFERENCE]
    );
  }, [form.speciality]);

  /* ---------------------------------------------------------
     Update field
     --------------------------------------------------------- */

  const update = (
    field,
    value
  ) => {
    setForm((prev) => {
      const next = {
        ...prev,
        [field]: value,
      };

      /*
        When speciality changes,
        automatically set doctor to
        "No preference".
      */

      if (
        field === "speciality"
      ) {
        next.doctor =
          DOCTORS_BY_SPECIALITY[
            value
          ]?.[0] ||
          NO_PREFERENCE;
      }

      /*
        Reset conditional source
        fields whenever source changes.
      */

      if (
        field === "leadSource"
      ) {
        next.referralName = "";
        next.otherSource = "";
      }

      return next;
    });

    setErrors((prev) => ({
      ...prev,
      [field]: "",
    }));

    setSubmitError("");
    setSubmittedName("");
  };

  /* ---------------------------------------------------------
     Validation
     --------------------------------------------------------- */

  const validate = () => {
    const nextErrors = {};

    const phone =
      form.phone.replace(
        /\D/g,
        ""
      );

    const tomorrow =
      getTomorrowDate();

    if (
      !form.patientName.trim()
    ) {
      nextErrors.patientName =
        "Please enter patient name";
    }

    if (
      !/^[6-9]\d{9}$/.test(
        phone
      )
    ) {
      nextErrors.phone =
        "Enter a valid 10-digit mobile number";
    }

    if (
      form.email.trim() &&
      !/^\S+@\S+\.\S+$/.test(
        form.email.trim()
      )
    ) {
      nextErrors.email =
        "Enter a valid email address";
    }

    if (
      !form.speciality
    ) {
      nextErrors.speciality =
        "Please select a department / speciality";
    }

    if (
      !form.leadSource
    ) {
      nextErrors.leadSource =
        "Please select source";
    }

    if (
      form.leadSource ===
        "Referral" &&
      !form.referralName.trim()
    ) {
      nextErrors.referralName =
        "Please enter referrer name";
    }

    if (
      form.leadSource ===
        "Other" &&
      !form.otherSource.trim()
    ) {
      nextErrors.otherSource =
        "Please mention source";
    }

    if (
      !form.preferredDate
    ) {
      nextErrors.preferredDate =
        "Please select preferred date";
    }

    if (
      form.preferredDate &&
      form.preferredDate <
        tomorrow
    ) {
      nextErrors.preferredDate =
        "Please select a future date";
    }

    if (
      !form.consent
    ) {
      nextErrors.consent =
        "Please confirm consent to contact the patient";
    }

    /*
      Honeypot spam protection.
      Real users never see this field.
    */

    if (form.company) {
      nextErrors.form =
        "Submission could not be processed";
    }

    setErrors(
      nextErrors
    );

    return (
      Object.keys(
        nextErrors
      ).length === 0
    );
  };

  /* ---------------------------------------------------------
     Submit
     --------------------------------------------------------- */

  const handleSubmit =
    async (event) => {
      event.preventDefault();

      if (!validate()) {
        return;
      }

      setIsSubmitting(true);
      setSubmitError("");

      try {
        await submitAppointmentLead(
          {
            patientName:
              form.patientName.trim(),

            phone:
              form.phone.replace(
                /\D/g,
                ""
              ),

            email:
              form.email.trim(),

            speciality:
              form.speciality,

            doctor:
              form.doctor ||
              NO_PREFERENCE,

            preferredDate:
              form.preferredDate,

            preferredTime:
              form.preferredTime,

            message:
              form.message.trim(),

            leadSource:
              form.leadSource,

            referralName:
              form.leadSource ===
              "Referral"
                ? form.referralName.trim()
                : "",

            otherSource:
              form.leadSource ===
              "Other"
                ? form.otherSource.trim()
                : "",
          }
        );

        setSubmittedName(
          form.patientName.trim()
        );

        setForm(
          createEmptyForm()
        );

        setErrors({});
      } catch (error) {
        console.error(
          "Appointment submission error:",
          error
        );

        setSubmitError(
          error?.message ||
            "Unable to submit appointment request. Please call 080 4905 8888."
        );
      } finally {
        setIsSubmitting(false);
      }
    };

  /* =========================================================
     UI
     ========================================================= */

  return (
    <>
      <main className="booking-page">
        <section className="booking-section">
          {/* Decorative background elements */}

          <div className="booking-bg-circle booking-bg-circle-one" />
          <div className="booking-bg-circle booking-bg-circle-two" />

          <div className="booking-container">
            {/* ===============================================
                APPOINTMENT FORM ONLY
                =============================================== */}

            <form
              className="booking-card"
              onSubmit={handleSubmit}
              noValidate
            >
              {/* Error message */}

              {submitError && (
                <div
                  className="booking-error"
                  role="alert"
                >
                  {submitError}
                </div>
              )}

              {/* Form heading */}

              <div className="booking-card-head">
                <div className="booking-card-icon">
                  <UserRound
                    size={22}
                  />
                </div>

                <div>
                  <strong>
                    Patient Details
                  </strong>

                  <span>
                    Complete all fields
                    marked Required
                  </span>
                </div>
              </div>

              {/* Honeypot spam field */}

              <input
                className="booking-hp"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={
                  form.company
                }
                onChange={(
                  event
                ) =>
                  update(
                    "company",
                    event.target
                      .value
                  )
                }
                aria-hidden="true"
              />

              <div className="booking-form-grid">
                {/* ===========================================
                    PATIENT NAME
                    =========================================== */}

                <label className="booking-required-field">
                  <span className="booking-field-label">
                    Patient Name

                    <span className="booking-required-badge">
                      Required
                    </span>
                  </span>

                  <input
                    required
                    aria-required="true"
                    aria-invalid={Boolean(
                      errors.patientName
                    )}
                    value={
                      form.patientName
                    }
                    onChange={(
                      event
                    ) =>
                      update(
                        "patientName",
                        event.target
                          .value
                      )
                    }
                    placeholder="Enter patient name"
                    autoComplete="name"
                    maxLength={80}
                  />

                  {errors.patientName && (
                    <small>
                      {
                        errors.patientName
                      }
                    </small>
                  )}
                </label>

                {/* ===========================================
                    MOBILE
                    =========================================== */}

                <label className="booking-required-field">
                  <span className="booking-field-label">
                    Mobile Number

                    <span className="booking-required-badge">
                      Required
                    </span>
                  </span>

                  <input
                    required
                    aria-required="true"
                    aria-invalid={Boolean(
                      errors.phone
                    )}
                    value={
                      form.phone
                    }
                    onChange={(
                      event
                    ) =>
                      update(
                        "phone",
                        event.target.value
                          .replace(
                            /\D/g,
                            ""
                          )
                          .slice(
                            0,
                            10
                          )
                      )
                    }
                    placeholder="10-digit mobile number"
                    inputMode="numeric"
                    autoComplete="tel"
                    maxLength={10}
                  />

                  {errors.phone && (
                    <small>
                      {errors.phone}
                    </small>
                  )}
                </label>

                {/* ===========================================
                    EMAIL
                    =========================================== */}

                <label>
                  <span className="booking-field-label">
                    Email

                    <span className="booking-optional">
                      Optional
                    </span>
                  </span>

                  <input
                    value={
                      form.email
                    }
                    onChange={(
                      event
                    ) =>
                      update(
                        "email",
                        event.target
                          .value
                      )
                    }
                    placeholder="patient@email.com"
                    type="email"
                    autoComplete="email"
                    maxLength={100}
                  />

                  {errors.email && (
                    <small>
                      {errors.email}
                    </small>
                  )}
                </label>

                {/* ===========================================
                    SPECIALITY
                    =========================================== */}

                <label className="booking-required-field">
                  <span className="booking-field-label">
                    Preferred Department /
                    Speciality

                    <span className="booking-required-badge">
                      Required
                    </span>
                  </span>

                  <select
                    required
                    aria-required="true"
                    aria-invalid={Boolean(
                      errors.speciality
                    )}
                    value={
                      form.speciality
                    }
                    onChange={(
                      event
                    ) =>
                      update(
                        "speciality",
                        event.target
                          .value
                      )
                    }
                  >
                    <option value="">
                      Select department /
                      speciality
                    </option>

                    {SPECIALITIES.map(
                      (item) => (
                        <option
                          key={item}
                          value={
                            item
                          }
                        >
                          {item}
                        </option>
                      )
                    )}
                  </select>

                  {errors.speciality && (
                    <small>
                      {
                        errors.speciality
                      }
                    </small>
                  )}
                </label>

                {/* ===========================================
                    DOCTOR
                    =========================================== */}

                <label>
                  <span className="booking-field-label">
                    Preferred Doctor

                    <span className="booking-optional">
                      Optional
                    </span>
                  </span>

                  <select
                    value={
                      form.doctor
                    }
                    onChange={(
                      event
                    ) =>
                      update(
                        "doctor",
                        event.target
                          .value
                      )
                    }
                    disabled={
                      !form.speciality
                    }
                  >
                    {!form.speciality && (
                      <option value="">
                        Select department
                        first
                      </option>
                    )}

                    {form.speciality &&
                      doctors.map(
                        (doctor) => (
                          <option
                            key={
                              doctor
                            }
                            value={
                              doctor
                            }
                          >
                            {
                              doctor
                            }
                          </option>
                        )
                      )}
                  </select>
                </label>

                {/* ===========================================
                    DATE
                    =========================================== */}

                <label className="booking-required-field">
                  <span className="booking-field-label">
                    Preferred Date

                    <span className="booking-required-badge">
                      Required
                    </span>
                  </span>

                  <input
                    required
                    aria-required="true"
                    aria-invalid={Boolean(
                      errors.preferredDate
                    )}
                    value={
                      form.preferredDate
                    }
                    onChange={(
                      event
                    ) =>
                      update(
                        "preferredDate",
                        event.target
                          .value
                      )
                    }
                    type="date"
                    min={getTomorrowDate()}
                  />

                  {errors.preferredDate && (
                    <small>
                      {
                        errors.preferredDate
                      }
                    </small>
                  )}
                </label>

                {/* ===========================================
                    TIME
                    =========================================== */}

                <label>
                  <span className="booking-field-label">
                    Preferred Time
                  </span>

                  <select
                    value={
                      form.preferredTime
                    }
                    onChange={(
                      event
                    ) =>
                      update(
                        "preferredTime",
                        event.target
                          .value
                      )
                    }
                  >
                    <option>
                      10:00 AM - 12:00 PM
                    </option>

                    <option>
                      12:00 PM - 02:00 PM
                    </option>

                    <option>
                      02:00 PM - 04:00 PM
                    </option>

                    <option>
                      04:00 PM - 06:00 PM
                    </option>

                    <option>
                      Emergency / Earliest
                      Available
                    </option>
                  </select>
                </label>

                {/* ===========================================
                    SOURCE
                    =========================================== */}

                <label className="booking-required-field">
                  <span className="booking-field-label">
                    Source

                    <span className="booking-required-badge">
                      Required
                    </span>
                  </span>

                  <select
                    required
                    aria-required="true"
                    aria-invalid={Boolean(
                      errors.leadSource
                    )}
                    value={
                      form.leadSource
                    }
                    onChange={(
                      event
                    ) =>
                      update(
                        "leadSource",
                        event.target
                          .value
                      )
                    }
                  >
                    <option value="">
                      Select source
                    </option>

                    {SOURCE_OPTIONS.map(
                      (item) => (
                        <option
                          key={item}
                          value={
                            item
                          }
                        >
                          {item}
                        </option>
                      )
                    )}
                  </select>

                  {errors.leadSource && (
                    <small>
                      {
                        errors.leadSource
                      }
                    </small>
                  )}
                </label>

                {/* ===========================================
                    REFERRAL NAME
                    =========================================== */}

                {form.leadSource ===
                  "Referral" && (
                  <label className="booking-required-field">
                    <span className="booking-field-label">
                      Referrer Name

                      <span className="booking-required-badge">
                        Required
                      </span>
                    </span>

                    <input
                      required
                      aria-required="true"
                      aria-invalid={Boolean(
                        errors.referralName
                      )}
                      value={
                        form.referralName
                      }
                      onChange={(
                        event
                      ) =>
                        update(
                          "referralName",
                          event
                            .target
                            .value
                        )
                      }
                      placeholder="Enter referrer name"
                      maxLength={
                        100
                      }
                    />

                    {errors.referralName && (
                      <small>
                        {
                          errors.referralName
                        }
                      </small>
                    )}
                  </label>
                )}

                {/* ===========================================
                    OTHER SOURCE
                    =========================================== */}

                {form.leadSource ===
                  "Other" && (
                  <label className="booking-required-field">
                    <span className="booking-field-label">
                      Mention Source

                      <span className="booking-required-badge">
                        Required
                      </span>
                    </span>

                    <input
                      required
                      aria-required="true"
                      aria-invalid={Boolean(
                        errors.otherSource
                      )}
                      value={
                        form.otherSource
                      }
                      onChange={(
                        event
                      ) =>
                        update(
                          "otherSource",
                          event
                            .target
                            .value
                        )
                      }
                      placeholder="Please mention source"
                      maxLength={
                        100
                      }
                    />

                    {errors.otherSource && (
                      <small>
                        {
                          errors.otherSource
                        }
                      </small>
                    )}
                  </label>
                )}

                {/* ===========================================
                    MESSAGE
                    =========================================== */}

                <label className="booking-full">
                  <span className="booking-field-label">
                    Concern / Message

                    <span className="booking-optional">
                      Optional
                    </span>
                  </span>

                  <textarea
                    value={
                      form.message
                    }
                    onChange={(
                      event
                    ) =>
                      update(
                        "message",
                        event.target.value.slice(
                          0,
                          500
                        )
                      )
                    }
                    placeholder="Briefly mention symptoms or appointment requirement"
                    rows={4}
                    maxLength={500}
                  />
                </label>

                {/* ===========================================
                    CONSENT
                    =========================================== */}

                <label className="booking-consent booking-full booking-required-field">
                  <input
                    required
                    aria-required="true"
                    aria-invalid={Boolean(
                      errors.consent
                    )}
                    type="checkbox"
                    checked={
                      form.consent
                    }
                    onChange={(
                      event
                    ) =>
                      update(
                        "consent",
                        event.target
                          .checked
                      )
                    }
                  />

                  <span>
                    I agree that
                    Excelcare Hospital may
                    contact the patient for
                    appointment confirmation and
                    that I have read the{" "}
                    <Link to="/privacy-policy">
                      Privacy Policy
                    </Link>{" "}
                    and{" "}
                    <Link to="/terms-and-conditions">
                      Terms &amp; Conditions
                    </Link>.

                    <span className="booking-required-badge booking-required-inline">
                      Required
                    </span>
                  </span>
                </label>

                {errors.consent && (
                  <small className="booking-full consent-error">
                    {errors.consent}
                  </small>
                )}

                {errors.form && (
                  <small className="booking-full consent-error">
                    {errors.form}
                  </small>
                )}
              </div>

              {/* =============================================
                  SUBMIT BUTTON
                  ============================================= */}

              <button
                className="booking-submit"
                type="submit"
                disabled={
                  isSubmitting
                }
              >
                {isSubmitting
                  ? "Submitting..."
                  : "Submit Appointment Request"}

                <CalendarDays
                  size={18}
                />
              </button>

              <p className="booking-note">
                For emergency, call{" "}
                <a href="tel:08049058810">
                  080 4905 8810
                </a>{" "}
                directly.
              </p>
            </form>
          </div>
        </section>

        {/* ===================================================
            THANK YOU MODAL
            =================================================== */}

        {submittedName && (
          <div
            className="thankyou-modal-backdrop"
            role="presentation"
          >
            <div
              className="thankyou-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="thankyou-title"
              aria-describedby="thankyou-message"
            >
              <div className="thankyou-icon">
                <CheckCircle2
                  size={34}
                />
              </div>

              <h2 id="thankyou-title">
                Thank you,{" "}
                {submittedName}.
              </h2>

              <p id="thankyou-message">
                Your appointment request
                has been submitted
                successfully. Our team
                will contact you shortly.
              </p>

              <button
                type="button"
                className="thankyou-close-btn"
                onClick={() =>
                  setSubmittedName("")
                }
                autoFocus
              >
                Done
              </button>
            </div>
          </div>
        )}
      </main>

      {/* =====================================================
          STYLES
          ===================================================== */}

      <style>{`
        /* ===================================================
           PAGE
           =================================================== */

        .booking-page {
          width: 100%;
          font-family: ${C.fB};
          background: #eefafa;
          color: ${C.ink};
          overflow-x: hidden;
        }

        .booking-page *,
        .booking-page *::before,
        .booking-page *::after {
          box-sizing: border-box;
        }

        .booking-section {
          position: relative;
          width: 100%;
          min-height: calc(100svh - 80px);
          padding: 54px 0 72px;
          overflow: hidden;

          background:
            radial-gradient(
              circle at 90% 10%,
              rgba(13, 129, 130, 0.10),
              transparent 28%
            ),
            radial-gradient(
              circle at 5% 92%,
              rgba(215, 181, 109, 0.11),
              transparent 25%
            ),
            #eefafa;
        }

        .booking-container {
          position: relative;
          z-index: 2;

          width: min(
            820px,
            calc(100% - 40px)
          );

          margin: 0 auto;
        }

        /* ===================================================
           SUBTLE BACKGROUND CIRCLES
           =================================================== */

        .booking-bg-circle {
          position: absolute;
          pointer-events: none;
          border-radius: 50%;
        }

        .booking-bg-circle-one {
          width: 340px;
          height: 340px;

          top: -190px;
          right: -120px;

          background:
            rgba(
              13,
              129,
              130,
              0.07
            );
        }

        .booking-bg-circle-two {
          width: 280px;
          height: 280px;

          bottom: -160px;
          left: -110px;

          background:
            rgba(
              215,
              181,
              109,
              0.08
            );
        }

        /* ===================================================
           CARD
           =================================================== */

        .booking-card {
          width: 100%;
          padding: 32px;

          border:
            1px solid
            rgba(
              13,
              129,
              130,
              0.14
            );

          border-radius: 28px;

          background:
            rgba(
              255,
              255,
              255,
              0.98
            );

          box-shadow:
            0 20px 55px
            rgba(
              13,
              129,
              130,
              0.12
            );
        }

        /* ===================================================
           CARD HEADER
           =================================================== */

        .booking-card-head {
          display: flex;
          align-items: center;

          gap: 13px;

          margin-bottom: 26px;
        }

        .booking-card-icon {
          width: 48px;
          height: 48px;

          flex:
            0 0 48px;

          display: grid;
          place-items: center;

          border-radius: 15px;

          background:
            rgba(
              13,
              129,
              130,
              0.09
            );

          color: ${C.teal};

          box-shadow:
            inset 0 0 0 1px
            rgba(
              13,
              129,
              130,
              0.13
            );
        }

        .booking-card-head strong {
          display: block;

          color: ${C.teal};

          font-size: 21px;
          font-weight: 800;

          line-height: 1.2;
        }

        .booking-card-head span {
          display: block;

          margin-top: 4px;

          color: ${C.bodyMid};

          font-size: 12px;
          font-weight: 600;
        }

        /* ===================================================
           ERROR
           =================================================== */

        .booking-error {
          margin-bottom: 20px;

          padding:
            13px 15px;

          border:
            1px solid
            rgba(
              13,
              129,
              130,
              0.15
            );

          border-radius: 14px;

          background:
            rgba(
              13,
              129,
              130,
              0.07
            );

          color: ${C.teal};

          font-size: 13px;
          font-weight: 700;

          line-height: 1.5;
        }

        /* ===================================================
           FORM GRID
           =================================================== */

        .booking-form-grid {
          display: grid;

          grid-template-columns:
            repeat(
              2,
              minmax(0, 1fr)
            );

          gap:
            17px 16px;
        }

        .booking-full {
          grid-column:
            1 / -1;
        }

        /* ===================================================
           LABEL
           =================================================== */

        .booking-card label {
          display: grid;

          gap: 7px;

          color: ${C.teal};

          font-size: 12px;
          font-weight: 800;
        }

        .booking-field-label {
          min-height: 20px;

          display: flex;

          align-items: center;
          flex-wrap: wrap;

          gap: 7px;

          line-height: 1.3;
        }

        /* ===================================================
           REQUIRED BADGE
           =================================================== */

        .booking-required-badge {
          display: inline-flex;

          align-items: center;
          justify-content: center;

          min-height: 18px;

          padding:
            3px 7px;

          border-radius:
            999px;

          background:
            ${C.gold};

          color:
            ${C.bodyDark};

          font-size: 7.5px;

          font-weight: 900;

          line-height: 1;

          letter-spacing:
            0.07em;

          text-transform:
            uppercase;
        }

        .booking-required-inline {
          margin-left: 7px;
        }

        /* ===================================================
           OPTIONAL
           =================================================== */

        .booking-optional {
          display: inline-block;

          color:
            ${C.bodyMid};

          font-size:
            10px;

          font-weight:
            600;
        }

        /* ===================================================
           INPUTS
           =================================================== */

        .booking-card input,
        .booking-card select,
        .booking-card textarea {
          width: 100%;
          min-width: 0;

          padding:
            13px 14px;

          border:
            1px solid
            rgba(
              13,
              129,
              130,
              0.17
            );

          border-radius: 12px;

          outline: none;

          background:
            #ffffff;

          color:
            ${C.bodyDark};

          font:
            inherit;

          font-size:
            14px;

          font-weight:
            500;

          transition:
            border-color
              0.2s ease,
            box-shadow
              0.2s ease,
            background
              0.2s ease;
        }

        .booking-card input {
          min-height: 48px;
        }

        .booking-card select {
          min-height: 48px;

          cursor: pointer;
        }

        .booking-card textarea {
          resize: vertical;

          min-height: 105px;

          line-height: 1.6;
        }

        .booking-card input::placeholder,
        .booking-card textarea::placeholder {
          color:
            rgba(
              75,
              115,
              120,
              0.72
            );

          font-weight:
            500;
        }

        .booking-card input:hover,
        .booking-card select:hover,
        .booking-card textarea:hover {
          border-color:
            rgba(
              13,
              129,
              130,
              0.38
            );
        }

        .booking-card input:focus,
        .booking-card select:focus,
        .booking-card textarea:focus {
          border-color:
            ${C.teal};

          background:
            #ffffff;

          box-shadow:
            0 0 0 4px
            rgba(
              13,
              129,
              130,
              0.08
            );
        }

        .booking-card select:disabled {
          cursor:
            not-allowed;

          background:
            #f5f8f8;

          color:
            #75888a;
        }

        /* ===================================================
           REQUIRED INPUT GOLD INDICATOR
           =================================================== */

        .booking-required-field
          > input:not(
            [type="checkbox"]
          ),
        .booking-required-field
          > select {
          border-left:
            4px solid
            ${C.gold};
        }

        /* ===================================================
           VALIDATION MESSAGE
           =================================================== */

        .booking-card small,
        .consent-error {
          color:
            ${C.teal};

          font-size:
            11px;

          font-weight:
            700;

          line-height:
            1.4;
        }

        /* ===================================================
           CONSENT
           =================================================== */

        .booking-consent {
          display:
            flex !important;

          align-items:
            flex-start;

          gap:
            10px !important;

          margin-top:
            2px;

          padding:
            14px 15px;

          border:
            1px solid
            rgba(
              13,
              129,
              130,
              0.15
            );

          border-radius:
            13px;

          background:
            rgba(
              13,
              129,
              130,
              0.06
            );

          color:
            ${C.bodyDark} !important;

          font-size:
            12px !important;

          line-height:
            1.55;

          font-weight:
            600 !important;

          box-shadow:
            inset 4px 0 0
            ${C.gold};
        }

        .booking-consent input {
          width: 18px;
          height: 18px;

          min-height: 18px;

          flex:
            0 0 18px;

          margin-top:
            1px;

          padding: 0;

          accent-color:
            ${C.teal};

          cursor:
            pointer;
        }

        /* ===================================================
           SUBMIT BUTTON
           =================================================== */

        .booking-submit {
          width: 100%;

          min-height: 54px;

          margin-top: 22px;

          padding:
            13px 22px;

          border: 0;

          border-radius:
            999px;

          display:
            inline-flex;

          align-items:
            center;

          justify-content:
            center;

          gap: 9px;

          background:
            ${C.teal};

          color:
            #ffffff;

          font-family:
            ${C.fB};

          font-size:
            14px;

          font-weight:
            800;

          cursor:
            pointer;

          box-shadow:
            0 13px 30px
            rgba(
              13,
              129,
              130,
              0.20
            );

          transition:
            transform
              0.2s ease,
            box-shadow
              0.2s ease,
            opacity
              0.2s ease;
        }

        .booking-submit:hover:not(:disabled) {
          transform:
            translateY(-2px);

          box-shadow:
            0 18px 37px
            rgba(
              13,
              129,
              130,
              0.27
            );
        }

        .booking-submit:active:not(:disabled) {
          transform:
            translateY(0);
        }

        .booking-submit:disabled {
          opacity:
            0.60;

          cursor:
            not-allowed;
        }

        /* ===================================================
           EMERGENCY NOTE
           =================================================== */

        .booking-note {
          margin:
            14px 0 0;

          text-align:
            center;

          color:
            ${C.bodyMid};

          font-size:
            12px;

          font-weight:
            600;

          line-height:
            1.5;
        }

        .booking-note a {
          color:
            ${C.teal};

          font-weight:
            800;

          text-decoration:
            none;
        }

        .booking-note a:hover {
          text-decoration:
            underline;
        }

        /* ===================================================
           HONEYPOT
           =================================================== */

        .booking-hp {
          position:
            absolute !important;

          left:
            -9999px !important;

          width:
            1px !important;

          height:
            1px !important;

          opacity:
            0 !important;

          pointer-events:
            none !important;
        }

        /* ===================================================
           SUCCESS MODAL
           =================================================== */

        .thankyou-modal-backdrop {
          position:
            fixed;

          inset: 0;

          z-index:
            99999;

          display:
            flex;

          align-items:
            center;

          justify-content:
            center;

          padding:
            22px;

          background:
            rgba(
              13,
              129,
              130,
              0.68
            );

          backdrop-filter:
            blur(9px);

          -webkit-backdrop-filter:
            blur(9px);

          animation:
            bookingModalFade
            0.22s ease both;
        }

        .thankyou-modal {
          width:
            min(
              100%,
              430px
            );

          padding:
            34px 28px 30px;

          border:
            1px solid
            rgba(
              255,
              255,
              255,
              0.60
            );

          border-radius:
            27px;

          background:
            #ffffff;

          color:
            ${C.teal};

          text-align:
            center;

          box-shadow:
            0 34px 90px
            rgba(
              13,
              129,
              130,
              0.30
            );

          animation:
            bookingModalScale
            0.26s ease both;
        }

        .thankyou-icon {
          width:
            70px;

          height:
            70px;

          margin:
            0 auto 18px;

          border-radius:
            50%;

          display:
            grid;

          place-items:
            center;

          background:
            rgba(
              13,
              129,
              130,
              0.11
            );

          color:
            ${C.teal};

          box-shadow:
            inset 0 0 0 1px
            rgba(
              13,
              129,
              130,
              0.14
            );
        }

        .thankyou-modal h2 {
          margin: 0;

          color:
            ${C.teal};

          font-family:
            ${C.fD};

          font-size:
            34px;

          line-height:
            1.08;

          font-weight:
            400;

          letter-spacing:
            -0.02em;
        }

        .thankyou-modal p {
          max-width:
            340px;

          margin:
            14px auto 0;

          color:
            ${C.bodyMid};

          font-size:
            14px;

          line-height:
            1.7;

          font-weight:
            600;
        }

        .thankyou-close-btn {
          min-width:
            150px;

          min-height:
            48px;

          margin-top:
            24px;

          padding:
            10px 24px;

          border: 0;

          border-radius:
            999px;

          background:
            ${C.teal};

          color:
            #ffffff;

          font-family:
            ${C.fB};

          font-size:
            13px;

          font-weight:
            800;

          cursor:
            pointer;

          box-shadow:
            0 14px 30px
            rgba(
              13,
              129,
              130,
              0.21
            );

          transition:
            transform
              0.2s ease,
            box-shadow
              0.2s ease;
        }

        .thankyou-close-btn:hover {
          transform:
            translateY(-2px);

          box-shadow:
            0 20px 38px
            rgba(
              13,
              129,
              130,
              0.27
            );
        }

        /* ===================================================
           ANIMATION
           =================================================== */

        @keyframes bookingModalFade {
          from {
            opacity: 0;
          }

          to {
            opacity: 1;
          }
        }

        @keyframes bookingModalScale {
          from {
            opacity: 0;

            transform:
              translateY(12px)
              scale(0.96);
          }

          to {
            opacity: 1;

            transform:
              translateY(0)
              scale(1);
          }
        }

        /* ===================================================
           TABLET
           =================================================== */

        @media (max-width: 820px) {
          .booking-section {
            padding:
              42px 0 60px;
          }

          .booking-container {
            width:
              min(
                720px,
                calc(
                  100% - 28px
                )
              );
          }

          .booking-card {
            padding:
              26px;
          }
        }

        /* ===================================================
           MOBILE
           =================================================== */

        @media (max-width: 620px) {
          .booking-section {
            min-height:
              auto;

            padding:
              24px 0 42px;
          }

          .booking-container {
            width:
              calc(
                100% - 24px
              );
          }

          .booking-card {
            padding:
              20px;

            border-radius:
              22px;

            box-shadow:
              0 14px 36px
              rgba(
                13,
                129,
                130,
                0.10
              );
          }

          .booking-card-head {
            margin-bottom:
              22px;
          }

          .booking-card-icon {
            width:
              44px;

            height:
              44px;

            flex-basis:
              44px;

            border-radius:
              13px;
          }

          .booking-card-head strong {
            font-size:
              19px;
          }

          .booking-card-head span {
            font-size:
              11px;
          }

          .booking-form-grid {
            grid-template-columns:
              1fr;

            gap:
              15px;
          }

          .booking-full {
            grid-column:
              auto;
          }

          .booking-card input,
          .booking-card select,
          .booking-card textarea {
            font-size:
              16px;
          }

          .booking-required-badge {
            min-height:
              18px;

            padding:
              3px 7px;

            font-size:
              7px;
          }

          .booking-submit {
            min-height:
              52px;

            margin-top:
              20px;
          }

          .thankyou-modal {
            padding:
              30px 22px
              26px;

            border-radius:
              23px;
          }

          .thankyou-modal h2 {
            font-size:
              29px;
          }

          .thankyou-icon {
            width:
              62px;

            height:
              62px;
          }

          .thankyou-close-btn {
            width:
              100%;
          }
        }

        /* ===================================================
           SMALL MOBILE
           =================================================== */

        @media (max-width: 390px) {
          .booking-container {
            width:
              calc(
                100% - 18px
              );
          }

          .booking-section {
            padding-top:
              18px;
          }

          .booking-card {
            padding:
              17px;

            border-radius:
              19px;
          }

          .booking-card-head {
            gap:
              10px;
          }

          .booking-card-head strong {
            font-size:
              18px;
          }

          .booking-consent {
            padding:
              12px;
          }
        }

        /* ===================================================
           ACCESSIBILITY
           =================================================== */

        @media (
          prefers-reduced-motion:
          reduce
        ) {
          .booking-page *,
          .booking-page *::before,
          .booking-page *::after {
            animation-duration:
              0.01ms !important;

            animation-iteration-count:
              1 !important;

            transition-duration:
              0.01ms !important;

            scroll-behavior:
              auto !important;
          }
        }
      `}</style>

      <ContactFooter />
    </>
  );
}
