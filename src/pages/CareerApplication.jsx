import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  BriefcaseBusiness,
  CheckCircle2,
  FileText,
  LoaderCircle,
  Mail,
  MapPin,
  Phone,
  Upload,
  UserRound,
} from "lucide-react";

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbyP5DLNCkwC3gFBcUvCnJRXrWi-a7RhW6t93kUJBkOfSYPe3WDWYasEMy3jg7VWK5H1/exec";

const initialFormData = {
  jobRole: "",
  department: "",
  fullName: "",
  email: "",
  phone: "",
  qualification: "",
  experience: "",
  currentLocation: "",
  currentOrganisation: "",
  currentSalary: "",
  expectedSalary: "",
  noticePeriod: "",
  coverMessage: "",
};

const allowedFileTypes = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

const maximumFileSize = 5 * 1024 * 1024;

export default function CareerApplication() {
  const [searchParams] = useSearchParams();

  const roleFromUrl =
    searchParams.get("role") || "General Application";

  const departmentFromUrl =
    searchParams.get("department") || "";

  const [formData, setFormData] = useState({
    ...initialFormData,
    jobRole: roleFromUrl,
    department: departmentFromUrl,
  });

  const [resumeFile, setResumeFile] = useState(null);
  const [resumeError, setResumeError] = useState("");
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedApplication, setSubmittedApplication] =
    useState(null);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setFormError("");
  }

  function handleResumeChange(event) {
    const file = event.target.files?.[0];

    setResumeError("");

    if (!file) {
      setResumeFile(null);
      return;
    }

    if (!allowedFileTypes.includes(file.type)) {
      setResumeFile(null);
      setResumeError(
        "Please upload the résumé as a PDF, DOC or DOCX file."
      );
      event.target.value = "";
      return;
    }

    if (file.size > maximumFileSize) {
      setResumeFile(null);
      setResumeError(
        "The résumé file must be smaller than 5 MB."
      );
      event.target.value = "";
      return;
    }

    setResumeFile(file);
  }

  function validateForm() {
    const requiredFields = [
      ["jobRole", "Job role"],
      ["fullName", "Full name"],
      ["email", "Email address"],
      ["phone", "Phone number"],
      ["qualification", "Qualification"],
      ["experience", "Experience"],
      ["currentLocation", "Current location"],
    ];

    for (const [field, label] of requiredFields) {
      if (!formData[field].trim()) {
        setFormError(`${label} is required.`);
        return false;
      }
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(formData.email)) {
      setFormError("Please enter a valid email address.");
      return false;
    }

    const phoneDigits = formData.phone.replace(/\D/g, "");

    if (phoneDigits.length < 10) {
      setFormError("Please enter a valid phone number.");
      return false;
    }

    if (!resumeFile) {
      setResumeError("Please upload your résumé.");
      return false;
    }

    return true;
  }

  function convertFileToBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = () => resolve(reader.result);

      reader.onerror = () =>
        reject(new Error("Unable to read the résumé file."));

      reader.readAsDataURL(file);
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setFormError("");
    setResumeError("");

    if (!validateForm()) {
      return;
    }

    setSubmitting(true);

    try {
      const resumeBase64 =
        await convertFileToBase64(resumeFile);

      const payload = {
        ...formData,
        resumeBase64,
        resumeFileName: resumeFile.name,
        resumeMimeType: resumeFile.type,
        source: "Hospital Careers Page",
      };

      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(
          "The server did not accept the application."
        );
      }

      const result = await response.json();

      if (!result.success) {
        throw new Error(
          result.message ||
            "The application could not be submitted."
        );
      }

      setSubmittedApplication({
        applicationId: result.applicationId,
        fullName: formData.fullName,
        jobRole: formData.jobRole,
      });
    } catch (error) {
      console.error(error);

      setFormError(
        error.message ||
          "Unable to submit the application. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedApplication) {
    return (
      <main className="career-application-page">
        <section className="career-success-section">
          <div className="career-success-card">
            <div className="career-success-icon">
              <CheckCircle2 size={44} />
            </div>

            <span className="career-label">
              Application submitted
            </span>

            <h1>
              Thank you, {submittedApplication.fullName}.
            </h1>

            <p>
              Your application for{" "}
              <strong>
                {submittedApplication.jobRole}
              </strong>{" "}
              has been submitted successfully.
            </p>

            <div className="career-reference">
              <span>Application reference</span>
              <strong>
                {submittedApplication.applicationId}
              </strong>
            </div>

            <div className="career-success-actions">
              <Link
                to="/careers"
                className="career-primary-button"
              >
                View More Vacancies
              </Link>

              <Link
                to="/"
                className="career-outline-button"
              >
                Return to Homepage
              </Link>
            </div>
          </div>
        </section>

        <CareerApplicationStyles />
      </main>
    );
  }

  return (
    <main className="career-application-page">
      <section className="career-form-hero">
        <div className="career-container">
          <Link
            to="/careers"
            className="career-back-link"
          >
            <ArrowLeft size={17} />
            Back to Careers
          </Link>

          <div className="career-hero-grid">
            <div>
              <span className="career-hero-label">
                <BriefcaseBusiness size={15} />
                Career Application
              </span>

              <h1>
                Apply to join our
                <em> healthcare team.</em>
              </h1>

              <p>
                Complete the application form and upload
                your latest résumé. Our recruitment team
                will review your profile.
              </p>
            </div>

            <div className="career-role-card">
              <span>Applying for</span>

              <h2>{formData.jobRole}</h2>

              <div>
                <MapPin size={15} />
                Banashankari, Bangalore
              </div>

              <div>
                <BriefcaseBusiness size={15} />
                {formData.department ||
                  "Multispeciality Hospital"}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="career-form-section">
        <div className="career-container career-form-layout">
          <form
            className="career-application-form"
            onSubmit={handleSubmit}
            noValidate
          >
            <FormSection
              number="01"
              title="Position details"
              description="Confirm the position you are applying for."
            >
              <div className="career-fields-grid">
                <FormField
                  label="Job role"
                  name="jobRole"
                  value={formData.jobRole}
                  onChange={handleChange}
                  placeholder="Enter job role"
                  required
                />

                <FormField
                  label="Department"
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  placeholder="Enter department"
                />
              </div>
            </FormSection>

            <FormSection
              number="02"
              title="Personal information"
              description="Enter your current contact details."
            >
              <div className="career-fields-grid">
                <FormField
                  label="Full name"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  icon={UserRound}
                  required
                />

                <FormField
                  label="Email address"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  icon={Mail}
                  required
                />

                <FormField
                  label="Phone number"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  icon={Phone}
                  required
                />

                <FormField
                  label="Current location"
                  name="currentLocation"
                  value={formData.currentLocation}
                  onChange={handleChange}
                  placeholder="City, State"
                  icon={MapPin}
                  required
                />
              </div>
            </FormSection>

            <FormSection
              number="03"
              title="Professional information"
              description="Tell us about your qualifications and experience."
            >
              <div className="career-fields-grid">
                <FormField
                  label="Highest qualification"
                  name="qualification"
                  value={formData.qualification}
                  onChange={handleChange}
                  placeholder="Example: B.Sc Nursing"
                  required
                />

                <FormField
                  label="Total experience"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  placeholder="Example: 3 years"
                  required
                />

                <FormField
                  label="Current organisation"
                  name="currentOrganisation"
                  value={formData.currentOrganisation}
                  onChange={handleChange}
                  placeholder="Current employer"
                />

                <FormField
                  label="Notice period"
                  name="noticePeriod"
                  value={formData.noticePeriod}
                  onChange={handleChange}
                  placeholder="Example: 30 days"
                />

                <FormField
                  label="Current salary"
                  name="currentSalary"
                  value={formData.currentSalary}
                  onChange={handleChange}
                  placeholder="Example: ₹4.2 LPA"
                />

                <FormField
                  label="Expected salary"
                  name="expectedSalary"
                  value={formData.expectedSalary}
                  onChange={handleChange}
                  placeholder="Example: ₹5 LPA"
                />
              </div>

              <div className="career-full-field">
                <label htmlFor="coverMessage">
                  Cover message
                  <span>Optional</span>
                </label>

                <textarea
                  id="coverMessage"
                  name="coverMessage"
                  value={formData.coverMessage}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Briefly explain why you are interested in this position."
                />
              </div>
            </FormSection>

            <FormSection
              number="04"
              title="Upload résumé"
              description="Upload your latest résumé or CV."
            >
              <label
                className={`career-resume-upload ${
                  resumeError ? "has-error" : ""
                }`}
              >
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleResumeChange}
                />

                <div className="career-upload-icon">
                  {resumeFile ? (
                    <FileText size={28} />
                  ) : (
                    <Upload size={28} />
                  )}
                </div>

                <div>
                  <strong>
                    {resumeFile
                      ? "Résumé selected"
                      : "Choose your résumé"}
                  </strong>

                  <span>
                    {resumeFile
                      ? resumeFile.name
                      : "PDF, DOC or DOCX · Maximum 5 MB"}
                  </span>
                </div>
              </label>

              {resumeError && (
                <p className="career-field-error">
                  {resumeError}
                </p>
              )}
            </FormSection>

            {formError && (
              <div className="career-form-error">
                {formError}
              </div>
            )}

            <div className="career-submit-row">
              <p>
                By submitting this form, you confirm that
                the information provided is accurate and that you have read the{" "}
                <Link to="/privacy-policy">Privacy Policy</Link> and{" "}
                <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>.
              </p>

              <button
                type="submit"
                className="career-submit-button"
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    <LoaderCircle
                      size={18}
                      className="career-loading-icon"
                    />
                    Submitting
                  </>
                ) : (
                  <>
                    Submit Application
                    <BriefcaseBusiness size={18} />
                  </>
                )}
              </button>
            </div>
          </form>

          <aside className="career-form-sidebar">
            <div className="career-guidance-card">
              <span>Application guidance</span>

              <h3>Before you submit</h3>

              <ul>
                <li>
                  <CheckCircle2 size={17} />
                  Upload an updated résumé.
                </li>

                <li>
                  <CheckCircle2 size={17} />
                  Check your phone number and email.
                </li>

                <li>
                  <CheckCircle2 size={17} />
                  Mention your complete qualification.
                </li>

                <li>
                  <CheckCircle2 size={17} />
                  Provide accurate experience details.
                </li>
              </ul>
            </div>

            <div className="career-support-card">
              <Mail size={23} />

              <h3>Need assistance?</h3>

              <p>
                Contact the hospital HR team for
                application-related support.
              </p>

              <a href="mailto:careers@excelcarehospital.com">
                careers@excelcarehospital.com
              </a>
            </div>
          </aside>
        </div>
      </section>

      <CareerApplicationStyles />
    </main>
  );
}

function FormSection({
  number,
  title,
  description,
  children,
}) {
  return (
    <section className="career-form-block">
      <div className="career-form-heading">
        <div className="career-form-number">{number}</div>

        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
      </div>

      {children}
    </section>
  );
}

function FormField({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  icon: Icon,
  required = false,
}) {
  return (
    <div className="career-form-field">
      <label htmlFor={name}>
        {label}

        {required ? (
          <strong>*</strong>
        ) : (
          <span>Optional</span>
        )}
      </label>

      <div className="career-input-wrapper">
        {Icon && <Icon size={17} />}

        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
        />
      </div>
    </div>
  );
}

function CareerApplicationStyles() {
  return (
    <style>{`
      .career-application-page {
        --career-teal: #0D8182;
        --career-dark: #0D8182;
        --career-deep: #0D8182;
        --career-mid: #0D8182;
        --career-glow: #0D8182;
        --career-light: #eefafa;
        --career-soft: rgba(13,129,130,0.14);
        --career-faint: rgba(13,129,130,0.08);
        --career-amber: #0D8182;
        --career-amber-pale: #ffffff;
        --career-white: #ffffff;
        --career-off-white: #eefafa;
        --career-text: #0D8182;
        --career-body-dark: #0b4f50;
        --career-muted: #4b7378;
        --career-border: rgba(13,129,130,0.16);
        min-height: 100vh;
        background: #eefafa;
        color: var(--career-text);
        font-family: "DM Sans", sans-serif;
      }

      .career-application-page *,
      .career-application-page *::before,
      .career-application-page *::after {
        box-sizing: border-box;
      }

      .career-container {
        width: min(100% - 48px, 1240px);
        margin: 0 auto;
      }

      .career-form-hero {
        padding: 55px 0 70px;
        background:
          radial-gradient(
            circle at 88% 20%,
            rgba(13,129,130,0.12),
            transparent 26%
          ),
          linear-gradient(125deg, #0D8182, #0D8182);
        color: #ffffff;
      }

      .career-back-link {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 38px;
        color: rgba(255, 255, 255, 0.78);
        text-decoration: none;
        font-size: 13px;
        font-weight: 700;
      }

      .career-hero-grid {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 350px;
        align-items: end;
        gap: 65px;
      }

      .career-hero-label,
      .career-label {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        color: var(--career-amber);
        font-size: 10px;
        font-weight: 900;
        letter-spacing: 1.5px;
        text-transform: uppercase;
      }

      .career-hero-grid h1 {
        max-width: 720px;
        margin: 16px 0 18px;
        font-family: "DM Serif Display", serif;
        font-size: clamp(43px, 5.5vw, 68px);
        line-height: 1.01;
        font-weight: 400;
        letter-spacing: -0.035em;
      }

      .career-hero-grid h1 em {
        color: var(--career-amber);
        font-weight: 400;
      }

      .career-hero-grid > div > p {
        max-width: 650px;
        margin: 0;
        color: rgba(255, 255, 255, 0.76);
        font-size: 16px;
        line-height: 1.75;
      }

      .career-role-card {
        padding: 27px;
        border: 1px solid rgba(255, 255, 255, 0.14);
        border-radius: 22px;
        background: rgba(255, 255, 255, 0.075);
        backdrop-filter: blur(12px);
      }

      .career-role-card > span {
        color: var(--career-amber);
        font-size: 9px;
        font-weight: 900;
        letter-spacing: 1.4px;
        text-transform: uppercase;
      }

      .career-role-card h2 {
        margin: 11px 0 20px;
        font-family: "DM Serif Display", serif;
        font-size: 27px;
        line-height: 1.2;
        font-weight: 400;
      }

      .career-role-card div {
        display: flex;
        align-items: center;
        gap: 9px;
        margin-top: 10px;
        color: rgba(255, 255, 255, 0.78);
        font-size: 12px;
        font-weight: 700;
      }

      .career-role-card svg {
        color: var(--career-amber);
      }

      .career-form-section {
        padding: 70px 0 100px;
      }

      .career-form-layout {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 310px;
        align-items: start;
        gap: 28px;
      }

      .career-application-form {
        padding: 38px;
        border: 1px solid var(--career-border);
        border-radius: 25px;
        background: #ffffff;
        box-shadow: 0 20px 55px rgba(13,129,130,0.08);
      }

      .career-form-block {
        padding-bottom: 37px;
        margin-bottom: 37px;
        border-bottom: 1px solid var(--career-border);
      }

      .career-form-heading {
        margin-bottom: 25px;
        display: flex;
        align-items: flex-start;
        gap: 16px;
      }

      .career-form-number {
        flex: 0 0 auto;
        width: 42px;
        height: 42px;
        border-radius: 13px;
        display: grid;
        place-items: center;
        background: var(--career-light);
        color: var(--career-teal);
        font-size: 11px;
        font-weight: 900;
      }

      .career-form-heading h2 {
        margin: 0 0 4px;
        color: var(--career-dark);
        font-family: "DM Serif Display", serif;
        font-size: 27px;
        font-weight: 400;
      }

      .career-form-heading p {
        margin: 0;
        color: var(--career-muted);
        font-size: 13px;
      }

      .career-fields-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 21px;
      }

      .career-form-field label,
      .career-full-field label {
        display: flex;
        justify-content: space-between;
        gap: 12px;
        margin-bottom: 8px;
        color: var(--career-dark);
        font-size: 11px;
        font-weight: 800;
      }

      .career-form-field label strong {
        color: #0D8182;
      }

      .career-form-field label span,
      .career-full-field label span {
        color: #4b7378;
        font-size: 9px;
        font-weight: 700;
        text-transform: uppercase;
      }

      .career-input-wrapper {
        height: 53px;
        padding: 0 15px;
        border: 1px solid var(--career-border);
        border-radius: 13px;
        display: flex;
        align-items: center;
        gap: 10px;
        background: #ffffff;
      }

      .career-input-wrapper:focus-within {
        border-color: var(--career-teal);
        box-shadow: 0 0 0 3px rgba(13,129,130,0.08);
      }

      .career-input-wrapper svg {
        flex: 0 0 auto;
        color: var(--career-teal);
      }

      .career-input-wrapper input {
        width: 100%;
        height: 100%;
        border: none;
        outline: none;
        background: transparent;
        color: var(--career-text);
        font-family: "DM Sans", sans-serif;
        font-size: 13px;
      }

      .career-input-wrapper input::placeholder,
      .career-full-field textarea::placeholder {
        color: #4b7378;
      }

      .career-full-field {
        margin-top: 21px;
      }

      .career-full-field textarea {
        width: 100%;
        padding: 15px;
        border: 1px solid var(--career-border);
        border-radius: 13px;
        outline: none;
        resize: vertical;
        background: #ffffff;
        color: var(--career-text);
        font-family: "DM Sans", sans-serif;
        font-size: 13px;
        line-height: 1.65;
      }

      .career-full-field textarea:focus {
        border-color: var(--career-teal);
        box-shadow: 0 0 0 3px rgba(13,129,130,0.08);
      }

      .career-resume-upload {
        min-height: 135px;
        padding: 22px;
        border: 1.5px dashed rgba(13,129,130,0.24);
        border-radius: 17px;
        display: flex;
        align-items: center;
        gap: 17px;
        background: #eefafa;
        cursor: pointer;
      }

      .career-resume-upload:hover {
        border-color: var(--career-teal);
        background: var(--career-light);
      }

      .career-resume-upload.has-error {
        border-color: #0D8182;
        background: #eefafa;
      }

      .career-resume-upload input {
        display: none;
      }

      .career-upload-icon {
        flex: 0 0 auto;
        width: 55px;
        height: 55px;
        border-radius: 16px;
        display: grid;
        place-items: center;
        background: #ffffff;
        color: var(--career-teal);
        box-shadow: 0 10px 25px rgba(13,129,130,0.08);
      }

      .career-resume-upload strong {
        display: block;
        margin-bottom: 6px;
        color: var(--career-dark);
        font-size: 14px;
      }

      .career-resume-upload span {
        color: var(--career-muted);
        font-size: 12px;
      }

      .career-field-error {
        margin: 9px 0 0;
        color: #0D8182;
        font-size: 12px;
        font-weight: 700;
      }

      .career-form-error {
        margin-bottom: 22px;
        padding: 14px 16px;
        border: 1px solid rgba(13,129,130,0.16);
        border-radius: 12px;
        background: #eefafa;
        color: #0D8182;
        font-size: 13px;
        font-weight: 700;
      }

      .career-submit-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 25px;
      }

      .career-submit-row p {
        max-width: 440px;
        margin: 0;
        color: var(--career-muted);
        font-size: 11px;
        line-height: 1.6;
      }

      .career-submit-button {
        flex: 0 0 auto;
        min-height: 55px;
        padding: 0 24px;
        border: none;
        border-radius: 999px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 9px;
        background: var(--career-amber);
        color: #ffffff;
        font-family: "DM Sans", sans-serif;
        font-size: 13px;
        font-weight: 900;
        cursor: pointer;
        box-shadow: 0 12px 28px rgba(13,129,130,0.22);
      }

      .career-submit-button:disabled {
        opacity: 0.7;
        cursor: not-allowed;
      }

      .career-loading-icon {
        animation: career-spin 0.8s linear infinite;
      }

      .career-form-sidebar {
        position: sticky;
        top: 120px;
        display: grid;
        gap: 18px;
      }

      .career-guidance-card,
      .career-support-card {
        padding: 25px;
        border-radius: 21px;
      }

      .career-guidance-card {
        background: var(--career-dark);
        color: #ffffff;
      }

      .career-guidance-card > span {
        color: var(--career-amber);
        font-size: 9px;
        font-weight: 900;
        letter-spacing: 1.4px;
        text-transform: uppercase;
      }

      .career-guidance-card h3,
      .career-support-card h3 {
        margin: 12px 0 18px;
        font-family: "DM Serif Display", serif;
        font-size: 25px;
        font-weight: 400;
      }

      .career-guidance-card ul {
        margin: 0;
        padding: 0;
        display: grid;
        gap: 14px;
        list-style: none;
      }

      .career-guidance-card li {
        display: flex;
        align-items: flex-start;
        gap: 9px;
        color: rgba(255, 255, 255, 0.74);
        font-size: 12px;
        line-height: 1.55;
      }

      .career-guidance-card li svg {
        flex: 0 0 auto;
        color: var(--career-amber);
      }

      .career-support-card {
        border: 1px solid rgba(13,129,130,0.16);
        background: var(--career-amber-pale);
        color: var(--career-dark);
      }

      .career-support-card > svg {
        color: var(--career-amber);
      }

      .career-support-card h3 {
        margin-bottom: 8px;
      }

      .career-support-card p {
        margin: 0 0 15px;
        color: var(--career-muted);
        font-size: 12px;
        line-height: 1.65;
      }

      .career-support-card a {
        color: var(--career-teal);
        text-decoration: none;
        font-size: 12px;
        font-weight: 800;
        word-break: break-word;
      }

      .career-success-section {
        min-height: 100vh;
        padding: 60px 20px;
        display: grid;
        place-items: center;
        background:
          radial-gradient(
            circle at 80% 15%,
            rgba(13,129,130,0.14),
            transparent 25%
          ),
          var(--career-dark);
      }

      .career-success-card {
        width: min(100%, 650px);
        padding: 52px;
        border-radius: 28px;
        text-align: center;
        background: #ffffff;
        box-shadow: 0 30px 80px rgba(13,129,130,0.24);
      }

      .career-success-icon {
        width: 82px;
        height: 82px;
        margin: 0 auto 23px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        background: var(--career-light);
        color: var(--career-teal);
      }

      .career-success-card h1 {
        margin: 13px 0 14px;
        color: var(--career-dark);
        font-family: "DM Serif Display", serif;
        font-size: clamp(37px, 5vw, 52px);
        font-weight: 400;
      }

      .career-success-card > p {
        margin: 0 auto;
        max-width: 500px;
        color: var(--career-muted);
        font-size: 15px;
        line-height: 1.75;
      }

      .career-reference {
        margin: 27px 0 18px;
        padding: 18px;
        border-radius: 14px;
        background: #eefafa;
      }

      .career-reference span {
        display: block;
        margin-bottom: 7px;
        color: var(--career-muted);
        font-size: 9px;
        font-weight: 900;
        letter-spacing: 1.3px;
        text-transform: uppercase;
      }

      .career-reference strong {
        color: var(--career-teal);
        font-size: 16px;
      }

      .career-success-actions {
        margin-top: 29px;
        display: flex;
        justify-content: center;
        gap: 12px;
        flex-wrap: wrap;
      }

      .career-primary-button,
      .career-outline-button {
        min-height: 51px;
        padding: 0 21px;
        border-radius: 999px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        text-decoration: none;
        font-size: 13px;
        font-weight: 900;
      }

      .career-primary-button {
        background: var(--career-amber);
        color: #ffffff;
      }

      .career-outline-button {
        border: 1px solid var(--career-border);
        color: var(--career-dark);
      }

      @keyframes career-spin {
        to {
          transform: rotate(360deg);
        }
      }

      @media (max-width: 900px) {
        .career-hero-grid,
        .career-form-layout {
          grid-template-columns: 1fr;
        }

        .career-role-card {
          max-width: 550px;
        }

        .career-form-sidebar {
          position: static;
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }

      @media (max-width: 650px) {
        .career-container {
          width: min(100% - 30px, 1240px);
        }

        .career-form-hero {
          padding: 42px 0 60px;
        }

        .career-form-section {
          padding: 42px 0 80px;
        }

        .career-application-form {
          padding: 25px 18px;
          border-radius: 20px;
        }

        .career-fields-grid {
          grid-template-columns: 1fr;
        }

        .career-submit-row {
          align-items: stretch;
          flex-direction: column;
        }

        .career-submit-button {
          width: 100%;
        }

        .career-form-sidebar {
          grid-template-columns: 1fr;
        }

        .career-success-card {
          padding: 38px 21px;
        }

        .career-success-actions {
          flex-direction: column;
        }

        .career-primary-button,
        .career-outline-button {
          width: 100%;
        }
      }
    
      /* =========================================================
         FINAL EXCELCARE TEAL-ONLY OVERRIDE
         Uses only:
         #0D8182, #ffffff, #eefafa, #0b4f50, #4b7378
         and teal alpha values.
         ========================================================= */

      .career-application-page {
        background: #eefafa !important;
        color: #0D8182 !important;
      }

      .career-form-hero,
      .career-success-section {
        background:
          radial-gradient(
            circle at 88% 20%,
            rgba(255,255,255,0.14),
            transparent 26%
          ),
          linear-gradient(
            135deg,
            #0D8182 0%,
            #0D8182 100%
          ) !important;
      }

      .career-hero-label,
      .career-label,
      .career-role-card > span,
      .career-guidance-card > span,
      .career-guidance-card li svg,
      .career-role-card svg {
        color: #ffffff !important;
      }

      .career-hero-grid h1 em {
        color: #ffffff !important;
      }

      .career-role-card,
      .career-guidance-card {
        background: rgba(255,255,255,0.10) !important;
        border-color: rgba(255,255,255,0.22) !important;
        color: #ffffff !important;
      }

      .career-role-card h2,
      .career-role-card div,
      .career-guidance-card h3,
      .career-guidance-card li {
        color: #ffffff !important;
      }

      .career-application-form,
      .career-success-card,
      .career-input-wrapper,
      .career-full-field textarea,
      .career-upload-icon {
        background: #ffffff !important;
      }

      .career-application-form,
      .career-success-card,
      .career-input-wrapper,
      .career-full-field textarea,
      .career-resume-upload,
      .career-support-card,
      .career-reference {
        border-color: rgba(13,129,130,0.16) !important;
      }

      .career-form-number,
      .career-success-icon,
      .career-resume-upload,
      .career-support-card,
      .career-reference {
        background: #eefafa !important;
      }

      .career-form-number,
      .career-success-icon,
      .career-upload-icon,
      .career-support-card > svg,
      .career-support-card a,
      .career-reference strong,
      .career-input-wrapper svg {
        color: #0D8182 !important;
      }

      .career-form-heading h2,
      .career-form-field label,
      .career-full-field label,
      .career-resume-upload strong,
      .career-support-card h3,
      .career-success-card h1,
      .career-outline-button {
        color: #0D8182 !important;
      }

      .career-form-heading p,
      .career-form-field label span,
      .career-full-field label span,
      .career-resume-upload span,
      .career-support-card p,
      .career-success-card > p,
      .career-reference span,
      .career-submit-row p {
        color: #4b7378 !important;
      }

      .career-input-wrapper input,
      .career-full-field textarea {
        color: #0D8182 !important;
      }

      .career-input-wrapper input::placeholder,
      .career-full-field textarea::placeholder {
        color: #4b7378 !important;
      }

      .career-input-wrapper:focus-within,
      .career-full-field textarea:focus {
        border-color: #0D8182 !important;
        box-shadow: 0 0 0 3px rgba(13,129,130,0.08) !important;
      }

      .career-resume-upload:hover {
        background: rgba(13,129,130,0.08) !important;
        border-color: #0D8182 !important;
      }

      .career-resume-upload.has-error,
      .career-form-error {
        background: rgba(13,129,130,0.08) !important;
        border-color: rgba(13,129,130,0.16) !important;
      }

      .career-field-error,
      .career-form-error,
      .career-form-field label strong {
        color: #0D8182 !important;
      }

      .career-submit-button,
      .career-primary-button {
        background: #0D8182 !important;
        color: #ffffff !important;
        box-shadow: 0 12px 28px rgba(13,129,130,0.22) !important;
      }

      .career-outline-button {
        border-color: rgba(13,129,130,0.16) !important;
        background: #ffffff !important;
      }

      .career-back-link {
        color: rgba(255,255,255,0.86) !important;
      }

      /* =========================================================
         APPLICATION GUIDANCE VISIBILITY FIX
         ========================================================= */

      .career-guidance-card {
        background: #0D8182 !important;
        border: 1px solid rgba(13,129,130,0.22) !important;
        color: #ffffff !important;
        box-shadow: 0 18px 44px rgba(13,129,130,0.18) !important;
      }

      .career-guidance-card > span {
        color: #ffffff !important;
        opacity: 0.82;
      }

      .career-guidance-card h3 {
        color: #ffffff !important;
      }

      .career-guidance-card li {
        color: rgba(255,255,255,0.92) !important;
      }

      .career-guidance-card li svg {
        color: #ffffff !important;
        opacity: 0.96;
      }

      .career-support-card {
        background: #eefafa !important;
        color: #0D8182 !important;
        border: 1px solid rgba(13,129,130,0.16) !important;
      }

      .career-support-card h3,
      .career-support-card > svg,
      .career-support-card a {
        color: #0D8182 !important;
      }

      .career-support-card p {
        color: #4b7378 !important;
      }

      @media (max-width: 900px) {
        .career-form-sidebar {
          gap: 18px !important;
        }

        .career-guidance-card,
        .career-support-card {
          min-width: 0 !important;
          width: 100% !important;
        }
      }

      @media (max-width: 650px) {
        .career-guidance-card,
        .career-support-card {
          padding: 24px 20px !important;
          border-radius: 20px !important;
        }

        .career-guidance-card h3,
        .career-support-card h3 {
          font-size: 24px !important;
          line-height: 1.15 !important;
        }

        .career-guidance-card li {
          font-size: 12.5px !important;
          line-height: 1.6 !important;
        }
      }
`}</style>
  );
}