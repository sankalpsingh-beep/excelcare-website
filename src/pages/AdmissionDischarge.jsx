import { useState } from "react";
import {
  ClipboardCheck,
  UserRoundCheck,
  Stethoscope,
  BedDouble,
  CreditCard,
  FileText,
  Ambulance,
  ShieldCheck,
  ArrowRight,
  Phone,
  MapPin,
} from "lucide-react";

import ContactFooter from "../components/home/ContactFooter";

import heroBg from "../assets/images/Admission discharge/admission-hero.jpg";
import admissionImg from "../assets/images/Admission discharge/admission-process.jpg";
import dischargeImg from "../assets/images/Admission discharge/discharge-process.jpg";

const admissionSteps = [
  {
    icon: UserRoundCheck,
    title: "Patient Arrives at Front Office",
    desc: "The reception team assists the patient and family with the initial admission formalities.",
  },
  {
    icon: ShieldCheck,
    title: "UID & Registration",
    desc: "A Unique Identification Number is generated, and patient records are maintained for future reference.",
  },
  {
    icon: Stethoscope,
    title: "Initial Assessment",
    desc: "The doctor evaluates the patient and advises admission if inpatient care is required.",
  },
  {
    icon: BedDouble,
    title: "Room / Bed Allocation",
    desc: "The front office team guides the family on room category and prepares an estimated cost.",
  },
  {
    icon: ClipboardCheck,
    title: "Consultant & Ward Intimation",
    desc: "The consultant and ward nursing team are informed for room arrangement and patient care.",
  },
];

const dischargeSteps = [
  {
    icon: Stethoscope,
    title: "Patient Assessment",
    desc: "The patient is treated, reviewed, and assessed by the doctor before discharge.",
  },
  {
    icon: ClipboardCheck,
    title: "Discharge Advised",
    desc: "Once the patient is stable, the doctor enters the discharge advice.",
  },
  {
    icon: CreditCard,
    title: "Billing Process",
    desc: "The final bill is generated and dues can be cleared through cash, credit card, or debit card.",
  },
  {
    icon: FileText,
    title: "Discharge Summary",
    desc: "The nurse hands over the discharge summary, belongings, medical aids, and follow-up instructions.",
  },
];

export default function AdmissionDischarge() {
  const [showAllAdmission, setShowAllAdmission] = useState(false);
  const [showAllDischarge, setShowAllDischarge] = useState(false);

  const brandTeal = "#0d8182";
  const darkTeal = "#0a6668";
  const lightTeal = "#E8F5F3";

  const styles = {
    page: {
      background: "#ffffff",
      color: "#1A1A1A",
      overflow: "hidden",
      fontFamily: '"DM Sans", Arial, sans-serif',
    },

    container: {
      width: "min(1180px, calc(100% - 40px))",
      margin: "0 auto",
    },

    hero: {
      position: "relative",
      minHeight: "620px",
      display: "flex",
      alignItems: "center",
      backgroundImage: `
        linear-gradient(
          90deg,
          rgba(10, 102, 104, 0.97) 0%,
          rgba(13, 129, 130, 0.9) 46%,
          rgba(13, 129, 130, 0.48) 100%
        ),
        url(${heroBg})
      `,
      backgroundSize: "cover",
      backgroundPosition: "center",
    },

    heroInner: {
      display: "grid",
      gridTemplateColumns: "1.05fr 0.95fr",
      alignItems: "center",
      gap: "60px",
      padding: "110px 0 90px",
    },

    eyebrow: {
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
      color: "#ffffff",
      background: "rgba(255,255,255,0.14)",
      border: "1px solid rgba(255,255,255,0.22)",
      borderRadius: "999px",
      padding: "9px 14px",
      marginBottom: "22px",
      fontSize: "12px",
      fontWeight: "800",
      letterSpacing: "0.08em",
      textTransform: "uppercase",
    },

    heroTitle: {
      margin: 0,
      color: "#ffffff",
      fontFamily: '"Playfair Display", "DM Serif Display", serif',
      fontSize: "clamp(42px, 6vw, 72px)",
      lineHeight: "0.98",
      letterSpacing: "-0.04em",
    },

    heroText: {
      margin: "24px 0 0",
      maxWidth: "620px",
      color: "rgba(255,255,255,0.9)",
      fontSize: "17px",
      lineHeight: "1.75",
    },

    heroActions: {
      display: "flex",
      flexWrap: "wrap",
      gap: "14px",
      marginTop: "34px",
    },

    btn: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "9px",
      minHeight: "48px",
      padding: "0 22px",
      borderRadius: "999px",
      fontSize: "14px",
      fontWeight: "800",
      textDecoration: "none",
      transition: "0.25s ease",
    },

    primaryBtn: {
      color: "#ffffff",
      background: brandTeal,
      boxShadow: "0 15px 35px rgba(13,129,130,0.34)",
    },

    secondaryBtn: {
      color: "#ffffff",
      background: "rgba(255,255,255,0.13)",
      border: "1px solid rgba(255,255,255,0.24)",
    },

    lightBtn: {
      color: darkTeal,
      background: "#ffffff",
    },

    heroCard: {
      justifySelf: "end",
      width: "min(420px, 100%)",
      padding: "34px",
      borderRadius: "34px",
      background:
        "linear-gradient(145deg, rgba(255,255,255,0.97), rgba(234,247,245,0.94))",
      boxShadow: "0 24px 70px rgba(13,129,130,0.18)",
      border: "1px solid rgba(255,255,255,0.42)",
    },

    heroCardSmall: {
      color: brandTeal,
      fontSize: "12px",
      fontWeight: "800",
      textTransform: "uppercase",
      letterSpacing: "0.08em",
    },

    heroCardTitle: {
      margin: "12px 0",
      color: darkTeal,
      fontFamily: '"Playfair Display", "DM Serif Display", serif',
      fontSize: "34px",
      lineHeight: "1.1",
    },

    heroCardText: {
      margin: 0,
      color: "#4A6B67",
      fontSize: "15px",
      lineHeight: "1.7",
    },

    intro: {
      padding: "76px 0 42px",
      background: `radial-gradient(circle at 10% 10%, ${lightTeal}, transparent 34%), #ffffff`,
    },

    introGrid: {
      display: "grid",
      gridTemplateColumns: "0.9fr 1.1fr",
      gap: "70px",
      alignItems: "start",
    },

    sectionTag: {
      display: "inline-flex",
      alignItems: "center",
      width: "fit-content",
      color: brandTeal,
      background: lightTeal,
      borderRadius: "999px",
      padding: "8px 13px",
      marginBottom: "16px",
      fontSize: "12px",
      fontWeight: "800",
      letterSpacing: "0.08em",
      textTransform: "uppercase",
    },

    sectionTitle: {
      margin: 0,
      color: darkTeal,
      fontFamily: '"Playfair Display", "DM Serif Display", serif',
      fontSize: "clamp(32px, 4vw, 50px)",
      lineHeight: "1.08",
      letterSpacing: "-0.035em",
    },

    introText: {
      margin: "36px 0 0",
      color: "#4A6B67",
      fontSize: "17px",
      lineHeight: "1.85",
    },

    section: {
      padding: "80px 0",
      position: "relative",
    },

    softSection: {
      padding: "80px 0",
      background: `linear-gradient(180deg, #ffffff 0%, ${lightTeal} 100%)`,
    },

    processGrid: {
      display: "grid",
      gridTemplateColumns: "0.92fr 1.08fr",
      gap: "70px",
      alignItems: "center",
      marginBottom: "60px",
    },

    processGridReverse: {
      display: "grid",
      gridTemplateColumns: "1.08fr 0.92fr",
      gap: "70px",
      alignItems: "center",
      marginBottom: "60px",
    },

    processContent: {
      maxWidth: "560px",
    },

    lead: {
      marginTop: "24px",
      fontSize: "17px",
      color: "#1A1A1A",
      lineHeight: "1.85",
    },

    paragraph: {
      margin: "18px 0 0",
      color: "#4A6B67",
      fontSize: "16px",
      lineHeight: "1.85",
    },

    imageWrap: {
      position: "relative",
      borderRadius: "36px",
    },

    image: {
      display: "block",
      width: "100%",
      height: "460px",
      objectFit: "cover",
      borderRadius: "36px",
      boxShadow: "0 24px 70px rgba(13,129,130,0.16)",
    },

    floatingCard: {
      position: "absolute",
      display: "flex",
      alignItems: "center",
      gap: "12px",
      width: "230px",
      padding: "15px",
      borderRadius: "20px",
      background: "rgba(255,255,255,0.96)",
      boxShadow: "0 18px 45px rgba(13,129,130,0.16)",
      border: "1px solid rgba(13,129,130,0.16)",
      color: brandTeal,
    },

    floatingTitle: {
      display: "block",
      color: darkTeal,
      fontSize: "14px",
      fontWeight: "800",
    },

    floatingText: {
      display: "block",
      marginTop: "3px",
      color: "#4A6B67",
      fontSize: "12px",
      lineHeight: "1.35",
    },

    timeline: {
      display: "grid",
      gridTemplateColumns: "repeat(5, 1fr)",
      gap: "18px",
    },

    stepCard: {
      position: "relative",
      minHeight: "245px",
      padding: "24px 20px",
      borderRadius: "28px",
      background: "#ffffff",
      border: "1px solid rgba(13,129,130,0.16)",
      boxShadow: "0 18px 48px rgba(13,129,130,0.08)",
    },

    stepNumber: {
      position: "absolute",
      top: "18px",
      right: "20px",
      color: "rgba(13,129,130,0.14)",
      fontSize: "38px",
      fontWeight: "900",
      lineHeight: 1,
    },

    stepIcon: {
      width: "52px",
      height: "52px",
      display: "grid",
      placeItems: "center",
      color: brandTeal,
      background: lightTeal,
      borderRadius: "18px",
      marginBottom: "22px",
    },

    stepTitle: {
      margin: 0,
      color: darkTeal,
      fontSize: "17px",
      lineHeight: "1.35",
    },

    stepText: {
      margin: "12px 0 0",
      color: "#4A6B67",
      fontSize: "14px",
      lineHeight: "1.65",
    },

    expandWrap: {
      display: "none",
      marginTop: "18px",
      justifyContent: "center",
    },

    expandBtn: {
      minHeight: "44px",
      padding: "0 18px",
      borderRadius: "999px",
      border: "1px solid rgba(13,129,130,0.18)",
      background: "#ffffff",
      color: brandTeal,
      fontSize: "14px",
      fontWeight: "800",
      cursor: "pointer",
    },

    alertSection: {
      padding: "24px 0 84px",
      background: "#ffffff",
    },

    alertBox: {
      display: "grid",
      gridTemplateColumns: "auto 1fr",
      gap: "20px",
      alignItems: "start",
      padding: "30px",
      borderRadius: "30px",
      background: "linear-gradient(135deg, #FFF5F5, #ffffff 70%)",
      border: "1px solid rgba(224,82,82,0.17)",
    },

    alertIcon: {
      width: "62px",
      height: "62px",
      display: "grid",
      placeItems: "center",
      borderRadius: "22px",
      color: "#E05252",
      background: "#ffffff",
      boxShadow: "0 16px 34px rgba(224,82,82,0.13)",
    },

    alertTitle: {
      margin: "0 0 8px",
      color: darkTeal,
      fontSize: "24px",
    },

    alertText: {
      margin: 0,
      color: "#4A6B67",
      fontSize: "16px",
      lineHeight: "1.75",
    },

    support: {
      padding: "76px 0",
      background: `radial-gradient(circle at 85% 20%, rgba(244,161,53,0.18), transparent 28%),
        linear-gradient(135deg, #0a6668 0%, ${brandTeal} 55%, #08737c 100%)`,
    },

    supportInner: {
      display: "grid",
      gridTemplateColumns: "1fr auto",
      gap: "40px",
      alignItems: "center",
    },

    supportText: {
      margin: "18px 0 0",
      maxWidth: "680px",
      color: "rgba(255,255,255,0.82)",
      fontSize: "16px",
      lineHeight: "1.75",
    },

    supportActions: {
      display: "flex",
      gap: "12px",
      flexWrap: "wrap",
    },
  };

  const StepCard = ({ step, index }) => {
    const Icon = step.icon;

    return (
      <div style={styles.stepCard} className="ad-step-card">
        <div style={styles.stepNumber}>
          {String(index + 1).padStart(2, "0")}
        </div>

        <div style={styles.stepIcon}>
          <Icon size={22} />
        </div>

        <h3 style={styles.stepTitle}>{step.title}</h3>
        <p style={styles.stepText}>{step.desc}</p>
      </div>
    );
  };

  return (
    <>

      <main style={styles.page} className="admission-page">
        <section style={styles.hero} className="ad-hero">
          <div style={styles.container}>
            <div style={styles.heroInner} className="ad-responsive-hero">
              <div className="ad-hero-copy">
                <div style={styles.eyebrow}>
                  <ShieldCheck size={15} />
                  Patient Information
                </div>

                <h1 style={styles.heroTitle}>Admission & Discharge Process</h1>

                <p style={styles.heroText}>
                  At Excelcare Hospital, our front office, insurance, nursing and
                  medical teams work together to make every admission and discharge
                  process smooth, transparent and patient-friendly.
                </p>

                <div style={styles.heroActions}>
                  <a
                    href="/contact"
                    style={{ ...styles.btn, ...styles.primaryBtn }}
                  >
                    Contact Front Office
                    <ArrowRight size={16} />
                  </a>

                  <a
                    href="tel:08049058888"
                    style={{ ...styles.btn, ...styles.secondaryBtn }}
                  >
                    <Phone size={16} />
                    080 4905 8888
                  </a>
                </div>
              </div>

              <div style={styles.heroCard} className="ad-hero-card">
                <span style={styles.heroCardSmall}>Need assistance?</span>
                <h3 style={styles.heroCardTitle}>
                  Our team will guide you at every step.
                </h3>
                <p style={styles.heroCardText}>
                  From registration and room selection to billing, discharge
                  summary and ambulance coordination.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section style={styles.intro}>
          <div
            style={{ ...styles.container, ...styles.introGrid }}
            className="ad-responsive-grid"
          >
            <div>
              <span style={styles.sectionTag} className="ad-section-label">Excelcare Hospital</span>
              <h2 style={styles.sectionTitle}>
                Designed to make hospital formalities easier for families
              </h2>
            </div>

            <p style={styles.introText}>
              Whether the patient is arriving for planned admission or emergency
              care, our hospital team ensures that all necessary documentation,
              consultation, insurance guidance, room allocation and discharge
              instructions are handled with care and clarity.
            </p>
          </div>
        </section>

        <section style={styles.section}>
          <div
            style={{ ...styles.container, ...styles.processGrid }}
            className="ad-responsive-grid"
          >
            <div style={styles.processContent}>
              <span style={styles.sectionTag} className="ad-section-label">Step-by-step guide</span>
              <h2 style={styles.sectionTitle}>Admission Process</h2>

              <p style={styles.lead}>
                The front office staff at the reception will assist you during the
                admission process. They will generate a Unique Identification
                Number for the patient and maintain all medical records for future
                reference.
              </p>

              <p style={styles.paragraph}>
                The team will also provide an estimate and guide you in selecting
                the relevant category of room. Patients choosing the cashless route
                will be guided to the Insurance / TPA desk for hospitalization
                formalities.
              </p>
            </div>

            <div style={styles.imageWrap}>
              <img
                src={admissionImg}
                alt="Excelcare Hospital admission process"
                style={styles.image}
              />

              <div
                style={{ ...styles.floatingCard, top: "28px", left: "-34px" }}
                className="ad-floating-card"
              >
                <ClipboardCheck size={20} />
                <div>
                  <strong style={styles.floatingTitle}>UID Generated</strong>
                  <span style={styles.floatingText}>
                    Patient records maintained safely
                  </span>
                </div>
              </div>

              <div
                style={{ ...styles.floatingCard, right: "-26px", bottom: "38px" }}
                className="ad-floating-card"
              >
                <BedDouble size={20} />
                <div>
                  <strong style={styles.floatingTitle}>Room Guidance</strong>
                  <span style={styles.floatingText}>
                    Category and estimate support
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div style={styles.container}>
            <div style={styles.timeline} className="ad-responsive-timeline">
              {(showAllAdmission ? admissionSteps : admissionSteps.slice(0, 2)).map(
                (step, index) => (
                  <StepCard key={step.title} step={step} index={index} />
                )
              )}
            </div>

            <div style={styles.expandWrap} className="ad-mobile-expand">
              <button
                type="button"
                style={styles.expandBtn}
                onClick={() => setShowAllAdmission((prev) => !prev)}
              >
                {showAllAdmission ? "Show Less" : "Read More"}
              </button>
            </div>
          </div>
        </section>

        <section style={styles.alertSection}>
          <div style={styles.container}>
            <div style={styles.alertBox} className="ad-responsive-alert">
              <div style={styles.alertIcon}>
                <Ambulance size={28} />
              </div>

              <div>
                <h3 style={styles.alertTitle}>For critically ill patients</h3>
                <p style={styles.alertText}>
                  If the patient is critically ill, they will be immediately sent
                  to casualty / emergency care. The patient's family can complete
                  the initial registration process while the medical team begins
                  urgent care.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section style={styles.softSection}>
          <div
            style={{ ...styles.container, ...styles.processGridReverse }}
            className="ad-responsive-grid"
          >
            <div style={styles.imageWrap}>
              <img
                src={dischargeImg}
                alt="Excelcare Hospital discharge process"
                style={styles.image}
              />

              <div
                style={{ ...styles.floatingCard, top: "34px", right: "-30px" }}
                className="ad-floating-card"
              >
                <FileText size={20} />
                <div>
                  <strong style={styles.floatingTitle}>Summary Given</strong>
                  <span style={styles.floatingText}>
                    Medication and follow-up explained
                  </span>
                </div>
              </div>

              <div
                style={{ ...styles.floatingCard, left: "-34px", bottom: "38px" }}
                className="ad-floating-card"
              >
                <CreditCard size={20} />
                <div>
                  <strong style={styles.floatingTitle}>Billing Support</strong>
                  <span style={styles.floatingText}>
                    Cash, card and insurance assistance
                  </span>
                </div>
              </div>
            </div>

            <div style={styles.processContent}>
              <span style={styles.sectionTag} className="ad-section-label">Smooth departure support</span>
              <h2 style={styles.sectionTitle}>Discharge Process</h2>

              <p style={styles.lead}>
                Your nurse will assist you during the discharge process, which may
                take a few hours to complete. Once your final bill is generated,
                you are expected to clear your dues through cash, credit card or
                debit card.
              </p>

              <p style={styles.paragraph}>
                The nurse will hand over your discharge summary and belongings,
                including medical aids. She will also explain the medications to
                continue after discharge and any follow-up instructions.
              </p>
            </div>
          </div>

          <div style={styles.container}>
            <div style={styles.timeline} className="ad-responsive-timeline">
              {(showAllDischarge ? dischargeSteps : dischargeSteps.slice(0, 2)).map(
                (step, index) => (
                  <StepCard key={step.title} step={step} index={index} />
                )
              )}
            </div>

            <div style={styles.expandWrap} className="ad-mobile-expand">
              <button
                type="button"
                style={styles.expandBtn}
                onClick={() => setShowAllDischarge((prev) => !prev)}
              >
                {showAllDischarge ? "Show Less" : "Read More"}
              </button>
            </div>
          </div>
        </section>

        <section style={styles.support}>
          <div
            style={{ ...styles.container, ...styles.supportInner }}
            className="ad-responsive-grid"
          >
            <div>
              <span
                style={{
                  ...styles.sectionTag,
                  background: "rgba(255,255,255,0.16)",
                  color: "#ffffff",
                }}
              >
                Need help?
              </span>

              <h2 style={{ ...styles.sectionTitle, color: "#ffffff" }}>
                Our team is available to guide you
              </h2>

              <p style={styles.supportText}>
                For admission, discharge, insurance, billing or ambulance-related
                support, please contact the hospital front office.
              </p>
            </div>

            <div style={styles.supportActions}>
              <a
                href="tel:08049058888"
                style={{ ...styles.btn, background: "#ffffff", color: brandTeal }}
              >
                <Phone size={16} />
                Call Hospital
              </a>

              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                style={{ ...styles.btn, ...styles.lightBtn }}
              >
                <MapPin size={16} />
                Get Directions
              </a>
            </div>
          </div>
        </section>

        <style>
          {`
            @media (max-width: 1100px) {
              .ad-responsive-grid,
              .ad-responsive-hero {
                grid-template-columns: 1fr !important;
              }

              .ad-responsive-timeline {
                grid-template-columns: repeat(3, 1fr) !important;
              }
            }

            @media (max-width: 720px) {
              .ad-responsive-timeline {
                grid-template-columns: 1fr !important;
              }

              .ad-responsive-alert {
                grid-template-columns: 1fr !important;
              }

              .ad-responsive-grid {
                gap: 34px !important;
              }

              .ad-responsive-hero {
                gap: 34px !important;
                padding: 86px 0 58px !important;
              }

              .ad-floating-card {
                position: static !important;
                width: auto !important;
                margin-top: 12px !important;
              }

              .ad-mobile-expand {
                display: flex !important;
              }
            }

            /* =====================================================
               FINAL TYPOGRAPHY + COLOR CONSISTENCY
               Keep text visually even across the full page.
               ===================================================== */

            .admission-page,
            .admission-page * {
              font-family: "DM Sans", Arial, sans-serif !important;
            }

            .admission-page h1,
            .admission-page h2,
            .admission-page h3 {
              font-family: "DM Serif Display", Georgia, serif !important;
              font-weight: 400 !important;
            }

            .admission-page h2,
            .admission-page h3 {
              color: #0D8182 !important;
              -webkit-text-fill-color: #0D8182 !important;
            }

            .admission-page p {
              color: #4A6B67 !important;
              font-size: 15px !important;
              line-height: 1.72 !important;
              font-weight: 400 !important;
            }

            .admission-page a,
            .admission-page button,
            .admission-page span,
            .admission-page strong {
              font-family: "DM Sans", Arial, sans-serif !important;
            }

            /* Hero keeps white text for contrast */
            .admission-page .ad-hero-copy h1,
            .admission-page .ad-hero-copy p,
            .admission-page .ad-hero-copy span,
            .admission-page .ad-hero-copy a,
            .admission-page .ad-hero-card h3,
            .admission-page .ad-hero-card p,
            .admission-page .ad-hero-card span {
              color: #FFFFFF !important;
              -webkit-text-fill-color: #FFFFFF !important;
            }

            /* Section labels: one consistent treatment */
            .admission-page .ad-section-label {
              display: inline-flex !important;
              align-items: center !important;
              gap: 9px !important;
              margin-bottom: 12px !important;
              padding: 0 !important;
              border: 0 !important;
              border-radius: 0 !important;
              background: transparent !important;
              color: #D7B56D !important;
              -webkit-text-fill-color: #D7B56D !important;
              font-size: 10px !important;
              font-weight: 900 !important;
              letter-spacing: 0.14em !important;
              text-transform: uppercase !important;
            }

            .admission-page .ad-section-label::before {
              content: "";
              width: 28px;
              height: 1px;
              flex: 0 0 28px;
              background: currentColor;
            }

            /* Timeline text */
            .admission-page .ad-step-card h3 {
              color: #0D8182 !important;
              font-size: 16px !important;
              line-height: 1.3 !important;
            }

            .admission-page .ad-step-card p {
              color: #4A6B67 !important;
              font-size: 13px !important;
              line-height: 1.6 !important;
            }

            @media (max-width: 720px) {
              .admission-page h2 {
                font-size: 30px !important;
                line-height: 1.08 !important;
              }

              .admission-page p {
                font-size: 14px !important;
                line-height: 1.65 !important;
              }
            }


            /* =====================================================
               FINAL MOBILE SPACING + PARAGRAPH COLOR FIX
               ===================================================== */
            @media (max-width: 720px) {
              /* Remove excessive gap between intro heading and paragraph */
              .admission-page .ad-responsive-grid {
                gap: 18px !important;
              }

              .admission-page section:nth-of-type(2) {
                padding-top: 38px !important;
                padding-bottom: 26px !important;
              }

              .admission-page section:nth-of-type(2) .ad-responsive-grid {
                display: grid !important;
                grid-template-columns: 1fr !important;
                gap: 14px !important;
                align-items: start !important;
              }

              .admission-page section:nth-of-type(2) p {
                margin: 0 !important;
              }

              /* Reduce space before Admission Process section */
              .admission-page section:nth-of-type(3) {
                padding-top: 30px !important;
              }

              /* Keep all normal body paragraphs the same color */
              .admission-page p,
              .admission-page [style*="color: #1A1A1A"],
              .admission-page [style*="color: #4A6B67"] {
                color: #4A6B67 !important;
                -webkit-text-fill-color: #4A6B67 !important;
              }

              /* Hero/support paragraphs remain white */
              .admission-page .ad-hero-copy p,
              .admission-page .ad-hero-card p,
              .admission-page section:last-of-type p {
                color: rgba(255,255,255,.86) !important;
                -webkit-text-fill-color: rgba(255,255,255,.86) !important;
              }
            }


            /* =====================================================
               ABSOLUTE FINAL CONTRAST FIX
               Hero + assistance card + support section
               ===================================================== */

            /* HERO text must remain white */
            .admission-page .ad-hero .ad-hero-copy h1,
            .admission-page .ad-hero .ad-hero-copy p,
            .admission-page .ad-hero .ad-hero-copy span {
              color: #FFFFFF !important;
              -webkit-text-fill-color: #FFFFFF !important;
            }

            .admission-page .ad-hero .ad-hero-copy p {
              opacity: .92 !important;
            }

            /* Keep the assistance card light, but use readable teal text */
            .admission-page .ad-hero .ad-hero-card {
              background:
                linear-gradient(
                  145deg,
                  rgba(255,255,255,.96),
                  rgba(232,245,243,.94)
                ) !important;
              border: 1px solid rgba(255,255,255,.52) !important;
            }

            .admission-page .ad-hero .ad-hero-card span {
              color: #0D8182 !important;
              -webkit-text-fill-color: #0D8182 !important;
            }

            .admission-page .ad-hero .ad-hero-card h3 {
              color: #0D8182 !important;
              -webkit-text-fill-color: #0D8182 !important;
            }

            .admission-page .ad-hero .ad-hero-card p {
              color: #4A6B67 !important;
              -webkit-text-fill-color: #4A6B67 !important;
              opacity: 1 !important;
            }

            /* FINAL SUPPORT SECTION: all primary text white */
            .admission-page > section:last-of-type h2,
            .admission-page > section:last-of-type p,
            .admission-page > section:last-of-type span {
              color: #FFFFFF !important;
              -webkit-text-fill-color: #FFFFFF !important;
            }

            .admission-page > section:last-of-type h2 {
              opacity: 1 !important;
            }

            .admission-page > section:last-of-type p {
              color: rgba(255,255,255,.88) !important;
              -webkit-text-fill-color: rgba(255,255,255,.88) !important;
            }

            /* Gold/white section label for better hierarchy */
            .admission-page > section:last-of-type .ad-section-label {
              color: #F1DCA8 !important;
              -webkit-text-fill-color: #F1DCA8 !important;
              background: transparent !important;
              border: 0 !important;
            }

            @media (max-width: 720px) {
              .admission-page .ad-hero .ad-hero-card {
                padding: 26px 24px !important;
                border-radius: 28px !important;
              }

              .admission-page .ad-hero .ad-hero-card h3 {
                font-size: 29px !important;
                line-height: 1.08 !important;
              }

              .admission-page .ad-hero .ad-hero-card p {
                font-size: 13.5px !important;
                line-height: 1.6 !important;
              }

              .admission-page > section:last-of-type h2 {
                font-size: 30px !important;
                line-height: 1.08 !important;
              }
            }


            /* =====================================================
               FINAL MOBILE HERO FIX
               - readable hero paragraph
               - compact hero height
               - assistance card moved up
               - correct card text colors
               ===================================================== */
            @media (max-width: 720px) {
              .admission-page .ad-hero {
                min-height: auto !important;
                background-position: 68% center !important;
              }

              .admission-page .ad-responsive-hero {
                display: grid !important;
                grid-template-columns: 1fr !important;
                gap: 20px !important;
                padding: 56px 0 28px !important;
              }

              .admission-page .ad-hero .ad-hero-copy {
                width: 100% !important;
                max-width: 100% !important;
              }

              .admission-page .ad-hero .ad-hero-copy h1 {
                margin: 0 !important;
                color: #FFFFFF !important;
                -webkit-text-fill-color: #FFFFFF !important;
                font-size: clamp(38px, 10.8vw, 48px) !important;
                line-height: 1.01 !important;
                letter-spacing: -0.035em !important;
              }

              .admission-page .ad-hero .ad-hero-copy p {
                margin: 18px 0 0 !important;
                max-width: 330px !important;
                color: rgba(255,255,255,.92) !important;
                -webkit-text-fill-color: rgba(255,255,255,.92) !important;
                font-size: 14px !important;
                line-height: 1.62 !important;
                opacity: 1 !important;
              }

              .admission-page .ad-hero .ad-hero-copy > div:first-child {
                margin-bottom: 18px !important;
              }

              .admission-page .ad-hero .ad-hero-copy > div:last-child {
                margin-top: 24px !important;
                gap: 10px !important;
              }

              .admission-page .ad-hero .ad-hero-copy a {
                min-height: 46px !important;
                padding: 0 18px !important;
                font-size: 12px !important;
              }

              /* Assistance card sits immediately below hero actions */
              .admission-page .ad-hero .ad-hero-card {
                width: 100% !important;
                margin: 4px 0 0 !important;
                padding: 24px 22px !important;
                border-radius: 24px !important;
                background: rgba(255,255,255,.96) !important;
                box-shadow: 0 16px 38px rgba(0,0,0,.12) !important;
              }

              .admission-page .ad-hero .ad-hero-card span {
                color: #0D8182 !important;
                -webkit-text-fill-color: #0D8182 !important;
                font-size: 10px !important;
              }

              .admission-page .ad-hero .ad-hero-card h3 {
                margin: 8px 0 10px !important;
                color: #0D8182 !important;
                -webkit-text-fill-color: #0D8182 !important;
                font-size: 27px !important;
                line-height: 1.08 !important;
              }

              .admission-page .ad-hero .ad-hero-card p {
                margin: 0 !important;
                color: #4A6B67 !important;
                -webkit-text-fill-color: #4A6B67 !important;
                font-size: 13px !important;
                line-height: 1.58 !important;
                opacity: 1 !important;
              }
            }

            @media (max-width: 390px) {
              .admission-page .ad-responsive-hero {
                padding: 48px 0 24px !important;
              }

              .admission-page .ad-hero .ad-hero-copy h1 {
                font-size: 36px !important;
              }

              .admission-page .ad-hero .ad-hero-card h3 {
                font-size: 25px !important;
              }
            }


            /* FINAL HERO PARAGRAPH VISIBILITY FIX */
            .admission-page .ad-hero .ad-hero-copy p {
              color: rgba(255,255,255,.94) !important;
              -webkit-text-fill-color: rgba(255,255,255,.94) !important;
              opacity: 1 !important;
            }

            @media (max-width: 720px) {
              .admission-page .ad-hero .ad-hero-copy p {
                color: #FFFFFF !important;
                -webkit-text-fill-color: #FFFFFF !important;
                text-shadow: 0 1px 2px rgba(0,0,0,.12) !important;
              }
            }

          `}
        </style>
      </main>

      <ContactFooter />
    </>
  );
}