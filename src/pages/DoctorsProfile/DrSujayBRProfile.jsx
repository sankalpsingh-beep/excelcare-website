import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ContactFooter from "../../components/home/ContactFooter";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BriefcaseMedical,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Clock3,
  GraduationCap,
  HeartPulse,
  Languages,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Video,
  Mail,
  ExternalLink,
} from "lucide-react";

import doctorImage from "../../assets/images/Doctors/New folder/Dr Sujay B R General Surgery.png";

const qualifications = [
  "MBBS",
  "MS General Surgery",
  "FMAS",
  "FIAGES",
  "EFIAGES",
  "FALS",
];

const focusAreas = [
  "Gastrointestinal issues - Acidity, GERD, Hiatus hernia, Gastritis, ulcers, Gallbladder stones, Cholecystitis, Hernia - umbilical / inguinal / incisional, Appendicitis, intestinal obstruction, perforative peritonitis, pancreatitis, pseudo cyst, liver abscess, hydatid cyst",
  "High risk patient, geriatric patients",
  "Proctology issues - hemorrhoids / piles, fissure, fistula, perianal abscess, Pilonidal Sinus",
  "Breast lumps, breast cancer",
  "Thyroid - goitre, thyroglossal cyst, branchial cyst",
  "Diabetic foot",
  "Phimosis, hydrocele, fourniers gangrene",
  "Varicose veins",
  "Skin and nail problems - Cellulitis, abscess, ingrowing toe nails, corns, sebaceous cyst, dermoid, carbuncle",
  "Obesity / weight loss treatment",
];

const procedures = [
  "LASER SURGERY for piles / hemorrhoids, fissure, fistula, Pilonidal Sinus and varicose veins - LHP, FILAC, PILAC, EVLT, LIFT, MIPH",
  "LAPAROSCOPIC SURGERY - Laparoscopic cholecystostomy, appendicectomy, hernia mesh repair, IPOM, TAPP, TEP, IPOM PLUS, diagnostic Laparoscopy, Laparoscopic fundoplication, Hellers myotomy, Lap sleeve gastrectomy",
  "Gastrointestinal procedures - laparotomy, intestinal resection and anastomosis, perforation closure, stoma creation, hemicolectomy, splenectomy",
  "Upper GI Endoscopy and Colonoscopy, PEG tube insertion",
  "Breast lumpectomy, mastectomy",
  "Thyroidectomy, sistrunk procedure",
  "Circumcision, hydrocele surgery, ZSR technique",
  "Wound debridement, fasciotomy, amputations, abscess drainage",
  "VAC dressing, skin grafting",
  "Corn excision, cyst excision, nail excision etc",
  "ICD insertion, lymph node biopsy",
];

const achievements = [
  "Distinguished member – Association of Surgeons of India",
  "Association of Gastrointestinal Endo Surgeons",
  "Association of Minimal Access Surgeons",
  "Hernia Society of India",
  "Asia Pacific Hernia Society",
  "Indian Medical Association",
];

const medicalPhilosophy =
  "Holistic patient centric approach, minimalist treatment, painless and bloodless surgery with quick recovery.";

function ProfileDisclosure({
  icon: Icon,
  eyebrow,
  title,
  children,
  open,
  onToggle,
}) {
  return (
    <article className={`profile-disclosure${open ? " is-open" : ""}`}>
      <button
        type="button"
        className="profile-disclosure-trigger"
        onClick={onToggle}
        aria-expanded={open}
      >
        <span className="profile-disclosure-icon">
          <Icon size={21} />
        </span>

        <span className="profile-disclosure-title">
          <small>{eyebrow}</small>
          <strong>{title}</strong>
        </span>

        <span className="profile-disclosure-action">
          {open ? "Close" : "Explore"}
          <ChevronDown size={18} />
        </span>
      </button>

      <div className="profile-disclosure-content">
        <div className="profile-disclosure-inner">{children}</div>
      </div>
    </article>
  );
}

export default function DrSujayBRProfile() {
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (sectionId) => {
    setOpenSection((current) =>
      current === sectionId ? null : sectionId
    );
  };

  return (
    <main className="doctor-profile-page">
      <section className="doctor-profile-hero">
        <div className="doctor-profile-container">
          <Link to="/doctors" className="doctor-profile-back-link">
            <ArrowLeft size={17} />
            Back to Doctors
          </Link>

          <div className="doctor-profile-hero-grid">
            <div className="doctor-profile-photo-card">
              <div className="doctor-profile-photo-wrap">
                <img
                  src={doctorImage}
                  alt="Dr Sujay B R, Senior Consultant General and Laparoscopic Surgeon"
                  className="doctor-profile-photo"
                />

                <div className="doctor-profile-photo-shade" />

                <span className="doctor-profile-speciality-pill">
                  General & Laparoscopic Surgery
                </span>
              </div>
            </div>

            <div className="doctor-profile-hero-content">
              <div className="doctor-profile-eyebrow">
                <Stethoscope size={15} />
                Senior Consultant, Professor and HOD
              </div>

              <h1>Dr Sujay B R</h1>

              <div className="doctor-profile-hero-credentials">
                <span className="doctor-profile-hero-credentials-icon">
                  <GraduationCap size={18} aria-hidden="true" />
                </span>

                <div className="doctor-profile-hero-credentials-list">
                  <span>MBBS</span>
                  <i>•</i>
                  <span>MS General Surgery</span>
                  <i>•</i>
                  <span>FMAS</span>
                  <i>•</i>
                  <span>FIAGES</span>
                  <i>•</i>
                  <span>EFIAGES</span>
                  <i>•</i>
                  <span>FALS</span>
                </div>
              </div>

              <div className="doctor-profile-hero-expertise">
                <span className="doctor-profile-hero-expertise-label">
                  Key Expertise
                </span>

                <div
                  className="doctor-profile-hero-expertise-marquee"
                  aria-label="Key expertise"
                >
                  <div className="doctor-profile-hero-expertise-track">
                    {[...focusAreas, ...focusAreas].map((item, index) => (
                      <span key={`${item}-${index}`}>{item}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="doctor-profile-facts doctor-profile-facts-clean">
                <div>
                  <BriefcaseMedical size={18} />
                  <span>
                    <small>Experience</small>
                    <strong>16 Years Post MS</strong>
                  </span>
                </div>

                <div>
                  <Clock3 size={18} />
                  <span>
                    <small>OPD Time</small>
                    <strong>4:00 PM to 6:00 PM</strong>
                  </span>
                </div>

                <div>
                  <Video size={18} />
                  <span>
                    <small>Consultation</small>
                    <strong>In-person & Video</strong>
                  </span>
                </div>
              </div>

              <div className="doctor-profile-actions">
                <Link
                  to="/book-appointment?doctor=Dr%20Sujay%20B%20R"
                  className="doctor-profile-primary-btn"
                >
                  Request Appointment
                  <ArrowRight size={18} />
                </Link>

                <a
                  href="tel:08049058888"
                  className="doctor-profile-call-btn"
                >
                  <Phone size={17} />
                  080 4905 8888
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="doctor-profile-compact-content">
        <div className="doctor-profile-container">
          <div className="doctor-profile-clean-overview">
            <div className="doctor-profile-about-summary">
              <span className="doctor-profile-kicker">
                About Dr Sujay B R
              </span>

              <h2>General, laparoscopic, endoscopic and laser proctology care</h2>

              <p>
                Dr Sujay B R is a Senior Consultant General and Laparoscopic
                Surgeon and Laser Proctologist with extensive experience in
                laparoscopic surgery, laser proctology and diabetic foot care.
                He is an alumnus of Mysore Medical College and KIMS Hubli and
                is also a postgraduate teacher and guide with research
                presentations and publications.
              </p>
            </div>
          </div>

          <div className="profile-disclosure-list">
            <ProfileDisclosure
              icon={GraduationCap}
              eyebrow="Training & Education"
              title="Qualifications & Training"
              open={openSection === "credentials"}
              onToggle={() => toggleSection("credentials")}
            >
              <div className="profile-content-block">
                <h3>Qualifications</h3>

                <div className="doctor-profile-chip-grid">
                  {qualifications.map((item) => (
                    <div className="doctor-profile-chip" key={item}>
                      <CheckCircle2 size={16} />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </ProfileDisclosure>

            <ProfileDisclosure
              icon={BriefcaseMedical}
              eyebrow="Clinical Expertise"
              title="Areas of Expertise & Procedures"
              open={openSection === "expertise"}
              onToggle={() => toggleSection("expertise")}
            >
              <div className="profile-content-two-column">
                <div className="profile-content-block">
                  <h3>Areas of focus</h3>

                  <div className="doctor-profile-list-grid">
                    {focusAreas.map((item, index) => (
                      <div
                        className="doctor-profile-list-item"
                        key={item}
                      >
                        <span className="expertise-index">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <strong>{item}</strong>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="profile-content-block">
                  <h3>Procedures performed</h3>

                  <div className="doctor-profile-procedure-grid">
                    {procedures.map((item, index) => (
                      <div
                        className="doctor-profile-procedure-card"
                        key={item}
                      >
                        <span className="service-index">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <h4>{item}</h4>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ProfileDisclosure>

            <ProfileDisclosure
              icon={Award}
              eyebrow="Professional Recognition"
              title="Achievements & Medical Philosophy"
              open={openSection === "achievements"}
              onToggle={() => toggleSection("achievements")}
            >
              <div className="doctor-profile-philosophy-card">
                <div className="doctor-profile-philosophy-mark">"</div>

                <div>
                  <span>Medical Philosophy</span>
                  <blockquote>{medicalPhilosophy}</blockquote>
                  <p>— Dr Sujay B R</p>
                </div>
              </div>

              <div className="profile-content-block recognition-block">
                <h3>Achievements & Memberships</h3>

                <div className="doctor-profile-achievement-list achievement-grid">
                  {achievements.map((item) => (
                    <div key={item}>
                      <Award size={17} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ProfileDisclosure>

            <ProfileDisclosure
              icon={Video}
              eyebrow="Consultation"
              title="Consultation Information"
              open={openSection === "consultation"}
              onToggle={() => toggleSection("consultation")}
            >
              <div className="contact-details-grid">
                <div className="contact-detail-card">
                  <Clock3 size={18} />
                  <span>
                    <small>OPD Time</small>
                    <strong>4:00 PM to 6:00 PM</strong>
                  </span>
                </div>

                <div className="contact-detail-card">
                  <Video size={18} />
                  <span>
                    <small>Consultation</small>
                    <strong>In-person & Video</strong>
                  </span>
                </div>

                <div className="contact-detail-card">
                  <Languages size={18} />
                  <span>
                    <small>Languages</small>
                    <strong>English, Kannada, Hindi</strong>
                  </span>
                </div>

                <div className="contact-detail-card">
                  <MapPin size={18} />
                  <span>
                    <small>Location</small>
                    <strong>Excelcare Hospital, Banashankari</strong>
                  </span>
                </div>
              </div>
            </ProfileDisclosure>
            <ProfileDisclosure
              icon={Mail}
              eyebrow="Contact"
              title="Email"
              open={openSection === "contact"}
              onToggle={() => toggleSection("contact")}
            >
              <div className="contact-details-grid one-card">
                <a
                  className="contact-detail-card contact-link-card"
                  href="mailto:drsujaybr@gmail.com"
                >
                  <Mail size={18} />
                  <span>
                    <small>Email</small>
                    <strong>drsujaybr@gmail.com</strong>
                  </span>
                </a>
              </div>
            </ProfileDisclosure>
          </div>

          <div className="doctor-profile-compact-cta">
            <div>
              <span>General & Laparoscopic Surgery Consultation</span>

              <h2>Ready to consult Dr Sujay B R?</h2>

              <p>
                Request an appointment for laparoscopic surgery, laser proctology,
                gastrointestinal conditions, hernia, gall bladder disease,
                diabetic foot, breast or thyroid surgical care at Excelcare Hospital.
              </p>
            </div>

            <div className="doctor-profile-final-actions">
              <Link
                to="/book-appointment?doctor=Dr%20Sujay%20B%20R"
                className="doctor-profile-primary-btn"
              >
                Request Appointment
                <ArrowRight size={18} />
              </Link>

              <a
                href="tel:08049058888"
                className="doctor-profile-call-btn"
              >
                <Phone size={17} />
                Call Hospital
              </a>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        /* ===================== BASE ===================== */
        .doctor-profile-page {
          --ec-dark: #065F60;
          --ec-dark-soft: #044A4B;
          --ec-teal: #0D8182;
          --ec-teal-light: #E8F5F5;
          --ec-gold: #d7b56d;
          --ec-text: #183B3B;
          --ec-muted: #557171;
          --ec-border: rgba(13,129,130,.15);
          width: 100%;
          overflow-x: hidden;
          background: #ffffff;
          color: var(--ec-text);
          font-family: "DM Sans", sans-serif;
        }

        .doctor-profile-page *,
        .doctor-profile-page *::before,
        .doctor-profile-page *::after {
          box-sizing: border-box;
        }

        .doctor-profile-container {
          width: min(100% - 44px, 1240px);
          margin: 0 auto;
        }

        /* ===================== HERO ===================== */
        .doctor-profile-hero {
          position: relative;
          overflow: hidden;
          padding: 28px 0 48px;
          color: #ffffff;
          background: #0D8182;
        }

        .doctor-profile-back-link {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          margin-bottom: 22px;
          color: rgba(255,255,255,.76);
          text-decoration: none;
          font-size: 12px;
          font-weight: 800;
        }

        .doctor-profile-hero-grid {
          display: grid;
          grid-template-columns: 230px minmax(0,1fr);
          gap: 38px;
          align-items: stretch;
        }

        .doctor-profile-photo-card {
          overflow: hidden;
          border-radius: 18px;
          box-shadow: 0 14px 36px rgba(0,0,0,.16);
        }

        .doctor-profile-photo-wrap {
          position: relative;
          height: 100%;
          min-height: 535px;
          overflow: hidden;
          background: var(--ec-teal-light);
        }

        .doctor-profile-photo {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          object-position: center top;
        }

        .doctor-profile-photo-shade {
          position: absolute;
          inset: auto 0 0;
          height: 35%;
          background: linear-gradient(transparent, rgba(4,75,81,.88));
        }

        .doctor-profile-speciality-pill {
          position: absolute;
          left: 17px;
          bottom: 16px;
          padding: 7px 12px;
          border: 1px solid rgba(255,255,255,.75);
          border-radius: 999px;
          background: var(--ec-gold);
          color: #064D4E;
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .doctor-profile-hero-content {
          min-width: 0;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
        }

        .doctor-profile-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: var(--ec-gold);
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 1.2px;
          text-transform: uppercase;
        }

        .doctor-profile-hero-content h1 {
          margin: 10px 0 5px;
          font-family: "DM Serif Display", serif;
          font-size: clamp(38px,4.4vw,58px);
          line-height: 1.02;
          font-weight: 400;
          letter-spacing: -.02em;
        }

        .doctor-profile-hero-content h2 {
          max-width: 780px;
          margin: 0;
          color: rgba(255,255,255,.92);
          font-size: clamp(17px,1.6vw,22px);
          line-height: 1.42;
          font-weight: 400;
        }

        .doctor-profile-hero-copy {
          max-width: 760px;
          margin: 14px 0 0;
          color: rgba(255,255,255,.82);
          font-size: 15px;
          line-height: 1.7;
          font-weight: 400;
        }

        .doctor-profile-hero-copy-mobile { display: none; }

        .doctor-profile-hero-credentials {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          margin-top: 10px;
          color: rgba(255,255,255,.96);
          font-family: "DM Sans", sans-serif;
        }

        .doctor-profile-hero-credentials-icon {
          width: 32px;
          height: 32px;
          flex: 0 0 32px;
          display: grid;
          place-items: center;
          border: 1px solid rgba(215,181,109,.55);
          border-radius: 9px;
          background: rgba(215,181,109,.12);
          color: var(--ec-gold);
        }

        .doctor-profile-hero-credentials-list {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 5px 9px;
          padding-top: 4px;
          font-size: 15px;
          font-weight: 500;
          line-height: 1.5;
        }

        .doctor-profile-hero-credentials-list i {
          color: var(--ec-gold);
          font-style: normal;
          font-weight: 700;
        }

        .doctor-profile-hero-expertise { margin-top: 16px; }

        .doctor-profile-hero-expertise-label {
          display: block;
          margin-bottom: 9px;
          color: var(--ec-gold);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .doctor-profile-hero-expertise-marquee {
          width: min(820px, 100%);
          overflow: hidden;
          mask-image: linear-gradient(
            90deg,
            transparent 0,
            #000 5%,
            #000 95%,
            transparent 100%
          );
          -webkit-mask-image: linear-gradient(
            90deg,
            transparent 0,
            #000 5%,
            #000 95%,
            transparent 100%
          );
        }

        .doctor-profile-hero-expertise-track {
          width: max-content;
          display: flex;
          gap: 8px;
          animation: doctorExpertiseMarquee 22s linear infinite;
          will-change: transform;
        }

        .doctor-profile-hero-expertise-track span {
          flex: 0 0 auto;
          padding: 7px 11px;
          border: 1px solid rgba(255,255,255,.22);
          border-radius: 999px;
          background: rgba(255,255,255,.08);
          color: #ffffff;
          font-size: 13px;
          font-weight: 400;
          line-height: 1.3;
          white-space: nowrap;
        }

        .doctor-profile-hero-expertise-marquee:hover
          .doctor-profile-hero-expertise-track {
          animation-play-state: paused;
        }

        @keyframes doctorExpertiseMarquee {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(calc(-50% - 4px));
          }
        }

        .doctor-profile-facts-clean {
          margin-top: 18px;
          max-width: 790px;
          display: grid;
          grid-template-columns: repeat(3,minmax(0,1fr));
          gap: 10px;
        }

        .doctor-profile-facts-clean > div {
          padding: 10px 0;
          display: flex;
          align-items: flex-start;
          gap: 9px;
        }

        .doctor-profile-facts-clean > div + div {
          padding-left: 18px;
          border-left: 1px solid rgba(255,255,255,.18);
        }

        .doctor-profile-facts-clean svg { flex: 0 0 auto; color: var(--ec-gold); }

        .doctor-profile-facts-clean small {
          display: block;
          margin-bottom: 3px;
          color: var(--ec-gold);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: .8px;
          text-transform: uppercase;
        }

        .doctor-profile-facts-clean strong {
          display: block;
          color: #ffffff;
          font-size: 15px;
          font-weight: 400;
          line-height: 1.35;
        }

        .doctor-profile-actions {
          margin-top: 24px;
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }

        .doctor-profile-primary-btn,
        .doctor-profile-call-btn {
          min-height: 46px;
          padding: 0 19px;
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          text-decoration: none;
          font-size: 12px;
          font-weight: 900;
          transition: transform .22s ease;
        }

        .doctor-profile-primary-btn {
          background: var(--ec-gold);
          color: #ffffff;
          box-shadow: 0 11px 24px rgba(4,75,81,.22);
        }

        .doctor-profile-call-btn {
          border: 1px solid rgba(255,255,255,.24);
          background: rgba(255,255,255,.08);
          color: #ffffff;
        }

        .doctor-profile-primary-btn:hover,
        .doctor-profile-call-btn:hover { transform: translateY(-2px); }

        /* ===================== COMPACT CONTENT ===================== */
        .doctor-profile-compact-content { padding: 42px 0 48px; background: #ffffff; }

        .doctor-profile-clean-overview {
          display: block;
          max-width: 900px;
          padding-bottom: 36px;
          margin-bottom: 24px;
          border-bottom: 1px solid var(--ec-border);
        }

        .doctor-profile-kicker {
          display: block;
          margin-bottom: 8px;
          color: var(--ec-gold);
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .doctor-profile-clean-overview h2 {
          margin: 0 0 16px;
          color: var(--ec-dark);
          font-family: "DM Serif Display", serif;
          font-size: clamp(30px,3vw,42px);
          font-weight: 400;
          line-height: 1.12;
        }

        .doctor-profile-about-summary p {
          margin: 0 0 13px;
          color: var(--ec-muted);
          font-size: 16px;
          line-height: 1.75;
          font-weight: 400;
        }


        /* ===================== DISCLOSURES ===================== */
        .profile-disclosure-list { display: grid; gap: 10px; }

        .profile-disclosure {
          overflow: hidden;
          border: 1px solid rgba(13,129,130,.18);
          border-radius: 12px;
          background: #ffffff;
        }

        .profile-disclosure-trigger {
          width: 100%;
          min-height: 66px;
          padding: 13px 16px;
          border: 0;
          display: grid;
          grid-template-columns: auto minmax(0,1fr) auto;
          gap: 13px;
          align-items: center;
          text-align: left;
          background: #ffffff;
          cursor: pointer;
        }

        .profile-disclosure-trigger:hover { background: #F7FCFB; }

        .profile-disclosure-icon {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          display: grid;
          place-items: center;
          color: #ffffff;
          background: var(--ec-teal);
        }

        .profile-disclosure-title small {
          display: block;
          margin-bottom: 3px;
          color: var(--ec-gold);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .profile-disclosure-title strong {
          color: var(--ec-dark);
          font-family: "DM Serif Display", serif;
          font-size: 20px;
          font-weight: 400;
        }

        .profile-disclosure-action {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          color: var(--ec-teal);
          font-size: 11px;
          font-weight: 900;
          text-transform: uppercase;
        }

        .profile-disclosure-action svg { transition: transform .25s ease; }
        .profile-disclosure.is-open .profile-disclosure-action svg { transform: rotate(180deg); }

        .profile-disclosure-content {
          display: grid;
          grid-template-rows: 0fr;
          transition: grid-template-rows .32s ease;
        }

        .profile-disclosure.is-open .profile-disclosure-content { grid-template-rows: 1fr; }

        .profile-disclosure-inner { min-height: 0; overflow: hidden; }

        .profile-disclosure.is-open .profile-disclosure-inner {
          padding: 6px 16px 20px;
          border-top: 1px solid var(--ec-border);
        }

        .profile-content-block { padding-top: 14px; }

        .profile-content-block + .profile-content-block {
          margin-top: 12px;
          padding-top: 12px;
          border-top: 1px solid var(--ec-border);
        }

        .profile-content-block h3 {
          margin: 0 0 9px;
          color: var(--ec-dark);
          font-family: "DM Serif Display", serif;
          font-size: 21px;
          font-weight: 400;
        }

        .doctor-profile-chip-grid,
        .doctor-profile-achievement-list,
        .doctor-profile-list-grid,
        .doctor-profile-procedure-grid,
        .achievement-grid {
          display: grid;
          grid-template-columns: repeat(2,minmax(0,1fr));
          gap: 8px;
        }

        .doctor-profile-chip,
        .doctor-profile-achievement-list > div,
        .doctor-profile-list-item,
        .doctor-profile-procedure-card,
        .contact-detail-card {
          border: 1px solid rgba(13,129,130,.18);
          background: #F7FCFB;
          color: var(--ec-dark);
        }

        .doctor-profile-chip,
        .doctor-profile-achievement-list > div,
        .doctor-profile-list-item,
        .doctor-profile-procedure-card {
          min-height: 42px;
          padding: 9px 11px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .doctor-profile-chip,
        .doctor-profile-achievement-list > div,
        .doctor-profile-list-item strong,
        .doctor-profile-procedure-card h4 {
          font-size: 14px;
          line-height: 1.5;
          font-weight: 400;
        }

        .doctor-profile-chip svg,
        .doctor-profile-achievement-list svg { flex: 0 0 auto; color: var(--ec-teal); }

        .doctor-profile-list-item .expertise-index,
        .doctor-profile-procedure-card .service-index {
          width: 26px;
          height: 26px;
          flex: 0 0 26px;
          border-radius: 8px;
          display: grid;
          place-items: center;
          background: var(--ec-teal);
          color: #ffffff;
          font-size: 10px;
          font-weight: 900;
        }

        .doctor-profile-procedure-card h4 { margin: 0; }

        .profile-content-two-column {
          display: grid;
          grid-template-columns: .9fr 1.1fr;
          gap: 20px;
        }

        .profile-content-two-column .profile-content-block + .profile-content-block {
          margin-top: 0;
          padding-left: 20px;
          border-top: 0;
          border-left: 1px solid var(--ec-border);
        }

        .doctor-profile-philosophy-card {
          margin-top: 14px;
          padding: 17px;
          border-radius: 14px;
          display: grid;
          grid-template-columns: auto minmax(0,1fr);
          gap: 15px;
          color: #ffffff;
          background: linear-gradient(135deg,#044A4B,#0D8182);
        }

        .doctor-profile-philosophy-mark {
          color: var(--ec-gold);
          font-family: "DM Serif Display", serif;
          font-size: 52px;
          line-height: .8;
        }

        .doctor-profile-philosophy-card span {
          color: var(--ec-gold);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .doctor-profile-philosophy-card blockquote {
          margin: 7px 0 8px;
          font-family: "DM Serif Display", serif;
          font-size: 22px;
          line-height: 1.25;
        }

        .doctor-profile-philosophy-card p { margin: 0; color: rgba(255,255,255,.68); font-size: 12px; }

        .doctor-profile-membership-heading { margin-top: 20px !important; }

        .contact-details-grid {
          padding-top: 14px;
          display: grid;
          grid-template-columns: repeat(2,minmax(0,1fr));
          gap: 8px;
        }

        .contact-detail-card {
          min-height: 66px;
          padding: 12px;
          border-radius: 12px;
          display: flex;
          align-items: flex-start;
          gap: 9px;
        }

        .contact-detail-card svg { flex: 0 0 auto; color: var(--ec-teal); }

        .contact-detail-card small {
          display: block;
          margin-bottom: 3px;
          color: var(--ec-gold);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: .8px;
          text-transform: uppercase;
        }

        .contact-detail-card strong { font-size: 14px; line-height: 1.4; font-weight: 400; }

        .doctor-profile-compact-cta {
          margin-top: 28px;
          padding: 24px 26px;
          border-radius: 16px;
          display: grid;
          grid-template-columns: minmax(0,1fr) auto;
          gap: 28px;
          align-items: center;
          color: #ffffff;
          background: #0D8182;
        }

        .doctor-profile-compact-cta > div > span {
          color: var(--ec-gold);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1.2px;
          text-transform: uppercase;
        }

        .doctor-profile-compact-cta h2 {
          margin: 6px 0;
          font-family: "DM Serif Display", serif;
          font-size: clamp(28px,2.8vw,38px);
          font-weight: 400;
        }

        .doctor-profile-compact-cta p {
          max-width: 650px;
          margin: 0;
          color: rgba(255,255,255,.78);
          font-size: 15px;
          line-height: 1.65;
        }

        .doctor-profile-compact-cta .doctor-profile-final-actions {
          margin-top: 0;
          justify-content: flex-end;
        }

        .doctor-profile-final-actions {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }

        /* ===================== TABLET ===================== */
        @media (max-width: 1020px) {
          .contact-details-grid { grid-template-columns: repeat(2,minmax(0,1fr)); }
        }

        @media (max-width: 900px) {
          .doctor-profile-clean-overview { grid-template-columns: 1fr; gap: 28px; }
        }

        @media (max-width: 900px) and (min-width: 701px) {
          .doctor-profile-hero-grid { grid-template-columns: 190px minmax(0,1fr); gap: 26px; }
          .doctor-profile-photo-wrap { min-height: 420px; }
        }

        @media (max-width: 760px) {
          .profile-content-two-column { grid-template-columns: 1fr; }
          .profile-content-two-column .profile-content-block + .profile-content-block {
            padding-left: 0; border-left: 0; border-top: 1px solid var(--ec-border);
          }
          .doctor-profile-compact-cta { grid-template-columns: 1fr; }
          .doctor-profile-compact-cta .doctor-profile-final-actions { justify-content: flex-start; }
        }

        /* =========================================================
           MOBILE HERO — Compact Aligned Header
           Photo stays small and top-aligned, name/tagline sit beside it,
           everything below spans full width on a strict two-column grid
           so nothing overlaps or drifts out of alignment.
        ========================================================= */
        @media (max-width: 700px) {
          .doctor-profile-container { width: min(100% - 28px, 1240px); }

          .doctor-profile-hero { padding: 20px 0 28px; }

          .doctor-profile-back-link { margin-bottom: 16px; font-size: 13px; }

          .doctor-profile-hero-grid {
            display: grid;
            grid-template-columns: 84px minmax(0,1fr);
            column-gap: 14px;
            row-gap: 0;
            align-items: start;
          }

          .doctor-profile-photo-card {
            grid-column: 1;
            grid-row: 1 / 3;
            width: 84px;
            height: 84px;
            border-radius: 16px;
            align-self: start;
          }

          .doctor-profile-photo-wrap { min-height: 0; height: 100%; aspect-ratio: 1 / 1; }

          .doctor-profile-speciality-pill { display: none; }
          .doctor-profile-photo-shade { display: none; }

          .doctor-profile-hero-content { display: contents; }

          .doctor-profile-eyebrow {
            grid-column: 2;
            grid-row: 1;
            font-size: 12px;
            line-height: 1.35;
            letter-spacing: .7px;
          }

          .doctor-profile-hero-content h1 {
            grid-column: 2;
            grid-row: 2;
            margin: 3px 0 0;
            font-size: clamp(28px, 8.4vw, 34px);
            line-height: 1.05;
          }

          .doctor-profile-hero-content h2 {
            grid-column: 1 / -1;
            margin-top: 16px;
            font-size: 16px;
            line-height: 1.42;
          }

          .doctor-profile-hero-copy-desktop { display: none; }
          .doctor-profile-hero-copy-mobile {
            display: block;
            grid-column: 1 / -1;
            margin-top: 8px;
            font-size: 14.5px;
            line-height: 1.62;
            color: rgba(255,255,255,.82);
          }

          .doctor-profile-hero-credentials {
            grid-column: 1 / -1;
            margin-top: 14px;
            gap: 10px;
          }

          .doctor-profile-hero-credentials-icon {
            width: 34px;
            height: 34px;
            flex-basis: 34px;
          }

          .doctor-profile-hero-credentials-list {
            gap: 4px 7px;
            padding-top: 3px;
            font-size: 14px;
            line-height: 1.55;
          }

          .doctor-profile-hero-expertise { grid-column: 1 / -1; margin-top: 14px; }

          .doctor-profile-hero-expertise-label {
            margin-bottom: 8px;
            font-size: 12.5px;
          }

          .doctor-profile-hero-expertise-marquee {
            width: 100%;
          }

          .doctor-profile-hero-expertise-track {
            gap: 7px;
            animation-duration: 18s;
          }

          .doctor-profile-hero-expertise-track span {
            padding: 8px 10px;
            border-radius: 999px;
            font-size: 12px;
          }

          .doctor-profile-facts-clean {
            grid-column: 1 / -1;
            max-width: none;
            margin-top: 18px;
            display: grid;
            grid-template-columns: repeat(3, minmax(0,1fr));
            gap: 0;
            border-top: 1px solid rgba(255,255,255,.18);
            border-bottom: 1px solid rgba(255,255,255,.18);
          }

          .doctor-profile-facts-clean > div {
            padding: 12px 6px;
            flex-direction: column;
            gap: 6px;
            text-align: center;
            align-items: center;
          }

          .doctor-profile-facts-clean > div + div {
            border-left: 1px solid rgba(255,255,255,.18);
            padding-left: 6px;
          }

          .doctor-profile-facts-clean strong { font-size: 14px; line-height: 1.35; }
          .doctor-profile-facts-clean small { font-size: 10.5px; }

          .doctor-profile-actions {
            grid-column: 1 / -1;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
            margin-top: 18px;
          }

          .doctor-profile-primary-btn,
          .doctor-profile-call-btn {
            width: 100%;
            min-height: 48px;
            padding: 0 10px;
            font-size: 14px;
          }

          .doctor-profile-compact-content { padding: 34px 0 40px; }

          .doctor-profile-about-summary p,
          .doctor-profile-expertise-list > div { font-size: 15.5px; }

          .doctor-profile-chip-grid,
          .doctor-profile-achievement-list,
          .doctor-profile-list-grid,
          .doctor-profile-procedure-grid,
          .achievement-grid,
          .contact-details-grid { grid-template-columns: 1fr; }

          .profile-disclosure-trigger { min-height: 60px; padding: 11px 13px; }
          .profile-disclosure-title strong { font-size: 18px; }
          .profile-disclosure-title small { font-size: 10.5px; }

          .profile-disclosure-content p,
          .profile-disclosure-content li,
          .profile-disclosure-content span,
          .doctor-profile-chip,
          .doctor-profile-achievement-list > div,
          .doctor-profile-list-item strong,
          .doctor-profile-procedure-card h4,
          .contact-detail-card strong { font-size: 15px; line-height: 1.6; }

          .doctor-profile-compact-cta { padding: 21px 17px; }
          .doctor-profile-compact-cta p { font-size: 15px; line-height: 1.6; }
          .doctor-profile-compact-cta .doctor-profile-final-actions {
            display: grid;
            grid-template-columns: 1fr;
            width: 100%;
          }
        }

        @media (max-width: 380px) {
          .doctor-profile-hero-qualifications b {
            display: none;
          }

          .doctor-profile-hero-qualifications span {
            display: block;
          }

          .doctor-profile-hero-grid { grid-template-columns: 72px minmax(0,1fr); column-gap: 12px; }
          .doctor-profile-photo-card { width: 72px; height: 72px; }
          .doctor-profile-hero-content h1 { font-size: 24px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .doctor-profile-hero-expertise-track {
            animation: none;
          }

          .doctor-profile-hero-expertise-marquee {
            overflow-x: auto;
            mask-image: none;
            -webkit-mask-image: none;
          }
        }


        /* =========================================================
           DESKTOP HERO BALANCE FIX
        ========================================================= */

        @media (min-width: 901px) {
          .doctor-profile-hero {
            padding: 24px 0 38px !important;
          }

          .doctor-profile-back-link {
            margin-bottom: 18px !important;
          }

          .doctor-profile-hero-grid {
            grid-template-columns: 280px minmax(0, 1fr) !important;
            gap: 46px !important;
            align-items: start !important;
          }

          .doctor-profile-photo-card {
            width: 280px !important;
            height: 390px !important;
            align-self: start !important;
            border-radius: 18px !important;
          }

          .doctor-profile-photo-wrap {
            height: 390px !important;
            min-height: 0 !important;
            aspect-ratio: auto !important;
          }

          .doctor-profile-photo {
            width: 100% !important;
            height: 100% !important;
            object-fit: cover !important;
            object-position: center top !important;
          }

          .doctor-profile-speciality-pill {
            left: 14px !important;
            right: 14px !important;
            bottom: 14px !important;
            width: auto !important;
            text-align: center;
          }

          .doctor-profile-hero-content {
            max-width: 900px;
            padding-top: 2px;
          }

          .doctor-profile-hero-content h1 {
            margin: 8px 0 4px !important;
            font-size: clamp(44px, 4.2vw, 60px) !important;
          }

          .doctor-profile-hero-credentials {
            margin-top: 10px !important;
          }

          .doctor-profile-hero-credentials-list {
            font-size: 15px !important;
          }

          .doctor-profile-hero-expertise {
            margin-top: 18px !important;
          }

          .doctor-profile-hero-expertise-marquee {
            width: min(760px, 100%) !important;
          }

          .doctor-profile-facts-clean {
            max-width: 760px !important;
            margin-top: 18px !important;
          }

          .doctor-profile-actions {
            margin-top: 20px !important;
          }

          .doctor-profile-primary-btn {
            min-width: 240px !important;
          }

          .doctor-profile-call-btn {
            min-width: 190px !important;
          }
        }

        @media (min-width: 1200px) {
          .doctor-profile-hero-grid {
            grid-template-columns: 300px minmax(0, 1fr) !important;
            gap: 50px !important;
          }

          .doctor-profile-photo-card {
            width: 300px !important;
            height: 410px !important;
          }

          .doctor-profile-photo-wrap {
            height: 410px !important;
          }

          .doctor-profile-hero-content {
            max-width: 930px;
          }
        }


        /* =========================================================
           CTA + ABOUT SECTION POLISH
        ========================================================= */

        .doctor-profile-primary-btn,
        .doctor-profile-call-btn {
          min-height: 48px;
          height: 48px;
          padding: 0 20px;
          border-radius: 999px;
          font-size: 13.5px;
          font-weight: 800;
          line-height: 1;
          white-space: nowrap;
        }

        .doctor-profile-primary-btn {
          min-width: 230px;
        }

        .doctor-profile-call-btn {
          min-width: 190px;
        }

        .doctor-profile-clean-overview {
          max-width: 980px;
          padding: 24px 0 26px !important;
          margin-bottom: 18px !important;
          border-bottom: 1px solid var(--ec-border);
        }

        .doctor-profile-about-summary {
          display: grid;
          grid-template-columns: minmax(220px, .62fr) minmax(0, 1.38fr);
          column-gap: 34px;
          align-items: start;
        }

        .doctor-profile-about-summary .doctor-profile-kicker {
          grid-column: 1;
          margin: 2px 0 5px;
        }

        .doctor-profile-about-summary h2 {
          grid-column: 1;
          margin: 0 !important;
          font-size: clamp(27px, 2.5vw, 35px) !important;
          line-height: 1.12 !important;
        }

        .doctor-profile-about-summary p {
          grid-column: 2;
          grid-row: 1 / span 2;
          margin: 0 !important;
          font-size: 16px !important;
          line-height: 1.65 !important;
        }

        @media (max-width: 700px) {
          .doctor-profile-primary-btn,
          .doctor-profile-call-btn {
            min-width: 0 !important;
            width: 100% !important;
            min-height: 46px !important;
            height: 46px !important;
            padding: 0 14px !important;
            font-size: 13.5px !important;
            white-space: nowrap !important;
          }

          .doctor-profile-actions {
            grid-template-columns: 1fr 1fr !important;
            gap: 9px !important;
          }

          .doctor-profile-clean-overview {
            padding: 20px 0 22px !important;
            margin-bottom: 14px !important;
          }

          .doctor-profile-about-summary {
            display: block;
          }

          .doctor-profile-about-summary h2 {
            margin: 5px 0 9px !important;
            font-size: 27px !important;
          }

          .doctor-profile-about-summary p {
            font-size: 15.5px !important;
            line-height: 1.6 !important;
          }
        }

        @media (max-width: 430px) {
          .doctor-profile-actions {
            grid-template-columns: 1fr !important;
          }

          .doctor-profile-primary-btn,
          .doctor-profile-call-btn {
            font-size: 14px !important;
          }
        }



        /* =========================================================
           QUALIFICATIONS — SAME INLINE STYLE ON ALL SCREENS
        ========================================================= */

        .doctor-profile-hero-credentials {
          display: flex !important;
          align-items: flex-start !important;
          gap: 10px !important;
          width: 100%;
        }

        .doctor-profile-hero-credentials-icon {
          width: 34px !important;
          height: 34px !important;
          flex: 0 0 34px !important;
          display: grid !important;
          place-items: center !important;
          border: 1px solid rgba(215,181,109,.55) !important;
          border-radius: 9px !important;
          background: rgba(215,181,109,.12) !important;
          color: var(--ec-gold) !important;
        }

        .doctor-profile-hero-credentials-list {
          display: flex !important;
          flex-wrap: wrap !important;
          align-items: center !important;
          gap: 4px 7px !important;
          min-width: 0;
          width: auto !important;
          padding-top: 4px !important;
          font-size: 15px !important;
          font-weight: 500 !important;
          line-height: 1.5 !important;
        }

        .doctor-profile-hero-credentials-list span {
          display: inline !important;
          min-height: 0 !important;
          padding: 0 !important;
          border: 0 !important;
          border-radius: 0 !important;
          background: transparent !important;
          color: #ffffff !important;
          white-space: normal;
        }

        .doctor-profile-hero-credentials-list i {
          display: inline !important;
          color: var(--ec-gold) !important;
          font-style: normal !important;
          font-weight: 700 !important;
        }

        @media (max-width: 700px) {
          .doctor-profile-hero-credentials {
            grid-column: 1 / -1 !important;
            margin-top: 14px !important;
          }

          .doctor-profile-hero-credentials-list {
            font-size: 14px !important;
            line-height: 1.55 !important;
          }
        }

        @media (max-width: 420px) {
          .doctor-profile-hero-credentials-icon {
            width: 32px !important;
            height: 32px !important;
            flex-basis: 32px !important;
          }

          .doctor-profile-hero-credentials-list {
            font-size: 13.5px !important;
            gap: 3px 6px !important;
          }
        }


        /* =========================================================
           KEY EXPERTISE PILL TEXT — ACTUAL SIZE FIX
        ========================================================= */

        .doctor-profile-hero-expertise-track span {
          font-size: 17px !important;
          line-height: 1.35 !important;
          padding: 10px 15px !important;
          font-weight: 500 !important;
        }

        @media (max-width: 700px) {
          .doctor-profile-hero-expertise-track span {
            font-size: 15.5px !important;
            line-height: 1.35 !important;
            padding: 9px 13px !important;
          }
        }

        @media (max-width: 420px) {
          .doctor-profile-hero-expertise-track span {
            font-size: 15px !important;
            padding: 9px 12px !important;
          }
        }


        .contact-details-grid.one-card {
          grid-template-columns: minmax(0, 420px);
        }

        .contact-link-card {
          text-decoration: none;
          transition:
            transform .2s ease,
            border-color .2s ease,
            background .2s ease;
        }

        .contact-link-card:hover {
          transform: translateY(-1px);
          border-color: rgba(13,129,130,.32);
          background: #F2FAFA;
        }


        /* =========================================================
           DOCTOR NAME SIZE — REDUCED
        ========================================================= */

        .doctor-profile-hero-content h1 {
          font-size: clamp(38px, 3.8vw, 52px) !important;
        }

        @media (max-width: 700px) {
          .doctor-profile-hero-content h1 {
            font-size: clamp(24px, 7vw, 30px) !important;
            line-height: 1.05 !important;
          }
        }

        @media (max-width: 430px) {
          .doctor-profile-hero-content h1 {
            font-size: 24px !important;
          }
        }


        /* =========================================================
           HERO CONTENT WIDTH — FULL / WIDER ALIGNMENT
           Prevent qualifications and expertise from looking squeezed
           into the left corner.
        ========================================================= */

        .doctor-profile-hero-content {
          width: 100% !important;
          max-width: none !important;
          min-width: 0;
        }

        .doctor-profile-hero-credentials {
          width: 100% !important;
          max-width: none !important;
        }

        .doctor-profile-hero-credentials-list {
          width: 100% !important;
          max-width: none !important;
        }

        .doctor-profile-hero-expertise {
          width: 100% !important;
          max-width: none !important;
        }

        .doctor-profile-hero-expertise-marquee {
          width: 100% !important;
          max-width: none !important;
        }

        @media (min-width: 901px) {
          .doctor-profile-hero-grid {
            grid-template-columns: 300px minmax(0, 1fr) !important;
          }

          .doctor-profile-hero-content {
            width: 100% !important;
            max-width: none !important;
          }

          .doctor-profile-hero-expertise-marquee {
            width: 100% !important;
          }
        }

        @media (max-width: 700px) {
          .doctor-profile-hero-credentials,
          .doctor-profile-hero-expertise,
          .doctor-profile-hero-expertise-marquee {
            grid-column: 1 / -1 !important;
            width: 100% !important;
          }

          .doctor-profile-hero-credentials-list {
            width: 100% !important;
          }
        }


        /* =========================================================
           QUALIFICATIONS — WIDE INLINE FLOW
           Spread across the hero width and wrap only when needed.
        ========================================================= */

        .doctor-profile-hero-credentials {
          display: flex !important;
          align-items: flex-start !important;
          gap: 12px !important;
          width: 100% !important;
        }

        .doctor-profile-hero-credentials-list {
          display: flex !important;
          flex-wrap: nowrap !important;
          align-items: center !important;
          gap: 7px 10px !important;
          width: 100% !important;
          min-width: 0 !important;
          padding-top: 4px !important;
          white-space: nowrap !important;
        }

        .doctor-profile-hero-credentials-list span,
        .doctor-profile-hero-credentials-list i {
          flex: 0 0 auto !important;
        }

        @media (max-width: 1100px) {
          .doctor-profile-hero-credentials-list {
            flex-wrap: wrap !important;
            white-space: normal !important;
          }
        }

        @media (max-width: 700px) {
          .doctor-profile-hero-credentials {
            grid-column: 1 / -1 !important;
            width: 100% !important;
          }

          .doctor-profile-hero-credentials-list {
            flex-wrap: wrap !important;
            width: 100% !important;
            white-space: normal !important;
          }
        }


        /* =========================================================
           QUALIFICATIONS — REFERENCE STYLE
           Inline flowing text beside the icon, wrapping naturally
           across the available width instead of stacking at left.
        ========================================================= */

        .doctor-profile-hero-credentials {
          display: flex !important;
          align-items: flex-start !important;
          gap: 12px !important;
          width: 100% !important;
        }

        .doctor-profile-hero-credentials-icon {
          flex: 0 0 40px !important;
          width: 40px !important;
          height: 40px !important;
        }

        .doctor-profile-hero-credentials-list {
          display: inline !important;
          width: 100% !important;
          max-width: none !important;
          padding-top: 4px !important;
          font-size: 16px !important;
          line-height: 1.75 !important;
          font-weight: 500 !important;
          white-space: normal !important;
        }

        .doctor-profile-hero-credentials-list span,
        .doctor-profile-hero-credentials-list i {
          display: inline !important;
          white-space: normal !important;
        }

        .doctor-profile-hero-credentials-list i {
          margin: 0 7px !important;
        }

        @media (max-width: 700px) {
          .doctor-profile-hero-credentials {
            grid-column: 1 / -1 !important;
            width: 100% !important;
          }

          .doctor-profile-hero-credentials-icon {
            flex-basis: 38px !important;
            width: 38px !important;
            height: 38px !important;
          }

          .doctor-profile-hero-credentials-list {
            font-size: 15px !important;
            line-height: 1.7 !important;
          }
        }

        @media (max-width: 420px) {
          .doctor-profile-hero-credentials-list {
            font-size: 14.5px !important;
          }

          .doctor-profile-hero-credentials-list i {
            margin: 0 5px !important;
          }
        }


        .contact-details-grid.one-card {
          grid-template-columns: minmax(0, 420px);
        }

        .contact-link-card {
          text-decoration: none;
        }

      `}</style>

      <ContactFooter />
    </main>
  );
}