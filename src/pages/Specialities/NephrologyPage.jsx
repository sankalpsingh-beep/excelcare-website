import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import ContactFooter from "../../components/home/ContactFooter";
// ─── LOCAL IMAGE IMPORTS ────────────────────────────────────────────────
// Keep these images inside: src/assets/images/Specialities/Nephrology/
// Rename the imported file names below only if your actual asset names are different.
import overviewImg from "../../assets/images/Specialities/Nephrology/nephrology-overview.jpg";
import consultImg from "../../assets/images/Specialities/Nephrology/nephrology-consult.jpg";
import conditionsImg from "../../assets/images/Specialities/Nephrology/nephrology-conditions.jpg";
import symptomsImg from "../../assets/images/Specialities/Nephrology/nephrology-cta.jpg";
import servicesImg from "../../assets/images/Specialities/Nephrology/nephrology-services.jpg";
import diagnosticsImg from "../../assets/images/Specialities/Nephrology/nephrology-diagnostics.jpg";
import ctaImg from "../../assets/images/Specialities/Nephrology/nephrology-cta.jpg";
import doctorImage from "../../assets/images/Doctors/New folder/Arun Gunavardhanan.jpeg";
// Place a short (10-20s) muted-friendly clip of the department / dialysis unit /
// doctor-patient interaction here. Hero uses video only — no doctor image poster/fallback.
import nephrologyVideo from "../../assets/images/Specialities/Nephrology/hero1.mp4";

const C = {
  teal: "#0D8182",
  tealDark: "#178F90",
  tealDeep: "#0D8182",
  tealBright: "#36A6A7",
  tealSoft: "#E8F5F3",
  tealFaint: "rgba(13,129,130,0.08)",
  paper: "#F7FBFA",
  white: "#FFFFFF",
  amber: "#D7B56D",
  gold: "#D7B56D",
  text: "#03383D",
  muted: "#4A6B67",
  border: "rgba(13,129,130,0.18)",
  borderDark: "rgba(255,255,255,0.24)",
  glass: "rgba(255,255,255,0.18)",
  shadow: "0 28px 86px rgba(13,129,130,0.14)",
  serif: '"DM Serif Display","Playfair Display",Georgia,serif',
  sans: '"DM Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif',
  mono: '"DM Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif',
};

const conditions = [
  { title: "Acute Kidney Injury (AKI)", desc: "Sudden loss of kidney function over hours or days." },
  { title: "Chronic Kidney Disease (CKD)", desc: "Gradual decline in kidney function over time." },
  { title: "Sudden Kidney Failure", desc: "Severe loss of kidney function requiring specialised treatment." },
  { title: "Diabetic Kidney Disease", desc: "Kidney damage caused by diabetes." },
  { title: "Kidney Disease from High Blood Pressure", desc: "Kidney damage resulting from uncontrolled hypertension." },
  { title: "Protein or Blood in the Urine", desc: "Sign of glomerular disease, kidney stones or urinary infection." },
  { title: "Electrolyte Disorders", desc: "Imbalances in sodium, potassium, calcium and phosphorus." },
  { title: "Kidney-Related Swelling", desc: "Fluid retention caused by impaired kidney function." },
];

const symptoms = [
  {
    title: "Swelling of the Feet, Face, or Body",
    desc:
      "Fluid retention can happen when the kidneys are not clearing extra fluid properly. Swelling may be more noticeable around the ankles, legs, face or hands.",
  },
  {
    title: "Reduced or Unusually Frequent Urination",
    desc:
      "A sudden drop in urine output, frequent urination at night, or major changes in urination pattern may need kidney evaluation.",
  },
  {
    title: "Blood or Foam in the Urine",
    desc:
      "Blood-stained urine or persistent foamy urine can be linked to protein leakage, infection, stones or kidney inflammation.",
  },
  {
    title: "Persistent Nausea or Loss of Appetite",
    desc:
      "When kidney function declines, waste buildup in the body may cause nausea, poor appetite or a metallic taste in the mouth.",
  },
  {
    title: "Unexplained Tiredness",
    desc:
      "Ongoing fatigue, weakness or low energy can occur due to kidney-related anemia, toxin buildup or associated health conditions.",
  },
  {
    title: "Breathlessness",
    desc:
      "Difficulty breathing may occur when excess fluid builds up in the body or when kidney disease affects overall heart and lung function.",
  },
  {
    title: "Poorly Controlled Blood Pressure",
    desc:
      "High blood pressure that remains uncontrolled despite medication can both cause and result from kidney problems.",
  },
  {
    title: "Abnormal Kidney Test Results",
    desc:
      "Raised creatinine, abnormal eGFR, protein in urine or electrolyte imbalance should be reviewed by a nephrology specialist.",
  },
];

const services = [
  "Evaluation and management of kidney disease",
  "Management of fluid and electrolyte imbalance",
  "Blood-pressure management",
  "Diabetic kidney-disease care",
  "Auto-immune conditions such as lupus, vasculitis management",
  "Dialysis planning and follow-up",
  "Kidney biopsy",
  "Vascular access for permanent and temporary hemodialysis",
];

const diagnostics = [
  "Kidney-function tests",
  "Electrolyte tests",
  "Kidney biopsy",
  "Ultrasound / CT scan / MRI scan of the kidneys and urinary tract",
  "Blood-pressure monitoring",
];

const faqs = [
  {
    q: "What does a high creatinine level mean?",
    a: "A high creatinine level can point to reduced kidney function. At ExcelCare, our nephrology team investigates the underlying cause and builds a plan around it, since the reasons behind a raised reading vary from person to person.",
    variant: "report",
  },
  {
    q: "Can diabetes and high blood pressure affect the kidneys?",
    a: "Yes. Diabetes and hypertension are leading causes of kidney disease. Medical assessment and early risk management may help manage kidney-related complications; the outcome depends on the individual and is not guaranteed.",
    variant: "pressure",
  },
  {
    q: "What symptoms occur in early kidney disease?",
    a: "Early kidney disease often stays silent. That's why ExcelCare recommends routine blood and urine tests for anyone at higher risk, well before symptoms would otherwise appear.",
    variant: "search",
  },
  {
    q: "Does every patient with kidney disease need dialysis?",
    a: "No. Many conditions respond well to medicines, especially when caught early. ExcelCare only recommends dialysis when it's clinically necessary and the kidney damage can no longer be reversed.",
    variant: "kidney",
  },
  {
    q: "What forms of dialysis are available?",
    a: "There are two main forms — hemodialysis and peritoneal dialysis. The ExcelCare nephrology team helps you weigh both against your lifestyle and medical needs.",
    variant: "dialysis",
  },
  {
    q: "Can dialysis be done at home?",
    a: "Yes, both forms can be adapted for home use, though home hemodialysis carries a higher cost. ExcelCare supports patients through the planning and training needed to dialyse safely at home.",
    variant: "home",
  },
];

/* ---------------------------------------------------------------- */
/* Helpers: SEO, scroll-reveal, 3D tilt, animated counters, FAQ art  */
/* ---------------------------------------------------------------- */

function useNephrologySEO() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = "Nephrology & Kidney Care in Bangalore | ExcelCare Hospital";

    const canonicalUrl = "https://www.excelcare.in/specialities/nephrology";
    const ogImage = "https://www.excelcare.in/assets/nephrology-overview.jpg";
    const description =
      "ExcelCare Hospital's Nephrology Department in Bangalore offers specialist kidney care for CKD, AKI, diabetic kidney disease, hypertension-related kidney problems, dialysis planning, kidney biopsy and long-term kidney-health management.";

    const setMeta = (attr, key, content) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
      return el;
    };

    const metaTags = [
      setMeta("name", "description", description),
      setMeta(
        "name",
        "keywords",
        "nephrology Bangalore, kidney specialist Bangalore, kidney care hospital Bangalore, CKD treatment, dialysis care, kidney biopsy, diabetic kidney disease, ExcelCare Hospital nephrology"
      ),
      setMeta("name", "robots", "index, follow"),
      setMeta("name", "author", "ExcelCare Hospital"),
      setMeta("property", "og:title", "Nephrology & Kidney Care | ExcelCare Hospital"),
      setMeta("property", "og:description", description),
      setMeta("property", "og:type", "website"),
      setMeta("property", "og:url", canonicalUrl),
      setMeta("property", "og:site_name", "ExcelCare Hospital"),
      setMeta("property", "og:image", ogImage),
      setMeta("name", "twitter:card", "summary_large_image"),
      setMeta("name", "twitter:title", "Nephrology & Kidney Care | ExcelCare Hospital"),
      setMeta("name", "twitter:description", description),
      setMeta("name", "twitter:image", ogImage),
    ];

    let canonical = document.querySelector('link[rel="canonical"]');
    let createdCanonical = false;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
      createdCanonical = true;
    }
    canonical.setAttribute("href", canonicalUrl);

    const ldJson = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Hospital",
          "@id": `${canonicalUrl}#hospital`,
          name: "ExcelCare Hospital",
          url: "https://www.excelcare.in/",
          telephone: "+91-80-4905-8888",
          medicalSpecialty: ["Nephrology", "Kidney Care"],
          areaServed: {
            "@type": "City",
            name: "Bangalore"
          }
        },
        {
          "@type": "MedicalWebPage",
          "@id": `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: "Nephrology & Kidney Care in Bangalore | ExcelCare Hospital",
          description,
          about: {
            "@type": "MedicalSpecialty",
            name: "Nephrology"
          },
          isPartOf: {
            "@type": "WebSite",
            name: "ExcelCare Hospital",
            url: "https://www.excelcare.in/"
          }
        },
        {
          "@type": "Physician",
          name: "Dr Arun Gunavardhanan",
          medicalSpecialty: "Nephrology",
          worksFor: {
            "@id": `${canonicalUrl}#hospital`
          }
        },
        {
          "@type": "FAQPage",
          mainEntity: faqs.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://www.excelcare.in/"
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Specialities",
              item: "https://www.excelcare.in/specialities"
            },
            {
              "@type": "ListItem",
              position: 3,
              name: "Nephrology",
              item: canonicalUrl
            }
          ]
        }
      ],
    };

    let ldScript = document.getElementById("nephrology-ld-json");
    let createdScript = false;
    if (!ldScript) {
      ldScript = document.createElement("script");
      ldScript.type = "application/ld+json";
      ldScript.id = "nephrology-ld-json";
      document.head.appendChild(ldScript);
      createdScript = true;
    }
    ldScript.textContent = JSON.stringify(ldJson);

    return () => {
      document.title = prevTitle;
      metaTags.forEach((el) => el && el.parentNode && el.parentNode.removeChild(el));
      if (createdCanonical && canonical.parentNode) canonical.parentNode.removeChild(canonical);
      if (createdScript && ldScript.parentNode) ldScript.parentNode.removeChild(ldScript);
    };
  }, []);
}
function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function Tilt3D({ children, className = "", intensity = 10 }) {
  const ref = useRef(null);
  const [style, setStyle] = useState({});

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setStyle({
      transform: `perspective(1000px) rotateX(${(-y * intensity).toFixed(2)}deg) rotateY(${(x * intensity).toFixed(
        2
      )}deg) translateZ(4px)`,
    });
  };

  const reset = () => setStyle({ transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)" });

  return (
    <div
      ref={ref}
      className={`tilt-3d ${className}`}
      style={style}
      onMouseMove={handleMove}
      onMouseLeave={reset}
    >
      {children}
    </div>
  );
}

function CountUp({ value, duration = 1400 }) {
  const [display, setDisplay] = useState("0");
  const ref = useRef(null);

  useEffect(() => {
    const numeric = parseInt(String(value).replace(/\D/g, ""), 10) || 0;
    const suffix = String(value).replace(/[0-9]/g, "");
    const node = ref.current;
    if (!node) return undefined;

    let frame;
    const animate = (start) => (ts) => {
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * numeric) + suffix);
      if (progress < 1) frame = requestAnimationFrame(animate(start));
    };

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          frame = requestAnimationFrame((ts) => animate(ts)(ts));
          obs.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(node);

    return () => {
      obs.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [value, duration]);

  return (
    <strong ref={ref} aria-label={value}>
      {display}
    </strong>
  );
}

function SectionLabel({ children, light = false }) {
  return (
    <span className={`visible-section-title${light ? " light" : ""}`}>
      {children}
    </span>
  );
}

function HeroVideo() {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(true);
  const [videoError, setVideoError] = useState(false);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v || videoError) return;

    if (playing) {
      v.pause();
      setPlaying(false);
    } else {
      v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  };

  
  return (
    <div className="hero-video-card" aria-label="ExcelCare nephrology department video">
      <div className="hero-video-shell">
        {!videoError ? (
          <video
            ref={videoRef}
            className="hero-video"
            src={nephrologyVideo}
            autoPlay
            loop
            playsInline
            preload="metadata"
            onCanPlay={() => {
              const v = videoRef.current;
              if (v) {
                v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
              }
            }}
            onError={() => setVideoError(true)}
            aria-label="A short walkthrough of ExcelCare's nephrology and dialysis unit"
          />
        ) : (
          <div className="hero-video-fallback" aria-label="Nephrology department video unavailable">
            <span>Nephrology Department Video</span>
          </div>
        )}

        <div className="hero-video-gradient" />

        <div className="hero-video-top-badge">
          Advanced Kidney Care
        </div>

        <div className="hero-video-content">
          <span>Inside ExcelCare Nephrology</span>
          <h3>Diagnosis · Dialysis Care · Long-term Kidney Management</h3>
        </div>

        <div className="video-controls">
          <button type="button" onClick={togglePlay} aria-label={playing ? "Pause video" : "Play video"}>
            {playing ? "Pause" : "Play"}
          </button>

         
         
        </div>
      </div>
    </div>
  );
}


function FaqItem({ item, index, open, onToggle }) {
  return (
    <div className={`faq-item ${open ? "open" : ""}`}>
      <button type="button" onClick={() => onToggle(index)} aria-expanded={open}>
        <span className="faq-index">{String(index + 1).padStart(2, "0")}</span>
        <span className="faq-q">{item.q}</span>
        <span className="faq-toggle" aria-hidden="true">{open ? "−" : "+"}</span>
      </button>
      <div className="faq-answer" style={{ maxHeight: open ? "260px" : "0px" }}>
        <p>{item.a}</p>
      </div>
    </div>
  );
}


function SectionToggle({ id, title, subtitle, open, onToggle, children }) {
  return (
    <section className={`section-toggle-shell ${open ? "open" : ""}`} id={id}>
      <button
        type="button"
        className="section-toggle-button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={`${id}-content`}
      >
        <span>
          <strong>{title}</strong>
          {subtitle ? <small>{subtitle}</small> : null}
        </span>
        <span className="section-toggle-icon" aria-hidden="true">{open ? "−" : "+"}</span>
      </button>

      <div
        id={`${id}-content`}
        className="section-toggle-content"
        style={{ maxHeight: open ? "5000px" : "0px" }}
      >
        <div className="section-toggle-inner">{children}</div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/* Page                                                              */
/* ---------------------------------------------------------------- */

export default function NephrologyPage() {
  useNephrologySEO();

  const [expandedSymptom, setExpandedSymptom] = useState(-1);
  const [openFaq, setOpenFaq] = useState(-1);
  const [showAllConditions, setShowAllConditions] = useState(false);
  const [showAllServices, setShowAllServices] = useState(false);
  const [showAllFaqs, setShowAllFaqs] = useState(false);
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (section) => {
    setOpenSection((current) => (current === section ? null : section));
  };

  return (
    <main className="nephrology-page">
      <section className="neph-hero neph-video-hero" aria-label="ExcelCare Nephrology Department">
        <video
          className="neph-hero-bg-video"
          src={nephrologyVideo}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        />

        <div className="neph-hero-video-overlay" />
        <div className="hero-bg-grid" />

        <div className="neph-container hero-grid">
          <Reveal className="hero-copy">
            <span className="eyebrow">
              Nephrology · ExcelCare Hospital
            </span>

            <h1>
              Advanced Kidney Care
              <em> at ExcelCare.</em>
            </h1>

            <p>
              Specialist kidney care for early diagnosis, dialysis planning,
              treatment and long-term kidney-health management.
            </p>

            <div className="hero-actions">
              <Link to="/book-appointment" className="primary-btn">
                Request an Appointment
              </Link>

              <a href="tel:08049058888" className="ghost-btn">
                Call 080 4905 8888
              </a>
            </div>
          </Reveal>

          <Reveal className="neph-hero-info-card" delay={120}>
            <span>Nephrology</span>

            <strong>
              Complete kidney care from evaluation to dialysis support and
              long-term management.
            </strong>

            <div className="neph-hero-info-list">
              <small>01</small>
              <p>Kidney disease evaluation</p>

              <small>02</small>
              <p>Dialysis planning & follow-up</p>

              <small>03</small>
              <p>Kidney biopsy & diagnostics</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="doctor-section doctor-section-priority">
        <Reveal className="neph-container doctor-grid">
          <Tilt3D className="doctor-image-card" intensity={5}>
            <img src={doctorImage} alt="Dr Arun Gunavardhanan, Consultant Nephrologist at ExcelCare Hospital" />
          </Tilt3D>

          <div className="doctor-content">
            <SectionLabel>Doctor Associated with the Speciality</SectionLabel>
            <h2>Dr Arun Gunavardhanan</h2>
            <h3>Consultant Nephrologist</h3>
            <p>
              MBBS, MD General Medicine, DrNB Nephrology. Available for nephrology consultation,
              kidney disease evaluation, dialysis care and long-term kidney-health management.
            </p>

            <div className="doctor-actions">
              <Link to="/doctors/arun-gunavardhanan" className="primary-btn teal-btn">
                View Doctor Profile
              </Link>
              <Link to="/book-appointment?doctor=Arun%20Gunavardhanan" className="ghost-light-btn">
                Request an Appointment
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="conditions-section image-section compact-primary-section">
        <div className="section-bg-image" style={{ backgroundImage: `url(${conditionsImg})` }} />
        <div className="neph-container">
          <Reveal className="section-heading center light-heading">
            <SectionLabel>Conditions Treated</SectionLabel>
            <h2>Kidney conditions diagnosed and managed</h2>
            <p>Important conditions are shown first. Use Read More to view the complete list.</p>
          </Reveal>

          <div className="conditions-grid">
            {conditions.slice(0, showAllConditions ? conditions.length : 4).map((item, index) => (
              <Reveal key={item.title} delay={index * 55}>
                <Tilt3D className="condition-card premium-hover" intensity={7}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </Tilt3D>
              </Reveal>
            ))}
          </div>

          {conditions.length > 4 && (
            <button
              type="button"
              className="read-more-btn light-read-more"
              onClick={() => setShowAllConditions((value) => !value)}
            >
              {showAllConditions ? "Show Less" : "Read More Conditions"}
            </button>
          )}
        </div>
      </section>

      <section className="services-section image-section image-section-left compact-primary-section">
        <div className="section-bg-image" style={{ backgroundImage: `url(${servicesImg})` }} />
        <div className="neph-container two-col">
          <Reveal className="section-heading light-heading services-heading">
            <SectionLabel>Services & Treatments</SectionLabel>
            <h2>Complete nephrology support at ExcelCare.</h2>
            <p>Key services are visible first. Expand only when you need the full list.</p>
          </Reveal>

          <Reveal delay={120}>
            <div className="service-grid">
              {services.slice(0, showAllServices ? services.length : 4).map((item, index) => (
                <div className="service-card premium-hover" key={item}>
                  <span>{item}</span>
                  <small>{String(index + 1).padStart(2, "0")}</small>
                </div>
              ))}
            </div>

            {services.length > 4 && (
              <button
                type="button"
                className="read-more-btn light-read-more"
                onClick={() => setShowAllServices((value) => !value)}
              >
                {showAllServices ? "Show Less" : "Read More Services"}
              </button>
            )}
          </Reveal>
        </div>
      </section>

      <section className="faq-section compact-primary-section">
        <div className="neph-container faq-grid">
          <Reveal className="faq-intro-card">
            <SectionLabel>Frequently Asked Questions</SectionLabel>
            <h2>Answers to common kidney-care questions.</h2>
            <p>A few common questions are displayed first to keep the page compact.</p>
          </Reveal>

          <Reveal delay={120} className="faq-list-wrap">
            <div className="faq-list">
              {faqs.slice(0, showAllFaqs ? faqs.length : 3).map((item, index) => (
                <FaqItem
                  key={item.q}
                  item={item}
                  index={index}
                  open={openFaq === index}
                  onToggle={(i) => setOpenFaq(openFaq === i ? -1 : i)}
                />
              ))}
            </div>

            {faqs.length > 3 && (
              <button
                type="button"
                className="read-more-btn"
                onClick={() => {
                  setShowAllFaqs((value) => !value);
                  setOpenFaq(-1);
                }}
              >
                {showAllFaqs ? "Show Less FAQs" : "Read More FAQs"}
              </button>
            )}
          </Reveal>
        </div>
      </section>

      <div className="secondary-sections">
        <div className="neph-container secondary-sections-inner">
          <Reveal className="secondary-section-heading">
            <span>Explore Kidney Care</span>
            <h2>More Information</h2>
            <p>
              Learn more about specialist consultation, symptoms to watch and
              the diagnostic support available at ExcelCare.
            </p>
          </Reveal>

          <SectionToggle
            id="speciality-overview"
            title="Speciality Overview"
            subtitle="Early diagnosis and long-term kidney protection"
            open={openSection === "overview"}
            onToggle={() => toggleSection("overview")}
          >
            <section className="premium-intro-section image-section image-section-right">
              <div className="section-bg-image" style={{ backgroundImage: `url(${overviewImg})` }} />
              <div className="premium-intro-grid">
                <Reveal className="premium-copy-panel">
                  <SectionLabel>Speciality Overview</SectionLabel>
                  <h2>Kidney care focused on early diagnosis and long-term protection.</h2>
                  <p>
                    The Nephrology Department provides evaluation and management of kidney-related
                    conditions, electrolyte problems and complications associated with diabetes or
                    high blood pressure. The team supports early diagnosis, kidney protection and
                    long-term care.
                  </p>
                  <div className="premium-points">
                    <span>Early kidney-function assessment</span>
                    <span>Diabetes and hypertension kidney care</span>
                    <span>Dialysis planning and follow-up support</span>
                  </div>
                </Reveal>

                <Reveal className="premium-image-card" delay={120}>
                  <img src={overviewImg} alt="ExcelCare nephrology consultation" />
                  <div className="image-card-caption">
                    <span>ExcelCare Nephrology</span>
                    <strong>Clinical evaluation with a calm, premium hospital experience.</strong>
                  </div>
                </Reveal>
              </div>
            </section>
          </SectionToggle>

          <SectionToggle
            id="when-to-consult"
            title="When to Consult a Specialist"
            subtitle="Creatinine, swelling, urine changes and blood pressure"
            open={openSection === "consult"}
            onToggle={() => toggleSection("consult")}
          >
            <section className="consult-highlight-section">
              <div className="consult-highlight-grid">
                <Reveal className="consult-visual-card">
                  <img src={consultImg} alt="Consult a nephrologist at ExcelCare" />
                  <div className="consult-glass-note">
                    <span>Creatinine · Urine changes · Swelling · Blood pressure</span>
                  </div>
                </Reveal>

                <Reveal className="consult-content-card" delay={120}>
                  <SectionLabel>When to Consult a Specialist</SectionLabel>
                  <h2>Consult a nephrologist before symptoms become complications.</h2>
                  <p>
                    Consult a Nephrologist for abnormal creatinine or kidney-function reports,
                    persistent swelling, urine abnormalities, declining urine output,
                    difficult-to-control blood pressure or kidney-related complications due to
                    high blood pressure, diabetes and auto-immune conditions.
                  </p>
                  <Link to="/book-appointment" className="primary-btn teal-btn">
                    Schedule Evaluation
                  </Link>
                </Reveal>
              </div>
            </section>
          </SectionToggle>

          <SectionToggle
            id="symptoms-to-watch"
            title="Symptoms to Watch"
            subtitle="Open individual symptoms only when needed"
            open={openSection === "symptoms"}
            onToggle={() => toggleSection("symptoms")}
          >
            <section className="symptom-section">
              <div className="symptom-grid">
                <Reveal className="symptom-left">
                  <SectionLabel>Symptoms to Watch</SectionLabel>
                  <h2>Symptoms that may indicate kidney problems.</h2>
                  <p>
                    These signs are shown as simple points with a dropdown description, so patients
                    can scan the symptom first and read details only when needed.
                  </p>
                  <div className="symptom-photo-card">
                    <img src={symptomsImg} alt="Kidney symptom consultation at ExcelCare" />
                    <span>Timely review helps protect long-term kidney health.</span>
                  </div>
                </Reveal>

                <Reveal className="symptom-panel" delay={120}>
                  <div className="symptom-note">
                    <span>Patient Guidance</span>
                    <h3>Do not ignore repeated or worsening symptoms.</h3>
                    <p>
                      Kidney-related symptoms may be subtle in the beginning. If any of these signs are
                      persistent, recurring or linked with diabetes, high blood pressure or abnormal
                      reports, a specialist review is recommended.
                    </p>
                  </div>

                  <ul className="symptom-bullet-list" aria-label="Symptoms that may indicate kidney problems">
                    {symptoms.map((item, index) => {
                      const isOpen = expandedSymptom === index;
                      return (
                        <li className={`symptom-point-item ${isOpen ? "open" : ""}`} key={item.title}>
                          <button
                            type="button"
                            className="symptom-point-button"
                            onClick={() => setExpandedSymptom(isOpen ? -1 : index)}
                            aria-expanded={isOpen}
                          >
                            <span className="symptom-dot" aria-hidden="true" />
                            <span className="symptom-point-title">{item.title}</span>
                            <span className="symptom-chevron" aria-hidden="true">{isOpen ? "−" : "+"}</span>
                          </button>
                          <div className="symptom-dropdown-desc" style={{ maxHeight: isOpen ? "180px" : "0px" }}>
                            <p>{item.desc}</p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </Reveal>
              </div>
            </section>
          </SectionToggle>

          <SectionToggle
            id="diagnostic-facilities"
            title="Diagnostic Facilities"
            subtitle="Tests and imaging support for kidney evaluation"
            open={openSection === "diagnostics"}
            onToggle={() => toggleSection("diagnostics")}
          >
            <section className="diagnostics-section">
              <Reveal className="diagnostic-wrap">
                <div className="diagnostic-copy">
                  <SectionLabel>Diagnostic Facilities</SectionLabel>
                  <h2>Tests and imaging support for kidney evaluation.</h2>
                  <p>Structured diagnostics help the specialist understand kidney function, risks and next steps.</p>
                </div>

                <div className="diagnostic-image">
                  <img src={diagnosticsImg} alt="ExcelCare diagnostic evaluation" />
                </div>

                <div className="diagnostic-grid">
                  {diagnostics.map((item) => (
                    <div className="premium-hover" key={item}>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </Reveal>
            </section>
          </SectionToggle>
        </div>
      </div>

      <section className="final-cta image-section">
        <div className="section-bg-image" style={{ backgroundImage: `url(${ctaImg})` }} />
        <div className="neph-container final-grid">
          <div>
            <span>Nephrology Consultation</span>
            <h2>Book advanced kidney care at ExcelCare.</h2>
            <p>
              Connect with ExcelCare Hospital for nephrology appointment support,
              diagnostic guidance and long-term kidney-care planning.
            </p>
          </div>

          <div>
            <Link to="/book-appointment" className="primary-btn">
              Book Consultation
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&family=DM+Serif+Display:ital@0;1&display=swap');

        .nephrology-page { font-family: ${C.sans}; color: ${C.text}; background: ${C.paper}; overflow: hidden; }
        .nephrology-page * { box-sizing: border-box; }
        .neph-container { width: min(1220px, calc(100% - 40px)); margin: 0 auto; }

        .visible-section-title {
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          width: fit-content !important;
          max-width: 100% !important;
          margin: 0 0 18px 0 !important;
          padding: 10px 16px !important;
          border-radius: 999px !important;
          border: 2px solid #d7b56d !important;
          border-left: 6px solid #d7b56d !important;
          background: #FFF8EE !important;
          color: #03383D !important;
          -webkit-text-fill-color: #03383D !important;
          font-family: "DM Sans", sans-serif !important;
          font-size: 12px !important;
          font-weight: 900 !important;
          letter-spacing: 0.11em !important;
          line-height: 1.35 !important;
          text-transform: uppercase !important;
          opacity: 1 !important;
          visibility: visible !important;
          position: relative !important;
          z-index: 9999 !important;
          mix-blend-mode: normal !important;
          filter: none !important;
          transform: none !important;
          box-shadow: 0 12px 28px rgba(1,50,56,0.16) !important;
        }

        .reveal { opacity: 0; transform: translateY(28px); transition: opacity .7s ease, transform .7s ease; }
        .reveal.in { opacity: 1; transform: none; }
        .tilt-3d { transition: transform .18s ease-out; transform-style: preserve-3d; will-change: transform; }

        .neph-hero { position: relative; min-height: 88svh; display: flex; align-items: center; overflow: hidden; background: radial-gradient(circle at 78% 20%, rgba(255,255,255,.16), transparent 30%), linear-gradient(135deg, #03383d 0%, ${C.teal} 58%, #0a757d 100%); color: #fff; isolation: isolate; }
        .hero-bg-grid { position: absolute; inset: 0; background-image: linear-gradient(rgba(255,255,255,.055) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.055) 1px, transparent 1px); background-size: 46px 46px; mask-image: linear-gradient(90deg, black, transparent 82%); pointer-events: none; }
        .hero-blur { position: absolute; border-radius: 50%; filter: blur(8px); pointer-events: none; }
        .hero-blur-one { width: 420px; height: 420px; right: -150px; top: -130px; background: rgba(255,255,255,.14); }
        .hero-blur-two { width: 360px; height: 360px; left: -120px; bottom: -120px; background: rgba(255,255,255,.08); }
        .hero-grid { position: relative; z-index: 2; display: grid; grid-template-columns: .95fr 1.05fr; gap: 64px; align-items: center; padding: 110px 0 88px; }
        .eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
  color: #ffffff;
  font-family: ${C.sans};
  font-size: 11px;
  font-weight: 900;
  letter-spacing: .12em;
  text-transform: uppercase;
}


        .ec-section-label {
          display: inline-flex !important;
          align-items: center !important;
          width: fit-content !important;
          max-width: 100% !important;
          margin-bottom: 16px !important;
          padding: 8px 14px !important;
          border-radius: 999px !important;
          border-left: 3px solid #d7b56d !important;
          background: rgba(255, 255, 255, 0.96) !important;
          color: #03383D !important;
          -webkit-text-fill-color: #03383D !important;
          font-family: "DM Sans", sans-serif !important;
          font-size: 10px !important;
          font-weight: 900 !important;
          letter-spacing: .12em !important;
          line-height: 1.35 !important;
          text-transform: uppercase !important;
          opacity: 1 !important;
          visibility: visible !important;
          position: relative !important;
          z-index: 50 !important;
          box-shadow: 0 10px 24px rgba(1, 50, 56, 0.12) !important;
        }

.section-label {
  display: inline-flex !important;
  align-items: center !important;
  gap: 8px !important;
  width: fit-content !important;
  max-width: 100% !important;
  margin-bottom: 16px !important;

  color: #03383D !important;
  -webkit-text-fill-color: #03383D !important;

  background: rgba(255, 255, 255, 0.96) !important;
  border-left: 3px solid #d7b56d !important;
  border-radius: 999px !important;
  padding: 8px 14px !important;

  font-family: ${C.sans};
  font-size: 10px !important;
  font-weight: 900 !important;
  letter-spacing: .12em !important;
  line-height: 1.35 !important;
  text-transform: uppercase !important;

  opacity: 1 !important;
  visibility: visible !important;
  position: relative !important;
  z-index: 20 !important;
  box-shadow: 0 10px 24px rgba(1, 50, 56, 0.12) !important;
}
  .hero-copy h1 { margin: 0; max-width: 720px; font-family: ${C.serif}; font-size: clamp(42px, 6vw, 78px); line-height: .98; font-weight: 400; letter-spacing: -.03em; color: #fff; }
        .hero-copy h1 em { display: block; color: #fff; font-style: italic; }
        .hero-copy p { max-width: 650px; margin: 24px 0 0; color: rgba(255,255,255,.9); font-size: 17px; line-height: 1.85; font-weight: 500; }
        .hero-actions, .doctor-actions { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 32px; }
        .primary-btn, .ghost-btn, .ghost-light-btn { min-height: 54px; padding: 0 26px; border-radius: 999px; display: inline-flex; align-items: center; justify-content: center; gap: 9px; text-decoration: none; font-size: 13px; font-weight: 900; transition: transform .25s ease, box-shadow .25s ease, background .25s ease; }
        .primary-btn:hover, .ghost-btn:hover, .ghost-light-btn:hover { transform: translateY(-3px); box-shadow: 0 22px 46px rgba(1,50,56,.18); }
        .primary-btn { background: #fff; color: ${C.teal}; box-shadow: 0 18px 44px rgba(0,0,0,.18); border: none; cursor: pointer; }
        .teal-btn { background: ${C.teal}; color: #fff; }
        .ghost-btn { background: rgba(255,255,255,.12); color: #fff; border: 1px solid rgba(255,255,255,.24); backdrop-filter: blur(12px); }
        .ghost-light-btn { background: ${C.tealFaint}; color: ${C.teal}; border: 1px solid ${C.border}; }
        .hero-stats { margin-top: 44px; display: grid; grid-template-columns: repeat(4,1fr); gap: 12px; }
        .hero-stats div { padding: 18px 14px; border-radius: 20px; background: rgba(255,255,255,.94); text-align: center; box-shadow: 0 20px 48px rgba(0,0,0,.16); }
        .hero-stats strong { display: block; color: ${C.teal}; font-family: ${C.serif}; font-size: 30px; font-weight: 400; line-height: 1; }
        .hero-stats span { display: block; margin-top: 6px; color: ${C.teal}; font-size: 9px; font-weight: 900; letter-spacing: .1em; text-transform: uppercase; }
        .hero-visual { position: relative; min-height: 560px; display: grid; place-items: center; }
        .hero-video-card { position: relative; width: min(100%, 640px); border-radius: 34px; padding: 14px; background: linear-gradient(135deg, rgba(255,255,255,.26), rgba(255,255,255,.08)); border: 1px solid rgba(255,255,255,.26); box-shadow: 0 42px 120px rgba(0,0,0,.32); backdrop-filter: blur(18px); }
        .hero-video-shell { position: relative; width: 100%; aspect-ratio: 16 / 10; min-height: 390px; border-radius: 26px; overflow: hidden; background: #062B2A; border: 1px solid rgba(255,255,255,.18); }
        .hero-video { width: 100%; height: 100%; object-fit: cover; object-position: center; display: block; filter: saturate(1.05) contrast(1.04); }
        .hero-video-fallback { width: 100%; height: 100%; min-height: 390px; display: grid; place-items: center; align-content: center; gap: 12px; color: #fff; background: radial-gradient(circle at 30% 20%, rgba(255,255,255,.16), transparent 28%), linear-gradient(135deg, #03383d, #0D8182); font-weight: 900; letter-spacing: .08em; text-transform: uppercase; }
        .hero-video-gradient { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(6,43,42,.08) 0%, rgba(6,43,42,.18) 45%, rgba(6,43,42,.84) 100%); pointer-events: none; }
        .hero-video-top-badge { position: absolute; top: 18px; left: 18px; z-index: 3; display: inline-flex; align-items: center; gap: 8px; padding: 10px 14px; border-radius: 999px; background: rgba(255,255,255,.92); color: ${C.teal}; font-size: 10px; font-weight: 900; letter-spacing: .08em; text-transform: uppercase; box-shadow: 0 16px 34px rgba(0,0,0,.18); }
        .hero-video-content { position: absolute; left: 24px; right: 24px; bottom: 78px; z-index: 3; color: #fff; }
        .hero-video-content span { display: inline-block; margin-bottom: 9px; color: #fff; font-size: 10px; font-weight: 900; letter-spacing: .12em; text-transform: uppercase; }
        .hero-video-content h3 { max-width: 520px; margin: 0; color: #fff; font-family: ${C.serif}; font-size: clamp(25px, 2.7vw, 38px); line-height: 1.08; font-weight: 400; letter-spacing: -.02em; text-shadow: 0 14px 35px rgba(0,0,0,.36); }
        .video-controls { position: absolute; left: 18px; right: 18px; bottom: 18px; z-index: 4; display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: 999px; background: rgba(6,43,42,.62); backdrop-filter: blur(14px); border: 1px solid rgba(255,255,255,.18); }
        .video-controls button { min-width: 64px; height: 32px; padding: 0 12px; border-radius: 999px; border: 0; background: rgba(255,255,255,.16); color: #fff; display: grid; place-items: center; cursor: pointer; font-size: 10px; font-weight: 900; letter-spacing: .06em; text-transform: uppercase; transition: background .2s ease, transform .2s ease; }
        .video-controls button:hover { background: rgba(255,255,255,.32); transform: translateY(-1px); }
        .report-text-mark { width: 44px; height: 44px; border-radius: 14px; display: grid; place-items: center; background: ${C.teal}; color: #fff; font-size: 10px; font-weight: 900; letter-spacing: .08em; }
        .floating-report { position: absolute; right: -6px; bottom: 28px; display: flex; align-items: center; gap: 12px; padding: 16px 18px; border-radius: 18px; background: rgba(255,255,255,.96); color: ${C.teal}; box-shadow: ${C.shadow}; z-index: 4; }
        .floating-report span { display: block; font-size: 9px; font-weight: 900; letter-spacing: .1em; text-transform: uppercase; color: ${C.teal}; }
        .floating-report strong { display: block; font-size: 12px; }

        .premium-intro-section, .consult-highlight-section, .conditions-section, .symptom-section, .services-section, .diagnostics-section, .doctor-section, .faq-section { padding: 90px 0; position: relative; }
        .image-section { position: relative; isolation: isolate; overflow: hidden; }
        .section-bg-image { position: absolute; inset: 0; background-size: cover; background-position: center; opacity: .13; filter: saturate(.9); z-index: -2; }
        .image-section::before { content: ""; position: absolute; inset: 0; background: linear-gradient(135deg, rgba(3,56,61,.96), rgba(13,129,130,.88)); z-index: -1; }
        .premium-intro-section::before, .diagnostics-section::before, .faq-section::before { background: linear-gradient(135deg, rgba(247,251,251,.96), rgba(238,248,248,.88)); }
        .premium-intro-grid, .consult-highlight-grid, .symptom-grid, .two-col, .doctor-grid, .faq-grid { display: grid; grid-template-columns: .95fr 1.05fr; gap: 34px; align-items: center; }
        .premium-copy-panel, .consult-content-card, .symptom-left, .symptom-panel, .diagnostic-wrap, .doctor-grid, .faq-item { background: rgba(255,255,255,.96); border: 1px solid ${C.border}; box-shadow: ${C.shadow}; }
        .premium-copy-panel, .consult-content-card, .symptom-left, .symptom-panel { border-radius: 34px; padding: 38px; }
        .premium-copy-panel h2, .consult-content-card h2, .section-heading h2, .symptom-left h2, .diagnostic-wrap h2, .doctor-content h2, .faq-grid h2, .final-cta h2 { margin: 0; color: ${C.teal}; font-family: ${C.serif}; font-weight: 400; letter-spacing: -.03em; line-height: 1.08; }
        .premium-copy-panel h2, .consult-content-card h2, .section-heading h2, .symptom-left h2, .diagnostic-wrap h2, .faq-grid h2 { font-size: clamp(30px, 3.7vw, 52px); }
        .premium-copy-panel p, .consult-content-card p, .section-heading p, .symptom-left p, .diagnostic-wrap p, .doctor-content p, .faq-grid p { color: ${C.muted}; font-size: 15px; line-height: 1.85; font-weight: 500; }
        .premium-points { display: grid; gap: 12px; margin-top: 24px; }
        .premium-points span { display: flex; align-items: center; gap: 10px; padding: 13px 15px; border-radius: 16px; background: ${C.tealFaint}; color: ${C.teal}; font-weight: 900; }
        .premium-image-card {
  position: relative;
  width: min(100%, 520px);
  min-height: 600px;
  justify-self: center;
  border-radius: 32px;
  overflow: hidden;
  box-shadow: ${C.shadow};
  border: 1px solid rgba(255,255,255,.36);
}

.premium-image-card img {
  width: 100%;
  height: 600px;
  object-fit: cover;
  object-position: center top;
  display: block;
  transition: transform .7s ease;
}
        .consult-visual-card {
          position: relative;
          min-height: 470px;
          border-radius: 34px;
          overflow: hidden;
          box-shadow: ${C.shadow};
          border: 1px solid rgba(255,255,255,.36);
        }
        .consult-visual-card img {
          width: 100%;
          height: 100%;
          min-height: 470px;
          object-fit: cover;
          object-position: center top;
          display: block;
          transition: transform .7s ease;
        }
        .premium-image-card:hover img, .consult-visual-card:hover img, .diagnostic-image:hover img { transform: scale(1.05); }
        .image-card-caption, .consult-glass-note { position: absolute; left: 22px; right: 22px; bottom: 22px; border-radius: 22px; padding: 18px; background: rgba(13,129,130,.82); color: #fff; backdrop-filter: blur(16px); border: 1px solid rgba(255,255,255,.24); }
        .image-card-caption span { display: block; font-size: 10px; font-weight: 900; letter-spacing: .12em; text-transform: uppercase; margin-bottom: 8px; }
        .image-card-caption strong { display: block; font-family: ${C.serif}; font-size: 24px; line-height: 1.1; font-weight: 400; }
        .consult-highlight-section { background: ${C.paper}; }
        .consult-glass-note { display: flex; gap: 10px; align-items: center; font-weight: 900; }
        .center { text-align: center; margin-bottom: 44px; }
        .light-heading h2, .light-heading p { color: #fff; }
.light-heading .section-label {
  color: #03383D !important;
  -webkit-text-fill-color: #03383D !important;
}        .conditions-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
        .condition-card { height: 100%; min-height: 170px; border-radius: 22px; padding: 20px; background: rgba(255,255,255,.96); border: 1px solid rgba(255,255,255,.32); box-shadow: 0 18px 46px rgba(1,50,56,.14); color: ${C.teal}; position: relative; overflow: hidden; }
        .condition-card::before, .service-card::before, .diagnostic-grid div::before { content: ""; position: absolute; inset: 0; background: linear-gradient(120deg, transparent, rgba(255,255,255,.65), transparent); transform: translateX(-120%); transition: transform .7s ease; }
        .condition-card:hover::before, .service-card:hover::before, .diagnostic-grid div:hover::before { transform: translateX(120%); }
        .condition-card span { display: inline-flex; width: 36px; height: 36px; border-radius: 12px; align-items: center; justify-content: center; background: ${C.teal}; color: #fff; font-weight: 900; font-size: 11px; margin-bottom: 16px; }
        .condition-card h3 { margin: 0 0 7px; color: ${C.teal}; font-size: 16px; line-height: 1.25; }
        .condition-card p { margin: 0; color: ${C.muted}; font-size: 13px; line-height: 1.5; }
        .premium-hover { transition: transform .28s ease, box-shadow .28s ease, border-color .28s ease; }
        .premium-hover:hover { transform: translateY(-6px); box-shadow: 0 28px 70px rgba(1,50,56,.18); border-color: rgba(13,129,130,.34); }
        .symptom-section { background: linear-gradient(180deg, ${C.paper}, #fff); }
        .symptom-left { align-self: stretch; }
        .symptom-photo-card { position: relative; overflow: hidden; border-radius: 24px; margin-top: 24px; min-height: 220px; }
        .symptom-photo-card img { width: 100%; height: 240px; object-fit: cover; object-position: center top; display: block; }
        .symptom-photo-card span { position: absolute; left: 16px; right: 16px; bottom: 16px; padding: 14px 16px; border-radius: 16px; background: rgba(13,129,130,.86); color: #fff; font-weight: 900; backdrop-filter: blur(12px); }
        .symptom-panel { align-self: stretch; }
        .symptom-note { padding: 28px; border-radius: 26px; background: linear-gradient(135deg, #044d54, ${C.teal}); color: #fff; margin-bottom: 18px; }
        .symptom-note span { font-size: 10px; font-weight: 900; letter-spacing: .13em; text-transform: uppercase; color: #fff; }
        .symptom-note h3 { margin: 12px 0 0; font-family: ${C.serif}; font-size: clamp(22px, 2.6vw, 34px); font-weight: 400; line-height: 1.2; color: #fff; }
        .symptom-note p { margin: 12px 0 0; color: rgba(255,255,255,.86); font-size: 14px; line-height: 1.75; font-weight: 500; }
        .symptom-bullet-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 11px; }
        .symptom-point-item { overflow: hidden; border-radius: 18px; background: #fff; border: 1px solid ${C.border}; box-shadow: 0 14px 34px rgba(1,50,56,.08); transition: box-shadow .24s ease, border-color .24s ease, transform .24s ease; }
        .symptom-point-item:hover { transform: translateY(-2px); box-shadow: 0 20px 44px rgba(1,50,56,.12); border-color: rgba(13,129,130,.34); }
        .symptom-point-item.open { border-color: rgba(13,129,130,.36); box-shadow: 0 20px 48px rgba(1,50,56,.13); }
        .symptom-point-button { width: 100%; min-height: 62px; border: 0; background: #fff; color: ${C.teal}; display: grid; grid-template-columns: auto 1fr auto; gap: 13px; align-items: center; padding: 15px 17px; text-align: left; cursor: pointer; font-family: ${C.sans}; }
        .symptom-point-item.open .symptom-point-button { background: linear-gradient(135deg, rgba(13,129,130,.08), rgba(13,129,130,.03)); }
        .symptom-dot { width: 9px; height: 9px; border-radius: 999px; background: ${C.teal}; box-shadow: 0 0 0 6px ${C.tealFaint}; }
        .symptom-point-title { color: ${C.text}; font-size: 15px; line-height: 1.35; font-weight: 900; }
        .symptom-chevron { width: 30px; height: 30px; border-radius: 999px; display: grid; place-items: center; background: ${C.tealFaint}; color: ${C.teal}; font-size: 22px; line-height: 1; font-weight: 900; }
        .symptom-dropdown-desc { overflow: hidden; transition: max-height .34s ease; background: #fff; }
        .symptom-dropdown-desc p { margin: 0; padding: 0 18px 17px 39px; color: ${C.muted}; font-size: 13.8px; line-height: 1.7; font-weight: 500; }
        .services-section { background: linear-gradient(135deg, #03383d, ${C.teal}); }
        .service-grid, .diagnostic-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; }
        .service-card { min-height: 96px; border-radius: 22px; padding: 20px; display: flex; align-items: center; gap: 14px; background: rgba(255,255,255,.96); border: 1px solid rgba(255,255,255,.3); color: ${C.teal}; font-weight: 900; position: relative; overflow: hidden; box-shadow: 0 16px 42px rgba(1,50,56,.12); }
                .service-card small { margin-left: auto; font-family: ${C.serif}; font-size: 24px; color: rgba(13,129,130,.16); }
        .diagnostics-section { background: ${C.paper}; }
        .diagnostic-wrap { padding: 34px; border-radius: 40px; display: grid; grid-template-columns: .85fr .65fr 1fr; gap: 24px; align-items: center; }
        .diagnostic-image { border-radius: 28px; overflow: hidden; min-height: 300px; box-shadow: 0 20px 50px rgba(1,50,56,.12); }
        .diagnostic-image img { width: 100%; height: 300px; object-fit: cover; object-position: center top; display: block; transition: transform .7s ease; }
        .diagnostic-grid div { min-height: 78px; border-radius: 18px; padding: 18px; display: flex; align-items: center; gap: 12px; font-weight: 900; background: #fff; border: 1px solid ${C.border}; color: ${C.teal}; position: relative; overflow: hidden; }
                .doctor-section { background: linear-gradient(135deg, #03383d, ${C.teal}); }
        .doctor-grid { border-radius: 40px; padding: 28px; background: rgba(255,255,255,.96); align-items: center; }
        .doctor-image-card { border-radius: 32px; overflow: hidden; min-height: 420px; background: ${C.tealSoft}; }
        .doctor-image-card img { width: 100%; height: 100%; min-height: 420px; object-fit: cover; object-position: center top; display: block; }
        .doctor-content { padding: 28px; }
        .doctor-content h2 { font-size: clamp(34px, 4vw, 58px); }
        .doctor-content h3 { margin: 12px 0 14px; color: ${C.teal}; font-size: 17px; font-weight: 900; }
        .faq-section { background: ${C.paper}; }
        .faq-list { display: grid; gap: 12px; }
        .faq-item { border-radius: 20px; overflow: hidden; }
        .faq-item button { width: 100%; min-height: 74px; padding: 16px 20px; border: 0; background: #fff; color: ${C.teal}; display: grid; grid-template-columns: auto 1fr auto; gap: 14px; align-items: center; text-align: left; font-weight: 900; cursor: pointer; font-family: ${C.sans}; transition: background .22s ease, color .22s ease; }
        .faq-index { width: 44px; height: 44px; border-radius: 12px; display: grid; place-items: center; background: ${C.tealSoft}; color: ${C.teal}; font-size: 12px; font-weight: 900; flex-shrink: 0; }
        .faq-toggle { width: 34px; height: 34px; border-radius: 999px; display: grid; place-items: center; background: ${C.tealSoft}; color: ${C.teal}; font-size: 22px; line-height: 1; font-weight: 900; }
        .faq-item.open button { background: ${C.teal}; color: #fff; }
        .faq-item.open .faq-index, .faq-item.open .faq-toggle { background: rgba(255,255,255,.2); color: #fff; }
        .faq-answer { overflow: hidden; transition: max-height .4s ease; background: #fff; }
        .faq-answer p { margin: 0; padding: 0 20px 22px 78px; color: ${C.muted}; line-height: 1.75; font-size: 14px; }
        .final-cta { padding: 82px 0; color: #fff; }
        .final-grid { position: relative; z-index: 2; display: grid; grid-template-columns: 1fr auto; gap: 34px; align-items: center; }
        .final-cta span { color: #fff; font-size: 10px; font-weight: 900; letter-spacing: .14em; text-transform: uppercase; }
        .final-cta h2 { color: #fff; font-size: clamp(36px, 4vw, 58px); margin-top: 10px; }
        .final-cta p { max-width: 680px; color: rgba(255,255,255,.86); line-height: 1.75; font-weight: 500; }

        
        /* =========================================================
           RESPONSIVE + DEVICE SAFETY PATCH
           iOS Safari / Mac / Windows / tablet / mobile
        ========================================================= */

        @media (prefers-reduced-motion: reduce) {
          .reveal {
            opacity: 1 !important;
            transform: none !important;
            transition: none !important;
          }

          .tilt-3d,
          .premium-hover,
          .premium-hover:hover,
          img,
          .hero-video-card,
          .hero-video-shell {
            transform: none !important;
            transition: none !important;
            animation: none !important;
          }
        }

        @supports (-webkit-touch-callout: none) {
          .hero-video-card,
          .hero-video-shell,
          .premium-copy-panel,
          .consult-content-card,
          .symptom-left,
          .symptom-panel,
          .diagnostic-wrap,
          .doctor-grid,
          .faq-item,
          .image-card-caption,
          .consult-glass-note,
          .video-controls {
            -webkit-backdrop-filter: blur(14px);
          }

          .neph-hero {
            min-height: 88vh;
          }
        }

        @media (max-width: 1200px) {
          .neph-container {
            width: min(1120px, calc(100% - 36px));
          }

          .hero-grid {
            gap: 44px;
          }

          .hero-video-card {
            width: min(100%, 590px);
          }

          .premium-image-card {
            width: min(100%, 500px);
            min-height: 520px;
          }

          .premium-image-card img {
            height: 520px;
          }

          .conditions-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (max-width: 1100px) {
          .hero-grid,
          .premium-intro-grid,
          .consult-highlight-grid,
          .symptom-grid,
          .two-col,
          .doctor-grid,
          .faq-grid {
            grid-template-columns: 1fr !important;
          }

          .diagnostic-wrap {
            grid-template-columns: 1fr !important;
          }

          .hero-grid {
            padding: 96px 0 76px;
          }

          .hero-visual {
            min-height: auto;
            padding-top: 10px;
          }

          .hero-video-card {
            width: min(100%, 720px);
            justify-self: center;
          }

          .hero-video-shell {
            min-height: 360px;
          }

          .floating-report {
            right: 20px;
            bottom: 20px;
          }

          .conditions-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .service-grid,
          .diagnostic-grid,
          .symptom-bullet-list {
            grid-template-columns: repeat(2, 1fr);
          }

          .premium-image-card,
          .consult-visual-card {
            width: min(100%, 620px);
            justify-self: center;
          }

          .premium-image-card {
            min-height: 420px;
          }

          .premium-image-card img {
            height: 420px;
          }

          .consult-visual-card,
          .consult-visual-card img {
            min-height: 420px;
          }

          .diagnostic-image,
          .diagnostic-image img {
            min-height: 300px;
            height: 300px;
          }
        }

        @media (max-width: 900px) {
          .nephrology-page {
            overflow-x: hidden;
          }

          .neph-container {
            width: min(100% - 32px, 1220px);
          }

          .premium-intro-section,
          .consult-highlight-section,
          .conditions-section,
          .symptom-section,
          .services-section,
          .diagnostics-section,
          .doctor-section,
          .faq-section {
            padding: 72px 0;
          }

          .hero-copy h1,
          .premium-copy-panel h2,
          .consult-content-card h2,
          .section-heading h2,
          .symptom-left h2,
          .diagnostic-wrap h2,
          .doctor-content h2,
          .faq-grid h2,
          .final-cta h2 {
            text-wrap: balance;
          }

          .primary-btn,
          .ghost-btn,
          .ghost-light-btn {
            min-height: 52px;
          }
        }

        @media (max-width: 760px) {
          .neph-container {
            width: min(100% - 28px, 1220px);
          }

          .neph-hero {
            min-height: auto;
            align-items: flex-start;
          }

          .hero-bg-grid {
            background-size: 34px 34px;
            mask-image: none;
            opacity: 0.72;
          }

          .hero-grid {
            padding: 78px 0 58px;
            gap: 34px;
          }

          .eyebrow,
          .section-label,
          .ec-section-label {
            font-size: 9.5px;
            letter-spacing: 0.1em;
            margin-bottom: 12px;
          }

          .hero-copy h1 {
            font-size: clamp(38px, 12vw, 48px);
            line-height: 1.02;
            letter-spacing: -0.025em;
          }

          .hero-copy p {
            font-size: 14.5px;
            line-height: 1.72;
            margin-top: 18px;
            max-width: 100%;
          }

          .hero-actions,
          .doctor-actions {
            flex-direction: column;
            gap: 10px;
            margin-top: 24px;
          }

          .primary-btn,
          .ghost-btn,
          .ghost-light-btn {
            width: 100%;
            min-height: 50px;
            padding: 0 18px;
            font-size: 12.5px;
          }

          .hero-video-card {
            width: 100%;
            border-radius: 26px;
            padding: 9px;
          }

          .hero-video-shell {
            aspect-ratio: 4 / 5;
            min-height: 360px;
            border-radius: 20px;
          }

          .hero-video-top-badge {
            top: 12px;
            left: 12px;
            padding: 8px 11px;
            font-size: 8.5px;
            max-width: calc(100% - 24px);
          }

          .hero-video-content {
            left: 16px;
            right: 16px;
            bottom: 68px;
          }

          .hero-video-content h3 {
            font-size: 25px;
            line-height: 1.12;
          }

          .video-controls {
            left: 12px;
            right: 12px;
            bottom: 12px;
          }

          .floating-report {
            position: relative;
            right: auto;
            bottom: auto;
            width: 100%;
            margin-top: 14px;
            padding: 14px 15px;
            border-radius: 16px;
          }

          .premium-intro-section,
          .consult-highlight-section,
          .conditions-section,
          .symptom-section,
          .services-section,
          .diagnostics-section,
          .doctor-section,
          .faq-section {
            padding: 58px 0;
          }

          .premium-copy-panel,
          .consult-content-card,
          .symptom-left,
          .symptom-panel,
          .diagnostic-wrap,
          .doctor-grid {
            padding: 22px;
            border-radius: 26px;
          }

          .premium-copy-panel h2,
          .consult-content-card h2,
          .section-heading h2,
          .symptom-left h2,
          .diagnostic-wrap h2,
          .faq-grid h2 {
            font-size: 32px;
            line-height: 1.12;
            letter-spacing: -0.02em;
          }

          .premium-copy-panel p,
          .consult-content-card p,
          .section-heading p,
          .symptom-left p,
          .diagnostic-wrap p,
          .doctor-content p,
          .faq-grid p {
            font-size: 14px;
            line-height: 1.72;
          }

          .premium-points {
            gap: 9px;
            margin-top: 18px;
          }

          .premium-points span {
            align-items: flex-start;
            padding: 12px 13px;
            font-size: 12.5px;
            line-height: 1.45;
          }

          .premium-image-card,
          .consult-visual-card {
            width: 100%;
            border-radius: 24px;
          }

          .premium-image-card {
            min-height: 360px;
          }

          .premium-image-card img {
            height: 360px;
            min-height: 360px;
          }

          .consult-visual-card,
          .consult-visual-card img {
            min-height: 360px;
          }

          .image-card-caption,
          .consult-glass-note {
            left: 14px;
            right: 14px;
            bottom: 14px;
            border-radius: 18px;
            padding: 14px;
          }

          .image-card-caption strong {
            font-size: 20px;
          }

          .conditions-grid,
          .service-grid,
          .diagnostic-grid,
          .symptom-bullet-list {
            grid-template-columns: 1fr !important;
          }

          .center {
            margin-bottom: 28px;
          }

          .condition-card {
            min-height: auto;
            padding: 20px;
            border-radius: 20px;
          }

          .condition-card span {
            width: 36px;
            height: 36px;
            border-radius: 12px;
            margin-bottom: 16px;
            font-size: 11px;
          }

          .condition-card h3 {
            font-size: 16px;
          }

          .condition-card p {
            font-size: 13.5px;
            line-height: 1.62;
          }

          .symptom-photo-card {
            min-height: 190px;
            border-radius: 20px;
          }

          .symptom-photo-card img {
            height: 210px;
          }

          .symptom-photo-card span {
            left: 12px;
            right: 12px;
            bottom: 12px;
            padding: 12px;
            font-size: 12px;
            line-height: 1.45;
          }

          .symptom-note {
            padding: 20px;
            border-radius: 22px;
          }

          .symptom-note h3 {
            font-size: 24px;
            line-height: 1.2;
          }

          .symptom-note p {
            font-size: 13.4px;
            line-height: 1.65;
          }

          .symptom-point-item {
            border-radius: 16px;
          }

          .symptom-point-button {
            min-height: 56px;
            padding: 13px 14px;
            gap: 11px;
          }

          .symptom-point-title {
            font-size: 13.6px;
            line-height: 1.38;
          }

          .symptom-chevron {
            width: 28px;
            height: 28px;
            font-size: 20px;
          }

          .symptom-dropdown-desc p {
            padding: 0 14px 15px 34px;
            font-size: 13px;
            line-height: 1.65;
          }

          .service-card {
            min-height: 76px;
            padding: 16px;
            border-radius: 18px;
            align-items: flex-start;
          }

          .service-card small {
            font-size: 18px;
          }

          .diagnostic-wrap {
            gap: 18px;
          }

          .diagnostic-image {
            min-height: 240px;
            border-radius: 22px;
          }

          .diagnostic-image img {
            height: 240px;
            min-height: 240px;
          }

          .diagnostic-grid div {
            min-height: 66px;
            padding: 15px;
            border-radius: 16px;
            font-size: 13.5px;
            line-height: 1.45;
          }

          .doctor-grid {
            padding: 20px;
          }

          .doctor-image-card {
            min-height: 340px;
            border-radius: 24px;
          }

          .doctor-image-card img {
            min-height: 340px;
            height: 340px;
            object-fit: cover;
            object-position: center top;
          }

          .doctor-content {
            padding: 6px 2px 4px;
          }

          .doctor-content h2 {
            font-size: 34px;
            line-height: 1.05;
          }

          .doctor-content h3 {
            font-size: 15px;
          }

          .faq-grid {
            gap: 22px;
          }

          .faq-item {
            border-radius: 17px;
          }

          .faq-item button {
            min-height: auto;
            padding: 14px;
            grid-template-columns: 38px 1fr auto;
            gap: 11px;
            align-items: start;
          }

          .faq-q {
            font-size: 13.5px;
            line-height: 1.45;
            padding-top: 2px;
          }

          .faq-answer {
            transition: max-height .35s ease;
          }

          .faq-answer p {
            padding: 0 14px 18px 63px;
            font-size: 13.2px;
            line-height: 1.68;
          }

          .final-cta {
            padding: 62px 0;
          }

          .final-grid {
            grid-template-columns: 1fr;
            gap: 22px;
            text-align: left;
          }

          .final-cta h2 {
            font-size: 34px;
            line-height: 1.1;
          }

          .final-cta p {
            font-size: 14px;
            line-height: 1.7;
          }

          .tilt-3d {
            transform: none !important;
          }
        }

        @media (max-width: 520px) {
          .neph-container {
            width: min(100% - 24px, 1220px);
          }

          .hero-grid {
            padding-top: 66px;
          }

          .hero-copy h1 {
            font-size: 36px;
          }

          .hero-video-shell {
            min-height: 320px;
          }

          .hero-video-content h3 {
            font-size: 22px;
          }

          .premium-copy-panel,
          .consult-content-card,
          .symptom-left,
          .symptom-panel,
          .diagnostic-wrap,
          .doctor-grid {
            padding: 18px;
            border-radius: 22px;
          }

          .premium-copy-panel h2,
          .consult-content-card h2,
          .section-heading h2,
          .symptom-left h2,
          .diagnostic-wrap h2,
          .faq-grid h2,
          .final-cta h2 {
            font-size: 29px;
          }

          .premium-image-card {
            min-height: 320px;
          }

          .premium-image-card img {
            height: 320px;
            min-height: 320px;
          }

          .consult-visual-card,
          .consult-visual-card img {
            min-height: 320px;
          }

          .doctor-image-card,
          .doctor-image-card img {
            min-height: 310px;
            height: 310px;
          }

          .faq-item button {
            grid-template-columns: 1fr auto;
          }

          .faq-answer p {
            padding-left: 14px;
          }
        }

        @media (max-width: 420px) {
          .hero-copy h1 {
            font-size: 33px;
          }

          .hero-copy p {
            font-size: 13.8px;
          }

          .hero-video-shell {
            min-height: 300px;
          }

          .hero-video-top-badge {
            font-size: 8px;
          }

          .hero-video-content {
            bottom: 64px;
          }

          .premium-copy-panel h2,
          .consult-content-card h2,
          .section-heading h2,
          .symptom-left h2,
          .diagnostic-wrap h2,
          .doctor-content h2,
          .faq-grid h2,
          .final-cta h2 {
            font-size: 27px;
          }

          .symptom-note h3 {
            font-size: 21px;
          }

          .primary-btn,
          .ghost-btn,
          .ghost-light-btn {
            min-height: 48px;
            font-size: 12px;
          }

          .condition-card,
          .service-card,
          .diagnostic-grid div {
            box-shadow: 0 12px 28px rgba(1,50,56,.10);
          }
        }

        @media (max-width: 360px) {
          .neph-container {
            width: min(100% - 20px, 1220px);
          }

          .hero-copy h1 {
            font-size: 30px;
          }

          .premium-copy-panel h2,
          .consult-content-card h2,
          .section-heading h2,
          .symptom-left h2,
          .diagnostic-wrap h2,
          .doctor-content h2,
          .faq-grid h2,
          .final-cta h2 {
            font-size: 25px;
          }

          .hero-video-shell {
            min-height: 280px;
          }
        }
/* =========================================================
   FINAL FIX — MAKE ALL SECTION LABELS DARK AND VISIBLE
========================================================= */

.nephrology-page .section-label,
.nephrology-page .premium-intro-section .section-label,
.nephrology-page .consult-highlight-section .section-label,
.nephrology-page .conditions-section .section-label,
.nephrology-page .symptom-section .section-label,
.nephrology-page .services-section .section-label,
.nephrology-page .diagnostics-section .section-label,
.nephrology-page .doctor-section .section-label,
.nephrology-page .faq-section .section-label {
  display: inline-flex !important;
  align-items: center !important;
  width: fit-content !important;
  max-width: 100% !important;

  color: #03383D !important;
  -webkit-text-fill-color: #03383D !important;
  opacity: 1 !important;
  visibility: visible !important;

  background: rgba(255, 255, 255, 0.96) !important;
  border-left: 3px solid #d7b56d !important;
  border-radius: 999px !important;

  padding: 8px 14px !important;
  margin-bottom: 16px !important;

  font-family: "DM Sans", sans-serif !important;
  font-size: 10px !important;
  font-weight: 900 !important;
  letter-spacing: 0.12em !important;
  line-height: 1.35 !important;
  text-transform: uppercase !important;

  box-shadow: 0 10px 24px rgba(1, 50, 56, 0.12) !important;
  position: relative !important;
  z-index: 5 !important;
}

/* Keep only hero eyebrow white */
.nephrology-page .neph-hero .eyebrow {
  color: #ffffff !important;
  -webkit-text-fill-color: #ffffff !important;
  background: transparent !important;
  border-left: none !important;
  box-shadow: none !important;
  padding: 0 !important;
}

/* Mobile adjustment */
@media (max-width: 760px) {
  .nephrology-page .section-label,
  .nephrology-page .premium-intro-section .section-label,
  .nephrology-page .consult-highlight-section .section-label,
  .nephrology-page .conditions-section .section-label,
  .nephrology-page .symptom-section .section-label,
  .nephrology-page .services-section .section-label,
  .nephrology-page .diagnostics-section .section-label,
  .nephrology-page .doctor-section .section-label,
  .nephrology-page .faq-section .section-label {
    font-size: 8.8px !important;
    padding: 7px 11px !important;
    letter-spacing: 0.09em !important;
    line-height: 1.35 !important;
  }
}
      
        /* =========================================================
           EXCELCARE BRIGHT BRAND OVERRIDE
           Keeps all existing content, sections and interactions.
           ========================================================= */

        .nephrology-page {
          --ec-teal: #0D8182;
          --ec-teal-mid: #178F90;
          --ec-teal-bright: #36A6A7;
          --ec-teal-deep-text: #03383D;
          --ec-light: #E8F5F3;
          --ec-paper: #F7FBFA;
          --ec-gold: #D7B56D;
          --ec-body: #4A6B67;
          background: #FFFFFF !important;
          color: var(--ec-teal-deep-text) !important;
        }

        /* Hero — brighter Excelcare teal, not dark teal */
        .nephrology-page .neph-hero {
          background:
            radial-gradient(
              circle at 82% 18%,
              rgba(215,181,109,0.18),
              transparent 28%
            ),
            radial-gradient(
              circle at 18% 16%,
              rgba(255,255,255,0.16),
              transparent 30%
            ),
            linear-gradient(
              135deg,
              #0D8182 0%,
              #178F90 58%,
              #36A6A7 100%
            ) !important;
        }

        .nephrology-page .hero-blur-one {
          background: rgba(255,255,255,0.16) !important;
        }

        .nephrology-page .hero-blur-two {
          background: rgba(255,255,255,0.10) !important;
        }

        .nephrology-page .hero-video-fallback {
          background:
            radial-gradient(
              circle at 30% 20%,
              rgba(255,255,255,0.16),
              transparent 28%
            ),
            linear-gradient(
              135deg,
              #0D8182,
              #178F90
            ) !important;
        }

        /* Image-backed sections — bright Excelcare teal overlay */
        .nephrology-page .image-section::before {
          background:
            linear-gradient(
              135deg,
              rgba(13,129,130,0.94),
              rgba(23,143,144,0.86)
            ) !important;
        }

        .nephrology-page .premium-intro-section::before,
        .nephrology-page .diagnostics-section::before,
        .nephrology-page .faq-section::before {
          background:
            linear-gradient(
              135deg,
              rgba(255,255,255,0.98),
              rgba(232,245,243,0.94)
            ) !important;
        }

        /* Previously dark solid sections */
        

        

        

        .nephrology-page .doctor-section .doctor-grid {
          background: #FFFFFF !important;
          border-color: rgba(13,129,130,0.18) !important;
          box-shadow: 0 24px 66px rgba(13,129,130,0.12) !important;
        }

        /* Symptom highlight — bright teal */
        .nephrology-page .symptom-note {
          background:
            linear-gradient(
              135deg,
              #0D8182 0%,
              #178F90 62%,
              #36A6A7 100%
            ) !important;
        }

        /* Shared buttons */
        .nephrology-page .teal-btn {
          background: #0D8182 !important;
          color: #FFFFFF !important;
        }

        .nephrology-page .teal-btn:hover {
          background: #178F90 !important;
        }

        /* =========================================================
           ENHANCED FAQ SECTION
           ========================================================= */

        .nephrology-page .faq-section {
          position: relative;
          overflow: hidden;
          background:
            radial-gradient(
              circle at 10% 8%,
              rgba(13,129,130,0.08),
              transparent 26%
            ),
            radial-gradient(
              circle at 88% 84%,
              rgba(215,181,109,0.12),
              transparent 24%
            ),
            linear-gradient(
              135deg,
              #FFFFFF 0%,
              #F7FBFA 52%,
              #E8F5F3 100%
            ) !important;
        }

        .nephrology-page .faq-section::after {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          background-image:
            linear-gradient(
              rgba(13,129,130,0.035) 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              rgba(13,129,130,0.035) 1px,
              transparent 1px
            );
          background-size: 42px 42px;
          opacity: 0.52;
        }

        .nephrology-page .faq-section .neph-container {
          position: relative;
          z-index: 2;
        }

        .nephrology-page .faq-grid {
          grid-template-columns: minmax(300px, 0.72fr) minmax(0, 1.28fr) !important;
          gap: 42px !important;
          align-items: start !important;
        }

        .nephrology-page .faq-intro-card {
          position: sticky;
          top: 110px;
          padding: 34px;
          border: 1px solid rgba(13,129,130,0.18);
          border-radius: 30px;
          background:
            linear-gradient(
              145deg,
              rgba(255,255,255,0.98),
              rgba(232,245,243,0.88)
            );
          box-shadow: 0 24px 60px rgba(13,129,130,0.11);
        }

        .nephrology-page .faq-intro-card h2 {
          margin: 0 !important;
          color: #03383D !important;
          -webkit-text-fill-color: #03383D !important;
          font-size: clamp(34px, 4vw, 54px) !important;
          line-height: 1.06 !important;
        }

        .nephrology-page .faq-intro-card p {
          margin: 18px 0 0 !important;
          color: #4A6B67 !important;
          -webkit-text-fill-color: #4A6B67 !important;
          font-size: 15px !important;
          line-height: 1.8 !important;
        }

        .nephrology-page .faq-list-wrap {
          width: 100%;
        }

        .nephrology-page .faq-list {
          display: grid !important;
          gap: 14px !important;
        }

        .nephrology-page .faq-item {
          overflow: hidden;
          border: 1px solid rgba(13,129,130,0.16) !important;
          border-radius: 22px !important;
          background: #FFFFFF !important;
          box-shadow: 0 14px 36px rgba(13,129,130,0.08) !important;
          transition:
            transform 0.24s ease,
            box-shadow 0.24s ease,
            border-color 0.24s ease;
        }

        .nephrology-page .faq-item:hover {
          transform: translateY(-2px);
          border-color: rgba(13,129,130,0.30) !important;
          box-shadow: 0 20px 46px rgba(13,129,130,0.12) !important;
        }

        .nephrology-page .faq-item.open {
          border-color: rgba(13,129,130,0.34) !important;
          box-shadow: 0 22px 52px rgba(13,129,130,0.14) !important;
        }

        .nephrology-page .faq-item button {
          min-height: 82px !important;
          padding: 18px 20px !important;
          grid-template-columns: auto minmax(0,1fr) auto !important;
          gap: 15px !important;
          background: #FFFFFF !important;
          color: #03383D !important;
          -webkit-text-fill-color: #03383D !important;
        }

        .nephrology-page .faq-item.open button {
          background:
            linear-gradient(
              135deg,
              #0D8182 0%,
              #178F90 100%
            ) !important;
          color: #FFFFFF !important;
          -webkit-text-fill-color: #FFFFFF !important;
        }

        .nephrology-page .faq-index {
          width: 46px !important;
          height: 46px !important;
          border-radius: 14px !important;
          background: #E8F5F3 !important;
          color: #0D8182 !important;
          -webkit-text-fill-color: #0D8182 !important;
          box-shadow: inset 0 0 0 1px rgba(13,129,130,0.10);
        }

        .nephrology-page .faq-item.open .faq-index {
          background: rgba(255,255,255,0.18) !important;
          color: #FFFFFF !important;
          -webkit-text-fill-color: #FFFFFF !important;
        }

        .nephrology-page .faq-q {
          color: inherit !important;
          -webkit-text-fill-color: inherit !important;
          font-size: 15px !important;
          line-height: 1.45 !important;
          font-weight: 900 !important;
        }

        .nephrology-page .faq-toggle {
          width: 38px !important;
          height: 38px !important;
          border-radius: 50% !important;
          background: #E8F5F3 !important;
          color: #0D8182 !important;
          -webkit-text-fill-color: #0D8182 !important;
          font-size: 22px !important;
        }

        .nephrology-page .faq-item.open .faq-toggle {
          background: rgba(255,255,255,0.18) !important;
          color: #FFFFFF !important;
          -webkit-text-fill-color: #FFFFFF !important;
        }

        .nephrology-page .faq-answer {
          background:
            linear-gradient(
              180deg,
              #FFFFFF,
              #F7FBFA
            ) !important;
        }

        .nephrology-page .faq-answer p {
          margin: 0 !important;
          padding: 4px 22px 24px 82px !important;
          color: #4A6B67 !important;
          -webkit-text-fill-color: #4A6B67 !important;
          font-size: 14px !important;
          line-height: 1.8 !important;
          font-weight: 500 !important;
        }

        /* FAQ mobile */
        @media (max-width: 1100px) {
          .nephrology-page .faq-grid {
            grid-template-columns: 1fr !important;
          }

          .nephrology-page .faq-intro-card {
            position: relative;
            top: auto;
          }
        }

        @media (max-width: 640px) {
          .nephrology-page .faq-section {
            padding: 62px 0 !important;
          }

          .nephrology-page .faq-intro-card {
            padding: 24px 20px;
            border-radius: 24px;
          }

          .nephrology-page .faq-intro-card h2 {
            font-size: 34px !important;
          }

          .nephrology-page .faq-item button {
            min-height: 74px !important;
            padding: 15px 14px !important;
            gap: 11px !important;
          }

          .nephrology-page .faq-index {
            width: 38px !important;
            height: 38px !important;
            border-radius: 12px !important;
            font-size: 10px !important;
          }

          .nephrology-page .faq-q {
            font-size: 13.5px !important;
          }

          .nephrology-page .faq-toggle {
            width: 34px !important;
            height: 34px !important;
          }

          .nephrology-page .faq-answer p {
            padding: 2px 14px 20px 64px !important;
            font-size: 13.5px !important;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .nephrology-page .faq-item,
          .nephrology-page .faq-item:hover {
            transform: none !important;
          }
        }

        /* Force white text in Available Treatments and Services section */
        

        


        /* FINAL SERVICES SECTION COLOR FIX */
        .nephrology-page .services-section {
          background:
            linear-gradient(
              135deg,
              #0D8182 0%,
              #178F90 100%
            ) !important;
        }

        .nephrology-page .services-section::before {
          background:
            linear-gradient(
              135deg,
              rgba(13, 129, 130, 0.96),
              rgba(23, 143, 144, 0.90)
            ) !important;
        }

        .nephrology-page .services-section .services-heading > h2 {
          color: #FFFFFF !important;
          -webkit-text-fill-color: #FFFFFF !important;
          opacity: 1 !important;
          text-shadow: none !important;
        }

        .nephrology-page .services-section .services-heading > p {
          color: rgba(255, 255, 255, 0.92) !important;
          -webkit-text-fill-color: rgba(255, 255, 255, 0.92) !important;
          opacity: 1 !important;
          text-shadow: none !important;
        }


        /* =========================================================
           COMPACT PRIORITY FLOW + CLOSED SECONDARY SECTIONS
           ========================================================= */
        .doctor-section-priority {
          padding: 72px 0 !important;
          background: linear-gradient(180deg, #FFFFFF 0%, #E8F5F3 100%) !important;
          border-top: 1px solid rgba(215,181,109,.65);
        }

        .compact-primary-section {
          padding: 72px 0 !important;
        }

        .read-more-btn {
          min-height: 48px;
          margin: 28px auto 0;
          padding: 0 24px;
          border: 1px solid rgba(13,129,130,.25);
          border-radius: 999px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #FFFFFF;
          color: #0D8182;
          font-family: "DM Sans", sans-serif;
          font-size: 12px;
          font-weight: 900;
          letter-spacing: .04em;
          cursor: pointer;
          box-shadow: 0 14px 34px rgba(13,129,130,.12);
          transition: transform .24s ease, box-shadow .24s ease;
        }

        .read-more-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 20px 42px rgba(13,129,130,.18);
        }

        .light-read-more {
          background: rgba(255,255,255,.96);
          color: #0D8182;
        }

        .secondary-sections {
          padding: 64px 0;
          background: linear-gradient(180deg, #F7FBFA 0%, #FFFFFF 100%);
          border-top: 1px solid rgba(215,181,109,.55);
        }

        .secondary-sections-inner {
          display: grid;
          gap: 14px;
        }

        .section-toggle-shell {
          overflow: hidden;
          border: 1px solid rgba(13,129,130,.18);
          border-radius: 24px;
          background: #FFFFFF;
          box-shadow: 0 14px 36px rgba(13,129,130,.08);
        }

        .section-toggle-button {
          width: 100%;
          min-height: 84px;
          padding: 18px 22px;
          border: 0;
          display: grid;
          grid-template-columns: minmax(0,1fr) auto;
          gap: 18px;
          align-items: center;
          background: #FFFFFF;
          color: #03383D;
          text-align: left;
          cursor: pointer;
          font-family: "DM Sans", sans-serif;
        }

        .section-toggle-button > span:first-child {
          display: grid;
          gap: 5px;
        }

        .section-toggle-button strong {
          color: #0D8182;
          font-size: 17px;
          line-height: 1.3;
          font-weight: 900;
        }

        .section-toggle-button small {
          color: #4A6B67;
          font-size: 12px;
          line-height: 1.45;
          font-weight: 600;
        }

        .section-toggle-icon {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: #E8F5F3;
          color: #0D8182;
          font-size: 24px;
          font-weight: 900;
        }

        .section-toggle-shell.open .section-toggle-button {
          background: linear-gradient(135deg, #0D8182, #178F90);
        }

        .section-toggle-shell.open .section-toggle-button strong,
        .section-toggle-shell.open .section-toggle-button small {
          color: #FFFFFF;
        }

        .section-toggle-shell.open .section-toggle-icon {
          background: rgba(255,255,255,.18);
          color: #FFFFFF;
        }

        .section-toggle-content {
          overflow: hidden;
          transition: max-height .48s ease;
        }

        .section-toggle-inner {
          border-top: 1px solid rgba(13,129,130,.12);
        }

        .section-toggle-inner > section {
          padding: 52px 28px !important;
        }

        .section-toggle-inner .premium-intro-grid,
        .section-toggle-inner .consult-highlight-grid,
        .section-toggle-inner .symptom-grid {
          width: 100%;
        }

        .section-toggle-inner .diagnostic-wrap {
          width: 100%;
          margin: 0;
        }

        @media (max-width: 760px) {
          .doctor-section-priority,
          .compact-primary-section {
            padding: 54px 0 !important;
          }

          .conditions-grid,
          .service-grid {
            grid-template-columns: 1fr !important;
          }

          .secondary-sections {
            padding: 44px 0;
          }

          .section-toggle-button {
            min-height: 76px;
            padding: 15px 16px;
          }

          .section-toggle-button strong {
            font-size: 15px;
          }

          .section-toggle-button small {
            font-size: 11px;
          }

          .section-toggle-icon {
            width: 36px;
            height: 36px;
          }

          .section-toggle-inner > section {
            padding: 34px 14px !important;
          }

          .section-toggle-inner .premium-copy-panel,
          .section-toggle-inner .consult-content-card,
          .section-toggle-inner .symptom-left,
          .section-toggle-inner .symptom-panel,
          .section-toggle-inner .diagnostic-wrap {
            padding: 22px !important;
            border-radius: 24px !important;
          }

          .section-toggle-inner .premium-image-card {
            min-height: 340px;
          }

          .section-toggle-inner .premium-image-card img {
            height: 340px;
          }
        }


        /* =========================================================
           FINAL HERO + LABEL PATTERN
           Matches General Medicine / Cardiology visual language.
           ========================================================= */

        /* ---- Section labels: no pills, no separate tag boxes ---- */
        .nephrology-page .visible-section-title {
          display: inline-flex !important;
          align-items: center !important;
          justify-content: flex-start !important;
          gap: 10px !important;
          width: auto !important;
          max-width: 100% !important;
          min-height: 0 !important;
          margin: 0 0 14px 0 !important;
          padding: 0 !important;
          border: 0 !important;
          border-radius: 0 !important;
          background: transparent !important;
          box-shadow: none !important;
          color: #0D8182 !important;
          -webkit-text-fill-color: #0D8182 !important;
          font-family: "DM Sans", sans-serif !important;
          font-size: 10px !important;
          font-weight: 900 !important;
          letter-spacing: 1.55px !important;
          line-height: 1.2 !important;
          text-transform: uppercase !important;
          text-align: left !important;
          opacity: 1 !important;
          visibility: visible !important;
          position: relative !important;
          z-index: 2 !important;
          filter: none !important;
          transform: none !important;
        }

        .nephrology-page .visible-section-title::before {
          content: "" !important;
          width: 28px !important;
          height: 1px !important;
          flex: 0 0 28px !important;
          display: block !important;
          background: currentColor !important;
          border-radius: 999px !important;
        }

        .nephrology-page .light-heading .visible-section-title,
        .nephrology-page .faq-section .visible-section-title {
          color: #F1DCA8 !important;
          -webkit-text-fill-color: #F1DCA8 !important;
        }

        /* ---- Full background video hero ---- */
        .nephrology-page .neph-video-hero {
          position: relative !important;
          min-height: 650px !important;
          display: flex !important;
          align-items: center !important;
          overflow: hidden !important;
          background: #055B5C !important;
          color: #FFFFFF !important;
          isolation: isolate !important;
        }

        .nephrology-page .neph-hero-bg-video {
          position: absolute !important;
          inset: 0 !important;
          z-index: 0 !important;
          width: 100% !important;
          height: 100% !important;
          object-fit: cover !important;
          object-position: center !important;
          display: block !important;
          pointer-events: none !important;
          filter: saturate(.92) contrast(1.03) !important;
        }

        .nephrology-page .neph-hero-video-overlay {
          position: absolute !important;
          inset: 0 !important;
          z-index: 1 !important;
          background:
            linear-gradient(
              90deg,
              rgba(3,56,61,.97) 0%,
              rgba(5,91,92,.88) 45%,
              rgba(5,91,92,.30) 100%
            ) !important;
          pointer-events: none !important;
        }

        .nephrology-page .neph-video-hero .hero-bg-grid {
          z-index: 2 !important;
          opacity: .45 !important;
          mask-image: linear-gradient(90deg, black, transparent 78%) !important;
        }

        .nephrology-page .neph-video-hero .hero-grid {
          position: relative !important;
          z-index: 3 !important;
          display: grid !important;
          grid-template-columns: minmax(0,1.25fr) minmax(300px,.55fr) !important;
          gap: 72px !important;
          align-items: end !important;
          padding: 88px 0 72px !important;
        }

        .nephrology-page .neph-video-hero .hero-copy {
          max-width: 760px !important;
        }

        .nephrology-page .neph-video-hero .eyebrow {
          display: inline-flex !important;
          align-items: center !important;
          gap: 10px !important;
          margin-bottom: 16px !important;
          padding: 0 !important;
          border: 0 !important;
          background: transparent !important;
          color: #F1DCA8 !important;
          -webkit-text-fill-color: #F1DCA8 !important;
          font-size: 10.5px !important;
          font-weight: 900 !important;
          letter-spacing: 1.7px !important;
          text-transform: uppercase !important;
        }

        .nephrology-page .neph-video-hero .eyebrow::before {
          content: "" !important;
          width: 28px !important;
          height: 1px !important;
          flex: 0 0 28px !important;
          background: #F1DCA8 !important;
        }

        .nephrology-page .neph-video-hero .hero-copy h1 {
          margin: 0 !important;
          max-width: 760px !important;
          color: #FFFFFF !important;
          -webkit-text-fill-color: #FFFFFF !important;
          font-family: "DM Serif Display","Playfair Display",Georgia,serif !important;
          font-size: clamp(50px,6vw,80px) !important;
          font-weight: 400 !important;
          line-height: .98 !important;
          letter-spacing: -1.3px !important;
          text-shadow: 0 16px 38px rgba(0,0,0,.24) !important;
        }

        .nephrology-page .neph-video-hero .hero-copy h1 em {
          display: block !important;
          color: #D7B56D !important;
          -webkit-text-fill-color: #D7B56D !important;
          font-style: italic !important;
          font-weight: 400 !important;
        }

        .nephrology-page .neph-video-hero .hero-copy > p {
          max-width: 620px !important;
          margin: 22px 0 0 !important;
          color: rgba(255,255,255,.88) !important;
          -webkit-text-fill-color: rgba(255,255,255,.88) !important;
          font-size: 16px !important;
          line-height: 1.72 !important;
          font-weight: 500 !important;
        }

        .nephrology-page .neph-video-hero .hero-actions {
          display: flex !important;
          flex-wrap: wrap !important;
          gap: 11px !important;
          margin-top: 28px !important;
        }

        .nephrology-page .neph-video-hero .primary-btn,
        .nephrology-page .neph-video-hero .ghost-btn {
          min-height: 50px !important;
          padding: 0 22px !important;
          border-radius: 4px !important;
          font-size: 11.5px !important;
          letter-spacing: .25px !important;
        }

        .nephrology-page .neph-video-hero .primary-btn {
          background: #D7B56D !important;
          color: #03383D !important;
          -webkit-text-fill-color: #03383D !important;
          box-shadow: 0 16px 36px rgba(0,0,0,.18) !important;
        }

        .nephrology-page .neph-video-hero .ghost-btn {
          background: rgba(255,255,255,.09) !important;
          border: 1px solid rgba(255,255,255,.30) !important;
          color: #FFFFFF !important;
          -webkit-text-fill-color: #FFFFFF !important;
          backdrop-filter: blur(9px) !important;
          -webkit-backdrop-filter: blur(9px) !important;
        }

        /* Desktop side card like General Medicine/Cardiology */
        .nephrology-page .neph-hero-info-card {
          width: 100% !important;
          max-width: 430px !important;
          justify-self: end !important;
          padding: 28px !important;
          border: 1px solid rgba(255,255,255,.22) !important;
          border-radius: 0 !important;
          background: rgba(3,56,61,.70) !important;
          color: #FFFFFF !important;
          box-shadow: 0 24px 70px rgba(0,0,0,.18) !important;
          backdrop-filter: blur(16px) !important;
          -webkit-backdrop-filter: blur(16px) !important;
        }

        .nephrology-page .neph-hero-info-card > span {
          display: block !important;
          color: #F1DCA8 !important;
          -webkit-text-fill-color: #F1DCA8 !important;
          font-size: 10px !important;
          font-weight: 900 !important;
          letter-spacing: 1.5px !important;
          text-transform: uppercase !important;
        }

        .nephrology-page .neph-hero-info-card > strong {
          display: block !important;
          margin: 12px 0 22px !important;
          color: #FFFFFF !important;
          -webkit-text-fill-color: #FFFFFF !important;
          font-family: "DM Serif Display","Playfair Display",Georgia,serif !important;
          font-size: 25px !important;
          font-weight: 400 !important;
          line-height: 1.2 !important;
        }

        .nephrology-page .neph-hero-info-list {
          display: grid !important;
          grid-template-columns: 36px 1fr !important;
          border-top: 1px solid rgba(255,255,255,.16) !important;
        }

        .nephrology-page .neph-hero-info-list small,
        .nephrology-page .neph-hero-info-list p {
          margin: 0 !important;
          padding: 12px 0 !important;
          border-bottom: 1px solid rgba(255,255,255,.16) !important;
        }

        .nephrology-page .neph-hero-info-list small {
          color: #D7B56D !important;
          -webkit-text-fill-color: #D7B56D !important;
          font-size: 12px !important;
        }

        .nephrology-page .neph-hero-info-list p {
          color: rgba(255,255,255,.78) !important;
          -webkit-text-fill-color: rgba(255,255,255,.78) !important;
          font-size: 12.5px !important;
          line-height: 1.4 !important;
        }

        /* Old separate video card is no longer used in the hero */
        .nephrology-page .hero-visual,
        .nephrology-page .hero-video-card,
        .nephrology-page .floating-report {
          display: none !important;
        }

        @media (max-width: 980px) {
          .nephrology-page .neph-video-hero .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 28px !important;
          }

          .nephrology-page .neph-hero-info-card {
            justify-self: start !important;
            max-width: 470px !important;
          }
        }

        @media (max-width: 640px) {
          .nephrology-page .neph-video-hero {
            min-height: 470px !important;
            align-items: center !important;
          }

          .nephrology-page .neph-video-hero .hero-grid {
            display: block !important;
            padding: 44px 0 30px !important;
          }

          .nephrology-page .neph-video-hero .eyebrow {
            gap: 8px !important;
            margin-bottom: 10px !important;
            font-size: 8.5px !important;
            letter-spacing: 1.2px !important;
          }

          .nephrology-page .neph-video-hero .eyebrow::before {
            width: 23px !important;
            flex-basis: 23px !important;
          }

          .nephrology-page .neph-video-hero .hero-copy h1 {
            font-size: clamp(38px,11vw,48px) !important;
            line-height: 1 !important;
            letter-spacing: -.7px !important;
          }

          .nephrology-page .neph-video-hero .hero-copy > p {
            margin-top: 14px !important;
            font-size: 13.5px !important;
            line-height: 1.55 !important;
            display: -webkit-box !important;
            -webkit-box-orient: vertical !important;
            -webkit-line-clamp: 3 !important;
            overflow: hidden !important;
          }

          .nephrology-page .neph-video-hero .hero-actions {
            display: grid !important;
            grid-template-columns: 1fr 1fr !important;
            gap: 8px !important;
            margin-top: 18px !important;
          }

          .nephrology-page .neph-video-hero .primary-btn,
          .nephrology-page .neph-video-hero .ghost-btn {
            width: 100% !important;
            min-height: 44px !important;
            padding: 0 8px !important;
            font-size: 10.5px !important;
            text-align: center !important;
          }

          .nephrology-page .neph-hero-info-card {
            display: none !important;
          }

          .nephrology-page .neph-hero-bg-video {
            object-position: center !important;
          }

          .nephrology-page .visible-section-title {
            gap: 8px !important;
            margin-bottom: 9px !important;
            font-size: 8.5px !important;
            letter-spacing: 1.2px !important;
          }

          .nephrology-page .visible-section-title::before {
            width: 23px !important;
            flex-basis: 23px !important;
          }
        }

        @media (max-width: 380px) {
          .nephrology-page .neph-video-hero .hero-actions {
            grid-template-columns: 1fr !important;
          }
        }

        /* =========================================================
           FINAL READABILITY OVERRIDE
           Supporting copy only — h1, h2 and h3 sizes are unchanged.
           ========================================================= */
        .nephrology-page p {
          font-size: 17px !important;
          line-height: 1.72 !important;
        }

        .nephrology-page .eyebrow,
        .nephrology-page .visible-section-title,
        .nephrology-page .section-label,
        .nephrology-page .ec-section-label,
        .nephrology-page .final-cta > * span {
          font-size: 14px !important;
          line-height: 1.45 !important;
        }

        .nephrology-page .condition-card p,
        .nephrology-page .symptom-note p,
        .nephrology-page .symptom-dropdown-desc p,
        .nephrology-page .faq-answer p {
          font-size: 16.5px !important;
          line-height: 1.68 !important;
        }

        .nephrology-page .premium-points span,
        .nephrology-page .service-card > span,
        .nephrology-page .diagnostic-grid span,
        .nephrology-page .symptom-photo-card span,
        .nephrology-page .consult-glass-note span,
        .nephrology-page .symptom-point-title,
        .nephrology-page .faq-item button {
          font-size: 16px !important;
          line-height: 1.5 !important;
        }

        .nephrology-page .section-toggle-button strong {
          font-size: 18px !important;
          line-height: 1.3 !important;
        }

        .nephrology-page .section-toggle-button small,
        .nephrology-page .image-card-caption > span,
        .nephrology-page .symptom-note > span,
        .nephrology-page .neph-hero-info-card > span,
        .nephrology-page .neph-hero-info-list small,
        .nephrology-page .hero-stats span {
          font-size: 14px !important;
          line-height: 1.5 !important;
        }

        .nephrology-page .primary-btn,
        .nephrology-page .ghost-btn,
        .nephrology-page .ghost-light-btn,
        .nephrology-page .read-more-btn {
          min-height: 50px !important;
          font-size: 15px !important;
          line-height: 1.35 !important;
        }

        @media (max-width: 640px) {
          .nephrology-page .neph-video-hero .hero-copy > p {
            display: block !important;
            overflow: visible !important;
            margin-top: 16px !important;
            font-size: 17px !important;
            line-height: 1.65 !important;
            -webkit-box-orient: initial !important;
            -webkit-line-clamp: unset !important;
          }

          .nephrology-page p,
          .nephrology-page .condition-card p,
          .nephrology-page .symptom-note p,
          .nephrology-page .symptom-dropdown-desc p,
          .nephrology-page .faq-answer p {
            font-size: 16.5px !important;
            line-height: 1.65 !important;
          }

          .nephrology-page .section-toggle-button strong {
            font-size: 17.5px !important;
          }

          .nephrology-page .section-toggle-button small {
            display: block !important;
            overflow: visible !important;
            font-size: 14.5px !important;
            line-height: 1.45 !important;
            -webkit-line-clamp: unset !important;
          }

          .nephrology-page .section-toggle-button {
            min-height: 94px !important;
          }

          .nephrology-page .premium-points span,
          .nephrology-page .service-card > span,
          .nephrology-page .diagnostic-grid span,
          .nephrology-page .symptom-photo-card span,
          .nephrology-page .consult-glass-note span,
          .nephrology-page .symptom-point-title,
          .nephrology-page .faq-item button {
            font-size: 15.5px !important;
          }

          .nephrology-page .eyebrow,
          .nephrology-page .visible-section-title,
          .nephrology-page .section-label,
          .nephrology-page .ec-section-label,
          .nephrology-page .final-cta > * span {
            font-size: 13.5px !important;
          }

          .nephrology-page .neph-video-hero .primary-btn,
          .nephrology-page .neph-video-hero .ghost-btn,
          .nephrology-page .primary-btn,
          .nephrology-page .ghost-light-btn,
          .nephrology-page .read-more-btn {
            min-height: 48px !important;
            height: auto !important;
            padding-top: 10px !important;
            padding-bottom: 10px !important;
            font-size: 14.5px !important;
          }

          /* Doctor qualifications and profile description */
          .nephrology-page .doctor-section-priority .doctor-content p,
          .nephrology-page .doctor-grid .doctor-content p {
            font-size: 18px !important;
            line-height: 1.72 !important;
            font-weight: 600 !important;
          }
        }

        .nephrology-page .doctor-section-priority .doctor-content p,
        .nephrology-page .doctor-grid .doctor-content p {
          font-size: 18px !important;
          line-height: 1.72 !important;
          font-weight: 600 !important;
        }

        /* =========================================================
           FULL-PAGE LARGE-TEXT PASS
           Makes every formerly-small content element clearly readable.
           Large h1/h2 section titles are intentionally untouched.
           ========================================================= */
        .nephrology-page.nephrology-page .hero-copy > p,
        .nephrology-page.nephrology-page .doctor-content > p,
        .nephrology-page.nephrology-page .section-heading > p,
        .nephrology-page.nephrology-page .premium-copy-panel > p,
        .nephrology-page.nephrology-page .consult-content-card > p,
        .nephrology-page.nephrology-page .symptom-left > p,
        .nephrology-page.nephrology-page .diagnostic-copy > p,
        .nephrology-page.nephrology-page .faq-intro-card > p,
        .nephrology-page.nephrology-page .final-cta p {
          font-size: 18px !important;
          line-height: 1.72 !important;
          font-weight: 550 !important;
        }

        .nephrology-page.nephrology-page .condition-card h3 {
          font-size: 19px !important;
          line-height: 1.3 !important;
        }

        .nephrology-page.nephrology-page .condition-card > p,
        .nephrology-page.nephrology-page .symptom-note > p,
        .nephrology-page.nephrology-page .symptom-dropdown-desc > p,
        .nephrology-page.nephrology-page .faq-answer > p,
        .nephrology-page.nephrology-page .neph-hero-info-list > p {
          font-size: 17px !important;
          line-height: 1.68 !important;
          font-weight: 550 !important;
        }

        .nephrology-page.nephrology-page .premium-points > span,
        .nephrology-page.nephrology-page .service-card > span,
        .nephrology-page.nephrology-page .diagnostic-grid > div > span,
        .nephrology-page.nephrology-page .symptom-photo-card > span,
        .nephrology-page.nephrology-page .consult-glass-note > span,
        .nephrology-page.nephrology-page .symptom-point-title,
        .nephrology-page.nephrology-page .faq-item > button {
          font-size: 17px !important;
          line-height: 1.5 !important;
        }

        .nephrology-page.nephrology-page .section-toggle-button > span:first-child > strong {
          font-size: 19px !important;
          line-height: 1.3 !important;
        }

        .nephrology-page.nephrology-page .section-toggle-button > span:first-child > small {
          display: block !important;
          overflow: visible !important;
          font-size: 15.5px !important;
          line-height: 1.48 !important;
          -webkit-line-clamp: unset !important;
        }

        .nephrology-page.nephrology-page .visible-section-title,
        .nephrology-page.nephrology-page .section-label,
        .nephrology-page.nephrology-page .ec-section-label,
        .nephrology-page.nephrology-page .eyebrow,
        .nephrology-page.nephrology-page .image-card-caption > span,
        .nephrology-page.nephrology-page .symptom-note > span,
        .nephrology-page.nephrology-page .final-cta > .neph-container span {
          font-size: 14.5px !important;
          line-height: 1.48 !important;
        }

        .nephrology-page.nephrology-page .primary-btn,
        .nephrology-page.nephrology-page .ghost-btn,
        .nephrology-page.nephrology-page .ghost-light-btn,
        .nephrology-page.nephrology-page .read-more-btn {
          min-height: 52px !important;
          font-size: 15.5px !important;
          line-height: 1.4 !important;
        }

        @media (max-width: 640px) {
          .nephrology-page.nephrology-page .hero-copy > p,
          .nephrology-page.nephrology-page .doctor-content > p,
          .nephrology-page.nephrology-page .section-heading > p,
          .nephrology-page.nephrology-page .premium-copy-panel > p,
          .nephrology-page.nephrology-page .consult-content-card > p,
          .nephrology-page.nephrology-page .symptom-left > p,
          .nephrology-page.nephrology-page .diagnostic-copy > p,
          .nephrology-page.nephrology-page .faq-intro-card > p,
          .nephrology-page.nephrology-page .final-cta p {
            display: block !important;
            overflow: visible !important;
            font-size: 17.5px !important;
            line-height: 1.68 !important;
            -webkit-box-orient: initial !important;
            -webkit-line-clamp: unset !important;
          }

          .nephrology-page.nephrology-page .condition-card h3 {
            font-size: 18.5px !important;
          }

          .nephrology-page.nephrology-page .condition-card > p,
          .nephrology-page.nephrology-page .symptom-note > p,
          .nephrology-page.nephrology-page .symptom-dropdown-desc > p,
          .nephrology-page.nephrology-page .faq-answer > p {
            font-size: 17px !important;
            line-height: 1.65 !important;
          }

          .nephrology-page.nephrology-page .premium-points > span,
          .nephrology-page.nephrology-page .service-card > span,
          .nephrology-page.nephrology-page .diagnostic-grid > div > span,
          .nephrology-page.nephrology-page .symptom-photo-card > span,
          .nephrology-page.nephrology-page .consult-glass-note > span,
          .nephrology-page.nephrology-page .symptom-point-title,
          .nephrology-page.nephrology-page .faq-item > button {
            font-size: 16.5px !important;
          }

          .nephrology-page.nephrology-page .section-toggle-button > span:first-child > strong {
            font-size: 18.5px !important;
          }

          .nephrology-page.nephrology-page .section-toggle-button > span:first-child > small {
            font-size: 15.5px !important;
          }

          .nephrology-page.nephrology-page .section-toggle-button {
            min-height: 98px !important;
          }

          .nephrology-page.nephrology-page .primary-btn,
          .nephrology-page.nephrology-page .ghost-btn,
          .nephrology-page.nephrology-page .ghost-light-btn,
          .nephrology-page.nephrology-page .read-more-btn {
            min-height: 50px !important;
            font-size: 15px !important;
          }
        }

        /* Stronger teal hierarchy for cards and expandable navigation */
        .nephrology-page.nephrology-page .condition-card h3,
        .nephrology-page.nephrology-page .doctor-content h3,
        .nephrology-page.nephrology-page .symptom-point-title {
          font-size: 21px !important;
          line-height: 1.28 !important;
          font-weight: 800 !important;
        }

        .nephrology-page.nephrology-page .section-toggle-button > span:first-child > strong {
          font-size: 21px !important;
          line-height: 1.28 !important;
          font-weight: 900 !important;
        }

        .nephrology-page.nephrology-page .section-toggle-button > span:first-child > small {
          font-size: 16px !important;
          line-height: 1.5 !important;
        }

        .nephrology-page.nephrology-page .service-card > span,
        .nephrology-page.nephrology-page .diagnostic-grid > div > span,
        .nephrology-page.nephrology-page .premium-points > span {
          font-size: 17.5px !important;
          line-height: 1.48 !important;
        }

        .secondary-section-heading {
          margin: 0 0 24px;
          padding: 8px 4px 10px;
          text-align: left;
        }

        .secondary-section-heading > span {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 9px;
          color: #0D8182;
          font-size: 14px;
          font-weight: 900;
          letter-spacing: .12em;
          line-height: 1.4;
          text-transform: uppercase;
        }

        .secondary-section-heading > span::before {
          content: "";
          width: 30px;
          height: 2px;
          border-radius: 99px;
          background: #D7B56D;
        }

        .secondary-section-heading h2 {
          margin: 0;
          color: #03383D;
          font-family: "DM Serif Display","Playfair Display",Georgia,serif;
          font-size: clamp(34px, 4vw, 48px);
          font-weight: 400;
          line-height: 1.05;
          letter-spacing: -.03em;
        }

        .nephrology-page.nephrology-page .secondary-section-heading > p {
          max-width: 680px;
          margin: 12px 0 0;
          color: #4A6B67;
          font-size: 17px !important;
          line-height: 1.65 !important;
        }

        @media (max-width: 640px) {
          .secondary-section-heading {
            margin-bottom: 18px;
            padding: 4px 2px 8px;
          }

          .secondary-section-heading > span {
            font-size: 13.5px;
          }

          .secondary-section-heading h2 {
            font-size: 34px;
          }

          .nephrology-page.nephrology-page .secondary-section-heading > p {
            font-size: 16.5px !important;
          }

          .nephrology-page.nephrology-page .condition-card h3,
          .nephrology-page.nephrology-page .doctor-content h3,
          .nephrology-page.nephrology-page .symptom-point-title,
          .nephrology-page.nephrology-page .section-toggle-button > span:first-child > strong {
            font-size: 20px !important;
          }

          .nephrology-page.nephrology-page .section-toggle-button > span:first-child > small {
            font-size: 16px !important;
          }
        }

        /* =========================================================
           FINAL CONSISTENT TYPOGRAPHY SYSTEM
           One readable scale shared by every section.
           Large h1/h2 section titles remain unchanged.
           ========================================================= */
        .nephrology-page {
          --neph-body-size: 18px;
          --neph-card-title-size: 19px;
          --neph-support-size: 16px;
          --neph-label-size: 14px;
          --neph-button-size: 15.5px;
        }

        .nephrology-page.nephrology-page.nephrology-page p,
        .nephrology-page.nephrology-page.nephrology-page .condition-card > p,
        .nephrology-page.nephrology-page.nephrology-page .doctor-content > p,
        .nephrology-page.nephrology-page.nephrology-page .symptom-note > p,
        .nephrology-page.nephrology-page.nephrology-page .symptom-dropdown-desc > p,
        .nephrology-page.nephrology-page.nephrology-page .faq-answer > p {
          font-size: var(--neph-body-size) !important;
          line-height: 1.7 !important;
          font-weight: 550 !important;
        }

        .nephrology-page.nephrology-page.nephrology-page .condition-card h3,
        .nephrology-page.nephrology-page.nephrology-page .doctor-content h3,
        .nephrology-page.nephrology-page.nephrology-page .symptom-point-title,
        .nephrology-page.nephrology-page.nephrology-page .service-card > span,
        .nephrology-page.nephrology-page.nephrology-page .diagnostic-grid > div > span,
        .nephrology-page.nephrology-page.nephrology-page .section-toggle-button > span:first-child > strong {
          font-size: var(--neph-card-title-size) !important;
          line-height: 1.35 !important;
          font-weight: 800 !important;
        }

        .nephrology-page.nephrology-page.nephrology-page .premium-points > span,
        .nephrology-page.nephrology-page.nephrology-page .symptom-photo-card > span,
        .nephrology-page.nephrology-page.nephrology-page .consult-glass-note > span,
        .nephrology-page.nephrology-page.nephrology-page .section-toggle-button > span:first-child > small {
          display: block !important;
          overflow: visible !important;
          font-size: var(--neph-support-size) !important;
          line-height: 1.55 !important;
          -webkit-line-clamp: unset !important;
        }

        .nephrology-page.nephrology-page.nephrology-page .eyebrow,
        .nephrology-page.nephrology-page.nephrology-page .visible-section-title,
        .nephrology-page.nephrology-page.nephrology-page .section-label,
        .nephrology-page.nephrology-page.nephrology-page .ec-section-label,
        .nephrology-page.nephrology-page.nephrology-page .image-card-caption > span,
        .nephrology-page.nephrology-page.nephrology-page .symptom-note > span,
        .nephrology-page.nephrology-page.nephrology-page .final-cta > .neph-container span,
        .nephrology-page.nephrology-page.nephrology-page .secondary-section-heading > span {
          font-size: var(--neph-label-size) !important;
          line-height: 1.45 !important;
        }

        .nephrology-page.nephrology-page.nephrology-page .primary-btn,
        .nephrology-page.nephrology-page.nephrology-page .ghost-btn,
        .nephrology-page.nephrology-page.nephrology-page .ghost-light-btn,
        .nephrology-page.nephrology-page.nephrology-page .read-more-btn {
          min-height: 52px !important;
          height: auto !important;
          font-size: var(--neph-button-size) !important;
          line-height: 1.4 !important;
        }

        .nephrology-page.nephrology-page.nephrology-page .faq-item > button {
          font-size: var(--neph-support-size) !important;
          line-height: 1.5 !important;
        }

        @media (max-width: 640px) {
          .nephrology-page {
            --neph-body-size: 17px;
            --neph-card-title-size: 18px;
            --neph-support-size: 15.5px;
            --neph-label-size: 13.5px;
            --neph-button-size: 15px;
          }

          .nephrology-page.nephrology-page.nephrology-page p {
            display: block !important;
            overflow: visible !important;
            -webkit-box-orient: initial !important;
            -webkit-line-clamp: unset !important;
          }

          .nephrology-page.nephrology-page.nephrology-page .section-toggle-button {
            min-height: 96px !important;
          }

          .nephrology-page.nephrology-page.nephrology-page .primary-btn,
          .nephrology-page.nephrology-page.nephrology-page .ghost-btn,
          .nephrology-page.nephrology-page.nephrology-page .ghost-light-btn,
          .nephrology-page.nephrology-page.nephrology-page .read-more-btn {
            min-height: 50px !important;
            padding-top: 10px !important;
            padding-bottom: 10px !important;
          }
        }

`}</style>

      <ContactFooter />
    </main>
  );
}
