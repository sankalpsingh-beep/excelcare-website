import { useState } from "react";
import { Link } from "react-router-dom";

const BRAND_TEAL = "#075F60";
const MID_TEAL = "#086B6D";
const SOFT_TEAL = "#0D8182";
const BRAND_GOLD = "#D7B56D";
const LINKEDIN_URL =
  "https://www.linkedin.com/company/excelcarehospital/?viewAsMember=true";

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.25" />
      <circle cx="17.4" cy="6.7" r="1" className="cf-icon-fill" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        className="cf-icon-fill"
        d="M13.7 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5H17V3.6c-.8-.1-1.6-.2-2.4-.2-2.4 0-4 1.5-4 4.1v2.3H8V13h2.6v8h3.1Z"
      />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M21 8.1a3 3 0 0 0-2.1-2.2C17 5.4 12 5.4 12 5.4s-5 0-6.9.5A3 3 0 0 0 3 8.1 31.8 31.8 0 0 0 2.5 12c0 1.3.2 2.6.5 3.9a3 3 0 0 0 2.1 2.2c1.9.5 6.9.5 6.9.5s5 0 6.9-.5a3 3 0 0 0 2.1-2.2c.3-1.3.5-2.6.5-3.9s-.2-2.6-.5-3.9Z" />
      <path d="m10 15.2 5.2-3.2L10 8.8v6.4Z" className="cf-icon-fill" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        className="cf-icon-fill"
        d="M6.7 8.3H3.4V21h3.3V8.3ZM5 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM21 13.8c0-3.8-2-5.8-4.8-5.8-2.2 0-3.2 1.2-3.8 2.1V8.3H9.1V21h3.3v-6.3c0-1.7.3-3.3 2.4-3.3 2 0 2.1 1.9 2.1 3.4V21H21v-7.2Z"
      />
    </svg>
  );
}

const footerColumns = [
  {
    title: "Our Hospital",
    links: [
      { label: "Home", to: "/" },
      { label: "About Excelcare", to: "/about" },
      { label: "Doctors", to: "/doctors" },
      { label: "Careers", to: "/careers" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    title: "Patient Resources",
    links: [
      { label: "Request an Appointment", to: "/book-appointment" },
      { label: "Admission & Discharge Guide", to: "/admission-discharge" },
      { label: "Insurance & TPA", to: "/resources/insurance-and-tpa" },
      { label: "Visitor Information", to: "/visitor-information" },
      { label: "Health Packages", to: "/health-packages" },
    ],
  },
  {
    title: "Specialities",
    links: [
      { label: "Orthopaedics", to: "/specialities/orthopaedics" },
      { label: "Sports Medicine", to: "/specialities/esmi" },
      { label: "General Surgery", to: "/specialities/general-surgery" },
      { label: "Cardiology", to: "/specialities/cardiology" },
      { label: "Pulmonology", to: "/specialities/pulmonology" },
      { label: "Nephrology", to: "/specialities/nephrology" },
      { label: "Natural Bypass / EECP", to: "/specialities/natural-bypass-eecp" },
      { label: "All Specialities", to: "/specialities" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Emergency & Trauma", to: "/services/emergency-and-trauma" },
      { label: "ICU & Critical Care", to: "/services/icu-and-critical-care" },
      { label: "Operation Theatres", to: "/services/operation-theatres" },
      { label: "Homecare Services", to: "/services/homecare-services" },
      { label: "Laboratory Services", to: "/services/laboratory-services" },
      { label: "Pharmacy", to: "/services/pharmacy" },
      { label: "Radiology & Imaging", to: "/services/radiology-and-imaging" },
      { label: "Dialysis Unit", to: "/services/dialysis-unit" },
      { label: "All Services", to: "/services" },
    ],
  },
];

export default function ContactFooter() {
  const [openColumn, setOpenColumn] = useState(-1);

  return (
    <>
      <footer className="cf-footer">
        <div className="cf-container">
          <div className="cf-footer-top">
            <div className="cf-brand">
              <span>Excelcare Hospital</span>
              <h3>Coordinated care at Excelcare.</h3>
              <p>
                Multispeciality healthcare built around clinical expertise,
                thoughtful communication and dependable patient support.
              </p>

              <div className="cf-contact-links">
                <a href="tel:08049058888">Appointments: 080 4905 8888</a>
                <a href="mailto:reception@excelcare.in">
                  reception@excelcare.in
                </a>
              </div>
            </div>

            <div className="cf-footer-columns">
              {footerColumns.map((column, index) => (
                <div className="cf-footer-column" key={column.title}>
                  <h4 className="cf-footer-title">{column.title}</h4>

                  <button
                    type="button"
                    className="cf-accordion-button"
                    onClick={() =>
                      setOpenColumn(openColumn === index ? -1 : index)
                    }
                    aria-expanded={openColumn === index}
                  >
                    {column.title}
                    <span>{openColumn === index ? "−" : "+"}</span>
                  </button>

                  <div
                    className={`cf-footer-links${
                      openColumn === index ? " open" : ""
                    }`}
                  >
                    {column.links.map((link) => (
                      <Link
                        key={link.label}
                        to={link.to}
                        className="cf-footer-link"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="cf-footer-bottom">
            <div className="cf-social">
              <a
                href="https://www.instagram.com/excelcarehospital?igsh=Y2ltM2hmaDRlbnl1"
                target="_blank"
                rel="noopener noreferrer"
                className="cf-social-link"
                aria-label="Excelcare Hospital on Instagram"
              >
                <InstagramIcon />
              </a>

              <a
                href="https://m.facebook.com/ExcelcareHospital/"
                target="_blank"
                rel="noopener noreferrer"
                className="cf-social-link"
                aria-label="Excelcare Hospital on Facebook"
              >
                <FacebookIcon />
              </a>

              <a
                href="https://www.youtube.com/@EXCELCAREHOSPITALBENGALURU"
                target="_blank"
                rel="noopener noreferrer"
                className="cf-social-link"
                aria-label="Excelcare Hospital on YouTube"
              >
                <YouTubeIcon />
              </a>

              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="cf-social-link"
                aria-label="Find Excelcare Hospital on LinkedIn"
              >
                <LinkedInIcon />
              </a>
            </div>

            <p>
              © {new Date().getFullYear()} Excelcare Hospital. All rights
              reserved.
            </p>
          </div>
          <div className="cf-legal">
            <div className="cf-legal-container">
              <p>Website information is for general guidance and does not replace professional medical advice.</p>
              <div className="cf-legal-links">
                <Link to="/privacy-policy">Privacy Policy</Link>
                <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        /* Collapse the space that Home.jsx reserved for the old contact panel. */
        .home-lazy-section:has(.cf-footer) {
          min-height: 0 !important;
          height: auto !important;
          margin: 0 !important;
          padding: 0 !important;
        }

        .cf-footer,
        .cf-footer *,
        .cf-legal,
        .cf-legal * {
          box-sizing: border-box;
        }

        .cf-footer {
          position: relative;
          overflow: hidden;
          margin: 0;
          padding: 68px 24px 24px;
          border-top: 1px solid ${BRAND_GOLD};
          color: #ffffff;
          background:
            linear-gradient(
              135deg,
              ${BRAND_TEAL} 0%,
              ${MID_TEAL} 62%,
              ${SOFT_TEAL} 100%
            );
          box-shadow: inset 0 1px 0 rgba(215, 181, 109, 0.22);
          font-family: "DM Sans", Inter, Arial, sans-serif;
        }

        .cf-container,
        .cf-legal-container {
          position: relative;
          z-index: 1;
          width: min(1320px, calc(100% - 40px));
          margin: 0 auto;
        }

        .cf-footer-top {
          display: grid;
          grid-template-columns: minmax(270px, 0.9fr) minmax(0, 2.1fr);
          gap: clamp(55px, 7vw, 105px);
          padding-bottom: 48px;
        }

        .cf-brand > span {
          display: block;
          color: ${BRAND_GOLD};
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1.4px;
          text-transform: uppercase;
        }

        .cf-brand h3 {
          margin: 14px 0 0;
          font-family: "DM Serif Display", "Playfair Display", Georgia, serif;
          font-size: clamp(34px, 3.2vw, 48px);
          font-weight: 400;
          line-height: 1;
        }

        .cf-brand p {
          max-width: 420px;
          margin: 19px 0 0;
          color: rgba(255, 255, 255, 0.75);
          font-size: 14px;
          line-height: 1.75;
        }

        .cf-contact-links {
          display: grid;
          gap: 9px;
          margin-top: 23px;
        }

        .cf-contact-links a {
          width: fit-content;
          color: #ffffff;
          text-decoration: none;
          font-size: 13px;
          font-weight: 700;
        }

        .cf-contact-links a:hover {
          color: ${BRAND_GOLD};
        }

        .cf-footer-columns {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 32px;
        }

        .cf-footer-title {
          margin: 0 0 20px;
          color: ${BRAND_GOLD};
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .cf-accordion-button {
          display: none;
        }

        .cf-footer-links {
          display: grid;
          gap: 12px;
        }

        .cf-footer-link {
          width: fit-content;
          color: rgba(255, 255, 255, 0.74);
          text-decoration: none;
          font-size: 13px;
          line-height: 1.45;
          transition: color 0.2s ease, transform 0.2s ease;
        }

        .cf-footer-link:hover {
          color: #ffffff;
          transform: translateX(3px);
        }

        .cf-footer-bottom {
          min-height: 76px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          border-top: 1px solid rgba(255, 255, 255, 0.16);
        }

        .cf-footer-bottom > p {
          margin: 0;
          color: rgba(255, 255, 255, 0.62);
          font-size: 12px;
        }

        .cf-social {
          display: flex;
          gap: 9px;
        }

        .cf-social-link {
          width: 38px;
          height: 38px;
          display: grid;
          place-items: center;
          border: 1px solid rgba(255, 255, 255, 0.18);
          border-radius: 50%;
          color: #ffffff;
          transition: 0.2s ease;
        }

        .cf-social-link:hover {
          color: ${BRAND_TEAL};
          background: ${BRAND_GOLD};
          border-color: ${BRAND_GOLD};
          transform: translateY(-2px);
        }

        .cf-social-link svg {
          width: 18px;
          height: 18px;
          fill: none;
          stroke: currentColor;
          stroke-width: 1.7;
        }

        .cf-social-link .cf-icon-fill {
          fill: currentColor;
          stroke: none;
        }

        .cf-legal {
          margin: 0;
          padding: 18px 24px;
          color: #567173;
          background: #F4F9F8;
          font-family: "DM Sans", Inter, Arial, sans-serif;
        }

        .cf-legal-container {
          display: flex;
          justify-content: space-between;
          gap: 40px;
          align-items: center;
        }

        .cf-legal p {
          max-width: 760px;
          margin: 0;
          font-size: 11px;
          line-height: 1.55;
        }

        .cf-legal-links {
          display: flex;
          flex-wrap: wrap;
          justify-content: flex-end;
          gap: 14px 22px;
        }

        .cf-legal-links a {
          color: ${BRAND_TEAL};
          text-decoration: none;
          font-size: 11px;
          font-weight: 700;
        }

        @media (max-width: 980px) {
          .cf-footer-top {
            grid-template-columns: 1fr;
            gap: 42px;
          }

          .cf-footer-columns {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 640px) {
          .cf-footer {
            padding: 30px 14px max(12px, env(safe-area-inset-bottom));
            margin-bottom: 0;
          }

          .cf-container,
          .cf-legal-container {
            width: min(100% - 8px, 1320px);
          }

          .cf-footer-top {
            gap: 18px;
            padding-bottom: 16px;
          }

          .cf-brand > span {
            font-size: 10.5px;
            letter-spacing: 1.1px;
          }

          .cf-brand h3 {
            margin-top: 8px;
            font-size: 30px;
            line-height: 1.02;
          }

          .cf-brand p {
            display: none;
          }

          .cf-contact-links {
            gap: 5px;
            margin-top: 14px;
          }

          .cf-contact-links a {
            font-size: 12px;
          }

          .cf-footer-columns {
            grid-template-columns: 1fr;
            gap: 0;
            border-top: 1px solid rgba(255, 255, 255, 0.16);
          }

          .cf-footer-column {
            border-bottom: 1px solid rgba(255, 255, 255, 0.16);
          }

          .cf-footer-title {
            display: none;
          }

          .cf-accordion-button {
            width: 100%;
            min-height: 44px;
            padding: 0;
            display: flex;
            align-items: center;
            justify-content: space-between;
            border: 0;
            color: #ffffff;
            background: transparent;
            font: 800 12.5px "DM Sans", Inter, Arial, sans-serif;
            text-align: left;
            cursor: pointer;
          }

          .cf-accordion-button span {
            color: ${BRAND_GOLD};
            font-size: 18px;
            font-weight: 400;
          }

          .cf-footer-links {
            display: none;
            gap: 8px;
            padding: 0 0 12px;
          }

          .cf-footer-links.open {
            display: grid;
          }

          .cf-footer-link {
            font-size: 12.5px;
          }

          .cf-footer-bottom {
            min-height: 0;
            padding-top: 14px;
            flex-direction: column;
            justify-content: center;
            gap: 10px;
            text-align: center;
          }

          .cf-social {
            gap: 7px;
          }

          .cf-social-link {
            width: 34px;
            height: 34px;
          }

          .cf-social-link svg {
            width: 16px;
            height: 16px;
          }

          .cf-footer-bottom > p {
            font-size: 10.5px;
          }

          .cf-legal-container {
            align-items: flex-start;
            flex-direction: column;
            gap: 16px;
          }

          .cf-legal p {
            font-size: 11px;
          }

          .cf-legal-links {
            justify-content: flex-start;
          }
        }
      `}</style>
    </>
  );
}
