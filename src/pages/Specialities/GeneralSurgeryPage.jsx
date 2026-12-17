import { useEffect, useRef, useState } from "react";
import heroVideo from "../../assets/images/Specialities/Generalsurgery/hero.mp4";
import doctorImage from "../../assets/images/Doctors/New folder/Dr Sujay B R General Surgery.png";
import ContactFooter from "../../components/home/ContactFooter";

const conditions = [
  {
    title: "Gallstones & Gallbladder Disease",
    description:
      "Gallbladder stones that may cause pain, infection or blockage.",
  },
  {
    title: "Hernias",
    description:
      "Inguinal, umbilical, incisional and hiatus hernias caused by weakness in the muscle wall.",
  },
  {
    title: "Appendicitis",
    description:
      "Inflammation of the appendix that requires urgent surgical attention.",
  },
  {
    title: "Haemorrhoids, Fistula & Anal Conditions",
    description:
      "Conditions affecting the anal and rectal region that may cause pain or bleeding.",
  },
  {
    title: "Thyroid & Parathyroid Disorders",
    description:
      "Gland-related conditions that may require surgical treatment.",
  },
  {
    title: "Breast Lumps & Benign Breast Disease",
    description:
      "Non-cancerous breast lumps or tissue changes requiring evaluation.",
  },
  {
    title: "Gastrointestinal Disorders",
    description:
      "Conditions of the stomach or intestines that need surgical correction.",
  },
  {
    title: "Abdominal Wall & Soft-Tissue Swellings",
    description:
      "Lumps or swellings affecting the abdominal wall or surrounding tissue.",
  },
  {
    title: "Peptic Ulcer Complications",
    description:
      "Complicated ulcers of the stomach or duodenum requiring surgical care.",
  },
  {
    title: "Trauma & Acute Abdominal Emergencies",
    description:
      "Sudden and severe conditions that need emergency surgical treatment.",
  },
];

const symptoms = [
  ["Abdominal pain or cramping", "Discomfort or cramping anywhere in the abdomen."],
  ["Persistent bloating or indigestion", "Ongoing fullness or discomfort after eating."],
  ["Lump or swelling", "A bulge in the abdomen, groin or neck that needs evaluation."],
  ["Nausea or vomiting", "Persistent or recurring nausea, with or without vomiting."],
  ["Change in bowel habits", "New or ongoing constipation, diarrhoea or altered bowel pattern."],
  ["Rectal bleeding or pain", "Bleeding or discomfort during or after passing stool."],
  ["Unexplained weight loss", "Weight loss without a clear cause."],
  ["Difficulty swallowing or heartburn", "Trouble swallowing or frequent acid reflux."],
  ["Penile pain or pus discharge", "Pain, irritation or discharge requiring prompt assessment."],
  ["Testicular or scrotal swelling", "New, painful or persistent swelling."],
  ["Tailbone pain or wound", "Pain, a wound or pus discharge that may indicate pilonidal disease."],
  ["Non-healing wounds", "Diabetic foot wounds, ulcers or bedsores needing specialised care."],
];

const treatments = [
  ["Gallbladder Surgery", "Laparoscopic keyhole or open removal of the gallbladder."],
  ["Hernia Repair", "Laparoscopic or open repair, including mesh repair when appropriate."],
  ["Appendectomy", "Surgical removal of the appendix."],
  ["Laser Proctology", "Treatment for haemorrhoids, fissure, fistula and pilonidal disease."],
  ["Thyroid & Parathyroid Surgery", "Surgical treatment of thyroid or parathyroid abnormalities."],
  ["Breast Lump Excision & Biopsy", "Removal or sampling of breast lumps for diagnosis."],
  ["Gastrointestinal Surgery", "Surgical treatment of stomach and intestinal disorders."],
  ["Wound & Soft-Tissue Surgery", "Care for wounds, abscesses and soft-tissue conditions."],
  ["Emergency & Trauma Surgery", "Urgent treatment for acute abdominal conditions and injuries."],
  ["Day-Care Procedures", "Selected minimally invasive procedures may allow shorter observation; discharge depends on clinical assessment."],
  ["Lymph Node Biopsy", "Removal or sampling of a lymph node for laboratory evaluation."],
  ["ZSR Circumcision", "Stapler-assisted circumcision after clinical assessment."],
  ["Anti-Reflux Surgery", "Laparoscopic fundoplication for selected patients with persistent reflux."],
];

const diagnostics = [
  ["Ultrasound Abdomen & Pelvis", "Imaging of abdominal and pelvic organs."],
  ["CT & MRI Imaging", "Detailed imaging to assess internal structures and guide diagnosis."],
  ["Endoscopy & Colonoscopy", "Scope-based examination of the digestive tract."],
  ["Blood Investigations", "Laboratory tests for diagnosis and pre-operative assessment."],
  ["Biopsy & Histopathology", "Tissue sampling and laboratory confirmation of diagnosis."],
  ["Mammography & Breast Imaging", "Specialised evaluation of breast lumps or abnormalities."],
  ["Anaesthesia & Fitness Assessment", "Pre-operative evaluation to confirm fitness for surgery."],
];

const faqs = [
  {
    question: "What conditions does the General Surgery department manage?",
    answer:
      "Excelcare evaluates and treats abdominal pain, gallbladder disease, hernia, appendix-related problems, piles, fissure, fistula, breast lumps, thyroid swellings, diabetic foot, wounds, abscesses, soft-tissue lumps and minor surgical conditions.",
  },
  {
    question: "Is laparoscopic or keyhole surgery available at Excelcare?",
    answer:
      "Yes. Gallbladder removal, appendicitis surgery and selected hernia repairs may be performed laparoscopically. The best approach depends on the condition, overall health and the surgeon’s assessment.",
  },
  {
    question: "Does every surgical condition require an operation?",
    answer:
      "No. Some conditions can be managed through medicines, observation, wound care, lifestyle changes or follow-up. Surgery is recommended only when clinically necessary.",
  },
  {
    question: "When should I consult a surgeon for abdominal pain?",
    answer:
      "Seek consultation when pain is severe, recurring or worsening, or is associated with fever, vomiting, swelling, constipation, blood in stools or a visible lump.",
  },
  {
    question: "Can hernia or gallstones be treated without surgery?",
    answer:
      "Symptomatic hernias and gallstones commonly require surgery because medicines do not remove the underlying problem. Your surgeon will assess the condition and recommend the safest option.",
  },
  {
    question: "Does the department treat piles, fissure and fistula?",
    answer:
      "Yes. Treatment may include medicines, lifestyle guidance, procedures or surgery depending on the diagnosis and severity.",
  },
  {
    question: "Are breast lumps and thyroid swellings evaluated here?",
    answer:
      "Yes. General surgeons evaluate breast lumps, nipple discharge, thyroid swellings, neck lumps and other soft-tissue swellings before advising further care.",
  },
  {
    question: "Does Excelcare provide wound and diabetic foot care?",
    answer:
      "Yes. The team manages wounds, abscesses, non-healing ulcers, diabetic foot infections and soft-tissue infections.",
  },
  {
    question: "What precautions are needed before surgery?",
    answer:
      "Assessment may include blood tests, imaging, anaesthesia fitness and medication review. Patients also receive guidance about fasting, admission and post-operative care.",
  },
  {
    question: "How long is the hospital stay after surgery?",
    answer:
      "Many minor or minimally invasive procedures allow discharge within one or two days. Complex or emergency procedures may require a longer stay.",
  },
  {
    question: "How soon can I return to normal activities?",
    answer:
      "Recovery depends on the surgery, the patient’s health and whether the procedure is open or minimally invasive. Personalised guidance is provided after surgery.",
  },
  {
    question: "When is surgery considered an emergency?",
    answer:
      "Immediate care may be needed for severe abdominal pain, suspected appendicitis, obstructed hernia, intestinal obstruction, abscess, trauma, uncontrolled bleeding or sudden worsening of symptoms.",
  },
];

const detailTabs = [
  { id: "symptoms", label: "Common Symptoms" },
  { id: "treatments", label: "Treatments & Services" },
  { id: "diagnostics", label: "Diagnostic Facilities" },
];

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}

function useLoopingAutoScroll(itemCount) {
  const rowRef = useRef(null);

  useEffect(() => {
    const row = rowRef.current;
    if (!row || itemCount < 2) return undefined;

    const mobileQuery = window.matchMedia("(max-width: 640px)");
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (!mobileQuery.matches || reducedMotionQuery.matches) return undefined;

    let pausedUntil = 0;
    let settleTimer;

    const getStep = () => {
      const firstCard = row.firstElementChild;
      if (!firstCard) return 0;

      const styles = window.getComputedStyle(row);
      const gap = Number.parseFloat(styles.columnGap || styles.gap || "0");
      return firstCard.getBoundingClientRect().width + gap;
    };

    const pauseAutoScroll = () => {
      pausedUntil = Date.now() + 5000;
    };

    const normalizeLoop = () => {
      const step = getStep();
      const loopWidth = step * itemCount;

      if (step && row.scrollLeft >= loopWidth - step * 0.2) {
        row.scrollTo({
          left: Math.max(0, row.scrollLeft - loopWidth),
          behavior: "auto",
        });
      }
    };

    const handleScroll = () => {
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(normalizeLoop, 520);
    };

    const interactionEvents = [
      "pointerenter",
      "pointermove",
      "pointerdown",
      "touchstart",
      "wheel",
    ];

    interactionEvents.forEach((eventName) => {
      row.addEventListener(eventName, pauseAutoScroll, { passive: true });
    });
    row.addEventListener("scroll", handleScroll, { passive: true });

    row.scrollTo({ left: 0, behavior: "auto" });

    const autoScrollTimer = window.setInterval(() => {
      if (document.hidden || Date.now() < pausedUntil) return;

      const step = getStep();
      if (!step) return;

      row.scrollBy({
        left: step,
        behavior: "smooth",
      });
    }, 3300);

    return () => {
      window.clearInterval(autoScrollTimer);
      window.clearTimeout(settleTimer);
      interactionEvents.forEach((eventName) => {
        row.removeEventListener(eventName, pauseAutoScroll);
      });
      row.removeEventListener("scroll", handleScroll);
    };
  }, [itemCount]);

  return rowRef;
}

function DetailList({ items, itemLabel }) {
  const [expanded, setExpanded] = useState(false);
  const initialCount = 4;
  const visibleItems = expanded ? items : items.slice(0, initialCount);
  const listRef = useLoopingAutoScroll(visibleItems.length);

  useEffect(() => {
    setExpanded(false);
  }, [items]);

  const toggleItems = () => {
    const nextExpanded = !expanded;
    setExpanded(nextExpanded);

    if (!nextExpanded) {
      window.requestAnimationFrame(() => scrollToSection("care-details"));
    }
  };

  return (
    <>
      <div
        className="gs-detail-list"
        ref={listRef}
        aria-label="Swipe to view more information"
      >
        {visibleItems.map(([title, description], index) => (
          <article className="gs-detail-item" key={title}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </article>
        ))}
        {visibleItems.map(([title, description], index) => (
          <article
            className="gs-detail-item gs-loop-copy"
            key={`loop-${title}`}
            aria-hidden="true"
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </article>
        ))}
      </div>

      {items.length > initialCount && (
        <button
          type="button"
          className="gs-list-toggle"
          onClick={toggleItems}
          aria-expanded={expanded}
        >
          <span>
            {expanded
              ? `Show fewer ${itemLabel}`
              : `View all ${items.length} ${itemLabel}`}
          </span>
          <b aria-hidden="true">{expanded ? "↑" : "↓"}</b>
        </button>
      )}
    </>
  );
}

function Hero() {
  return (
    <section className="gs-hero" id="top">
      <video
        className="gs-hero-video"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        disablePictureInPicture
        controlsList="nodownload noplaybackrate nofullscreen"
        aria-label="Excelcare General Surgery"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>
      <div className="gs-hero-overlay" />

      <div className="gs-container gs-hero-content">
        <div className="gs-hero-copy">
          <span className="gs-eyebrow gs-eyebrow-light">
            General Surgery · Excelcare Hospital
          </span>
          <h1>
            Safe, Advanced Surgical Care <em>Tailored to Your Condition.</em>
          </h1>
          <p>
            Our general surgery team offers minimally invasive and traditional
            surgical solutions, focused on precision, safety and quicker
            recovery for every patient.
          </p>

          <div className="gs-actions">
            <a className="gs-button gs-button-gold" href="/book-appointment">
              Request an Appointment
            </a>
            <a className="gs-button gs-button-outline" href="tel:08049058888">
              Call 080 4905 8888
            </a>
          </div>

          <nav className="gs-jump-nav" aria-label="General Surgery page sections">
            <button type="button" onClick={() => scrollToSection("doctor")}>
              Specialist
            </button>
            <button type="button" onClick={() => scrollToSection("conditions")}>
              Conditions
            </button>
            <button type="button" onClick={() => scrollToSection("care-details")}>
              Treatments & More
            </button>
            <button type="button" onClick={() => scrollToSection("faqs")}>
              FAQs
            </button>
          </nav>
        </div>

        <aside className="gs-hero-facts">
          <span>Speciality Highlights</span>
          <ul>
            <li>Laparoscopic &amp; open surgical expertise</li>
            <li>Day-care &amp; minimally invasive procedures</li>
            <li>Emergency surgical care available</li>
            <li>Pre-operative fitness assessment included</li>
          </ul>
        </aside>
      </div>
    </section>
  );
}

function DoctorSection() {
  return (
    <section className="gs-doctor-section" id="doctor">
      <div className="gs-container gs-doctor-card">
        <div className="gs-doctor-photo">
          <img
            src={doctorImage}
            alt="Dr Sujay B R, Lead Consultant General Surgeon at Excelcare Hospital"
          />
          <div className="gs-photo-badge">
            <strong>16+</strong>
            <span>Years post MS</span>
          </div>
        </div>

        <div className="gs-doctor-content">
          <span className="gs-eyebrow">Doctor Associated with the Speciality</span>
          <h2>Dr Sujay B R</h2>
          <p className="gs-designation">
            Lead Consultant · General &amp; Laparoscopic Surgery
          </p>
          <p className="gs-qualification">
            MBBS, MS, FMAS, FIAGES, EFIAGES, FALS – Hernia, Colorectal and
            Bariatric Surgery
          </p>

          <div className="gs-doctor-meta">
            <div>
              <span>OPD</span>
              <strong>Mon–Sat · 3:30 PM–5:30 PM</strong>
            </div>
            <div>
              <span>Languages</span>
              <strong>English · Hindi · Kannada</strong>
            </div>
          </div>

          <p className="gs-expertise">
            <b>Expertise:</b> Laparoscopy, gallbladder and hernia surgery,
            anti-reflux surgery, laser proctology, ZSR circumcision, diabetic
            foot, bedsore and advanced wound management.
          </p>

          <div className="gs-actions gs-actions-dark">
            <a
              className="gs-button gs-button-teal"
              href="/doctors/dr-sujay-b-r"
            >
              View Full Profile
            </a>
            <a className="gs-text-link" href="/book-appointment">
              Book with Dr Sujay <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ConditionsSection() {
  const [showAllConditions, setShowAllConditions] = useState(false);
  const initialConditionCount = 5;
  const visibleConditions = showAllConditions
    ? conditions
    : conditions.slice(0, initialConditionCount);
  const conditionsRef = useLoopingAutoScroll(visibleConditions.length);

  const toggleConditions = () => {
    const nextExpanded = !showAllConditions;
    setShowAllConditions(nextExpanded);

    if (!nextExpanded) {
      window.requestAnimationFrame(() => scrollToSection("conditions"));
    }
  };

  return (
    <section className="gs-conditions" id="conditions">
      <div className="gs-container">
        <div className="gs-section-heading">
          <div>
            <span className="gs-eyebrow gs-eyebrow-light">Conditions Treated</span>
            <h2>Conditions we evaluate and treat</h2>
          </div>
          <p>
            Evaluation and surgical management for abdominal, gastrointestinal,
            hernia, breast, thyroid, anorectal and soft-tissue conditions.
          </p>
        </div>

        <div
          className="gs-condition-grid"
          ref={conditionsRef}
          aria-label="Swipe to view more conditions"
        >
          {visibleConditions.map((condition, index) => (
            <article className="gs-condition-card" key={condition.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{condition.title}</h3>
              <p>{condition.description}</p>
            </article>
          ))}
          {visibleConditions.map((condition, index) => (
            <article
              className="gs-condition-card gs-loop-copy"
              key={`loop-${condition.title}`}
              aria-hidden="true"
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{condition.title}</h3>
              <p>{condition.description}</p>
            </article>
          ))}
        </div>

        <button
          type="button"
          className="gs-list-toggle gs-list-toggle-light"
          onClick={toggleConditions}
          aria-expanded={showAllConditions}
        >
          <span>
            {showAllConditions
              ? "Show fewer conditions"
              : `View all ${conditions.length} conditions`}
          </span>
          <b aria-hidden="true">{showAllConditions ? "↑" : "↓"}</b>
        </button>
      </div>
    </section>
  );
}

function DetailsSection() {
  const [activeTab, setActiveTab] = useState("symptoms");

  const selectTab = (tabId) => {
    setActiveTab(tabId);
    window.requestAnimationFrame(() => scrollToSection("care-details"));
  };

  return (
    <section className="gs-details" id="care-details">
      <div className="gs-container">
        <div className="gs-details-heading">
          <div>
            <span className="gs-eyebrow">Symptoms, Services &amp; Diagnostics</span>
            <h2>
              Complete care through every <em>surgical stage.</em>
            </h2>
          </div>
          <p>
            From early evaluation and accurate diagnosis to advanced procedures
            and recovery planning, care is coordinated around each patient’s
            condition and safety.
          </p>
        </div>

        <div className="gs-tab-shell">
          <div className="gs-tabs" role="tablist" aria-label="General Surgery details">
            {detailTabs.map((tab) => (
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                className={activeTab === tab.id ? "active" : ""}
                key={tab.id}
                onClick={() => selectTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="gs-tab-panel" role="tabpanel">
            {activeTab === "symptoms" && (
              <>
                <div className="gs-panel-intro">
                  <span>Common Symptoms</span>
                  <h3>Signs that deserve a surgical review</h3>
                </div>
                <DetailList items={symptoms} itemLabel="symptoms" />
              </>
            )}

            {activeTab === "treatments" && (
              <>
                <div className="gs-panel-intro">
                  <span>Treatments &amp; Services</span>
                  <h3>Safe procedures planned around individual recovery needs</h3>
                </div>
                <DetailList items={treatments} itemLabel="treatments" />
              </>
            )}

            {activeTab === "diagnostics" && (
              <>
                <div className="gs-panel-intro">
                  <span>Diagnostic Facilities</span>
                  <h3>Accurate investigation before surgical planning</h3>
                </div>
                <DetailList items={diagnostics} itemLabel="facilities" />
              </>
            )}

          </div>
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  const [openFaq, setOpenFaq] = useState(-1);
  const [showAllMobileFaqs, setShowAllMobileFaqs] = useState(false);

  const toggleMobileFaqs = () => {
    if (showAllMobileFaqs) setOpenFaq(-1);
    setShowAllMobileFaqs((current) => !current);
  };

  return (
    <section className="gs-faq-section" id="faqs">
      <div className="gs-container">
        <div className="gs-faq-heading">
          <div>
            <span className="gs-eyebrow">Frequently Asked Questions</span>
            <h2>
              Clear answers before your <em>consultation.</em>
            </h2>
          </div>
          <p>
            Helpful information about surgical evaluation, treatment,
            preparation and recovery at Excelcare Hospital.
          </p>
        </div>

        <div className="gs-faq-list">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <article
                className={`gs-faq-item ${isOpen ? "open" : ""} ${
                  !showAllMobileFaqs && index >= 5
                    ? "gs-mobile-faq-hidden"
                    : ""
                }`}
                key={faq.question}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? -1 : index)}
                >
                  <span>{faq.question}</span>
                  <b aria-hidden="true">{isOpen ? "−" : "+"}</b>
                </button>
                {isOpen && <p>{faq.answer}</p>}
              </article>
            );
          })}
        </div>

        <button
          type="button"
          className="gs-faq-toggle"
          onClick={toggleMobileFaqs}
          aria-expanded={showAllMobileFaqs}
        >
          {showAllMobileFaqs ? "Show fewer questions" : "View all questions"}
          <span aria-hidden="true">{showAllMobileFaqs ? "↑" : "↓"}</span>
        </button>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="gs-final-cta">
      <div className="gs-container gs-final-inner">
        <div>
          <span className="gs-eyebrow gs-eyebrow-light">
            Excelcare General Surgery
          </span>
          <h2>Get the right surgical opinion at the right time.</h2>
          <p>
            Book a consultation for persistent symptoms, a diagnosed surgical
            condition or a second opinion.
          </p>
        </div>
        <div className="gs-actions">
          <a className="gs-button gs-button-gold" href="/book-appointment">
            Book an Appointment
          </a>
          <a className="gs-button gs-button-outline" href="tel:08049058888">
            Call Hospital
          </a>
        </div>
      </div>
    </section>
  );
}

export default function GeneralSurgery() {
  useEffect(() => {
    document.title = "General Surgery | Excelcare Hospital";
  }, []);

  return (
    <>
      <main className="gs-page">
        <Hero />
        <DoctorSection />
        <ConditionsSection />
        <DetailsSection />
        <FaqSection />
        <FinalCta />
      </main>
      <ContactFooter />

      <style>{`
        :root {
          --gs-teal: #0D8182;
          --gs-teal-dark: #0D8182;
          --gs-deep: #0D8182;
          --gs-gold: #D7B56D;
          --gs-paper: #f4f9f8;
          --gs-white: #ffffff;
          --gs-text: #173e40;
          --gs-muted: #587072;
          --gs-border: rgba(13, 129, 130, 0.17);
          --gs-serif: "DM Serif Display", "Playfair Display", Georgia, serif;
          --gs-sans: "DM Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }

        html {
          scroll-behavior: smooth;
        }

        .gs-page,
        .gs-page * {
          box-sizing: border-box;
        }

        .gs-page {
          margin: 0;
          overflow: hidden;
          color: var(--gs-text);
          background: var(--gs-white);
          font-family: var(--gs-sans);
        }

        .gs-page section {
          scroll-margin-top: 92px;
        }

        .gs-container {
          width: min(1180px, calc(100% - 48px));
          margin: 0 auto;
        }

        .gs-page h1,
        .gs-page h2,
        .gs-page h3 {
          font-family: var(--gs-serif);
          font-weight: 400;
        }

        .gs-page em {
          color: var(--gs-gold);
          font-style: italic;
          font-weight: 400;
        }

        .gs-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: var(--gs-teal);
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1.35px;
          text-transform: uppercase;
        }

        .gs-eyebrow::before {
          width: 28px;
          height: 1px;
          background: currentColor;
          content: "";
        }

        .gs-eyebrow-light {
          color: #f3dca7;
        }

        .gs-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          align-items: center;
          margin-top: 26px;
        }

        .gs-button {
          min-height: 50px;
          padding: 0 22px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border: 1px solid transparent;
          border-radius: 4px;
          text-decoration: none;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.3px;
          transition: transform 0.25s ease, background 0.25s ease;
        }

        .gs-button:hover {
          transform: translateY(-2px);
        }

        .gs-button-gold {
          color: var(--gs-deep);
          background: var(--gs-gold);
        }

        .gs-button-teal {
          color: #fff;
          background: var(--gs-teal);
        }

        .gs-button-outline {
          color: #fff;
          border-color: rgba(255, 255, 255, 0.38);
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(8px);
        }

        .gs-hero {
          min-height: 650px;
          position: relative;
          display: flex;
          align-items: center;
          color: #fff;
          background: var(--gs-teal);
        }

        .gs-hero-video,
        .gs-hero-overlay {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
        }

        .gs-hero-video {
          object-fit: cover;
          object-position: center;
          pointer-events: none;
        }

        .gs-hero-overlay {
          background:
            linear-gradient(90deg, rgba(13, 129, 130, 0.94) 0%, rgba(13, 129, 130, 0.8) 49%, rgba(13, 129, 130, 0.3) 100%),
            linear-gradient(0deg, rgba(13, 129, 130, 0.08), rgba(13, 129, 130, 0.08));
        }

        .gs-hero-content {
          z-index: 1;
          position: relative;
          padding: 105px 0 70px;
          display: grid;
          grid-template-columns: minmax(0, 1.25fr) minmax(280px, 0.55fr);
          gap: 72px;
          align-items: end;
        }

        .gs-hero-copy {
          max-width: 760px;
        }

        .gs-hero h1 {
          max-width: 760px;
          margin: 18px 0 0;
          font-size: clamp(50px, 5.6vw, 78px);
          line-height: 0.98;
          letter-spacing: -1.1px;
        }

        .gs-hero-copy > p {
          max-width: 660px;
          margin: 22px 0 0;
          color: rgba(255, 255, 255, 0.82);
          font-size: 16px;
          line-height: 1.72;
        }

        .gs-jump-nav {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 24px;
        }

        .gs-jump-nav button {
          padding: 10px 15px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 999px;
          color: rgba(255, 255, 255, 0.82);
          background: rgba(255, 255, 255, 0.07);
          font: 700 11px var(--gs-sans);
          cursor: pointer;
          transition: 0.25s ease;
        }

        .gs-jump-nav button:hover {
          color: var(--gs-deep);
          background: var(--gs-gold);
          border-color: var(--gs-gold);
        }

        .gs-hero-facts {
          padding: 27px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: rgba(13, 129, 130, 0.68);
          backdrop-filter: blur(15px);
          box-shadow: 0 25px 70px rgba(0, 0, 0, 0.2);
        }

        .gs-hero-facts > span {
          color: #f3dca7;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }

        .gs-hero-facts ul {
          padding: 0;
          margin: 18px 0 0;
          list-style: none;
        }

        .gs-hero-facts li {
          position: relative;
          padding: 14px 0 14px 24px;
          border-top: 1px solid rgba(255, 255, 255, 0.15);
          color: rgba(255, 255, 255, 0.82);
          font-size: 13px;
          line-height: 1.45;
        }

        .gs-hero-facts li::before {
          position: absolute;
          top: 18px;
          left: 2px;
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--gs-gold);
          content: "";
        }

        .gs-doctor-section {
          padding: 72px 0;
          background: var(--gs-paper);
        }

        .gs-doctor-card {
          min-height: 440px;
          display: grid;
          grid-template-columns: 0.68fr 1.32fr;
          overflow: hidden;
          border: 1px solid var(--gs-border);
          background: #fff;
          box-shadow: 0 28px 75px rgba(13, 129, 130, 0.12);
        }

        .gs-doctor-photo {
          min-height: 440px;
          position: relative;
          overflow: hidden;
          background:
            radial-gradient(circle at 50% 35%, rgba(215, 181, 109, 0.25), transparent 35%),
            linear-gradient(150deg, #eaf6f4, #d8eeeb);
        }

        .gs-doctor-photo::after {
          position: absolute;
          inset: auto 0 0;
          height: 40%;
          background: linear-gradient(transparent, rgba(13, 129, 130, 0.28));
          content: "";
        }

        .gs-doctor-photo img {
          width: 100%;
          height: 100%;
          position: absolute;
          inset: 0;
          object-fit: cover;
          object-position: center 28%;
        }

        .gs-photo-badge {
          z-index: 1;
          position: absolute;
          right: 18px;
          bottom: 18px;
          padding: 15px 18px;
          color: #fff;
          background: rgba(13, 129, 130, 0.92);
          backdrop-filter: blur(8px);
        }

        .gs-photo-badge strong,
        .gs-photo-badge span {
          display: block;
        }

        .gs-photo-badge strong {
          color: var(--gs-gold);
          font: 400 28px var(--gs-serif);
        }

        .gs-photo-badge span {
          margin-top: 2px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.7px;
          text-transform: uppercase;
        }

        .gs-doctor-content {
          padding: 48px 54px;
        }

        .gs-doctor-content h2 {
          margin: 12px 0 3px;
          color: var(--gs-deep);
          font-size: clamp(42px, 4.5vw, 64px);
          line-height: 1;
        }

        .gs-designation {
          margin: 12px 0 0;
          color: var(--gs-teal);
          font-size: 15px;
          font-weight: 800;
        }

        .gs-qualification {
          max-width: 760px;
          margin: 10px 0 0;
          color: var(--gs-muted);
          font-size: 14px;
          line-height: 1.65;
        }

        .gs-doctor-meta {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
          margin-top: 23px;
        }

        .gs-doctor-meta > div {
          padding: 15px 17px;
          border: 1px solid var(--gs-border);
          background: var(--gs-paper);
        }

        .gs-doctor-meta span,
        .gs-doctor-meta strong {
          display: block;
        }

        .gs-doctor-meta span {
          color: var(--gs-teal);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .gs-doctor-meta strong {
          margin-top: 5px;
          color: var(--gs-deep);
          font-size: 13px;
          line-height: 1.45;
        }

        .gs-expertise {
          margin: 19px 0 0;
          color: var(--gs-muted);
          font-size: 14px;
          line-height: 1.65;
        }

        .gs-expertise b {
          color: var(--gs-deep);
        }

        .gs-actions-dark {
          margin-top: 21px;
        }

        .gs-text-link {
          color: var(--gs-teal);
          text-decoration: none;
          font-size: 12px;
          font-weight: 800;
        }

        .gs-text-link span {
          margin-left: 4px;
          color: var(--gs-gold);
        }

        .gs-conditions {
          padding: 84px 0;
          position: relative;
          color: #fff;
          background: var(--gs-teal);
        }

        .gs-doctor-section,
        .gs-details,
        .gs-faq-section,
        .gs-final-cta {
          position: relative;
        }

        .gs-doctor-section::before,
        .gs-conditions::before,
        .gs-details::before,
        .gs-faq-section::before,
        .gs-final-cta::before {
          z-index: 2;
          position: absolute;
          top: 0;
          left: 50%;
          width: 76px;
          height: 4px;
          border-radius: 0 0 8px 8px;
          background: var(--gs-gold);
          content: "";
          transform: translateX(-50%);
        }

        .gs-section-heading,
        .gs-details-heading {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 70px;
          align-items: end;
          margin-bottom: 38px;
        }

        .gs-section-heading h2,
        .gs-details-heading h2,
        .gs-faq-heading h2,
        .gs-final-cta h2 {
          margin: 14px 0 0;
          font-family: var(--gs-serif);
          font-size: clamp(38px, 4vw, 54px);
          font-weight: 400;
          line-height: 1.05;
          letter-spacing: -0.55px;
        }

        .gs-section-heading h2 {
          color: #fff;
        }

        .gs-section-heading > p,
        .gs-details-heading > p {
          margin: 0;
          font-size: 14px;
          line-height: 1.7;
        }

        .gs-section-heading > p {
          color: rgba(255, 255, 255, 0.7);
        }

        .gs-condition-grid {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 11px;
        }

        .gs-condition-card {
          min-height: 156px;
          padding: 20px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          background: rgba(255, 255, 255, 0.055);
          transition: transform 0.25s ease, background 0.25s ease;
        }

        .gs-loop-copy {
          display: none;
        }

        .gs-condition-card:hover {
          transform: translateY(-4px);
          background: rgba(255, 255, 255, 0.1);
        }

        .gs-condition-card > span {
          color: var(--gs-gold);
          font: 400 13px var(--gs-serif);
        }

        .gs-condition-card h3 {
          margin: 14px 0 6px;
          color: #fff;
          font-size: 20px;
          line-height: 1.15;
        }

        .gs-condition-card p {
          margin: 0;
          color: rgba(255, 255, 255, 0.66);
          font-size: 13px;
          line-height: 1.55;
        }

        .gs-list-toggle {
          min-height: 46px;
          margin: 20px auto 0;
          padding: 0 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          border: 1px solid rgba(13, 129, 130, 0.25);
          border-radius: 999px;
          color: var(--gs-teal);
          background: rgba(255, 255, 255, 0.78);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.95),
            0 10px 24px rgba(13, 129, 130, 0.08);
          -webkit-backdrop-filter: blur(12px);
          backdrop-filter: blur(12px);
          font: 800 13px var(--gs-sans);
          letter-spacing: 0.15px;
          cursor: pointer;
          transition:
            color 0.22s ease,
            border-color 0.22s ease,
            background 0.22s ease,
            transform 0.22s ease;
        }

        .gs-list-toggle:hover {
          color: #fff;
          border-color: var(--gs-teal);
          background: var(--gs-teal);
          transform: translateY(-2px);
        }

        .gs-list-toggle b {
          color: var(--gs-gold);
          font-size: 16px;
          line-height: 1;
        }

        .gs-list-toggle-light {
          color: #fff;
          border-color: rgba(255, 255, 255, 0.28);
          background: rgba(255, 255, 255, 0.08);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.12),
            0 10px 24px rgba(0, 0, 0, 0.08);
        }

        .gs-list-toggle-light:hover {
          color: var(--gs-deep);
          border-color: var(--gs-gold);
          background: var(--gs-gold);
        }

        .gs-details {
          padding: 84px 0;
          background: #fff;
        }

        .gs-details-heading h2 {
          color: var(--gs-deep);
        }

        .gs-details-heading > p {
          color: var(--gs-muted);
        }

        .gs-tab-shell {
          overflow: hidden;
          border: 1px solid var(--gs-border);
          background:
            linear-gradient(
              135deg,
              rgba(255, 255, 255, 0.82),
              rgba(230, 244, 242, 0.68)
            );
          box-shadow: 0 25px 65px rgba(13, 129, 130, 0.1);
        }

        .gs-tabs {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          padding: 8px;
          gap: 8px;
          border-bottom: 1px solid var(--gs-border);
          background: rgba(255, 255, 255, 0.48);
          -webkit-backdrop-filter: blur(16px);
          backdrop-filter: blur(16px);
        }

        .gs-tabs button {
          min-height: 48px;
          padding: 10px 14px;
          border: 1px solid rgba(255, 255, 255, 0.76);
          border-radius: 3px;
          color: var(--gs-muted);
          background: rgba(255, 255, 255, 0.5);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.9),
            0 7px 20px rgba(13, 129, 130, 0.06);
          -webkit-backdrop-filter: blur(12px);
          backdrop-filter: blur(12px);
          font: 800 13px var(--gs-sans);
          letter-spacing: 0.25px;
          cursor: pointer;
          transition: 0.25s ease;
        }

        .gs-tabs button:hover {
          color: var(--gs-teal);
          border-color: rgba(13, 129, 130, 0.18);
          background: rgba(255, 255, 255, 0.78);
        }

        .gs-tabs button.active {
          color: #fff;
          border-color: var(--gs-teal);
          background: var(--gs-teal);
          box-shadow: 0 10px 24px rgba(13, 129, 130, 0.2);
          -webkit-backdrop-filter: none;
          backdrop-filter: none;
        }

        .gs-tab-panel {
          min-height: 390px;
          padding: 30px;
        }

        .gs-panel-intro {
          position: relative;
          margin-bottom: 26px;
          padding: 0 0 20px 22px;
          border-bottom: 1px solid var(--gs-border);
        }

        .gs-panel-intro::before {
          position: absolute;
          top: 3px;
          bottom: 20px;
          left: 0;
          width: 4px;
          border-radius: 999px;
          background: var(--gs-gold);
          content: "";
        }

        .gs-panel-intro span {
          color: var(--gs-teal);
          font-family: var(--gs-sans);
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1.35px;
          text-transform: uppercase;
        }

        .gs-panel-intro h3 {
          margin: 7px 0 0;
          color: var(--gs-deep);
          font-family: var(--gs-serif);
          font-size: clamp(30px, 3vw, 40px);
          line-height: 1.08;
          letter-spacing: -0.35px;
        }

        .gs-detail-list {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 14px;
        }

        .gs-detail-item {
          min-height: 128px;
          padding: 21px 22px;
          display: grid;
          grid-template-columns: 36px 1fr;
          gap: 12px;
          align-items: start;
          border: 1px solid var(--gs-border);
          background: #fff;
          box-shadow: 0 8px 24px rgba(13, 129, 130, 0.055);
          transition:
            transform 0.25s ease,
            border-color 0.25s ease,
            box-shadow 0.25s ease;
        }

        .gs-detail-item:hover {
          transform: translateY(-3px);
          border-color: rgba(13, 129, 130, 0.35);
          box-shadow: 0 14px 32px rgba(13, 129, 130, 0.1);
        }

        .gs-detail-item > span {
          color: var(--gs-gold);
          font: 400 15px var(--gs-serif);
          line-height: 1.25;
        }

        .gs-detail-item h3 {
          margin: 0 0 7px;
          color: var(--gs-deep);
          font-family: var(--gs-serif);
          font-size: 21px;
          line-height: 1.18;
        }

        .gs-detail-item p {
          margin: 0;
          color: var(--gs-muted);
          font-family: var(--gs-sans);
          font-size: 14.5px;
          line-height: 1.6;
        }

        .gs-faq-section {
          padding: 84px 0;
          background: var(--gs-paper);
        }

        .gs-faq-heading {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 70px;
          align-items: end;
          margin-bottom: 38px;
        }

        .gs-faq-heading h2 {
          color: var(--gs-deep);
        }

        .gs-faq-heading p {
          margin: 0;
          color: var(--gs-muted);
          font-size: 15px;
          line-height: 1.7;
        }

        .gs-faq-list {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px;
          align-items: start;
        }

        .gs-faq-item {
          border: 1px solid var(--gs-border);
          background: #fff;
        }

        .gs-faq-item.open {
          border-color: rgba(13, 129, 130, 0.38);
          box-shadow: 0 12px 28px rgba(13, 129, 130, 0.08);
        }

        .gs-faq-item button {
          width: 100%;
          min-height: 64px;
          padding: 15px 16px;
          display: flex;
          justify-content: space-between;
          gap: 15px;
          align-items: center;
          border: 0;
          color: var(--gs-deep);
          background: transparent;
          font: 800 14px var(--gs-sans);
          line-height: 1.45;
          text-align: left;
          cursor: pointer;
        }

        .gs-faq-item button b {
          width: 25px;
          height: 25px;
          flex: 0 0 25px;
          display: grid;
          place-items: center;
          border: 1px solid var(--gs-border);
          color: var(--gs-gold);
          font-size: 18px;
          font-weight: 400;
        }

        .gs-faq-item > p {
          margin: 0;
          padding: 0 16px 17px;
          color: var(--gs-muted);
          font-size: 13.5px;
          line-height: 1.65;
        }

        .gs-faq-toggle {
          display: none;
        }

        .gs-final-cta {
          padding: 72px 0;
          color: #fff;
          background: var(--gs-teal);
        }

        .gs-final-inner {
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 60px;
          align-items: center;
        }

        .gs-final-cta h2 {
          color: #fff;
        }

        .gs-final-cta p {
          max-width: 660px;
          margin: 15px 0 0;
          color: rgba(255, 255, 255, 0.72);
          font-size: 14px;
          line-height: 1.65;
        }

        .gs-final-inner > .gs-actions {
          margin-top: 0;
        }

        @media (max-width: 1050px) {
          .gs-condition-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }

          .gs-detail-list {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 900px) {
          .gs-hero-content,
          .gs-doctor-card,
          .gs-section-heading,
          .gs-details-heading,
          .gs-faq-heading,
          .gs-final-inner {
            grid-template-columns: 1fr;
          }

          .gs-hero-content {
            gap: 30px;
          }

          .gs-hero-facts {
            max-width: 520px;
          }

          .gs-doctor-card {
            max-width: 740px;
          }

          .gs-doctor-photo {
            min-height: 480px;
          }

          .gs-section-heading,
          .gs-details-heading,
          .gs-faq-heading {
            gap: 20px;
            align-items: start;
          }

          .gs-final-inner {
            gap: 25px;
          }

          .gs-final-inner > .gs-actions {
            margin-top: 0;
          }
        }

        @media (max-width: 640px) {
          .gs-container {
            width: min(100% - 28px, 1180px);
          }

          .gs-hero {
            min-height: 620px;
          }

          .gs-hero-content {
            padding: 88px 0 44px;
            gap: 22px;
          }

          .gs-hero h1 {
            margin-top: 14px;
            font-size: 40px;
            line-height: 1.02;
          }

          .gs-hero-copy > p {
            margin-top: 16px;
            font-size: 15px;
            line-height: 1.6;
          }

          .gs-hero-facts {
            padding: 20px;
          }

          .gs-hero-facts ul {
            margin-top: 12px;
          }

          .gs-hero-facts li {
            padding: 10px 0 10px 21px;
            font-size: 12.5px;
          }

          .gs-hero-facts li::before {
            top: 14px;
          }

          .gs-actions {
            align-items: stretch;
            flex-direction: column;
          }

          .gs-button {
            width: 100%;
          }

          .gs-jump-nav {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
          }

          .gs-jump-nav button {
            padding: 10px 8px;
            font-size: 11px;
          }

          .gs-doctor-section,
          .gs-conditions,
          .gs-details,
          .gs-faq-section {
            padding: 50px 0;
          }

          .gs-doctor-section::before,
          .gs-conditions::before,
          .gs-details::before,
          .gs-faq-section::before,
          .gs-final-cta::before {
            width: 58px;
            height: 3px;
          }

          .gs-section-heading,
          .gs-details-heading,
          .gs-faq-heading {
            margin-bottom: 28px;
          }

          .gs-section-heading h2,
          .gs-details-heading h2,
          .gs-faq-heading h2,
          .gs-final-cta h2 {
            margin-top: 11px;
            font-size: 34px;
            line-height: 1.08;
            letter-spacing: -0.35px;
          }

          .gs-section-heading > p,
          .gs-details-heading > p,
          .gs-faq-heading p {
            margin-top: 14px;
            font-size: 14.5px;
            line-height: 1.65;
          }

          .gs-doctor-photo {
            min-height: 290px;
          }

          .gs-photo-badge {
            right: 12px;
            bottom: 12px;
            padding: 11px 14px;
          }

          .gs-photo-badge strong {
            font-size: 24px;
          }

          .gs-doctor-content {
            padding: 26px 20px 28px;
          }

          .gs-doctor-content h2 {
            margin-top: 9px;
            font-size: 40px;
          }

          .gs-designation {
            margin-top: 9px;
            font-size: 14px;
          }

          .gs-qualification {
            font-size: 13.5px;
            line-height: 1.55;
          }

          .gs-doctor-meta {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 8px;
            margin-top: 18px;
          }

          .gs-doctor-meta > div {
            padding: 12px;
          }

          .gs-doctor-meta strong {
            font-size: 12px;
          }

          .gs-expertise {
            margin-top: 15px;
            font-size: 13.5px;
            line-height: 1.55;
          }

          .gs-actions-dark {
            flex-direction: row;
            gap: 12px;
            margin-top: 17px;
          }

          .gs-actions-dark .gs-button {
            width: auto;
            min-height: 46px;
            flex: 1 1 170px;
          }

          .gs-actions-dark .gs-text-link {
            min-height: 44px;
            display: inline-flex;
            align-items: center;
          }

          .gs-condition-grid {
            width: calc(100vw - 14px);
            margin-right: -14px;
            padding: 0 28px 10px 0;
            display: flex;
            gap: 12px;
            overflow-x: auto;
            overscroll-behavior-inline: contain;
            scroll-snap-type: x mandatory;
            scroll-behavior: smooth;
            scrollbar-width: thin;
            scrollbar-color: var(--gs-gold) rgba(13, 129, 130, 0.1);
            -webkit-overflow-scrolling: touch;
          }

          .gs-condition-card {
            min-height: 162px;
            padding: 18px;
            flex: 0 0 min(79vw, 315px);
            scroll-snap-align: start;
          }

          .gs-condition-card.gs-loop-copy,
          .gs-detail-item.gs-loop-copy {
            display: block;
          }

          .gs-tabs {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 5px;
            padding: 7px;
            overflow: visible;
          }

          .gs-tabs button {
            width: 100%;
            min-width: 0;
            min-height: 56px;
            padding: 8px 5px;
            font-size: 11.5px;
            line-height: 1.25;
          }

          .gs-tab-panel {
            min-height: 0;
            padding: 20px 15px;
          }

          .gs-panel-intro {
            display: block;
            padding: 0 0 17px 17px;
          }

          .gs-panel-intro h3 {
            margin-top: 7px;
            font-size: 27px;
          }

          .gs-detail-list {
            padding-bottom: 10px;
            display: flex;
            gap: 10px;
            overflow-x: auto;
            overscroll-behavior-inline: contain;
            scroll-snap-type: x mandatory;
            scroll-behavior: smooth;
            scrollbar-width: thin;
            scrollbar-color: var(--gs-gold) rgba(13, 129, 130, 0.1);
            -webkit-overflow-scrolling: touch;
          }

          .gs-detail-item {
            min-height: 150px;
            padding: 18px 16px;
            flex: 0 0 min(80vw, 315px);
            scroll-snap-align: start;
          }

          .gs-detail-item h3 {
            font-size: 21px;
          }

          .gs-detail-item p {
            font-size: 14px;
          }

          .gs-list-toggle {
            width: 100%;
            min-height: 48px;
            margin-top: 14px;
            border-radius: 4px;
            font-size: 13px;
          }

          .gs-faq-heading {
            max-width: none;
          }

          .gs-faq-list {
            width: 100%;
            margin: 0;
            padding: 0;
            display: grid;
            grid-template-columns: 1fr;
            gap: 9px;
            overflow: visible;
          }

          .gs-faq-item.gs-mobile-faq-hidden {
            display: none;
          }

          .gs-faq-item {
            width: 100%;
          }

          .gs-faq-item button {
            min-height: 58px;
            padding: 13px 14px;
            font-size: 14px;
          }

          .gs-faq-item > p {
            padding: 0 16px 18px;
            font-size: 14px;
          }

          .gs-faq-toggle {
            width: 100%;
            min-height: 48px;
            margin-top: 12px;
            padding: 0 16px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            border: 1px solid var(--gs-border);
            border-radius: 4px;
            color: var(--gs-teal);
            background: #fff;
            font: 800 13px var(--gs-sans);
            cursor: pointer;
          }

          .gs-faq-toggle span {
            color: var(--gs-gold);
            font-size: 16px;
          }

          .gs-tabs::-webkit-scrollbar,
          .gs-faq-list::-webkit-scrollbar {
            display: none;
          }

          .gs-condition-grid::-webkit-scrollbar,
          .gs-detail-list::-webkit-scrollbar {
            height: 4px;
          }

          .gs-condition-grid::-webkit-scrollbar-track,
          .gs-detail-list::-webkit-scrollbar-track {
            border-radius: 999px;
            background: rgba(13, 129, 130, 0.1);
          }

          .gs-condition-grid::-webkit-scrollbar-thumb,
          .gs-detail-list::-webkit-scrollbar-thumb {
            border-radius: 999px;
            background: linear-gradient(
              90deg,
              var(--gs-gold),
              var(--gs-teal)
            );
          }

          .gs-final-cta {
            padding: 50px 0;
          }
        }

        @media (max-width: 390px) {
          .gs-hero h1 {
            font-size: 36px;
          }

          .gs-section-heading h2,
          .gs-details-heading h2,
          .gs-faq-heading h2,
          .gs-final-cta h2 {
            font-size: 31px;
          }

          .gs-doctor-meta {
            grid-template-columns: 1fr;
          }

          .gs-tabs button {
            font-size: 10.5px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          html {
            scroll-behavior: auto;
          }

          .gs-page * {
            transition: none !important;
          }
        }
      `}</style>

    </>
  );
}
