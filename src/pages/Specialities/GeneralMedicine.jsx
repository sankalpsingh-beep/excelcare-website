import { useEffect, useRef, useState } from "react";
import ContactFooter from "../../components/home/ContactFooter";
import heroVideo from "../../assets/images/Specialities/general-medicine/hero.mp4";
import consultationImage from "../../assets/images/Specialities/general-medicine/general-medicine-consultation.jpg";
import monitoringImage from "../../assets/images/Specialities/general-medicine/general-medicine-monitoring.jpg";
import diagnosticsImage from "../../assets/images/Specialities/general-medicine/general-medicine-diagnostics.jpg";
import doctorImage from "../../assets/images/Doctors/New folder/Dr Sangeetha G B General Medicine.png";

const C = {
  teal: "#0D8182",
  tealDark: "#08696A",
  tealDeep: "#055B5C",
  gold: "#d7b56d",
  goldHover: "#c5a158",
  paper: "#F7FBFA",
  white: "#ffffff",
  text: "#03383D",
  muted: "#4A6B67",
  border: "rgba(13,129,130,0.16)",
  goldSoft: "rgba(215,181,109,0.18)",
  tealSoft: "#E8F5F3",
  shadow: "0 30px 90px rgba(13,129,130,0.16)",
  serif: '"DM Serif Display","Playfair Display",Georgia,serif',
  sans: '"DM Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif',
};

const conditions = [
  ["Fever and Infections", "Diagnosis and treatment of common infections and fever-related illnesses."],
  ["Diabetes and High Blood Pressure", "Management of chronic conditions to prevent complications."],
  ["Thyroid Disorders", "Evaluation and treatment of overactive or underactive thyroid conditions."],
  ["Anaemia and Nutritional Deficiencies", "Diagnosis and correction of blood and nutrient deficiencies."],
  ["Digestive Complaints", "Care for conditions affecting the stomach and digestive system."],
  ["Respiratory Infections", "Treatment of infections affecting the lungs and airways."],
  ["Joint Pain and General Weakness", "Assessment and management of musculoskeletal pain and fatigue."],
  ["Multiple Medical Conditions Requiring Coordinated Care", "Comprehensive care for patients with complex health needs."],
  ["Medical Management of Heart Disease", "Medical management of heart failure and valvular diseases."],
];

const symptoms = [
  ["Persistent Fever", "A fever that continues for several days without improvement."],
  ["Unexplained Tiredness or Weakness", "Ongoing fatigue or lack of energy without a clear cause."],
  ["Loss of Appetite or Weight", "Reduced appetite or unexpected weight loss that needs evaluation."],
  ["Dizziness or Fainting", "Episodes of light-headedness, dizziness or loss of consciousness."],
  ["Chest Discomfort or Breathlessness", "Symptoms that may indicate heart, lung or other medical conditions."],
  ["Abdominal Pain", "Persistent or recurring pain in the stomach or abdominal area."],
  ["Frequent Headaches", "Recurring headaches that affect daily activities or quality of life."],
  ["Swelling of the Feet", "Fluid build-up causing swelling in the feet, ankles or lower legs."],
  ["Cough, Cold or Wheeze", "Respiratory symptoms that persist, recur or affect breathing."],
  ["Weight Gain", "Unexpected or progressive weight gain that may need medical evaluation."],
  ["Obesity", "Support for weight-related health concerns and associated medical risks."],
  ["Uncontrolled Blood Sugar", "Persistently high or fluctuating blood sugar requiring medical review."],
  ["Blood Pressure Concerns", "Evaluation and ongoing management of high or unstable blood pressure."],
  ["Thyroid Issues", "Symptoms or test results that may indicate an overactive or underactive thyroid."],
];

const services = [
  ["Comprehensive Medical Consultation", "Detailed assessment of symptoms, medical history and overall health."],
  ["Acute Illness Management", "Management of fever, diarrhoea, respiratory illness and other short-term conditions."],
  ["Diabetes, Hypertension, Thyroid and Obesity Care", "Ongoing medical management and monitoring of common chronic conditions."],
  ["Preventive Health Checks", "Risk assessment and screening to identify health concerns early."],
  ["Medication Review and Long-term Monitoring", "Safe review of current medicines and ongoing disease monitoring."],
  ["Pre-operative Medical Evaluation", "Medical fitness assessment and optimisation before planned surgery."],
  ["Coordination with Other Speciality Departments", "Referral and collaboration with other departments whenever specialist input is required."],
];

const diagnostics = [
  "Blood and urine investigations",
  "ECG",
  "X-ray and ultrasound",
  "Bone density testing",
  "Blood pressure and blood glucose monitoring",
  "Thyroid, liver and kidney function tests",
  "Additional investigations based on clinical need",
];

const faqs = [
  ["What conditions does a General Physician treat?", "A General Physician evaluates and manages a wide range of adult health concerns, including fever, infections, diabetes, blood pressure, thyroid problems and unexplained symptoms."],
  ["When should I visit General Medicine instead of a specialist?", "General Medicine is a suitable first point of consultation when the cause of symptoms is unclear or when several health concerns need to be assessed together."],
  ["Can the department manage long-term conditions?", "Yes. The team can monitor and manage chronic conditions and coordinate referrals when specialist input is required."],
  ["Do I need to bring previous reports?", "Please carry previous prescriptions, test reports and a list of current medicines whenever available."],
];

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ children, className = "", delay = 0 }) {
  const [ref, visible] = useReveal();
  return (
    <div ref={ref} className={className} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(24px)",
      transition: `opacity .7s ease ${delay}ms, transform .7s ease ${delay}ms`,
    }}>
      {children}
    </div>
  );
}

function Eyebrow({ children, light = false }) {
  return <span className={`gm-eyebrow ${light ? "light" : ""}`}>{children}</span>;
}

function GeneralMedicineHero() {
  return (
    <section className="gm-hero">
      <video className="gm-hero-video" autoPlay muted loop playsInline preload="metadata" disablePictureInPicture controlsList="nodownload noplaybackrate nofullscreen" aria-label="Excelcare General Medicine care">
        <source src={heroVideo} type="video/mp4" />
      </video>
      <div className="gm-hero-shade" />
      <div className="gm-wrap gm-hero-grid">
        <Reveal className="gm-hero-copy">
          <Eyebrow light>General Medicine · Excelcare Hospital</Eyebrow>
          <h1>Comprehensive General Medicine Care at <em>ExcelCare.</em></h1>
          <p>At ExcelCare, our General Medicine specialists provide expert diagnosis, treatment and preventive care for a wide range of acute and chronic health conditions, ensuring personalised care for patients of all ages.</p>
          <div className="gm-actions">
            <a className="gm-btn gm-btn-gold" href="/book-appointment">Request an Appointment</a>
            <a className="gm-btn gm-btn-glass" href="tel:08049058888">Call 080 4905 8888</a>
          </div>
        </Reveal>
        <Reveal delay={120} className="gm-hero-card">
          <span>General Medicine</span>
          <strong>With four years of experience, Dr Sangeetha G B is dedicated to delivering comprehensive medical care. She focuses on accurate diagnosis, evidence-based treatment and preventive healthcare, providing personalised care with empathy and integrity.

</strong>
          <div className="gm-hero-card-list">
            <small>01</small><p>Acute illness evaluation</p>
            <small>02</small><p>Chronic disease management</p>
            <small>03</small><p>Preventive screening</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Overview() {
  return (
    <section className="gm-overview gm-overview-image-only" aria-label="General Medicine consultation">
      <div className="gm-wrap">
        <Reveal className="gm-overview-media">
          <img src={consultationImage} alt="Doctor consulting with a patient" />
          <div className="gm-image-note">Thoughtful evaluation.<br />Personalised care.</div>
        </Reveal>
      </div>
    </section>
  );
}

function Conditions() {
  return (
    <section className="gm-conditions">
      <div className="gm-wrap">
        <Reveal className="gm-section-intro gm-section-intro-light">
          <div><Eyebrow light>Conditions Treated</Eyebrow><h2>Care for everyday concerns and <em>complex medical needs.</em></h2></div>
          <p>Evidence-led care focused on the whole person, not just an isolated symptom.</p>
        </Reveal>
        <div className="gm-condition-mosaic">
          {conditions.map(([title, body], index) => (
            <Reveal key={title} delay={(index % 4) * 55} className={`gm-condition-card gm-condition-${index + 1}`}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Symptoms() {
  return (
    <section className="gm-symptoms">
      <div className="gm-wrap">
        <Reveal className="gm-symptoms-head">
          <div>
            <Eyebrow light>Symptoms to Watch</Eyebrow>
            <h2>Know when your body needs <em>timely medical attention.</em></h2>
          </div>
          <p>Persistent, recurring or unexplained symptoms deserve a careful clinical review. Early assessment can help identify the cause and prevent avoidable complications.</p>
        </Reveal>

        <div className="gm-symptoms-feature">
          <Reveal className="gm-symptom-visual">
            <img src={monitoringImage} alt="Routine health monitoring by a physician" />
            <div className="gm-symptom-visual-overlay" />
            <div className="gm-symptom-visual-copy">
              <span>Early assessment matters</span>
              <strong>Do not ignore symptoms that persist or disrupt daily life.</strong>
              <a href="/book-appointment">Book a medical review</a>
            </div>
          </Reveal>

          <div className="gm-symptom-list-new">
            {symptoms.map(([title, body], index) => (
              <Reveal key={title} delay={(index % 3) * 45} className="gm-symptom-row-new">
                <span className="gm-symptom-no">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="gm-services">
      <div className="gm-wrap gm-services-shell">
        <Reveal className="gm-services-visual">
          <div
            className="gm-services-bg"
            style={{ backgroundImage: `url(${consultationImage})` }}
            aria-hidden="true"
          />
          <div className="gm-services-visual-shade" />
          <div className="gm-services-title">
            <Eyebrow light>Available Treatments & Services</Eyebrow>
            <h2>Care designed around your <em>complete health.</em></h2>
            <p>From initial evaluation to continuous monitoring, every service supports a clear and coordinated care journey.</p>
            <div className="gm-services-points">
              <span>Comprehensive care</span>
              <span>Evidence-led approach</span>
              <span>Patient-centred support</span>
            </div>
          </div>
        </Reveal>

        <div className="gm-service-grid-new">
          {services.map(([title, body], index) => (
            <Reveal key={title} delay={(index % 3) * 55} className="gm-service-card-new">
              <span className="gm-service-no">{String(index + 1).padStart(2, "0")}</span>
              <div className="gm-service-copy">
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Diagnostics() {
  return (
    <section className="gm-diagnostics">
      <div className="gm-wrap gm-diagnostics-card">
        <Reveal className="gm-diagnostics-copy">
          <Eyebrow light>Diagnostic Facilities</Eyebrow>
          <h2>Clear answers begin with <em>accurate investigation.</em></h2>
          <div className="gm-diagnostic-grid">
            {diagnostics.map((item, index) => <div key={item}><span>{String(index + 1).padStart(2, "0")}</span><p>{item}</p></div>)}
          </div>
        </Reveal>
        <Reveal delay={100} className="gm-diagnostics-image"><img src={diagnosticsImage} alt="Diagnostic investigation in a clinical setting" /></Reveal>
      </div>
    </section>
  );
}

function Doctors() {
  return (
    <section className="gm-doctors">
      <div className="gm-wrap gm-doctor-panel">
        <Reveal className="gm-doctor-image">
          <img
            src={doctorImage}
            alt="Dr Sangeetha G B, General Medicine consultant at Excelcare Hospital"
          />
        </Reveal>

        <div className="gm-doctor-info">
          <Reveal className="gm-doctor-copy">
            <Eyebrow>Doctor Associated with the Speciality</Eyebrow>

            <h2>Dr Sangeetha G B</h2>

            <span className="gm-doctor-role">General Medicine Consultant</span>

            <p className="gm-doctor-summary">
              MBBS, MD (General Medicine). 4 years of clinical experience in
              comprehensive adult medical care, chronic disease management and
              preventive healthcare.
            </p>

            <div className="gm-doctor-actions">
              <a
                className="gm-btn gm-btn-profile"
                href="/doctors/dr-sangeetha-g-b"
              >
                View Doctor Profile
              </a>

              <a
                className="gm-btn gm-btn-gold"
                href="/book-appointment?doctor=Dr%20Sangeetha%20G%20B"
              >
                Request an Appointment
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function FAQs() {
  const [open, setOpen] = useState(-1);
  return (
    <section className="gm-faq-section">
      <div className="gm-wrap gm-faq-grid">
        <Reveal className="gm-faq-heading"><Eyebrow>Frequently Asked Questions</Eyebrow><h2>Helpful answers before <em>your consultation.</em></h2><p>Everything you need to prepare for a smooth and informed visit.</p></Reveal>
        <div className="gm-faq-list">
          {faqs.map(([question, answer], index) => (
            <div className={`gm-faq ${open === index ? "open" : ""}`} key={question}>
              <button type="button" onClick={() => setOpen(open === index ? -1 : index)} aria-expanded={open === index}><span>{question}</span><b>{open === index ? "−" : "+"}</b></button>
              {open === index && <p>{answer}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function GeneralMedicine() {
  const [openInfoSection, setOpenInfoSection] = useState(null);

  useEffect(() => {
    document.title = "General Medicine | Excelcare Hospital";
  }, []);

  const toggleInfoSection = (section) => {
    setOpenInfoSection((current) => (current === section ? null : section));
  };

  return (
    <>
      <main className="gm-page">
        <GeneralMedicineHero />
        <Doctors />
        <Conditions />
        <Services />
        <FAQs />

        <section className="gm-more-info">
          <div className="gm-wrap">
            <Reveal className="gm-more-info-head">
              <Eyebrow>More Information</Eyebrow>
              <h2>Explore additional care details.</h2>
              <p>
                Open only the section you need. This keeps the main page shorter
                while preserving important information.
              </p>
            </Reveal>

            <div className="gm-more-info-accordion">
              <div className={`gm-more-info-item ${openInfoSection === "symptoms" ? "active" : ""}`}>
                <button
                  type="button"
                  className={openInfoSection === "symptoms" ? "active" : ""}
                  onClick={() => toggleInfoSection("symptoms")}
                  aria-expanded={openInfoSection === "symptoms"}
                >
                  <span>Symptoms to Watch</span>
                  <b>{openInfoSection === "symptoms" ? "−" : "+"}</b>
                </button>

                {openInfoSection === "symptoms" && (
                  <div className="gm-more-info-inline-panel">
                    <Symptoms />
                  </div>
                )}
              </div>

              <div className={`gm-more-info-item ${openInfoSection === "diagnostics" ? "active" : ""}`}>
                <button
                  type="button"
                  className={openInfoSection === "diagnostics" ? "active" : ""}
                  onClick={() => toggleInfoSection("diagnostics")}
                  aria-expanded={openInfoSection === "diagnostics"}
                >
                  <span>Diagnostic Facilities</span>
                  <b>{openInfoSection === "diagnostics" ? "−" : "+"}</b>
                </button>

                {openInfoSection === "diagnostics" && (
                  <div className="gm-more-info-inline-panel">
                    <Diagnostics />
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="gm-final-cta">
          <div className="gm-wrap gm-final-inner">
            <div><Eyebrow light>Excelcare General Medicine</Eyebrow><h2>Start with the right medical assessment.</h2><p>Book a consultation for persistent symptoms, chronic disease care or a preventive health review.</p></div>
            <div className="gm-actions"><a className="gm-btn gm-btn-gold" href="/book-appointment">Book an Appointment</a><a className="gm-btn gm-btn-glass" href="tel:08049058888">Call Hospital</a></div>
          </div>
        </section>
      </main>

      <style>{`
        :root{--gm-teal:${C.teal};--gm-teal-dark:${C.tealDark};--gm-teal-deep:${C.tealDeep};--gm-gold:${C.gold};--gm-gold-hover:${C.goldHover};--gm-paper:${C.paper};--gm-white:${C.white};--gm-text:${C.text};--gm-muted:${C.muted};--gm-border:${C.border};--gm-gold-soft:${C.goldSoft};--gm-teal-soft:${C.tealSoft};--gm-shadow:${C.shadow};--gm-serif:${C.serif};--gm-sans:${C.sans};}
        .gm-page,.gm-page *{box-sizing:border-box}.gm-page{margin:0;overflow:hidden;color:var(--gm-text);background:var(--gm-white);font-family:var(--gm-sans)}.gm-wrap{width:min(1180px,calc(100% - 48px));margin:0 auto}.gm-eyebrow{display:inline-flex;align-items:center;gap:10px;margin-bottom:16px;color:var(--gm-teal);font-size:11px;font-weight:800;letter-spacing:1.8px;text-transform:uppercase}.gm-eyebrow:before{content:"";width:28px;height:1px;background:currentColor}.gm-eyebrow.light{color:#f5dfad}.gm-page h1,.gm-page h2,.gm-page h3{font-family:var(--gm-serif);font-weight:400}.gm-page h2{margin:0;color:var(--gm-teal-deep);font-size:clamp(36px,4.6vw,62px);line-height:1.04;letter-spacing:-.5px}.gm-page h1 em,.gm-page h2 em{color:var(--gm-gold);font-weight:400}.gm-lead{margin:24px 0 0;color:var(--gm-muted);font-size:17px;line-height:1.8}.gm-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:30px}.gm-btn{min-height:52px;padding:0 24px;display:inline-flex;align-items:center;justify-content:center;border:1px solid transparent;border-radius:4px;text-decoration:none;font-size:12px;font-weight:800;letter-spacing:.5px;transition:.25s ease}.gm-btn:hover{transform:translateY(-2px)}.gm-btn-gold{color:var(--gm-text);background:var(--gm-gold)}.gm-btn-gold:hover{background:var(--gm-gold-hover)}.gm-btn-glass{color:#fff;border-color:rgba(255,255,255,.32);background:rgba(255,255,255,.08);backdrop-filter:blur(8px)}
        .gm-hero{position:relative;min-height:650px;display:flex;align-items:center;background:var(--gm-teal-deep);color:#fff}.gm-hero-video,.gm-hero-shade{position:absolute;inset:0;width:100%;height:100%}.gm-hero-video{object-fit:cover;object-position:center 38%;pointer-events:none}.gm-hero-shade{background:linear-gradient(90deg,rgba(3,56,61,.97) 0%,rgba(5,91,92,.84) 46%,rgba(5,91,92,.18) 100%)}.gm-hero-grid{position:relative;z-index:2;padding:74px 0 58px;display:grid;grid-template-columns:minmax(0,1.15fr) minmax(320px,.55fr);gap:58px;align-items:center}.gm-hero-copy{max-width:720px;align-self:center}.gm-hero h1{margin:0;font-size:clamp(44px,4.5vw,62px);line-height:1;letter-spacing:-1px}.gm-hero-copy>p{max-width:620px;margin:20px 0 0;color:rgba(255,255,255,.84);font-size:17px;line-height:1.7}.gm-hero-card{align-self:center;padding:26px 28px;border:1px solid rgba(255,255,255,.22);background:rgba(3,56,61,.76);box-shadow:0 24px 70px rgba(0,0,0,.18);backdrop-filter:blur(16px)}.gm-hero-card>span{color:#f5dfad;font-size:10px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase}.gm-hero-card>strong{display:block;margin:12px 0 20px;font-family:var(--gm-serif);font-size:22px;font-weight:400;line-height:1.24}.gm-hero-card-list{display:grid;grid-template-columns:36px 1fr;border-top:1px solid rgba(255,255,255,.16)}.gm-hero-card-list small,.gm-hero-card-list p{padding:11px 0;margin:0;border-bottom:1px solid rgba(255,255,255,.16)}.gm-hero-card-list small{color:var(--gm-gold)}.gm-hero-card-list p{color:rgba(255,255,255,.78);font-size:13px}
        .gm-overview{padding:90px 0;background:linear-gradient(180deg,#fff 0%,var(--gm-teal-soft) 100%)}.gm-overview-grid{display:grid;grid-template-columns:.9fr 1.1fr;gap:80px;align-items:center}.gm-overview-media{position:relative;height:560px}.gm-overview-media:before{content:"";position:absolute;left:-24px;bottom:-24px;width:74%;height:65%;background:var(--gm-teal-soft)}.gm-overview-media img{position:relative;width:100%;height:100%;object-fit:cover;object-position:center;border-radius:2px}.gm-image-note{position:absolute;right:-25px;bottom:34px;padding:18px 22px;color:#fff;background:var(--gm-teal-deep);font-family:var(--gm-serif);font-size:20px;line-height:1.2;box-shadow:var(--gm-shadow)}.gm-overview-stats{display:grid;grid-template-columns:repeat(2,1fr);gap:14px;margin-top:30px}.gm-overview-stats div{padding:20px;border:1px solid var(--gm-border);background:#fff}.gm-overview-stats strong{display:block;color:var(--gm-teal);font-family:var(--gm-serif);font-size:34px;font-weight:400}.gm-overview-stats span{color:var(--gm-muted);font-size:12px}.gm-consult-box{margin-top:18px;padding:22px 24px;border-left:4px solid var(--gm-gold);background:#fff;box-shadow:0 12px 35px rgba(13,129,130,.08)}.gm-consult-box b{color:var(--gm-teal);font-size:11px;letter-spacing:1.2px;text-transform:uppercase}.gm-consult-box p{margin:9px 0 0;color:var(--gm-muted);font-size:14px;line-height:1.7}
        .gm-overview-image-only{padding:54px 0}.gm-overview-image-only .gm-overview-media{height:380px;max-width:980px;margin:0 auto}.gm-overview-image-only .gm-overview-media:before{display:none}
        .gm-conditions{padding:92px 0;background:linear-gradient(135deg,var(--gm-teal-deep),var(--gm-teal-dark));color:#fff}.gm-section-intro{display:grid;grid-template-columns:1.25fr .75fr;gap:70px;align-items:end;margin-bottom:45px}.gm-section-intro-light h2{color:#fff}.gm-section-intro>p{margin:0;color:rgba(255,255,255,.72);line-height:1.75}.gm-condition-mosaic{display:grid;grid-template-columns:repeat(12,1fr);gap:14px}.gm-condition-card{min-height:210px;padding:27px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.055);transition:.25s ease}.gm-condition-card:hover{transform:translateY(-5px);background:rgba(255,255,255,.1);border-color:rgba(215,181,109,.6)}.gm-condition-card>span{color:var(--gm-gold);font-family:var(--gm-serif);font-size:16px}.gm-condition-card h3{margin:30px 0 9px;font-size:24px;line-height:1.12}.gm-condition-card p{margin:0;color:rgba(255,255,255,.68);font-size:13.5px;line-height:1.65}.gm-condition-1,.gm-condition-5,.gm-condition-9{grid-column:span 5}.gm-condition-2,.gm-condition-3,.gm-condition-4,.gm-condition-6,.gm-condition-7,.gm-condition-8{grid-column:span 3.5}.gm-condition-2,.gm-condition-6{grid-column:span 4}.gm-condition-3,.gm-condition-7{grid-column:span 3}.gm-condition-4,.gm-condition-8{grid-column:span 5}
        .gm-symptoms{padding:96px 0;background:var(--gm-teal);color:#fff;position:relative}.gm-symptoms:before{content:"";position:absolute;inset:0;background:linear-gradient(120deg,rgba(255,255,255,.05),transparent 42%);pointer-events:none}.gm-symptoms-head{position:relative;display:grid;grid-template-columns:1.15fr .85fr;gap:72px;align-items:end;margin-bottom:44px}.gm-symptoms-head h2{color:#fff}.gm-symptoms-head>p{margin:0;color:rgba(255,255,255,.8);font-size:15px;line-height:1.8}.gm-symptoms-feature{position:relative;display:grid;grid-template-columns:.9fr 1.1fr;min-height:640px;background:#fff;box-shadow:0 34px 90px rgba(3,56,61,.28);border-radius:22px;overflow:hidden}.gm-symptom-visual{position:relative;min-height:640px;overflow:hidden}.gm-symptom-visual img{width:100%;height:100%;object-fit:cover;object-position:center}.gm-symptom-visual-overlay{position:absolute;inset:0;background:linear-gradient(180deg,rgba(5,91,92,.05) 5%,rgba(5,91,92,.95) 100%)}.gm-symptom-visual-copy{position:absolute;right:36px;bottom:36px;left:36px;color:#fff}.gm-symptom-visual-copy>span{display:block;margin-bottom:12px;color:#f5dfad;font-size:10px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase}.gm-symptom-visual-copy>strong{display:block;max-width:420px;font-family:var(--gm-serif);font-size:31px;font-weight:400;line-height:1.15}.gm-symptom-visual-copy>a{display:inline-flex;margin-top:24px;padding:13px 18px;border:1px solid rgba(255,255,255,.45);border-radius:999px;color:#fff;text-decoration:none;font-size:12px;font-weight:800;letter-spacing:.5px;background:rgba(255,255,255,.08);backdrop-filter:blur(8px)}.gm-symptom-list-new{display:grid;grid-template-columns:repeat(2,1fr);align-content:stretch;background:#fff}.gm-symptom-row-new{min-height:128px;padding:22px 20px;display:grid;grid-template-columns:34px 1fr;gap:13px;align-items:start;border-right:1px solid var(--gm-border);border-bottom:1px solid var(--gm-border);transition:.25s ease}.gm-symptom-row-new:hover{background:var(--gm-teal-soft)}.gm-symptom-no{color:var(--gm-teal);font-family:var(--gm-serif);font-size:15px}.gm-symptom-row-new h3{margin:0 0 7px;color:var(--gm-text);font-size:19px;line-height:1.15}.gm-symptom-row-new p{margin:0;color:var(--gm-muted);font-size:12.8px;line-height:1.58}
        .gm-services{padding:96px 0;background:linear-gradient(180deg,#fff,var(--gm-teal-soft))}.gm-services-shell{display:grid;grid-template-columns:.82fr 1.18fr;min-height:720px;border-radius:24px;overflow:hidden;background:#fff;box-shadow:var(--gm-shadow)}.gm-services-visual{position:relative;min-height:720px;overflow:hidden}.gm-services-bg,.gm-services-visual-shade{position:absolute;inset:0}.gm-services-bg{background-size:cover;background-position:center}.gm-services-visual-shade{background:linear-gradient(180deg,rgba(5,91,92,.25) 0%,rgba(5,91,92,.94) 78%)}.gm-services-title{position:absolute;right:38px;bottom:40px;left:38px;z-index:2;color:#fff}.gm-services-title h2{color:#fff;font-size:clamp(38px,4.2vw,58px)}.gm-services-title p{max-width:520px;margin:22px 0 0;color:rgba(255,255,255,.82);line-height:1.75}.gm-services-points{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:28px}.gm-services-points span{padding:14px 10px;border:1px solid rgba(255,255,255,.26);border-radius:12px;color:#fff;background:rgba(255,255,255,.08);font-size:11px;font-weight:700;text-align:center;backdrop-filter:blur(8px)}.gm-service-grid-new{display:grid;grid-template-columns:repeat(2,1fr);gap:14px;padding:22px;background:var(--gm-paper);align-content:center}.gm-service-card-new{min-height:150px;padding:24px;display:grid;grid-template-columns:42px 1fr;gap:14px;border:1px solid var(--gm-border);border-radius:16px;background:#fff;transition:.25s ease}.gm-service-card-new:hover{transform:translateY(-4px);border-color:rgba(13,129,130,.36);box-shadow:0 18px 36px rgba(13,129,130,.12)}.gm-service-no{width:34px;height:34px;display:grid;place-items:center;border-radius:50%;color:#fff;background:var(--gm-teal);font-family:var(--gm-serif);font-size:14px}.gm-service-copy h3{margin:0;color:var(--gm-teal-deep);font-size:21px;line-height:1.15}.gm-service-copy p{margin:9px 0 0;color:var(--gm-muted);font-size:13.2px;line-height:1.62}.gm-service-card-new:last-child{grid-column:1/-1;min-height:132px}
        .gm-diagnostics{padding:90px 0;background:#fff}.gm-diagnostics-card{display:grid;grid-template-columns:1.05fr .95fr;min-height:640px;background:var(--gm-teal);box-shadow:var(--gm-shadow)}.gm-diagnostics-copy{padding:62px;color:#fff}.gm-diagnostics-copy h2{color:#fff}.gm-diagnostic-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:0 24px;margin-top:34px;border-top:1px solid rgba(255,255,255,.16)}.gm-diagnostic-grid>div{padding:17px 0;display:grid;grid-template-columns:34px 1fr;border-bottom:1px solid rgba(255,255,255,.16)}.gm-diagnostic-grid span{color:var(--gm-gold);font-family:var(--gm-serif)}.gm-diagnostic-grid p{margin:0;color:rgba(255,255,255,.78);font-size:13.5px}.gm-diagnostics-image{min-height:100%}.gm-diagnostics-image img{width:100%;height:100%;object-fit:cover;object-position:center}
        .gm-doctors{padding:82px 0;background:var(--gm-teal-soft)}.gm-doctor-panel{display:grid;grid-template-columns:1.15fr .85fr;gap:50px;align-items:center;padding:48px;background:#fff;border:1px solid var(--gm-border)}.gm-doctor-copy p{max-width:650px;margin:20px 0 0;color:var(--gm-muted);line-height:1.7}.gm-doctor-cta{padding:30px;color:#fff;background:var(--gm-teal);box-shadow:0 20px 45px rgba(13,129,130,.2)}.gm-doctor-cta>span{color:#f5dfad;font-size:10px;letter-spacing:1.3px;text-transform:uppercase}.gm-doctor-cta strong{display:block;margin:13px 0 22px;font-family:var(--gm-serif);font-size:28px;font-weight:400;line-height:1.18}
        .gm-doctor-panel{grid-template-columns:minmax(240px,.72fr) minmax(0,1.28fr);gap:34px}.gm-doctor-image{height:430px;overflow:hidden;background:var(--gm-teal-soft)}.gm-doctor-image img{width:100%;height:100%;display:block;object-fit:cover;object-position:center top}.gm-doctor-info{display:grid;gap:22px;min-width:0}.gm-doctor-cta{display:flex;align-items:center;gap:18px;flex-wrap:wrap}.gm-doctor-cta>span{width:100%}.gm-doctor-cta strong{margin:0 auto 0 0}.gm-doctor-cta .gm-btn{flex:0 0 auto}
        .gm-doctor-panel{max-width:980px;grid-template-columns:minmax(260px,.78fr) minmax(0,1.22fr);gap:0;padding:0;overflow:hidden;border-radius:22px;border-top:4px solid var(--gm-gold);box-shadow:0 22px 60px rgba(13,129,130,.14)}.gm-doctor-image{height:390px;background:linear-gradient(180deg,#eef8f6,#dcefed)}.gm-doctor-image img{object-position:center top}.gm-doctor-info{display:flex;align-items:center;padding:36px 38px;background:#fff}.gm-doctor-copy{width:100%}.gm-doctor-role{display:inline-flex;margin:0 0 14px;padding:7px 11px;border-radius:999px;background:var(--gm-teal-soft);color:var(--gm-teal);font-size:10px;font-weight:800;letter-spacing:.7px;text-transform:uppercase}.gm-doctor-copy h2{font-size:clamp(36px,4vw,52px);line-height:1.02}.gm-doctor-copy p{margin:15px 0 0}.gm-doctor-book{width:auto;margin-top:22px;background:var(--gm-gold);color:var(--gm-text)}

        .gm-doctor-meta{
          display:grid;
          grid-template-columns:repeat(2,minmax(0,1fr));
          gap:12px;
          margin-top:18px;
        }
        .gm-doctor-meta>div{
          padding:14px 16px;
          border:1px solid var(--gm-border);
          border-radius:14px;
          background:var(--gm-teal-soft);
        }
        .gm-doctor-meta span{
          display:block;
          margin-bottom:5px;
          color:var(--gm-teal);
          font-size:12px;
          font-weight:800;
          letter-spacing:.05em;
          text-transform:uppercase;
        }
        .gm-doctor-meta strong{
          display:block;
          color:var(--gm-teal-deep);
          font-size:16px;
          line-height:1.35;
        }

        .gm-doctor-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}
        .gm-doctor-actions .gm-btn{width:auto}
        .gm-btn-profile{color:var(--gm-teal);border-color:var(--gm-teal);background:#fff}
        .gm-btn-profile:hover{color:#fff;background:var(--gm-teal)}

        .gm-faq-section{padding:90px 0;background:var(--gm-teal-soft)}.gm-faq-grid{display:grid;grid-template-columns:.72fr 1.28fr;gap:75px}.gm-faq-heading p{margin:22px 0 0;color:var(--gm-muted);line-height:1.7}.gm-faq-list{border-top:1px solid var(--gm-border)}.gm-faq{border-bottom:1px solid var(--gm-border)}.gm-faq button{width:100%;padding:23px 0;display:flex;justify-content:space-between;gap:24px;border:0;background:transparent;color:var(--gm-teal-deep);font:700 15px var(--gm-sans);text-align:left;cursor:pointer}.gm-faq button b{width:30px;height:30px;display:grid;place-items:center;border:1px solid var(--gm-border);color:var(--gm-gold);font-size:21px;font-weight:400}.gm-faq>p{margin:0;padding:0 55px 23px 0;color:var(--gm-muted);font-size:14px;line-height:1.75}
        .gm-final-cta{padding:72px 0;background:linear-gradient(110deg,var(--gm-teal-deep),var(--gm-teal));color:#fff}.gm-final-inner{display:grid;grid-template-columns:1fr auto;gap:60px;align-items:center}.gm-final-cta h2{color:#fff}.gm-final-cta p{max-width:650px;margin:18px 0 0;color:rgba(255,255,255,.76);line-height:1.7}.gm-final-cta .gm-actions{margin-top:0}

        @media(min-width:981px) and (max-width:1280px){
          .gm-hero{min-height:620px}
          .gm-hero-grid{padding:64px 0 48px;grid-template-columns:minmax(0,1.1fr) minmax(300px,.58fr);gap:42px}
          .gm-hero h1{font-size:clamp(42px,4.4vw,56px)}
          .gm-hero-card{padding:23px 24px}
          .gm-hero-card>strong{font-size:20px;line-height:1.24}
        }

        @media(max-width:980px){.gm-hero-grid,.gm-overview-grid,.gm-section-intro,.gm-symptoms-head,.gm-symptoms-feature,.gm-services-shell,.gm-diagnostics-card,.gm-doctor-panel,.gm-faq-grid,.gm-final-inner{grid-template-columns:1fr}.gm-hero-grid{gap:26px;align-items:start}.gm-hero-copy{max-width:680px}.gm-hero-card{max-width:520px}.gm-overview-media{height:480px}.gm-image-note{right:18px}.gm-condition-card{grid-column:span 6!important}.gm-services-visual{min-height:560px}.gm-service-grid-new{grid-template-columns:repeat(2,1fr)}.gm-symptom-visual{min-height:500px}.gm-diagnostics-image{height:460px}.gm-final-cta .gm-actions{margin-top:0}}
        @media(max-width:640px){.gm-wrap{width:min(100% - 28px,1180px)}.gm-hero{min-height:760px}.gm-hero-grid{padding:105px 0 65px}.gm-hero h1{font-size:48px}.gm-hero-card{padding:24px}.gm-overview,.gm-conditions,.gm-symptoms,.gm-services,.gm-diagnostics,.gm-doctors,.gm-faq-section{padding:70px 0}.gm-overview-media{height:390px}.gm-overview-stats,.gm-symptom-list-new,.gm-diagnostic-grid,.gm-service-grid-new,.gm-services-points{grid-template-columns:1fr}.gm-image-note{right:12px;bottom:12px;font-size:17px}.gm-condition-card{grid-column:span 12!important;min-height:auto}.gm-symptom-visual{min-height:430px}.gm-symptom-visual-copy{right:22px;bottom:24px;left:22px}.gm-symptom-visual-copy>strong{font-size:26px}.gm-service-card-new:last-child{grid-column:auto}.gm-services-title{right:24px;bottom:26px;left:24px}.gm-services-visual{min-height:520px}.gm-diagnostics-copy{padding:36px 24px}.gm-diagnostics-image{height:360px}.gm-doctor-panel{padding:28px 22px}.gm-actions{flex-direction:column}.gm-btn{width:100%}.gm-final-inner{gap:26px}}

        /* FINAL MOBILE COMPACT MODE — minimize vertical scrolling. */
        @media(max-width:640px){
          .gm-wrap{width:calc(100% - 24px)!important}
          .gm-page h2{font-size:clamp(29px,9vw,38px)!important;line-height:1.04!important}
          .gm-eyebrow{margin-bottom:9px!important;font-size:8.5px!important;letter-spacing:1.25px!important}

          .gm-hero{
            min-height:650px!important;
            display:flex!important;
            align-items:flex-end!important;
            padding:0!important;
            background:var(--gm-teal-deep)!important;
          }
          .gm-hero-video{
            position:absolute!important;
            inset:0!important;
            width:100%!important;
            height:100%!important;
            object-fit:cover!important;
            object-position:center 32%!important;
          }
          .gm-hero-shade{
            position:absolute!important;
            inset:0!important;
            width:100%!important;
            height:100%!important;
            background:
              linear-gradient(
                180deg,
                rgba(4,78,80,.42) 0%,
                rgba(4,78,80,.58) 28%,
                rgba(3,66,68,.84) 58%,
                rgba(2,45,47,.98) 100%
              )!important;
          }
          .gm-hero-grid{
            position:relative!important;
            z-index:2!important;
            display:block!important;
            width:calc(100% - 28px)!important;
            margin:0 auto!important;
            padding:280px 0 32px!important;
            background:transparent!important;
          }
          .gm-hero-copy{max-width:none!important}
          .gm-hero h1{
            max-width:330px!important;
            font-size:clamp(36px,10.2vw,44px)!important;
            line-height:1.02!important;
            letter-spacing:-.6px!important;
            text-shadow:0 2px 16px rgba(0,0,0,.18)!important;
          }
          .gm-hero-copy>p{
            max-width:340px!important;
            margin-top:14px!important;
            color:rgba(255,255,255,.94)!important;
            font-size:16px!important;
            line-height:1.58!important;
            display:block!important;
            overflow:visible!important;
            -webkit-box-orient:initial!important;
            -webkit-line-clamp:unset!important;
            text-shadow:0 1px 10px rgba(0,0,0,.18)!important;
          }
          .gm-hero .gm-eyebrow{color:#F5DFAD!important}
          .gm-hero-card{display:none!important}
          .gm-actions{margin-top:16px!important;gap:8px!important}
          .gm-btn{min-height:44px!important}

          .gm-overview,.gm-conditions,.gm-symptoms,.gm-services,.gm-diagnostics,.gm-doctors,.gm-faq-section{padding:36px 0!important}
          .gm-overview-image-only{padding:20px 0!important}
          .gm-overview-grid{gap:18px!important}
          .gm-overview-media{height:190px!important}
          .gm-image-note{right:10px!important;bottom:10px!important;padding:11px 13px!important;font-size:14px!important}
          .gm-lead{margin-top:12px!important;font-size:13px!important;line-height:1.55!important;display:-webkit-box;overflow:hidden;-webkit-box-orient:vertical;-webkit-line-clamp:3}
          .gm-overview-stats{margin-top:15px!important;gap:8px!important;grid-template-columns:repeat(2,1fr)!important}
          .gm-overview-stats div{padding:13px!important}
          .gm-overview-stats strong{font-size:27px!important}
          .gm-consult-box{margin-top:10px!important;padding:14px 15px!important}
          .gm-consult-box p{font-size:12.5px!important;line-height:1.5!important;display:-webkit-box;overflow:hidden;-webkit-box-orient:vertical;-webkit-line-clamp:3}

          .gm-section-intro,.gm-symptoms-head{display:block!important;margin-bottom:18px!important}
          .gm-section-intro>p,.gm-symptoms-head>p{margin-top:9px!important;font-size:12.5px!important;line-height:1.5!important;display:-webkit-box;overflow:hidden;-webkit-box-orient:vertical;-webkit-line-clamp:2}

          .gm-condition-mosaic,.gm-symptom-list-new,.gm-service-grid-new,.gm-diagnostic-grid{
            display:grid!important;
            grid-template-columns:none!important;
            grid-auto-flow:column;
            overflow-x:auto;
            overflow-y:hidden;
            scroll-snap-type:x mandatory;
            overscroll-behavior-inline:contain;
            scrollbar-width:none;
            -webkit-overflow-scrolling:touch;
          }
          .gm-condition-mosaic::-webkit-scrollbar,.gm-symptom-list-new::-webkit-scrollbar,.gm-service-grid-new::-webkit-scrollbar,.gm-diagnostic-grid::-webkit-scrollbar{display:none}

          .gm-condition-mosaic{grid-auto-columns:82%;gap:10px!important}
          .gm-condition-card{grid-column:auto!important;min-height:178px!important;padding:19px!important;scroll-snap-align:start}
          .gm-condition-card h3{margin:20px 0 7px!important;font-size:21px!important}
          .gm-condition-card p{font-size:12px!important;line-height:1.5!important;display:-webkit-box;overflow:hidden;-webkit-box-orient:vertical;-webkit-line-clamp:3}

          .gm-symptoms-feature{display:block!important;min-height:0!important;border-radius:16px!important}
          .gm-symptom-visual{min-height:210px!important;height:210px!important}
          .gm-symptom-visual-copy{right:16px!important;bottom:16px!important;left:16px!important}
          .gm-symptom-visual-copy>strong{font-size:21px!important}
          .gm-symptom-visual-copy>a{margin-top:12px!important;padding:10px 13px!important}
          .gm-symptom-list-new{grid-auto-columns:82%;gap:0!important}
          .gm-symptom-row-new{min-height:145px!important;padding:18px 15px!important;scroll-snap-align:start}
          .gm-symptom-row-new h3{font-size:17px!important}
          .gm-symptom-row-new p{font-size:12px!important;line-height:1.5!important;display:-webkit-box;overflow:hidden;-webkit-box-orient:vertical;-webkit-line-clamp:3}

          .gm-services-shell{display:block!important;min-height:0!important;border-radius:16px!important}
          .gm-services-visual{min-height:250px!important;height:250px!important}
          .gm-services-title{right:18px!important;bottom:18px!important;left:18px!important}
          .gm-services-title h2{font-size:30px!important}
          .gm-services-title p{margin-top:10px!important;font-size:12.5px!important;line-height:1.5!important;display:-webkit-box;overflow:hidden;-webkit-box-orient:vertical;-webkit-line-clamp:2}
          .gm-services-points{display:none!important}
          .gm-service-grid-new{grid-auto-columns:84%;gap:10px!important;padding:14px!important}
          .gm-service-card-new,.gm-service-card-new:last-child{grid-column:auto!important;min-height:170px!important;padding:18px!important;scroll-snap-align:start}
          .gm-service-copy h3{font-size:18px!important}
          .gm-service-copy p{font-size:12px!important;line-height:1.5!important;display:-webkit-box;overflow:hidden;-webkit-box-orient:vertical;-webkit-line-clamp:3}

          .gm-diagnostics-card{display:block!important;min-height:0!important}
          .gm-diagnostics-copy{padding:25px 18px!important}
          .gm-diagnostic-grid{grid-auto-columns:78%;gap:0 12px!important;margin-top:18px!important}
          .gm-diagnostic-grid>div{min-height:66px!important;padding:13px 0!important;scroll-snap-align:start}
          .gm-diagnostics-image{display:none!important}

          .gm-doctor-panel{grid-template-columns:minmax(124px,40%) minmax(0,60%)!important;align-items:stretch!important;gap:0!important;padding:0!important;border-radius:16px!important}
          .gm-doctor-image{height:100%!important;min-height:270px!important}
          .gm-doctor-info{display:flex!important;padding:17px 14px!important}
          .gm-doctor-copy .gm-eyebrow{font-size:7px!important;line-height:1.35!important}
          .gm-doctor-role{margin-bottom:9px!important;padding:5px 7px!important;font-size:7.5px!important;letter-spacing:.35px!important}
          .gm-doctor-copy h2{font-size:19px!important;line-height:1.08!important;letter-spacing:-.25px!important;white-space:nowrap!important}
          .gm-doctor-copy p{margin-top:9px!important;font-size:11.5px!important;line-height:1.45!important;display:-webkit-box;overflow:hidden;-webkit-box-orient:vertical;-webkit-line-clamp:3}

          .gm-doctor-meta{
            grid-template-columns:1fr!important;
            gap:8px!important;
            margin-top:10px!important;
          }
          .gm-doctor-meta>div{
            padding:10px 11px!important;
            border-radius:10px!important;
          }
          .gm-doctor-meta span{
            font-size:11px!important;
            margin-bottom:3px!important;
          }
          .gm-doctor-meta strong{
            font-size:14px!important;
            line-height:1.3!important;
          }

          .gm-doctor-actions{
            display:grid!important;
            grid-template-columns:1fr!important;
            gap:8px!important;
            width:100%!important;
            margin-top:12px!important;
          }
          .gm-doctor-actions .gm-btn{
            width:100%!important;
            min-height:39px!important;
            padding:0 8px!important;
            font-size:9px!important;
            line-height:1.2!important;
            text-align:center!important;
          }

          .gm-faq-grid{gap:18px!important}
          .gm-faq-heading p{display:none!important}
          .gm-faq button{padding:15px 0!important;font-size:13px!important;line-height:1.4!important}
          .gm-faq button b{width:27px!important;height:27px!important;flex:0 0 27px}
          .gm-faq>p{padding:0 36px 15px 0!important;font-size:12.5px!important;line-height:1.55!important}

          .gm-final-cta{padding:35px 0!important}
          .gm-final-inner{gap:15px!important}
          .gm-final-cta p{margin-top:9px!important;font-size:12.5px!important;line-height:1.5!important;display:-webkit-box;overflow:hidden;-webkit-box-orient:vertical;-webkit-line-clamp:2}
        }
        .gm-more-info{
          padding:64px 0;
          background:linear-gradient(180deg,#fff,var(--gm-teal-soft));
          border-top:1px solid var(--gm-border);
        }
        .gm-more-info-head{
          text-align:center;
          max-width:720px;
          margin:0 auto 24px;
        }
        .gm-more-info-head h2{
          font-size:clamp(32px,4vw,48px);
        }
        .gm-more-info-head p{
          max-width:620px;
          margin:12px auto 0;
          color:var(--gm-muted);
          font-size:14px;
          line-height:1.65;
        }
        .gm-more-info-buttons{
          display:grid;
          grid-template-columns:repeat(2,minmax(0,1fr));
          gap:12px;
          max-width:820px;
          margin:0 auto;
        }
        .gm-more-info-buttons button{
          min-height:60px;
          display:flex;
          align-items:center;
          justify-content:space-between;
          gap:16px;
          padding:0 20px;
          border:1px solid var(--gm-border);
          border-radius:16px;
          background:#fff;
          color:var(--gm-teal-deep);
          font:800 13px var(--gm-sans);
          text-align:left;
          cursor:pointer;
          box-shadow:0 12px 30px rgba(13,129,130,.08);
          transition:.22s ease;
        }
        .gm-more-info-buttons button:hover,
        .gm-more-info-buttons button.active{
          color:#fff;
          border-color:var(--gm-teal);
          background:var(--gm-teal);
          transform:translateY(-2px);
          box-shadow:0 18px 38px rgba(13,129,130,.18);
        }
        .gm-more-info-buttons button b{
          width:30px;
          height:30px;
          flex:0 0 30px;
          display:grid;
          place-items:center;
          border-radius:50%;
          background:var(--gm-teal-soft);
          color:var(--gm-gold);
          font-size:20px;
          font-weight:400;
        }
        .gm-more-info-buttons button.active b{
          background:rgba(255,255,255,.14);
          color:#fff;
        }
        .gm-more-info-panel{
          margin-top:24px;
          border-top:1px solid var(--gm-border);
          animation:gmMoreInfoReveal .3s ease both;
        }
        .gm-more-info-panel .gm-symptoms,
        .gm-more-info-panel .gm-diagnostics{
          padding-top:56px;
          padding-bottom:56px;
        }
        @keyframes gmMoreInfoReveal{
          from{opacity:0;transform:translateY(10px)}
          to{opacity:1;transform:translateY(0)}
        }

        @media(max-width:640px){
          .gm-more-info{
            padding:36px 0!important;
          }
          .gm-more-info-head{
            margin-bottom:16px!important;
            padding:0 4px;
          }
          .gm-more-info-head h2{
            font-size:30px!important;
          }
          .gm-more-info-head p{
            margin-top:8px!important;
            font-size:12.5px!important;
            line-height:1.5!important;
          }
          .gm-more-info-buttons{
            grid-template-columns:1fr!important;
            gap:8px!important;
          }
          .gm-more-info-buttons button{
            min-height:50px!important;
            padding:0 15px!important;
            border-radius:13px!important;
            font-size:12px!important;
          }
          .gm-more-info-buttons button b{
            width:27px!important;
            height:27px!important;
            flex-basis:27px!important;
          }
          .gm-more-info-panel{
            margin-top:16px!important;
          }
          .gm-more-info-panel .gm-symptoms,
          .gm-more-info-panel .gm-diagnostics{
            padding-top:34px!important;
            padding-bottom:34px!important;
          }
        }

        /* =========================================================
           FINAL ACCESSIBLE TYPE PASS
           Makes descriptions, points, labels and actions readable.
           This sits last so earlier compact rules cannot shrink text.
           ========================================================= */
        .gm-page .gm-eyebrow,
        .gm-page .gm-hero-card > span,
        .gm-page .gm-consult-box b,
        .gm-page .gm-symptom-visual-copy > span,
        .gm-page .gm-doctor-role,
        .gm-page .gm-doctor-cta > span {
          font-size: 14px !important;
          line-height: 1.45 !important;
        }

        .gm-page .gm-hero-copy > p,
        .gm-page .gm-lead,
        .gm-page .gm-section-intro > p,
        .gm-page .gm-symptoms-head > p,
        .gm-page .gm-services-title p,
        .gm-page .gm-doctor-copy p,
        .gm-page .gm-faq-heading p,
        .gm-page .gm-final-cta p {
          font-size: 18px !important;
          line-height: 1.72 !important;
        }

        .gm-page .gm-condition-card p,
        .gm-page .gm-symptom-row-new p,
        .gm-page .gm-service-copy p,
        .gm-page .gm-diagnostic-grid p,
        .gm-page .gm-consult-box p,
        .gm-page .gm-faq > p,
        .gm-page .gm-more-info-head p,
        .gm-page .gm-hero-card-list p {
          font-size: 16px !important;
          line-height: 1.65 !important;
        }

        .gm-page .gm-overview-stats span,
        .gm-page .gm-services-points span {
          font-size: 15px !important;
          line-height: 1.5 !important;
        }

        .gm-page .gm-condition-card h3,
        .gm-page .gm-symptom-row-new h3,
        .gm-page .gm-service-copy h3 {
          font-size: 21px !important;
          line-height: 1.25 !important;
        }

        .gm-page .gm-btn,
        .gm-page .gm-faq button,
        .gm-page .gm-more-info-buttons button,
        .gm-page .gm-symptom-visual-copy > a {
          font-size: 15px !important;
          line-height: 1.4 !important;
        }

        @media(max-width:640px){
          .gm-page .gm-eyebrow,
          .gm-page .gm-hero-card > span,
          .gm-page .gm-consult-box b,
          .gm-page .gm-symptom-visual-copy > span,
          .gm-page .gm-doctor-role,
          .gm-page .gm-doctor-cta > span {
            font-size: 13.5px !important;
          }

          .gm-page .gm-hero-copy > p,
          .gm-page .gm-lead,
          .gm-page .gm-section-intro > p,
          .gm-page .gm-symptoms-head > p,
          .gm-page .gm-services-title p,
          .gm-page .gm-doctor-copy p,
          .gm-page .gm-faq-heading p,
          .gm-page .gm-final-cta p {
            display: block !important;
            overflow: visible !important;
            font-size: 17px !important;
            line-height: 1.65 !important;
            -webkit-box-orient: initial !important;
            -webkit-line-clamp: unset !important;
          }

          .gm-page .gm-condition-card p,
          .gm-page .gm-symptom-row-new p,
          .gm-page .gm-service-copy p,
          .gm-page .gm-diagnostic-grid p,
          .gm-page .gm-consult-box p,
          .gm-page .gm-faq > p,
          .gm-page .gm-more-info-head p,
          .gm-page .gm-hero-card-list p {
            display: block !important;
            overflow: visible !important;
            font-size: 16px !important;
            line-height: 1.62 !important;
            -webkit-box-orient: initial !important;
            -webkit-line-clamp: unset !important;
          }

          .gm-page .gm-overview-stats span,
          .gm-page .gm-services-points span {
            font-size: 14px !important;
          }

          .gm-page .gm-condition-card h3,
          .gm-page .gm-symptom-row-new h3,
          .gm-page .gm-service-copy h3 {
            font-size: 20px !important;
          }

          .gm-page .gm-btn,
          .gm-page .gm-faq button,
          .gm-page .gm-more-info-buttons button,
          .gm-page .gm-symptom-visual-copy > a,
          .gm-page .gm-doctor-actions .gm-btn {
            font-size: 14px !important;
            line-height: 1.4 !important;
          }

          .gm-page .gm-faq-heading p {
            margin-top: 14px !important;
          }
        }

        @media(prefers-reduced-motion:reduce){.gm-page *{transition:none!important;scroll-behavior:auto!important}}


        /* =========================================================
           FINAL MOBILE HERO POSITION — LIFT TEXT SLIGHTLY UP
           Desktop remains unchanged.
           ========================================================= */
        @media (max-width: 640px) {
          .gm-hero-grid {
            transform: translateY(-145px) !important;
            padding-top: 185px !important;
            padding-bottom: 0 !important;
          }

          .gm-hero-copy {
            position: relative !important;
            z-index: 3 !important;
          }
        }


        @media (max-width: 640px) {
          .gm-hero::after {
            content: "";
            position: absolute;
            inset: 0;
            z-index: 1;
            pointer-events: none;
            background: rgba(3,56,61,.28);
          }

          .gm-hero-grid {
            z-index: 3 !important;
          }
        }


        /* =========================================================
           FINAL DOCTOR CARD — REFERENCE DESIGN
           Image first, content below, clean white card
           ========================================================= */
        .gm-doctors{
          background:#F4FAF9!important;
        }

        .gm-doctor-panel{
          max-width:760px!important;
          display:block!important;
          padding:0!important;
          overflow:hidden!important;
          border:1px solid rgba(13,129,130,.16)!important;
          border-radius:24px!important;
          border-top:3px solid var(--gm-gold)!important;
          background:#fff!important;
          box-shadow:0 18px 46px rgba(13,129,130,.10)!important;
        }

        .gm-doctor-image{
          width:100%!important;
          height:430px!important;
          min-height:0!important;
          overflow:hidden!important;
          background:var(--gm-teal-soft)!important;
        }

        .gm-doctor-image img{
          width:100%!important;
          height:100%!important;
          display:block!important;
          object-fit:cover!important;
          object-position:center top!important;
        }

        .gm-doctor-info{
          display:block!important;
          padding:30px 32px 32px!important;
          background:#fff!important;
        }

        .gm-doctor-copy{
          width:100%!important;
        }

        .gm-doctor-copy .gm-eyebrow{
          margin-bottom:12px!important;
          color:var(--gm-teal)!important;
        }

        .gm-doctor-copy h2{
          margin:0!important;
          color:var(--gm-teal-deep)!important;
          font-size:clamp(34px,4vw,46px)!important;
          line-height:1.04!important;
        }

        .gm-doctor-role{
          display:block!important;
          margin:12px 0 0!important;
          padding:0!important;
          border-radius:0!important;
          background:transparent!important;
          color:var(--gm-teal)!important;
          font-size:18px!important;
          line-height:1.35!important;
          font-weight:800!important;
          letter-spacing:0!important;
          text-transform:none!important;
        }

        .gm-doctor-summary{
          max-width:640px!important;
          margin:16px 0 0!important;
          color:var(--gm-muted)!important;
          font-size:16px!important;
          line-height:1.7!important;
          font-weight:600!important;
        }

        .gm-doctor-actions{
          display:flex!important;
          gap:10px!important;
          margin-top:24px!important;
          width:100%!important;
        }

        .gm-doctor-actions .gm-btn{
          flex:1 1 0!important;
          width:auto!important;
          min-height:48px!important;
          border-radius:999px!important;
          font-size:14px!important;
        }

        .gm-btn-profile{
          color:#fff!important;
          border-color:var(--gm-teal)!important;
          background:var(--gm-teal)!important;
        }

        .gm-btn-profile:hover{
          background:var(--gm-teal-dark)!important;
        }

        @media(max-width:640px){
          .gm-doctors{
            padding:34px 0!important;
          }

          .gm-doctor-panel{
            width:calc(100% - 24px)!important;
            margin:0 auto!important;
            border-radius:18px!important;
          }

          .gm-doctor-image{
            height:245px!important;
          }

          .gm-doctor-image img{
            object-position:center top!important;
          }

          .gm-doctor-info{
            padding:24px 20px 22px!important;
          }

          .gm-doctor-copy .gm-eyebrow{
            margin-bottom:10px!important;
            font-size:13px!important;
            line-height:1.35!important;
          }

          .gm-doctor-copy h2{
            font-size:30px!important;
            line-height:1.05!important;
            white-space:normal!important;
          }

          .gm-doctor-role{
            margin-top:10px!important;
            font-size:17px!important;
          }

          .gm-doctor-summary{
            margin-top:15px!important;
            font-size:16px!important;
            line-height:1.7!important;
          }

          .gm-doctor-actions{
            display:grid!important;
            grid-template-columns:1fr!important;
            gap:9px!important;
            margin-top:22px!important;
          }

          .gm-doctor-actions .gm-btn{
            width:100%!important;
            min-height:46px!important;
            font-size:14px!important;
          }
        }


        /* =========================================================
           FINAL MORE INFORMATION — TRUE INLINE ACCORDION
           Selected content opens immediately below clicked row.
           ========================================================= */
        .gm-more-info-accordion{
          display:grid;
          grid-template-columns:1fr;
          gap:10px;
          max-width:920px;
          margin:0 auto;
        }

        .gm-more-info-item{
          overflow:hidden;
          border:1px solid var(--gm-border);
          border-radius:16px;
          background:#fff;
          box-shadow:0 10px 26px rgba(13,129,130,.07);
          transition:.22s ease;
        }

        .gm-more-info-item.active{
          border-color:rgba(13,129,130,.34);
          box-shadow:0 16px 34px rgba(13,129,130,.12);
        }

        .gm-more-info-item > button{
          width:100%;
          min-height:60px;
          display:flex;
          align-items:center;
          justify-content:space-between;
          gap:16px;
          padding:0 20px;
          border:0;
          border-radius:0;
          background:#fff;
          color:var(--gm-teal-deep);
          font:800 15px var(--gm-sans);
          text-align:left;
          cursor:pointer;
          transition:.22s ease;
        }

        .gm-more-info-item > button:hover,
        .gm-more-info-item > button.active{
          color:#fff;
          background:var(--gm-teal);
        }

        .gm-more-info-item > button b{
          width:30px;
          height:30px;
          flex:0 0 30px;
          display:grid;
          place-items:center;
          border-radius:50%;
          background:var(--gm-teal-soft);
          color:var(--gm-gold);
          font-size:20px;
          font-weight:400;
        }

        .gm-more-info-item > button.active b{
          background:rgba(255,255,255,.14);
          color:#fff;
        }

        .gm-more-info-inline-panel{
          width:100%;
          border-top:1px solid var(--gm-border);
          animation:gmMoreInfoReveal .3s ease both;
          background:#fff;
        }

        .gm-more-info-inline-panel .gm-symptoms,
        .gm-more-info-inline-panel .gm-diagnostics{
          padding-top:42px!important;
          padding-bottom:42px!important;
        }

        .gm-more-info-inline-panel .gm-wrap{
          width:calc(100% - 40px)!important;
          max-width:none!important;
        }

        @media(max-width:640px){
          .gm-more-info-accordion{
            gap:8px!important;
          }

          .gm-more-info-item{
            border-radius:13px!important;
          }

          .gm-more-info-item > button{
            min-height:52px!important;
            padding:0 15px!important;
            font-size:14px!important;
          }

          .gm-more-info-item > button b{
            width:27px!important;
            height:27px!important;
            flex-basis:27px!important;
          }

          .gm-more-info-inline-panel .gm-symptoms,
          .gm-more-info-inline-panel .gm-diagnostics{
            padding-top:28px!important;
            padding-bottom:28px!important;
          }

          .gm-more-info-inline-panel .gm-wrap{
            width:calc(100% - 24px)!important;
          }
        }


        /* =========================================================
           FINAL DESKTOP DOCTOR CARD — COMPACT SIZE
           Mobile layout remains unchanged.
           ========================================================= */
        @media (min-width: 641px) {
          .gm-doctors {
            padding: 56px 0 !important;
          }

          .gm-doctor-panel {
            max-width: 680px !important;
            border-radius: 18px !important;
            box-shadow: 0 14px 34px rgba(13,129,130,.10) !important;
          }

          .gm-doctor-image {
            height: 300px !important;
          }

          .gm-doctor-info {
            padding: 24px 26px 26px !important;
          }

          .gm-doctor-copy .gm-eyebrow {
            margin-bottom: 9px !important;
            font-size: 12px !important;
          }

          .gm-doctor-copy h2 {
            font-size: 34px !important;
            line-height: 1.05 !important;
          }

          .gm-doctor-role {
            margin-top: 8px !important;
            font-size: 16px !important;
          }

          .gm-doctor-summary {
            margin-top: 11px !important;
            font-size: 15px !important;
            line-height: 1.58 !important;
          }

          .gm-doctor-actions {
            margin-top: 18px !important;
            gap: 9px !important;
          }

          .gm-doctor-actions .gm-btn {
            min-height: 44px !important;
            padding: 0 18px !important;
            font-size: 13px !important;
          }
        }

        @media (min-width: 981px) {
          .gm-doctor-panel {
            max-width: 620px !important;
          }

          .gm-doctor-image {
            height: 275px !important;
          }

          .gm-doctor-info {
            padding: 22px 24px 24px !important;
          }

          .gm-doctor-copy h2 {
            font-size: 32px !important;
          }

          .gm-doctor-summary {
            font-size: 14.5px !important;
          }
        }


        /* =========================================================
           FINAL DESKTOP TITLE SCALE — REDUCED HEADING SIZES
           Mobile typography remains unchanged.
           ========================================================= */
        @media (min-width: 641px) {
          .gm-hero h1 {
            font-size: clamp(40px, 4vw, 54px) !important;
            line-height: 1.02 !important;
          }

          .gm-page h2 {
            font-size: clamp(30px, 3.4vw, 46px) !important;
            line-height: 1.06 !important;
          }

          .gm-section-intro h2,
          .gm-symptoms-head h2,
          .gm-services-title h2,
          .gm-diagnostics-copy h2,
          .gm-faq-heading h2,
          .gm-final-cta h2,
          .gm-more-info-head h2 {
            font-size: clamp(30px, 3.2vw, 44px) !important;
            line-height: 1.06 !important;
          }

          .gm-doctor-copy h2 {
            font-size: 30px !important;
            line-height: 1.06 !important;
          }

          .gm-condition-card h3,
          .gm-symptom-row-new h3,
          .gm-service-copy h3 {
            font-size: 19px !important;
            line-height: 1.24 !important;
          }

          .gm-symptom-visual-copy > strong {
            font-size: 26px !important;
            line-height: 1.16 !important;
          }
        }

        @media (min-width: 1281px) {
          .gm-hero h1 {
            font-size: 52px !important;
          }

          .gm-page h2 {
            font-size: 42px !important;
          }
        }


        /* =========================================================
           FINAL DESKTOP TITLE SCALE — SMALLER, MORE BALANCED
           Mobile remains unchanged.
           ========================================================= */
        @media (min-width: 641px) {

          /* Main section titles */
          .gm-page h2,
          .gm-section-intro h2,
          .gm-symptoms-head h2,
          .gm-services-title h2,
          .gm-diagnostics-copy h2,
          .gm-faq-heading h2,
          .gm-final-cta h2,
          .gm-more-info-head h2 {
            font-size: clamp(28px, 2.8vw, 38px) !important;
            line-height: 1.08 !important;
            letter-spacing: -.35px !important;
          }

          /* Services visual title — specifically smaller */
          .gm-services-title h2 {
            max-width: 500px !important;
            font-size: clamp(30px, 3vw, 40px) !important;
            line-height: 1.08 !important;
          }

          /* Doctor name */
          .gm-doctor-copy h2 {
            font-size: 28px !important;
            line-height: 1.08 !important;
          }

          /* Card titles */
          .gm-condition-card h3,
          .gm-symptom-row-new h3,
          .gm-service-copy h3 {
            font-size: 17px !important;
            line-height: 1.28 !important;
          }

          /* Services card titles need extra control */
          .gm-service-copy h3 {
            font-size: 17px !important;
            line-height: 1.3 !important;
          }

          /* Image overlay headline */
          .gm-symptom-visual-copy > strong {
            font-size: 23px !important;
            line-height: 1.18 !important;
          }
        }

        @media (min-width: 1281px) {
          .gm-page h2,
          .gm-section-intro h2,
          .gm-symptoms-head h2,
          .gm-diagnostics-copy h2,
          .gm-faq-heading h2,
          .gm-final-cta h2,
          .gm-more-info-head h2 {
            font-size: 36px !important;
          }

          .gm-services-title h2 {
            font-size: 38px !important;
          }

          .gm-service-copy h3 {
            font-size: 17px !important;
          }
        }


        /* =========================================================
           FINAL DESKTOP MORE-INFO PANELS
           Wide + compact Symptoms and Diagnostics sections
           Mobile remains unchanged.
           ========================================================= */
        @media (min-width: 981px) {

          /* Let More Information use the full desktop content width */
          .gm-more-info-accordion{
            max-width:1180px !important;
            width:100% !important;
          }

          .gm-more-info-item{
            width:100% !important;
          }

          .gm-more-info-inline-panel{
            width:100% !important;
          }

          .gm-more-info-inline-panel .gm-wrap{
            width:calc(100% - 48px) !important;
            max-width:1180px !important;
            margin:0 auto !important;
          }

          /* ---------- Symptoms: wide and compact ---------- */
          .gm-more-info-inline-panel .gm-symptoms{
            padding:30px 0 !important;
          }

          .gm-more-info-inline-panel .gm-symptoms-head{
            grid-template-columns:1.15fr .85fr !important;
            gap:36px !important;
            margin-bottom:22px !important;
            align-items:end !important;
          }

          .gm-more-info-inline-panel .gm-symptoms-head h2{
            font-size:32px !important;
            line-height:1.08 !important;
          }

          .gm-more-info-inline-panel .gm-symptoms-head > p{
            font-size:15px !important;
            line-height:1.55 !important;
          }

          .gm-more-info-inline-panel .gm-symptoms-feature{
            display:grid !important;
            grid-template-columns:34% 66% !important;
            min-height:0 !important;
            height:auto !important;
            border-radius:16px !important;
          }

          .gm-more-info-inline-panel .gm-symptom-visual{
            min-height:430px !important;
            height:430px !important;
          }

          .gm-more-info-inline-panel .gm-symptom-visual-copy{
            right:22px !important;
            bottom:22px !important;
            left:22px !important;
          }

          .gm-more-info-inline-panel .gm-symptom-visual-copy > strong{
            font-size:22px !important;
            line-height:1.16 !important;
          }

          .gm-more-info-inline-panel .gm-symptom-visual-copy > a{
            margin-top:15px !important;
            padding:10px 14px !important;
          }

          .gm-more-info-inline-panel .gm-symptom-list-new{
            display:grid !important;
            grid-template-columns:repeat(3,minmax(0,1fr)) !important;
            align-content:stretch !important;
          }

          .gm-more-info-inline-panel .gm-symptom-row-new{
            min-height:0 !important;
            padding:14px 14px !important;
            grid-template-columns:28px 1fr !important;
            gap:9px !important;
          }

          .gm-more-info-inline-panel .gm-symptom-row-new h3{
            margin-bottom:5px !important;
            font-size:16px !important;
            line-height:1.2 !important;
          }

          .gm-more-info-inline-panel .gm-symptom-row-new p{
            font-size:13px !important;
            line-height:1.45 !important;
          }

          /* ---------- Diagnostics: wide and compact ---------- */
          .gm-more-info-inline-panel .gm-diagnostics{
            padding:30px 0 !important;
          }

          .gm-more-info-inline-panel .gm-diagnostics-card{
            min-height:0 !important;
            height:380px !important;
            grid-template-columns:1.2fr .8fr !important;
            border-radius:16px !important;
            overflow:hidden !important;
          }

          .gm-more-info-inline-panel .gm-diagnostics-copy{
            padding:30px 34px !important;
          }

          .gm-more-info-inline-panel .gm-diagnostics-copy h2{
            font-size:32px !important;
            line-height:1.08 !important;
          }

          .gm-more-info-inline-panel .gm-diagnostic-grid{
            grid-template-columns:repeat(2,minmax(0,1fr)) !important;
            gap:0 20px !important;
            margin-top:20px !important;
          }

          .gm-more-info-inline-panel .gm-diagnostic-grid > div{
            padding:11px 0 !important;
            grid-template-columns:28px 1fr !important;
          }

          .gm-more-info-inline-panel .gm-diagnostic-grid p{
            font-size:14px !important;
            line-height:1.4 !important;
          }

          .gm-more-info-inline-panel .gm-diagnostics-image{
            display:block !important;
            height:380px !important;
            min-height:0 !important;
          }

          .gm-more-info-inline-panel .gm-diagnostics-image img{
            width:100% !important;
            height:100% !important;
            object-fit:cover !important;
          }
        }

        @media (min-width: 1281px) {
          .gm-more-info-accordion{
            max-width:1240px !important;
          }

          .gm-more-info-inline-panel .gm-wrap{
            max-width:1240px !important;
          }
        }

      `}</style>
      <ContactFooter />
    </>
  );
}
