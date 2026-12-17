import {
  Clock,
  Users,
  Hand,
  PhoneOff,
  ShieldCheck,
  HeartHandshake,
  ArrowRight,
  Phone,
  MapPin,
  Info,
  CheckCircle2,
} from "lucide-react";

import Navbar from "../components/layout/Navbar";
import ContactFooter from "../components/home/ContactFooter";


import visitorHero from "../assets/images/visitor/visitor-hero.jpg";
import visitorFamily from "../assets/images/visitor/visitor-family.jpg";
import visitorSanitize from "../assets/images/visitor/visitor-sanitize.jpg";

const visitorGuidelines = [
  {
    icon: Clock,
    title: "Visiting Hours",
    text: "Visitors are requested to visit only during the hospital visiting hours from 4:00 PM to 7:00 PM.",
  },
  {
    icon: Users,
    title: "Limit Visitors",
    text: "For the comfort of all patients, please limit the number of visitors during visiting hours.",
  },
  {
    icon: ShieldCheck,
    title: "Medical Restrictions",
    text: "Visitors may be restricted depending on the patient's medical condition or special care needs.",
  },
  {
    icon: Hand,
    title: "Hand Hygiene",
    text: "Please sanitize your hands before and after visiting the patient.",
  },
  {
    icon: PhoneOff,
    title: "Mobile Phone Usage",
    text: "Mobile phones are prohibited near critical medical equipment and patient monitoring systems.",
  },
  {
    icon: Info,
    title: "Follow Hospital Signs",
    text: "Please read and follow all posted instructions regarding cell phone usage and patient safety.",
  },
];

function VisitorInformation() {
    
  const brandTeal = "#0d8182";
const darkTeal = "#0a6668";
const lightTeal = "#E8F5F3";
const amber = "#d7b56d";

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
      minHeight: "650px",
      display: "flex",
      alignItems: "center",
      backgroundImage: `
  linear-gradient(
    90deg,
    rgba(10, 102, 104, 0.97) 0%,
    rgba(13, 129, 130, 0.9) 48%,
    rgba(13, 129, 130, 0.42) 100%
  ),
  url(${visitorHero})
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
      border: "none",
      cursor: "pointer",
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

    heroVisual: {
      position: "relative",
      minHeight: "460px",
    },

    photoCard: {
      position: "absolute",
      right: 0,
      top: "20px",
      width: "82%",
      height: "410px",
      overflow: "hidden",
      borderRadius: "34px",
      boxShadow: "0 30px 80px rgba(13,129,130,0.28)",
      border: "1px solid rgba(255,255,255,0.24)",
    },

    photo: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block",
    },

    photoOverlay: {
      position: "absolute",
      inset: 0,
      background:
        "linear-gradient(180deg, transparent 42%, rgba(4,75,81,0.88))",
    },

    photoText: {
      position: "absolute",
      left: "26px",
      bottom: "24px",
      color: "#ffffff",
    },

    photoLabel: {
      display: "block",
      color: amber,
      fontSize: "11px",
      fontWeight: "900",
      letterSpacing: "1.2px",
      textTransform: "uppercase",
      marginBottom: "6px",
    },

    photoTitle: {
      display: "block",
      fontFamily: '"Playfair Display", "DM Serif Display", serif',
      fontSize: "28px",
      lineHeight: "1.15",
    },

    floatingCard: {
      position: "absolute",
      zIndex: 3,
      display: "flex",
      alignItems: "center",
      gap: "14px",
      padding: "18px",
      borderRadius: "22px",
      background: "rgba(255,255,255,0.96)",
     boxShadow: "0 22px 55px rgba(13,129,130,0.2)",
border: "1px solid rgba(13,129,130,0.16)",
    },

    floatingIcon: {
      width: "48px",
      height: "48px",
      display: "grid",
      placeItems: "center",
      flex: "0 0 auto",
      borderRadius: "15px",
      background: lightTeal,
      color: brandTeal,
    },

    floatingSmall: {
      display: "block",
      color: "#7A918D",
      fontSize: "10px",
      fontWeight: "900",
      letterSpacing: "1.1px",
      textTransform: "uppercase",
    },

    floatingStrong: {
      display: "block",
      marginTop: "5px",
      color: darkTeal,
      fontSize: "15px",
      fontWeight: "900",
      lineHeight: "1.25",
    },

    floatingText: {
      display: "block",
      marginTop: "4px",
      color: "#4A6B67",
      fontSize: "12px",
      lineHeight: "1.45",
    },

    intro: {
      padding: "80px 0 48px",
      background:
        `radial-gradient(circle at 12% 8%, ${lightTeal}, transparent 34%), #ffffff`,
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
      gap: "8px",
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
      margin: "34px 0 0",
      color: "#4A6B67",
      fontSize: "17px",
      lineHeight: "1.85",
    },

    highlightSection: {
      padding: "40px 0 92px",
      background: "#ffffff",
    },

    highlightCard: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "0",
      overflow: "hidden",
      borderRadius: "36px",
      background: lightTeal,
    boxShadow: "0 28px 80px rgba(13,129,130,0.12)",
border: "1px solid rgba(13,129,130,0.14)",
    },

    highlightImageWrap: {
      minHeight: "430px",
      position: "relative",
    },

    highlightImage: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block",
    },

    highlightContent: {
      padding: "54px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
    },

    timeBox: {
      display: "inline-flex",
      alignItems: "center",
      gap: "12px",
      width: "fit-content",
      padding: "14px 18px",
      borderRadius: "18px",
      background: "#ffffff",
      color: brandTeal,
      boxShadow: "0 14px 32px rgba(15,63,57,0.08)",
      marginBottom: "26px",
    },

    timeText: {
      display: "flex",
      flexDirection: "column",
    },

    timeSmall: {
      color: "#6D8580",
      fontSize: "10px",
      fontWeight: "900",
      letterSpacing: "1.2px",
      textTransform: "uppercase",
    },

    timeStrong: {
      color: darkTeal,
      fontSize: "22px",
      fontWeight: "900",
      marginTop: "3px",
    },

    lead: {
      margin: "22px 0 0",
      color: "#4A6B67",
      fontSize: "16px",
      lineHeight: "1.85",
    },

    guidelineSection: {
      padding: "96px 0",
      background:
        `linear-gradient(180deg, ${lightTeal} 0%, #ffffff 100%)`,
    },

    headingCenter: {
      maxWidth: "760px",
      margin: "0 auto 48px",
      textAlign: "center",
    },

    guidelineGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: "18px",
    },

    guidelineCard: {
      position: "relative",
      minHeight: "245px",
      padding: "28px 24px",
      borderRadius: "28px",
      background: "#ffffff",
border: "1px solid rgba(13,129,130,0.15)",      boxShadow: "0 18px 48px rgba(15,63,57,0.08)",
      overflow: "hidden",
    },

    guidelineNumber: {
      position: "absolute",
      right: "22px",
      top: "18px",
color: "rgba(13,129,130,0.13)",      fontSize: "42px",
      fontWeight: "900",
      lineHeight: 1,
    },

    guidelineIcon: {
      width: "56px",
      height: "56px",
      display: "grid",
      placeItems: "center",
      color: brandTeal,
      background: lightTeal,
      borderRadius: "18px",
      marginBottom: "24px",
    },

    guidelineTitle: {
      margin: 0,
      color: darkTeal,
      fontSize: "19px",
      lineHeight: "1.25",
    },

    guidelineText: {
      margin: "13px 0 0",
      color: "#4A6B67",
      fontSize: "14px",
      lineHeight: "1.72",
    },

    phoneSection: {
      padding: "92px 0",
     background:
  `radial-gradient(circle at 88% 18%, rgba(215,181,109,0.16), transparent 28%),
   linear-gradient(135deg, #0a6668 0%, ${brandTeal} 55%, #0d8182 100%)`,
    },

    phoneGrid: {
      display: "grid",
      gridTemplateColumns: "0.95fr 1.05fr",
      gap: "60px",
      alignItems: "center",
    },

    phoneImageWrap: {
      position: "relative",
      borderRadius: "34px",
    },

    phoneImage: {
      width: "100%",
      height: "430px",
      objectFit: "cover",
      borderRadius: "34px",
      boxShadow: "0 28px 76px rgba(0,0,0,0.22)",
    },

    phoneContent: {
      color: "#ffffff",
    },

    phoneTitle: {
      margin: 0,
      color: "#ffffff",
      fontFamily: '"Playfair Display", "DM Serif Display", serif',
      fontSize: "clamp(32px, 4vw, 50px)",
      lineHeight: "1.08",
    },

    phoneParagraph: {
      margin: "22px 0 0",
      color: "rgba(255,255,255,0.82)",
      fontSize: "16px",
      lineHeight: "1.8",
    },

    noteList: {
      display: "grid",
      gap: "13px",
      marginTop: "28px",
    },

    noteItem: {
      display: "flex",
      alignItems: "flex-start",
      gap: "12px",
      color: "rgba(255,255,255,0.9)",
      fontSize: "14px",
      lineHeight: "1.65",
    },

    support: {
      padding: "76px 0",
background: "linear-gradient(135deg, #0a6668 0%, #0a6668 48%, #0d8182 100%)",    },

    supportInner: {
      display: "grid",
      gridTemplateColumns: "1fr auto",
      gap: "40px",
      alignItems: "center",
    },

    supportText: {
      margin: "18px 0 0",
      maxWidth: "680px",
      color: "rgba(255,255,255,0.78)",
      fontSize: "16px",
      lineHeight: "1.75",
    },

    supportActions: {
      display: "flex",
      gap: "12px",
      flexWrap: "wrap",
    },
  };

  return (
    <>

      <main style={styles.page}>
        {/* HERO */}
        <section style={styles.hero} className="vi-hero">
          <div style={styles.container}>
            <div style={styles.heroInner} className="vi-responsive-hero">
              <div className="vi-hero-copy">
                <div style={styles.eyebrow}>
                  <HeartHandshake size={15} />
                  Visitor Information
                </div>

                <h1 style={styles.heroTitle} className="vi-hero-title">
                  Guidelines for Visitors
                </h1>

                <p style={styles.heroText} className="vi-hero-text">
                  We value your family and friends and recognize that they are
                  an important part of your recovery process. To ensure comfort,
                  safety and privacy for all patients, we request visitors to
                  follow the hospital guidelines.
                </p>

                <div style={styles.heroActions} className="vi-hero-actions">
                  <a href="#visitor-guidelines" style={{ ...styles.btn, ...styles.primaryBtn }}>
                    View Guidelines
                    <ArrowRight size={16} />
                  </a>

                  <a href="tel:08049058888" style={{ ...styles.btn, ...styles.secondaryBtn }}>
                    <Phone size={16} />
                    080 4905 8888
                  </a>
                </div>
              </div>

              <div style={styles.heroVisual} className="vi-hero-visual">
                <div style={styles.photoCard} className="vi-photo-card">
                  <img
                    src={visitorFamily}
                    alt="Family visiting patient at Excelcare Hospital"
                    style={styles.photo}
                  />
                  <div style={styles.photoOverlay} />
                  <div style={styles.photoText} className="vi-photo-text">
                    <span style={styles.photoLabel}>Family support</span>
                    <strong style={styles.photoTitle}>
                      Care feels better with loved ones nearby.
                    </strong>
                  </div>
                </div>

                <div
                  style={{
                    ...styles.floatingCard,
                    left: "-8px",
                    bottom: "-60px",
                    width: "300px",
                  }}
                  className="vi-floating-card"
                >
                  <div style={styles.floatingIcon}>
                    <Clock size={24} />
                  </div>
                  <div>
                    <span style={styles.floatingSmall}>Visiting Hours</span>
                    <strong style={styles.floatingStrong}>4:00 PM to 7:00 PM</strong>
                    <span style={styles.floatingText}>
                      Please visit only during permitted hours.
                    </span>
                  </div>
                </div>

                <div
                  style={{
                    ...styles.floatingCard,
                    right: "-20px",
                    top: "74px",
                    width: "240px",
                  }}
                  className="vi-floating-card"
                >
                  <div style={styles.floatingIcon}>
                    <Hand size={24} />
                  </div>
                  <div>
                    <span style={styles.floatingSmall}>Hygiene</span>
                    <strong style={styles.floatingStrong}>Sanitize hands</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INTRO */}
        <section style={styles.intro}>
          <div
            style={{ ...styles.container, ...styles.introGrid }}
            className="vi-responsive-grid"
          >
            <div>
              <span style={styles.sectionTag}>Excelcare Hospital</span>
              <h2 style={styles.sectionTitle}>
                Helping visitors support patients responsibly
              </h2>
            </div>

            <p style={styles.introText}>
              Visitors play an important role in a patient's emotional recovery.
              At the same time, hospital visiting guidelines help maintain a
              calm, safe and comfortable healing environment for all patients,
              attendants, doctors and nursing teams.
            </p>
          </div>
        </section>

        {/* VISITING HOURS HIGHLIGHT */}
        <section style={styles.highlightSection}>
          <div style={styles.container}>
            <div style={styles.highlightCard} className="vi-responsive-grid">
              <div style={styles.highlightImageWrap}>
                <img
                  src={visitorSanitize}
                  alt="Visitor sanitizing hands before patient visit"
                  style={styles.highlightImage}
                />
              </div>

              <div style={styles.highlightContent}>
                <div style={styles.timeBox}>
                  <Clock size={28} />
                  <div style={styles.timeText}>
                    <span style={styles.timeSmall}>Visiting Hours</span>
                    <strong style={styles.timeStrong}>4:00 PM to 7:00 PM</strong>
                  </div>
                </div>

                <h2 style={styles.sectionTitle}>
                  Please limit visits during permitted hours
                </h2>

                <p style={styles.lead}>
                  For the comfort of all our patients, we request you to limit
                  visitors during visiting hours. Visitors may also be restricted
                  depending on the patient's medical condition and special care
                  requirements.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* GUIDELINES */}
        <section style={styles.guidelineSection} id="visitor-guidelines">
          <div style={styles.container}>
            <div style={styles.headingCenter}>
              <span style={styles.sectionTag}>Visitor Guidelines</span>
              <h2 style={styles.sectionTitle}>
                Simple steps that protect every patient
              </h2>
            </div>

            <div style={styles.guidelineGrid} className="vi-responsive-cards">
              {visitorGuidelines.map((item, index) => {
                const Icon = item.icon;

                return (
                  <article style={styles.guidelineCard} key={item.title}>
                    <div style={styles.guidelineNumber}>
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <div style={styles.guidelineIcon}>
                      <Icon size={24} />
                    </div>

                    <h3 style={styles.guidelineTitle}>{item.title}</h3>
                    <p style={styles.guidelineText}>{item.text}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* MOBILE PHONE SECTION */}
        <section style={styles.phoneSection}>
          <div
            style={{ ...styles.container, ...styles.phoneGrid }}
            className="vi-responsive-grid"
          >
            <div style={styles.phoneImageWrap}>
              <img
                src={visitorFamily}
                alt="Calm hospital visitor area"
                style={styles.phoneImage}
              />

              <div
                style={{
                  ...styles.floatingCard,
                  right: "24px",
                  bottom: "-26px",
                  width: "285px",
                }}
                className="vi-floating-card"
              >
                <div style={styles.floatingIcon}>
                  <PhoneOff size={24} />
                </div>
                <div>
                  <span style={styles.floatingSmall}>Phone Etiquette</span>
                  <strong style={styles.floatingStrong}>
                    Use phones only in approved areas
                  </strong>
                </div>
              </div>
            </div>

            <div style={styles.phoneContent}>
              <span
                style={{
                  ...styles.sectionTag,
                  color: "#ffffff",
                  background: "rgba(255,255,255,0.16)",
                }}
              >
                Patient safety first
              </span>

              <h2 style={styles.phoneTitle}>
                Please be mindful while using mobile phones
              </h2>

              <p style={styles.phoneParagraph}>
                The use of mobile phones is prohibited where critical medical
                equipment and patient monitoring systems are in operation.
                Please read and follow all posted signs about the usage of cell
                phones.
              </p>

              <div style={styles.noteList}>
                {[
                  "Do not use mobile phones near critical care or monitoring equipment.",
                  "Use mobile phones only in approved areas of the hospital.",
                  "Speak softly so that other patients are not disturbed.",
                ].map((item) => (
                  <div style={styles.noteItem} key={item}>
                    <CheckCircle2 size={18} color={amber} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section style={styles.support}>
          <div
            style={{ ...styles.container, ...styles.supportInner }}
            className="vi-responsive-grid"
          >
            <div>
              <span
                style={{
                  ...styles.sectionTag,
                  color: "#ffffff",
                  background: "rgba(255,255,255,0.16)",
                }}
              >
                Need help?
              </span>

              <h2 style={{ ...styles.sectionTitle, color: "#ffffff" }}>
                Our front office team is here to guide you
              </h2>

              <p style={styles.supportText}>
                For visitor information, patient room guidance or hospital
                assistance, please contact the front office team.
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
                href="https://www.google.com/maps/search/?api=1&query=Excelcare+Hospital+Banashankari+Bangalore"
                target="_blank"
                rel="noreferrer"
                style={{ ...styles.btn, background: "#ffffff", color: darkTeal }}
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
              .vi-responsive-hero,
              .vi-responsive-grid {
                grid-template-columns: 1fr !important;
              }

              .vi-responsive-cards {
                grid-template-columns: repeat(2, 1fr) !important;
              }
            }

            @media (max-width: 760px) {
              .vi-hero {
                min-height: auto !important;
                align-items: flex-start !important;
                background-position: 58% center !important;
              }

              .vi-responsive-hero {
                gap: 30px !important;
                padding: 58px 0 52px !important;
              }

              .vi-hero-copy {
                min-width: 0;
              }

              .vi-hero-title {
                font-size: clamp(38px, 11vw, 52px) !important;
                line-height: 1.02 !important;
                letter-spacing: -0.035em !important;
              }

              .vi-hero-text {
                margin-top: 18px !important;
                font-size: 15px !important;
                line-height: 1.65 !important;
              }

              .vi-hero-actions {
                margin-top: 26px !important;
              }

              .vi-hero-visual {
                min-height: 0 !important;
                display: grid !important;
                grid-template-columns: 1fr 1fr !important;
                gap: 12px !important;
              }

              .vi-photo-card {
                position: relative !important;
                inset: auto !important;
                width: 100% !important;
                height: 360px !important;
                grid-column: 1 / -1 !important;
                border-radius: 24px !important;
              }

              .vi-photo-text {
                left: 20px !important;
                right: 20px !important;
                bottom: 20px !important;
              }

              .vi-responsive-cards {
                grid-template-columns: 1fr !important;
              }

              .vi-floating-card {
                position: static !important;
                width: 100% !important;
                min-width: 0 !important;
                margin-top: 0 !important;
                padding: 14px !important;
                border-radius: 18px !important;
              }
            }

            @media (max-width: 520px) {
              .vi-responsive-hero {
                padding: 44px 0 42px !important;
                gap: 26px !important;
              }

              .vi-hero-title {
                font-size: clamp(36px, 12vw, 46px) !important;
              }

              .vi-hero-actions {
                display: grid !important;
                grid-template-columns: 1fr !important;
                gap: 10px !important;
              }

              .vi-hero-actions a {
                width: 100% !important;
                box-sizing: border-box !important;
              }

              .vi-hero-visual {
                grid-template-columns: 1fr !important;
              }

              .vi-photo-card {
                height: 310px !important;
              }

              .vi-floating-card {
                grid-column: 1 !important;
              }
            }
          `}
        </style>
      </main>

      <ContactFooter />
    </>
  );
}
export default VisitorInformation;