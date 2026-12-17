import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import ContactFooter from "../../components/home/ContactFooter";

import symptomsImage from "../../assets/images/Specialities/Pulmonology/Air Pollution and Lung Cancer_ Risks, Types & Prevention_ RGCIRC.jpg";
import heroPulmonologyVideo from "../../assets/images/Specialities/Pulmonology/herobg.mp4";
import overviewPulmonologyImage from "../../assets/images/Specialities/Pulmonology/over.jpg";
import respiratoryCareImage from "../../assets/images/Specialities/Pulmonology/What Happens During a Bronchoscopy_.jpg";
import diagnosticsPulmonologyImage from "../../assets/images/Specialities/Pulmonology/991495674210660520.jpg";
import xRayImage from "../../assets/images/Specialities/Pulmonology/x ray.jpg";
import drSumaImage from "../../assets/images/Doctors/New folder/Dr Suma P Kumar Pulmonaology.png";

const T = {
  primary: "#0D8182",
  primaryLight: "#178F90",
  primaryDark: "#0D8182",
  primaryDeep: "#0D8182",
  softTeal: "#E8F5F3",
  offWhite: "#F7FBFA",
  white: "#FFFFFF",
  textBody: "#4A6B67",
  midTeal: "#A8D7D4",
  gold: "#D7B56D",
  emergencyRed: "#D9534F",
  border: "rgba(13, 129, 130, 0.18)",
};

const conditions = [
  { title: "Asthma", desc: "Trigger-based control and flare-up prevention" },
  { title: "COPD", desc: "Long-term breathing function support" },
  { title: "Bronchitis", desc: "Airway inflammation evaluation and care" },
  { title: "Bronchiectasis", desc: "Assessment of chronic airway widening and infections" },
  { title: "Pneumonia", desc: "Lung infection diagnosis and treatment" },
  { title: "Persistent cough", desc: "Evaluation of cough lasting more than two to three weeks" },
  { title: "Breathlessness", desc: "Assessment of breathing difficulty during activity or rest" },
  { title: "Wheezing", desc: "Airway narrowing evaluation and management" },
  { title: "Interstitial lung disease / Pulmonary fibrosis", desc: "Care for lung scarring, stiffness and reduced capacity" },
  { title: "Tuberculosis", desc: "TB screening, evaluation and treatment support" },
  { title: "Sleep-related breathing problems", desc: "Evaluation of snoring, disturbed sleep and sleep apnoea" },
  { title: "Pleural conditions - effusion, pneumothorax, infections", desc: "Care for fluid, air and infection-related pleural concerns" },
  { title: "Pulmonary hypertension", desc: "Evaluation and monitoring of lung-related blood pressure concerns" },
  { title: "Chronic respiratory conditions", desc: "Long-term care planning for ongoing respiratory problems" },
];

const symptoms = [
  "A cough that continues for more than two to three weeks",
  "Shortness of breath during routine activities or at rest",
  "A whistling or wheezing sound while breathing",
  "Tightness, heaviness or discomfort in the chest",
  "Chest infections that keep returning frequently",
  "A persistent cough that produces mucus or phlegm",
  "Oxygen levels that remain lower than normal",
  "Blood appearing while coughing or in the mucus",
  "Loud snoring accompanied by daytime tiredness",
  "Choking, gasping or difficulty breathing during sleep",
];

const services = [
  { title: "Pulmonology Consultation", desc: "Evaluation and treatment planning for breathing, lung and chest-related concerns." },
  { title: "Oxygen Assessment", desc: "Evaluation of oxygen levels including 6 minute walk test and the need for oxygen support." },
  { title: "Pulmonary Function Test", desc: "Breathing tests to assess lung capacity and airflow." },
  { title: "Chest X-ray Review", desc: "Specialist review of chest X-rays to identify lung-related concerns." },
  { title: "CT Chest Review", desc: "Detailed interpretation of CT chest findings for accurate evaluation." },
  { title: "Sputum Testing", desc: "Testing of mucus samples to detect infection or other lung conditions." },
  { title: "Bronchoscopy", desc: "A procedure used to examine the airways and investigate lung problems." },
  { title: "Sleep Apnoea Evaluation", desc: "Assessment of snoring, disturbed sleep and breathing interruptions during sleep." },
  { title: "Asthma Management", desc: "Personalised care to control asthma symptoms and reduce flare-ups." },
  { title: "COPD Management", desc: "Long-term support to improve breathing and manage COPD effectively." },
  { title: "Lung Infection Treatment", desc: "Diagnosis and treatment for pneumonia and other respiratory infections." },
  { title: "Respiratory Therapy", desc: "Breathing support and guided therapy to improve lung function." },
  { title: "Pulmonary Rehabilitation", desc: "Structured exercises and education to improve breathing, stamina and daily activity." },
  { title: "ICU Respiratory Support", desc: "Advanced respiratory monitoring and breathing support for critically ill patients." },
  { title: "Non-Invasive Ventilation Support", desc: "Breathing assistance using BiPAP or similar devices without invasive ventilation." },
  { title: "Smoking Cessation Counselling", desc: "Medical guidance and support to help patients stop smoking." },
  { title: "Pre-operative Lung Fitness Evaluation", desc: "Assessment of lung health and breathing fitness before surgery." },
  { title: "Other services - Vaccination", desc: "Vaccination support as advised by the pulmonology team." },
];

const diagnostics = [
  "Chest X-ray",
  "CT scan",
  "Blood investigations",
  "Sputum test including culture, fungal culture, AFB smear and Gene Xpert",
  "Pulmonary function test including DLCO (Diffusion capacity)",
  "Oxygen saturation monitoring including 6 minute walk test",
  "Sleep study (levels 1 to 4)",
  "Bronchoscopy with TBNA and biopsy",
  "Pleuroscopy",
];

const journey = [
  { title: "Consultation with a pulmonologist", desc: "The patient meets the pulmonology specialist to discuss symptoms, history and breathing-related concerns." },
  { title: "Clinical examination and oxygen-level check", desc: "A clinical examination and oxygen-level check are completed to understand the severity and possible cause." },
  { title: "Required investigations", desc: "Tests such as chest X-ray, CT scan, sputum testing, PFT or sleep study may be advised where required." },
  { title: "Diagnosis and personalized treatment plan", desc: "The pulmonologist explains the diagnosis and creates a personalized treatment plan for the patient." },
  { title: "Follow-up and long-term breathing care", desc: "Long-term breathing care, medication review and respiratory support are planned for better outcomes." },
];

const faqs = [
  { q: "When should I consult a pulmonologist at Excelcare Hospital?", a: "You should consult a pulmonologist at Excelcare Hospital if you have persistent cough, wheezing, breathlessness, recurrent chest infections, low oxygen levels or an existing lung condition that needs specialist care." },
  { q: "Can asthma be managed at Excelcare Hospital?", a: "Yes. The Pulmonology team at Excelcare Hospital can help manage asthma through medical evaluation, prescribed treatment, inhaler guidance, trigger identification and regular follow-up." },
  { q: "How are asthma and COPD different?", a: "Asthma symptoms may vary over time and can be triggered by allergies, exercise, smoke or weather changes. COPD usually causes persistent breathing difficulty and is often linked to smoking or long-term exposure to lung irritants." },
  { q: "When should I seek emergency care for breathlessness?", a: "Visit Excelcare Hospital's Emergency Department immediately if breathlessness is sudden, severe or associated with chest pain, fainting, confusion, bluish lips or difficulty speaking." },
  { q: "How can I book an appointment with a pulmonologist at Excelcare Hospital?", a: "You can request an appointment through the Excelcare Hospital website or contact the patient-support team. The team will help you choose the appropriate pulmonologist and confirm your consultation." },
  { q: "Can a sleep study be booked directly at Excelcare Hospital?", a: "Yes. Sleep study evaluation can be requested for snoring, disturbed sleep, daytime tiredness or suspected sleep apnoea. The team can guide patients on the appropriate sleep study level, from level 1 to level 4, based on clinical need." },
];

function FadeIn({ children, delay = 0, style = {} }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity .6s ease ${delay}ms, transform .6s ease ${delay}ms`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function SectionTag({ children, light = false }) {
  return <div className={`pulmo-section-tag ${light ? "light" : ""}`}>{children}</div>;
}

function Hero() {
  return (
    <section className="pulmonology-hero">
      <video className="pulmonology-hero-bg-video" src={heroPulmonologyVideo} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" />
      <div className="pulmonology-hero-video-overlay" aria-hidden="true" />

      <div className="page-container hero-inner">
        <div className="hero-grid">
          <div>
            <SectionTag light>Pulmonology · Excelcare Hospital</SectionTag>
            <h1>Expert Lung<br />& Breathing<br /><span>Care</span></h1>
            <p>Expert care for lung and breathing conditions — from accurate diagnosis to personalised treatment and ongoing respiratory support at Excelcare Hospital.</p>

            <div className="hero-actions">
              <Link to="/book-appointment">Request an Appointment</Link>
              <a href="tel:08049058888" className="secondary">Call Hospital: 080 4905 8888</a>
            </div>

            <div className="stats-grid">
              {[["NABH", "Accredited"], ["24/7", "Emergency Care"], ["PFT", "Breathing Tests"], ["ICU", "Respiratory Support"]].map(([n, l]) => (
                <div key={l}>
                  <strong>{n}</strong>
                  <span>{l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Doctors() {
  return (
    <section className="pulmonology-doctors section-light">
      <div className="page-container">
        <div className="section-intro">
          <SectionTag>Doctor Associated with the Speciality</SectionTag>
          <h2>Consult an experienced pulmonologist at Excelcare Hospital</h2>
        </div>

        <div className="doctors-grid">
          <div className="doctor-image-wrap">
            <img src={drSumaImage} alt="Dr Suma Prasanna Kumar, Consultant Pulmonologist at Excelcare Hospital" />
            <div className="doctor-image-overlay">
              <strong>Dr Suma Prasanna Kumar</strong>
              <span>Consultant Pulmonologist and Medical Director</span>
            </div>
          </div>

          <div className="doctor-content">
            <SectionTag>Dr Suma Prasanna Kumar</SectionTag>
            <h3>UK-trained specialist in respiratory medicine, sleep medicine and critical care.</h3>
            <p>Dr Suma Prasanna Kumar is a Consultant Pulmonologist and Medical Director at Excelcare Hospital with 30 years of clinical experience. Her expertise includes asthma, COPD, pulmonary fibrosis, sleep-related breathing disorders and advanced respiratory care.</p>

            <div className="doctor-summary-grid">
              <div><strong>30 Years</strong><span>Clinical Experience</span></div>
              <div><strong>Mon–Sat</strong><span>10 AM–2 PM</span></div>
              <div><strong>UK Trained</strong><span>Respiratory Medicine</span></div>
            </div>

            <div className="doctor-actions">
              <Link to="/doctors/dr-suma-prasanna-kumar">View Full Profile</Link>
              <Link className="gold" to="/book-appointment?doctor=Dr%20Suma%20Prasanna%20Kumar">Request an Appointment</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Conditions() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? conditions : conditions.slice(0, 4);

  return (
    <section className="pulmonology-conditions section-soft">
      <div className="page-container">
        <div className="section-intro center">
          <SectionTag>Key Conditions Treated</SectionTag>
          <h2>Respiratory concerns evaluated and managed</h2>
          <p>The Pulmonology Department supports patients with both common and complex lung, chest and breathing-related conditions.</p>
        </div>

        <div className="conditions-grid">
          {visible.map((item, i) => (
            <FadeIn key={item.title} delay={i * 25}>
              <article className="condition-card">
                <span className="condition-number">{String(i + 1).padStart(2, "0")}</span>
                <strong>{item.title}</strong>
                <p>{item.desc}</p>
              </article>
            </FadeIn>
          ))}
        </div>

        <div className="center-button">
          <button onClick={() => setShowAll(v => !v)}>
            {showAll ? "Show fewer conditions" : `View all conditions (${conditions.length - 4} more)`}
          </button>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const [limit, setLimit] = useState(3);

  return (
    <section className="pulmonology-services section-light">
      <div className="page-container">
        <div className="section-intro center">
          <SectionTag>Services Available</SectionTag>
          <h2>Complete pulmonology support under one care pathway</h2>
        </div>

        <div className="services-showcase">
          <div className="services-image-panel">
            <img src={xRayImage} alt="Chest X-ray and pulmonology services at Excelcare Hospital" />
            <div className="services-image-overlay">
              <span>Integrated respiratory care</span>
              <strong>Evaluation, diagnostics and treatment in one pathway.</strong>
            </div>
          </div>

          <div className="services-list">
            {services.slice(0, limit).map((item, i) => (
              <article key={item.title} className="service-card">
                <span>{String(i + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="center-button">
          <button onClick={() => setLimit(limit < services.length ? services.length : 3)}>
            {limit < services.length ? `View all services (${services.length - 3} more)` : "Show fewer services"}
          </button>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [active, setActive] = useState(null);

  return (
    <section className="pulmonology-faq section-soft">
      <div className="page-container faq-grid">
        <div className="faq-left">
          <SectionTag>FAQs</SectionTag>
          <h2>Common questions about pulmonology care</h2>
          <p>Answers are provided for general information and do not replace an individual clinical assessment.</p>
          <img src={symptomsImage} alt="Pulmonology consultation and patient care" />
        </div>

        <div className="faq-list">
          {faqs.map((item, i) => (
            <div className="faq-item" key={item.q}>
              <button onClick={() => setActive(active === i ? null : i)}>
                <span>{item.q}</span>
                <strong>{active === i ? "−" : "+"}</strong>
              </button>
              {active === i && <p>{item.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Overview() {
  return (
    <section className="nested-section">
      <div className="nested-container overview-grid">
        <div>
          <SectionTag>Department Overview</SectionTag>
          <img className="overview-image" src={overviewPulmonologyImage} alt="Pulmonology department at Excelcare Hospital" />
        </div>

        <div>
          <h2>Specialist care for lung, chest and breathing-related conditions.</h2>
          <p>At Excelcare Hospital, patients receive expert care for lung and breathing conditions, from accurate diagnosis to personalised treatment and ongoing respiratory support.</p>
          <p>The department supports patients with common and complex respiratory concerns, including asthma, COPD, pulmonary fibrosis, bronchitis, chronic respiratory failure, lung infections including empyema, pleural effusion, pneumothorax, and sleep-related breathing disorders.</p>

          <div className="overview-stats">
            <div><strong>10+</strong><span>Conditions Treated</span></div>
            <div><strong>10+</strong><span>Specialist Services</span></div>
            <div><strong>24/7</strong><span>Emergency Care</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Feature() {
  return (
    <section className="nested-section">
      <div className="nested-container feature-grid">
        <img className="feature-image" src={respiratoryCareImage} alt="Pulmonology specialist providing respiratory care" />

        <div>
          <SectionTag>Advanced Respiratory Care</SectionTag>
          <h2>Clear diagnosis. Personalised treatment. Long-term breathing support.</h2>
          <p>The Pulmonology team helps patients understand their symptoms, complete the right investigations and receive a care plan that supports better breathing and quality of life.</p>

          <div className="mini-grid">
            {[["Asthma", "Trigger-based care planning"], ["COPD", "Long-term breathing support"], ["Sleep", "Sleep apnoea evaluation"], ["ICU", "Respiratory monitoring"]].map(([title, text]) => (
              <div key={title}><strong>{title}</strong><span>{text}</span></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Symptoms() {
  return (
    <section className="nested-section">
      <div className="nested-container symptoms-grid">
        <div className="symptoms-card">
          <SectionTag>Symptoms to Watch For</SectionTag>
          <h2>When should patients consult a pulmonologist?</h2>
          <p>If these symptoms are persistent, recurring or worsening, it may be time to consult the Pulmonology Department.</p>
          <Link to="/book-appointment">Consult Pulmonologist</Link>
          <img src={symptomsImage} alt="Pulmonology consultation at Excelcare Hospital" />
        </div>

        <div className="symptoms-list">
          {symptoms.map((item) => (
            <div key={item}><span /> <p>{item}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Diagnostics() {
  return (
    <section className="nested-section">
      <div className="nested-container diag-grid">
        <div>
          <SectionTag>Diagnostics & Facilities</SectionTag>
          <h2>Clinical support for accurate respiratory evaluation</h2>
          <p>Diagnostic and clinical support may include imaging, laboratory investigations, breathing tests, sleep evaluation and critical care support where required.</p>

          <div className="diag-tags">
            {diagnostics.map(item => <span key={item}>{item}</span>)}
          </div>
        </div>

        <img src={diagnosticsPulmonologyImage} alt="Pulmonology diagnostic support at Excelcare Hospital" />
      </div>
    </section>
  );
}

function PatientJourney() {
  const [active, setActive] = useState(0);

  return (
    <section className="nested-section journey-section">
      <div className="nested-container">
        <div className="section-intro center">
          <SectionTag>Patient Journey</SectionTag>
          <h2>A clear pathway from consultation to long-term breathing care</h2>
        </div>

        <div className="journey-grid">
          <div className="journey-buttons">
            {journey.map((item, i) => (
              <button className={active === i ? "active" : ""} key={item.title} onClick={() => setActive(i)}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {item.title}
              </button>
            ))}
          </div>

          <div className="journey-card">
            <span>{String(active + 1).padStart(2, "0")}</span>
            <h3>{journey[active].title}</h3>
            <p>{journey[active].desc}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Emergency() {
  return (
    <section className="nested-section emergency-section">
      <div className="nested-container">
        <div className="emergency-grid">
          <div>
            <SectionTag light>Emergency Note</SectionTag>
            <h2>Sudden severe breathlessness may need immediate emergency care.</h2>
            <p>Sudden severe breathlessness, chest pain, bluish lips, confusion or very low oxygen levels may need immediate emergency care. Visit the Emergency Department directly or call for ambulance support.</p>
          </div>
          <a href="tel:08049058888">080 4905 8888</a>
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="nested-section final-cta">
      <div className="nested-container">
        <h2>Need help with breathing, cough or sleep-related breathing concerns?</h2>
        <p>Book a consultation with Excelcare Hospital's Pulmonology team for evaluation and personalised care.</p>
        <div>
          <Link to="/book-appointment">Request an Appointment</Link>
          <Link className="outline" to="/contact">Contact Hospital</Link>
        </div>
      </div>
    </section>
  );
}

/* IMPORTANT:
   Each expanded panel is rendered INSIDE the same accordion item.
   So the description/content opens directly under the row clicked.
*/
function CompactMoreSections() {
  const [activeSection, setActiveSection] = useState(null);

  const sections = [
    { label: "Department Overview", content: <Overview /> },
    { label: "Respiratory Care", content: <Feature /> },
    { label: "When to Consult", content: <Symptoms /> },
    { label: "Diagnostics", content: <Diagnostics /> },
    { label: "Patient Journey", content: <PatientJourney /> },
    { label: "Emergency Support", content: <Emergency /> },
    { label: "Request a Consultation", content: <FinalCTA /> },
  ];

  return (
    <section className="pulmonology-more">
      <div className="page-container">
        <div className="pulmonology-more-heading">
          <h2>Helping you understand your lung health</h2>
          <p>Open a section for additional details without making the page unnecessarily long.</p>
        </div>

        <div className="pulmonology-more-accordion">
          {sections.map((section, index) => {
            const isActive = activeSection === index;

            return (
              <div className={`pulmonology-more-item ${isActive ? "active" : ""}`} key={section.label}>
                <button
                  type="button"
                  className="pulmonology-more-trigger"
                  aria-expanded={isActive}
                  onClick={() => setActiveSection(isActive ? null : index)}
                >
                  <span className="pulmonology-more-number">{String(index + 1).padStart(2, "0")}</span>
                  <span className="pulmonology-more-label">{section.label}</span>
                  <strong className="pulmonology-more-icon">{isActive ? "−" : "+"}</strong>
                </button>

                {isActive && (
                  <div className="pulmonology-more-panel">
                    {section.content}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function PulmonologyPage() {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@400;500;700;800;900&display=swap"
        rel="stylesheet"
      />

      <main className="pulmonology-page">
        <Hero />
        <Doctors />
        <Conditions />
        <Services />
        <FAQ />
        <CompactMoreSections />
      </main>

      <style>{`
        * { box-sizing: border-box; }

        .pulmonology-page {
          --body: 18px;
          --card-title: 19px;
          --support: 16px;
          --label: 14px;
          --button: 15.5px;

          width: 100%;
          overflow-x: hidden;
          background: #fff;
          color: ${T.primaryDark};
          font-family: "DM Sans", system-ui, sans-serif;
        }

        .page-container {
          width: min(1180px, calc(100% - 48px));
          margin: 0 auto;
        }

        .section-light { background: #fff; }
        .section-soft { background: #F3F9F8; }

        .pulmonology-page h1,
        .pulmonology-page h2,
        .pulmonology-page h3 {
          font-family: "DM Serif Display", Georgia, serif;
          font-weight: 400;
          color: ${T.primary};
          letter-spacing: -0.03em;
        }

        .pulmonology-page p {
          color: ${T.textBody};
          font-size: var(--body);
          line-height: 1.7;
          font-weight: 500;
        }

        .pulmonology-page button,
        .pulmonology-page a {
          font-family: inherit;
          font-size: var(--button);
        }

        .pulmo-section-tag {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin: 0 0 14px;
          color: ${T.primary};
          font-size: var(--label);
          font-weight: 900;
          letter-spacing: 1.35px;
          line-height: 1.3;
          text-transform: uppercase;
        }

        .pulmo-section-tag::before {
          content: "";
          width: 28px;
          height: 1px;
          background: currentColor;
          flex: 0 0 28px;
        }

        .pulmo-section-tag.light { color: #F1DCA8; }

        .section-intro {
          max-width: 860px;
          margin-bottom: 28px;
        }

        .section-intro.center {
          margin-left: auto;
          margin-right: auto;
          text-align: center;
        }

        .section-intro.center .pulmo-section-tag { justify-content: center; }

        .section-intro h2,
        .pulmonology-more-heading h2 {
          margin: 0 0 12px;
          font-size: clamp(30px, 3.2vw, 44px);
          line-height: 1.08;
        }

        /* HERO */
        .pulmonology-hero {
          position: relative;
          min-height: 650px;
          display: flex;
          align-items: center;
          overflow: hidden;
          background: #055B5C;
          isolation: isolate;
        }

        .pulmonology-hero-bg-video {
          position: absolute;
          inset: 0;
          z-index: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .pulmonology-hero-video-overlay {
          position: absolute;
          inset: 0;
          z-index: 1;
          background: linear-gradient(90deg, rgba(3,56,61,.97) 0%, rgba(5,91,92,.88) 46%, rgba(5,91,92,.32) 100%);
        }

        .hero-inner {
          position: relative;
          z-index: 2;
          padding: 72px 0 54px;
        }

        .hero-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 0;
          align-items: center;
        }

        .hero-grid h1 {
          margin: 0 0 20px;
          color: #fff;
          font-size: clamp(46px, 5.4vw, 70px);
          line-height: .98;
        }

        .hero-grid h1 span { color: ${T.gold}; }

        .hero-grid > div:first-child {
          max-width: 720px;
        }

        .hero-grid > div:first-child > p {
          max-width: 620px;
          margin: 0 0 28px;
          color: rgba(255,255,255,.88);
          font-size: 17px;
        }

        .hero-actions {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        .hero-actions a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 52px;
          padding: 0 28px;
          border-radius: 999px;
          background: #fff;
          color: ${T.primary};
          font-weight: 800;
          text-decoration: none;
        }

        .hero-actions a.secondary {
          background: rgba(255,255,255,.1);
          border: 1px solid rgba(255,255,255,.28);
          color: #fff;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 10px;
          margin-top: 34px;
        }

        .stats-grid > div {
          padding: 15px 10px;
          border: 1px solid rgba(255,255,255,.18);
          border-radius: 15px;
          background: rgba(255,255,255,.10);
          text-align: center;
          backdrop-filter: blur(8px);
        }

        .stats-grid strong {
          display: block;
          color: #fff;
          font-family: "DM Serif Display", Georgia, serif;
          font-size: 22px;
          font-weight: 400;
        }

        .stats-grid span {
          display: block;
          margin-top: 4px;
          color: rgba(255,255,255,.76);
          font-size: var(--label);
          line-height: 1.35;
        }

        /* MAIN SECTIONS */
        .pulmonology-doctors,
        .pulmonology-conditions,
        .pulmonology-services,
        .pulmonology-faq {
          padding: 64px 0;
          border-bottom: 1px solid ${T.border};
        }

        /* DOCTOR */
        .doctors-grid {
          display: grid;
          grid-template-columns: 290px minmax(0,1fr);
          gap: 34px;
          padding: 26px;
          border: 1px solid ${T.border};
          border-radius: 30px;
          background: #fff;
          box-shadow: 0 20px 50px rgba(13,129,130,.09);
        }

        .doctor-image-wrap {
          position: relative;
          height: 360px;
          overflow: hidden;
          border-radius: 22px 58px 22px 22px;
          background: ${T.softTeal};
        }

        .doctor-image-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center top;
        }

        .doctor-image-overlay {
          position: absolute;
          inset: auto 0 0;
          padding: 48px 18px 18px;
          background: linear-gradient(180deg, transparent, rgba(13,129,130,.98));
          color: #fff;
        }

        .doctor-image-overlay strong {
          display: block;
          font-family: "DM Serif Display", Georgia, serif;
          font-size: 24px;
          font-weight: 400;
        }

        .doctor-image-overlay span {
          display: block;
          margin-top: 6px;
          font-size: var(--support);
          line-height: 1.4;
        }

        .doctor-content {
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .doctor-content h3 {
          margin: 0 0 14px;
          font-size: clamp(28px, 3vw, 40px);
          line-height: 1.08;
        }

        .doctor-summary-grid {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 10px;
          margin: 8px 0 20px;
        }

        .doctor-summary-grid > div {
          padding: 14px;
          border: 1px solid ${T.border};
          border-radius: 14px;
          background: ${T.softTeal};
        }

        .doctor-summary-grid strong {
          display: block;
          font-family: "DM Serif Display", Georgia, serif;
          font-size: 21px;
          font-weight: 400;
        }

        .doctor-summary-grid span {
          display: block;
          margin-top: 4px;
          color: ${T.textBody};
          font-size: var(--label);
        }

        .doctor-actions {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .doctor-actions a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 50px;
          padding: 0 24px;
          border-radius: 999px;
          background: ${T.primary};
          color: #fff;
          text-decoration: none;
          font-weight: 800;
        }

        .doctor-actions a.gold { background: ${T.gold}; }

        /* CONDITIONS */
        .conditions-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0,1fr));
          gap: 14px;
        }

        .condition-card {
          position: relative;
          min-height: 180px;
          padding: 24px 22px;
          border-top: 3px solid ${T.gold};
          border-radius: 18px;
          background: linear-gradient(145deg,#0D8182,#096F71);
          color: #fff;
          box-shadow: 0 18px 38px rgba(13,129,130,.18);
        }

        .condition-number {
          position: absolute;
          top: 18px;
          right: 18px;
          color: #F1DCA8;
          font-family: "DM Serif Display", Georgia, serif;
          font-size: 18px;
        }

        .condition-card strong {
          display: block;
          padding-right: 34px;
          color: #fff;
          font-size: var(--card-title);
          line-height: 1.3;
        }

        .condition-card p {
          margin: 10px 0 0;
          color: rgba(255,255,255,.84);
          font-size: var(--support);
          line-height: 1.55;
        }

        .center-button {
          display: flex;
          justify-content: center;
          margin-top: 24px;
        }

        .center-button button {
          min-height: 48px;
          padding: 0 24px;
          border: 0;
          border-radius: 999px;
          background: ${T.primary};
          color: #fff;
          font-weight: 800;
          cursor: pointer;
        }

        /* SERVICES */
        .services-showcase {
          display: grid;
          grid-template-columns: minmax(300px,.82fr) minmax(0,1.18fr);
          gap: 22px;
          align-items: start;
        }

        .services-image-panel {
          position: sticky;
          top: 100px;
          height: 420px;
          overflow: hidden;
          border-radius: 24px;
          background: ${T.primary};
          box-shadow: 0 20px 46px rgba(13,129,130,.18);
        }

        .services-image-panel img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .services-image-panel::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg,rgba(13,129,130,.02) 30%,rgba(13,129,130,.92) 100%);
        }

        .services-image-overlay {
          position: absolute;
          z-index: 1;
          right: 18px;
          bottom: 18px;
          left: 18px;
          padding: 18px;
          border-radius: 16px;
          background: rgba(13,129,130,.74);
        }

        .services-image-overlay span,
        .services-image-overlay strong {
          display: block;
          color: #fff;
        }

        .services-image-overlay span {
          margin-bottom: 6px;
          font-size: var(--label);
          font-weight: 900;
          text-transform: uppercase;
        }

        .services-image-overlay strong {
          font-size: var(--card-title);
          line-height: 1.35;
        }

        .services-list {
          display: grid;
          gap: 12px;
        }

        .service-card {
          padding: 20px 22px;
          border: 1px solid ${T.border};
          border-left: 4px solid ${T.primary};
          border-radius: 16px;
          background: #fff;
          box-shadow: 0 10px 30px rgba(13,129,130,.07);
        }

        .service-card > span {
          display: inline-grid;
          min-width: 36px;
          min-height: 28px;
          place-items: center;
          margin-bottom: 8px;
          border-radius: 999px;
          background: rgba(215,181,109,.16);
          color: #A77B24;
          font-size: var(--label);
          font-weight: 900;
        }

        .service-card h3 {
          margin: 0 0 6px;
          font-size: var(--card-title);
          line-height: 1.3;
        }

        .service-card p {
          margin: 0;
          font-size: var(--support);
          line-height: 1.55;
        }

        /* FAQ */
        .faq-grid {
          display: grid;
          grid-template-columns: minmax(260px,.68fr) minmax(0,1.32fr);
          gap: 34px;
          align-items: start;
        }

        .faq-left {
          position: sticky;
          top: 100px;
        }

        .faq-left h2 {
          margin: 0 0 14px;
          font-size: clamp(30px,3vw,42px);
          line-height: 1.08;
        }

        .faq-left img {
          width: 100%;
          height: 180px;
          object-fit: cover;
          border-radius: 18px;
        }

        .faq-list {
          display: grid;
          gap: 10px;
        }

        .faq-item {
          overflow: hidden;
          border: 1px solid ${T.border};
          border-radius: 16px;
          background: #fff;
        }

        .faq-item button {
          display: grid;
          grid-template-columns: minmax(0,1fr) 34px;
          align-items: center;
          gap: 14px;
          width: 100%;
          min-height: 64px;
          padding: 15px 16px;
          border: 0;
          background: transparent;
          color: ${T.primary};
          font-size: var(--card-title);
          font-weight: 800;
          text-align: left;
          cursor: pointer;
        }

        .faq-item button strong {
          display: grid;
          width: 32px;
          height: 32px;
          place-items: center;
          border-radius: 50%;
          background: ${T.softTeal};
        }

        .faq-item p {
          margin: 0;
          padding: 0 16px 18px;
          font-size: var(--body);
        }

        /* MORE / INLINE ACCORDION */
        .pulmonology-more {
          padding: 54px 0 64px;
          background: #fff;
        }

        .pulmonology-more-heading {
          max-width: 720px;
          margin: 0 auto 26px;
          text-align: center;
        }

        .pulmonology-more-heading p {
          margin: 0;
        }

        .pulmonology-more-accordion {
          display: grid;
          gap: 10px;
        }

        .pulmonology-more-item {
          width: 100%;
        }

        .pulmonology-more-trigger {
          display: grid;
          grid-template-columns: 42px minmax(0,1fr) 38px;
          align-items: center;
          gap: 14px;
          width: 100%;
          min-height: 68px;
          padding: 11px 14px;
          border: 1px solid ${T.border};
          border-left: 3px solid ${T.gold};
          border-radius: 16px;
          background: #fff;
          color: ${T.primary};
          font-size: var(--card-title);
          font-weight: 800;
          text-align: left;
          cursor: pointer;
          box-shadow: 0 8px 24px rgba(13,129,130,.07);
        }

        .pulmonology-more-number {
          display: grid;
          width: 40px;
          height: 40px;
          place-items: center;
          border-radius: 11px;
          background: ${T.softTeal};
          color: ${T.primary};
          font-size: var(--label);
          font-weight: 900;
        }

        .pulmonology-more-icon {
          display: grid;
          width: 38px;
          height: 38px;
          place-items: center;
          border-radius: 50%;
          background: ${T.softTeal};
          color: ${T.primary};
          font-size: 22px;
        }

        .pulmonology-more-item.active .pulmonology-more-trigger {
          border-color: ${T.primary};
          border-left-color: ${T.gold};
          border-bottom-left-radius: 0;
          border-bottom-right-radius: 0;
          background: ${T.primary};
          color: #fff;
        }

        .pulmonology-more-item.active .pulmonology-more-number,
        .pulmonology-more-item.active .pulmonology-more-icon {
          background: rgba(255,255,255,.16);
          color: #fff;
        }

        .pulmonology-more-panel {
          margin-top: -1px;
          overflow: hidden;
          border: 1px solid ${T.border};
          border-top: 0;
          border-radius: 0 0 20px 20px;
          background: #fff;
          box-shadow: 0 14px 34px rgba(13,129,130,.08);
        }

        /* NESTED SECTIONS */
        .nested-section {
          padding: 42px 0;
          background: #fff;
        }

        .nested-container {
          width: min(1080px, calc(100% - 40px));
          margin: 0 auto;
        }

        .overview-grid,
        .feature-grid,
        .symptoms-grid,
        .diag-grid,
        .journey-grid,
        .emergency-grid {
          display: grid;
          gap: 34px;
          align-items: center;
        }

        .overview-grid { grid-template-columns: 290px 1fr; }
        .feature-grid { grid-template-columns: .9fr 1.1fr; }
        .symptoms-grid { grid-template-columns: .85fr 1.15fr; align-items: start; }
        .diag-grid { grid-template-columns: 1fr .9fr; }
        .journey-grid { grid-template-columns: .9fr 1.1fr; }
        .emergency-grid { grid-template-columns: 1fr auto; }

        .nested-section h2 {
          margin: 0 0 16px;
          font-size: clamp(30px,3vw,42px);
          line-height: 1.08;
        }

        .nested-section h3 {
          margin: 0 0 14px;
          font-size: clamp(24px,2.5vw,34px);
          line-height: 1.15;
        }

        .overview-image,
        .feature-image,
        .diag-grid > img {
          width: 100%;
          object-fit: cover;
          border-radius: 24px;
        }

        .overview-image { height: 240px; }
        .feature-image { height: 430px; }
        .diag-grid > img { height: 380px; }

        .overview-stats,
        .mini-grid {
          display: grid;
          gap: 10px;
          margin-top: 20px;
        }

        .overview-stats { grid-template-columns: repeat(3,1fr); }
        .mini-grid { grid-template-columns: repeat(2,1fr); }

        .overview-stats > div,
        .mini-grid > div {
          padding: 14px;
          border: 1px solid ${T.border};
          border-radius: 14px;
          background: ${T.softTeal};
        }

        .overview-stats strong,
        .mini-grid strong {
          display: block;
          color: ${T.primary};
          font-family: "DM Serif Display", Georgia, serif;
          font-size: var(--card-title);
          font-weight: 400;
        }

        .overview-stats span,
        .mini-grid span {
          display: block;
          margin-top: 4px;
          color: ${T.textBody};
          font-size: var(--support);
          line-height: 1.5;
        }

        .symptoms-card {
          padding: 26px;
          border: 1px solid ${T.border};
          border-radius: 26px;
          background: ${T.softTeal};
        }

        .symptoms-card > a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 50px;
          padding: 0 22px;
          border-radius: 999px;
          background: ${T.primary};
          color: #fff;
          text-decoration: none;
          font-weight: 800;
        }

        .symptoms-card img {
          width: 100%;
          height: 220px;
          margin-top: 24px;
          object-fit: cover;
          border-radius: 20px;
        }

        .symptoms-list {
          display: grid;
          gap: 10px;
        }

        .symptoms-list > div {
          display: grid;
          grid-template-columns: 10px 1fr;
          gap: 12px;
          align-items: start;
          padding: 16px;
          border: 1px solid ${T.border};
          border-radius: 16px;
          background: ${T.offWhite};
        }

        .symptoms-list > div > span {
          width: 8px;
          height: 8px;
          margin-top: 9px;
          border-radius: 50%;
          background: ${T.primary};
        }

        .symptoms-list p { margin: 0; }

        .diag-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
        }

        .diag-tags span {
          padding: 10px 14px;
          border: 1px solid ${T.border};
          border-radius: 999px;
          background: #fff;
          color: ${T.primary};
          font-size: var(--support);
          font-weight: 700;
        }

        .journey-section { background: ${T.offWhite}; }

        .journey-buttons {
          display: grid;
          gap: 9px;
        }

        .journey-buttons button {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          min-height: 62px;
          padding: 14px 16px;
          border: 1px solid ${T.border};
          border-radius: 15px;
          background: #fff;
          color: ${T.primary};
          font-size: var(--card-title);
          font-weight: 800;
          text-align: left;
          cursor: pointer;
        }

        .journey-buttons button.active {
          background: ${T.primary};
          color: #fff;
        }

        .journey-buttons button span {
          display: grid;
          width: 32px;
          height: 32px;
          place-items: center;
          border-radius: 50%;
          background: ${T.softTeal};
          color: ${T.primary};
          font-size: var(--label);
        }

        .journey-buttons button.active span {
          background: rgba(255,255,255,.18);
          color: #fff;
        }

        .journey-card {
          padding: 34px;
          border-radius: 24px;
          background: ${T.softTeal};
        }

        .journey-card > span {
          display: block;
          margin-bottom: 14px;
          color: ${T.primary};
          font-family: "DM Serif Display", Georgia, serif;
          font-size: 42px;
        }

        .emergency-section {
          background: linear-gradient(135deg,#0D8182,#178F90);
        }

        .emergency-grid {
          padding: 28px;
          border: 1px solid rgba(255,255,255,.22);
          border-radius: 24px;
          background: rgba(255,255,255,.10);
        }

        .emergency-grid h2,
        .emergency-grid p {
          color: #fff;
        }

        .emergency-grid > a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 58px;
          padding: 0 22px;
          border-radius: 999px;
          background: #fff;
          color: ${T.emergencyRed};
          text-decoration: none;
          font-weight: 900;
          white-space: nowrap;
        }

        .final-cta {
          text-align: center;
          background: linear-gradient(135deg,#E8F5F3,#fff);
        }

        .final-cta .nested-container {
          max-width: 760px;
        }

        .final-cta > div > div:last-child {
          display: flex;
          justify-content: center;
          gap: 10px;
          flex-wrap: wrap;
        }

        .final-cta a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 50px;
          padding: 0 24px;
          border-radius: 999px;
          background: ${T.primary};
          color: #fff;
          text-decoration: none;
          font-weight: 800;
        }

        .final-cta a.outline {
          border: 1px solid ${T.border};
          background: #fff;
          color: ${T.primary};
        }

        @media (max-width: 1024px) {
          .hero-grid,
          .doctors-grid,
          .faq-grid,
          .overview-grid,
          .feature-grid,
          .symptoms-grid,
          .diag-grid,
          .journey-grid,
          .emergency-grid {
            grid-template-columns: 1fr;
          }

          .conditions-grid {
            grid-template-columns: repeat(2, minmax(0,1fr));
          }

          .services-showcase {
            grid-template-columns: 1fr;
          }

          .services-image-panel {
            position: relative;
            top: auto;
            height: 330px;
          }

          .faq-left { position: static; }
        }

        @media (max-width: 767px) {
          .pulmonology-page {
            --body: 17px;
            --card-title: 18px;
            --support: 15.5px;
            --label: 13.5px;
            --button: 15px;
          }

          .page-container {
            width: calc(100% - 28px);
          }

          .pulmonology-hero {
            min-height: 500px;
          }

          .hero-inner {
            padding: 54px 0 40px;
          }

          .hero-grid h1 {
            font-size: 42px;
          }

          .hero-grid > div:first-child > p {
            font-size: 17px;
          }

          .hero-actions {
            display: grid;
            grid-template-columns: repeat(2, minmax(0,1fr));
            gap: 8px;
          }

          .hero-actions a {
            min-width: 0;
            min-height: 48px;
            padding: 8px;
            text-align: center;
          }

          .stats-grid { display: none; }

          .pulmonology-doctors,
          .pulmonology-conditions,
          .pulmonology-services,
          .pulmonology-faq {
            padding: 44px 0;
          }

          .doctors-grid {
            grid-template-columns: 1fr;
            padding: 12px;
          }

          .doctor-image-wrap {
            height: 310px;
            border-radius: 18px;
          }

          .doctor-content p,
          .doctor-summary-grid {
            display: none;
          }

          .doctor-content h3 {
            font-size: 29px;
          }

          .doctor-actions {
            display: grid;
            grid-template-columns: 1fr;
          }

          .doctor-actions a {
            width: 100%;
            min-height: 52px;
          }

          .conditions-grid {
            grid-template-columns: repeat(2, minmax(0,1fr));
            gap: 8px;
          }

          .condition-card {
            min-height: 96px;
            padding: 16px 14px;
            display: flex;
            align-items: flex-end;
          }

          .condition-card strong {
            font-size: 18px;
          }

          .condition-card p {
            display: none;
          }

          .condition-number {
            top: 12px;
            right: 12px;
            font-size: 14px;
          }

          .services-image-panel {
            height: 240px;
          }

          .service-card {
            padding: 18px;
          }

          .faq-left p,
          .faq-left img {
            display: none;
          }

          .faq-item button {
            min-height: 68px;
            font-size: 18px;
          }

          .pulmonology-more {
            padding: 42px 0 48px;
          }

          .pulmonology-more-heading h2 {
            font-size: 30px;
          }

          .pulmonology-more-heading p {
            font-size: 17px;
          }

          .pulmonology-more-trigger {
            grid-template-columns: 36px minmax(0,1fr) 36px;
            gap: 12px;
            min-height: 70px;
            padding: 10px 12px;
            font-size: 18px;
          }

          .pulmonology-more-number,
          .pulmonology-more-icon {
            width: 36px;
            height: 36px;
          }

          .nested-section {
            padding: 30px 0;
          }

          .nested-container {
            width: calc(100% - 22px);
          }

          .nested-section h2 {
            font-size: 29px;
          }

          .nested-section h3 {
            font-size: 24px;
          }

          .overview-image,
          .feature-image,
          .diag-grid > img {
            height: 250px;
          }

          .overview-stats,
          .mini-grid {
            grid-template-columns: 1fr;
          }

          .symptoms-card {
            padding: 20px;
          }

          .symptoms-card > a,
          .emergency-grid > a,
          .final-cta a {
            width: 100%;
          }

          .journey-buttons button {
            min-height: 64px;
            font-size: 18px;
          }

          .journey-card {
            padding: 24px;
          }

          .emergency-grid {
            padding: 22px;
          }

          .final-cta > div > div:last-child {
            display: grid;
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 390px) {
          .page-container {
            width: calc(100% - 22px);
          }

          .hero-grid h1 {
            font-size: 38px;
          }

          .hero-actions a {
            font-size: 14px;
          }

          .condition-card strong {
            font-size: 17px;
          }

          .pulmonology-more-trigger {
            grid-template-columns: 34px minmax(0,1fr) 34px;
            gap: 10px;
            font-size: 17px;
          }

          .pulmonology-more-number,
          .pulmonology-more-icon {
            width: 34px;
            height: 34px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .pulmonology-page *,
          .pulmonology-page *::before,
          .pulmonology-page *::after {
            animation-duration: .01ms !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      <ContactFooter />
    </>
  );
}
