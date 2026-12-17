import { Children, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ContactFooter from "../../components/home/ContactFooter";

import dialysisHero from "../../assets/images/Services/intravenous-injection-hospital.jpg";
import dialysisImg from "../../assets/images/Services/dialysis.jpg";

const C = {
  teal: "#0D8182",
  tealDark: "#075F63",
  tealDeep: "#03383D",
  gold: "#d7b56d",
  goldDark: "#b99648",
  white: "#ffffff",
  paper: "#F7FBFA",
  soft: "#E8F5F3",
  cream: "#FFF8EE",
  text: "#03383D",
  muted: "#4A6B67",
  border: "rgba(13,129,130,0.16)",
  shadow: "0 32px 90px rgba(2, 53, 58, 0.16)",
  serif: '"DM Serif Display", "Playfair Display", Georgia, serif',
  sans: '"DM Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
};

const hemodialysisCare = [
  "Indicative hemodialysis session price: ₹2,100; confirm the current rate before booking",
  "Advanced US FDA-approved dialysis machines",
  "RO water treatment system designed to meet international dialysis water quality standards",
  "A choice of comfortable recliners or beds",
  "Regular monitoring during each session",
  "Trained dialysis nurses and technicians",
  "Nephrologist-supervised treatment plans",
  "Nutritionist support",
  "Strict infection-control and quality protocols",
  "Emergency support when required",
];

const peritonealGuidance = [
  "How peritoneal dialysis works",
  "Catheter care and hygiene",
  "Home dialysis safety",
  "Infection prevention",
  "Diet and fluid management",
  "Follow-up schedules",
];

const roRisks = [
  "Bacteria",
  "Endotoxins",
  "Chlorine and chloramine",
  "Heavy metals",
  "Excess minerals",
  "Chemical contaminants",
];

const warningSigns = [
  "Swelling of feet, legs, or face",
  "Breathlessness due to fluid overload",
  "Severe tiredness or weakness",
  "Nausea, vomiting, or poor appetite",
  "Reduced urine output",
  "Uncontrolled blood pressure",
  "Confusion or drowsiness",
  "Abnormal kidney function tests",
];

const lifestyleSupport = [
  "Fluid intake",
  "Salt control",
  "Protein intake",
  "Potassium and phosphorus management",
  "Diabetes control",
  "Blood pressure management",
  "Safe physical activity",
  "Medication adherence",
];

const kidneyCareBeyondDialysis = [
  "Nephrology consultation",
  "Chronic kidney disease management",
  "Diabetic kidney disease care",
  "Hypertension-related kidney care",
  "Kidney function testing",
  "Dialysis planning",
  "Emergency dialysis support",
  "Critical care dialysis coordination",
  "Kidney transplant referral and counseling, where appropriate",
];

const urgentSigns = [
  "Severe breathlessness",
  "Chest pain",
  "High fever or chills",
  "Bleeding from dialysis access site",
  "Sudden swelling or weight gain",
  "Severe weakness or confusion",
  "Persistent vomiting",
  "Redness, pain, or discharge near catheter site",
];

const faqs = [
  {
    q: "What is dialysis?",
    a: "Dialysis is a treatment used when the kidneys are no longer able to remove waste products, excess fluid, and toxins from the blood effectively. It helps maintain the body’s fluid and chemical balance and supports patients with advanced kidney disease or kidney failure.",
  },
  {
    q: "When does a patient need dialysis?",
    a: "A nephrologist may recommend dialysis when kidney function becomes very low or when symptoms of kidney failure become difficult to manage with medicines alone. These symptoms may include swelling, breathlessness, nausea, tiredness, reduced urine output, high potassium levels, fluid overload, or uncontrolled blood pressure.",
  },
  {
    q: "What are the main types of dialysis?",
    a: "The two main types are hemodialysis and peritoneal dialysis. In hemodialysis, blood is filtered through a dialysis machine and then returned to the body. In peritoneal dialysis, the lining of the abdomen acts as a natural filter to remove waste and extra fluid from the body. The right option depends on the patient’s medical condition, lifestyle, kidney status, and the nephrologist’s advice.",
  },
  {
  q: "Which hospital in South Bangalore has 24/7 dialysis support?",
  a: "Excelcare Hospital in Banashankari, South Bangalore provides dialysis care with 24/7 ICU dialysis support, nephrologist-led treatment plans, trained dialysis staff, RO water treatment and emergency hospital backup."
},
  {
    q: "Is dialysis painful?",
    a: "Dialysis is usually not painful. During hemodialysis, some patients may feel mild discomfort when the needles are inserted. During the session, the dialysis team monitors blood pressure, comfort level, and symptoms closely.",
  },
  {
    q: "How long does one hemodialysis session take?",
    a: "A typical hemodialysis session may take around 3 to 5 hours, depending on the patient’s condition, body fluid status, and treatment plan. The exact duration and frequency are decided by the nephrologist.",
  },
  {
    q: "How often will I need dialysis?",
    a: "Many patients on maintenance hemodialysis need dialysis several times a week. However, the schedule varies from person to person. It depends on kidney function, fluid gain, blood test results, symptoms, and overall health.",
  },
  {
    q: "Can dialysis cure kidney failure?",
    a: "Dialysis does not cure chronic kidney failure. It performs some of the filtering work that the kidneys can no longer do. In some cases of acute kidney injury, dialysis may be temporary until kidney function improves. In chronic kidney disease, dialysis is usually ongoing unless kidney transplant or another suitable option is possible.",
  },
  {
    q: "Can I eat before or after dialysis?",
    a: "Many patients can eat before or after dialysis, but the diet should follow the nephrologist’s or dietitian’s advice. Some patients may need to limit salt, fluids, potassium, phosphorus, or certain foods depending on their blood reports and dialysis plan.",
  },
  {
    q: "How much water can a dialysis patient drink?",
    a: "Fluid allowance is different for each patient. It depends on urine output, swelling, weight gain between dialysis sessions, blood pressure, and heart condition. Patients should follow the fluid limit advised by their nephrologist or renal dietitian.",
  },
  {
    q: "What foods should dialysis patients avoid?",
    a: "Diet restrictions vary, but some patients may need to limit foods high in salt, potassium, or phosphorus. Examples may include excessive salty foods, packaged foods, certain fruits, certain dairy products, cola drinks, and processed foods. A personalized diet plan is best because every patient’s reports are different.",
  },
  {
    q: "Will I still pass urine after starting dialysis?",
    a: "Some dialysis patients continue to pass urine, while others may pass very little or none. Passing urine does not always mean the kidneys are working well enough. The nephrologist will assess kidney function through symptoms, blood tests, urine output, and overall health.",
  },
  {
    q: "What is an AV fistula?",
    a: "An AV fistula is a surgically created connection between an artery and a vein, usually in the arm. It is commonly used as long-term access for hemodialysis because it allows blood to flow safely to and from the dialysis machine.",
  },
  {
    q: "What is a dialysis catheter?",
    a: "A dialysis catheter is a soft tube placed into a large vein to provide access for dialysis. It may be used temporarily or when other access options are not ready. Catheter care is very important to reduce the risk of infection.",
  },
  {
    q: "How should I care for my dialysis access?",
    a: "Keep the access area clean and dry. Do not scratch, press, or injure the access site. Avoid tight clothing or heavy pressure over an AV fistula arm. Report redness, swelling, pain, fever, bleeding, or discharge immediately.",
  },
  {
    q: "What symptoms should I report during dialysis?",
    a: "Tell the dialysis team immediately if you feel dizziness, cramps, chest discomfort, breathlessness, sweating, nausea, headache, chills, severe weakness, or unusual pain during dialysis.",
  },
  {
    q: "What symptoms require urgent medical attention?",
    a: "Dialysis patients should seek urgent care for severe breathlessness, chest pain, high fever, confusion, uncontrolled bleeding from the access site, sudden swelling, persistent vomiting, fainting, severe weakness, or signs of catheter infection.",
  },
  {
    q: "Can dialysis patients travel?",
    a: "Yes, many dialysis patients can travel with proper planning. Dialysis sessions should be arranged in advance at the travel destination. Patients should carry prescriptions, recent blood reports, dialysis schedule details, and medical summaries.",
  },
  {
    q: "Can I work while on dialysis?",
    a: "Many patients continue working while on dialysis, depending on their health, job type, and dialysis schedule. The treatment plan can often be discussed with the care team to support daily routines as much as possible.",
  },
  {
    q: "Can dialysis patients exercise?",
    a: "Light to moderate physical activity may be helpful for many dialysis patients, but exercise should be started only after medical advice. The safe level of activity depends on heart health, blood pressure, hemoglobin level, muscle strength, and overall condition.",
  },
  {
    q: "Why do I feel tired after dialysis?",
    a: "Some patients feel tired after dialysis because of fluid removal, changes in blood pressure, anemia, poor sleep, nutritional issues, or other medical conditions. If tiredness is frequent or severe, it should be discussed with the nephrology team.",
  },
  {
    q: "Can dialysis patients miss a session?",
    a: "Dialysis sessions should not be missed unless advised by the nephrologist. Missing dialysis can lead to fluid overload, high potassium, breathlessness, weakness, swelling, and serious complications. If a session is missed, contact the dialysis center immediately for guidance.",
  },
  {
    q: "What should I bring for my dialysis session?",
    a: "Patients may bring previous medical records, current medicines, investigation reports, a light blanket or shawl if needed, and any items suggested by the dialysis center. It is also helpful to wear comfortable clothing that allows easy access to the dialysis site.",
  },
  {
    q: "Is dialysis safe?",
    a: "Dialysis is a commonly used life-supporting treatment for kidney failure. Safety depends on proper monitoring, trained staff, good dialysis access care, clean water systems, infection-control practices, and regular medical supervision.",
  },
  {
    q: "How can family members support a dialysis patient?",
    a: "Family members can help by ensuring regular dialysis attendance, supporting diet and fluid control, monitoring medicines, encouraging follow-up visits, watching for warning signs, and providing emotional support.",
  },
  {
    q: "Whom should I contact for dialysis planning?",
    a: "Patients with advanced kidney disease, abnormal kidney reports, swelling, breathlessness, uncontrolled blood pressure, or reduced urine output should consult a nephrologist. Early planning helps make dialysis safer, smoother, and less stressful.",
  },
];

function MetaTags() {
  useEffect(() => {
    const previousTitle = document.title;

    const pageTitle =
      "24/7 ICU Dialysis Support in South Bangalore | Excelcare Hospital";
    const pageDescription =
      "Excelcare Hospital in Banashankari, South Bangalore provides specialist-led dialysis care with 24/7 ICU dialysis support, nephrologist-supervised treatment, RO water treatment, trained dialysis staff and emergency hospital backup.";
    const canonicalUrl = "https://excelcare.in/services/dialysis-unit";
    const pageUrl =
      typeof window !== "undefined" ? window.location.href : canonicalUrl;

    document.title = pageTitle;

    const setMeta = (attr, key, content) => {
      let tag = document.querySelector(`meta[${attr}="${key}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attr, key);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
      return tag;
    };

    const tags = [
      setMeta("name", "description", pageDescription),
      setMeta(
        "name",
        "keywords",
        "dialysis South Bangalore, dialysis Banashankari, 24/7 ICU dialysis support, dialysis hospital Bangalore, kidney care hospital, hemodialysis, nephrologist, emergency dialysis support, ICU dialysis"
      ),
      setMeta(
        "name",
        "robots",
        "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
      ),
      setMeta(
        "name",
        "googlebot",
        "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
      ),
      setMeta("property", "og:title", pageTitle),
      setMeta("property", "og:description", pageDescription),
      setMeta("property", "og:type", "website"),
      setMeta("property", "og:image", dialysisHero),
      setMeta("name", "twitter:card", "summary_large_image"),
      setMeta("name", "twitter:title", pageTitle),
      setMeta("name", "twitter:description", pageDescription),
      setMeta("name", "twitter:image", dialysisHero),
    ];

    if (pageUrl) {
      tags.push(setMeta("property", "og:url", pageUrl));
    }

    let canonical = document.querySelector('link[rel="canonical"]');
    const createdCanonical = !canonical;

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }

    canonical.setAttribute("href", canonicalUrl);

    const schema = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Hospital",
          "@id": "https://excelcare.in/#hospital",
          name: "Excelcare Hospital",
          url: "https://excelcare.in/",
          telephone: "+91-80-49058888",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Bengaluru",
            addressRegion: "Karnataka",
            addressCountry: "IN",
          },
          areaServed: [
            {
              "@type": "Place",
              name: "Banashankari, Bengaluru",
            },
            {
              "@type": "Place",
              name: "South Bangalore",
            },
          ],
        },
        {
          "@type": "MedicalClinic",
          "@id": `${canonicalUrl}#dialysis-centre`,
          name: "Excelcare Hospital — Dialysis & Kidney Care Centre",
          url: canonicalUrl,
          medicalSpecialty: "Nephrology",
          description: pageDescription,
          image: dialysisHero,
          telephone: "+91-80-49058888",
          parentOrganization: {
            "@id": "https://excelcare.in/#hospital",
          },
          address: {
            "@type": "PostalAddress",
            addressLocality: "Bengaluru",
            addressRegion: "Karnataka",
            addressCountry: "IN",
          },
          areaServed: [
            "Banashankari",
            "South Bangalore",
            "Bengaluru",
          ],
          availableService: [
            {
              "@type": "MedicalProcedure",
              name: "Hemodialysis",
            },
            {
              "@type": "MedicalProcedure",
              name: "24/7 ICU Dialysis Support",
            },
            {
              "@type": "MedicalProcedure",
              name: "Emergency Dialysis Support",
            },
          ],
        },
        {
          "@type": "WebPage",
          "@id": `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: pageTitle,
          description: pageDescription,
          about: {
            "@id": `${canonicalUrl}#dialysis-centre`,
          },
          isPartOf: {
            "@id": "https://excelcare.in/#hospital",
          },
        },
        {
          "@type": "FAQPage",
          "@id": `${canonicalUrl}#faq`,
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.a,
            },
          })),
        },
      ],
    };

    let ld = document.getElementById("dialysis-page-schema");
    const createdLd = !ld;

    if (!ld) {
      ld = document.createElement("script");
      ld.type = "application/ld+json";
      ld.id = "dialysis-page-schema";
      document.head.appendChild(ld);
    }

    ld.textContent = JSON.stringify(schema);

    return () => {
      document.title = previousTitle;
      tags.forEach((tag) => tag?.parentNode?.removeChild(tag));

      if (createdCanonical && canonical?.parentNode) {
        canonical.parentNode.removeChild(canonical);
      }

      if (createdLd && ld?.parentNode) {
        ld.parentNode.removeChild(ld);
      }
    };
  }, []);

  return null;
}

function Label({ children, light = false }) {
  return (
    <span className={`dialysis-label ${light ? "light" : ""}`}>
      {children}
    </span>
  );
}

function SectionTitle({ eyebrow, title, text, center = false, light = false }) {
  return (
    <div
      className={`dialysis-section-title ${center ? "center" : ""} ${
        light ? "light" : ""
      }`}
    >
      {eyebrow && <Label light={light}>{eyebrow}</Label>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function CleanList({ items, light = false, columns = false, mobileLimit = 4 }) {
  const [expanded, setExpanded] = useState(false);
  const hasMore = items.length > mobileLimit;

  return (
    <div>
      <div
        className={`dialysis-clean-list ${light ? "light" : ""} ${
          columns ? "columns" : ""
        } ${expanded ? "is-expanded" : ""}`}
      >
        {items.map((item, index) => (
          <div
            key={item}
            className={hasMore && index >= mobileLimit ? "mobile-collapsible-item" : ""}
          >
            <span />
            <p>{item}</p>
          </div>
        ))}
      </div>

      {hasMore && (
        <button
          type="button"
          className={`mobile-read-more ${light ? "light" : ""}`}
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
        >
          {expanded ? "Show less" : `View all ${items.length} points`}
          <span>{expanded ? "−" : "+"}</span>
        </button>
      )}
    </div>
  );
}

function MobileReveal({
  children,
  limit = 3,
  className = "",
  buttonLabel = "View more",
}) {
  const [expanded, setExpanded] = useState(false);
  const items = Children.toArray(children);
  const hasMore = items.length > limit;

  return (
    <div className="mobile-reveal-wrapper">
      <div className={`${className} ${expanded ? "is-expanded" : ""}`}>
        {items.map((child, index) => (
          <div
            key={child.key ?? index}
            className={
              hasMore && index >= limit ? "mobile-collapsible-item" : ""
            }
          >
            {child}
          </div>
        ))}
      </div>

      {hasMore && (
        <button
          type="button"
          className="mobile-read-more"
          onClick={() => setExpanded((current) => !current)}
          aria-expanded={expanded}
        >
          <span>{expanded ? "Show less" : buttonLabel}</span>
          <span aria-hidden="true">{expanded ? "−" : "+"}</span>
        </button>
      )}
    </div>
  );
}

export default function DialysisUnitPage() {
  const [activeTopic, setActiveTopic] = useState("services");

  const topics = {
    services: {
      title: "Dialysis services",
      text: "Hemodialysis, acute and chronic kidney support, vascular access guidance, and ICU dialysis coordination are available under specialist supervision.",
      items: hemodialysisCare.slice(0, 6),
    },
    peritoneal: {
      title: "Peritoneal dialysis guidance",
      text: "Eligible patients and families receive practical guidance for safer home-based care and regular follow-up.",
      items: peritonealGuidance,
    },
    water: {
      title: "RO water safety",
      text: "AAMI/ISO-based water-quality practices help reduce exposure to contaminants and support consistent dialysis treatment.",
      items: roRisks,
    },
    lifestyle: {
      title: "Diet and lifestyle support",
      text: "Personalised advice supports fluid control, nutrition, medicines, blood pressure and day-to-day wellbeing.",
      items: lifestyleSupport,
    },
    kidney: {
      title: "Kidney care beyond dialysis",
      text: "Patients can access broader nephrology support, testing, planning and referral pathways when needed.",
      items: kidneyCareBeyondDialysis.slice(0, 6),
    },
    urgent: {
      title: "When to seek urgent help",
      text: "Contact the hospital immediately if any of these warning signs occur.",
      items: urgentSigns,
    },
  };

  return (
    <main className="dialysis-page">
      <MetaTags />

      <section className="dialysis-hero">
        <div className="dialysis-hero-bg" aria-hidden="true">
          <img src={dialysisHero} alt="" />
        </div>
        <div className="dialysis-hero-shade" aria-hidden="true" />
        <div className="dialysis-hero-content">
          <Label light>Dialysis · Kidney Support · ICU Dialysis</Label>
          <h1>24/7 Dialysis Support in South Bangalore</h1>
          <p>
            Excelcare Hospital in Banashankari, South Bangalore provides
            specialist-led dialysis care with 24/7 ICU dialysis support,
            advanced dialysis machines, RO water treatment and emergency
            hospital backup.
          </p>
          <div className="dialysis-actions">
            <Link to="/book-appointment" className="dialysis-btn primary">
              Book a Dialysis Consultation <span>→</span>
            </Link>
            <a href="tel:08049058888" className="dialysis-btn outline">
              Call 080 4905 8888
            </a>
          </div>
        </div>
      </section>

      <section className="dialysis-trust-strip">
        <div className="dialysis-container trust-grid">
          <div><strong>Specialist-led</strong><span>Kidney care</span></div>
          <div><strong>24 / 7</strong><span>ICU dialysis support</span></div>
          <div><strong>RO</strong><span>Water treatment system</span></div>
          <div><strong>Certified</strong><span>Infection-control protocols</span></div>
        </div>
      </section>

      <section className="dialysis-section compact-overview">
        <div className="dialysis-container compact-overview-grid">
          <div>
            <SectionTitle
              eyebrow="Essential information"
              title="Safe dialysis care, without unnecessary complexity."
              text="Our dialysis unit focuses on the things patients and families need most: specialist supervision, hygienic treatment, comfort, clear guidance and immediate hospital backup when required."
            />
          </div>
          <div className="compact-highlight-card">
            <h3>Care built around every session</h3>
            <p>
              Patients are assessed before treatment, monitored throughout the
              session and guided on medicines, diet, fluid intake and follow-up.
            </p>
          </div>
        </div>

        <div className="dialysis-container compact-feature-grid">
          <article><strong>Advanced machines</strong><span>US FDA-approved dialysis technology</span></article>
          <article><strong>Specialist supervision</strong><span>Nephrologist-led treatment plans</span></article>
          <article><strong>Patient comfort</strong><span>Recliners or beds with regular monitoring</span></article>
          <article><strong>Hospital backup</strong><span>Emergency and critical-care coordination</span></article>
        </div>
      </section>

      <section className="dialysis-section teal-section image-teal">
        <div className="section-bg-img" aria-hidden="true"><img src={dialysisImg} alt="" /></div>
        <div className="teal-overlay" aria-hidden="true" />
        <div className="dialysis-container what-grid">
          <div>
            <SectionTitle
              light
              eyebrow="What is dialysis?"
              title="A life-supporting treatment when kidneys need help."
              text="Dialysis removes excess fluid, waste products and toxins from the blood when the kidneys can no longer do this effectively."
            />
          </div>
          <div className="condition-card">
            <h3>Common reasons dialysis may be considered</h3>
            <span>Chronic kidney disease</span>
            <span>Acute kidney injury</span>
            <span>Fluid overload or breathlessness</span>
            <span>Abnormal kidney function</span>
          </div>
        </div>
      </section>

      <section className="dialysis-section soft-section">
        <div className="dialysis-container">
          <SectionTitle
            center
            eyebrow="Explore more"
            title="Choose the information you need."
            text="Instead of displaying every section at once, select a topic below to view a short, focused summary."
          />

          <div className="topic-button-grid">
            {[
              ["services", "Dialysis services"],
              ["peritoneal", "Peritoneal guidance"],
              ["water", "RO water safety"],
              ["lifestyle", "Diet & lifestyle"],
              ["kidney", "Kidney care support"],
              ["urgent", "Urgent warning signs"],
            ].map(([key, label]) => (
              <button
                key={key}
                type="button"
                className={`topic-button ${activeTopic === key ? "active" : ""}`}
                onClick={() => setActiveTopic(key)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="topic-panel" aria-live="polite">
            <h3>{topics[activeTopic].title}</h3>
            <p>{topics[activeTopic].text}</p>
            <CleanList items={topics[activeTopic].items} columns mobileLimit={4} />
          </div>
        </div>
      </section>

      <section className="dialysis-section white-section">
        <div className="dialysis-container need-grid">
          <div className="need-image">
            <img src={dialysisImg} alt="Dialysis care at Excelcare Hospital" loading="lazy" />
          </div>
          <div>
            <SectionTitle
              eyebrow="Who may need evaluation?"
              title="Warning signs that should not be ignored."
              text="A nephrologist should evaluate symptoms that may indicate advanced kidney dysfunction or fluid imbalance."
            />
            <CleanList items={warningSigns} mobileLimit={4} />
            <p className="note-card">
              Diabetes, high blood pressure, heart disease and a family history of kidney disease increase the need for regular kidney screening.
            </p>
          </div>
        </div>
      </section>

      <section className="dialysis-section light-section">
        <div className="dialysis-container">
          <SectionTitle
            center
            eyebrow="Frequently asked questions"
            title="The most common dialysis questions."
          />
          <p style={{ maxWidth: 720, margin: "-18px auto 28px", textAlign: "center", color: "#4A6B67", fontSize: 14, lineHeight: 1.7 }}>
            These answers are for general information. Dialysis scheduling and treatment decisions must be made by the treating nephrology team.
          </p>
          <div className="compact-faq-list faq-grid">
            {faqs.slice(0, 6).map((faq, index) => (
              <details key={faq.q} className="faq-item">
                <summary><span>{String(index + 1).padStart(2, "0")}</span>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="final-cta">
        <div className="final-bg" aria-hidden="true"><img src={dialysisHero} alt="" /></div>
        <div className="final-overlay" aria-hidden="true" />
        <div className="dialysis-container final-card">
          <Label light>Speak with our kidney care team</Label>
          <h2>Book a Dialysis Consultation</h2>
          <p>
            Get guidance for dialysis planning, a second opinion, ongoing kidney
            care or urgent dialysis support.
          </p>
          <div className="dialysis-actions center">
            <Link to="/book-appointment" className="dialysis-btn primary">Request an Appointment <span>→</span></Link>
            <a href="tel:08049058888" className="dialysis-btn white-btn">Call Hospital</a>
          </div>
        </div>
      </section>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&family=DM+Serif+Display:ital@0;1&display=swap');

        .dialysis-page,
        .dialysis-page * {
          box-sizing: border-box;
        }

        .dialysis-page {
          width: 100%;
          overflow-x: hidden;
          background: ${C.paper};
          color: ${C.text};
          font-family: ${C.sans};
          -webkit-font-smoothing: antialiased;
          -webkit-text-size-adjust: 100%;
        }

        .dialysis-container {
          width: min(1220px, calc(100% - 40px));
          margin: 0 auto;
        }

        .dialysis-page h1,
        .dialysis-page h2,
        .dialysis-page h3,
        .dialysis-page p {
          margin-top: 0;
        }

        .dialysis-page h1,
        .dialysis-page h2,
        .dialysis-page h3 {
          font-family: ${C.serif};
          font-weight: 400;
          letter-spacing: -0.03em;
          line-height: 1.08;
        }

        .dialysis-page p {
          color: ${C.muted};
          font-size: 15.5px;
          line-height: 1.82;
          font-weight: 500;
        }

        .dialysis-label {
          display: inline-flex;
          align-items: center;
          width: fit-content;
          max-width: 100%;
          margin-bottom: 18px;
          padding: 9px 14px;
          border-left: 4px solid ${C.gold};
          border-radius: 999px;
          background: ${C.cream};
          color: ${C.text};
          font-family: ${C.sans};
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 0.13em;
          line-height: 1.35;
          text-transform: uppercase;
          box-shadow: 0 12px 28px rgba(3,56,61,0.1);
        }

        .dialysis-label.light {
          background: rgba(255,255,255,0.18);
          color: #ffffff;
          border-left-color: ${C.gold};
          box-shadow: none;
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
        }

        .dialysis-section-title {
          max-width: 860px;
        }

        .dialysis-section-title.center {
          margin: 0 auto;
          text-align: center;
        }

        .dialysis-section-title h2 {
          margin-bottom: 18px;
          color: ${C.text};
          font-size: clamp(32px, 4vw, 56px);
        }

        .dialysis-section-title.light h2 {
          color: #ffffff;
        }

        .dialysis-section-title.light p {
          color: rgba(255,255,255,0.92);
        }

        .dialysis-btn {
          min-height: 54px;
          padding: 0 25px;
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          border: 1px solid transparent;
          text-decoration: none;
          font-family: ${C.sans};
          font-size: 13px;
          font-weight: 900;
          letter-spacing: 0.01em;
          transition:
            transform 0.24s ease,
            box-shadow 0.24s ease,
            background 0.24s ease,
            border-color 0.24s ease;
        }

        .dialysis-btn:hover {
          transform: translateY(-3px);
        }

        .dialysis-btn.primary {
          background: ${C.gold};
          color: #ffffff;
          box-shadow: 0 18px 44px rgba(215,181,109,0.34);
        }

        .dialysis-btn.primary:hover {
          background: ${C.goldDark};
        }

        .dialysis-btn.outline {
          background: rgba(255,255,255,0.12);
          color: #ffffff;
          border-color: rgba(255,255,255,0.34);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
        }

        .dialysis-btn.white-btn {
          background: #ffffff;
          color: ${C.teal};
          border-color: #ffffff;
        }

        .dialysis-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 13px;
          margin-top: 34px;
        }

        .dialysis-actions.center {
          justify-content: center;
        }

        /* HERO - CORRECTED */
        .dialysis-hero {
          position: relative;
          min-height: 560px;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          overflow: hidden;
          isolation: isolate;
          color: #ffffff;
          background: ${C.teal};
          padding: 74px 0 72px;
        }

        .dialysis-hero-bg,
        .dialysis-hero-bg img,
        .dialysis-hero-shade {
          position: absolute;
          inset: 0;
        }

        .dialysis-hero-bg {
          z-index: 0;
        }

        .dialysis-hero-bg img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center right;
          transform: scale(1.02);
        }

        .dialysis-hero-shade {
          z-index: 1;
          background:
            linear-gradient(
              90deg,
              rgba(3, 56, 61, 0.96) 0%,
              rgba(13, 129, 130, 0.88) 38%,
              rgba(13, 129, 130, 0.46) 72%,
              rgba(13, 129, 130, 0.18) 100%
            );
        }

        .dialysis-hero-content {
          position: relative;
          z-index: 3;
          width: min(760px, calc(100% - 80px));
          max-width: 760px;
          margin: 0;
          margin-left: 56px;
        }

        .dialysis-hero h1 {
          max-width: 720px;
          margin-bottom: 24px;
          color: #ffffff;
          font-size: clamp(42px, 5.4vw, 72px);
          line-height: 1.06;
        }

        .dialysis-hero p {
          max-width: 660px;
          color: rgba(255, 255, 255, 0.94);
          font-size: 17px;
          line-height: 1.82;
          font-weight: 600;
        }

        .dialysis-hero .dialysis-label.light {
          color: #ffffff;
          background: rgba(255,255,255,0.18);
          border-left-color: ${C.gold};
        }

        .dialysis-hero .dialysis-actions {
          margin-top: 32px;
        }

        .dialysis-trust-strip {
          background: #ffffff;
          border-bottom: 1px solid ${C.border};
        }

        .trust-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 1px;
          background: ${C.border};
        }

        .trust-grid > div {
          padding: 24px;
          background: #ffffff;
        }

        .trust-grid strong {
          display: block;
          color: ${C.teal};
          font-family: ${C.sans};
          font-size: 20px;
          font-weight: 900;
          letter-spacing: 0;
        }

        .trust-grid span {
          display: block;
          margin-top: 6px;
          color: ${C.muted};
          font-size: 12px;
          font-weight: 700;
        }

        .dialysis-section {
          position: relative;
          padding: 90px 0;
          overflow: hidden;
        }

        .white-section {
          background: #ffffff;
        }

        .light-section {
          background:
            radial-gradient(circle at 12% 8%, rgba(215,181,109,0.12), transparent 28%),
            linear-gradient(135deg, ${C.paper} 0%, ${C.soft} 54%, #ffffff 100%);
        }

        .soft-section {
          background: ${C.soft};
        }

        .teal-section {
          color: #ffffff;
          background: ${C.teal};
          isolation: isolate;
        }

        .section-bg-img,
        .section-bg-img img,
        .teal-overlay {
          position: absolute;
          inset: 0;
        }

        .section-bg-img {
          z-index: 0;
        }

        .section-bg-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          opacity: 0.2;
        }

        .teal-overlay {
          z-index: 1;
          background:
            radial-gradient(circle at 80% 8%, rgba(215,181,109,0.18), transparent 32%),
            linear-gradient(135deg, rgba(13,129,130,0.96), rgba(7,95,99,0.96));
        }

        .teal-section .dialysis-container {
          position: relative;
          z-index: 2;
        }

        .teal-section p,
        .light-para {
          color: rgba(255,255,255,0.92) !important;
        }

        .standards-grid,
        .intro-grid,
        .what-grid,
        .split-grid,
        .need-grid {
          display: grid;
          grid-template-columns: 1fr 0.9fr;
          gap: 44px;
          align-items: center;
        }

        .statement-card {
          margin-top: 28px;
          padding: 20px 22px;
          border-left: 5px solid ${C.gold};
          border-radius: 18px;
          background: ${C.cream};
          color: ${C.text};
          font-size: 17px;
          font-weight: 900;
          line-height: 1.6;
        }

        .image-card,
        .need-image {
          position: relative;
          min-height: 430px;
          border-radius: 34px;
          overflow: hidden;
          border: 1px solid ${C.border};
          background: ${C.teal};
          box-shadow: ${C.shadow};
        }

        .image-card img,
        .need-image img {
          width: 100%;
          height: 100%;
          min-height: 430px;
          object-fit: cover;
          display: block;
        }

        .image-card > div {
          position: absolute;
          left: 22px;
          right: 22px;
          bottom: 22px;
          z-index: 2;
          padding: 22px;
          border-radius: 22px;
          background: rgba(13,129,130,0.88);
          border: 1px solid rgba(255,255,255,0.24);
          color: #ffffff;
          box-shadow: 0 22px 56px rgba(0,0,0,0.18);
          backdrop-filter: blur(18px) saturate(160%);
          -webkit-backdrop-filter: blur(18px) saturate(160%);
        }

        .image-card span {
          display: block;
          margin-bottom: 9px;
          color: rgba(255,255,255,0.78);
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 0.13em;
          text-transform: uppercase;
        }

        .image-card strong {
          display: block;
          color: #ffffff;
          font-family: ${C.serif};
          font-size: 27px;
          font-weight: 400;
          line-height: 1.15;
        }

        .intro-section {
          background:
            repeating-linear-gradient(90deg, rgba(13,129,130,0.045) 0 1px, transparent 1px 44px),
            ${C.soft};
        }

        .quote-card {
          min-height: 340px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 40px;
          border-radius: 32px;
          background: linear-gradient(150deg, ${C.tealDark}, ${C.teal});
          color: #ffffff;
          box-shadow: ${C.shadow};
        }

        .quote-card > span {
          color: ${C.gold};
          font-family: ${C.serif};
          font-size: 88px;
          line-height: 0.6;
        }

        .quote-card h3 {
          margin: 20px 0 0;
          color: #ffffff;
          font-size: clamp(30px, 4vw, 48px);
        }

        .text-card-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 18px;
          margin-top: 24px;
        }

        .text-card-grid p {
          margin: 0;
          padding: 24px;
          border-radius: 22px;
          background: #ffffff;
          border: 1px solid ${C.border};
          box-shadow: 0 18px 48px rgba(2,53,58,0.08);
        }

        .condition-card {
          padding: 34px;
          border-radius: 28px;
          background: rgba(255,255,255,0.14);
          border: 1px solid rgba(255,255,255,0.24);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
        }

        .condition-card h3 {
          margin: 0 0 14px;
          color: #ffffff;
          font-family: ${C.sans};
          font-size: 17px;
          font-weight: 900;
          letter-spacing: 0;
        }

        .condition-card span {
          display: block;
          padding: 14px 0;
          border-top: 1px solid rgba(255,255,255,0.18);
          color: rgba(255,255,255,0.95);
          font-size: 15px;
          font-weight: 800;
        }

        .hemo-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
          margin-top: 38px;
        }

        .hemo-card {
          min-height: 138px;
          padding: 24px;
          border-radius: 24px;
          background: #ffffff;
          border: 1px solid ${C.border};
          box-shadow: 0 18px 48px rgba(2,53,58,0.08);
        }

        .hemo-card span,
        .service-row article > span {
          display: inline-flex;
          width: 42px;
          height: 42px;
          align-items: center;
          justify-content: center;
          margin-bottom: 18px;
          border-radius: 14px;
          background: ${C.teal};
          color: #ffffff;
          font-size: 12px;
          font-weight: 900;
        }

        .hemo-card p {
          margin: 0;
          color: ${C.text};
          font-size: 14px;
          font-weight: 800;
          line-height: 1.55;
        }

        .dialysis-clean-list {
          display: grid;
          gap: 12px;
        }

        .dialysis-clean-list.columns {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .dialysis-clean-list > div {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 15px 16px;
          border-radius: 16px;
          background: #ffffff;
          border: 1px solid ${C.border};
        }

        .dialysis-clean-list.light > div {
          background: rgba(255,255,255,0.15);
          border-color: rgba(255,255,255,0.24);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }

        .dialysis-clean-list > div > span {
          width: 8px;
          height: 8px;
          flex: 0 0 8px;
          margin-top: 8px;
          border-radius: 999px;
          background: ${C.gold};
          box-shadow: 0 0 0 5px rgba(215,181,109,0.16);
        }

        .dialysis-clean-list p {
          margin: 0;
          color: ${C.text};
          font-size: 14px;
          font-weight: 800;
          line-height: 1.5;
        }

        .dialysis-clean-list.light p {
          color: #ffffff !important;
        }

        .service-row {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
        }

        .service-row article {
          padding: 34px;
          border-radius: 28px;
          background: #ffffff;
          border: 1px solid ${C.border};
          box-shadow: 0 18px 48px rgba(2,53,58,0.08);
        }

        .service-row article.teal-card {
          background: ${C.teal};
          color: #ffffff;
        }

        .service-row h3 {
          margin-bottom: 14px;
          color: ${C.teal};
          font-size: 28px;
        }

        .service-row article.teal-card h3,
        .service-row article.teal-card p {
          color: #ffffff;
        }

        .ro-top {
          display: grid;
          grid-template-columns: 1fr 220px;
          gap: 32px;
          align-items: end;
        }

        .ro-badge {
          min-height: 210px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 28px;
          border-radius: 30px;
          background: linear-gradient(150deg, ${C.teal}, ${C.tealDark});
          color: #ffffff;
          text-align: center;
          box-shadow: ${C.shadow};
        }

        .ro-badge strong {
          color: #ffffff;
          font-family: ${C.sans};
          font-size: 58px;
          line-height: 1;
          font-weight: 900;
        }

        .ro-badge span {
          margin-top: 8px;
          color: rgba(255,255,255,0.88);
          font-size: 13px;
          font-weight: 900;
          line-height: 1.4;
        }

        .ro-risk-box {
          margin-top: 36px;
          padding: 34px;
          border-radius: 30px;
          background: ${C.soft};
          border: 1px solid ${C.border};
        }

        .ro-risk-box h3 {
          margin: 0 0 26px;
          color: ${C.text};
          font-size: 28px;
        }

        .ro-feature-grid {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 14px;
          margin-top: 18px;
        }

        .ro-feature-grid article {
          padding: 22px;
          border-radius: 22px;
          background: #ffffff;
          border: 1px solid ${C.border};
          box-shadow: 0 18px 48px rgba(2,53,58,0.06);
        }

        .ro-feature-grid h3 {
          margin-bottom: 12px;
          color: ${C.teal};
          font-size: 24px;
        }

        .ro-feature-grid p {
          margin-bottom: 0;
          font-size: 13px;
          line-height: 1.72;
        }

        .why-list {
          display: grid;
          gap: 16px;
          margin-top: 38px;
        }

        .why-list article {
          display: grid;
          grid-template-columns: 0.34fr 0.66fr;
          gap: 28px;
          align-items: start;
          padding: 28px 30px;
          border-radius: 24px;
          background: #ffffff;
          border: 1px solid ${C.border};
          box-shadow: 0 18px 48px rgba(2,53,58,0.06);
        }

        .why-list article:nth-child(even) {
          background: ${C.soft};
        }

        .why-list h3 {
          margin: 0;
          color: ${C.teal};
          font-size: 28px;
        }

        .why-list p {
          margin: 0;
        }

        .need-image {
          min-height: 540px;
        }

        .need-image img {
          min-height: 540px;
        }

        .note-card {
          margin-top: 20px;
          padding: 18px 20px;
          border-radius: 18px;
          background: ${C.cream};
          border: 1px solid rgba(215,181,109,0.35);
          color: ${C.text};
          font-weight: 800;
        }

        .journey-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 22px;
          margin-top: 42px;
        }

        .journey-grid article {
          min-height: 260px;
          padding: 34px;
          border-radius: 30px;
          background: rgba(255,255,255,0.16);
          border: 1px solid rgba(255,255,255,0.24);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
        }

        .journey-grid span {
          display: inline-flex;
          margin-bottom: 18px;
          padding: 10px 18px;
          border-radius: 999px;
          background: ${C.gold};
          color: #ffffff;
          font-size: 13px;
          font-weight: 900;
        }

        .journey-grid p {
          color: rgba(255,255,255,0.92) !important;
        }

        .mini-quote {
          margin-top: 26px;
          padding: 26px;
          border-radius: 24px;
          background: ${C.teal};
          color: #ffffff;
          font-family: ${C.serif};
          font-size: 30px;
          font-weight: 400;
          line-height: 1.2;
        }

        .pill-list {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 12px;
          margin-top: 36px;
        }

        .pill-list span {
          padding: 13px 18px;
          border-radius: 999px;
          background: #ffffff;
          border: 1px solid ${C.border};
          color: ${C.text};
          font-size: 13px;
          font-weight: 800;
          box-shadow: 0 10px 26px rgba(2,53,58,0.05);
        }

        .urgent-title {
          margin: 0;
          color: #ffffff;
          font-size: clamp(32px, 4vw, 56px);
        }

        .faq-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
          margin-top: 36px;
        }

        .faq-item {
          border: 1px solid ${C.border};
          border-radius: 18px;
          background: #ffffff;
          overflow: hidden;
          box-shadow: 0 10px 24px rgba(2,53,58,0.04);
        }

        .faq-item[open] {
          border-color: ${C.gold};
        }

        .faq-item summary {
          display: flex;
          gap: 14px;
          padding: 18px 20px;
          color: ${C.text};
          cursor: pointer;
          font-size: 15px;
          font-weight: 900;
          line-height: 1.4;
          list-style: none;
        }

        .faq-item summary::-webkit-details-marker {
          display: none;
        }

        .faq-item summary span {
          color: ${C.teal};
          font-size: 12px;
          font-weight: 900;
        }

        .faq-item p {
          margin: 0;
          padding: 0 20px 20px 52px;
        }

        .final-cta {
          position: relative;
          overflow: hidden;
          isolation: isolate;
          padding: 96px 0;
          color: #ffffff;
          background: ${C.teal};
        }

        .final-bg,
        .final-bg img,
        .final-overlay {
          position: absolute;
          inset: 0;
        }

        .final-bg img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          opacity: 0.28;
        }

        .final-overlay {
          z-index: 1;
          background: linear-gradient(90deg, rgba(3,56,61,0.96), rgba(13,129,130,0.86));
        }

        .final-card {
          position: relative;
          z-index: 2;
          max-width: 920px;
          text-align: center;
        }

        .final-card h2 {
          margin-bottom: 20px;
          color: #ffffff;
          font-size: clamp(36px, 5vw, 64px);
        }

        .final-card p {
          max-width: 730px;
          margin-right: auto;
          margin-left: auto;
          color: rgba(255,255,255,0.9);
        }

        .final-quote {
          margin: 28px auto 0;
          max-width: 760px;
          color: #ffffff;
          font-family: ${C.serif};
          font-size: 28px;
          line-height: 1.25;
        }

        .mobile-read-more {
          display: none;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          min-height: 48px;
          margin-top: 14px;
          padding: 0 17px;
          border: 1px solid ${C.border};
          border-radius: 15px;
          background: #ffffff;
          color: ${C.tealDark};
          font-family: ${C.sans};
          font-size: 12px;
          font-weight: 900;
          cursor: pointer;
        }

        .mobile-read-more span {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: ${C.soft};
          color: ${C.teal};
          font-size: 18px;
        }

        .mobile-read-more.light {
          border-color: rgba(255,255,255,0.26);
          background: rgba(255,255,255,0.13);
          color: #ffffff;
        }

        .mobile-read-more.light span {
          background: rgba(255,255,255,0.16);
          color: #ffffff;
        }


        /* DESKTOP TITLE SIZE REFINEMENT */
        @media (min-width: 901px) {
          .dialysis-hero h1 {
            font-size: clamp(44px, 4vw, 58px);
          }

          .dialysis-section-title h2 {
            font-size: clamp(30px, 3vw, 44px);
          }

          .quote-card h3 {
            font-size: clamp(28px, 3vw, 38px);
          }

          .urgent-title {
            font-size: clamp(30px, 3vw, 44px);
          }

          .final-card h2 {
            font-size: clamp(34px, 3.6vw, 50px);
          }

          .compact-highlight-card h3,
          .topic-panel h3,
          .service-row h3,
          .ro-risk-box h3,
          .why-list h3 {
            font-size: 24px;
          }

          .ro-feature-grid h3 {
            font-size: 21px;
          }

          .final-quote {
            font-size: 24px;
          }
        }

        @media (max-width: 1120px) {
          .standards-grid,
          .intro-grid,
          .what-grid,
          .split-grid,
          .need-grid,
          .ro-top {
            grid-template-columns: 1fr;
          }

          .hemo-grid,
          .service-row,
          .ro-feature-grid,
          .faq-grid,
          .journey-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .ro-badge {
            min-height: auto;
          }
        }

        @media (max-width: 900px) {
          .dialysis-container {
            width: min(100% - 32px, 1220px);
          }

          .dialysis-hero {
            min-height: auto;
            padding: 78px 0 62px;
          }

          .dialysis-hero-content {
            width: min(100% - 32px, 760px);
            margin-left: auto;
            margin-right: auto;
          }

          .dialysis-hero-bg img {
            object-position: center;
          }

          .dialysis-section,
          .final-cta {
            padding: 56px 0;
          }

          .trust-grid,
          .text-card-grid,
          .hemo-grid,
          .service-row,
          .ro-feature-grid,
          .faq-grid,
          .journey-grid,
          .dialysis-clean-list.columns {
            grid-template-columns: 1fr;
          }

          .why-list article {
            grid-template-columns: 1fr;
            gap: 12px;
          }
        }

        @media (max-width: 760px) {
          .mobile-read-more {
            display: flex;
          }

          .mobile-collapsible-item {
            display: none;
          }

          .is-expanded > .mobile-collapsible-item {
            display: block;
          }

          .dialysis-clean-list.is-expanded > .mobile-collapsible-item {
            display: flex;
          }

          .compact-mobile-grid > .mobile-collapsible-item > article,
          .compact-mobile-grid > .mobile-collapsible-item > details {
            height: 100%;
          }

          .dialysis-container {
            width: min(100% - 26px, 1220px);
          }

          .dialysis-hero {
            padding: 56px 0 46px;
          }

          .dialysis-hero-content {
            width: min(100% - 26px, 760px);
          }

          .dialysis-hero h1 {
            font-size: 36px;
            line-height: 1.08;
          }

          .dialysis-hero p,
          .dialysis-page p {
            font-size: 14px;
            line-height: 1.72;
          }

          .dialysis-section-title h2,
          .urgent-title {
            font-size: 31px;
          }

          .dialysis-label {
            font-size: 8.8px;
            letter-spacing: 0.1em;
            padding: 8px 12px;
          }

          .image-card,
          .image-card img,
          .need-image,
          .need-image img {
            min-height: 250px;
          }

          .dialysis-section-title {
            max-width: 100%;
          }

          .dialysis-section-title h2 {
            margin-bottom: 12px;
          }

          .hemo-grid,
          .service-row,
          .ro-feature-grid,
          .why-list,
          .faq-grid,
          .journey-grid {
            margin-top: 26px;
            gap: 12px;
          }

          .hemo-card {
            min-height: auto;
            padding: 18px;
          }

          .trust-grid > div {
            padding: 16px;
          }

          .statement-card,
          .note-card,
          .mini-quote {
            margin-top: 16px;
          }

          .quote-card,
          .service-row article,
          .ro-risk-box,
          .journey-grid article {
            padding: 24px;
            border-radius: 22px;
          }

          .dialysis-actions {
            flex-direction: column;
            align-items: stretch;
          }

          .dialysis-btn {
            width: 100%;
          }

          .final-quote {
            font-size: 23px;
          }

          .faq-item p {
            padding-left: 20px;
          }
        }

        @media (max-width: 430px) {
          .dialysis-hero {
            padding: 64px 0 50px;
          }

          .dialysis-hero h1 {
            font-size: 32px;
          }

          .dialysis-section-title h2,
          .urgent-title {
            font-size: 27px;
          }
        }


        /* Compact page navigation */
        .compact-overview {
          background: #ffffff;
        }

        .compact-overview-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 34px;
          align-items: center;
        }

        .compact-highlight-card {
          padding: 30px;
          border-radius: 28px;
          background: linear-gradient(145deg, ${C.tealDark}, ${C.teal});
          color: #ffffff;
          box-shadow: ${C.shadow};
        }

        .compact-highlight-card h3 {
          margin: 0 0 18px;
          color: #ffffff;
          font-size: 30px;
        }

        .compact-highlight-card p { color: rgba(255,255,255,.9); margin: 0; }

        .compact-feature-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 14px;
          margin-top: 32px;
        }

        .compact-feature-grid article {
          padding: 20px;
          border: 1px solid ${C.border};
          border-radius: 20px;
          background: #ffffff;
          box-shadow: 0 14px 34px rgba(2,53,58,.07);
        }

        .compact-feature-grid strong {
          display:block;
          color:${C.teal};
          font-size:15px;
          line-height:1.35;
        }

        .compact-feature-grid span {
          display:block;
          margin-top:7px;
          color:${C.muted};
          font-size:12px;
          line-height:1.5;
        }

        .topic-button-grid {
          display:grid;
          grid-template-columns:repeat(3,minmax(0,1fr));
          gap:14px;
          margin-top:30px;
        }

        .topic-button {
          min-height:72px;
          padding:16px 18px;
          border:1px solid ${C.border};
          border-radius:18px;
          background:#ffffff;
          color:${C.text};
          text-align:left;
          font:800 14px/1.35 ${C.sans};
          cursor:pointer;
          transition:.22s ease;
        }

        .topic-button:hover, .topic-button.active {
          transform:translateY(-2px);
          border-color:${C.teal};
          background:${C.teal};
          color:#ffffff;
          box-shadow:0 16px 34px rgba(13,129,130,.18);
        }

        .topic-panel {
          margin-top:18px;
          padding:26px;
          border-radius:24px;
          background:${C.soft};
          border:1px solid ${C.border};
        }

        .topic-panel h3 { margin:0 0 14px; color:${C.teal}; font-size:28px; }
        .topic-panel p { margin-bottom:0; }
        .topic-panel .dialysis-clean-list { margin-top:18px; }

        .compact-faq-list {
          max-width:920px;
          margin:30px auto 0;
        }

        @media (max-width: 780px) {
          .compact-overview-grid { grid-template-columns:1fr; gap:20px; }
          .compact-feature-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }
          .topic-button-grid { grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; }
          .topic-button { min-height:60px; padding:13px 14px; font-size:12.5px; }
          .topic-panel { padding:20px; }
        }

        @media (max-width: 480px) {
          .compact-feature-grid { grid-template-columns:1fr 1fr; gap:10px; }
          .compact-feature-grid article { padding:15px; }
          .topic-button-grid { grid-template-columns:1fr 1fr; }
          .topic-button { min-height:56px; }
        }

        /* =========================================================
           MOBILE TRUST STRIP — COMPACT TAGS DIRECTLY UNDER HERO
           ========================================================= */
        @media (max-width: 760px) {
          .dialysis-page .dialysis-trust-strip {
            padding: 10px 0 12px !important;
            background: #FFFFFF !important;
            border-bottom: 1px solid rgba(13,129,130,0.12) !important;
          }

          .dialysis-page .trust-grid {
            width: min(100% - 24px, 1220px) !important;
            margin: 0 auto !important;
            display: grid !important;
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            gap: 7px !important;
            background: transparent !important;
          }

          .dialysis-page .trust-grid > div {
            min-width: 0 !important;
            min-height: 48px !important;
            padding: 8px 10px !important;
            display: flex !important;
            flex-direction: column !important;
            align-items: flex-start !important;
            justify-content: center !important;
            border: 1px solid rgba(13,129,130,0.15) !important;
            border-radius: 14px !important;
            background: #F7FBFA !important;
            box-shadow: none !important;
          }

          .dialysis-page .trust-grid strong {
            margin: 0 !important;
            color: #0D8182 !important;
            font-family: "DM Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
            font-size: 12.5px !important;
            font-weight: 900 !important;
            line-height: 1.15 !important;
            letter-spacing: 0 !important;
          }

          .dialysis-page .trust-grid span {
            margin-top: 2px !important;
            color: #4A6B67 !important;
            font-size: 8.8px !important;
            font-weight: 700 !important;
            line-height: 1.2 !important;
            letter-spacing: 0 !important;
          }
        }

        @media (max-width: 390px) {
          .dialysis-page .trust-grid {
            width: min(100% - 20px, 1220px) !important;
            gap: 6px !important;
          }

          .dialysis-page .trust-grid > div {
            min-height: 46px !important;
            padding: 7px 9px !important;
            border-radius: 12px !important;
          }

          .dialysis-page .trust-grid strong {
            font-size: 12px !important;
          }

          .dialysis-page .trust-grid span {
            font-size: 8.2px !important;
          }
        }

      `}</style>

      <ContactFooter />
    </main>
  );
}
