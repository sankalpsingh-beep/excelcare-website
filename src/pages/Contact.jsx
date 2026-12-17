import { useState } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle,
  AlertCircle,
  MessageSquare,
  Navigation,
} from "lucide-react";

import ContactFooter from "../components/home/ContactFooter";
const WEB3FORMS_ACCESS_KEY = "f1f99517-c478-4a03-87d8-122f1099f85c";

export default function Contact() {
  const [formStatus, setFormStatus] = useState({
    loading: false,
    success: false,
    error: "",
  });

  async function handleSubmit(event) {
    event.preventDefault();

    if (!WEB3FORMS_ACCESS_KEY) {
      setFormStatus({
        loading: false,
        success: false,
        error:
          "Web3Forms access key is not added yet. Please add the access key before testing the form.",
      });
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);

    formData.append("access_key", WEB3FORMS_ACCESS_KEY);
    formData.append("subject", "New Contact Enquiry - Excelcare Hospital");
    formData.append("from_name", "Excelcare Hospital Website");

    const urlParams = new URLSearchParams(window.location.search);

    formData.append("source_page", "Contact Page");
    formData.append("page_url", window.location.href);
    formData.append("referrer", document.referrer || "Direct / Not available");
    formData.append(
      "utm_source",
      urlParams.get("utm_source") || "Not available"
    );

    formData.append(
      "submitted_at",
      new Date().toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
      })
    );

    setFormStatus({
      loading: true,
      success: false,
      error: "",
    });

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        form.reset();

        setFormStatus({
          loading: false,
          success: true,
          error: "",
        });

        return;
      }

      setFormStatus({
        loading: false,
        success: false,
        error:
          result.message ||
          "Something went wrong while submitting the form. Please try again or call 080 4905 8888.",
      });
    } catch (error) {
      setFormStatus({
        loading: false,
        success: false,
        error:
          "Unable to submit the form right now. Please check your internet connection or call 080 4905 8888.",
      });
    }
  }

  return (
    <>
      <main className="contact-page">
        {/* CONTACT INFO + FORM */}
        <section className="contact-section">
          <div className="contact-container contact-grid">
            <div className="contact-info">
              <div className="contact-eyebrow dark">Contact Details</div>

              <h2>
                Visit us or send your enquiry. We will get back to you shortly.
              </h2>

              <p>
                For emergencies, please call the hospital directly instead of
                submitting the form.
              </p>

              <div className="contact-info-cards">
                <div className="contact-info-card">
                  <div className="contact-info-icon">
                    <MapPin size={20} />
                  </div>

                  <div>
                    <h3>Hospital Address</h3>

                    <p>
                      Excelcare Hospital
                      <br />
                      3/2, 27th Cross, Banashankari 2nd Stage
                      <br />
                      Bengaluru – 560 070, Karnataka
                    </p>
                  </div>
                </div>

                <div className="contact-info-card">
                  <div className="contact-info-icon">
                    <Phone size={20} />
                  </div>

                  <div>
                    <h3>Phone</h3>

                    <p>
                      <a href="tel:08049058888">080 4905 8888</a>
                    </p>
                  </div>
                </div>

                <div className="contact-info-card">
                  <div className="contact-info-icon">
                    <Clock size={20} />
                  </div>

                  <div>
                    <h3>Emergency</h3>
                    <p>24/7 Emergency Care Available</p>
                  </div>
                </div>

                <div className="contact-info-card">
                  <div className="contact-info-icon">
                    <Mail size={20} />
                  </div>

                  <div>
                    <h3>Insurance Queries</h3>

                    <p>
                      <a href="mailto:ins.excelcare@gmail.com">
                        ins.excelcare@gmail.com
                      </a>
                      <br />
                      <a href="tel:08049058888">080 4905 8888</a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-form-wrap">
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-heading">
                  <div className="form-icon">
                    <MessageSquare size={22} />
                  </div>

                  <div>
                    <h2>Send an Enquiry</h2>
                    <p>
                      Fill in the details below and our team will contact you.
                    </p>
                  </div>
                </div>

                <input
                  type="checkbox"
                  name="botcheck"
                  className="hidden"
                  tabIndex="-1"
                  autoComplete="off"
                />

                <input
                  type="hidden"
                  name="form_name"
                  value="Excelcare Contact Page Enquiry"
                />

                <div className="form-row">
                  <div className="form-field">
                    <label>Full Name *</label>

                    <input
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>

                  <div className="form-field">
                    <label>Phone Number *</label>

                    <input
                      type="tel"
                      name="phone"
                      placeholder="Enter phone number"
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-field">
                    <label>Email</label>

                    <input
                      type="email"
                      name="email"
                      placeholder="Enter email address"
                    />
                  </div>

                  <div className="form-field">
                    <label>Enquiry Type *</label>

                    <select name="enquiry_type" required defaultValue="">
                      <option value="" disabled>
                        Select enquiry type
                      </option>

                      <option value="Appointment">Appointment</option>
                      <option value="Emergency">Emergency</option>
                      <option value="Doctor Consultation">
                        Doctor Consultation
                      </option>
                      <option value="Insurance / TPA">Insurance / TPA</option>
                      <option value="Health Packages">Health Packages</option>
                      <option value="General Enquiry">General Enquiry</option>
                    </select>
                  </div>
                </div>

                <div className="form-field">
                  <label>Preferred Department</label>

                  <select name="department" defaultValue="">
                    <option value="">Select department</option>
                    <option value="Cardiology">Cardiology</option>
                    <option value="Orthopaedics">Orthopaedics</option>
                    <option value="Pulmonology">Pulmonology</option>
                    <option value="Nephrology">Nephrology</option>
                    <option value="General Medicine">General Medicine</option>
                    <option value="General Surgery">General Surgery</option>
                    <option value="ENT">ENT</option>
                    <option value="ESMI Sports Medicine">
                      ESMI Sports Medicine
                    </option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="form-field">
                  <label>How did you hear about us? *</label>

                  <select name="lead_source" required defaultValue="">
                    <option value="" disabled>
                      Select source
                    </option>

                    <option value="Google Search">Google Search</option>
                    <option value="Google Ads">Google Ads</option>
                    <option value="Instagram">Instagram</option>
                    <option value="Facebook">Facebook</option>
                    <option value="YouTube">YouTube</option>
                    <option value="Doctor Referral">Doctor Referral</option>
                    <option value="Patient Referral">Patient Referral</option>
                    <option value="Hospital Board / Walk-in">
                      Hospital Board / Walk-in
                    </option>
                    <option value="WhatsApp">WhatsApp</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Message (Optional)</label>

                  <textarea
                    name="message"
                    rows="5"
                    placeholder="Share your concern or enquiry, if any"
                  />
                </div>

                <label style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 13, lineHeight: 1.5 }}>
                  <input type="checkbox" name="consent" required />
                  <span>
                    I agree to be contacted about this enquiry and have read the{" "}
                    <Link to="/privacy-policy">Privacy Policy</Link>.
                  </span>
                </label>

                <button
                  type="submit"
                  className="submit-btn"
                  disabled={formStatus.loading}
                >
                  {formStatus.loading ? "Submitting..." : "Submit Enquiry"}
                  <Send size={16} />
                </button>

                {formStatus.success && (
                  <div className="form-alert success">
                    <CheckCircle size={17} />
                    Thank you. Your enquiry has been submitted successfully.
                  </div>
                )}

                {formStatus.error && (
                  <div className="form-alert error" role="alert">
                    <AlertCircle size={18} />
                    <span>{formStatus.error}</span>
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>

        {/* MAP SECTION */}
        <section className="map-section">
          <div className="contact-container">
            <div className="map-card">
              <div>
                <div className="contact-eyebrow dark">Location</div>

                <h2>Find Excelcare Hospital on Google Maps</h2>

                <p>
                  Located in Banashankari 2nd Stage, Bengaluru, with easy access
                  for patients across South Bangalore.
                </p>
              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Excelcare+Hospital+Banashankari+Bangalore"
                target="_blank"
                rel="noreferrer"
                className="map-btn"
              >
                Open Directions
                <Navigation size={16} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <ContactFooter />

      <style>{`
        :root {
          --ec-teal: #0D8182;
          --ec-teal-dark: #075f60;
          --ec-teal-soft: #E8F5F3;
          --ec-gold: #d7b56d;
          --ec-white: #ffffff;
          --ec-text: #143c3c;
          --ec-body: #4e6969;
          --ec-border: rgba(13, 129, 130, 0.14);
          --ec-shadow: 0 24px 70px rgba(13, 129, 130, 0.16);
          --font-display: "DM Serif Display", "Playfair Display", Georgia, serif;
          --font-body: "DM Sans", Inter, system-ui, sans-serif;
        }

        * {
          box-sizing: border-box;
        }

        .contact-page {
          width: 100%;
          overflow-x: hidden;
          background: #ffffff;
          font-family: var(--font-body);
          color: var(--ec-text);
        }

        .contact-container {
          width: min(1180px, calc(100% - 48px));
          margin: 0 auto;
        }

        /* CONTACT SECTION */

        .contact-section {
          padding: 80px 0 92px;
          background: linear-gradient(
            180deg,
            #ffffff 0%,
            #f4fbfa 100%
          );
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 64px;
          align-items: start;
        }

        .contact-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 16px;
          color: var(--ec-gold);
          font-size: 14px;
          font-weight: 900;
          letter-spacing: 1.2px;
          text-transform: uppercase;
        }

        .contact-eyebrow.dark {
          color: var(--ec-teal);
        }

        .contact-info h2,
        .map-card h2 {
          margin: 0;
          font-family: var(--font-display);
          font-size: clamp(32px, 3.4vw, 48px);
          font-weight: 400;
          line-height: 1.1;
          color: var(--ec-teal);
        }

        .contact-info > p,
        .map-card p {
          max-width: 520px;
          margin: 18px 0 0;
          color: var(--ec-body);
          font-size: 18px;
          line-height: 1.75;
        }

        .contact-info-cards {
          display: grid;
          gap: 16px;
          margin-top: 34px;
        }

        .contact-info-card {
          display: grid;
          grid-template-columns: 46px minmax(0, 1fr);
          gap: 15px;
          padding: 20px;
          border-radius: 20px;
          background: #ffffff;
          border: 1px solid var(--ec-border);
          box-shadow: 0 16px 40px rgba(13, 129, 130, 0.08);
        }

        .contact-info-icon {
          width: 46px;
          height: 46px;
          display: grid;
          place-items: center;
          border-radius: 14px;
          background: rgba(13, 129, 130, 0.1);
          color: var(--ec-teal);
        }

        .contact-info-card h3 {
          margin: 0 0 7px;
          color: var(--ec-text);
          font-size: 19px;
          font-weight: 900;
        }

        .contact-info-card p {
          margin: 0;
          color: var(--ec-body);
          font-size: 16px;
          line-height: 1.7;
        }

        .contact-info-card a {
          color: var(--ec-teal);
          text-decoration: none;
          font-weight: 800;
        }

        /* FORM */

        .contact-form-wrap {
          position: relative;
        }

        .contact-form {
          padding: 34px;
          border-radius: 30px;
          background: #ffffff;
          border: 1px solid var(--ec-border);
          box-shadow: var(--ec-shadow);
        }

        .form-heading {
          display: grid;
          grid-template-columns: 52px minmax(0, 1fr);
          gap: 16px;
          align-items: start;
          margin-bottom: 28px;
        }

        .form-icon {
          width: 52px;
          height: 52px;
          display: grid;
          place-items: center;
          border-radius: 16px;
          background: var(--ec-teal);
          color: #ffffff;
        }

        .form-heading h2 {
          margin: 0 0 7px;
          color: var(--ec-teal);
          font-family: var(--font-display);
          font-size: 31px;
          font-weight: 400;
        }

        .form-heading p {
          margin: 0;
          color: var(--ec-body);
          font-size: 16px;
          line-height: 1.6;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .form-field {
          margin-bottom: 18px;
        }

        .form-field label {
          display: block;
          margin-bottom: 8px;
          color: var(--ec-text);
          font-size: 14px;
          font-weight: 900;
        }

        .form-field input,
        .form-field select,
        .form-field textarea {
          width: 100%;
          border: 1px solid rgba(13, 129, 130, 0.18);
          border-radius: 15px;
          padding: 14px 15px;
          color: var(--ec-text);
          background: #f8fcfb;
          font-family: var(--font-body);
          font-size: 16px;
          outline: none;
          transition:
            border-color 180ms ease,
            box-shadow 180ms ease,
            background 180ms ease;
        }

        .form-field input,
        .form-field select {
          min-height: 52px;
        }

        .form-field textarea {
          resize: vertical;
          min-height: 130px;
        }

        .form-field input:focus,
        .form-field select:focus,
        .form-field textarea:focus {
          border-color: var(--ec-teal);
          background: #ffffff;
          box-shadow: 0 0 0 4px rgba(13, 129, 130, 0.08);
        }

        .hidden {
          display: none;
        }

        .submit-btn,
        .map-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          min-height: 52px;
          padding: 0 26px;
          border-radius: 999px;
          border: 0;
          text-decoration: none;
          font-size: 15.5px;
          font-weight: 900;
          cursor: pointer;
          font-family: var(--font-body);
          transition:
            transform 200ms ease,
            box-shadow 200ms ease;
        }

        .submit-btn,
        .map-btn {
          background: var(--ec-gold);
          color: #ffffff;
          box-shadow: 0 14px 36px rgba(215, 181, 109, 0.32);
        }

        .submit-btn:hover,
        .map-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 18px 44px rgba(215, 181, 109, 0.42);
        }

        .submit-btn {
          width: 100%;
          margin-top: 6px;
        }

        .submit-btn:disabled {
          opacity: 0.75;
          cursor: not-allowed;
          transform: none;
        }

        .form-alert {
          display: flex;
          align-items: center;
          gap: 9px;
          margin-top: 16px;
          padding: 13px 15px;
          border-radius: 14px;
          font-size: 15px;
          font-weight: 800;
        }

        .form-alert.success {
          background: rgba(13, 129, 130, 0.1);
          color: var(--ec-teal);
        }

        .form-alert.error {
          background: rgba(224, 82, 82, 0.1);
          color: #c84545;
        }

        /* MAP */

        .map-section {
          padding: 0 0 92px;
          background: #f4fbfa;
        }

        .map-card {
          display: flex;
          justify-content: space-between;
          gap: 28px;
          align-items: center;
          padding: 38px;
          border-radius: 28px;
          background: #ffffff;
          border: 1px solid var(--ec-border);
          box-shadow: 0 20px 60px rgba(13, 129, 130, 0.1);
        }

        /* TABLET */

        @media (max-width: 1100px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 44px;
          }
        }

        /* MOBILE */

        @media (max-width: 768px) {
          .contact-container {
            width: min(100% - 32px, 1180px);
          }

          .contact-section {
            padding: 52px 0 64px;
          }

          .contact-grid {
            gap: 36px;
          }

          .contact-info h2,
          .map-card h2 {
            font-size: 34px;
          }

          .contact-info > p,
          .map-card p {
            font-size: 17px;
            line-height: 1.7;
          }

          .contact-info-card h3 {
            font-size: 18px;
          }

          .contact-info-card p {
            font-size: 15.5px;
          }

          .form-row {
            grid-template-columns: 1fr;
            gap: 0;
          }

          .contact-form {
            padding: 26px 20px;
            border-radius: 24px;
          }

          .form-heading h2 {
            font-size: 29px;
          }

          .form-heading p {
            font-size: 15.5px;
          }

          .form-field label {
            font-size: 13.5px;
          }

          .form-field input,
          .form-field select,
          .form-field textarea {
            font-size: 17px;
          }

          .map-card {
            align-items: flex-start;
            flex-direction: column;
            padding: 28px 22px;
          }

          .map-btn {
            width: 100%;
          }
        }

        @media (max-width: 420px) {
          .contact-container {
            width: min(100% - 28px, 1180px);
          }

          .contact-section {
            padding-top: 42px;
          }

          .contact-info h2,
          .map-card h2 {
            font-size: 31px;
          }

          .contact-info-card {
            grid-template-columns: 44px minmax(0, 1fr);
            padding: 17px;
          }

          .contact-info-icon {
            width: 44px;
            height: 44px;
          }

          .form-heading {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}
